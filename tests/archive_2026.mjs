import assert from 'node:assert/strict';
import fs from 'node:fs';
import '../public/archive.js';
const get=name=>JSON.parse(fs.readFileSync(new URL('../public/data/'+name+'.json',import.meta.url)));
const base=get('players'), history=get('history'), delta=get('retrosheet-2026');
const archive=globalThis.BeisbolArchive;
const combined=archive.mergePlayers(base,delta);
assert.equal(base.players.length,930);
assert.equal(combined.players.length,958);
assert.equal(combined.players.reduce((n,p)=>n+Object.keys(p.seasons).length,0),5100);
assert.equal(combined.players.filter(p=>p.seasons['2026']).length,139);
assert.equal(delta.players.filter(p=>p.name).length,28);
const historical=new Map(base.players.map(p=>[p.id,p]));
for(const p of combined.players){
  for(const [year,season] of Object.entries(historical.get(p.id)?.seasons??{})) assert.deepEqual(p.seasons[year],season);
  for(const [kind,values] of Object.entries(p.career)){
    for(const [key,value] of Object.entries(values)){
      const stats=Object.values(p.seasons).filter(s=>s[kind]).map(s=>s[kind][key]);
      assert.equal(value,stats.includes(null)?null:stats.reduce((a,b)=>a+b,0),p.id+' '+kind+'.'+key);
    }
  }
}
const soto=combined.players.find(p=>p.id==='sotoju01');
assert.deepEqual(soto.seasons['2026'].batting,{G:111,AB:400,H:110,HR:27,RBI:68,BB:78,SO:65});
assert.equal(delta.players.find(p=>p.retrosheetId==='britj004').name,'Juan Brito');
assert.equal(delta.players.find(p=>p.retrosheetId==='marty002').name,'Yunior Marte');
assert.throws(()=>archive.mergePlayers(combined,delta),/Overlapping|Collision/);
assert.throws(()=>archive.mergePlayers(base,{...delta,players:[...delta.players,delta.players[0]]}),/Duplicate/);
const games=archive.mergeGames(history,delta);
assert.equal(games.games.length,4859);
assert.equal(games.games.filter(g=>g.date.startsWith('2026')).length,2429);
assert.deepEqual(games.games.slice(0,2430),history.games);
assert.throws(()=>archive.mergeGames(games,delta),/Duplicate/);
console.log('958 players, 5100 player seasons, 4859 games; historical values and duplicate guards verified.');
const detail=get('retrosheet-2026-detail');
const full=archive.mergeDetail(base,delta,detail,'players');
assert.equal(full.players.filter(p=>p.seasonTeams?.['2026']).length,139);
assert.equal(full.players.filter(p=>p.seasonTeams?.['2026']&&historical.has(p.id)).length,111);
assert.equal(full.players.filter(p=>p.seasonTeams?.['2026']?.length>1).length,14);
assert.equal(archive.mergeDetail(history,delta,detail,'history').postseason.length,40);
assert.throws(()=>archive.mergeDetail(base,delta,{...detail,teams:{}},'players'),/Invalid archive detail/);
const vm=await import('node:vm');
const context={Intl};
const profileSource=fs.readFileSync(new URL('../public/player-profile.js',import.meta.url),'utf8').replace('root.BeisbolProfile=','root.testProfile={historyFor,careerSummary,teamHistory,registerEntry,honorData,honorNames,careerSummaryLabels};root.BeisbolProfile=');
vm.runInNewContext(profileSource,context);
const pf=context.testProfile;
for(const p of full.players.filter(p=>p.seasonTeams)){
  const r=pf.registerEntry(p);
  assert.deepEqual(JSON.parse(JSON.stringify(pf.historyFor(p,r,pf.teamHistory)['2026'])),detail.teams[p.id]);
  for(const lang of ['es','en','de','fr','it']){
    const summary=pf.careerSummary(p,lang,r,pf.teamHistory,pf.honorData,pf.honorNames,pf.careerSummaryLabels);
    assert.ok(summary?.text.includes('2026'),p.id+' '+lang);
    for(const t of detail.teams[p.id])assert.ok(summary.text.includes(t[1]),p.id+' '+t[1]);
  }
}
console.log('139 x 5 career summaries and 139 team histories verified.');
