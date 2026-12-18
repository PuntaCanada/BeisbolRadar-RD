"""Actual UI checks on a local HTTP server or explicitly provided deployment URL."""
import os, json, time, urllib.request
from subprocess import Popen
from pathlib import Path
from playwright.sync_api import sync_playwright
base=os.environ.get('BEISBOL_TEST_URL','http://127.0.0.1:8768').rstrip('/')
server=None
if 'BEISBOL_TEST_URL' not in os.environ:
    server=Popen(['python3','-m','http.server','8768','--directory','public'])
    for _ in range(50):
        try:
            urllib.request.urlopen(base+'/').close();break
        except OSError:time.sleep(.1)
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE') or None,args=['--no-sandbox'])
        for width in (390,1280):
            page=browser.new_page(viewport={'width':width,'height':844})
            errors=[]
            page.on('pageerror',lambda e: errors.append(str(e)))
            for lang in ('es','en','de','fr','it'):
                page.goto(f'{base}/{lang}/players/')
                page.locator('#spotlight-ranking li').first.wait_for()
                assert page.locator('#spotlight-ranking li').count()==10
                assert page.locator('#spotlight-hof li').count()==5
                assert page.locator('tbody a').count()==958
                page.locator('#player-season').select_option('2026')
                assert page.locator('tbody a').count()==139
                assert not page.locator('#player-spotlight').is_visible()
                page.locator('#player-search').fill('Juan Soto')
                assert page.locator('tbody a').count()==1
                assert page.locator('tbody tr td').nth(4).inner_text()=='27'
                page.locator('tbody a').click()
                row=page.locator('table').first.locator('tbody tr').filter(has=page.get_by_role('cell',name='2026',exact=True))
                row.wait_for()
                assert row.locator('td').nth(4).inner_text()=='27'
                assert 'Retrosheet' in page.locator('main').inner_text()
                page.goto(f'{base}/{lang}/players/?season=2026&q=Juan+Brito')
                page.locator('tbody a').first.wait_for()
                assert page.locator('tbody a').count()==1
                assert 'retrobritj004' in page.locator('tbody a').get_attribute('href')
                page.goto(f'{base}/{lang}/mlb/')
                page.locator('#game-season').wait_for()
                assert page.locator('#game-season').input_value()=='2026'
                assert page.locator('tbody tr').count()==2429
                page.locator('#game-season').select_option('2025')
                assert page.locator('tbody tr').count()==2430
                page.goto(f'{base}/{lang}/')
                page.wait_for_selector('main[data-ready=true]')
                assert page.locator('#count-players').inner_text()=='958'
                assert all(x.startswith('2026') for x in page.locator('#recent time').evaluate_all('(nodes)=>nodes.map(n=>n.dateTime)'))
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                assert not errors,errors
                print('2026 archive UI:',lang,width,flush=True)
            page.close()
        browser.close()
finally:
    if server:server.terminate();server.wait()
