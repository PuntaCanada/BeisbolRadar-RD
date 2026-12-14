// Offline-only profile presentation. No external media requests.
const locale={
  "es": [
    "Resumen de carrera",
    "Partidos",
    "Jonrones",
    "Hits",
    "Victorias",
    "Ponches",
    "Temporadas",
    "Fuentes y material audiovisual",
    "Perfil oficial MLB",
    "Biografía breve",
    "Promedio de bateo",
    "Efectividad",
    "Sin fotografía local verificada"
  ],
  "en": [
    "Career at a glance",
    "Games",
    "Home runs",
    "Hits",
    "Wins",
    "Strikeouts",
    "Seasons",
    "Sources and media",
    "Official MLB profile",
    "Short biography",
    "Batting average",
    "Earned run average",
    "No verified local photograph"
  ],
  "de": [
    "Karriere im Überblick",
    "Spiele",
    "Home Runs",
    "Hits",
    "Siege",
    "Strikeouts",
    "Saisons",
    "Quellen und Medien",
    "Offizielles MLB-Profil",
    "Kurzbiografie",
    "Schlagdurchschnitt",
    "Earned Run Average",
    "Kein verifiziertes lokales Foto"
  ],
  "fr": [
    "La carrière en bref",
    "Matchs",
    "Coups de circuit",
    "Coups sûrs",
    "Victoires",
    "Retraits sur prises",
    "Saisons",
    "Sources et médias",
    "Profil officiel MLB",
    "Courte biographie",
    "Moyenne au bâton",
    "Moyenne de points mérités",
    "Aucune photo locale vérifiée"
  ],
  "it": [
    "Carriera in sintesi",
    "Partite",
    "Fuoricampo",
    "Valide",
    "Vittorie",
    "Strikeout",
    "Stagioni",
    "Fonti e media",
    "Profilo ufficiale MLB",
    "Breve biografia",
    "Media battuta",
    "Media punti guadagnati",
    "Nessuna foto locale verificata"
  ]
};
const bio={
  "martipe02": {
    "url": "https://www.mlb.com/player/pedro-martinez-118377",
    "birth": "1971-10-25",
    "hall": 2015,
    "summary": {
      "es": "Lanzador ganador de tres premios Cy Young, ingresó al Salón de la Fama en 2015.",
      "en": "A pitcher who won three Cy Young Awards, he entered the Hall of Fame in 2015.",
      "de": "Der Pitcher gewann drei Cy Young Awards und wurde 2015 in die Hall of Fame aufgenommen.",
      "fr": "Ce lanceur a remporté trois trophées Cy Young et est entré au Temple de la renommée en 2015.",
      "it": "Lanciatore vincitore di tre premi Cy Young, è entrato nella Hall of Fame nel 2015."
    }
  },
  "ortizda01": {
    "url": "https://www.mlb.com/player/david-ortiz-120074",
    "birth": "1975-11-18",
    "hall": 2022,
    "summary": {
      "es": "Bateador destacado de Boston, ingresó al Salón de la Fama en 2022.",
      "en": "A prominent Boston hitter, he entered the Hall of Fame in 2022.",
      "de": "Der erfolgreiche Schlagmann aus Boston wurde 2022 in die Hall of Fame aufgenommen.",
      "fr": "Figure majeure des frappeurs de Boston, il est entré au Temple de la renommée en 2022.",
      "it": "Protagonista della battuta a Boston, è entrato nella Hall of Fame nel 2022."
    }
  },
  "maricju01": {
    "url": "https://www.mlb.com/player/juan-marichal-118283",
    "birth": "1937-10-20",
    "hall": 1983,
    "summary": {
      "es": "En 1983 fue el primer dominicano de nacimiento elegido al Salón de la Fama.",
      "en": "In 1983 he became the first Dominican-born player elected to the Hall of Fame.",
      "de": "1983 wurde er als erster in der Dominikanischen Republik geborener Spieler in die Hall of Fame gewählt.",
      "fr": "En 1983, il est devenu le premier joueur né en République dominicaine élu au Temple de la renommée.",
      "it": "Nel 1983 è stato il primo giocatore nato nella Repubblica Dominicana eletto nella Hall of Fame."
    }
  }
};
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function hero(p,lang,statValue){const c=locale[lang], years=Object.keys(p.seasons).sort(), pitching=p.career.pitching?.IPouts>0, b=p.career.batting,q=p.career.pitching, items=pitching?[[c[1],q.G],[c[4],q.W],[c[5],q.SO],[c[11],statValue(q,"ERA")]]:[[c[1],b?.G],[c[2],b?.HR],[c[3],b?.H],[c[10],statValue(b,"AVG")]];const initials=p.name.trim().split(/\s+/).slice(0,2).map(s=>Array.from(s)[0]||"").join("");return `<section class="review-hero"><div class="review-avatar" aria-hidden="true">${esc(initials)}</div><div class="review-heading"><p class="review-eyebrow">MLB · ${esc(years[0])}–${esc(years.at(-1))}</p><h1>${esc(p.name)}</h1><p>${esc(p.city||"—")} · ${years.length} ${esc(c[6])}</p><small>${esc(c[12])}</small></div><div class="review-metrics" aria-label="${esc(c[0])}">${items.map(([label,value])=>`<div><span>${esc(label)}</span><strong>${esc(value??"—")}</strong></div>`).join("")}</div></section>`}
function biography(p,lang){const m=bio[p.id],c=locale[lang];if(!m)return "";return `<section class="review-bio"><h2>${esc(c[9])}</h2><p>${esc(m.summary[lang])}</p><a href="${esc(m.url)}" rel="noopener noreferrer">${esc(c[8])}</a></section>`}
const reviewCSS=".review-hero{display:grid;grid-template-columns:112px minmax(0,1fr);gap:1rem;padding:1.4rem;background:#112a4a;color:#fff;border-radius:16px;margin:1rem 0}.review-avatar{display:grid;place-items:center;align-self:start;aspect-ratio:1;border:1px solid #ffffff60;background:#ffffff16;border-radius:14px;font-size:2rem;font-weight:800}.review-heading{min-width:0}.review-heading h1{margin:.25rem 0;overflow-wrap:anywhere;font-size:clamp(1.7rem,5vw,2.8rem);color:#fff}.review-heading p,.review-heading small,.review-eyebrow{color:#dbeafe}.review-eyebrow{font-size:.82rem;letter-spacing:.08em}.review-metrics{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.6rem}.review-metrics>div{padding:.75rem;border-radius:10px;border:1px solid #ffffff40;background:#ffffff10;min-width:0;overflow-wrap:anywhere}.review-metrics span,.review-metrics strong{display:block}.review-metrics span{font-size:.84rem;color:#dbeafe}.review-metrics strong{font-size:1.4rem;color:white;font-variant-numeric:tabular-nums}.review-bio,.review-facts{margin:1rem 0;padding:1rem;border:1px solid var(--line,#aab9c9);border-radius:12px}.review-facts dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}.review-facts dt{font-weight:600;overflow-wrap:anywhere}.review-facts dd{margin:0;overflow-wrap:anywhere}.review-facts li{margin:.5rem 0;overflow-wrap:anywhere}.review-facts a,.review-bio a{overflow-wrap:anywhere}.stats-scroll{overflow-x:auto;max-width:100%}.stats-scroll tbody tr:first-child{font-weight:800}@media(max-width:600px){.review-hero{grid-template-columns:68px minmax(0,1fr);padding:.9rem;gap:.7rem}.review-avatar{font-size:1.4rem}.review-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.review-facts dl{grid-template-columns:1fr}.review-facts dd{margin-bottom:.55rem}}";
export {hero,biography,reviewCSS};
