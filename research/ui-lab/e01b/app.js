(() => {
 const $=id=>document.getElementById(id), key="module-library.ui-lab.e01b.v1";
 let s=Station.initial(), durable=true;
 try{const raw=localStorage.getItem(key);if(raw)s=Station.restore(JSON.parse(raw));}catch{durable=false;}
 const notes={A:"Local integration: keep established navigation and add new activities where practical.",B:"Reassess current activity relationships and priorities at each increment.",C:"Plan likely capability relationships before implementation, then reassess."};
 function make(tag,label,cls){const e=document.createElement(tag);if(label!==undefined)e.textContent=label;if(cls)e.className=cls;return e;}
 function dispatch(action,message,focus){s=Station.reduce(s,action);try{localStorage.setItem(key,JSON.stringify(s));durable=true}catch{durable=false}render();if(message)$("feedback").textContent=message;if(focus)document.getElementById(focus)?.focus();}
 stages.forEach((x,i)=>{const option=make("option",x.label);option.value=i+1;$("stage").append(option);});
 $("stage").onchange=e=>dispatch({type:"stage",value:Number(e.target.value)},"Development stage changed; task progress retained.");
 $("approach").onchange=e=>dispatch({type:"approach",value:e.target.value},"Approach changed; task progress retained.");
 $("reset").onclick=()=>dispatch({type:"reset"},"Trial reset.");
 function render(){
  const fs=Station.features(s.stage), byId=Object.fromEntries(fs.map(f=>[f[0],f]));
  $("stage").value=s.stage;$("approach").value=s.approach;$("stage-note").textContent=stages[s.stage-1].note;$("approach-note").textContent=notes[s.approach];
  $("remaining").textContent=Station.recordIds(s.stage).filter(id=>!s.done.includes(id)).length;
  $("activities").replaceChildren();
  for(const [name,...keys] of Station.layouts(s.stage,s.approach)){
   const group=make("section",undefined,"group");group.append(make("h3",name));
   keys.forEach(id=>{const f=byId[id],remaining=f[3].filter(r=>!s.done.includes(r[0])).length;
    const button=make("button",undefined,id==="incident"&&remaining?"urgent":"");button.type="button";button.id="nav-"+id;button.append(make("span",f[1]),make("span",remaining+" open","count"));if(s.selected===id)button.setAttribute("aria-current","page");
    button.onclick=()=>dispatch({type:"select",value:id},f[1]+" selected.","detail-title");group.append(button);});$("activities").append(group);
  }
  const f=byId[s.selected];$("detail-title").textContent=f[1];$("detail-title").tabIndex=-1;$("description").textContent=f[2];$("records").replaceChildren();
  for(const [id,label,description,action] of f[3]){
   const done=s.done.includes(id),article=make("article",undefined,"record"),info=make("div");
   info.append(make("h4",label),make("p",description),make("span",done?"Complete":"Open","state"));
   const control=make("button",done?"Reopen":action,done?"done":"");control.type="button";control.id="task-"+id;control.setAttribute("aria-label",(done?"Reopen":action)+": "+label);
   control.onclick=()=>dispatch({type:"toggle",value:id},label+(done?" reopened.":" completed."),"task-"+id);article.append(info,control);$("records").append(article);
  }
  $("related").replaceChildren();const links=stages[s.stage-1].related[s.selected]||[];
  if(links.length){$("related").append(make("p","Related activities"));links.forEach(id=>{const b=make("button",byId[id][1]);b.type="button";b.onclick=()=>dispatch({type:"select",value:id},byId[id][1]+" selected.","detail-title");$("related").append(b);});}
  $("storage").textContent=durable?"Trial progress is stored on this device; no production data.":"Local storage unavailable; progress lasts only while this page is open.";
 }
 render();
})();
