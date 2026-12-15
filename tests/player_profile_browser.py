import json,os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'public'
langs=['es','en','de','fr','it']
ids={'abadfe01','beltrad01','guerrvl01','maricju01','martipe02','ortizda01'}
players=[]
for player in json.loads((root/'data/players.json').read_text())['players']:
 if player['id'] not in ids: continue
 years=sorted(player['seasons'])
 players.append({**player,'seasons':{year:player['seasons'][year] for year in {years[0],years[-1]}}})
assert {player['id'] for player in players}==ids
fixture={'players':players}
source=(root/'stats.js').read_text()
html='''<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>:root{--panel:#fff;--line:#abb8c6;--muted:#52647a}*{box-sizing:border-box}body{font:16px sans-serif;margin:12px}main{max-width:1000px;margin:auto}td,th{padding:.4rem}a{color:#14539e}</style><header class="tools"><nav>'''+''.join(f'<a lang="{l}" href="/{l}/players/">{l}</a> ' for l in langs)+'''</nav></header><main><h1>BeisbolRadar RD</h1></main>'''
checks=0
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE') or None,args=['--no-sandbox'])
 for width in [390,1280]:
  page=b.new_page(viewport={'width':width,'height':1000})
  errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
  def mount(lang,mode='players',query=''):
   page.set_content(html)
   page.add_style_tag(path=str(root/'stats.css'));page.add_style_tag(path=str(root/'player-profile.css'))
   page.add_script_tag(path=str(root/'player-profile.js'))
   payload=fixture if mode=='players' else {'games':[{'date':'20250318','away':'BOS','home':'NYA','awayRuns':3,'homeRuns':2}]}
   # Offline fixture with real DOM; inject the location and fetch response rather than navigate to a server.
   page.evaluate('async ({source,path,query,payload})=>{await new Function("location","fetch","return "+source)({pathname:path,search:query},async()=>({ok:true,json:async()=>payload}));}',{'source':source,'path':f'/{lang}/{mode}/','query':query,'payload':payload})
   page.locator('tbody tr').first.wait_for()
  for lang in langs:
   mount(lang)
   assert page.locator('tbody a').count()==6
   assert page.get_by_role('button',name='AVG',exact=True).count()==1
   page.get_by_role('button',name='AVG',exact=True).click()
   avgs=page.locator('tbody tr td:last-child').all_text_contents()
   assert list(map(float,avgs))==sorted(map(float,avgs))
   page.locator('input[type=search]').fill('  Abad   Fernando  ')
   page.locator('.player-filters select').first.select_option('2010')
   page.locator('.player-filters select').last.select_option('pitching')
   assert page.locator('tbody a').count()==1
   assert page.locator('tbody tr td').nth(1).inner_text()=='22'
   assert page.locator('tbody tr td').nth(4).inner_text()=='19.0'
   assert page.get_by_role('button',name='ERA',exact=True).count()==1
   assert page.locator('tbody a').get_attribute('href').endswith('/players/?id=abadfe01')
   mount(lang,query='?id=abadfe01')
   assert page.locator('.profile-hero h2').inner_text()=='Fernando Abad'
   assert page.locator('.player-facts dd').count()==3
   assert page.locator('.register-sources a[href="https://www.mlb.com/player/472551"]').count()==1
   assert page.locator('.register-sources a[href="https://www.wikidata.org/wiki/Q3049069"]').count()==1
   assert page.locator('.register-sources a[href="https://opendatacommons.org/licenses/by/1-0/"]').count()==1
   assert page.locator('table').count()==2
   assert page.locator('.tools nav a[lang=de]').get_attribute('href').endswith('/de/players/?id=abadfe01')
   for id in ['beltrad01','guerrvl01','martipe02','ortizda01','maricju01']:
    mount(lang,query='?id='+id)
    assert page.locator('.player-facts dd').count()==4
    assert page.locator('.player-sources:not(.register-sources) a').count()==5
    assert page.locator('.register-sources a[href="https://opendatacommons.org/licenses/by/1-0/"]').count()==1
    assert page.locator('table').count()==(2 if id in ['martipe02','maricju01'] else 1)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    checks+=1
   mount(lang,query='?id=notfound');assert page.locator('tbody a').count()==6
   mount(lang,mode='mlb');assert page.locator('tbody time').get_attribute('datetime')=='2025-03-18'
   assert page.locator('.player-facts').count()==0
   checks+=3
  assert not errors,errors
  page.close()
 b.close()
print(f'Chromium integration: {checks} scenarios passed (exact committed JS, real six-player subset, fixture HTML, injected location and fetch, one synthetic game)')
