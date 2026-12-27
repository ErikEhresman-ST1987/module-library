const assert=require('node:assert/strict');
const m=require('./model.js');
let checks=0;
const check=(fn)=>{fn();checks++};
const adjust=(s,i,d)=>m.reduce(s,{type:'adjust',index:i,delta:d});
const ident=(s,identity)=>m.reduce(s,{type:'identity',identity});
const undo=s=>m.reduce(s,{type:'undo'});
const reset=s=>m.reduce(s,{type:'reset'});
check(()=>{assert.deepEqual(m.fresh().values,[20,25,15,10]);assert.equal(m.remaining(m.fresh().values),30)});
check(()=>{let s=adjust(m.fresh(),1,5);assert.deepEqual(s.values,[20,30,15,10]);assert.equal(m.remaining(s.values),25); assert.equal(s.history.length,1)});
check(()=>{let s=adjust(m.fresh(),1,5);for(const id of m.identities){const next=ident(s,id);assert.equal(next.values,s.values);assert.equal(next.history,s.history);s=next;}assert.equal(undo(s).values[1],25);assert.equal(undo(s).identity,'minimal')});
check(()=>{let s=m.fresh();for(let i=0;i<6;i++)s=adjust(s,0,5);assert.equal(m.remaining(s.values),0);assert.equal(adjust(s,2,5),s);s=adjust(s,0,-5);assert.equal(m.remaining(s.values),5);assert.equal(m.canAdjust(s,2,5),true)});
check(()=>{let s=m.fresh();for(let i=0;i<2;i++)s=adjust(s,3,-5);assert.equal(s.values[3],0);assert.equal(adjust(s,3,-5),s);assert.equal(adjust(s,-1,5),s);assert.equal(adjust(s,1,1),s);assert.equal(adjust(s,12,5),s)});
check(()=>{let s=ident(adjust(m.fresh(),1,5),'precision');let r=reset(s);assert.deepEqual(r.values,m.initial);assert.deepEqual(undo(r).values,s.values);assert.equal(undo(r).identity,'precision');assert.equal(reset(m.fresh()).history.length,0);assert.equal(undo(m.fresh()).history.length,0)});
check(()=>{let s=ident(adjust(m.fresh(),2,5),'minimal');assert.deepEqual(m.restore(JSON.parse(JSON.stringify(m.snapshot(s)))),s);for(const bad of [null,{version:2}, {version:1,values:[100,100,0,0],history:[],identity:'historical'}, {version:1,values:[0,0,0,0],history:[[-5,0,0,0]],identity:'historical'}, {version:1,values:[0,0,0,0],history:[],identity:'invalid'}])assert.deepEqual(m.restore(bad),m.fresh())});
check(()=>{let s=m.fresh();for(let i=0;i<120;i++)s=adjust(s,0,i%2===0?5:-5);assert.equal(s.history.length,50)});
let states=0,transitions=0;
check(()=>{for(let a=0;a<=100;a+=5)for(let b=0;b<=100-a;b+=5)for(let c=0;c<=100-a-b;c+=5)for(let d=0;d<=100-a-b-c;d+=5){
  const values=[a,b,c,d];states++; for(const identity of m.identities){const s={values,history:[],identity};for(let i=0;i<4;i++)for(const delta of [-5,5]){
    const n=adjust(s,i,delta);transitions++;const allowed=values[i]+delta>=0&&m.sum(values)+delta<=100;
    assert.equal(n!==s,allowed);assert(m.valid(n.values));if(allowed){assert.equal(n.values[i],values[i]+delta);assert.deepEqual(undo(n).values,values)}}
  }
}});
console.log(checks+' groups passed; '+states+' valid allocations × 3 identities; '+transitions+' adjustment transitions verified.');
