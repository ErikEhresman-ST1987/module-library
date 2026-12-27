const assert=require("node:assert/strict"), M=require("./model.js");
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}
const go=(s,type,extra={})=>M.transition(s,{type,...extra});
for(const mode of ["conventional","adaptive"]){
let s=go(M.initial(),"mode",{value:mode});eq(s.mode,mode);
for(const [i,l] of M.locations.entries()){
s=go(s,"select",{id:l.id});eq(s.selected,l.id);eq(s.activity,"work");eq(s.counts.select,i*3+1);
const p={priority:"Soon",notes:"Draft "+l.name};s=go(s,"edit",{plan:p});eq(M.plan(s),p);eq(s.drafts[l.id],p);
s=go(s,"view",{value:"map"});eq(s.activity,"map");eq(M.plan(s),p);
s=go(s,"mode",{value:mode==="adaptive"?"conventional":"adaptive"});eq(M.plan(s),p);
s=M.restore(JSON.stringify(s));eq(M.plan(s),p);
s=go(s,"select",{id:M.locations[(i+1)%6].id});s=go(s,"select",{id:l.id});eq(M.plan(s),p);
s=go(s,"save");eq(s.saved[l.id],p);eq(s.drafts[l.id],undefined);
s=go(s,"edit",{plan:{priority:"Immediate",notes:"Unsaved"}});eq(M.plan(s).notes,"Unsaved");
s=go(s,"discard");eq(M.plan(s),p);eq(s.drafts[l.id],undefined);
s=go(s,"edit",{plan:p});eq(s.drafts[l.id],undefined);
s=go(s,"mode",{value:mode});
}
eq(Object.keys(s.saved).length,6);eq(M.restore(JSON.stringify(s)),s);
eq(go(s,"select",{id:"bad"}),s);eq(go(s,"mode",{value:"bad"}),s);eq(go(s,"view",{value:"bad"}),s);eq(go(s,"edit",{plan:{priority:"bad",notes:"abc"}}),s);eq(go(s,"edit",{plan:{priority:"Soon",notes:"x".repeat(501)}}),s);
eq(go(s,"reset"),M.initial());
}
for(const bad of [null,"invalid","{}",JSON.stringify({...M.initial(),selected:"bad"}),JSON.stringify({...M.initial(),drafts:{bad:{priority:"Soon",notes:"x"}}}),JSON.stringify({...M.initial(),counts:{view:-1,select:0}})])eq(M.restore(bad),M.initial());
console.log(n+" model assertions passed");
