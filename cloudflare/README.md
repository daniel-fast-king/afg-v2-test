# AFG Worker (announcements + uploads)

The app only needs the **public address** of this Worker. Put it in `www/config.js`:

    const AFG_SYNC_API="https://afg-api.YOURNAME.workers.dev";

Never put a Cloudflare API token, account key or the ADMIN_TOKEN anywhere inside `www/`. An APK can be unpacked by anyone.

## Option A · in the Cloudflare dashboard (works from a phone browser)
1. Workers & Pages > Create > Worker > name it `afg-api` > Deploy > Edit code > paste all of `worker.js` > Deploy.
2. Storage & Databases > KV > Create a namespace called `AFG`.
3. Your Worker > Settings > Bindings > Add > KV namespace > variable name `AFG` > pick that namespace.
4. Your Worker > Settings > Variables and Secrets > Add > type **Secret** > name `ADMIN_TOKEN` > a long random value (16+ characters).
5. Open `https://afg-api.YOURNAME.workers.dev/admin`, type the token, post an announcement.

## Option B · with wrangler (computer)
    npm i -g wrangler && wrangler login
    wrangler kv namespace create AFG        # paste the printed id into wrangler.toml
    wrangler secret put ADMIN_TOKEN
    wrangler deploy

Notes: the list is cached for 2 minutes at Cloudflare, and phones check about every 15 minutes (Android's minimum for background work).
