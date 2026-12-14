import assert from 'node:assert/strict';
import fs from 'node:fs';
import {details,statValue,safeLink} from '../scripts/player-details.mjs';
const players=JSON.parse(fs.readFileSync(new URL('../public/data/players.json',import.meta.url),'utf8')).players;
assert.equal(statValue({H:2472,AB:8640},'AVG'),'0.286');
assert.equal(statValue({ER:919,IPouts:8482},'ERA'),'2.93');
assert.equal(statValue({IPouts:8482},'IP'),'2827.1');
assert.equal(statValue({H:null,AB:2},'AVG'),null);
assert.equal(statValue({ER:0,IPouts:0},'ERA'),null);
assert.equal(statValue({IPouts:0},'IP'),'0.0');
assert.equal(safeLink('https://www.mlb.com.evil.test/video/a','www.mlb.com','/video/'),null);
assert.equal(safeLink('javascript:alert(1)','www.mlb.com','/video/'),null);
for(const p of players) for(const lang of ['es','en','de','fr','it']){const html=details(p,lang);assert.ok(html.includes('<dl>')&&!html.includes('undefined'));if(['martipe02','ortizda01','maricju01'].includes(p.id)){assert.ok(html.includes('https://baseballhall.org/hall-of-famers/'));assert.ok(html.includes('https://www.mlb.com/video/'));assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:'));}}
assert.ok(!details({...players[0],birthDate:'<script>'},'es').includes('<script>'));
console.log('Player detail checks completed for '+players.length*5+' language/player combinations');

assert.equal(statValue({BB:10,IPouts:90},'BB/9'),'3.00');
assert.equal(statValue({SO:30,BB:10},'K/BB'),'3.00');
assert.equal(statValue({SO:30,BB:0},'K/BB'),null);
