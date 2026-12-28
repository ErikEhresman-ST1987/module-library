"use strict";
const M=E05B,$=id=>document.getElementById(id),verification=new URLSearchParams(location.search).get("verification")==="1",key="module-library.ui-r08.e05.b.v1"+(verification?".verification":"");
let s=M.initial(),storageOK=true,restoreFailed=false;
try{s=M.restore(localStorage.getItem(key));}catch{storageOK=false;restoreFailed=true;}
const labels={flow:"Flow",pressure:"Pressure",temperature:"Temperature"}, units={flow:"points",pressure:"points",temperature:"points"};
const readings={}, controls={};
for(const k of Object.keys(M.ranges)){const div=document.createElement("article");div.className="reading";div.innerHTML='<h2>'+labels[k]+'</h2><div class="readout"><strong></strong><span class="unit"> '+units[k]+'</span></div><div class="band"><span class="target"></span><span class="needle"></span></div><p>Target '+M.ranges[k].join("–")+' <b class="state"></b></p>';const [lo,hi]=M.ranges[k];div.querySelector(".target").style.cssText="left:"+lo+"%;width:"+(hi-lo)+"%";$("readings").append(div);readings[k]=div;}

const directions={valve:["Close","Open"],pump:["Slower","Faster"],cooler:["Slower","Faster"]};
for(const k of M.keys){
const node=document.createElement("article");node.className="component";node.innerHTML='<h3>'+M.names[k]+'</h3><p class="setting"><strong></strong> / 10</p><div class="equipment">'+(window.equipmentPictures?.[k]||'')+'<div class="paired"><button class="minus" aria-label="'+directions[k][0]+' '+M.names[k]+' one step">− '+directions[k][0]+'</button><button class="plus" aria-label="'+directions[k][1]+' '+M.names[k]+' one step">+ '+directions[k][1]+'</button></div></div><details class="exact"><summary>Exact setting</summary><label for="setting-'+k+'">Set '+M.names[k]+'</label><input type="range" id="setting-'+k+'" min="0" max="10" step="1"></details><div class="component-followup"><button type="button" class="record">Record finding</button><span class="component-count"></span></div>';
node.querySelector(".record").addEventListener("click",()=>{$("finding-component").value=k;$("finding-text").focus();});
const set=v=>dispatch({type:"set",key:k,value:v});node.querySelector("input").addEventListener("input",e=>set(Number(e.target.value)));node.querySelector(".minus").addEventListener("click",()=>set(s.values[k]-1));node.querySelector(".plus").addEventListener("click",()=>set(s.values[k]+1));$("controls").append(node);controls[k]=node;}
function render(){for(const k of M.keys){const n=controls[k],v=s.values[k];n.querySelector(".setting strong").textContent=v;for(const input of n.querySelectorAll("input"))input.value=v;for(const b of n.querySelectorAll(".plus"))b.disabled=v===10;for(const b of n.querySelectorAll(".minus"))b.disabled=v===0;n.querySelector(".component-count").textContent=s.findings.filter(f=>f.component===k&&!f.resolved).length+" unresolved";for(const rotor of n.querySelectorAll(".rotor"))rotor.style.transform="rotate("+(v*27)+"deg)";}
for(const [k,v] of Object.entries(M.readings(s.values))){const node=readings[k],status=M.status(k,v);node.querySelector(".readout strong").textContent=v;node.querySelector(".state").textContent=status;node.dataset.state=status;node.querySelector(".needle").style.left=Math.min(100,Math.max(0,v))+"%";}
$("overall").textContent=M.ready(s.values)?"Ready to certify":"Adjustment needed";$("overall").dataset.ready=String(M.ready(s.values));$("save").disabled=!M.ready(s.values);$("undo").disabled=!s.history.length;
$("saved").textContent=s.saved?(M.same(s.values,s.saved)?"Certified configuration active.":"Certified configuration retained; current settings differ.")+" Saved: "+M.keys.map(k=>M.names[k]+" "+s.saved[k]).join(" · "):"No configuration certified yet.";
}

function renderFindings(){
const open=s.findings.filter(f=>!f.resolved),closed=s.findings.filter(f=>f.resolved);
$("open-count").textContent=open.length+" unresolved";
$("resolved-summary").textContent="Resolved ("+closed.length+")";
$("empty").hidden=!!open.length;$("resolved-empty").hidden=!!closed.length;
for(const [id,items] of [["unresolved",open],["resolved",closed]]){
const list=$(id);list.replaceChildren();
for(const f of items){
const li=document.createElement("li"),name=document.createElement("strong"),note=document.createElement("p"),button=document.createElement("button");
name.textContent=M.names[f.component];note.textContent=f.text;
button.type="button";button.textContent=f.resolved?"Reopen":"Resolve";button.setAttribute("aria-label",button.textContent+" "+M.names[f.component]+" finding: "+f.text);button.dataset.findingId=f.id;
button.addEventListener("click",()=>{
dispatch({type:f.resolved?"reopen":"resolve",id:f.id},f.resolved?"Finding reopened.":"Finding resolved.",true);
const opposite=$(f.resolved?"unresolved":"resolved").querySelector('[data-finding-id="'+f.id+'"]');
if(f.resolved||$("resolved-details").open)opposite?.focus();else $("resolved-summary").focus();
});
li.append(name,note,button);list.append(li);
}}
}
function dispatch(a,msg="",work=false){
const next=M.transition(s,a);if(next===s)return false;
const changedFindings=next.findings!==s.findings;s=next;
if(a.type==="reset")restoreFailed=false;
if(!restoreFailed){try{localStorage.setItem(key,JSON.stringify(s));storageOK=true;}catch{storageOK=false;}}
render();if(changedFindings)renderFindings();
const message=restoreFailed?"Saved trial could not be read; changes are temporary until confirmed reset.":!storageOK?"Local storage unavailable; changes remain in this page only.":msg;
$(work?"finding-feedback":"feedback").textContent=message;
return true;
}
$("finding-form").addEventListener("submit",e=>{
e.preventDefault();
const text=$("finding-text").value,component=$("finding-component").value;
if(!M.keys.includes(component)||!text.trim()||text.length>200){$("finding-feedback").textContent="Choose a component and enter a finding of 1–200 characters.";$(!M.keys.includes(component)?"finding-component":"finding-text").focus();return;}
if(dispatch({type:"add",component,text},"Finding added.",true)){$("finding-text").value="";$("finding-text").focus();}
});
$("undo").addEventListener("click",()=>dispatch({type:"undo"},"Previous adjustment restored."));
$("save").addEventListener("click",()=>dispatch({type:"save"},"Stable loop certified."));
$("reset").addEventListener("click",()=>{if(confirm("Reset trial? This clears all settings, adjustment history, saved certification, and all unresolved and resolved findings.")){
dispatch({type:"reset"},"Trial reset.");$("finding-form").reset();$("resolved-details").open=false;$("finding-feedback").textContent="";
}});
const motionOff=$("motion-off");motionOff.addEventListener("change",()=>{document.documentElement.dataset.motion=motionOff.checked?"off":"auto";});
render();renderFindings();performance.mark("e05-b-ready");if(!storageOK)$("feedback").textContent="Saved trial could not be read; changes are temporary until confirmed reset.";
