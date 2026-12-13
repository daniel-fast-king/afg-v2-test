/* AFG Worker · announcements + upload inbox
   GET  /announcements          public. The app and the background sync read this.
   POST /announcements          admin. Adds one. Header  Authorization: Bearer <ADMIN_TOKEN>
   DELETE /announcements/<id>   admin. Removes one.
   POST /events                 public inbox for uploads from the app (kept small; see the note in the handler).
   GET  /admin                  a small page for you to post announcements from any browser (phone too).
   Needs: an R2 bucket bound as FILES (for the file downloads), a KV namespace bound as AFG, and a secret named ADMIN_TOKEN. See README.md. */

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET,POST,DELETE,OPTIONS",
  "access-control-allow-headers": "content-type,authorization",
  "access-control-max-age": "86400",
};
const json = (o, status = 200, extra = {}) =>
  new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8", ...CORS, ...extra } });

const TAGS = ["Update", "Exam", "Community"];
const MAX_ITEMS = 50;

function same(a, b) {                       // compare two secrets without leaking where they differ
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
const isAdmin = (req, env) => {
  const t = env.ADMIN_TOKEN || "";
  return t.length >= 16 && same(req.headers.get("authorization") || "", "Bearer " + t);
};
const load = async (env) => { try { return JSON.parse((await env.AFG.get("announcements")) || "[]"); } catch { return []; } };

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });

    if (path === "/") return json({ ok: true, service: "afg-api" });

    /* ---- SWITCHES + SCRIPT (stored in KV under "remote") ----
       GET  /remote?u=<user id>   public. { off:[names switched off for this user], js, sig, v }
       POST /remote               admin. Body: { off:[...all], users:{ "<id>":[...off for that user] }, js:"...", sig:"..." }
       GET  /remote/all           admin. Shows everything stored. */
    if (path === "/remote" && req.method === "GET") {
      const r = JSON.parse((await env.AFG.get("remote")) || "{}");
      const u = url.searchParams.get("u") || "";
      const off = [...new Set([...(r.off || []), ...((r.users && r.users[u]) || [])])];
      return json({ off, js: r.js || "", sig: r.sig || "", v: r.v || 0 }, 200, { "cache-control": "no-store" });
    }
    if (path === "/remote/all" && req.method === "GET") {
      if (!isAdmin(req, env)) return json({ error: "unauthorized" }, 401);
      return json(JSON.parse((await env.AFG.get("remote")) || "{}"));
    }
    if (path === "/remote" && req.method === "POST") {
      if (!isAdmin(req, env)) return json({ error: "unauthorized" }, 401);
      let b; try { b = await req.json(); } catch { return json({ error: "bad_json" }, 400); }
      const old = JSON.parse((await env.AFG.get("remote")) || "{}");
      const next = {
        off: Array.isArray(b.off) ? b.off.map(String).slice(0, 100) : (old.off || []),
        users: b.users && typeof b.users === "object" ? b.users : (old.users || {}),
        js: typeof b.js === "string" ? b.js.slice(0, 200000) : (old.js || ""),
        sig: typeof b.sig === "string" ? b.sig.slice(0, 400) : (old.sig || ""),
        v: Date.now(),
      };
      await env.AFG.put("remote", JSON.stringify(next));
      return json({ ok: true, v: next.v });
    }

    /* ---- FILES (R2 bucket bound as FILES) ----
       GET /catalog      list of files that exist: { items:[{k:"study/phy/Physics formulae sheet.pdf", s:bytes}] }
       GET /f/<key>      the file itself (supports Range, so audio / video can seek)
       Upload files in the Cloudflare dashboard: R2 > your bucket > Upload. Folder names are free; the app matches by file name. */
    if (path === "/catalog" && req.method === "GET") {
      if (!env.FILES) return json({ items: [] });
      const items = []; let cursor;
      do {
        const r = await env.FILES.list({ cursor, limit: 1000 });
        r.objects.forEach(o => items.push({ k: o.key, s: o.size }));
        cursor = r.truncated ? r.cursor : undefined;
      } while (cursor);
      return json({ items }, 200, { "cache-control": "public, max-age=30" });
    }
    if (path.startsWith("/f/") && req.method === "GET") {
      if (!env.FILES) return json({ error: "no_bucket" }, 404);
      const key = decodeURIComponent(path.slice(3));
      const range = req.headers.get("range");
      const o = await env.FILES.get(key, range ? { range: req.headers } : undefined);
      if (!o) return json({ error: "not_found" }, 404);
      const h = new Headers(CORS);
      o.writeHttpMetadata(h); h.set("etag", o.httpEtag); h.set("accept-ranges", "bytes");
      h.set("cache-control", "private, no-store");
      h.set("access-control-expose-headers", "content-length,content-range");
      if (range && o.range) {
        const st = o.range.offset ?? 0, en = o.range.length != null ? st + o.range.length - 1 : o.size - 1;
        h.set("content-range", `bytes ${st}-${en}/${o.size}`); h.set("content-length", String(en - st + 1));
        return new Response(o.body, { status: 206, headers: h });
      }
      h.set("content-length", String(o.size));
      return new Response(o.body, { headers: h });
    }

    if (path === "/admin" && req.method === "GET")
      return new Response(ADMIN_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });

    if (path === "/announcements" && req.method === "GET") {
      const cache = caches.default, key = new Request(url.origin + "/announcements");
      const hit = await cache.match(key);
      if (hit) return hit;
      const res = json({ items: await load(env) }, 200, { "cache-control": "public, max-age=120" });
      ctx.waitUntil(cache.put(key, res.clone()));
      return res;
    }

    if (path === "/announcements" && req.method === "POST") {
      if (!isAdmin(req, env)) return json({ error: "unauthorized" }, 401);
      let b; try { b = await req.json(); } catch { return json({ error: "bad_json" }, 400); }
      const title = String(b.title || "").trim().slice(0, 120), body = String(b.body || "").trim().slice(0, 600);
      if (!title) return json({ error: "title_required" }, 400);
      const now = new Date();
      const item = {
        id: "r" + now.getTime().toString(36),
        tag: TAGS.includes(b.tag) ? b.tag : "Update",
        title, body,
        date: now.toLocaleDateString("en", { month: "short", day: "numeric", timeZone: "Africa/Addis_Ababa" }),
        ts: now.toISOString(),
      };
      const items = [item, ...(await load(env))].slice(0, MAX_ITEMS);
      await env.AFG.put("announcements", JSON.stringify(items));
      ctx.waitUntil(caches.default.delete(new Request(url.origin + "/announcements")));
      return json({ ok: true, item });
    }

    if (path.startsWith("/announcements/") && req.method === "DELETE") {
      if (!isAdmin(req, env)) return json({ error: "unauthorized" }, 401);
      const id = decodeURIComponent(path.slice("/announcements/".length));
      const items = (await load(env)).filter((a) => a.id !== id);
      await env.AFG.put("announcements", JSON.stringify(items));
      ctx.waitUntil(caches.default.delete(new Request(url.origin + "/announcements")));
      return json({ ok: true });
    }

    if (path === "/events" && req.method === "POST") {
      const text = await req.text();
      if (text.length > 8000) return json({ error: "too_big" }, 413);
      // The app's upload queue lands here. For now it is only logged (see "wrangler tail" or the Logs tab).
      // To keep the data, add a D1 database or R2 bucket binding and write it here (KV is too small for a busy inbox).
      console.log("event", text);
      return json({ ok: true });
    }

    return json({ error: "not_found" }, 404);
  },
};

const ADMIN_HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>AFG announcements</title><style>
:root{color-scheme:light dark;--b:#f3f3f0;--c:#fff;--t:#111;--m:#666;--l:#ddd}@media(prefers-color-scheme:dark){:root{--b:#000;--c:#151515;--t:#fff;--m:#999;--l:#2a2a2a}}
body{margin:0;background:var(--b);color:var(--t);font:16px system-ui,sans-serif;padding:16px;max-width:560px;margin:auto}
h1{font-size:1.3rem}label{display:block;margin:12px 0 4px;font-size:.8rem;color:var(--m)}
input,select,textarea,button{width:100%;box-sizing:border-box;font:inherit;color:var(--t);background:var(--c);border:1px solid var(--l);border-radius:10px;padding:10px}
button{background:#111;color:#fff;border:0;margin-top:14px;font-weight:600}@media(prefers-color-scheme:dark){button{background:#fff;color:#000}}
.i{background:var(--c);border:1px solid var(--l);border-radius:10px;padding:10px;margin-top:10px}.i b{display:block}.i small{color:var(--m)}.i button{width:auto;margin:8px 0 0;padding:6px 12px;background:transparent;color:#d33;border:1px solid var(--l)}
#m{margin-top:10px;color:var(--m)}</style></head><body>
<h1>AFG announcements</h1>
<label>Admin token (stays in this tab only)</label><input id="t" type="password" autocomplete="off">
<label>Type</label><select id="g"><option>Update</option><option>Exam</option><option>Community</option></select>
<label>Title</label><input id="ti" maxlength="120"><label>Message</label><textarea id="bo" rows="4" maxlength="600"></textarea>
<button id="s">Post announcement</button><div id="m"></div><h1 style="margin-top:28px">Live now</h1><div id="l"></div>
<script>
const $=i=>document.getElementById(i),H=()=>({"content-type":"application/json",authorization:"Bearer "+$("t").value});
const say=x=>$("m").textContent=x;
async function list(){const r=await fetch("/announcements?x="+Date.now());const j=await r.json();$("l").innerHTML="";
 (j.items||[]).forEach(a=>{const d=document.createElement("div");d.className="i";const b=document.createElement("b");b.textContent=a.title;const s=document.createElement("small");s.textContent=a.tag+" · "+a.date;
  const p=document.createElement("div");p.textContent=a.body;const x=document.createElement("button");x.textContent="Delete";x.onclick=async()=>{const r=await fetch("/announcements/"+encodeURIComponent(a.id),{method:"DELETE",headers:H()});say(r.ok?"Deleted":"Wrong token?");list()};
  d.append(b,s,p,x);$("l").append(d)})}
$("s").onclick=async()=>{const r=await fetch("/announcements",{method:"POST",headers:H(),body:JSON.stringify({tag:$("g").value,title:$("ti").value,body:$("bo").value})});
 if(r.ok){say("Posted. Phones get it within about 15 to 20 minutes.");$("ti").value=$("bo").value="";list()}else say(r.status===401?"Wrong token.":"Could not post.")};
list();
</script></body></html>`;
