const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.getElementById('bg').onclick=()=>document.getElementById('nav').classList.toggle('open');
function draw(el){if(RM||!el)return;el.querySelectorAll('path,circle,rect').forEach((p,i)=>{const L=p.getTotalLength?p.getTotalLength():0;if(!L)return;p.style.transition='none';p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.getBoundingClientRect();p.style.transition='stroke-dashoffset 1.1s ease '+(i*70)+'ms';p.style.strokeDashoffset=0;setTimeout(()=>{p.style.strokeDasharray='none'},1300+i*70)})}
draw(document.getElementById('artArt'));
(function pins(){
function get(){try{return JSON.parse(localStorage.getItem('m1nto:pinned')||'{}')}catch(_){return{}}}
function set(p){try{localStorage.setItem('m1nto:pinned',JSON.stringify(p))}catch(_){}}
document.querySelectorAll('[data-pin]').forEach(btn=>{
const key=btn.dataset.pin,li=btn.closest('li');
function paint(){const on=!!get()[key];btn.textContent=on?'★ Закреплено':'☆ Закрепить';btn.setAttribute('aria-pressed',on)}
paint();
btn.onclick=()=>{const p=get();if(p[key])delete p[key];else p[key]={text:li.dataset.text,href:li.dataset.href,article:li.dataset.article};set(p);paint()}
})})();
