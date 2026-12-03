const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.getElementById('bg').onclick=()=>document.getElementById('nav').classList.toggle('open');
function draw(el){if(RM||!el)return;el.querySelectorAll('path,circle,rect').forEach((p,i)=>{const L=p.getTotalLength?p.getTotalLength():0;if(!L)return;p.style.transition='none';p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.getBoundingClientRect();p.style.transition='stroke-dashoffset 1.1s ease '+(i*70)+'ms';p.style.strokeDashoffset=0;setTimeout(()=>{p.style.strokeDasharray='none'},1300+i*70)})}
draw(document.getElementById('artArt'));
