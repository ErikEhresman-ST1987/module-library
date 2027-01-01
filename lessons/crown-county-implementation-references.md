# Crown & County — reusable implementation references

Classification: source-extracted reference snippets and tests, not standalone modules. Exact tested source revision df6a085f72068a86e66b5ef2a2d3c23202a0e5ab; [successful native and browser jobs](https://github.com/ErikEhresman-ST1987/idle-world/actions/runs/53086303495/jobs). Project continuity reports 115 native and 14 browser checks passed. No adapted code has been executed in the library.

## Connected maps
Use breadth-first traversal from a root with a visited set and an eligibility predicate (here ownership). The source uses an indexed queue, avoiding repeated array shifts. Separate traversal from the policy that releases disconnected holdings. Adapt graph representation and root/eligibility rules; do not assume every map requires connected ownership. Native tests cover symmetric borders, isolated groups, unchanged input, capital relocation and loss.

## Transactional IndexedDB snapshots
Read authoritative current state and write current/previous snapshots in one readwrite transaction; resolve only on transaction completion, reject on abort. Check campaign identity and revision through the domain command contract; validate/migrate before replacement; preserve a recovery snapshot and reject stale replacement. Source recovery is specifically for invalid current data, not general undo. Source callbacks must schedule IndexedDB requests while the transaction remains active; do not insert arbitrary asynchronous work. Database names, schema, migration, identity, action idempotency and backup policy belong to the host. Browser tests exercise migrations, duplicate/stale writes, reopening, recovery and backup roundtrip. This is not a generic storage API or a guarantee against all data loss.

## Legal actions
Enumerate legal choices from domain state and enforce membership again at command application. Source apply validates state, revision and outcome before checking legal membership (concession is a deliberate exception). UI can consume the same legal list; explanatory text must stay aligned with the rules. Keep game-specific movement, turn, terrain and combat policy local. Source includes separate attackReason logic; do not claim every explanation is derived from one function.

## Forecasts
Run the same domain transition on cloned state rather than maintaining a second approximation of the rules. Source contextual test checks forecast against march resolution and economy advance, and verifies no mutation. Its food forecast excludes automatic trade/events; communicate scope. This pattern is useful for planning previews when simulation is sufficiently inexpensive.

## Exact source excerpts
These are retained for inspection and selective adaptation. They deliberately retain unresolved project dependencies; they are not runnable standalone. Source links identify full context and blob identity.

### regional-ownership.js
[Original source](https://github.com/ErikEhresman-ST1987/idle-world/blob/df6a085f72068a86e66b5ef2a2d3c23202a0e5ab/research/crown-and-county/r05a-geography/regional-ownership.js) — blob `35a172eaf8df6be338805e11455d8c6646369f23`.

```js
export const neighbors=id=>BORDERS.filter(e=>e.includes(id)).map(e=>e[0]===id?e[1]:e[0]);
export function connected(s,house){validateShape(s);check(HOUSES.includes(house),'Invalid house');const root=s.capitals[house],seen=new Set();if(root===null||s.owners[root]!==house)return seen;const queue=[root];seen.add(root);for(let i=0;i<queue.length;i++)for(const n of neighbors(queue[i]))if(s.owners[n]===house&&!seen.has(n)){seen.add(n);queue.push(n)}return seen;}
export function settleOwnership(s){validateShape(s);const n={owners:{...s.owners},capitals:{...s.capitals}},released=[];for(const h of HOUSES){const held=connected(s,h);if(!held.size)n.capitals[h]=null;for(const id of COUNTIES)if(s.owners[id]===h&&!held.has(id)){n.owners[id]=null;released.push(id)}}return {state:n,released};}
```

### army-storage.js
[Original source](https://github.com/ErikEhresman-ST1987/idle-world/blob/df6a085f72068a86e66b5ef2a2d3c23202a0e5ab/research/crown-and-county/r05a-geography/army-storage.js) — blob `f8877386abbddf90c49fd35f508246e3e86341f1`.

```js
export function open(database=DB){return new Promise((resolve,reject)=>{const q=indexedDB.open(database,5);q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains('campaign'))q.result.createObjectStore('campaign');};q.onblocked=()=>reject(Error('Campaign database blocked by another tab'));q.onerror=()=>reject(q.error);q.onsuccess=()=>{q.result.onversionchange=()=>q.result.close();resolve(q.result);};});}
function transaction(db,fn){return new Promise((resolve,reject)=>{const t=db.transaction('campaign','readwrite'),store=t.objectStore('campaign');let result,error;const fail=e=>{error=e;try{t.abort()}catch{}};t.oncomplete=()=>resolve(result);t.onabort=()=>reject(error||t.error||Error('Save aborted'));const q=store.get('current');q.onsuccess=()=>{try{result=fn(store,q.result,fail,v=>{result=v})}catch(e){fail(e)}};});}
export function start(db){return transaction(db,(store,current)=>{if(current!==undefined){const n=migrateCampaign(current);if(n!==current){store.put(current,'previous');store.put(n,'current');}return n;}const s=validate(fresh());store.put(s,'current');return s;});}
export function commit(db,a,expectedId){return transaction(db,(store,current)=>{validate(current);assert(current.region.id===expectedId,'Campaign replaced; reload first');const next=apply(current,a);if(next!==current){store.put(current,'previous');store.put(next,'current')}return next;});}
export function replace(db,next,expected){next=structuredClone(migrateCampaign(next));return transaction(db,(store,current)=>{validate(current);assert(current.region.id===expected.region.id&&current.region.revision===expected.region.revision,'Campaign changed in another tab; reload first');const n=structuredClone(next);n.region.id=crypto.randomUUID();validate(n);store.put(current,'previous');store.put(n,'current');return n;});}
export function recover(db){return transaction(db,(store,current,fail,set)=>{let valid=false;try{migrateCampaign(current);valid=true}catch{}assert(!valid,'Current campaign is valid; reload instead');const q=store.get('previous');q.onsuccess=()=>{try{const n=structuredClone(migrateCampaign(q.result));n.region.id=crypto.randomUUID();validate(n);store.put(n,'current');set(n)}catch(e){fail(e)}};});}
```

### encounter-engine.js
[Original source](https://github.com/ErikEhresman-ST1987/idle-world/blob/df6a085f72068a86e66b5ef2a2d3c23202a0e5ab/research/crown-and-county/r05a-geography/encounter-engine.js) — blob `0a573bc23e9f3672e16a32904b07c615d6b12197`.

```js
export function legal(s,side=s.turn){
 if(s.result||side!==s.turn||s.cp[side]===0)return [];
 const out=[{type:'pass'}];
 for(const u of s.units.filter(u=>live(u)&&u.side===side&&!u.used)){
 for(const pos of walk(s,u))out.push({type:'move',unit:u.id,pos});
 for(const v of s.units.filter(v=>live(v)&&v.side!==side)){
 if(u.type!=='ram'&&distance(u.pos,v.pos)<=TYPES[u.type].range&&(u.type!=='archer'||clearShot(s,u.pos,v.pos)))out.push({type:'attack',unit:u.id,target:v.id});
 }
 const c=scenarioFor(s);
 if(c&&side===c.attacker&&(s.schemaVersion===2||['ram','infantry'].includes(u.type)))for(const p of neighbors(u.pos))if(s.structures[p]>0)out.push({type:'breach',unit:u.id,pos:p});
 const home=c?(side===c.attacker?7:0):HOME[side];
 // Rally by falling back one square toward home; no moving through occupied terrain.
 for(const pos of neighbors(u.pos).filter(p=>!at(s,p)&&!blocked(s,p)&&Math.abs((p>>3)-home)<Math.abs((u.pos>>3)-home)))if(u.resolve<TYPES[u.type].resolve)out.push({type:'retreat',unit:u.id,pos});
 }
 return out;
}
const same=(a,b)=>a.type===b.type&&a.unit===b.unit&&a.pos===b.pos&&a.target===b.target;
```

### tests/regional-ownership.test.mjs
[Original source](https://github.com/ErikEhresman-ST1987/idle-world/blob/df6a085f72068a86e66b5ef2a2d3c23202a0e5ab/research/crown-and-county/r05a-geography/tests/regional-ownership.test.mjs) — blob `bb160819df53ecde00979eaee56ad06825e71c19`.

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import {COUNTIES,HOUSES,neighbors,initialOwnership,connected,settleOwnership,validateOwnership,relocateCapital} from '../regional-ownership.js';
test('initial map and symmetric borders',()=>{const s=validateOwnership(initialOwnership());assert.equal(Object.values(s.owners).filter(v=>v===null).length,18);for(const id of COUNTIES)for(const n of neighbors(id))assert.ok(neighbors(n).includes(id));});
test('isolated group released, input unchanged',()=>{const s=initialOwnership();s.owners.willowbank='player';s.owners.oakridge='player';s.owners.willowbank='merchant';const before=JSON.stringify(s);const n=settleOwnership(s);assert.equal(n.state.owners.oakridge,null);assert.equal(n.state.owners.willowbank,'merchant');assert.equal(JSON.stringify(s),before);assert.throws(()=>validateOwnership(s));});
test('relocation preserves connected realm and losing old capital is survivable',()=>{const s=initialOwnership();s.owners.westwood='player';const n=relocateCapital(s,'player','westwood');n.owners.briarford=null;assert.equal(settleOwnership(n).state.owners.westwood,'player');assert.throws(()=>relocateCapital(s,'player','highmere'));});
test('capital loss eliminates house and releases holdings',()=>{const s=initialOwnership();s.owners.westwood='player';s.owners.briarford=null;const n=settleOwnership(s);assert.equal(n.state.capitals.player,null);assert.equal(n.state.owners.westwood,null);});
```

### tests/contextual-guidance.test.mjs
[Original source](https://github.com/ErikEhresman-ST1987/idle-world/blob/df6a085f72068a86e66b5ef2a2d3c23202a0e5ab/research/crown-and-county/r05a-geography/tests/contextual-guidance.test.mjs) — blob `17eee68e95307ce13e775554ea339ba06f83e69d`.

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh} from '../army-campaign.js';
import {foodForecast,territoryPanel} from '../army-panel.js';
import {diplomacyPanel} from '../diplomacy-panel.js';
import {advance} from '../economy.js';
import {GEOGRAPHY} from '../regional-campaign.js';
import {order,resolveMarches,homeSoldiers,localSoldiers} from '../regional-army.js';
const button=(label,type,attrs,disabled)=>'<button '+attrs+(disabled?' disabled':'')+'>'+label+'</button>';
test('food forecast is pure and uses seasonal geography and legal march provisioning',()=>{
 const s=fresh(42,'forecast');const id='briarford';s.production[id].equipment.swords=12;
 order(s,{type:'recruit',county:id,kind:'infantry',count:2},'player');
 const a=s.military.armies[0];order(s,{type:'march',army:a.id,target:'westwood'},'player');
 const c=s.region.counties[id];c.economy.resources.grain=0;c.economy.orders.pasture=0;
 const before=structuredClone(s);const copy=structuredClone(s);resolveMarches(copy);
 const expected=advance(c.economy,GEOGRAPHY[id],{...c.carry},{home:homeSoldiers(copy.military,id),local:localSoldiers(copy.military,id)});
 assert.deepEqual(foodForecast(s,id),expected);assert.equal(expected.army.need,0);assert.ok(expected.report.short>0);
 assert.equal(foodForecast(s,'westwood'),null);assert.deepEqual(s,before);
 a.destination=null;const stationed=foodForecast(s,id);assert.equal(stationed.army.need,12);assert.equal(stationed.army.short,12);
});
test('territorial and Court guidance reflects current rules',()=>{
 const s=fresh(42,'guidance');const before=structuredClone(s);
 const territory=territoryPanel(s,'westwood',button);assert.match(territory,/Your goodwill: 0\/8/);assert.match(territory,/Requested protection/);
 const court=diplomacyPanel(s,button,'builder');assert.match(court,/Both affect treaty acceptance/);assert.match(court,/Nonaggression prevents assaults/);assert.doesNotMatch(court,/Military enforcement and trade treaty benefits are not yet implemented/);
 assert.deepEqual(s,before);
});
```

## Improvement record
Problem: map connectivity, stale or duplicate commands, recoverable saves, unclear legal choices and misleading planning estimates. Change: pure traversal and settlement, transactional snapshots, domain legal enumeration and cloned-state forecasting. Evidence: exact source and successful CI above; player accepted improved map interaction, not every internal implementation independently. Result: verified source references. Limits: no cross-project adaptation or standalone API tested; no framework, mandatory dependency or automatic backport.