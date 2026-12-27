"use strict";
const M=E02, key="module-library.ui-r08.e02.v1"+(new URLSearchParams(location.search).get("verification")==="1"?".verification":""), $=id=>document.getElementById(id);
let state=M.initial(), storageOK=true;
try{state=M.restore(localStorage.getItem(key));}catch{storageOK=false;}
const markerButtons=new Map();
for(const l of M.locations){const b=document.createElement("button");b.type="button";b.className="marker";b.style.setProperty("--x",l.x+"%");b.style.setProperty("--y",l.y+"%");const symbol=document.createElement("span");symbol.className="symbol";symbol.setAttribute("aria-hidden","true");const name=document.createElement("span");name.textContent=l.name;b.append(symbol,name);b.addEventListener("click",()=>{dispatch({type:"select",id:l.id});focusRegion("work");});$("markers").append(b);markerButtons.set(l.id,b);}
function persist(){try{localStorage.setItem(key,JSON.stringify(state));storageOK=true;}catch{storageOK=false;}}
function dispatch(a,message=""){state=M.transition(state,a);persist();render();$("notice").textContent=storageOK?message:"Local storage unavailable; changes survive only in this open page.";}
function focusRegion(activity){const el=$(activity==="map"?"map-title":"detail-title");el.focus({preventScroll:true});el.scrollIntoView({block:"nearest",behavior:"auto"});}
function render(){
const l=M.locations.find(x=>x.id===state.selected), p=M.plan(state);
$("workspace").dataset.mode=state.mode;$("workspace").dataset.activity=state.activity;
for(const input of document.querySelectorAll("[name=mode]"))input.checked=input.value===state.mode;
$("map-action").setAttribute("aria-pressed",String(state.activity==="map"));$("work-action").setAttribute("aria-pressed",String(state.activity==="work"));
$("context").textContent=l.name+(state.drafts[l.id]?" · unsaved draft":"");
$("progress").textContent=Object.keys(state.saved).length+" / "+M.locations.length;
for(const loc of M.locations){const b=markerButtons.get(loc.id),selected=loc.id===l.id,draft=Boolean(state.drafts[loc.id]),saved=Boolean(state.saved[loc.id]);
b.setAttribute("aria-pressed",String(selected));b.dataset.condition=loc.condition;b.querySelector(".symbol").textContent=(selected?"◎ ":"")+(draft?"✎":saved?"✓":loc.condition==="Attention"?"●":"○");b.setAttribute("aria-label",loc.name+", "+loc.condition+(draft?", unsaved draft":saved?", saved plan":""));}
$("zone").textContent=l.zone;$("detail-title").textContent=l.name;$("condition").textContent=l.condition;$("condition").dataset.condition=l.condition;$("description").textContent=l.description;$("reading-label").textContent=l.readingLabel;$("reading").textContent=l.reading;
if($("priority").value!==p.priority)$("priority").value=p.priority;if($("notes").value!==p.notes)$("notes").value=p.notes;
$("draft-status").textContent=state.drafts[l.id]?(storageOK?"Unsaved draft · kept locally":"Unsaved draft · this page only"):state.saved[l.id]?"Plan saved":"No plan saved";
$("discard").disabled=!state.drafts[l.id];$("select-count").textContent=state.counts.select;$("view-count").textContent=state.counts.view;
}
for(const input of document.querySelectorAll("[name=mode]"))input.addEventListener("change",()=>dispatch({type:"mode",value:input.value}));
for(const [id,value] of [["map-action","map"],["work-action","work"]])$(id).addEventListener("click",()=>{dispatch({type:"view",value});focusRegion(value);});
function edit(){dispatch({type:"edit",plan:{priority:$("priority").value,notes:$("notes").value}});}
$("priority").addEventListener("change",edit);$("notes").addEventListener("input",edit);
$("plan").addEventListener("submit",e=>{e.preventDefault();dispatch({type:"save"},"Plan saved for "+M.locations.find(x=>x.id===state.selected).name+".");});
$("discard").addEventListener("click",()=>dispatch({type:"discard"},"Unsaved changes discarded."));
$("reset").addEventListener("click",()=>{if(confirm("Reset all synthetic plans and trial counts?")){dispatch({type:"reset"},"Trial reset.");focusRegion("map");}});
render();if(!storageOK)$("notice").textContent="Local storage unavailable; changes survive only in this open page.";
