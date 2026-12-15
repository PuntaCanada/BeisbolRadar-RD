// Offline review generator. No network, no production writes.
import fs from 'node:fs';
import {details,statValue} from './player-details.mjs';
import {hero,biography,reviewCSS} from './profile-presentation.mjs';
import {applyReviewed} from './wikidata-review.mjs';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath,pathToFileURL} from 'node:url';
const config={
  "es": [
    "Perfiles de jugadores",
    "Estadísticas históricas de MLB (AL/NL)",
    "Lugar de nacimiento",
    "Temporadas",
    "Bateo",
    "Lanzamiento",
    "Carrera",
    "Volver a jugadores",
    "Datos hasta 2025; no son datos en vivo.",
    "Fuente original aún no cotejada; conjunto derivado de una copia de SABR Lahman."
  ],
  "en": [
    "Player profiles",
    "Historical MLB (AL/NL) statistics",
    "Birthplace",
    "Seasons",
    "Batting",
    "Pitching",
    "Career",
    "Back to players",
    "Data through 2025; not live.",
    "Original source not yet cross-checked; dataset derived from a SABR Lahman mirror."
  ],
  "de": [
    "Spielerprofile",
    "Historische MLB-Statistiken (AL/NL)",
    "Geburtsort",
    "Saisons",
    "Schlagstatistik",
    "Pitching",
    "Karriere",
    "Zurück zur Spielersuche",
    "Daten bis 2025; keine Live-Daten.",
    "Originalquelle noch nicht abgeglichen; Datensatz aus einer SABR-Lahman-Kopie."
  ],
  "fr": [
    "Profils des joueurs",
    "Statistiques historiques MLB (AL/NL)",
    "Lieu de naissance",
    "Saisons",
    "Frappe",
    "Lancer",
    "Carrière",
    "Retour aux joueurs",
    "Données jusqu’en 2025 ; pas de données en direct.",
    "Source originale non encore comparée ; données issues d’une copie SABR Lahman."
  ],
  "it": [
    "Profili dei giocatori",
    "Statistiche storiche MLB (AL/NL)",
    "Luogo di nascita",
    "Stagioni",
    "Battuta",
    "Lancio",
    "Carriera",
    "Torna ai giocatori",
    "Dati fino al 2025; non in diretta.",
    "Fonte originale non ancora confrontata; dati derivati da una copia SABR Lahman."
  ]
};
const origin="https://beisbolradar-rd.pages.dev",languages=Object.keys(config);
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

function route(lang,id=""){return `/${lang}/players/profiles/${id?id+"/":""}`}

function validatePlayers(players){const ids=new Set();for(const p of players){if(!/^[a-z0-9]+$/.test(p.id)||ids.has(p.id)||!p.name||!p.career||!Object.keys(p.seasons??{}).length)throw Error("Invalid player "+p.id);ids.add(p.id);for(const y of Object.keys(p.seasons))if(!/^\d{4}$/.test(y)||Number(y)>2025||Number(y)<1871)throw Error("Invalid season "+y)}if(!ids.size)throw Error("Empty player data")}

function page(lang,id,title,desc,body){const url=origin+route(lang,id);return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${escapeHtml(title)} | BeisbolRadar RD</title><meta name="description" content="${escapeHtml(desc)}"><link rel="canonical" href="${url}">${languages.map(l=>`<link rel="alternate" hreflang="${l}" href="${origin+route(l,id)}">`).join("")}<link rel="alternate" hreflang="x-default" href="${origin+route("es",id)}"><meta property="og:type" content="website"><meta property="og:title" content="${escapeHtml(title)} | BeisbolRadar RD"><meta property="og:description" content="${escapeHtml(desc)}"><meta property="og:url" content="${url}"><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/stats.css"><link rel="stylesheet" href="/review-profiles.css"><script defer src="/app.js"></script></head><body><header class="masthead"><div class="header-inner"><a class="brand" href="/${lang}/">BeisbolRadar RD</a><nav aria-label="Languages">${languages.map(l=>`<a lang="${l}"${l===lang?' aria-current="true"':""} href="${route(l,id)}">${l.toUpperCase()}</a> `).join("")}</nav></div></header><main><p><a href="/${lang}/players/">${config[lang][7]}</a></p>${body}<p>${config[lang][8]}</p><p>${config[lang][9]}</p><p>© SABR 1996–2025 · <a href="https://sabr.org/lahman-database/">SABR Lahman</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · <a href="/data/provenance.json">Provenance</a></p></main><footer><a href="/${lang}/sources/">BeisbolRadar RD · SABR</a></footer></body></html>`}

function table(p,lang,kind,fields){const rows=[[config[lang][6],p.career[kind]],...Object.entries(p.seasons).filter(([_,s])=>s[kind]).map(([y,s])=>[y,s[kind]])];if(!p.career[kind])return "";return `<h2>${config[lang][kind==="batting"?4:5]}</h2><div class="stats-scroll" tabindex="0" role="region" aria-label="${config[lang][kind==="batting"?4:5]}"><table><thead><tr><th scope="col">${config[lang][3]}</th>${fields.map(k=>`<th scope="col">${k}</th>`).join("")}</tr></thead><tbody>${rows.map(([y,s])=>`<tr><th scope="row">${escapeHtml(y)}</th>${fields.map(k=>`<td>${statValue(s,k)==null?"—":escapeHtml(statValue(s,k))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}

function profile(p,lang){const c=config[lang], years=Object.keys(p.seasons).sort(), desc=`${p.name} – ${c[1]}, ${years[0]}–${years.at(-1)}.`;return page(lang,p.id,p.name,desc,`${hero(p,lang,statValue)}<p>${c[1]}</p><p>${c[2]}: ${escapeHtml(p.city||"—")}</p>${details(p,lang)}${biography(p,lang)}${table(p,lang,"batting",["G","AB","H","HR","RBI","BB","SO","AVG"])}${table(p,lang,"pitching",["G","W","L","IP","ER","SO","BB","ERA","K/9","BB/9","K/BB"])}`)}

function generate(players,sitemap,templates,baseFiles){validatePlayers(players);if(!Number.isInteger(baseFiles)||baseFiles<1||baseFiles+languages.length*(players.length+1)+1>20000)throw Error("Cloudflare file limit");if(!sitemap.endsWith("</urlset>"))throw Error("Invalid sitemap");const out=new Map([["review-profiles.css",reviewCSS]]),urls=[];for(const lang of languages){const c=config[lang], directory=route(lang);const sorted=[...players].sort((a,b)=>a.name.localeCompare(b.name,lang)||a.id.localeCompare(b.id));out.set(directory.slice(1)+"index.html",page(lang,"",c[0],c[1],`<h1>${c[0]}</h1><ul>${sorted.map(p=>`<li><a href="${route(lang,p.id)}">${escapeHtml(p.name)}</a></li>`).join("")}</ul>`));urls.push(origin+directory);for(const p of players){out.set(route(lang,p.id).slice(1)+"index.html",profile(p,lang));urls.push(origin+route(lang,p.id))}const key=`${lang}/players/index.html`,html=templates[key];if(typeof html!=="string"||html.split("</main>").length!==2)throw Error("Invalid directory template");out.set(key,html.replace("</main>",`<p><a href="${directory}">${c[0]}</a></p></main>`))}if(new Set(urls).size!==urls.length||urls.some(u=>sitemap.includes(`<loc>${u}</loc>`)))throw Error("Duplicate sitemap URL");out.set("sitemap.xml",sitemap.replace("</urlset>",urls.map(u=>`<url><loc>${u}</loc></url>`).join("")+"</urlset>"));return out}
function parseReviewArgs(args){if(!args.length)return null;if(args.length!==4||args[0]!=="--wikidata-review"||args.slice(1).some(x=>typeof x!=="string"||!x.trim()))throw Error("Usage: --wikidata-review players.json report.json approvals.json");return {players:args[1],report:args[2],approvals:args[3]}}
export {generate,profile,validatePlayers,parseReviewArgs};
function countFiles(dir){return fs.readdirSync(dir,{withFileTypes:true}).reduce((n,e)=>n+(e.isDirectory()?countFiles(path.join(dir,e.name)):1),0)}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../public');
 const review=parseReviewArgs(process.argv.slice(2));
 const playerData=JSON.parse(fs.readFileSync(review?review.players:path.join(root,'data/players.json'),'utf8'));
 const players=review?applyReviewed(playerData.players,JSON.parse(fs.readFileSync(review.report,'utf8')),JSON.parse(fs.readFileSync(review.approvals,'utf8'))):playerData.players;
 const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
 const templates=Object.fromEntries(languages.map(l=>[l+'/players/index.html',fs.readFileSync(path.join(root,l,'players/index.html'),'utf8')]));
 const overlay=generate(players,sitemap,templates,countFiles(root));
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'beisbolradar-review-'));
 fs.cpSync(root,tmp,{recursive:true});
 if(review)fs.writeFileSync(path.join(tmp,'data/players.json'),JSON.stringify({...playerData,players})+'\n','utf8');
 for(const [name,html] of overlay){const dest=path.join(tmp,name);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,html,'utf8')}
 console.log('REVIEW ONLY: '+tmp+'; '+countFiles(tmp)+' files. Do not deploy before original-source verification.');
}
