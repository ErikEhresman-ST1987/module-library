(() => {
  'use strict';
  const model=Allocation, key='module-library.ui-lab.e01.v1';
  const $=id=>document.getElementById(id);
  const labels=['Provisions','Water','Repairs','Exploration'];
  const descriptions=['Food and essential supplies','Clean water and storage','Equipment and maintenance','Survey and discovery'];
  const identityNames={historical:'Historical craft',precision:'Precision instrument',minimal:'Minimal functional'};
  const identityKickers={historical:'Supply ledger',precision:'Allocation console',minimal:'Supply plan'};
  const workspace=$('workspace'), list=$('allocation-list'), picker=[...document.querySelectorAll('input[name="identity"]')];
  let state=model.fresh(), storageAvailable=true;
  try{const raw=localStorage.getItem(key);if(raw)state=model.restore(JSON.parse(raw));}catch{storageAvailable=false;}
  function persist(){
    try{localStorage.setItem(key,JSON.stringify(model.snapshot(state)));storageAvailable=true;}
    catch{storageAvailable=false;}
  }
  const rows=labels.map((label,i)=>{
    const row=document.createElement('article');row.className='allocation-row';
    row.innerHTML='<div class="row-label"><h4></h4><p></p></div><div class="row-meter" aria-hidden="true"><div></div></div><div class="amount-controls"><button type="button" class="minus">−5</button><output></output><button type="button" class="plus">+5</button></div>';
    row.querySelector('h4').textContent=label;
    row.querySelector('p').textContent=descriptions[i];
    const minus=row.querySelector('.minus'), plus=row.querySelector('.plus'), output=row.querySelector('output');
    minus.setAttribute('aria-label','Remove 5 units from '+label);
    plus.setAttribute('aria-label','Add 5 units to '+label);
    output.setAttribute('aria-label',label+' assigned units');
    output.setAttribute('aria-live','off');
    minus.addEventListener('click',()=>dispatch({type:'adjust',index:i,delta:-model.step},'Removed 5 units from '+label+'.'));
    plus.addEventListener('click',()=>dispatch({type:'adjust',index:i,delta:model.step},'Added 5 units to '+label+'.'));
    list.append(row);
    return {minus,plus,output,meter:row.querySelector('.row-meter>div')};
  });
  function render(message){
    workspace.dataset.identity=state.identity;
    $('kicker').textContent=identityKickers[state.identity];
    picker.forEach(el=>el.checked=el.value===state.identity);
    const remaining=model.remaining(state.values), assigned=model.total-remaining;
    $('remaining').textContent=remaining;$('assigned').textContent=assigned;
    $('meter-fill').style.width=assigned+'%';
    $('availability').textContent=remaining===0?'All supply assigned. Remove units to reallocate.':remaining+' units available to assign.';
    rows.forEach((row,i)=>{
      row.output.textContent=state.values[i];
      row.meter.style.width=state.values[i]+'%';
      row.minus.disabled=!model.canAdjust(state,i,-model.step);
      row.plus.disabled=!model.canAdjust(state,i,model.step);
    });
    $('undo').disabled=!state.history.length;
    $('reset').disabled=state.values.every((v,i)=>v===model.initial[i]);
    if(message)$('feedback').textContent=message+' '+remaining+' units unassigned.';
    $('storage-status').textContent=storageAvailable?'Allocation and selected identity are stored on this device. No shared or production data.':'Local storage is unavailable. Changes are retained only while this page is open.';
  }
  function dispatch(action,message){
    const next=model.reduce(state,action);
    if(next===state)return;
    state=next;persist();render(message);
  }
  picker.forEach(el=>el.addEventListener('change',()=>dispatch({type:'identity',identity:el.value},identityNames[el.value]+' selected. Allocation unchanged.')));
  $('undo').addEventListener('click',()=>dispatch({type:'undo'},'Last allocation change undone.'));
  $('reset').addEventListener('click',()=>dispatch({type:'reset'},'Starting allocation restored. Undo is available.'));
  render();
})();
