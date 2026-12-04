const fs=require('fs');const BASE='https://m1nto1.github.io/m1nto-model/';
fs.writeFileSync('/tmp/d.js',fs.readFileSync('data.js','utf8')+'\nmodule.exports={A,Q,IL};');
const {A,IL}=require('/tmp/d.js');
const rom=n=>{const r=[[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let o='';for(const[v,s]of r)while(n>=v){o+=s;n-=v}return o};
const TN={psychology:'Психология',philosophy:'Философия',practice:'Практика'},OFF={practice:3};
const tabList=a=>A.filter(x=>x.tab==a.tab),secNum=a=>rom(tabList(a).indexOf(a)+1+(OFF[a.tab]||0));
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const PM={'Putting feelings into words':'17576282','Individual differences in two emotion regulation processes':'12916575','Emotion regulation: Affective, cognitive, and social consequences':'12212647','Rethinking rumination':'26158958','Constructive and unconstructive repetitive thought':'18298268','Same data set, different conclusions':'31961773'};
const DOI={'Implementation intentions and goal achievement':'10.1016/S0065-2601(06)38002-1','Revisiting the marshmallow test':'10.1177/0956797618761661','On the failure to eliminate hypotheses':'10.1080/17470216008416717','Affective forecasting: Knowing what to want':'10.1111/j.0963-7214.2005.00355.x'};
const A$=(h,t)=>`<a class="sl" href="${h}" target="_blank" rel="noopener">${t} ↗</a>`;
function hrefOf(z){for(const k in PM)if(z.includes(k))return `https://pubmed.ncbi.nlm.nih.gov/${PM[k]}/`;
for(const k in DOI)if(z.includes(k))return `https://doi.org/${DOI[k]}`;
return `https://scholar.google.com/scholar?q=${encodeURIComponent(z.slice(0,170))}`}
function labelOf(z){for(const k in PM)if(z.includes(k))return 'PubMed';for(const k in DOI)if(z.includes(k))return 'DOI';return 'Найти'}
const head=`<header><div class="wrap bar"><a class="logo" href="index.html">m<i>1</i>nto</a><button class="burger" id="bg">Меню</button><nav id="nav"><a href="index.html">Главная</a><a href="index.html#psychology">Психология</a><a href="index.html#philosophy">Философия</a><a href="index.html#practice">Практика</a><a href="index.html#library">Библиотека</a><a href="index.html#notes">Мои заметки</a><a href="index.html#suggest">Предложить идею</a></nav></div></header>`;
const foot=`<footer><div class="wrap"><span>m1nto © 2026 · не заменяет консультацию специалиста</span><span>Связь: <a class="tg" href="https://t.me/qurryk" target="_blank" rel="noopener">@qurryk</a></span></div></footer>`;
for(const a of A){const L=tabList(a),i=L.indexOf(a),pv=L[i-1],nx=L[i+1];
const pn=(pv||nx)?`<div class="pn">${pv?`<a href="${pv.id}.html"><small>← Предыдущая</small>${pv.t}</a>`:''}${nx?`<a class="nx" href="${nx.id}.html"><small>Следующая →</small>${nx.t}</a>`:''}</div>`:'';
const srcLis=a.src.map((z,idx)=>{const href=hrefOf(z),key=`${a.id}-${idx}`;
return `<li data-key="${key}" data-href="${esc(href)}" data-text="${esc(z)}" data-article="${esc(a.t)}"><span>${esc(z)}</span> ${A$(href,labelOf(z))} <button type="button" class="pin" data-pin="${key}">☆ Закрепить</button></li>`}).join('');
const html=`<!DOCTYPE html>
<html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(a.t)} — m1nto</title><meta name="description" content="${esc(a.i)}"><link rel="canonical" href="${BASE}${a.id}.html">
<meta property="og:title" content="${esc(a.t)} — m1nto"><meta property="og:description" content="${esc(a.i)}"><meta property="og:type" content="article"><meta property="og:locale" content="ru_RU"><meta property="og:url" content="${BASE}${a.id}.html">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Manrope:wght@400;600;700&display=swap">
<link rel="stylesheet" href="style.css"><link rel="icon" href="favicon.svg" type="image/svg+xml"></head><body>
${head}
<main class="wrap"><section class="view on"><div class="art">
<div class="am"><a class="back" href="index.html#${a.tab}">← ${TN[a.tab]}</a><span class="n">${secNum(a)}</span><div class="kick">${a.cat}</div><div class="frame" id="artArt">${IL[a.il]}</div><p class="ev"><b>Уровень доказательств:</b> ${a.ev}</p></div>
<article class="ab"><h1>${a.t}</h1><p class="lead">${a.i}</p>${a.x}<p class="note">Образовательный материал, не замена консультации специалиста. Ключевые факты сверены с первоисточником, страницей издателя или PubMed (1 декабря 2026).</p>${pn}</article>
<div class="as"><h4>Источники</h4><ul>${srcLis}</ul><p class="hint">Ссылки «Найти» открывают поиск по названию в Google Scholar. Ссылки PubMed и DOI ведут прямо на запись статьи. Кнопка «Закрепить» сохраняет источник в этом браузере — список открывается в «Библиотеке».</p></div>
</div></section></main>
${foot}
<script src="page.js"></script></body></html>`;
fs.writeFileSync(a.id+'.html',html)}
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>${BASE}</loc><lastmod>2026-12-04</lastmod></url>\n`+A.map(a=>`<url><loc>${BASE}${a.id}.html</loc><lastmod>2026-12-04</lastmod></url>`).join('\n')+'\n</urlset>\n');
console.log('pages:',A.length);
