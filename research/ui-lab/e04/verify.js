"use strict";
const out=document.getElementById("result"),wrap=document.getElementById("wrap"),key="module-library.ui-r08.e04.v1.verification",paths=["index.html","b.html","c.html"],modes=["a","b","c"],scope=new URL("./",location.href).href;
let count=0;
function log(s){out.textContent+=s+"\n";}
function check(ok,label){if(!ok)throw Error(label);count++;log("PASS "+label);}
async function frame(i,w,h){wrap.replaceChildren();const f=document.createElement("iframe");f.width=w;f.height=h;f.title=modes[i]+" "+w+"×"+h;const ready=new Promise(r=>f.onload=r);f.src=paths[i]+"?verification=1";wrap.append(f);await ready;return f;}
function setup(f){const d=f.contentDocument,q=s=>d.querySelector(s),click=s=>q(s).click(),set=(k,v)=>{q("#setting-"+k).value=v;q("#setting-"+k).dispatchEvent(new f.contentWindow.Event("input",{bubbles:true}));};return {d,q,click,set,w:f.contentWindow};}
function fits(d){return d.documentElement.scrollWidth<=d.documentElement.clientWidth+1;}
function nums(d){return [...d.querySelectorAll(".readout strong")].map(e=>e.textContent).join(",");}
const next=w=>new Promise((resolve,reject)=>{const timer=setTimeout(()=>{w.cancelAnimationFrame(id);reject(Error('frame callback interrupted; rerun with visible foreground frame'));},3000);const id=w.requestAnimationFrame(t=>{clearTimeout(timer);resolve(t);});});
const median=a=>[...a].sort((x,y)=>x-y)[Math.floor(a.length/2)];
const fmt=n=>Number.isFinite(n)?n.toFixed(2):"unavailable";
async function sample(i){
const f=await frame(i,1024,768),{d,q,click,w}=setup(f),p=w.performance,entries=[...p.getEntriesByType("navigation"),...p.getEntriesByType("resource")].filter(e=>new URL(e.name).origin===location.origin);
const nav=p.getEntriesByType("navigation")[0],mark=p.getEntriesByName("e04-ready")[0];if(!nav||!mark)throw Error("missing navigation/ready timing");
const transfer=entries.reduce((n,e)=>n+(e.transferSize||0),0),encoded=entries.reduce((n,e)=>n+(e.encodedBodySize||0),0),decoded=entries.reduce((n,e)=>n+(e.decodedBodySize||0),0);
f.scrollIntoView({block:'start'});await next(w);await next(w);
const lat=[],gaps=[];let last=await next(w),start=last,change=last,increment=true;
while(last-start<650){const now=await next(w);gaps.push(now-last);last=now;if(now-change>=100){const t=p.now();click(increment?".plus":".minus");increment=!increment;const elapsed=p.now()-t;lat.push(elapsed);change=now;}}
const paint=[];for(let j=0;j<5;j++){const t=p.now();click(j%2?".minus":".plus");await next(w);await next(w);paint.push(p.now()-t);}
return {ready:mark.startTime,load:nav.loadEventEnd||nav.domComplete,transfer,encoded,decoded,requests:entries.length,handler:median(lat),paint:median(paint),gap:median(gaps),max:Math.max(...gaps),late:gaps.filter(x=>x>25).length,frames:gaps.length};
}
document.getElementById("run").onclick=async function(){this.disabled=true;document.getElementById("cache").disabled=true;count=0;out.textContent="";try{
for(const [width,height] of [[1024,768],[768,1024],[375,667],[320,568]]){localStorage.removeItem(key);for(let i=0;i<3;i++){const f=await frame(i,width,height),{d,q,click,set,w}=setup(f),tag=width+"×"+height+" "+modes[i].toUpperCase()+" ";
check(w.innerWidth===width&&w.innerHeight===height&&fits(d),tag+" viewport and no horizontal overflow");
check(d.body.dataset.mode===modes[i]&&d.querySelectorAll("svg").length===(i?3:0),tag+" construction");
check(i===0?nums(d)==="54,70,66":nums(d)==="64,51,42"&&q("#saved").textContent.includes("active"),tag+" shared persisted state");
for(const [j,k] of ["valve","pump","cooler"].entries()){const component=d.querySelectorAll(".component")[j],minus=component.querySelector(".minus"),plus=component.querySelector(".plus"),a=minus.getBoundingClientRect(),b=plus.getBoundingClientRect(),v=Number(q("#setting-"+k).value);
minus.click();plus.click();check(Number(q("#setting-"+k).value)===v&&a.width>=44&&a.height>=44&&Math.abs(a.width-b.width)<1&&Math.abs(a.height-b.height)<1,tag+" paired "+k);}
q("#setting-valve").closest("details").open=true;set("valve",10);check(q(".plus").disabled,tag+" upper limit");set("valve",0);check(q(".minus").disabled&&q("#save").disabled,tag+" lower limit");set("valve",7);set("pump",6);set("cooler",6);check(nums(d)==="64,51,42"&&!q("#save").disabled,tag+" equivalent readings");click("#save");check(q("#saved").textContent.includes("active"),tag+" certification");click(".plus");check(q("#saved").textContent.includes("differ"),tag+" retained certificate");click("#undo");check(q("#saved").textContent.includes("active"),tag+" undo");
if(i===2){const rotor=q(".rotor"),pref=w.matchMedia("(prefers-reduced-motion: reduce)").matches;check(parseFloat(w.getComputedStyle(rotor).transitionDuration)===(pref?0:.24),tag+" honors active OS preference");click("#motion-off");check(parseFloat(w.getComputedStyle(rotor).transitionDuration)===0,tag+" explicit reduce motion");click("#motion-off");}
}}
log(count+" functional browser checks passed.");log("Measurements: 3 rounds, rotated order ABC/BCA/CAB. Normal browser cache, no forced cold load; previous checks warmed assets. In-frame 1024×768, foreground while visible, scripted alternating valve actions. Handler = synchronous click/dispatch/render duration; two-frame = time through two rAF callbacks, not input-to-photon; cadence = rAF callback intervals during 650 ms of repeated updates, not GPU/compositor FPS.");
const samples=[[],[],[]];for(let r=0;r<3;r++)for(let j=0;j<3;j++){const i=(r+j)%3;localStorage.removeItem(key);samples[i].push(await sample(i));}
for(let i=0;i<3;i++){const data=samples[i];log(modes[i].toUpperCase()+" "+JSON.stringify(data));const med=k=>fmt(median(data.map(x=>x[k])));log("Median "+modes[i].toUpperCase()+": ready "+med("ready")+" ms, load "+med("load")+" ms, transfer "+med("transfer")+" B, encoded "+med("encoded")+" B, decoded "+med("decoded")+" B, entries "+med("requests")+", handler "+med("handler")+" ms, 2-frame "+med("paint")+" ms, frame gap "+med("gap")+" ms, max gap "+med("max")+" ms; >25 ms "+med("late")+" / "+med("frames")+" intervals.");}log("Measurements complete.");}catch(e){log("FAIL "+e.message);}finally{localStorage.removeItem(key);this.disabled=false;document.getElementById("cache").disabled=false;}};
document.getElementById("cache").onclick=async function(){this.disabled=true;document.getElementById("run").disabled=true;out.textContent="";count=0;try{if(!navigator.serviceWorker||!window.caches)throw Error("Service worker/cache unsupported");const reg=await navigator.serviceWorker.register("sw.js",{scope:"./"});for(let i=0;i<100&&!navigator.serviceWorker.controller;i++)await new Promise(r=>setTimeout(r,200));check(reg.scope===scope&&navigator.serviceWorker.controller?.scriptURL===new URL("sw.js",scope).href,"E04-only scope and controller");
const cache=await caches.open("module-library-ui-r08-e04-v1"),expected=["index.html","b.html","c.html","base.css","graphics.css","motion.css","model.js","graphics.js","app.js","offline.js"],keys=(await cache.keys()).map(r=>r.url);check(keys.length===expected.length&&expected.every(p=>keys.includes(new URL(p,scope).href)),"exact E04 cache allowlist");
for(const p of expected){const res=await fetch(p+"?verification=1");check(res.ok&&res.headers.get("X-E04-Cache")==="v1","cache-served "+p);}
localStorage.removeItem(key);let f=await frame(2,375,667),a=setup(f);a.set("valve",7);a.set("pump",6);a.set("cooler",6);a.click("#save");f=await frame(0,375,667);a=setup(f);check(a.q("#saved").textContent.includes("active")&&nums(a.d)==="64,51,42","cached route reopened with saved state");log(count+" scoped cache checks passed. Physical disconnection not tested.");}catch(e){log("FAIL "+e.message);}finally{localStorage.removeItem(key);this.disabled=false;document.getElementById("run").disabled=false;}};
