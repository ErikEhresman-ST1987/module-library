if(typeof module!=="undefined")global.stages=require("./stages.js");
const Station = (() => {
 const ids = n => stages.slice(0,n).flatMap(s=>s.features.map(f=>f[0]));
 const features = n => stages.slice(0,n).flatMap(s=>s.features);
 const recordIds = n => features(n).flatMap(f=>f[3].map(r=>r[0]));
 const layouts = (n,a) => stages[n-1].layouts[a];
 const initial=()=>({stage:1,approach:"A",selected:ids(1)[0],done:[]});
 function restore(s){
  if(!s||!Number.isInteger(s.stage)||s.stage<1||s.stage>stages.length||!["A","B","C"].includes(s.approach)||!ids(s.stage).includes(s.selected)||!Array.isArray(s.done)||new Set(s.done).size!==s.done.length||s.done.some(x=>!recordIds(stages.length).includes(x)))return initial();
  return {...s,done:[...s.done]};
 }
 function reduce(s,a){
  if(a.type==="stage"&&Number.isInteger(a.value)&&a.value>=1&&a.value<=stages.length)return {...s,stage:a.value,selected:ids(a.value).includes(s.selected)?s.selected:ids(a.value)[0]};
  if(a.type==="approach"&&["A","B","C"].includes(a.value))return {...s,approach:a.value};
  if(a.type==="select"&&ids(s.stage).includes(a.value))return {...s,selected:a.value};
  if(a.type==="toggle"&&recordIds(s.stage).includes(a.value))return {...s,done:s.done.includes(a.value)?s.done.filter(x=>x!==a.value):[...s.done,a.value]};
  if(a.type==="reset")return {...s,done:[],selected:ids(s.stage)[0]};
  return s;
 }
 return {ids,features,recordIds,layouts,initial,restore,reduce};
})();
if(typeof module!=="undefined")module.exports=Station;
