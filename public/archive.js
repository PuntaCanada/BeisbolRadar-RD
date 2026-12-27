/* Separate SABR (through 2025) and Retrosheet (2026) archives; merge only in memory. */
(()=> {
  const notice='The information used here was obtained free of charge from and is copyrighted by Retrosheet. Interested parties may contact Retrosheet at 20 Sunset Rd., Newark, DE 19711.';
  const sum=(a,b)=>a===null||b===null?null:a+b;
  function mergePlayers(base,supplement){
    const players=new Map(base.players.map(p=>[p.id,structuredClone(p)]));
    if(players.size!==base.players.length)throw Error('Duplicate base player');
    const seen=new Set(),retroIds=new Set(), year=String(supplement.year);
    for(const entry of supplement.players){
      if(seen.has(entry.id)||retroIds.has(entry.retrosheetId))throw Error('Duplicate supplement player');
      seen.add(entry.id);retroIds.add(entry.retrosheetId);
      let p=players.get(entry.id);
      if(!p){
        if(!entry.name||!entry.city||!entry.birthDate)throw Error('Unmatched player');
        p={id:entry.id,name:entry.name,city:entry.city,birthDate:entry.birthDate,seasons:{},career:{}};
        players.set(entry.id,p);
      }else if(entry.name)throw Error('Collision with historical player');
      if(Object.hasOwn(p.seasons,year))throw Error('Overlapping player season');
      p.seasons[year]=structuredClone(entry.season);
      for(const [kind,values] of Object.entries(entry.season)){
        const career=p.career[kind]??={};
        for(const [key,value] of Object.entries(values))career[key]=Object.hasOwn(career,key)?sum(career[key],value):value;
      }
    }
    return {...base,players:[...players.values()].sort((a,b)=>a.id.localeCompare(b.id))};
  }
  function mergeGames(base,supplement){
    const games=[...base.games,...supplement.games];
    const keys=games.map(g=>[g.date,g.number,g.away,g.home].join('|'));
    if(new Set(keys).size!==keys.length)throw Error('Duplicate game');
    if(supplement.games.some(g=>!g.date.startsWith(String(supplement.year))))throw Error('Invalid game year');
    return {...base,games};
  }
  function mergeDetail(base,supplement,detail,name){
    if(detail.year!==supplement.year||detail.sourceSha256!==supplement.sha256['2026csvs.zip']||
       Object.keys(detail.teams).length!==supplement.players.length||
       supplement.players.some(p=>!Array.isArray(detail.teams[p.id])||!detail.teams[p.id].length)||
       new Set(detail.postseason.map(g=>[g.date,g.number,g.away,g.home].join('|'))).size!==detail.postseason.length)
      throw Error('Invalid archive detail');
    if(name==='players'){
      const data=mergePlayers(base,supplement);
      for(const p of data.players)if(Object.hasOwn(detail.teams,p.id))p.seasonTeams={[detail.year]:detail.teams[p.id]};
      return data;
    }
    return {...mergeGames(base,supplement),postseason:detail.postseason};
  }
  let supplementPromise,detailPromise;
  async function get(name){
    const r=await fetch('/data/'+name+'.json');if(!r.ok)throw Error('Archive unavailable');return r.json();
  }
  async function load(name){
    const [base,supplement,detail]=await Promise.all([get(name),supplementPromise??=get('retrosheet-2026'),detailPromise??=get('retrosheet-2026-detail')]);
    if(supplement.year!==2026)throw Error('Invalid archive year');
    return mergeDetail(base,supplement,detail,name);
  }
  globalThis.BeisbolArchive={load,mergePlayers,mergeGames,mergeDetail,notice};
})();
