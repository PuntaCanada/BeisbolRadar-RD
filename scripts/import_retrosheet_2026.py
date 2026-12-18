"""Reproducible, offline 2026 supplement. Never edits the 2025 SABR or game archives."""
import csv, hashlib, io, json, sys, unicodedata, zipfile
from collections import Counter, defaultdict
from datetime import datetime
from pathlib import Path

def read(z, name):
    return list(csv.DictReader(io.TextIOWrapper(z.open(name), encoding='utf-8-sig', newline='')))

def norm(s):
    return ''.join(c for c in unicodedata.normalize('NFKD', s.lower()) if c.isalnum())

def build(data, season_zip, bio_zip, standings_file, soto_file):
    base = json.loads((data/'players.json').read_text())
    assert base['source'] == 'SABR Lahman 2025'
    existing = defaultdict(list)
    for p in base['players']:
        assert max(p['seasons']) <= '2025'
        existing[norm(p['name']), min(p['seasons'])].append(p)
    with zipfile.ZipFile(season_zip) as z, zipfile.ZipFile(bio_zip) as b:
        bio_rows = read(b, 'biofile0.csv')
        bio = {r['id']: r for r in bio_rows}
        assert len(bio) == len(bio_rows)
        game_rows = [r for r in read(z, '2026gameinfo.csv') if r['gametype']=='regular']
        assert len(game_rows) == len({r['gid'] for r in game_rows}) == 2429
        games = {}
        wins, losses, runs, allowed = Counter(), Counter(), Counter(), Counter()
        for r in game_rows:
            date = r['date']
            assert datetime.strptime(date, '%Y%m%d').year == 2026
            assert r['season']=='2026' and r['visteam']!=r['hometeam']
            a,h=int(r['vruns']),int(r['hruns'])
            assert a>=0 and h>=0 and a!=h
            away,home=r['visteam'],r['hometeam']
            wins[away if a>h else home]+=1
            losses[home if a>h else away]+=1
            runs[away]+=a; runs[home]+=h; allowed[away]+=h; allowed[home]+=a
            games[r['gid']] = dict(date=date,number=r['number'],away=away,home=home,awayRuns=a,homeRuns=h)
        standings=[t for league in json.loads(standings_file.read_text())['records'] for t in league['teamRecords']]
        assert len(standings)==len(wins)==30
        assert sorted((wins[t],losses[t],runs[t],allowed[t]) for t in wins)==sorted((t['wins'],t['losses'],t['runsScored'],t['runsAllowed']) for t in standings)
        batting=[r for r in read(z,'2026batting.csv') if r['gametype']=='regular' and r['stattype']=='value']
        pitching=[r for r in read(z,'2026pitching.csv') if r['gametype']=='regular' and r['stattype']=='value']
    for rows in (batting,pitching):
        assert len(rows)==len({(r['gid'],r['id'],r['team']) for r in rows})
        for r in rows:
            assert r['gid'] in games and r['team'] in (games[r['gid']]['away'],games[r['gid']]['home'])
            assert bio[r['id']]['birthcountry']
    stats=defaultdict(dict)
    for kind,rows,mapping in [('batting',batting,dict(AB='b_ab',H='b_h',HR='b_hr',RBI='b_rbi',BB='b_w',SO='b_k')),('pitching',pitching,dict(IPouts='p_ipouts',ER='p_er',SO='p_k',BB='p_w',W='wp',L='lp'))]:
        for r in rows:
            if bio[r['id']]['birthcountry']!='Dominican Republic':continue
            s=stats[r['id']].setdefault(kind,dict(G=0,**{k:0 for k in mapping}))
            s['G']+=1
            for k,field in mapping.items():
                v=int(r[field] or '0') if field in ('wp','lp') else int(r[field])
                assert v>=0
                s[k]+=v
    soto=json.loads(soto_file.read_text())['stats'][0]['splits'][0]['stat']
    assert stats['sotoj001']['batting']=={k:soto[v] for k,v in dict(G='gamesPlayed',AB='atBats',H='hits',HR='homeRuns',RBI='rbi',BB='baseOnBalls',SO='strikeOuts').items()}
    supplements=[]; used=set()
    for retro_id,season in sorted(stats.items()):
        r=bio[retro_id]; name=r['usename']+' '+r['lastname']; debut=r['debut_p'][:4]
        assert '1956'<=debut<='2026'
        if debut=='2026':
            # A distinct namespace preserves existing Lahman URLs and avoids future ID collisions.
            pid='retro'+retro_id.replace('-','')
            assert pid not in {p['id'] for p in base['players']}
            new=dict(name=name,city=r['birthcity'],birthDate=datetime.strptime(r['birthdate'],'%Y%m%d').date().isoformat())
        else:
            matches=existing[norm(name),debut]
            assert len(matches)==1,(retro_id,name,debut)
            pid=matches[0]['id']; new={}
        assert pid not in used
        used.add(pid)
        supplements.append(dict(id=pid,retrosheetId=retro_id,season=season,**new))
    assert len(supplements)==139
    checksum=lambda f:hashlib.sha256(f.read_bytes()).hexdigest()
    result=dict(year=2026,source='Retrosheet Fall 2026 release',scope=base['scope'],sha256={p.name:checksum(p) for p in (season_zip,bio_zip,standings_file,soto_file)},players=supplements,games=list(games.values()))
    (data/'retrosheet-2026.json').write_text(json.dumps(result,ensure_ascii=False,sort_keys=True,separators=(',',':'))+'\n')
    print('2026:',len(supplements),'players;',sum('name' in p for p in supplements),'new;',len(games),'games')

if __name__=='__main__':
    build(*map(Path,sys.argv[1:]))
