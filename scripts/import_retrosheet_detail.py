"""Reproduce the 2026 regular-season affiliations and separate postseason results."""
import collections, csv, hashlib, io, json, pathlib, sys, zipfile
base=pathlib.Path(__file__).resolve().parents[1]
source=json.loads((base/'public/data/retrosheet-2026.json').read_text())
raw=pathlib.Path(sys.argv[1]).read_bytes()
sha=hashlib.sha256(raw).hexdigest()
assert sha==source['sha256']['2026csvs.zip']
al=dict(zip('ANA ATH BAL BOS CHA CLE DET HOU KCA MIN NYA SEA TBA TEX TOR'.split(),['Los Angeles Angels','Athletics','Baltimore Orioles','Boston Red Sox','Chicago White Sox','Cleveland Guardians','Detroit Tigers','Houston Astros','Kansas City Royals','Minnesota Twins','New York Yankees','Seattle Mariners','Tampa Bay Rays','Texas Rangers','Toronto Blue Jays']))
nl=dict(zip('ARI ATL CHN CIN COL LAN MIA MIL NYN PHI PIT SDN SFN SLN WAS'.split(),['Arizona Diamondbacks','Atlanta Braves','Chicago Cubs','Cincinnati Reds','Colorado Rockies','Los Angeles Dodgers','Miami Marlins','Milwaukee Brewers','New York Mets','Philadelphia Phillies','Pittsburgh Pirates','San Diego Padres','San Francisco Giants','St. Louis Cardinals','Washington Nationals']))
clubs={**al,**nl}
with zipfile.ZipFile(io.BytesIO(raw)) as z:
    def rows(name):
        member=next(n for n in z.namelist() if n.endswith('2026'+name+'.csv'))
        with z.open(member) as f:
            yield from csv.DictReader(io.TextIOWrapper(f,encoding='utf-8-sig'))
    games={r['gid']:r for r in rows('gameinfo')}
    def game(r):
        return dict(date=r['date'].replace('-',''),number=r['number'],away=r['visteam'],home=r['hometeam'],awayRuns=int(r['vruns']),homeRuns=int(r['hruns']))
    regular=[game(r) for r in games.values() if r['gametype']=='regular']
    key=lambda g:(g['date'],g['number'],g['away'],g['home'])
    assert sorted(regular,key=key)==sorted(source['games'],key=key)
    rounds={'wildcard':9,'divisionseries':16,'lcs':10,'worldseries':5}
    post=[dict(game(r),round=r['gametype']) for r in games.values() if r['gametype'] in rounds]
    assert collections.Counter(g['round'] for g in post)==rounds
    assert len({key(g) for g in post})==40 and all(g['awayRuns']!=g['homeRuns'] for g in post)
    ids={p['retrosheetId']:p['id'] for p in source['players']}
    affiliations=collections.defaultdict(dict)
    for name in ('batting','pitching'):
        for r in rows(name):
            if r['gametype']=='regular' and r['stattype']=='value' and r['id'] in ids:
                g=games[r['gid']]
                assert r['team'] in (g['visteam'],g['hometeam'])
                t=affiliations[ids[r['id']]]
                t[r['team']]=min(g['date'],t.get(r['team'],g['date']))
    assert set(affiliations)==set(ids.values())
    teams={p:[[c,clubs[c],'AL' if c in al else 'NL'] for c in sorted(t,key=lambda c:(t[c],c))] for p,t in affiliations.items()}
output=dict(year=2026,sourceSha256=sha,teams=teams,postseason=sorted(post,key=key))
(base/'public/data/retrosheet-2026-detail.json').write_text(json.dumps(output,ensure_ascii=False,sort_keys=True,separators=(',',':'))+'\n')
print(f'{len(teams)} players, {sum(len(t)>1 for t in teams.values())} multi-team players, {len(post)} postseason games')
