const assert=require("node:assert/strict"),M=require("./model.js");let n=0,solutions=0;
function eq(a,b){assert.deepEqual(a,b);n++}
for(let valve=0;valve<=10;valve++)for(let pump=0;pump<=10;pump++)for(let cooler=0;cooler<=10;cooler++){
const values={valve,pump,cooler},r=M.readings(values),ok=r.flow>=58&&r.flow<=66&&r.pressure>=42&&r.pressure<=52&&r.temperature>=38&&r.temperature<=46;eq(M.ready(values),ok);if(ok)solutions++;
for(const mode of ["abstract","direct","balanced"]){const s={...M.initial(),mode,values};eq(M.restore(JSON.stringify(s)),s);for(const target of ["abstract","direct","balanced"])eq(M.transition(s,{type:"mode",mode:target}),{...s,mode:target});eq(M.transition(s,{type:"save"}).saved,ok?values:null);
for(const key of M.keys)for(const delta of [-1,1]){const value=values[key]+delta,t=M.transition(s,{type:"set",key,value});if(value<0||value>10)eq(t,s);else{eq(t.values,{...values,[key]:value});eq(M.transition(t,{type:"undo"}),s);}}}}
let s=M.initial();for(const [key,value] of Object.entries({valve:7,pump:6,cooler:6}))s=M.transition(s,{type:"set",key,value});eq(M.ready(s.values),true);s=M.transition(s,{type:"save"});const saved=s.saved;s=M.transition(s,{type:"set",key:"valve",value:0});eq(s.saved,saved);eq(M.transition(s,{type:"save"}),s);eq(M.restore(JSON.stringify(s)),s);eq(M.transition(s,{type:"reset"}),M.initial());for(const raw of ["bad","{}", '{"version":1}'])eq(M.restore(raw),M.initial());
console.log(n+" model assertions passed, "+solutions+" stable configurations across 1331 combinations");
