from playwright.sync_api import sync_playwright
from subprocess import Popen
import urllib.request,time
server=Popen(['python3','-m','http.server','8766','--directory','public'])
try:
 for _ in range(50):
  try:
   urllib.request.urlopen('http://127.0.0.1:8766/').close();break
  except OSError: time.sleep(.1)
 with sync_playwright() as p:
  browser=p.chromium.launch()
  for width in (390,1280):
   page=browser.new_page(viewport={'width':width,'height':844})
   for lang in ('es','en','de','fr','it'):
    page.goto('http://127.0.0.1:8766/'+lang+'/players/')
    search=page.locator('input[type=search]')
    search.fill('  Abad   Fernando  ')
    page.locator('tbody a',has_text='Fernando Abad').click()
    assert page.url.endswith('/players/?id=abadfe01')
    page.reload()
    page.locator('.profile-hero h2').wait_for()
    assert page.locator('.tools nav a[lang=de]').get_attribute('href').endswith('/de/players/?id=abadfe01')
    assert page.locator('h2').inner_text()=='Fernando Abad'
    assert page.locator('table').count()==2
    page.locator('table').first.locator('th button').first.click()
    assert page.locator('table').first.locator('tbody tr').count()>1
    page.goto('http://127.0.0.1:8766/'+lang+'/players/?q=Fernando+Abad')
    page.locator('#player-season').select_option('2010')
    page.locator('#player-role').select_option('pitching')
    assert page.locator('tbody a',has_text='Fernando Abad').count()==1
    assert page.locator('tbody tr').first.locator('td').nth(1).inner_text()=='22'
    page.locator('#player-season').select_option('2025')
    assert page.locator('tbody a',has_text='Fernando Abad').count()==0
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.locator('.filter-reset').click()
    page.locator('#player-city').select_option('La Romana')
    page.locator('#player-decade').select_option('2010')
    page.locator('#player-order').select_option('debut-old')
    assert page.locator('tbody tr').count()>0
    years=page.locator('tbody tr').evaluate_all('(rows)=>rows.map(r=>Number(r.children[r.children.length-3].textContent))')
    assert years==sorted(years) and all(2010<=y<2020 for y in years)
    page.reload()
    assert page.locator('#player-city').input_value()=='La Romana'
    assert page.locator('#player-decade').input_value()=='2010'
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.goto('http://127.0.0.1:8766/'+lang+'/mlb/')
    page.locator('#game-team').select_option('NYA')
    page.locator('#game-month').select_option('06')
    assert page.locator('tbody tr').count()>0
    assert all('New York Yankees' in text for text in page.locator('tbody tr').all_text_contents())
    page.locator('.filter-reset').click()
    page.locator('#game-season').select_option('2025')
    page.locator('input[type=search]').fill('20250318')
    page.locator('tbody tr').first.wait_for()
    expected={'es':'18/03/2025','en':'03/18/2025','de':'18.03.2025','fr':'18/03/2025','it':'18/03/2025'}[lang]
    date=page.locator('tbody tr').first.locator('time')
    assert date.inner_text()==expected
    assert date.get_attribute('datetime')=='2025-03-18'
    for query in (expected,'2025-03-18'):
     page.locator('input[type=search]').fill(query)
     assert page.locator('tbody tr').count()==1
     assert date.inner_text()==expected
    page.locator('input[type=search]').fill('2025')
    page.locator('thead th button').first.click()
    dates=page.locator('tbody time').evaluate_all('(nodes)=>nodes.map(n=>n.dateTime)')
    assert len(dates)==2430 and dates==sorted(dates)
    page.locator('thead th button').first.click()
    dates=page.locator('tbody time').evaluate_all('(nodes)=>nodes.map(n=>n.dateTime)')
    assert dates==sorted(dates,reverse=True)
    headers=page.locator('thead th')
    headers.nth(1).locator('button').click()
    assert headers.nth(1).get_attribute('aria-sort')=='ascending'
    assert headers.nth(0).get_attribute('aria-sort') is None
    headers.nth(0).locator('button').click()
    assert headers.nth(0).get_attribute('aria-sort')=='ascending'
    dates=page.locator('tbody time').evaluate_all('(nodes)=>nodes.map(n=>n.dateTime)')
    assert dates==sorted(dates)
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    print('Stats interactions OK',lang,width)
  browser.close()
finally: server.terminate();server.wait()
