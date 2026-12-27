const stages = [
 {label:"1 · Initial station",note:"Stock ledger and work orders are available.",features:[
 ["stock","Stock ledger","Verify essential station inventory.",[["water","Water reserve","24 canisters · verify count","Verify count"],["kits","Repair kits","8 kits · verify count","Verify count"]]],
 ["work","Work orders","Track routine station maintenance.",[["filter","Replace intake filter","Pump house","Mark complete"],["radio","Test backup radio","Communications room","Mark complete"]]]
 ],layouts:{A:[["Activities","stock","work"]],B:[["Activities","stock","work"]],C:[["Activities","stock","work"]]},related:{}}
];
if(typeof module!=="undefined")module.exports=stages;
