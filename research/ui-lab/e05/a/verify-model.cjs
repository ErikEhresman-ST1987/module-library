const assert=require('node:assert/strict'),M=require('./model.js');
let s=M.initial();const act=a=>s=M.transition(s,a);
assert.deepEqual(s.values,{valve:3,pump:7,cooler:2});assert.deepEqual(M.readings(s.values),{flow:54,pressure:70,temperature:66});
const original=s;for(const a of [{component:"bad",text:"test"},{component:"valve",text:"  "},{component:"valve",text:"x".repeat(201)}]){act({type:"add",...a});assert.equal(s,original);}
act({type:"add",component:"valve",text:"  inspect seal  "});assert.equal(s.findings[0].text,"inspect seal");assert.equal(s.values,original.values);assert.equal(s.history,original.history);
for(const [key,value] of [["valve",7],["pump",6],["cooler",6]])act({type:"set",key,value});
assert.deepEqual(M.readings(s.values),{flow:64,pressure:51,temperature:42});assert(M.ready(s.values));act({type:"save"});const certified=s.saved,history=s.history;
act({type:"add",component:"cooler",text:"x".repeat(200)});for(const resolved of [true,false,true]){act({type:"resolve",id:1,resolved});assert.equal(s.findings[0].resolved,resolved);assert.equal(s.history,history);assert.equal(s.saved,certified);}
act({type:"set",key:"pump",value:8});act({type:"undo"});assert.deepEqual(s.values,certified);assert.equal(s.findings.length,2);assert.deepEqual(M.restore(JSON.stringify(s)),s);
for(const key of M.keys){for(const value of [-1,11,2.5]){const last=s;act({type:"set",key,value});assert.equal(s,last);}}
assert.deepEqual(M.restore("not json"),M.initial());assert.deepEqual(M.restore(JSON.stringify({...s,findings:[s.findings[0],s.findings[0]]})),M.initial());act({type:"reset"});assert.deepEqual(s,M.initial());
console.log("Model checks PASS");
// Exercise worker canonicalization and cleanup with controlled fake scope/cache.
const vm=require('node:vm'),fs=require('node:fs');
const deleted=[],events={},scope="https://example.test/research/ui-lab/e05/a/";
let installed=[];
const worker={URL,Request,Headers,Response,self:{registration:{scope},clients:{claim:async()=>{}},addEventListener:(k,fn)=>events[k]=fn},caches:{open:async()=>({addAll:async reqs=>{installed=reqs.map(r=>r.url);}}),keys:async()=>["module-library-ui-r08-e05-a-v0","module-library-ui-r08-e05-a-v1","unrelated"],delete:async k=>deleted.push(k)}};
vm.createContext(worker);vm.runInContext(fs.readFileSync("sw.js","utf8"),worker);
assert.equal(vm.runInContext('canonical(root+"?verification=1")',worker),scope+"index.html");assert.equal(vm.runInContext('canonical(root+"model.js")',worker),scope+"model.js");assert.equal(vm.runInContext('canonical(root+"../outside.js")',worker),null);assert.equal(vm.runInContext('canonical(root+"unknown.js")',worker),null);
(async()=>{let done;events.install({waitUntil:p=>done=p});await done;assert.equal(installed.length,9);assert(installed.every(u=>u.startsWith(scope)));assert(installed.every(u=>fs.existsSync(u.slice(scope.length))));events.activate({waitUntil:p=>done=p});await done;assert.deepEqual(deleted,["module-library-ui-r08-e05-a-v0"]);console.log("Worker scope/manifest mock checks PASS");})().catch(e=>{console.error(e);process.exitCode=1;});
