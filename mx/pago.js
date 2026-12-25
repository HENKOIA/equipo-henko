/* Pago dentro de la página (Whop) + medición. El píxel y Clarity solo corren en el dominio real. */
(() => {
const PLAN='plan_BTWX3sJa5SL5o', ENLACE='https://whop.com/checkout/'+PLAN+'/', VAR='liviana';
const real=/(^|\.)henkomkt\.com$/.test(location.hostname), q=new URLSearchParams(location.search), $=i=>document.getElementById(i);
if(real){
 !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
 fbq('init','4675389386060848');fbq('track','PageView');fbq('track','ViewContent',{content_name:'Equipo de agentes',value:497,currency:'MXN'});
 (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,'clarity','script','zxpsx99y2j');
}
const log=[];window.HENKO_LOG=log;
const px=(t,n,d,o)=>{log.push(n);if(window.fbq)fbq(t,n,Object.assign({variante:VAR},d),o)};
const cl=(...a)=>{if(window.clarity)try{clarity(...a)}catch(_){}};
cl('set','variante',VAR);cl('set','pais','mx');
if(q.get('utm_content'))cl('set','creativo',q.get('utm_content').slice(0,120));
if(q.get('utm_source'))cl('set','origen',q.get('utm_source').slice(0,60));

/* secciones vistas y avance */
const nom={como:'Demo',oficina:'Oficina',equipo:'Equipo',casos:'Casos',comprar:'Precio',faq:'Preguntas'};
const so=new IntersectionObserver(e=>e.forEach(x=>{if(!x.isIntersecting)return;so.unobserve(x.target);const n='Vio_'+nom[x.target.id];cl('event',n);if(x.target.id==='comprar')px('trackCustom','Vio_Precio')}),{threshold:.15});
Object.keys(nom).forEach(i=>$(i)&&so.observe($(i)));

/* Whop se carga al acercarse al precio */
const carga=()=>{if(window.WhopElements||$('whopjs'))return;const s=document.createElement('script');s.id='whopjs';s.src='https://cdn.whop.com/elements/amber/elements.js';s.async=true;s.setAttribute('data-whop-elements','');s.onerror=()=>{s.remove();setTimeout(carga,1500)};document.head.append(s)};
const co=new IntersectionObserver(e=>{if(e[0].isIntersecting){carga();co.disconnect()}},{rootMargin:'1400px'});co.observe($('comprar'));

/* correo antes del pago: va a la hoja «Henko · Interesados LT27» y llega ya escrito a Whop */
const HOJA='https://script.google.com/macros/s/AKfycbwW46az2oCqvrg3Auxn-cub671AvpZbIpgqF25EdizF9qrWCEmr_qy8DX3i5jH6kKBD/exec';
const pf=$('pmf'),pc=$('pmcorreo'),pz=$('pmerr'),pp=$('pmpaso');let correo='';
const vale=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),mal=m=>{pc.setAttribute('aria-invalid',m);pz.hidden=!m};
try{pc.value=localStorage.getItem('henko_correo')||''}catch(_){}
pc.addEventListener('input',()=>{if(!pz.hidden&&vale(pc.value.trim()))mal(false)});
const guarda=()=>{let ya='';try{ya=sessionStorage.getItem('henko_lead')||'';localStorage.setItem('henko_correo',correo)}catch(_){}
 if(ya===correo)return;
 const d=JSON.stringify({correo,whatsapp:'',variante:VAR,utm_source:q.get('utm_source')||'',utm_campaign:q.get('utm_campaign')||'',utm_content:q.get('utm_content')||'',upsell:'no'});
 if(real){let ok=false;try{ok=navigator.sendBeacon(HOJA,new Blob([d],{type:'text/plain;charset=UTF-8'}))}catch(_){}
  if(!ok)try{fetch(HOJA,{method:'POST',mode:'no-cors',keepalive:true,body:d}).catch(()=>{})}catch(_){}
  if(window.fbq)fbq('init','4675389386060848',{em:correo})}else log.push('hoja '+d);
 px('track','Lead',{content_name:'Equipo de agentes'});cl('event','Correo_dejado');cl('set','correo','si');
 try{sessionStorage.setItem('henko_lead',correo)}catch(_){}};
const pm=$('pm'),caja=$('pmwhop'),est=$('pmest');let montado=false,intento=0,previo=null,inicio=false;
const listo=()=>{est.hidden=true;cl('event','Pago_adentro_listo');px('trackCustom','Pago_Visible')};
const falla=()=>{est.hidden=false;est.innerHTML='El pago no cargó aquí. <a href="'+ENLACE+'">Ábrelo en la página segura de Whop</a>';cl('event','Pago_no_cargo')};
const espera=()=>{est.hidden=false;est.innerHTML='Tu conexión está lenta, el pago sigue cargando… <a href="'+ENLACE+'">Ábrelo en la página segura de Whop</a>';cl('event','Pago_lento')};
const empieza=()=>{if(inicio)return;inicio=true;px('track','InitiateCheckout',{content_name:'Equipo de agentes',value:497,currency:'MXN'});cl('event','Pago_iniciado');cl('upgrade','pago')};
const monta=()=>{if(montado||intento)return;intento=1;const t0=Date.now();let ok=false,lenta=false;carga();
 const av=setInterval(()=>{const s=Date.now()-t0;if(ok)return clearInterval(av);if(s>10000&&!lenta){lenta=true;espera()}if(s>60000){clearInterval(av);falla()}},500);
 const iv=setInterval(()=>{if(!window.WhopElements)return;clearInterval(iv);try{
    const c=WhopElements({locale:'es',appearance:{theme:'light'}}).checkout.create({plan:PLAN,returnUrl:location.origin+location.pathname+'?compra=ok'});
    c.create('checkout',{buyerEmail:correo,onReady:()=>{ok=true;montado=true;listo()},onComplete:r=>{const id=r&&(r.paymentId||r.payment_id||r.id)||'emb'+Date.now();cierra();compra(String(id))}}).mount('#pmwhop');
   }catch(_){ok=true;falla()}},100)};
const avisa=v=>dispatchEvent(new CustomEvent('henko-pago',{detail:v}));
/* el formulario vive en un iframe: tocarlo le quita el foco a la página */
addEventListener('blur',()=>setTimeout(()=>{const a=document.activeElement;if(!pm.hidden&&a&&a.tagName==='IFRAME'&&caja.contains(a))empieza()},0));
const abre=e=>{e&&e.preventDefault();previo=document.activeElement;pm.hidden=false;document.documentElement.style.overflow='hidden';$('pmx').focus({preventScroll:true});cl('event','Abrio_pago');px('trackCustom','Abrio_Pago');avisa(true);carga();if(!correo&&matchMedia('(hover:hover)').matches)pc.focus({preventScroll:true})};
pf.addEventListener('submit',e=>{e.preventDefault();const v=pc.value.trim().toLowerCase();if(!vale(v)){mal(true);pc.focus();return}mal(false);correo=v;guarda();pf.hidden=true;pp.hidden=false;est.tabIndex=-1;est.focus({preventScroll:true});monta()});
const cierra=()=>{if(pm.hidden)return;pm.hidden=true;document.documentElement.style.overflow='';avisa(false);cl('event','Cerro_pago');previo&&previo.focus({preventScroll:true})};
document.querySelectorAll('[data-pagar]').forEach(b=>{b.href=ENLACE;b.addEventListener('click',abre)});
$('pmx').onclick=cierra;pm.addEventListener('click',e=>{if(e.target===pm)cierra()});
addEventListener('keydown',e=>{if(pm.hidden)return;if(e.key==='Escape')cierra();if(e.key==='Tab'){const f=[...pm.querySelectorAll('button,summary,a[href],iframe,input')].filter(x=>x.offsetParent);const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
$('pmwa').addEventListener('click',()=>{px('track','Contact');cl('event','WhatsApp_duda')});

/* compra confirmada (también al volver de Whop con ?compra=ok) */
const compra=dado=>{const s=q.get('status');if(!dado&&(s==='failed'||s==='canceled'))return;
 const id=dado||q.get('payment_id')||q.get('receipt_id')||q.get('payment')||'';if(!(id||q.get('compra')==='ok'))return;
 $('gracias').hidden=false;const k='henko_compra_'+(id||'ok');try{if(localStorage.getItem(k))return;localStorage.setItem(k,'1')}catch(_){}
 px('track','Purchase',{content_name:'Equipo de agentes',value:497,currency:'MXN'},id?{eventID:id}:undefined);cl('event','Compra');cl('upgrade','compra')};
$('grx').onclick=()=>{$('gracias').hidden=true};compra();
})();
