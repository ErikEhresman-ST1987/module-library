(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.E05A=api;})(globalThis,function(){
"use strict";
const keys=["valve","pump","cooler"],start={valve:3,pump:7,cooler:2};
const ranges={flow:[58,66],pressure:[42,52],temperature:[38,46]};
const names={valve:"Intake valve",pump:"Pump drive",cooler:"Cooling fan"};
const valid=v=>v&&keys.every(k=>Number.isInteger(v[k])&&v[k]>=0&&v[k]<=10);
const readings=v=>({flow:4*v.valve+6*v.pump,pressure:30+7*v.pump-3*v.valve,temperature:80-4*v.cooler-2*v.valve});
const status=(key,value)=>value<ranges[key][0]?"Low":value>ranges[key][1]?"High":"In range";
const ready=v=>Object.entries(readings(v)).every(([k,n])=>status(k,n)==="In range");
const initial=()=>({version:1,values:{...start},history:[],saved:null,findings:[],nextId:1});
function findingError(component,text){
if(!keys.includes(component))return "Choose valid equipment.";
if(typeof text!=="string"||!text.trim())return "Enter a finding.";
if(text.length>200)return "Use 200 characters or fewer.";
return "";
}
function transition(s,a){
switch(a.type){
case "set":{if(!keys.includes(a.key)||!Number.isInteger(a.value)||a.value<0||a.value>10||s.values[a.key]===a.value)return s;return {...s,values:{...s.values,[a.key]:a.value},history:[...s.history,s.values].slice(-50)};}
case "undo":return s.history.length?{...s,values:s.history[s.history.length-1],history:s.history.slice(0,-1)}:s;
case "save":return ready(s.values)?{...s,saved:{...s.values}}:s;
case "add":return findingError(a.component,a.text)||!Number.isSafeInteger(s.nextId+1)?s:{...s,nextId:s.nextId+1,findings:[...s.findings,{id:s.nextId,component:a.component,text:a.text.trim(),resolved:false}]};
case "resolve":return typeof a.resolved==="boolean"&&s.findings.some(f=>f.id===a.id&&f.resolved!==a.resolved)?{...s,findings:s.findings.map(f=>f.id===a.id?{...f,resolved:a.resolved}:f)}:s;
case "reset":return initial();
default:return s;
}}
function restore(raw){try{const s=JSON.parse(raw);
if(!s||s.version!==1||!valid(s.values)||!Array.isArray(s.history)||s.history.length>50||!s.history.every(valid)||!(s.saved===null||(valid(s.saved)&&ready(s.saved)))||!Array.isArray(s.findings)||!Number.isSafeInteger(s.nextId)||s.nextId<1)return initial();
const ids=new Set();for(const f of s.findings){if(!f||!Number.isSafeInteger(f.id)||f.id<1||f.id>=s.nextId||ids.has(f.id)||findingError(f.component,f.text)||typeof f.resolved!=="boolean")return initial();ids.add(f.id);}
return s;}catch{return initial();}}
const same=(a,b)=>!!b&&keys.every(k=>a[k]===b[k]);
return {keys,names,ranges,initial,readings,status,ready,transition,restore,same,findingError};
});
