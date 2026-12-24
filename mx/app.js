{const $=(s,p=document)=>[...p.querySelectorAll(s)],q=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* videos: solo corren los que se ven */
const vio=new IntersectionObserver(e=>e.forEach(x=>{const v=x.target;if(x.isIntersecting&&!q)v.play().catch(()=>{});else v.pause()}),{rootMargin:'80px'});$('video').forEach(v=>{v.muted=true;vio.observe(v)});
/* entradas */
$('.mk,.fila').forEach(m=>$('p,li,img',m).forEach((x,i)=>x.style.setProperty('--i',i)));
const ent=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ve');ent.unobserve(x.target)}}),{threshold:.01,rootMargin:'0px 0px -70px 0px'});$('.mk').forEach(x=>ent.observe(x));
const ent2=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){$('.rv,.fila',x.target).forEach(y=>{if(y.classList.contains('fila'))setTimeout(()=>y.classList.add('ve'),250);else y.classList.add('ve')});ent2.unobserve(x.target)}}),{rootMargin:'0px 0px -14% 0px'});$('section').forEach(s=>ent2.observe(s));const bo=$('.bo')[0];$('.rv',bo).forEach(h=>{h.classList.add('esp')});ent2.observe(bo);
/* demo */
const D=$('.demo')[0],E=$('.esc')[0],T=$('.st button'),hk=$('.hk')[0],ok=$('.ok')[0],dur=[5200,6500,8000,5200];let p=0,tm=[],viendo=false,fijo=false;const lim=()=>{tm.forEach(clearTimeout);tm=[]},luego=(f,m)=>tm.push(setTimeout(f,m));
function paso(n){lim();p=n;E.dataset.p=n;ok.classList.remove('on');T.forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.style.setProperty('--d',dur[i]+'ms')});const v=$('.tel .p')[n].querySelector('video');if(v&&!q){v.currentTime=0;v.play().catch(()=>{})}
 const t=hk.dataset.t;if(n===0&&!q){let k=0;hk.textContent='';hk.setAttribute('aria-label',t);const e=()=>{hk.textContent=t.slice(0,++k);if(k<t.length)luego(e,42)};luego(e,350)}else hk.textContent=t;
 if(n===0)luego(()=>ok.classList.add('on'),3000);if(n===2)luego(()=>ok.classList.add('on'),4600);
 if(viendo&&!fijo&&!q)luego(()=>paso((n+1)%4),dur[n])}
T.forEach((b,i)=>b.onclick=()=>{fijo=true;D.classList.add('fijo');paso(i)});
new IntersectionObserver(e=>{const y=e[0].isIntersecting;if(y===viendo)return;viendo=y;y?paso(p):lim()},{threshold:.35}).observe(E);
/* el equipo festeja por turnos */
const L=$('.eq li');let u=-1,ev=false;new IntersectionObserver(e=>ev=e[0].isIntersecting).observe($('.eq')[0]);if(!q)setInterval(()=>{if(!ev)return;L[u]?.classList.remove('on');u=(u+3)%8;L[u].classList.add('on')},1500);
/* audios */
let au;const para=()=>{if(au){au.pause();au.b.classList.remove('so');au=null}};$('[data-a]').forEach(b=>b.onclick=()=>{const m=au?.b===b;para();if(m)return;au=new Audio(b.dataset.a);au.b=b;b.classList.add('so');au.onended=para;au.play()});
/* cierre del grupo */
const c=$('[data-c]')[0],fin=new Date('2026-12-31T23:59:59-05:00'),d=Math.ceil((fin-Date.now())/864e5);if(d>1)c.textContent=`El grupo de enero cierra en ${d} días`;else if(d===1)c.textContent='El grupo de enero cierra hoy';else c.remove();
/* barra de compra en celular */
const vis=new Set,pie=$('.pie')[0],io=new IntersectionObserver(e=>{e.forEach(x=>x.isIntersecting?vis.add(x.target):vis.delete(x.target));pie.classList.toggle('no',vis.size>0)});$('.tk').forEach(x=>io.observe(x));vis.add('antes');new IntersectionObserver(e=>{const y=e[0].boundingClientRect.top<innerHeight*.5;y?vis.delete('antes'):vis.add('antes');pie.classList.toggle('no',vis.size>0)},{rootMargin:'0px 0px -50% 0px',threshold:[0,.01]}).observe($('#casos')[0]);new IntersectionObserver(e=>{e[0].isIntersecting?vis.add(1):vis.delete(1);pie.classList.toggle('no',vis.size>0)},{threshold:.55}).observe($('.marco')[0])}
