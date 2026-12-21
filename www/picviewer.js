"use strict";
/* ---------- picviewer.js · "Picture" view of a past exam: the real photos, ONE picture per screen, swipe sideways to turn the page ----------
   Swipe left / right (or use the arrows, or the keyboard arrows on a computer). Pinch or double-tap to zoom, drag to move a zoomed picture.
   FILES: put the photos next to index.html OR inside the exams/ folder. Exact file names from EXAM_FILES (content.js), any of
   .jpg .jpeg .png .webp (capital letters too: .JPG .PNG). Extra pages named  "<name> a" ... "<name> f"  are picked up by themselves.
   To use other names: window.AFG_EXAM_PICS["<exam id>"]={title:"Math · 2017 · Part 1",sub:"Final exams",pages:["a.jpg","b.jpg"]} ---------- */
const PV={
 DIRS:["","exams/","exams/images/"],
 EXT:["jpg","png","jpeg","webp","JPG","PNG","JPEG","WEBP"],
 EXT2:["jpg","png","jpeg","JPG","PNG"],
 XTRA:["a","b","c","d","e","f"],
 probe(u){return new Promise(r=>{const i=new Image();i.onload=()=>r({u,w:i.naturalWidth,h:i.naturalHeight});i.onerror=()=>r(null);i.src=u})},
 async find(base,ext){const E=ext||PV.EXT,enc=base.split("/").map(encodeURIComponent).join("/");for(const d of (base.indexOf("/")>=0?[""]:PV.DIRS)){const rs=await Promise.all(E.map(e=>PV.probe(d+enc+"."+e)));const hit=rs.find(Boolean);if(hit)return hit}return null},
 async load(p){
  const o=(window.AFG_EXAM_PICS||{})[p.id];
  if(o&&o.names)return Promise.all(o.names.map(b=>PV.find(b))).then(a=>a.filter(Boolean));
  if(o&&o.pages)return Promise.all(o.pages.map(PV.probe)).then(a=>a.filter(Boolean));
  const q=p.pic,f=q&&q.ty==="final"&&EXAM_FILES[q.key];if(!f)return{none:"mid"};
  if(!f.pics)return{none:"file",f};
  const got=await Promise.all(f.pics.map(b=>PV.find(b))),out=got.filter(Boolean),base=f.pics[0];
  if(base){const have=new Set(f.pics),ex=await Promise.all(PV.XTRA.map(x=>have.has(base+" "+x)?null:PV.find(base+" "+x,PV.EXT2)));ex.forEach(r=>{if(r)out.push(r)})}
  return out}
};
V.picture=p=>{
 const o=(window.AFG_EXAM_PICS||{})[p.id]||{};
 setTimeout(()=>pvPicMount(p),0);
 return `<div class="pv" id="pv"><div class="pv-top" id="pvtop"><button class="pv-b" data-a="pvback" aria-label="Back">${I("chevL",22,2.4)}</button><div class="pv-t"><b>${esc(o.title||p.title||"Exam")}</b><small>${esc(o.sub||p.sub||"")}</small></div><span class="pv-n" id="pvn">–</span></div>
<main class="pv-sc" id="pvsc"><div class="pv-tr" id="pvtr"><div class="pv-sl"><div class="rd-ld"><i></i><i></i><i></i></div></div></div></main><button class="pv-ar l" id="pvl" aria-label="Previous page">${I("chevL",26,2.4)}</button><button class="pv-ar r" id="pvr" aria-label="Next page">${I("chevL",26,2.4)}</button><div class="pv-z" id="pvz"></div></div>`};

async function pvPicMount(p){
 const root=document.getElementById("pv");if(!root)return;
 const sc=document.getElementById("pvsc"),tr=document.getElementById("pvtr"),n=document.getElementById("pvn"),zc=document.getElementById("pvz"),bl=document.getElementById("pvl"),br=document.getElementById("pvr");
 const pics=await PV.load(p);if(document.getElementById("pvtr")!==tr)return;
 if(!Array.isArray(pics)||!pics.length){
  let m;
  if(pics&&pics.none==="mid")m="No pictures for this paper yet.";
  else if(pics&&pics.none==="file")m="This paper is a "+(pics.f.pdf?"PDF":"Word file")+", not photos.<br>Use the PDF button instead.";
  else{const o2=(window.AFG_EXAM_PICS||{})[p.id],nm=o2&&o2.names?o2.names[0]:((EXAM_FILES[p.pic&&p.pic.key]||{pics:[]}).pics[0])||"name";m="The pictures for this exam aren’t there yet.<br><small>Put them next to index.html or in the exams folder, e.g. “"+esc(nm)+".jpg” or “"+esc(nm)+".png”</small>"}
  tr.innerHTML=`<div class="pv-sl"><div class="rd-em big">${m}</div></div>`;n.textContent="";bl.style.display=br.style.display="none";return}
 tr.innerHTML=pics.map((x,i)=>`<div class="pv-sl"><img class="pv-pg" src="${x.u}" width="${x.w}" height="${x.h}" alt="Page ${i+1}" draggable="false" decoding="async"></div>`).join("");
 const imgs=[...tr.querySelectorAll(".pv-pg")],N=imgs.length,s={i:0,z:1,x:0,y:0,dx:0};
 let zt=0;const chip=t=>{zc.textContent=t;zc.classList.add("on");clearTimeout(zt);zt=setTimeout(()=>zc.classList.remove("on"),1100)};
 const W=()=>sc.clientWidth||window.innerWidth;
 let cur=0,raf=0,vel=0,hist=[];
 const draw=v=>{cur=v;tr.style.transform="translate3d("+v+"px,0,0)"};
 const stop=()=>{cancelAnimationFrame(raf);raf=0};
 /* place(false): follow the finger. place(true): spring to the page, keeping the finger's speed */
 const place=an=>{stop();const to=-s.i*W();if(!an){draw(to+s.dx);return}
  let v=vel,last=performance.now();vel=0;
  const step=now=>{let dt=Math.min(32,now-last);last=now;
   while(dt>0){const h=Math.min(4,dt);dt-=h;v+=(-0.00032*(cur-to)-0.036*v)*h;cur+=v*h}
   if(Math.abs(cur-to)<.5&&Math.abs(v)<.02){draw(to);raf=0;return}
   draw(cur);raf=requestAnimationFrame(step)};
  raf=requestAnimationFrame(step)};
 const setN=()=>{n.textContent=(s.i+1)+"/"+N;bl.classList.toggle("off",s.i===0);br.classList.toggle("off",s.i===N-1)};
 const applyZ=()=>{imgs[s.i].style.transform=s.z===1&&!s.x&&!s.y?"":"translate("+s.x+"px,"+s.y+"px) scale("+s.z+")"};
 const clampPan=()=>{const im=imgs[s.i],mx=Math.max(0,(im.clientWidth*s.z-sc.clientWidth)/2),my=Math.max(0,(im.clientHeight*s.z-sc.clientHeight)/2);s.x=Math.max(-mx,Math.min(mx,s.x));s.y=Math.max(-my,Math.min(my,s.y))};
 const resetZ=()=>{imgs.forEach(im=>{im.style.transform=""});s.z=1;s.x=s.y=0};
 let sv=0;
 const go=(k,an)=>{k=Math.max(0,Math.min(N-1,k));const ch=k!==s.i;if(ch)resetZ();s.i=k;s.dx=0;place(an);setN();
  if(ch){try{RD.P.pos[p.id+"@"]=s.i+1;clearTimeout(sv);sv=setTimeout(RD.save,700)}catch(e){}}};
 bl.onclick=()=>go(s.i-1,true);br.onclick=()=>go(s.i+1,true);
 const key=e=>{if(!document.getElementById("pvtr")){document.removeEventListener("keydown",key);window.removeEventListener("resize",rs);return}if(e.key==="ArrowRight")go(s.i+1,true);else if(e.key==="ArrowLeft")go(s.i-1,true)};
 const rs=()=>{if(!document.getElementById("pvtr")){window.removeEventListener("resize",rs);return}place(false)};
 document.addEventListener("keydown",key);window.addEventListener("resize",rs);
 /* gestures: one finger = turn the page (or move a zoomed picture) · two fingers = zoom · double tap = zoom in / out */
 const pts=new Map(),dist=()=>{const a=[...pts.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)};
 let g1=null,g2=null,lt=0,lx=0,ly=0,pinched=false;
 sc.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"&&e.button!==0)return;try{sc.setPointerCapture(e.pointerId)}catch(_){}
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===2){g2={d:dist()||1,z:s.z};g1=null;pinched=true;s.dx=0;place(false)}
  else if(pts.size===1){pinched=false;stop();vel=0;s.dx=cur+s.i*W();hist=[{x:e.clientX,t:e.timeStamp}];g1={bx:s.dx,x:e.clientX,y:e.clientY,t:performance.now(),sx:s.x,sy:s.y,moved:false}}});
 sc.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===2&&g2){s.z=Math.max(1,Math.min(5,g2.z*dist()/g2.d));clampPan();applyZ();chip(Math.round(s.z*100)+"%");return}
  if(!g1||pts.size!==1)return;
  const dx=e.clientX-g1.x,dy=e.clientY-g1.y;if(!g1.moved&&Math.hypot(dx,dy)>8)g1.moved=true;if(!g1.moved)return;
  if(s.z>1.02){s.x=g1.sx+dx;s.y=g1.sy+dy;clampPan();applyZ()}
  else{const edge=(s.i===0&&dx>0)||(s.i===N-1&&dx<0);const raw=g1.bx+dx;s.dx=edge?raw/3:raw;hist.push({x:e.clientX,t:e.timeStamp});while(hist.length>2&&e.timeStamp-hist[0].t>90)hist.shift();place(false)}});
 const up=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);
  if(g2){if(pts.size<2){g2=null;if(s.z<1.04){resetZ()}else{clampPan();applyZ()}}return}
  if(!g1)return;const m=g1;g1=null;
  if(pinched)return;
  if(m.moved){if(s.z>1.02)return;const h0=hist[0],v=e.timeStamp-hist[hist.length-1].t>80?0:(e.clientX-h0.x)/Math.max(1,e.timeStamp-h0.t);let k=s.i;vel=v;
   if((v<-.3||(s.dx<-W()*.5&&v<.3))&&s.i<N-1)k=s.i+1;else if((v>.3||(s.dx>W()*.5&&v>-.3))&&s.i>0)k=s.i-1;go(k,true);return}
  const now=Date.now();
  if(now-lt<320&&Math.abs(e.clientX-lx)<30&&Math.abs(e.clientY-ly)<30){lt=0;
   if(s.z>1.02)resetZ();else{const r=sc.getBoundingClientRect();s.z=2.5;s.x=(1-s.z)*(e.clientX-(r.left+r.width/2));s.y=(1-s.z)*(e.clientY-(r.top+r.height/2));clampPan();applyZ();chip("250%")}}
  else{lt=now;lx=e.clientX;ly=e.clientY}
  if(s.dx)go(s.i,true)};
 sc.addEventListener("pointerup",up);sc.addEventListener("pointercancel",e=>{up(e);if(!g2&&!g1&&s.dx){go(s.i,true)}});
 sc.addEventListener("wheel",e=>{e.preventDefault();if(e.ctrlKey){s.z=Math.max(1,Math.min(5,s.z*Math.exp(-e.deltaY*.01)));if(s.z<1.04)resetZ();else{clampPan();applyZ()}chip(Math.round(s.z*100)+"%")}
  else if(s.z<=1.02){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){if(e.deltaX>20)go(s.i+1,true);else if(e.deltaX<-20)go(s.i-1,true)}}},{passive:false});
 /* resume where you stopped */
 let k0=0;try{k0=(RD.P.pos[p.id+"@"]||1)-1}catch(e){}
 go(Math.max(0,Math.min(N-1,k0)),false);setN();
 if(N>1)chip("Swipe to turn the page");
}
