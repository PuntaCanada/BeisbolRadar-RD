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
