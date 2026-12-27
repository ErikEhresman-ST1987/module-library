const stages = [
 {label:"1 · Initial station",note:"Stock ledger and work orders are available.",features:[
 ["stock","Stock ledger","Verify essential station inventory.",[["water","Water reserve","24 canisters · verify count","Verify count"],["kits","Repair kits","8 kits · verify count","Verify count"]]],
 ["work","Work orders","Track routine station maintenance.",[["filter","Replace intake filter","Pump house","Mark complete"],["radio","Test backup radio","Communications room","Mark complete"]]]
 ],layouts:{A:[["Activities","stock","work"]],B:[["Activities","stock","work"]],C:[["Activities","stock","work"]]},related:{}}
 ,
 {label:"2 · Logistics expands",note:"Supply requests and deliveries join the original activities.",features:[
 ["requests","Supply requests","Review pending station supply requests.",[["rope","Replacement mooring rope","Maintenance request · 12 m","Approve request"],["lamps","Spare lamps","Stores request · 4 lamps","Approve request"]]],
 ["deliveries","Deliveries","Confirm incoming supplies.",[["crate","Supply crate","Dock 2 · expected today","Confirm receipt"],["fuel","Generator fuel","Service yard · expected today","Confirm receipt"]]]
 ],layouts:{A:[["Activities","stock","work","requests","deliveries"]],B:[["Supplies","stock","requests","deliveries"],["Operations","work"]],C:[["Supplies","stock","requests","deliveries"],["Operations","work"]]},related:{}}
];
if(typeof module!=="undefined")module.exports=stages;
