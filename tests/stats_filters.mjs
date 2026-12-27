import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../public/stats.js',import.meta.url),'utf8');
const archive=fs.readFileSync(new URL('../public/archive.js',import.meta.url),'utf8');
const datasets=Object.fromEntries(['players','history','retrosheet-2026','retrosheet-2026-detail'].map(name=>[name,JSON.parse(fs.readFileSync(new URL('../public/data/'+name+'.json',import.meta.url),'utf8'))]));
// Minimal deterministic DOM for exercising the real script, handlers and data
// without a browser executable. Visual and real browser tests remain separate.
class Node {
 constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this.dataset={};this._value='';this._text='';this.listeners={}}
 append(...nodes){for(const node of nodes){if(node.parent)node.parent.children=node.parent.children.filter(x=>x!==node);node.parent=this;this.children.push(node)}}
 replaceChildren(...nodes){for(const child of this.children)child.parent=null;this.children=[];this._value='';this.append(...nodes)}
 set textContent(value){this._text=String(value);this.replaceChildren()}
 get textContent(){return this._text+this.children.map(n=>n.textContent).join('')}
 get options(){return this.children}
 get value(){return this.tagName==='select'?(this._value||this.children[0]?.value||''):this._value}
 set value(v){this._value=String(v)}
 set selectedIndex(i){this.value=this.options[i]?.value||''}
 setAttribute(k,v){this.attrs[k]=String(v)}
 removeAttribute(k){delete this.attrs[k]}
 addEventListener(k,v){this.listeners[k]=v}
 focus(){}
}
const walk=(n,fn)=>[...(fn(n)?[n]:[]),...n.children.flatMap(c=>walk(c,fn))];
async function setup(lang,mode,query=''){
 const main=new Node('main'),nav=['es','en','de','fr','it'].map(lang=>Object.assign(new Node('a'),{lang}));
 const location={pathname:'/'+lang+'/'+mode+'/',search:query};
 const history={replaceState(_,__,url){location.search=url.includes('?')?url.slice(url.indexOf('?')):''}};
 const context={document:{querySelector:()=>main,createElement:t=>new Node(t),querySelectorAll:()=>nav},Node,location,history,URLSearchParams,Intl,structuredClone,fetch:async url=>({ok:true,json:async()=>datasets[url.split('/').at(-1).replace('.json','')]})};
 vm.runInNewContext(archive,context);
 await vm.runInNewContext(source,context);
 const get=id=>walk(main,n=>n.id===id)[0],rows=()=>walk(main,n=>n.tagName==='tbody')[0]?.children||[],change=(id,value)=>{const n=get(id);assert.ok(n,id);n.value=value;(n.onchange||n.oninput)()};
 return {main,get,rows,change,location,nav};
}
for(const lang of ['es','en','de','fr','it']){
 const p=await setup(lang,'players','?q=Fernando+Abad&season=2010&role=pitching');
 assert.equal(p.rows().length,1);assert.equal(p.rows()[0].children[0].textContent,'Fernando Abad');assert.equal(p.rows()[0].children[1].textContent,'22');
 p.change('player-season','2025');assert.equal(p.rows().length,0);
 p.change('player-season','');p.change('player-search','');p.change('player-city','La Romana');assert.ok(p.rows().length>0);assert.ok(p.rows().every(r=>r.children.at(-4).textContent==='La Romana'));
 p.change('player-decade','2010');assert.ok(p.rows().length>0);assert.ok(p.rows().every(r=>Number(r.children.at(-3).textContent)>=2010&&Number(r.children.at(-3).textContent)<2020));
 p.change('player-order','W');let wins=p.rows().map(r=>Number(r.children[2].textContent));assert.deepEqual(wins,[...wins].sort((a,b)=>b-a));
 assert.match(p.location.search,/city=La\+Romana/);assert.ok(p.nav.every(n=>n.href.includes('decade=2010')));
 walk(p.main,n=>n.className==='filter-reset')[0].onclick();assert.equal(p.rows().length,958);
 assert.equal(p.get('player-spotlight').hidden,false);
 const chart=p.get('spotlight-ranking'),hof=p.get('spotlight-hof');
 assert.equal(chart.children.length,10);
 assert.equal(chart.children[0].children[1].textContent,'Albert Pujols');
 assert.equal(chart.children[0].children[2].textContent,'703');
 assert.equal(hof.children.length,5);
 assert.equal(hof.children[1].children[0].href,'/'+lang+'/players/?id=martipe02');
 p.change('spotlight-metric','pitching.W');
 assert.equal(chart.children.length,10);
 assert.equal(chart.children[0].children[1].textContent,'Bartolo Colon');
 assert.equal(chart.children[0].children[2].textContent,'247');
 p.change('player-search','Fernando Abad');assert.equal(p.get('player-spotlight').hidden,true);
 walk(p.main,n=>n.className==='filter-reset')[0].onclick();assert.equal(p.get('player-spotlight').hidden,false);
 p.change('player-season','2026');assert.equal(p.rows().length,139);p.change('player-season','');
 const detail=await setup(lang,'players','?id=abadfe01');assert.equal(detail.get('player-spotlight').hidden,true);
 p.change('player-order','debut-old');let years=p.rows().map(r=>Number(r.children.at(-3).textContent));assert.deepEqual(years,[...years].sort((a,b)=>a-b));assert.equal(years[0],1956);
 p.change('player-order','HR');let hr=p.rows().map(r=>r.children[4].textContent).filter(v=>v!=='—').map(Number);assert.deepEqual(hr,[...hr].sort((a,b)=>b-a));
 const g=await setup(lang,'mlb');assert.equal(g.rows().length,2429);assert.deepEqual(g.get('game-season').options.map(o=>o.value),['2026','2025']);g.change('game-competition','postseason');assert.equal(g.rows().length,40);g.change('game-season','2025');assert.equal(g.rows().length,0);g.change('game-competition','regular');g.change('game-team','NYA');g.change('game-month','06');
 assert.ok(g.rows().length>0);assert.ok(g.rows().every(r=>r.children[0].children[0].dateTime.startsWith('2025-06')&&r.children.slice(1,3).some(c=>c.textContent==='New York Yankees')));
 g.change('game-order','desc');let dates=g.rows().map(r=>r.children[0].children[0].dateTime);assert.deepEqual(dates,[...dates].sort().reverse());
 walk(g.main,n=>n.className==='filter-reset')[0].onclick();assert.equal(g.rows().length,2429);
 console.log('Filter, sort, reset, URL, counts OK:',lang);
}
