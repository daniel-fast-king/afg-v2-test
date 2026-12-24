"use strict";
/* ---------- library.js · Study library ----------
   Two choices on top: FILES and MEDIA.
   FILES has three kinds (Study materials, PPTX, Short notes); under them the subjects sit as small, even cards.
   MEDIA is drawn by media.js (podcast and video).
   The old page keys still work from other screens: "notes", "slides", "short" open Files, "pod" opens Media. */
const LFILES=[["notes","Materials","notebook"],["short","Short notes","file"],["slides","PPTX","pres"]];
const LTITLE={notes:"Study materials",slides:"PPTX",short:"Short notes",pod:"Podcast & Video"};
const LGLY={Physics:"ψ",Math:"∫",Logic:"∴",English:"Aa",Geography:"◎",Psychology:"Ψ"};
const libCount=(k,name)=>k==="short"?SN_CHAPTERS+" chapters":(n=>n?n+(n===1?" file":" files"):"Coming soon")(sfList(name,k).length);
const SFC={pdf:"#e5484d",pptx:"#f08a24",docx:"#3b82f6",img:"#22a06b"},SFL={pdf:"PDF",pptx:"PPT",docx:"DOC",img:"IMG"},SFN={pdf:"PDF",pptx:"PowerPoint",docx:"Word",img:"Picture"};
const sfIcon=k=>`<svg class="sfi" viewBox="0 0 44 54" width="40" height="49" aria-hidden="true"><path d="M6 2h22l12 12v36a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="${SFC[k]||"#888"}"/><path d="M28 2l12 12H30a2 2 0 0 1-2-2z" fill="#fff" fill-opacity=".38"/><text x="22" y="41" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="11" fill="#fff">${SFL[k]||"FILE"}</text></svg>`;
function libSubjects(k){
  if(k==="short")return `<p class="mut snhint">Pick a subject</p><div class="lsg">${SUBJECTS.map((s,i)=>`<button class="lsc t${i%3}" data-a="lsub" data-v="${i}" aria-label="${esc(s.name)}, ${libCount(k,s.name)}"><span class="lsgl">${LGLY[s.name]||"•"}</span><span class="lsnm">${esc(s.name)}</span><span class="lsct">${libCount(k,s.name)}</span></button>`).join("")}</div>`;
  const HIDE=k==="notes"?["Logic","Math"].filter(n=>!sfList(n,k).length):[];return `<p class="mut snhint">Pick a subject</p><div class="lwl">${SUBJECTS.map((s,i)=>HIDE.includes(s.name)?"":`<button class="lsr" data-a="lsub" data-v="${i}" aria-label="${esc(s.name)}, ${libCount(k,s.name)}"><span class="lsgl2 t${i%3}">${LGLY[s.name]||"•"}</span><span class="f1"><b>${esc(s.name)}</b><small>${libCount(k,s.name)}</small></span><span class="lsar">${I("chevR",18,2.4)}</span></button>`).join("")}</div>`;
}
function libSoon(){return `<div class="lsoon"><span class="lsoon-i">${I("pres",30,2)}</span><em>Coming soon</em><h3 class="disp">PPTX slides</h3><p>Lecture slides for every subject are on the way. Your materials and short notes are ready to use right now.</p><button class="btn btn-p" data-a="ltab" data-v="notes">${I("notebook",16)}Open Materials</button></div>`}
V.library=p=>{
  const k=p.k||"notes",media=k==="pod";
  const top=`<div class="lseg" role="tablist" aria-label="Library"><button role="tab" aria-selected="${!media}" class="${media?"":"on"}" data-a="ltop" data-v="files">${I("file",17)}<span>Files</span></button><button role="tab" aria-selected="${media}" class="${media?"on":""}" data-a="ltop" data-v="pod">${I("head",17)}<span>Media</span></button></div>`;
  const kinds=media?"":`<div class="lkd">${LFILES.map(x=>`<button class="${k===x[0]?"on":""}" data-a="ltab" data-v="${x[0]}">${I(x[2],14)}<span>${x[1]}</span></button>`).join("")}</div>`;
  return `<div class="scr">${topBar("LIBRARY")}<div class="px"><p class="eyebrow">Pocket library</p><h1 class="disp" style="font-size:2rem;margin-top:6px"><span style="font-weight:500">Study</span> ${media?"Media":"Files"}</h1>${top}${kinds}${media?mdView():k==="slides"&&!SUBJECTS.some(s=>sfList(s.name,"slides").length)?libSoon():libSubjects(k)}</div></div>`;
};
/* one subject of Study materials / PPTX: its files */
V.libsub=p=>{
  const s=SUBJECTS[p.si||0],k=p.k||"notes",grs=sfGroups(s.name,k),g=grs.indexOf(p.g)>=0?p.g:grs[0],items=sfList(s.name,k).map((f,i)=>({f,i})).filter(x=>(x.f.g||"Materials")===g);
  const sw=grs.length>1?`<div class="mdseg" role="tablist" style="grid-template-columns:repeat(${grs.length},1fr)">${grs.map(x=>`<button role="tab" aria-selected="${x===g}" class="${x===g?"on":""}" data-a="lgrp" data-v="${esc(x)}"><span>${esc(x)}</span><i>${sfList(s.name,k).filter(f=>(f.g||"Materials")===x).length}</i></button>`).join("")}</div>`:"";
  const row=x=>`<button class="sfr${sfOff(s.name,x.f)?" off":""}" data-a="sfopen" data-v="${esc(s.name)}|${x.i}|${k}">${sfIcon(x.f.k)}<span class="f1"><b>${esc(x.f.t)}</b><small>${SFN[x.f.k]||"File"}${sfState(s.name,x.f)}</small></span><span class="lsar">${I("chevR",18,2.4)}</span></button>`;
  return `<div class="scr">${topBar(s.name.toUpperCase())}<div class="px"><p class="eyebrow">${LTITLE[k]}</p><h1 class="disp" style="font-size:2rem;margin-top:6px">${esc(s.name)}</h1>${sw}<div class="lwl" style="margin-top:12px">${items.length?items.map(row).join(""):`<div class="mdem">${I("file",22)}<b>Nothing added yet</b><p class="mut">${esc(s.name)} ${LTITLE[k].toLowerCase()} will appear here once they are added.</p></div>`}</div></div></div>`;
};
/* the tap handlers (H.ltop, H.lsub) live at the end of shortnotes.js, because H is created in actions.js which loads after this file */

/* status under each file: ready / downloaded / tap to download / not available yet */
const sfSt=(n,f)=>f.sh?"cloud":window.AFGVault?AFGVault.state(sfPaths(n,f),[f.k==="pptx"?"ppt":f.k==="docx"?"doc":"pdf"]):"bundled";
const sfOff=(n,f)=>f.k!=="img"&&sfSt(n,f)==="none";
const sfState=(n,f)=>{if(f.k==="img")return"";const t=sfSt(n,f);return t==="none"?" · Not available yet":t==="cloud"?" · Tap to download":t==="vault"?" · Downloaded":t==="wait"?" · Checking…":""};
