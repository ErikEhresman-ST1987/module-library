(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.E02=api;})(globalThis,function(){
"use strict";
const locations=[
{id:"intake",name:"Intake",zone:"North shore",condition:"Attention",readingLabel:"Flow",reading:"64 L/min",description:"Inspect the intake screen and clear accumulated debris.",x:20,y:13},
{id:"store",name:"Storehouse",zone:"Central yard",condition:"Normal",readingLabel:"Stock",reading:"82%",description:"Check the reserve supplies and update the inspection plan.",x:40,y:36},
{id:"relay",name:"Relay",zone:"East ridge",condition:"Normal",readingLabel:"Signal",reading:"92%",description:"Check the antenna mounts and signal log.",x:68,y:16},
{id:"pump",name:"Pump",zone:"West basin",condition:"Attention",readingLabel:"Pressure",reading:"2.1 bar",description:"Inspect the pressure regulator and record follow-up work.",x:28,y:65},
{id:"dock",name:"Dock",zone:"South inlet",condition:"Attention",readingLabel:"Moorings",reading:"3 / 4",description:"Check the remaining mooring and secure the supply landing.",x:54,y:81},
{id:"beacon",name:"Beacon",zone:"East point",condition:"Normal",readingLabel:"Battery",reading:"76%",description:"Check the navigation light and schedule maintenance.",x:81,y:47}];
const ids=locations.map(l=>l.id), modes=["conventional","adaptive"], activities=["map","work"], priorities=["Routine","Soon","Immediate"];
const validPlan=p=>p&&priorities.includes(p.priority)&&typeof p.notes==="string"&&p.notes.length<=500;
const blank=()=>({priority:"Routine",notes:""});
const initial=()=>({version:1,mode:"conventional",activity:"map",selected:ids[0],saved:{},drafts:{},counts:{select:0,view:0}});
const plan=(s,id=s.selected)=>s.drafts[id]||s.saved[id]||blank();
const same=(a,b)=>a.priority===b.priority&&a.notes===b.notes;
function transition(s,a){
switch(a.type){
case "mode":return modes.includes(a.value)?{...s,mode:a.value}:s;
case "select":return ids.includes(a.id)?{...s,selected:a.id,activity:"work",counts:{...s.counts,select:s.counts.select+1}}:s;
case "view":return activities.includes(a.value)?{...s,activity:a.value,counts:{...s.counts,view:s.counts.view+1}}:s;
case "edit":{if(!validPlan(a.plan))return s;const drafts={...s.drafts};if(same(a.plan,s.saved[s.selected]||blank()))delete drafts[s.selected];else drafts[s.selected]={...a.plan};return {...s,drafts};}
case "save":{const drafts={...s.drafts};delete drafts[s.selected];return {...s,saved:{...s.saved,[s.selected]:{...plan(s)}},drafts};}
case "discard":{const drafts={...s.drafts};delete drafts[s.selected];return {...s,drafts};}
case "reset":return initial();
default:return s;
}}
function restore(raw){try{let s=JSON.parse(raw);if(!s||s.version!==1||!modes.includes(s.mode)||!activities.includes(s.activity)||!ids.includes(s.selected))return initial();for(const k of ["saved","drafts"]){if(!s[k]||typeof s[k]!=="object"||Array.isArray(s[k])||Object.entries(s[k]).some(([id,p])=>!ids.includes(id)||!validPlan(p)))return initial();}if(!s.counts||!["view","select"].every(k=>Number.isSafeInteger(s.counts[k])&&s.counts[k]>=0))return initial();return s;}catch{return initial();}}
return {locations,initial,plan,transition,restore};
});
