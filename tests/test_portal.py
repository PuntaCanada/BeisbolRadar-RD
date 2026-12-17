import unittest,json,pathlib,xml.etree.ElementTree as E
P=pathlib.Path('public')
class Portal(unittest.TestCase):
 def test_pages(self):
  for l in ('es','en','de','fr','it'):
   for s in ('','lidom','mlb','players','news','sponsorship','sources'):
    h=(P/l/s/'index.html').read_text(); self.assertIn('lang="'+l+'"',h); self.assertEqual(h.count('hreflang='),6); self.assertIn('hreflang="x-default" href="https://beisbolradar-rd.pages.dev/es/'+(s+'/' if s else '')+'"',h)
 def test_sitemap(self):
  entries=E.parse(P/'sitemap.xml').getroot(); self.assertEqual(len(entries),35)
  urls={e.find('{*}loc').text for e in entries}; self.assertEqual(len(urls),35)
  for entry in entries:
   loc=entry.find('{*}loc').text; tail=loc.split('.dev/',1)[1].split('/',1)[1]; links={l.attrib['hreflang']:l.attrib['href'] for l in entry.findall('{*}link')}
   self.assertEqual(links,{**{l:'https://beisbolradar-rd.pages.dev/'+l+'/'+tail for l in ('es','en','de','fr','it')},'x-default':'https://beisbolradar-rd.pages.dev/es/'+tail}); self.assertTrue(set(links.values())<=urls)
  self.assertEqual((P/'_redirects').read_text().strip(),'/ /es/ 301')
 def test_fail_closed(self):
  d=json.loads((P/'data/status.json').read_text()); self.assertFalse(d['sponsorship']['enabled']); self.assertEqual(d['games']+d['players']+d['news'],[])
