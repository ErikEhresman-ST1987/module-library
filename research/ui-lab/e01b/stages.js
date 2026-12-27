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
 ,
 {label:"3 · Team readiness",note:"Crew and shifts arrive. Confirming shift readiness is now a daily priority.",features:[
 ["crew","Crew roster","Confirm staff availability.",[["marin","Marin · technician","Morning duty","Confirm available"],["ren","Ren · supply coordinator","Afternoon duty","Confirm available"]]],
 ["shifts","Shift readiness","Confirm coverage for the coming shift.",[["am","Morning coverage","Maintenance and radio","Confirm coverage"],["pm","Afternoon coverage","Dock and stores","Confirm coverage"]]]
 ],layouts:{A:[["Activities","shifts","stock","work","requests","deliveries","crew"]],B:[["Daily operations","shifts","work","crew"],["Supplies","stock","requests","deliveries"]],C:[["Team","shifts","crew"],["Supplies","stock","requests","deliveries"],["Operations","work"]]},related:{}}
 ,
 {label:"4 · Unexpected incident",note:"Unplanned: a coastal storm floods the stores entrance. Incident response becomes urgent and relates to supplies, crew and shifts.",features:[
 ["incident","Incident response","Storm water enters the stores entrance. Coordinate the response before routine work.",[["alert","Notify station team","Confirm the team has received the incident notice","Acknowledge notice"],["secure","Secure stores entrance","Confirm access is safe before resuming deliveries","Confirm secured"]]]
 ],layouts:{A:[["Activities","incident","shifts","stock","work","requests","deliveries","crew"]],B:[["Immediate response","incident"],["Daily operations","shifts","work","crew"],["Supplies","stock","requests","deliveries"]],C:[["Immediate response","incident"],["Team","shifts","crew"],["Supplies","stock","requests","deliveries"],["Operations","work"]]},related:{incident:["stock","deliveries","crew","shifts"],stock:["incident"],deliveries:["incident"],crew:["incident"],shifts:["incident"]}}
];
if(typeof module!=="undefined")module.exports=stages;
