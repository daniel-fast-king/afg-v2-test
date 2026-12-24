"use strict";
/* ---------- study-files.js · the Library > Materials / PPTX files, one list per subject ----------
   HOW TO ADD A FILE: copy the file into the subject's folder inside  study-materials/  (folders: phy, math, logic, eng, geo, psychology),
   then add ONE line below. n = the file name exactly as in the folder WITHOUT the extension (.pdf .docx .pptx .jpg .png ... are found by themselves),
   t = the title shown on the card, k = pdf | docx | pptx | img, g = (optional) the switch group, like "Materials" / "Lab" for Physics.
   A subject with more than one group gets a switch on top (like Audio / Video). n can also be a list of spellings: n:["Answer to MId Exam","Answer to Mld Exam"].
   Files can sit next to index.html too (leave the folder off: set STUDY_DIRS to "" for that subject). */
const STUDY_BASE="study-materials/";
const STUDY_DIRS={Physics:"phy",Math:"math",Logic:"logic",English:"eng",Geography:"geo",Psychology:"psychology"};
const STUDY_FILES={
 Physics:[
  {g:"Materials",k:"pdf",n:["Answer to MId Exam","Answer to Mld Exam","Answer to Mid Exam"],t:"Answer to Mid exam"},
  {g:"Materials",k:"pdf",n:"PHYSICS FORMULAE SHEET",t:"Physics formulae sheet"},
  {g:"Materials",k:"pdf",n:"Physics 3000 solved problems 41104",t:"Physics 3000 solved problems"},
  {g:"Lab",k:"pdf",n:"General Physics Lab Manual final edited",t:"General Physics Lab Manual"},
  {g:"Lab",k:"pdf",n:"Exper.t-2 (1)",t:"Experiment 2"}
 ],
 Math:[],
 Logic:[],
 English:[
  {k:"pdf",n:"Brief Notes for First Year Students",t:"Brief notes for first year students"},
  {k:"pdf",n:["Teacher's Guide Communicative English I (1)","Teachers Guide"],t:"Teacher’s Guide · Communicative English"},
  {k:"pdf",n:"in_context_2_su (2) (1)",t:"In Context 2"},
  {k:"pdf",n:"pa009-active-and-passive-voice (1) (2)",t:"Active and passive voice"},
  {k:"img",n:"pasive and active",t:"Passive and active"},
  {k:"img",n:["passive-voice-exercises-grammar-drills_135026_1","passive voice exercises"],t:"Passive voice · grammar drills"},
  {k:"img",n:"common collocations",t:"Common collocations"},
  {k:"img",n:"common collocations questions",t:"Common collocations · questions"}
 ],
 Geography:[
  {k:"pptx",n:"GeES-1011 Chap 1-4",t:"GeES-1011 · Chapters 1–4"},
  {k:"pdf",n:"geography short_220807_091304 (1)",t:"Geography short notes"}
 ],
 Psychology:[
  {k:"pptx",n:"psychology best notes (2)",t:"Psychology best notes"}
 ]
};
/* AUTO-LIST: any PDF / Word / PowerPoint you drop into a subject folder (study-materials/phy, math, ...) shows up by itself,
   even without a line above. The list of real files comes from files-manifest.js (made by scripts/make-manifest.js in the build). */
(function(){
 const M=window.AFG_FILES;if(!Array.isArray(M)||!M.length)return;
 const nk=x=>String(x).toLowerCase().replace(/\.(pdf|docx|pptx)$/i,"").replace(/[^a-z0-9]+/g,"");
 const KIND={pdf:"pdf",docx:"docx",pptx:"pptx"};
 Object.keys(STUDY_DIRS).forEach(name=>{
  const dir=STUDY_BASE+STUDY_DIRS[name]+"/",list=STUDY_FILES[name]=STUDY_FILES[name]||[],have=new Set();
  list.forEach(f=>[].concat(f.n).forEach(n=>have.add(nk(String(n).split("/").pop()))));
  const g0=(list.find(x=>x.g)||{}).g;
  M.filter(f=>f.indexOf(dir)===0).forEach(f=>{
   const rel=f.slice(dir.length),base=rel.split("/").pop(),ext=base.split(".").pop().toLowerCase(),key=nk(base);
   if(!KIND[ext]||have.has(key))return;have.add(key);
   const e={k:KIND[ext],n:rel.replace(/\.[^.]+$/,""),t:base.replace(/\.[^.]+$/,"").replace(/[_]+/g," ").replace(/\s+/g," ").trim(),auto:true};
   if(g0)e.g=g0;list.push(e)})});
})();
/* helpers used by library.js */
const sfList=(name,kind)=>(STUDY_FILES[name]||[]).filter(f=>kind!=="slides"||f.k==="pptx").filter(f=>kind!=="notes"||!f.sh||f.g!=="PPTX");
const sfGroups=(name,kind)=>{const g=[];sfList(name,kind).forEach(f=>{const x=f.g||"Materials";if(g.indexOf(x)<0)g.push(x)});return g};
const sfPaths=(name,f)=>{const d=STUDY_DIRS[name];const pre=STUDY_BASE.replace(/\/$/,"")?(STUDY_BASE+(d?d+"/":"")):(d?d+"/":"");return[].concat(f.n).map(n=>pre+n)};
