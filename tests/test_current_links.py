import json, pathlib, unittest

P = pathlib.Path('public')
class CurrentLinks(unittest.TestCase):
 def test_links_and_status(self):
  d = json.loads((P/'data/source-health.json').read_text())
  self.assertFalse(d['automaticUpdates'])
  self.assertIsNone(d['lastSuccessfulUpdate'])
  self.assertEqual(len(d['sources']),9)
  self.assertEqual(d['sources'][5]['url'], 'https://www.mlb.com/standings')
  self.assertEqual(d['sources'][7]['url'], 'https://lidom.com/ultimas-noticias.html')
  self.assertTrue(all(not s['redistributionApproved'] and s['status']=='not_monitored' for s in d['sources']))
  for lang in ('es','en','de','fr','it'):
   for section, indices in [('',range(9)),('lidom',range(4)),('mlb',range(4,7)),('news',range(7,9))]:
    h=(P/lang/section/'index.html').read_text()
    self.assertEqual(h.count('id="official-current"'),1)
    panel=h.split('id="official-current"',1)[1].split('</section>',1)[0]
    for i in indices: self.assertIn(d['sources'][i]['url'],panel)
