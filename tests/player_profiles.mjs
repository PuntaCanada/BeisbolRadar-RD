import assert from 'node:assert/strict';
import fs from 'node:fs';
import {generate,profile} from '../scripts/generate-player-profiles.mjs';
const langs=['es','en','de','fr','it'];
const root=new URL('../public/',import.meta.url);
const read=p=>fs.readFileSync(new URL(p,root),'utf8');
const players=JSON.parse(read('data/players.json')).players;
const sm=read('sitemap.xml');
const templates=Object.fromEntries(langs.map(l=>[l+'/players/index.html',read(l+'/players/index.html')]));
const out=generate(players,sm,templates,52);
assert.equal(out.size,players.length*5+12);
for(const lang of langs)for(const p of players){const rel=lang+'/players/profiles/'+p.id+'/', h=out.get(rel+'index.html'); assert.ok(h.includes('rel="canonical" href="https://beisbolradar-rd.pages.dev/'+rel+'"')); for(const l of langs)assert.ok(h.includes('hreflang="'+l+'" href="https://beisbolradar-rd.pages.dev/'+l+'/players/profiles/'+p.id+'/"'));assert.ok(h.includes('CC BY-SA 3.0'));assert.ok(out.get('sitemap.xml').includes('<loc>https://beisbolradar-rd.pages.dev/'+rel+'</loc>'));}
assert.equal((out.get('sitemap.xml').match(/<loc>/g)||[]).length,(sm.match(/<loc>/g)||[]).length+5*(players.length+1));
assert.throws(()=>generate([players[0],players[0]],sm,templates,52));assert.throws(()=>generate([{...players[0],id:'../bad'}],sm,templates,52));assert.throws(()=>generate(players,sm,templates,20000));assert.ok(!profile({...players[0],name:'<script>&"'},'de').includes('<h1><script>'));assert.ok(out.has('review-profiles.css'));for(const lang of langs){const h=out.get(lang+'/players/profiles/maricju01/index.html');assert.ok(h.includes('noindex,nofollow'));assert.ok(h.includes('1937-10-20'));assert.ok(h.includes('review-hero'));assert.ok(h.includes('juan-marichal-118283'));}console.log('Verified '+players.length*5+' generated profile pages');
