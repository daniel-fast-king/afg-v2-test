"use strict";
/* ---------- content.js · the app's data: profile, subjects, library, questions, weak spots, announcements, leaderboard, syllabus ----------
   Sample data lives here and nowhere else. Edit this file to change what the screens show. Loaded before every screen file. */
const BOT="AFG_registration_bot";
const PROFILE={nickname:"Abeba K.",avatar:"🦊",campus:"Arba Minch",level:"Starter",rank:999,coins:0,streak:0,bestStreak:0,hours:0,joined:"Nov 2026"};
const SUBJECTS=[{name:"Physics",code:"PHYS 101",topic:"Motion & forces",papers:9,years:["2017","2016","2014","Set A"]},{name:"Math",code:"MATH 101",topic:"Limits & calculus",papers:12,years:["2017","2016","2015","2014","2012"]},{name:"Logic",code:"PHIL 101",topic:"Fallacies & arguments",papers:7,years:["2017","Set A"]},{name:"English",code:"ENGL 101",topic:"Academic writing",papers:14,years:["2016","Set A","Set B","Set C"]},{name:"Geography",code:"GEOG 101",topic:"Ethiopia & the Horn",papers:6,years:["2017","2016","2014","2012"]},{name:"Psychology",code:"PSYC 101",topic:"Mind & learning",papers:8,years:["2017","2016","2015","Set A","Set B"]}];
const LIB=[{id:"notes-0",kind:"notes",title:"Physics Ch1 · Motion & Kinematics",meta:"2.1 MB · PDF",sizeMb:2.1,tone:"accent",subject:"Physics"},{id:"notes-1",kind:"notes",title:"Math Ch3 · Limits & Continuity",meta:"3.4 MB · PDF",sizeMb:3.4,tone:"hot",subject:"Math"},{id:"notes-2",kind:"notes",title:"Logic Ch2 · Informal Fallacies",meta:"1.2 MB · PDF",sizeMb:1.2,tone:"card",subject:"Logic"},{id:"slides-0",kind:"slides",title:"Physics Lecture 4 · Newton's Laws",meta:"18 slides · 5.0 MB",sizeMb:5,tone:"hot",subject:"Physics"},{id:"slides-1",kind:"slides",title:"English · Essay Structure & Grammar",meta:"24 slides · 7.0 MB",sizeMb:7,tone:"accent",subject:"English"},{id:"pod-0",kind:"pod",title:"Physics: Motion Made Easy",meta:"10:00 · 9.0 MB",sizeMb:9,tone:"hot",subject:"Physics"},{id:"pod-1",kind:"pod",title:"Exam Stress, Solved",meta:"10:00 · 8.0 MB",sizeMb:8,tone:"accent",subject:"Psychology"}];
const QS=[{id:"q1",type:"tf",subject:"Physics",topic:"Kinematics",prompt:"Velocity is a scalar quantity.",options:["True","False"],answerIndex:1,answerText:"False",explanation:"Velocity has both magnitude and direction, so it is a vector."},{id:"q2",type:"choose",subject:"Physics",topic:"Forces",prompt:"Which is the SI unit of force?",options:["Joule","Newton","Watt","Pascal"],answerIndex:1,answerText:"Newton",explanation:"From F = ma, 1 N = 1 kg·m/s²."},{id:"q3",type:"fill",subject:"Physics",topic:"Kinematics",prompt:"Average speed = distance ÷ ___",options:["mass","time","force","area"],answerIndex:1,answerText:"time",explanation:"Speed measures how much distance is covered per unit of time."},{id:"q4",type:"match",subject:"Logic",topic:"Fallacies",prompt:"Match 'Attacking the person instead of the argument':",options:["A · Straw man","B · Ad hominem","C · Red herring","D · Slippery slope"],answerIndex:1,answerText:"B · Ad hominem",explanation:"Ad hominem targets the speaker's character rather than their reasoning."},{id:"q5",type:"workout",subject:"Physics",topic:"Kinematics",prompt:"A bus from Arba Minch travels 120 km in 2 hours. Find its average speed.",answerText:"v = 120 km ÷ 2 h = 60 km/h",explanation:"Divide total distance (120 km) by total time (2 h)."}];
const WEAK=[{subject:"Physics",topic:"Kinematics",subtopic:"Projectile range & time of flight",accuracy:48,missed:6},{subject:"Math",topic:"Limits",subtopic:"One-sided limits at discontinuities",accuracy:54,missed:5},{subject:"Logic",topic:"Syllogisms",subtopic:"Venn diagrams for categorical forms",accuracy:61,missed:4}];
const ANN=[];
const BOARD={week:{podium:[],rows:[]},all:{podium:[],rows:[]},campus:{podium:[],rows:[]}};
const SYL={Physics:[["Motion & Kinematics","Distance & displacement|Speed & velocity|Acceleration|Projectile motion"],["Forces & Newton's Laws","Newton's first law|Newton's second law (F = ma)|Newton's third law|Friction"],["Work, Energy & Power","Work|Kinetic & potential energy|Power"]],Math:[["Functions & Graphs","Domain & range|Types of functions|Composition & inverses"],["Exponentials & Logarithms","Exponential functions|Logarithms|Growth & decay"],["Limits & Continuity","Limit definition|One-sided limits|Continuity"],["Derivatives","Rules of differentiation|Chain rule|Applications"]],Logic:[["Intro to Logic","Statements & arguments|Validity & soundness"],["Informal Fallacies","Ad hominem|Straw man|Red herring|Slippery slope"],["Syllogisms","Categorical forms|Venn diagrams|Validity rules"]],English:[["Academic Writing","Thesis statements|Paragraph structure|Citing sources"],["Essay Structure & Grammar","Introduction|Body paragraphs|Conclusion|Common grammar errors"],["Reading Skills","Skimming & scanning|Main ideas|Making inferences"]],Geography:[["Physical Geography of Ethiopia","Highlands & Rift Valley|Rivers & lakes|Climate zones"],["The Horn of Africa","Countries & borders|Resources"],["Population & Settlement","Population growth|Migration"]],Psychology:[["Intro to Psychology","Branches of psychology|Research methods"],["Learning & Memory","Classical conditioning|Operant conditioning|Memory stages"],["Motivation & Stress","Motivation theories|Coping with stress"]]};
const chapters=s=>(SYL[s]||[]).map((c,i)=>({n:i+1,t:c[0],s:c[1].split("|")}));
const TIPS=["Tap me for a study tip, freshman!","One past exam a day keeps panic away","Physics formulas click faster with practice","Your streak is alive, keep it glowing","Stuck? Ask AI from your own notes"];
const SLIDES=[{title:"Welcome to Arba Minch Guide",body:"Everything a freshman needs, in one pocket-ready place.",tag:"Selam, freshman"},{title:"Past exams, notes & slides",body:"Open them in one tap, anywhere on campus.",tag:"Always with you"},{title:"Test yourself, earn sparks",body:"Practice with instant explanations, build streaks, climb the board.",tag:"QuantSpark"},{title:"Track your progress",body:"See your streak, weekly hours and weak spots in one clear view.",tag:"Your growth"},{title:"Ask AI from your notes",body:"Get clear step-by-step help grounded in freshman courses.",tag:"Smart tutor"}];

/* ---------- the exam files you have (final exams). Names are exactly your file names, WITHOUT the extension (.jpg .jpeg .png .webp are tried);
   put them in the exams/ folder. pics = photo pages in reading order. pdf / doc = the file is not a photo (opens from the PDF button, not Picture).
   Papers whose year is unknown are shown as "Set A, 2, 3". ---------- */
const EXAM_FILES={
 "Psychology|2017":{pics:["psyco 2017","psyco 2017 a","psyco 2017 b","psyco 2017 c"]},
 "Psychology|2016":{pics:["psyco 2016","psyco 2016 a","psyco 2016 b","psyco 2016 c","psyco 2016 d","psyco 2016 e"]},
 "Psychology|2015":{pics:["psyco 2015","psyco 2015 a","psyco 2015 b","psyco 2015 c"]},
 "Psychology|Set A":{pdf:"psyco yearX.pdf"},
 "Psychology|Set B":{pdf:"psyco yearY.pdf"},
 "Physics|2017":{pics:["phy 2017","phy 2017 a","phy 2017 b","phy 2017 c","phy 2017 d"]},
 "Physics|2016":{pics:["phy 2016","phy 2016 a","phy 2016 b"]},
 "Physics|2014":{pics:["phy 2014","phy 2014 a"]},
 "Physics|Set A":{pics:["phy yearX","phy yearX a","phy yearX b"]},
 "Math|2017":{pics:["math 2017","math 2017 a"]},
 "Math|2016":{pics:["math 2016","math 2016 a"]},
 "Math|2015":{pics:["math 2015","math 2015 a"]},
 "Math|2014":{pics:["math 2014","math 2014 a"]},
 "Math|2012":{pdf:"math 2012.pdf"},
 "Logic|2017":{pics:["logic 2017","logic 2017 a","logic 2017 b","logic 2017 c"]},
 "Logic|Set A":{pdf:"logic yearX.pdf"},
 "Geography|2017":{pics:["geo 2017","geo 2017 a","geo 2017 b"]},
 "Geography|2016":{pics:["geo 2016","geo 2016 a","geo 2016 b"]},
 "Geography|2014":{pics:["geo 2014","geo 2014 a","geo 2014 b","geo 2014 c"]},
 "Geography|2012":{pdf:"geo 2012.pdf"},
 "English|2016":{pics:["eng 2016","eng 2016 1","eng 2016 2","eng 2016 3","eng 2016 4"]},
 "English|Set A":{doc:"eng yearX.docx"},
 "English|Set B":{doc:"eng yearY.docx"},
 "English|Set C":{doc:"eng yearZ.docx"}
};
