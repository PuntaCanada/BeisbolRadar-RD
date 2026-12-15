// Offline review only. No external requests or media embedding.
const captions={
  "es": [
    "Ficha personal",
    "Fecha de nacimiento",
    "Primera temporada MLB registrada",
    "Última temporada MLB registrada",
    "Temporadas registradas",
    "Biografía (fuente externa)",
    "Video (MLB)",
    "Fotografía (fuente y licencia)",
    "Sin dato disponible",
    "La última temporada registrada no implica retiro.",
    "Material adicional aún no disponible"
  ],
  "en": [
    "Player facts",
    "Birth date",
    "First recorded MLB season",
    "Last recorded MLB season",
    "Recorded seasons",
    "Biography (external source)",
    "Video (MLB)",
    "Photograph (source and license)",
    "Not available",
    "The last recorded season does not imply retirement.",
    "Additional material not yet available"
  ],
  "de": [
    "Spielersteckbrief",
    "Geburtsdatum",
    "Erste erfasste MLB-Saison",
    "Letzte erfasste MLB-Saison",
    "Erfasste Saisons",
    "Biografie (externe Quelle)",
    "Video (MLB)",
    "Foto (Quelle und Lizenz)",
    "Nicht verfügbar",
    "Die letzte erfasste Saison bedeutet nicht automatisch Karriereende.",
    "Zusatzmaterial noch nicht verfügbar"
  ],
  "fr": [
    "Fiche du joueur",
    "Date de naissance",
    "Première saison MLB enregistrée",
    "Dernière saison MLB enregistrée",
    "Saisons enregistrées",
    "Biographie (source externe)",
    "Vidéo (MLB)",
    "Photo (source et licence)",
    "Non disponible",
    "La dernière saison enregistrée ne signifie pas la retraite.",
    "Documents supplémentaires non disponibles"
  ],
  "it": [
    "Scheda del giocatore",
    "Data di nascita",
    "Prima stagione MLB registrata",
    "Ultima stagione MLB registrata",
    "Stagioni registrate",
    "Biografia (fonte esterna)",
    "Video (MLB)",
    "Foto (fonte e licenza)",
    "Non disponibile",
    "L’ultima stagione registrata non implica il ritiro.",
    "Materiale aggiuntivo non disponibile"
  ]
};
const curated={
  "martipe02": {
    "name": "Pedro Martinez",
    "birthDate": "1971-10-25",
    "bio": "https://baseballhall.org/hall-of-famers/martinez-pedro",
    "video": "https://www.mlb.com/video/hhm-pedro-martinez-s-hof-career",
    "photo": "https://commons.wikimedia.org/wiki/File:Pedro_Martinez_HOF.jpg",
    "author": "Arturo Pardavila III",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "ortizda01": {
    "name": "David Ortiz",
    "birthDate": "1975-11-18",
    "bio": "https://baseballhall.org/hall-of-famers/ortiz-david",
    "video": "https://www.mlb.com/video/david-ortiz-red-sox-hall-of-fame",
    "photo": "https://commons.wikimedia.org/wiki/File:David_Ortiz_by_Keith_Allison.jpg",
    "author": "Keith Allison",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "maricju01": {
    "name": "Juan Marichal",
    "birthDate": "1937-10-20",
    "bio": "https://baseballhall.org/hall-of-famers/marichal-juan",
    "video": "https://www.mlb.com/video/hof-bio-juan-marichal-c3979059",
    "photo": "https://commons.wikimedia.org/wiki/File:Juan_Marichal_2015_(cropped).jpg",
    "author": "Arturo Pardavila III",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  }
};
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function safeLink(v,host,prefix){return typeof v==="string"&&v.startsWith("https://"+host+prefix)&&!/[\\\s<>"'?#]/.test(v)&&!v.includes("..")?v:null}
function statValue(s,k){if(!s)return null;const ratio=(a,b,factor,places)=>Number.isFinite(s[a])&&Number.isFinite(s[b])&&s[b]>0?(s[a]*factor/s[b]).toFixed(places):null;if(k==="AVG")return ratio("H","AB",1,3);if(k==="ERA")return ratio("ER","IPouts",27,2);if(k==="K/9")return ratio("SO","IPouts",27,2);if(k==="BB/9")return ratio("BB","IPouts",27,2);if(k==="K/BB")return ratio("SO","BB",1,2);if(k==="IP")return Number.isSafeInteger(s.IPouts)&&s.IPouts>=0?Math.floor(s.IPouts/3)+"."+s.IPouts%3:null;return s[k]??null}
function details(p,lang){const c=captions[lang], years=Object.keys(p.seasons).map(Number).sort((a,b)=>a-b);const m=curated[p.id]?.name===p.name?curated[p.id]:null;const date=p.birthDate||m?.birthDate||m?.birthYear||c[8];const f=[[c[1],date],[c[2],years[0]],[c[3],years.at(-1)],[c[4],years.length]].map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v??c[8])}</dd>`).join("");const link=(v,h,pre,label)=>{const u=safeLink(v,h,pre);return u?`<li><a href="${esc(u)}" rel="noopener noreferrer">${esc(label)}</a></li>`:""};let links="";if(m){links=link(m.bio,"baseballhall.org","/hall-of-famers/",c[5])+link(m.video,"www.mlb.com","/video/",c[6])+link(m.photo,"commons.wikimedia.org","/wiki/File:",`${c[7]} — ${m.author} · ${m.license}`)+link(m.licenseUrl,"creativecommons.org","/licenses/",m.license);}if(p.reviewedWikidata&&/^Q[1-9]\d*$/.test(p.reviewedWikidata.qid)){links+=link("https://www.wikidata.org/wiki/"+p.reviewedWikidata.qid,"www.wikidata.org","/wiki/Q","Wikidata · CC0");}return `<section class="review-facts"><h2>${esc(c[0])}</h2><dl>${f}</dl><p>${esc(c[9])}</p>${links?`<ul>${links}</ul>`:`<p>${esc(c[10])}</p>`}</section>`}
export {details,statValue,safeLink};
