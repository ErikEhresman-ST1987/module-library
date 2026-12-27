/* E01 synthetic resource allocation. No DOM, theme or storage dependencies. */
const Allocation = (() => {
  const total = 100, step = 5;
  const categories = Object.freeze(['provisions', 'water', 'repairs', 'exploration']);
  const initial = Object.freeze([20,25,15,10]);
  const identities = Object.freeze(['historical','precision','minimal']);
  const sum = values => values.reduce((a,b) => a+b,0);
  const valid = values => Array.isArray(values) && values.length === categories.length &&
    values.every(v => Number.isInteger(v) && v >= 0 && v % step === 0) && sum(values) <= total;
  const remaining = values => total - sum(values);
  const fresh = () => ({ values:[...initial], history:[], identity:'historical' });
  function restore(raw) {
    if (!raw || raw.version !== 1 || !valid(raw.values) || !identities.includes(raw.identity) ||
        !Array.isArray(raw.history) || raw.history.length > 50 || !raw.history.every(valid)) return fresh();
    return {values:[...raw.values],history:raw.history.map(v=>[...v]),identity:raw.identity};
  }
  function snapshot(state){return {version:1,values:state.values,history:state.history,identity:state.identity};}
  function canAdjust(state,index,delta) {
    return Number.isInteger(index) && index>=0 && index<categories.length && 
      (delta===step || delta===-step) && state.values[index]+delta>=0 && (delta<0 || remaining(state.values)>=delta);
  }
  function change(state,values){
    return {...state, values, history:[...state.history,state.values].slice(-50)};
  }
  function reduce(state,action){
    switch(action.type){
      case 'adjust': {
        if(!canAdjust(state,action.index,action.delta))return state;
        const next=[...state.values]; next[action.index]+=action.delta;
        return change(state,next);
      }
      case 'identity': return identities.includes(action.identity) && action.identity!==state.identity ? {...state,identity:action.identity} : state;
      case 'undo': return state.history.length ? {...state,values:state.history[state.history.length-1],history:state.history.slice(0,-1)} : state;
      case 'reset': return state.values.some((v,i)=>v!==initial[i]) ? change(state,[...initial]) : state;
      default: return state;
    }
  }
  return Object.freeze({total,step,categories,initial,identities,sum,valid,remaining,fresh,restore,snapshot,canAdjust,reduce});
})();
if (typeof module !== 'undefined' && module.exports) module.exports = Allocation;
