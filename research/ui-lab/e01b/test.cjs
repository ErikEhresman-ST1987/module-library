const assert=require('node:assert/strict'), stages=require('./stages.js'), M=require('./model.js');
let checks=0;const check=(v,msg)=>{assert.ok(v,msg);checks++};
for(let n=1;n<=stages.length;n++){
 for(const a of ["A","B","C"]){
  const ids=M.ids(n),listed=M.layouts(n,a).flatMap(g=>g.slice(1));check(JSON.stringify([...listed].sort())===JSON.stringify([...ids].sort()),'feature equivalence');
  let s=M.reduce(M.reduce(M.initial(),{type:'stage',value:n}),{type:'approach',value:a});
  for(const id of ids){s=M.reduce(s,{type:'select',value:id});check(s.selected===id);}
  for(const id of M.recordIds(n)){s=M.reduce(s,{type:'toggle',value:id});check(s.done.includes(id));s=M.reduce(s,{type:'toggle',value:id});check(!s.done.includes(id));}
  s=M.reduce(s,{type:'toggle',value:M.recordIds(n)[0]});let switcher=M.reduce(s,{type:'approach',value:a==='A'?'B':'A'});check(switcher.done===s.done&&switcher.selected===s.selected);
  check(JSON.stringify(M.restore(JSON.parse(JSON.stringify(s))))===JSON.stringify(s));
  check(M.reduce(s,{type:'reset'}).done.length===0);
  check(M.reduce(s,{type:'toggle',value:'bad'})===s);
 }
}
let s=M.reduce(M.initial(),{type:'stage',value:stages.length});s=M.reduce(s,{type:'select',value:M.ids(stages.length).at(-1)});s=M.reduce(s,{type:'toggle',value:M.recordIds(stages.length).at(-1)});const old=s;s=M.reduce(s,{type:'stage',value:1});check(M.ids(1).includes(s.selected));check(s.done===old.done);check(M.restore({stage:99}).stage===1);
for(const stage of stages){for(const [id,links] of Object.entries(stage.related)){const n=stages.indexOf(stage)+1;check(M.ids(n).includes(id)&&links.every(i=>M.ids(n).includes(i)));}}
console.log(stages.length+' stages; '+checks+' assertions passed');
