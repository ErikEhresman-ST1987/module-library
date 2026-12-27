"use strict";
const M=E04,$=id=>document.getElementById(id),mode=document.body.dataset.mode,verification=new URLSearchParams(location.search).get("verification")==="1",key="module-library.ui-r08.e04.v1"+(verification?".verification":"");
let s=M.initial(),storageOK=true;
try{s=M.restore(localStorage.getItem(key));}catch{storageOK=false;}
s=M.transition(s,{type:"mode",mode});
if(verification)for(const a of document.querySelectorAll("nav a"))a.href+="?verification=1";
const labels={flow:"Flow",pressure:"Pressure",temperature:"Temperature"}, units={flow:"points",pressure:"points",temperature:"points"};
const readings={}, controls={};
for(const k of Object.keys(M.ranges)){const div=document.createElement("article");div.className="reading";div.innerHTML='<h2>'+labels[k]+'</h2><div class="readout"><strong></strong><span class="unit"> '+units[k]+'</span></div><div class="band"><span class="target"></span><span class="needle"></span></div><p>Target '+M.ranges[k].join("–")+' <b class="state"></b></p>';const [lo,hi]=M.ranges[k];div.querySelector(".target").style.cssText="left:"+lo+"%;width:"+(hi-lo)+"%";$("readings").append(div);readings[k]=div;}

const directions={valve:["Close","Open"],pump:["Slower","Faster"],cooler:["Slower","Faster"]};
for(const k of M.keys){
const node=document.createElement("article");node.className="component";node.innerHTML='<h3>'+M.names[k]+'</h3><p class="setting"><strong></strong> / 10</p><div class="equipment">'+(window.equipmentPictures?.[k]||'')+'<div class="paired"><button class="minus" aria-label="'+directions[k][0]+' '+M.names[k]+' one step">− '+directions[k][0]+'</button><button class="plus" aria-label="'+directions[k][1]+' '+M.names[k]+' one step">+ '+directions[k][1]+'</button></div></div><details class="exact"><summary>Exact setting</summary><label for="setting-'+k+'">Set '+M.names[k]+'</label><input type="range" id="setting-'+k+'" min="0" max="10" step="1"></details>';
const set=v=>dispatch({type:"set",key:k,value:v});node.querySelector("input").addEventListener("input",e=>set(Number(e.target.value)));node.querySelector(".minus").addEventListener("click",()=>set(s.values[k]-1));node.querySelector(".plus").addEventListener("click",()=>set(s.values[k]+1));$("controls").append(node);controls[k]=node;}
function render(){for(const k of M.keys){const n=controls[k],v=s.values[k];n.querySelector(".setting strong").textContent=v;for(const input of n.querySelectorAll("input"))input.value=v;for(const b of n.querySelectorAll(".plus"))b.disabled=v===10;for(const b of n.querySelectorAll(".minus"))b.disabled=v===0;for(const rotor of n.querySelectorAll(".rotor"))rotor.style.transform="rotate("+(v*27)+"deg)";}
for(const [k,v] of Object.entries(M.readings(s.values))){const node=readings[k],status=M.status(k,v);node.querySelector(".readout strong").textContent=v;node.querySelector(".state").textContent=status;node.dataset.state=status;node.querySelector(".needle").style.left=Math.min(100,Math.max(0,v))+"%";}
$("overall").textContent=M.ready(s.values)?"Ready to certify":"Adjustment needed";$("overall").dataset.ready=String(M.ready(s.values));$("save").disabled=!M.ready(s.values);$("undo").disabled=!s.history.length;
$("saved").textContent=s.saved?(M.same(s.values,s.saved)?"Certified configuration active.":"Certified configuration retained; current settings differ.")+" Saved: "+M.keys.map(k=>M.names[k]+" "+s.saved[k]).join(" · "):"No configuration certified yet.";
}

function dispatch(a,msg=""){s=M.transition(s,a);try{localStorage.setItem(key,JSON.stringify(s));storageOK=true;}catch{storageOK=false;}render();$("feedback").textContent=storageOK?msg:"Local storage unavailable; settings remain in this page only.";}
$("undo").addEventListener("click",()=>dispatch({type:"undo"},"Previous adjustment restored."));
$("save").addEventListener("click",()=>dispatch({type:"save"},"Stable loop certified."));
$("reset").addEventListener("click",()=>{if(confirm("Reset the synthetic settings, history and certification?"))dispatch({type:"reset"},"Trial reset.");});
const motionOff=$("motion-off");if(motionOff)motionOff.addEventListener("change",()=>{document.documentElement.dataset.motion=motionOff.checked?"off":"auto";});
render();performance.mark("e04-ready");if(!storageOK)$("feedback").textContent="Local storage unavailable; settings remain in this page only.";
