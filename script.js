gsap.registerPlugin(ScrollTrigger);
var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
var P = [
 ["VocalClone AI","Real-time detection of AI voice cloning and speaker takeover during high-value transactions, with zero audio retention.",["RawNet2","ECAPA-TDNN","LightGBM","FastAPI","gRPC","Next.js"],"VoiceClone-AI"],
 ["RoadSentinel AI","Finds and explains highway accidents from traffic-camera video, tuned to cut false alarms from normal traffic.",["YOLOv8","ByteTrack","OpenCV","FastAPI"],"RoadSentinel-AI"],
 ["LearnLoop","Turns PDF, image or text syllabi into adaptive study plans with handwritten-answer grading and mastery tracking.",["FastAPI","Tesseract OCR","Groq","Next.js","Tailwind"],"LearnLoop"],
 ["RepoRanger","An autonomous GitHub agent that reviews repos, answers codebase questions with RAG and asks before opening issues.",["LangGraph","Gemini Flash","ChromaDB","FastAPI"],"RepoRanger"],
 ["SkillGPS","Compares a resume to a job description, finds skill gaps and builds a learning roadmap, plus practice and interview modes.",["Sentence-BERT","Llama 3.3 70B","FastAPI","Docker"],"SKILL-GPS"]
];
document.getElementById("plist").innerHTML = P.map(function(p){
 return '<a class="card" target="_blank" rel="noopener" href="https://github.com/ARUNATHESHDR/'+p[3]+'"><h3>'+p[0]+'</h3><p>'+p[1]+'</p><div class="tags">'+p[2].map(function(t){return "<span>"+t+"</span>"}).join("")+'</div><b>View repo ↗</b></a>';
}).join("");

// menu overlay
var mb = document.getElementById("menubtn"), mn = document.getElementById("menu");
function menu(open){ mn.classList.toggle("open",open); mn.setAttribute("aria-hidden",!open); mb.setAttribute("aria-expanded",open); mb.querySelector("span").textContent = open ? "CLOSE" : "MENU"; }
mb.addEventListener("click", function(){ menu(!mn.classList.contains("open")); });
mn.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", function(){ menu(false); }); });
addEventListener("keydown", function(e){ if(e.key==="Escape") menu(false); });

// giant name, split into letters for the 3D entrance
var nm = document.getElementById("name");
"ARUNATHESH".split("").forEach(function(c){ var s=document.createElement("span"); s.className="ch"; s.textContent=c; s.setAttribute("aria-hidden","true"); nm.appendChild(s); });

var bot = document.getElementById("bot"), pad = document.getElementById("pad");
gsap.set(bot, {xPercent:-50, yPercent:-50, transformPerspective:900});

if (!reduce){
 // load intro: everything starts piled in front at the centre, then flies to its place together
 gsap.from(".ch,.ghost,.glass,.pill,.stack,.logo,.links a,.menubtn", {
  x:function(i,el){var r=el.getBoundingClientRect();return innerWidth/2-(r.left+r.width/2);},
  y:function(i,el){var r=el.getBoundingClientRect();return innerHeight*.54-(r.top+r.height/2);},
  scale:2.8, opacity:0, duration:1.8, ease:"power4.inOut", stagger:{amount:.35, from:"center"}, clearProps:"transform,opacity"
 });
 gsap.to(".titleblock", {yPercent:-18, ease:"none", scrollTrigger:{trigger:"#hero", start:"top top", end:"bottom top", scrub:true}});
 document.querySelectorAll(".card").forEach(function(c){
  c.addEventListener("pointermove", function(e){
   var r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
   c.style.setProperty("--mx",(x+.5)*100+"%"); c.style.setProperty("--my",(y+.5)*100+"%");
   gsap.to(c,{rotationY:x*16, rotationX:-y*16, transformPerspective:900, duration:.4});
  });
  c.addEventListener("pointerleave", function(){ gsap.to(c,{rotationX:0, rotationY:0, duration:.6}); });
  gsap.from(c,{y:90, rotationX:-25, opacity:0, duration:1, ease:"power3.out", scrollTrigger:{trigger:c, start:"top 90%"}});
 });
 document.querySelectorAll(".blob").forEach(function(c){
  gsap.to(c,{y:function(){return -document.body.scrollHeight*c.dataset.d*.35}, ease:"none", scrollTrigger:{start:0, end:"max", scrub:true}});
 });
 gsap.from("#about .panel", {y:60, opacity:0, duration:.9, stagger:.12, scrollTrigger:{trigger:"#about", start:"top 70%"}});
}
document.querySelectorAll("[data-n]").forEach(function(el){
 var n=+el.dataset.n, d=+(el.dataset.d||0), s=el.dataset.s||"", o={v:0};
 function paint(){ el.textContent=o.v.toFixed(d)+s; }
 if (reduce){ o.v=n; paint(); return; }
 gsap.to(o,{v:n, duration:1.6, ease:"power2.out", onUpdate:paint, scrollTrigger:{trigger:el, start:"top 85%"}});
});

// ---- robot: starts big in the hero, shrinks and flies as you scroll, lands at the end ----
var xTo=gsap.quickTo(bot,"x",{duration:.8,ease:"power3.out"}), yTo=gsap.quickTo(bot,"y",{duration:.8,ease:"power3.out"});
var rTo=gsap.quickTo(bot,"rotation",{duration:.5}), yawTo=gsap.quickTo(bot,"rotationY",{duration:.7,ease:"power2.inOut"});
var sTo=gsap.quickTo(bot,"scale",{duration:.8}), pitchTo=gsap.quickTo(bot,"rotationX",{duration:.6});
var lastX=0, dir=1, landed=false;
function sm(a,b,v){var t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t);}
function lerp(a,b,t){return a+(b-a)*t;}
function place(){
 var vw=innerWidth, vh=innerHeight, k=vw<700?.62:1, amp=vw<700?.3:.36;
 var max=Math.max(1,document.documentElement.scrollHeight-vh), p=Math.min(1,scrollY/max);
 var hs=sm(.05,.95,scrollY/vh);                          // 0 = hero pose, 1 = free flight
 var hx=vw*.5, hy=vh*.54, hScale=k;
 var wx=vw*.5+Math.sin(p*Math.PI*7)*vw*amp, wy=vh*.36+Math.sin(p*Math.PI*4+1)*vh*.15;
 var depth=.82+.3*Math.sin(p*Math.PI*5+.5);
 var t=sm(.86,.985,p), r=pad.getBoundingClientRect(), tx=r.left+r.width/2, ty=r.top-66*k*1.05;
 var x=lerp(lerp(hx,wx,hs),tx,t), y=lerp(lerp(hy,wy,hs),ty,t), dx=x-lastX; lastX=x;
 var s=lerp(lerp(hScale,k*depth,hs),k*1.05,t);
 if (Math.abs(dx)>2 && hs>.2) dir=dx>0?1:-1;
 xTo(x); yTo(y); sTo(s);
 yawTo(t>.9||hs<.2?0:(dir>0?0:180));                     // turns around in 3D when heading left
 rTo(Math.min(14,Math.abs(dx)*.5)*(1-t)); pitchTo(Math.min(18,Math.abs(dx)*.6)*(1-t));
 var on=p>.985; if(on!==landed){landed=on; bot.classList.toggle("landed",on);}
}
if (reduce){ gsap.set(bot,{x:innerWidth-90,y:innerHeight-90,scale:.6}); }
else {
 var vw0=innerWidth, hs0=vw0<700?.62:1;
 gsap.set(bot,{x:vw0/2,y:innerHeight*.54,scale:0,rotation:-60});
 gsap.to(bot,{scale:hs0,rotation:0,duration:1.6,delay:.3,ease:"back.out(1.7)",onComplete:function(){
  ScrollTrigger.create({start:0,end:"max",onUpdate:place}); place();
 }});
}
addEventListener("resize",function(){ScrollTrigger.refresh(); if(!reduce) place();});
