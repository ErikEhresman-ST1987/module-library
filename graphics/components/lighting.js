const presets=[
['#8abed9','#769850','#fff4bc','#fff0c9',.08,0,.25,0],
['#d78d69','#84734b','#ffce7e','#e98548',.25,0,.4,0],
['#192a49','#354c48','#d5e4ff','#152b62',.55,.65,.2,0],
['#a5b4b7','#8b9c89','#cdd6d5','#cbd5d4',.25,0,.08,.65],
['#414c60','#485c49','#657080','#26344b',.48,.35,.12,.15],
['#111d2c','#263a35','#111d2c','#152338',.62,1,.25,0]];
const names=['Daylight','Sunset','Moonlight','Fog','Storm','Artificial lighting'];
export {names as lightingNames};
export function applyLighting(a,n,{space=false,terrain=false}={}){if(!Number.isInteger(n)||n<0||n>=presets.length)throw new RangeError('Invalid lighting preset');const k=space&&[3,4].includes(n)?2:n;const [sky,ground,sun,tint,ambient,local,shadow,fog]=presets[k];const set=(cl,attrs)=>Object.entries(attrs).forEach(([key,val])=>a.querySelector('.'+cl).setAttribute(key,val));set('sky',{fill:space?'#101b30':sky});set('ground',{fill:ground,opacity:space?0:1});set('sun',{fill:sun,cy:k===1?62:25,opacity:k===4||k===5?0:1});set('shadow',{opacity:space||terrain?0:shadow,rx:k===1?95:65});set('ambient',{fill:tint,opacity:ambient});set('rim',{opacity:0});set('glow',{opacity:terrain?0:local});set('lamp',{opacity:terrain?0:local});set('fog',{opacity:space?0:fog});set('cloud',{opacity:!space&&k===4?.8:0});a.querySelector('.note').textContent=space&&k!==n?'Vacuum: moonlight fallback (no weather)':names[k];}
