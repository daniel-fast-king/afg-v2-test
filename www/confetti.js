"use strict";
/* ---------- confetti.js · a short celebration burst. Call confetti() after any win ---------- */
function confetti(o){
 try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch(e){}
 if(document.getElementById("cfx"))return;
 o=o||{};const cv=document.createElement("canvas");cv.id="cfx";
 cv.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999";
 const W=cv.width=innerWidth,H=cv.height=innerHeight,x=cv.getContext("2d");document.body.appendChild(cv);
 const a=(getComputedStyle(document.documentElement).getPropertyValue("--a")||"").trim()||"#ffb800",
  cols=[a,"#ffffff","#ffd23f","#ff5e7e","#4aa8ff","#7CFFB2"],n=o.n||110,P=[];
 for(let i=0;i<n;i++){const L=i%2===0,ang=(L?-62:-118)*Math.PI/180+(Math.random()-.5)*.7,sp=(o.power||15)+Math.random()*10;
  P.push({x:L?W*.08:W*.92,y:H*.86,vx:Math.cos(ang)*sp*(L?1:1),vy:Math.sin(ang)*sp,w:5+Math.random()*6,h:3+Math.random()*5,r:Math.random()*6.28,vr:(Math.random()-.5)*.4,c:cols[i%cols.length],t:0})}
 const t0=performance.now();
 (function f(now){const dt=now-t0;x.clearRect(0,0,W,H);
  P.forEach(p=>{p.vy+=.42;p.vx*=.992;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.globalAlpha=Math.max(0,Math.min(1,(2300-dt)/700));x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()});
  if(dt<2300)requestAnimationFrame(f);else cv.remove()})(t0);
}
