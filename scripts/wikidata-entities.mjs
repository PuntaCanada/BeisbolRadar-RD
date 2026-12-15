// Offline Wikidata entity import. Output is review-only; P18 is not a photo license.
function plan(manifest){
 const ids=new Map();
 for(const e of manifest.entries){if(!e.wikidata)continue;if(!/^Q[1-9]\d*$/.test(e.wikidata)||ids.has(e.wikidata)||!/^\d+$/.test(e.mlbID))throw Error('Invalid crosswalk');ids.set(e.wikidata,e);}
 const keys=[...ids.keys()].sort(), requests=[];
 for(let i=0;i<keys.length;i+=40){const batch=keys.slice(i,i+40);requests.push({ids:batch,url:'https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=claims%7Cinfo&ids='+batch.join('%7C')});}
 return {ids,requests};
}
const value=s=>s?.snaktype==='value'?s.datavalue?.value:null;
const qid=v=>v?.['entity-type']==='item'&&/^Q[1-9]\d*$/.test(v.id)?v.id:null;
const claims=(e,p)=>(e.claims?.[p]||[]).filter(s=>s.rank!=='deprecated');
function times(s,p){return [...new Map((s.qualifiers?.[p]||[]).map(value).filter(v=>v&&typeof v.time==='string'&&/^\+\d{4}-\d{2}-\d{2}T00:00:00Z$/.test(v.time)&&[9,10,11].includes(v.precision)&&v.calendarmodel==='http://www.wikidata.org/entity/Q1985727').map(v=>[v.time+'|'+v.precision,{time:v.time,precision:v.precision}])).values()];}
function collect(manifest,documents){
 const {ids}=plan(manifest),seen=new Set(),entries=[];
 for(const doc of documents){if(!doc.entities||typeof doc.entities!=='object')throw Error('Invalid original entity JSON');
 for(const [key,e] of Object.entries(doc.entities)){if(!ids.has(key)||seen.has(key))throw Error('Unexpected or duplicate entity '+key);seen.add(key);const p=ids.get(key);
 if(e.missing!==undefined){entries.push({id:p.id,qid:key,status:'missing'});continue;}
 if(e.id!==key||!Number.isSafeInteger(e.lastrevid)||e.lastrevid<=0)throw Error('Invalid entity metadata');
 const mlb=[...new Set(claims(e,'P3541').map(s=>value(s.mainsnak)).filter(v=>typeof v==='string'))];
 if(mlb.length!==1||mlb[0]!==p.mlbID){entries.push({id:p.id,qid:key,status:'identity-review',mlb});continue;}
 const teams=claims(e,'P54').map(s=>({team:qid(value(s.mainsnak)),start:times(s,'P580'),end:times(s,'P582'),statement:s.id||null})).filter(s=>s.team);
 const awards=[...new Set(claims(e,'P166').map(s=>qid(value(s.mainsnak))).filter(Boolean))];
 const photos=[...new Set(claims(e,'P18').map(s=>value(s.mainsnak)).filter(v=>typeof v==='string'&&v.length<=240&&!/[\/\\<>\x00-\x1f]/.test(v)&&/\.(jpe?g|png|webp)$/i.test(v)))];
 entries.push({id:p.id,qid:key,status:'candidate',revision:e.lastrevid,source:'https://www.wikidata.org/wiki/Special:EntityData/'+key+'.json?revision='+e.lastrevid,teams,awards,photos});
 }}
 return {schema:1,license:'CC0-1.0',status:'review-only',expected:ids.size,received:seen.size,missing:[...ids.keys()].filter(k=>!seen.has(k)),entries};
}
export {plan,collect};
