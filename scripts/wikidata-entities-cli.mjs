import fs from 'node:fs';
import {plan,collect} from './wikidata-entities.mjs';
const [mode,manifest,...files]=process.argv.slice(2),read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
if(!manifest)throw Error('Usage: plan|collect manifest.json [entity-export.json ...]');
const data=read(manifest);
if(mode==='plan'&&!files.length)console.log(JSON.stringify(plan(data).requests,null,2));
else if(mode==='collect'&&files.length)console.log(JSON.stringify(collect(data,files.map(read)),null,2));
else throw Error('Invalid arguments');
