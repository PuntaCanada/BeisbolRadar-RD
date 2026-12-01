from playwright.sync_api import sync_playwright
from subprocess import Popen
import time
server=Popen(['python3','-m','http.server','8765','--directory','public'])
try:
 with sync_playwright() as p:
  browser=p.chromium.launch()
  for width,height in [(1280,800),(390,844)]:
   page=browser.new_page(viewport={'width':width,'height':height})
   for lang in ('es','en','de','fr','it'):
    for section in ('','lidom/','mlb/','players/','news/','sponsorship/','sources/'):
     response=page.goto('http://127.0.0.1:8765/'+lang+'/'+section)
     assert response.status==200
     assert page.locator('html').get_attribute('lang')==lang
     if not section:
      up=page.locator('.back-to-top')
      assert up.count()==1
      page.emulate_media(reduced_motion='reduce')
      page.evaluate("scrollTo({top:0,behavior:'instant'})")
      assert not up.is_visible()
      page.evaluate("document.body.style.minHeight=(innerHeight+1200)+'px'")
      page.evaluate("scrollTo({top:500,behavior:'instant'})")
      up.wait_for(state='visible')
      assert up.get_attribute('aria-label')=={'es':'Volver arriba','de':'Nach oben','en':'Back to top','fr':'Retour en haut','it':'Torna in alto'}[lang]
      first=up.bounding_box()
      page.evaluate("scrollTo({top:900,behavior:'instant'})")
      assert first==up.bounding_box()
      up.click()
      page.wait_for_function('scrollY===0')
      up.wait_for(state='hidden')
      page.evaluate("document.body.style.removeProperty('min-height')")
     assert page.locator('h1').count()==1
     assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
     page.locator('#theme').click()
     theme=page.locator('html').get_attribute('data-theme')
     page.reload()
     assert theme==page.locator('html').get_attribute('data-theme')
     print(width,lang,section,'OK')
   page.close()
  browser.close()
finally: server.terminate();server.wait()
