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
  let supplementPromise;
  async function get(name){
    const r=await fetch('/data/'+name+'.json');if(!r.ok)throw Error('Archive unavailable');return r.json();
  }
  async function load(name){
    const [base,supplement]=await Promise.all([get(name),supplementPromise??=get('retrosheet-2026')]);
    if(supplement.year!==2026)throw Error('Invalid archive year');
    return name==='players'?mergePlayers(base,supplement):mergeGames(base,supplement);
  }
  globalThis.BeisbolArchive={load,mergePlayers,mergeGames,notice};
})();
