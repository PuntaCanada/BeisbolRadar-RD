import re
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1] / 'public'

class CurrentSeason(unittest.TestCase):
    def test_all_languages(self):
        for lang in ('es','en','de','fr','it'):
            with self.subTest(lang=lang):
                home=(ROOT/lang/'index.html').read_text()
                lidom=(ROOT/lang/'lidom/index.html').read_text()
                mlb=(ROOT/lang/'mlb/index.html').read_text()
                for text in (home,lidom):
                    self.assertIn('id="round-robin"',text)
                    for route in ('resultados','posiciones','calendario'):
                        self.assertIn(f'https://lidom.com/estadisticas/{route}/',text)
                for club in ('tl','ac','le','eo','te','gc'):
                    self.assertIn(f'id="club-{club}"',lidom)
                    self.assertRegex(home,rf'<article class="team team-{club.upper()}">.*?href="/{lang}/lidom/#club-{club}"')
                self.assertEqual(lidom.count('class="club-profile '),6)
                self.assertEqual(lidom.count('class="club-status qualified"'),4)
                self.assertIn('id="mlb-2027"',mlb)
                self.assertIn('class="season-dates"',mlb)
                self.assertNotIn('statsapi.mlb.com',home+lidom+mlb)

if __name__ == '__main__':
    unittest.main()
