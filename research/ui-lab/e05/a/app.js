"use strict";
const M=E05A,$=id=>document.getElementById(id),verification=new URLSearchParams(location.search).get("verification")==="1",key="module-library.ui-r08.e05.a.v1"+(verification?".verification":"");
let s=M.initial(),storageOK=true;
try{s=M.restore(localStorage.getItem(key));}catch{storageOK=false;}
const labels={flow:"Flow",pressure:"Pressure",temperature:"Temperature"}, units={flow:"points",pressure:"points",temperature:"points"};
const readings={}, controls={};
for(const k of Object.keys(M.ranges)){const div=document.createElement("article");div.className="reading";div.innerHTML='<h2>'+labels[k]+'</h2><div class="readout"><strong></strong><span class="unit"> '+units[k]+'</span></div><div class="band"><span class="target"></span><span class="needle"></span></div><p>Target '+M.ranges[k].join("–")+' <b class="state"></b></p>';const [lo,hi]=M.ranges[k];div.querySelector(".target").style.cssText="left:"+lo+"%;width:"+(hi-lo)+"%";$("readings").append(div);readings[k]=div;}

const directions={valve:["Close","Open"],pump:["Slower","Faster"],cooler:["Slower","Faster"]};
for(const k of M.keys){
const node=document.createElement("article");node.className="component";node.innerHTML='<h3>'+M.names[k]+'</h3><p class="setting"><strong></strong> / 10</p><div class="equipment">'+(window.equipmentPictures?.[k]||'')+'<div class="paired"><button class="minus" aria-label="'+directions[k][0]+' '+M.names[k]+' one step">− '+directions[k][0]+'</button><button class="plus" aria-label="'+directions[k][1]+' '+M.names[k]+' one step">+ '+directions[k][1]+'</button></div></div><details class="exact"><summary>Exact setting</summary><label for="setting-'+k+'">Set '+M.names[k]+'</label><input type="range" id="setting-'+k+'" min="0" max="10" step="1"></details><button class="record" type="button"></button>';
const set=v=>dispatch({type:"set",key:k,value:v});node.querySelector("input").addEventListener("input",e=>set(Number(e.target.value)));node.querySelector(".minus").addEventListener("click",()=>set(s.values[k]-1));node.querySelector(".plus").addEventListener("click",()=>set(s.values[k]+1));node.querySelector(".record").addEventListener("click",()=>{const select=$("finding-component"),input=$("finding-text");if(input.value.trim()&&select.value&&select.value!==k){$("finding-feedback").textContent="Finish your current finding or change equipment explicitly.";}else{select.value=k;$("finding-feedback").textContent="";}input.focus();});$("controls").append(node);controls[k]=node;}
function renderCommissioning(){for(const k of M.keys){const n=controls[k],v=s.values[k];n.querySelector(".setting strong").textContent=v;for(const input of n.querySelectorAll("input"))input.value=v;for(const b of n.querySelectorAll(".plus"))b.disabled=v===10;for(const b of n.querySelectorAll(".minus"))b.disabled=v===0;for(const rotor of n.querySelectorAll(".rotor"))rotor.style.transform="rotate("+(v*27)+"deg)";}
for(const [k,v] of Object.entries(M.readings(s.values))){const node=readings[k],status=M.status(k,v);node.querySelector(".readout strong").textContent=v;node.querySelector(".state").textContent=status;node.dataset.state=status;node.querySelector(".needle").style.left=Math.min(100,Math.max(0,v))+"%";}
$("overall").textContent=M.ready(s.values)?"Ready to certify":"Adjustment needed";$("overall").dataset.ready=String(M.ready(s.values));$("save").disabled=!M.ready(s.values);$("undo").disabled=!s.history.length;
$("saved").textContent=s.saved?(M.same(s.values,s.saved)?"Certified configuration active.":"Certified configuration retained; current settings differ.")+" Saved: "+M.keys.map(k=>M.names[k]+" "+s.saved[k]).join(" · "):"No configuration certified yet.";
}

function renderFindings(focusId){
for(const k of M.keys){const count=s.findings.filter(f=>f.component===k&&!f.resolved).length,b=controls[k].querySelector(".record");b.textContent="Record finding"+(count?" · "+count+" open":"");b.setAttribute("aria-label","Record finding for "+M.names[k]+(count?", "+count+" unresolved":""));}
const count=s.findings.filter(f=>!f.resolved).length;$("open-count").textContent=count+" unresolved";$("open-count").dataset.empty=String(count===0);
$("empty-open").hidden=count!==0;$("empty-resolved").hidden=!s.findings.every(f=>!f.resolved);
$("unresolved").replaceChildren();$("resolved").replaceChildren();
let focusButton;
for(const f of s.findings){
const li=document.createElement("li"),name=document.createElement("strong"),p=document.createElement("p"),button=document.createElement("button");
li.className="finding";li.dataset.resolved=String(f.resolved);li.dataset.id=f.id;name.textContent=M.names[f.component];p.textContent=f.text;button.type="button";button.textContent=f.resolved?"Reopen":"Mark resolved";button.setAttribute("aria-label",button.textContent+": "+M.names[f.component]+" — "+f.text);
button.addEventListener("click",()=>dispatch({type:"resolve",id:f.id,resolved:!f.resolved},f.resolved?"Finding reopened.":"Finding resolved.",f.id));
li.append(name,p,button);$(f.resolved?"resolved":"unresolved").append(li);if(f.id===focusId)focusButton=button;
}
if(focusButton)focusButton.focus();
}
function dispatch(a,msg="",focusId){
const prior=s;s=M.transition(s,a);if(prior===s&&a.type==="add"){ $("finding-feedback").textContent="Finding could not be added.";return false;}
try{localStorage.setItem(key,JSON.stringify(s));storageOK=true;}catch{storageOK=false;}
const workAction=a.type==="add"||a.type==="resolve";
if(!workAction)renderCommissioning();if(workAction||a.type==="reset")renderFindings(focusId);
const warning="Local storage unavailable; trial changes remain in this page only.";
$(workAction?"finding-feedback":"feedback").textContent=storageOK?msg:warning;
if(!storageOK)$("feedback").textContent=warning;
return true;
}
$("finding-form").addEventListener("submit",e=>{e.preventDefault();const component=$("finding-component").value,input=$("finding-text"),error=M.findingError(component,input.value);if(error){$("finding-feedback").textContent=error;$(M.keys.includes(component)?"finding-text":"finding-component").focus();return;}
if(dispatch({type:"add",component,text:input.value},"Finding added.")){input.value="";input.focus();}});

$("undo").addEventListener("click",()=>dispatch({type:"undo"},"Previous adjustment restored."));
$("save").addEventListener("click",()=>dispatch({type:"save"},"Stable loop certified."));
$("reset").addEventListener("click",()=>{if(confirm("Reset the trial? This clears settings, adjustment history, certification, all unresolved and resolved findings and any draft.")){dispatch({type:"reset"},"Trial reset.");$("finding-form").reset();$("finding-feedback").textContent="";}});
const motionOff=$("motion-off");if(motionOff)motionOff.addEventListener("change",()=>{document.documentElement.dataset.motion=motionOff.checked?"off":"auto";});
renderCommissioning();renderFindings();performance.mark("e05-a-ready");if(!storageOK)$("feedback").textContent="Local storage unavailable; trial changes remain in this page only.";
