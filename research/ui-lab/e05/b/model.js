(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.E05B=api;})(globalThis,function(){
"use strict";
const keys=["valve","pump","cooler"], start={valve:3,pump:7,cooler:2};
const ranges={flow:[58,66],pressure:[42,52],temperature:[38,46]};
const names={valve:"Intake valve",pump:"Pump drive",cooler:"Cooling fan"};
const valid=v=>v&&keys.every(k=>Number.isInteger(v[k])&&v[k]>=0&&v[k]<=10);
const readings=v=>({flow:4*v.valve+6*v.pump,pressure:30+7*v.pump-3*v.valve,temperature:80-4*v.cooler-2*v.valve});
const status=(key,value)=>value<ranges[key][0]?"Low":value>ranges[key][1]?"High":"In range";
const ready=v=>Object.entries(readings(v)).every(([k,n])=>status(k,n)==="In range");
const initial=()=>({version:1,values:{...start},history:[],saved:null,findings:[],nextId:1});
const validText=t=>typeof t==="string"&&t.trim().length>0&&t.length<=200;
function transition(s,a){
switch(a.type){
case "set":{if(!keys.includes(a.key)||!Number.isInteger(a.value)||a.value<0||a.value>10||s.values[a.key]===a.value)return s;return {...s,values:{...s.values,[a.key]:a.value},history:[...s.history,s.values].slice(-50)};}
case "undo":return s.history.length?{...s,values:s.history[s.history.length-1],history:s.history.slice(0,-1)}:s;
case "save":return ready(s.values)?{...s,saved:{...s.values}}:s;
case "add":return keys.includes(a.component)&&validText(a.text)&&s.nextId<Number.MAX_SAFE_INTEGER?{...s,nextId:s.nextId+1,findings:[...s.findings,{id:s.nextId,component:a.component,text:a.text.trim(),resolved:false}]}:s;
case "resolve":case "reopen":{const resolved=a.type==="resolve";return s.findings.some(f=>f.id===a.id&&f.resolved!==resolved)?{...s,findings:s.findings.map(f=>f.id===a.id?{...f,resolved}:f)}:s;}
case "reset":return initial();
default:return s;
}}
function restore(raw){
if(raw===null)return initial();
const s=JSON.parse(raw);
if(!s||s.version!==1||!valid(s.values)||!Array.isArray(s.history)||s.history.length>50||!s.history.every(valid)||!(s.saved===null||(valid(s.saved)&&ready(s.saved)))||!Number.isSafeInteger(s.nextId)||s.nextId<1||!Array.isArray(s.findings)||!s.findings.every(f=>f&&Number.isSafeInteger(f.id)&&f.id>0&&f.id<s.nextId&&keys.includes(f.component)&&validText(f.text)&&typeof f.resolved==="boolean")||new Set(s.findings.map(f=>f.id)).size!==s.findings.length)throw new Error("Invalid saved trial");
return s;
}
const same=(a,b)=>!!b&&keys.every(k=>a[k]===b[k]);
return {keys,names,ranges,initial,readings,status,ready,transition,restore,same};
});
