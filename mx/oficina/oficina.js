import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const $=s=>document.querySelector(s),Q=new URLSearchParams(location.search),EMB=window.top!==window.self,TACTIL=matchMedia('(pointer:coarse)').matches,QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W=innerWidth,H=innerHeight;const VERT=W<760&&H>W;

/* ---------- equipo ---------- */
const EQ=[
{id:'director',n:'Director',r:'Reparte el trabajo y te trae solo lo que tienes que decidir',piel:'#c98a62',pelo:'#2b1a14',est:'rodete',ropa:'#17212a',pared:'#2f6b57',lentes:1,ts:['Repartiendo los pedidos de la semana','Revisando el guion contra la lista de calidad','Preparando lo que vas a aprobar hoy']},
{id:'analista',n:'Analista',r:'Mide cada pieza y le dice al equipo qué repetir',piel:'#f0c19d',pelo:'#b5532a',est:'corto',ropa:'#dfe5e8',pared:'#6d7fc4',barba:1,ts:['Leyendo la retención de los reels publicados','Comparando ganchos ganadores','Armando el informe para el cliente']},
{id:'guionista',n:'Guionista',r:'Escribe guiones con la voz de cada cliente',piel:'#8a5a3c',pelo:'#17110f',est:'afro',ropa:'#51ca3b',pared:'#e39a86',ts:['Escribiendo diez ganchos para la clínica dental','Adaptando el guion a la voz del cliente','Puliendo el cierre del reel']},
{id:'motion',n:'Editor de motion',r:'Anima, subtitula y mezcla el sonido',piel:'#f3cba8',pelo:'#3a2a22',est:'gorra',ropa:'#2b3a44',pared:'#8d7bc9',ts:['Animando los textos del reel','Colocando los efectos de sonido','Exportando en vertical']},
{id:'clon',n:'Editor de clon',r:'Hace hablar al cliente en cámara sin que vuelva a grabar',piel:'#e3ac83',pelo:'#5b3520',est:'melena',ropa:'#dfe5e8',pared:'#4d9db3',ts:['Generando la voz del cliente','Sincronizando los labios del clon','Recortando los silencios']},
{id:'publicador',n:'Publicador',r:'Programa el calendario de todos tus clientes',piel:'#f2c7a6',pelo:'#d9a441',est:'cola',ropa:'#2f8f3a',pared:'#e2b455',ts:['Escribiendo el texto de la publicación','Programando la semana de tres clientes','Revisando horarios y etiquetas']},
{id:'media',n:'Media buyer',r:'Prepara las campañas y vigila la inversión',piel:'#a86f49',pelo:'#1c1412',est:'corto',ropa:'#c9ced6',pared:'#5b8fd0',lentes:1,ts:['Armando tres variantes de anuncio','Revisando qué anuncio pausar','Preparando la prueba de ganchos']},
{id:'comercial',n:'Equipo comercial',r:'Responde a los interesados y agenda llamadas',piel:'#efbd98',pelo:'#6b2d1c',est:'rulos',ropa:'#51ca3b',pared:'#7fbf6c',ts:['Respondiendo mensajes de interesados','Agendando una llamada para el jueves','Preparando la propuesta del prospecto']}];
const PZ=[
{t:'Dónde miran tus próximos clientes',m:'espiar',d:'Guion, edición y subtítulos listos. Si lo apruebas, el Publicador lo programa.'},
{t:'Siete ganchos que retienen',m:'siete',d:'Reel terminado con sonido y texto de publicación.'},
{t:'Software de 2005 contra 2026',m:'software',d:'Versión final para el calendario de esta semana.'},
{t:'El agente en la cocina',m:'cocina',d:'Relato animado, revisado por el Director.'}];

/* ---------- escena ---------- */
const cv=$('#c'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,VERT?1.6:2));R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.02;
const S=new THREE.Scene();S.background=new THREE.Color('#080d11');
S.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.5;
const cam=new THREE.PerspectiveCamera(30,W/H,.5,160);
const FW=VERT?11.4:23.4,FD=VERT?26:17.6;
const sol=new THREE.DirectionalLight('#f3f8ff',3.3);sol.position.set(11,19,12);sol.castShadow=true;sol.shadow.mapSize.setScalar(VERT?1536:3072);sol.shadow.radius=5;sol.shadow.bias=-.0004;sol.shadow.normalBias=.03;
{const k=VERT?16:15;Object.assign(sol.shadow.camera,{left:-k,right:k,top:k,bottom:-k,near:2,far:60})}S.add(sol,new THREE.HemisphereLight('#d5f5e4','#1c3a2c',1.25));

/* materiales */
const cache={};const mat=(c,o={})=>{const k=c+JSON.stringify(o);return cache[k]??=new THREE.MeshPhysicalMaterial({color:c,roughness:o.r??.48,metalness:o.m??0,clearcoat:o.cc??.25,clearcoatRoughness:.45,transparent:!!o.a,opacity:o.a??1,emissive:o.e?c:'#000',emissiveIntensity:o.e??0})};
const tex=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep)}return t};
let sem=7;const rnd=()=>(sem=(sem*16807)%2147483647)/2147483647;
const madera=(base,osc,rep)=>tex(1024,1024,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);const f=8,al=h/f;for(let i=0;i<f;i++){let px=-rnd()*400;while(px<w){const an=330+rnd()*260;x.fillStyle=`hsla(${28+rnd()*8},${42+rnd()*14}%,${58+rnd()*13}%,.55)`;x.fillRect(px,i*al,an,al);x.strokeStyle=osc;x.lineWidth=2.5;x.strokeRect(px,i*al,an,al);x.globalAlpha=.16;x.lineWidth=1.2;for(let k=0;k<7;k++){const y=i*al+rnd()*al;x.beginPath();x.moveTo(px,y);x.bezierCurveTo(px+an*.3,y+rnd()*8-4,px+an*.6,y+rnd()*8-4,px+an,y);x.stroke()}x.globalAlpha=1;px+=an}}},rep);
const mPiso=new THREE.MeshPhysicalMaterial({map:tex(1024,1024,(x,w)=>{x.fillStyle='#26323a';x.fillRect(0,0,w,w);const n=4,l=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=rnd();x.fillStyle=`hsl(${200+k*8},${19+k*4}%,${18.5+k*3.4}%)`;x.fillRect(i*l+3,j*l+3,l-6,l-6);x.strokeStyle='#3d4d57';x.lineWidth=2;x.strokeRect(i*l+5,j*l+5,l-10,l-10);x.fillStyle='#51606a';[[18,18],[l-18,18],[18,l-18],[l-18,l-18]].forEach(c=>{x.beginPath();x.arc(i*l+c[0],j*l+c[1],3.4,0,7);x.fill()})}},[FW/7,FD/7]),roughness:.36,clearcoat:.5,clearcoatRoughness:.3});
const mMesa=new THREE.MeshPhysicalMaterial({color:'#dfe5e8',roughness:.3,clearcoat:.6,metalness:.05});
const est=new THREE.Group(),viv=new THREE.Group();S.add(est,viv);
const M=(g,m,p=est,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const B=(w,h,d,r=.06)=>new RoundedBoxGeometry(w,h,d,r>=.1?3:1,Math.min(r,w/2.01,h/2.01,d/2.01)),C=(a,b,h,s=24)=>new THREE.CylinderGeometry(a,b,h,s),E=(r,s=20)=>new THREE.SphereGeometry(r,s,s*.7|0),K=(r,l)=>new THREE.CapsuleGeometry(r,l,6,14);

/* piso y paredes */
const crema=mat('#33424b',{r:.55}),zoc=mat('#1b252b',{r:.5}),osc=mat('#141c21',{r:.35,cc:.6}),graf=mat('#3a4a54',{r:.45,cc:.4}),led=new THREE.MeshBasicMaterial({color:'#51ca3b',toneMapped:false}),ledS=new THREE.MeshBasicMaterial({color:'#3a9a2b',toneMapped:false}),blanco=mat('#fbfaf6',{r:.5}),acero=mat('#c5ccca',{r:.3,m:.7}),verde=mat('#51ca3b',{r:.4});
M(B(FW+.9,.7,FD+.9,.28),mat('#10181d',{r:.35,cc:.6}),est,0,-.38,0);
{const L=(w,d,x,z)=>{const o=M(new THREE.BoxGeometry(w,.09,d),led,est,x,-.3,z);o.castShadow=false};L(FW+.4,.06,0,FD/2+.45);L(.06,FD+.4,FW/2+.45,0);L(FW+.4,.06,0,-FD/2-.45);L(.06,FD+.4,-FW/2-.45,0)}
0||M(B(.1,.1,.1),osc,est,0,-.4,0);
{const p=M(new THREE.PlaneGeometry(FW,FD),mPiso,est,0,0,0);p.rotation.x=-Math.PI/2;p.position.y=.005;p.castShadow=false}
const AP=4.1;
M(B(FW+.5,AP,.34,.1),crema,est,0,AP/2-.05,-FD/2-.1);M(B(.34,AP,FD+.2,.1),crema,est,-FW/2-.1,AP/2-.05,0);
M(B(FW,.24,.1,.03),zoc,est,0,.12,-FD/2+.1);M(B(.1,.24,FD,.03),zoc,est,-FW/2+.1,.12,0);
/* ventanas en la pared izquierda */
const cielo=new THREE.MeshBasicMaterial({toneMapped:false,map:tex(384,288,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0b1a24');g.addColorStop(.75,'#1d4a3f');g.addColorStop(1,'#3c8a4c');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<17;i++){const b=18+rnd()*22,a=70+rnd()*130,X=i*24-8;x.fillStyle=i%2?'#0d1a20':'#132831';x.fillRect(X,h-a,b,a);for(let k=0;k<9;k++)if(rnd()>.45){x.fillStyle=rnd()>.7?'#7ff06a':'#ffe2a3';x.fillRect(X+4+((k%3)*(b-8))/3,h-a+10+k*11,3.5,4.5)}}})});
const nV=VERT?4:3;for(let i=0;i<nV;i++){const z=(i-(nV-1)/2)*(FD/nV);M(B(.16,2.1,2.7,.05),blanco,est,-FW/2+.12,2.35,z);const v=new THREE.Mesh(new THREE.PlaneGeometry(2.42,1.84),cielo);v.rotation.y=Math.PI/2;v.position.set(-FW/2+.215,2.35,z);viv.add(v);M(B(.1,1.9,.07,.02),blanco,est,-FW/2+.2,2.35,z);M(B(.34,.09,2.9,.03),blanco,est,-FW/2+.24,1.27,z)}

/* cartel */
let ltr;const cC=document.createElement('canvas');cC.width=1400;cC.height=240;const tC=new THREE.CanvasTexture(cC);tC.colorSpace=THREE.SRGBColorSpace;tC.anisotropy=8;
function cartel(t){const x=cC.getContext('2d');x.fillStyle='#0b1115';x.fillRect(0,0,1400,240);let f=150;do{x.font=`700 ${f}px "Space Grotesk",sans-serif`;f-=6}while(x.measureText(t).width>1260);x.textAlign='center';x.textBaseline='middle';x.shadowColor='#51ca3b';x.shadowBlur=34;x.fillStyle='#8cf57a';x.fillText(t,700,128);x.shadowBlur=0;x.fillStyle='#f3fff0';x.fillText(t,700,128);tC.needsUpdate=true}
{const w=VERT?6.4:7,h=w*240/1400,y=3.45,z=-FD/2+.24;M(B(w+.24,h+.24,.2,.08),osc,est,0,y,z);[-1,1].forEach(k=>M(new THREE.BoxGeometry(w+.1,.045,.05),led,est,0,y+k*(h/2+.1),z+.1));ltr=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tC,toneMapped:false}));ltr.position.set(0,y,z+.108);viv.add(ltr)}

/* ---------- utilería ---------- */
function planta(x,z,s=1,tipo=0){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);est.add(g);M(C(.34,.25,.55),mat(tipo?'#51606a':'#e8edef',{r:.4}),g,0,.28,0);M(C(.3,.3,.04),mat('#5a3d29',{r:1,cc:0}),g,0,.55,0);const h=mat(tipo?'#4b9b55':'#2f8a55',{r:.55});for(let i=0;i<(tipo?16:11);i++){const a=i*2.4,l=tipo?.34:.55+.3*rnd();const o=M(E(.2,14),h,g);o.scale.set(.55,l/.2*.8,.2);const inc=.25+.75*((i%5)/5);o.position.set(Math.cos(a)*inc*.42,.78+l*.62+(1-inc)*.3,Math.sin(a)*inc*.42);o.rotation.set(Math.sin(a)*inc,0,-Math.cos(a)*inc)}}
function silla(g,c){const m=mat(c,{r:.7,cc:0});M(B(.86,.16,.8,.08),m,g,0,.72,-.72);const e=M(B(.84,.92,.15,.08),m,g,0,1.22,-1.14);e.rotation.x=-.06;M(C(.05,.05,.5),acero,g,0,.42,-.72);for(let i=0;i<5;i++){const p=M(B(.46,.07,.09,.03),osc,g,Math.cos(i*1.257)*.22,.12,-.72+Math.sin(i*1.257)*.22);p.rotation.y=-i*1.257}}
function taza(g,x,z,c){M(C(.085,.07,.17,18),mat(c),g,x,1.23,z);const a=M(new THREE.TorusGeometry(.055,.018,8,16),mat(c),g,x+.1,1.23,z)}
function libros(g,x,y,z,n,s=1){const cs=['#51ca3b','#c9ced6','#2f6b57','#5d7480','#f1f5f6','#7fe36c'];let px=x;for(let i=0;i<n;i++){const w=.07+rnd()*.06,h=(.34+rnd()*.16)*s;M(new THREE.BoxGeometry(w,h,.26),mat(cs[(rnd()*6)|0],{r:.75,cc:0}),g,px+w/2,y+h/2,z);px+=w+.006}}

const CAPA=new THREE.MeshPhysicalMaterial({color:'#2fa31c',roughness:.55,side:THREE.DoubleSide}),FIE=new THREE.MeshPhysicalMaterial({color:'#2f9a1e',roughness:.75});

/* ---------- robots ---------- */
const CAS=new THREE.MeshPhysicalMaterial({color:'#eef2f3',roughness:.26,metalness:.04,clearcoat:1,clearcoatRoughness:.18}),VIS=new THREE.MeshPhysicalMaterial({color:'#04070a',roughness:.07,metalness:.2,clearcoat:1,clearcoatRoughness:.04}),JUN=new THREE.MeshPhysicalMaterial({color:'#1b2329',roughness:.42,metalness:.5,clearcoat:.4}),LUZ=new THREE.MeshBasicMaterial({color:'#7dff5e',toneMapped:false});
function persona(a,g){
 const P={},cu=new THREE.Group();cu.position.set(0,.8,-.66);cu.scale.setScalar(1.24);g.add(cu);P.cu=cu;
 const redondo=['analista','clon','director','publicador'].includes(a.id);
 /* torso */
 if(redondo){const t=M(E(.41,36),CAS,cu,0,.36,0);t.scale.set(.96,.98,.78)}else M(B(.74,.72,.54,.22),CAS,cu,0,.36,0);
 M(C(.3,.27,.12,28),JUN,cu,0,.03,0);M(C(.11,.13,.17,20),JUN,cu,0,.77,0);
 M(C(.075,.075,.03,24),LUZ,cu,.14,.47,redondo?.3:.272).rotation.x=Math.PI/2;
 M(new THREE.TorusGeometry(.1,.016,8,28),JUN,cu,.14,.47,redondo?.3:.272);
 /* cabeza y visor */
 const cab=new THREE.Group();cab.position.set(0,1.24,.03);cu.add(cab);P.cab=cab;
 if(redondo){const h=M(E(.54,44),CAS,cab);h.scale.set(1.02,.9,.92);const v=M(E(.5,44),VIS,cab,0,-.02,.085);v.scale.set(.9,.58,.94)}
 else{M(B(1.02,.86,.86,.26),CAS,cab);M(B(.86,.5,.12,.055),VIS,cab,0,-.03,.41)}
 const fz=redondo?.535:.478;P.ojos=[-1,1].map(s=>{const o=new THREE.Group();o.position.set(s*.17,0,redondo?.528:fz);cab.add(o);const e=M(K(.055,.085),LUZ,o);e.scale.z=.35;e.castShadow=false;return o});
 {const b=M(new THREE.TorusGeometry(.055,.013,8,18,Math.PI),LUZ,cab,0,-.14,redondo?.505:fz);b.rotation.z=Math.PI;b.castShadow=false}
 [-1,1].forEach(s=>{const X=s*(redondo?.55:.53);M(C(.15,.15,.1,26),JUN,cab,X,-.01,0).rotation.z=Math.PI/2;const l=M(new THREE.TorusGeometry(.095,.022,8,26),LUZ,cab,X+s*.055,-.01,0);l.rotation.y=Math.PI/2});
 /* antena */
 const conAnt=!['clon','motion','guionista','comercial'].includes(a.id);
 if(conAnt&&a.id!=='director'){M(C(.017,.024,.26,10),JUN,cab,0,.58,0);P.luz=M(E(.06,16),LUZ,cab,0,.74,0)}
 /* seña de cada oficio */
 if(a.id==='director'){const y=.5;M(new THREE.TorusGeometry(.24,.034,10,32),LUZ,cab,0,y,0).rotation.x=Math.PI/2;for(let k=0;k<6;k++){const q=k/6*Math.PI*2+.52,c=M(C(.001,.07,.2,4),LUZ,cab,Math.cos(q)*.24,y+.12,Math.sin(q)*.24);c.rotation.y=-q;M(E(.034,10),LUZ,cab,Math.cos(q)*.24,y+.24,Math.sin(q)*.24)}
  M(new THREE.TorusGeometry(.25,.05,10,30),verde,cu,0,.7,-.02).rotation.x=Math.PI/2;const f=new THREE.CylinderGeometry(.26,.6,1.05,28,1,true,Math.PI*.62,Math.PI*.76),cp=M(f,CAPA,cu,0,.2,-.02)}
 if(a.id==='guionista'){const b=M(E(.58,32),FIE,cab,.05,.46,-.03);b.scale.set(1.02,.22,.95);b.rotation.z=-.13;M(C(.02,.03,.1,8),FIE,cab,.03,.62,-.03);M(C(.032,.032,.4,12),verde,cab,.6,.14,.12).rotation.set(1.1,0,.2)}
 if(a.id==='motion'){const g1=M(E(.55,32),FIE,cab,0,.24,-.02);g1.scale.set(1,.66,.9);const v=M(C(.36,.36,.055,30),FIE,cab,0,.29,.4);v.scale.z=.85;v.rotation.x=.12;M(C(.075,.075,.03,20),LUZ,cab,0,.43,.445).rotation.x=1.2}
 if(a.id==='clon'){M(new THREE.TorusGeometry(.6,.045,10,40,Math.PI),JUN,cab,0,.02,0);[-1,1].forEach(s=>{M(C(.2,.2,.13,26),JUN,cab,s*.6,-.01,0).rotation.z=Math.PI/2;const l=M(new THREE.TorusGeometry(.13,.026,8,26),LUZ,cab,s*.675,-.01,0);l.rotation.y=Math.PI/2})}
 if(a.id==='comercial'){M(new THREE.TorusGeometry(.58,.035,10,40,Math.PI),JUN,cab,0,.03,0);const mi=M(C(.016,.016,.42,8),JUN,cab,.47,-.2,.25);mi.rotation.x=1.25;M(E(.045,12),LUZ,cab,.42,-.27,.46);M(B(.08,.24,.03,.012),LUZ,cu,0,.42,.285)}
 if(a.id==='analista')[-1,1].forEach(s=>{const l=M(new THREE.TorusGeometry(.125,.02,10,30),LUZ,cab,s*.17,0,.545);l.castShadow=false});
 if(a.id==='media'){const l=M(new THREE.TorusGeometry(.13,.02,10,30),LUZ,cab,.17,0,.5);l.castShadow=false;[[0,.17],[0,-.17],[.17,0],[-.17,0]].forEach(([x,y])=>M(B(x?.08:.018,y?.08:.018,.02,.006),LUZ,cab,.17+x,y,.5))}
 if(a.id==='publicador')[-1,1].forEach(s=>M(C(.05,.05,.12,14),verde,cu,s*.2,.73,.12));
 /* brazos */
 P.br=[-1,1].map(s=>{const b=new THREE.Group();b.position.set(s*.42,.56,.02);cu.add(b);M(E(.13,20),JUN,b,0,0,0);const h=M(K(.088,.22),CAS,b,s*.03,-.17,.08);h.rotation.x=-.45;const an=new THREE.Group();an.position.set(s*.04,-.3,.15);b.add(an);M(E(.09,16),JUN,an);const f=M(K(.085,.22),CAS,an,-s*.05,.02,.2);f.rotation.set(Math.PI/2-.1,0,s*.22);M(E(.115,18),JUN,an,-s*.11,.04,.42);b.an=an;return b});
 return P}
/* ---------- pantallas ---------- */
const VE='#51ca3b',F='"Space Grotesk",sans-serif';
const rr=(x,a,b,w,h,r,c)=>{x.fillStyle=c;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
const PANT={
 director(x,t){['Por hacer','En curso','Por aprobar'].forEach((n,i)=>{x.fillStyle='#93a39a';x.font='600 19px '+F;x.fillText(n,24+i*164,40);for(let k=0;k<3;k++){const m=(k+i+((t/4)|0))%3;rr(x,22+i*164,58+k*72,146,58,10,i==2&&k==0?'#ff5a4e':'#23312a');rr(x,36+i*164,76+k*72,70+m*18,9,4,'#e6eee9');rr(x,36+i*164,94+k*72,46+m*12,8,4,'#7f9087')}})},
 analista(x,t){x.fillStyle='#e6eee9';x.font='600 21px '+F;x.fillText('Retención por reel',26,42);const p=Math.min(1,(t%9)/4);[[VE,.35],['#6cc7f0',.62],['#7f9087',.85]].forEach(([c,k],j)=>{x.strokeStyle=c;x.lineWidth=6;x.lineCap='round';x.beginPath();for(let i=0;i<=60*p;i++){const u=i/60,y=78+155*(1-Math.exp(-u*(1+j*1.25)))+Math.sin(u*14+j)*5;i?x.lineTo(28+u*456,y):x.moveTo(28,y)}x.stroke()});x.fillStyle='#31423a';x.fillRect(26,258,460,3)},
 guionista(x,t){const L=['¿Tu clínica pierde pacientes','por no contestar a tiempo?','','Mira lo que pasa cuando','un paciente escribe el domingo…'];let n=((t*11)|0)%170;x.font='600 25px '+F;L.forEach((l,i)=>{const s=l.slice(0,Math.max(0,n));n-=l.length;x.fillStyle=i<2?'#6fe85a':'#e6eee9';x.fillText(s,28,58+i*42);if(n<0&&n>-l.length-1&&(t*2|0)%2)x.fillRect(32+x.measureText(s).width,36+i*42,3,28)})},
 motion(x,t){rr(x,196,16,120,150,10,'#0c1410');x.save();x.translate(256,90);x.rotate(t*.8);rr(x,-26,-26,52,52,12,VE);x.restore();const cs=['#7a5cc0','#e8705a','#e9b44c'];for(let r=0;r<3;r++)for(let k=0;k<5;k++)rr(x,22+k*96+((r*37)%40),184+r*32,58+((k*r*13)%28),22,6,cs[r]);x.fillStyle='#fff';x.fillRect(22+(t*52)%466,176,3,104)},
 clon(x,t){rr(x,28,22,150,244,16,'#2b6f84');rr(x,48,190,110,90,34,'#17303a');x.fillStyle='#e3ac83';x.beginPath();x.ellipse(103,138,42,52,0,0,7);x.fill();x.fillStyle='#5b3520';x.beginPath();x.ellipse(103,100,46,30,0,Math.PI,0);x.fill();x.fillStyle='#1a1210';[88,118].forEach(a=>{x.beginPath();x.arc(a,134,4.5,0,7);x.fill()});x.fillStyle='#7a2d28';x.beginPath();x.ellipse(103,164,12,3+7*Math.abs(Math.sin(t*8)*Math.sin(t*2.3)),0,0,7);x.fill();for(let i=0;i<30;i++){const h=12+90*Math.abs(Math.sin(i*.7+t*3)*Math.cos(i*.31-t));rr(x,204+i*9.6,120-h/2,5.5,h,3,i/30<(t%6)/6?VE:'#42564c')}rr(x,204,214,284,12,6,'#31423a');rr(x,204,214,284*((t%6)/6),12,6,VE)},
 publicador(x,t){const d=['L','M','M','J','V','S','D'];const cs=[VE,'#e8705a','#5b8fd0'];const lim=((t*2.2)|0)%26;let k=0;d.forEach((n,i)=>{x.fillStyle='#93a39a';x.font='600 20px '+F;x.fillText(n,44+i*66,36);for(let r=0;r<4;r++){rr(x,22+i*66,50+r*56,58,48,8,'#23312a');if((i*3+r*5)%4!=3&&k++<lim)rr(x,29+i*66,57+r*56,44,34,6,cs[(i+r)%3])}})},
 media(x,t){[0,1,2].forEach(i=>{const on=i==((t/3)|0)%3;rr(x,22+i*162,22,146,244,14,on?'#eaf7e6':'#23312a');rr(x,34+i*162,36,122,118,9,['#e8705a','#5b8fd0','#e9b44c'][i]);x.fillStyle='#fff';x.beginPath();x.moveTo(84+i*162,76);x.lineTo(112+i*162,95);x.lineTo(84+i*162,114);x.fill();rr(x,34+i*162,170,96,10,5,on?'#26302b':'#8b9b92');rr(x,34+i*162,190,70,9,5,'#8b9b92');rr(x,34+i*162,220,122,30,8,on?VE:'#42564c')})},
 comercial(x,t){const c=[['Hola, vi su anuncio',0],['¡Hola! ¿Cuántos clientes manejas hoy?',1],['Cuatro, y no doy abasto',0],['Te muestro cómo. ¿Jueves 11:00?',1]];const n=1+((t/1.6)|0)%5;x.font='500 19px Inter,sans-serif';c.slice(0,n).forEach(([s,m],i)=>{const w=x.measureText(s).width+30,X=m?490-w:22;rr(x,X,18+i*64,w,46,14,m?'#51ca3b':'#2a3a42');x.fillStyle=m?'#08210a':'#f1f6f3';x.fillText(s,X+15,48+i*64)})}};
function pantalla(id,p,x,y,z,w=2.7){const c=document.createElement('canvas');c.width=512;c.height=288;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const h=w*9/16;M(B(w+.16,h+.16,.12,.06),osc,p,x,y,z);M(new THREE.BoxGeometry(w+.2,.035,.05),ledS,p,x,y-h/2-.1,z+.03);const v=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,toneMapped:false}));v.position.set(x,y,z+.066);v.userData.vivo=1;p.add(v);return{pinta(s){const g=c.getContext('2d');g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle='#0b1419';g.fillRect(0,0,512,288);PANT[id](g,s);t.needsUpdate=true}}}

/* ---------- puestos ---------- */
const POS=VERT?EQ.map((_,i)=>[i%2?2.75:-2.75,-FD/2+2.6+(i>>1)*5.35]):[[-8.6,-5.7],[-2.9,-5.9],[2.8,-5.9],[8.5,-5.9],[-8.4,1.3],[-2.8,1.1],[2.8,1.1],[8.4,1.1]];
EQ.forEach((a,i)=>{const g=new THREE.Group();g.position.set(POS[i][0],0,POS[i][1]);est.add(g);a.g=g;a.i=i;
 const w=4.6;/* alfombra y panel */
 {const al=M(B(w,.05,3.7,.02),ledS,g,0,.012,-.05);al.castShadow=false;const in2=M(B(w-.12,.05,3.58,.02),mat('#1a2329',{r:.6}),g,0,.03,-.05);in2.castShadow=false}
 M(B(w,2.85,.2,.09),graf,g,0,1.43,-1.95);M(new THREE.BoxGeometry(w-.1,.06,.12),led,g,0,2.88,-1.95);[-1,1].forEach(k=>{M(B(.12,2.95,.3,.04),osc,g,k*(w/2),1.47,-1.95);M(new THREE.BoxGeometry(.03,2.5,.03),ledS,g,k*(w/2-.1),1.4,-1.84)});
 for(let k=0;k<4;k++)M(new THREE.BoxGeometry(w-.4,.018,.02),osc,g,0,.35+k*.3,-1.845);
 a.pan=pantalla(a.id,g,a.i%2?-.55:.55,2.02,-1.78);
 /* estante con objetos al lado de la pantalla */
 const sx=a.i%2?1.62:-1.62;M(B(1,.07,.36,.02),mMesa,g,sx,1.62,-1.68);M(B(1,.07,.36,.02),mMesa,g,sx,2.25,-1.68);libros(g,sx-.44,1.655,-1.68,5);{const mq=mat(['#e9b44c','#e8705a','#5b8fd0','#51ca3b'][i%4]);if(i%3==0){M(C(.05,.1,.14),mq,g,sx+.3,2.36,-1.66);M(C(.13,.05,.16),mq,g,sx+.3,2.5,-1.66)}else if(i%3==1){M(E(.14,16),mq,g,sx+.28,2.42,-1.66)}else{M(B(.24,.24,.24,.05),mq,g,sx+.28,2.4,-1.66).rotation.y=.5}libros(g,sx-.42,2.285,-1.68,3,.75)}
 /* escritorio */
 M(B(2.9,.13,1.15,.06),mMesa,g,0,1.08,.32);M(B(2.5,.62,.09,.03),osc,g,0,.66,.72);M(new THREE.BoxGeometry(2.75,.04,.04),led,g,0,.985,.88);M(B(.5,.14,.03,.02),mat(a.pared),g,0,.66,.775);[-1,1].forEach(s=>M(B(.12,1.02,.95,.04),blanco,g,s*1.28,.52,.32));
 silla(g,'#54646e');
 /* teclado y portátil bajo */
 M(B(.95,.05,.36,.02),mat('#1a2329',{r:.4}),g,0,1.17,.16);for(let r=0;r<3;r++)for(let k=0;k<9;k++)M(new THREE.BoxGeometry(.078,.03,.075),(k+r*2)%7==0?led:mat('#94a3ac',{r:.5}),g,-.38+k*.095,1.205,.06+r*.095);
 taza(g,a.i%2?-1.1:1.1,.12,['#e8705a','#51ca3b','#e9b44c','#5b8fd0'][i%4]);
 if(i%2)M(B(.46,.05,.6,.015),mat('#f8f4ea',{r:.9,cc:0}),g,.98,1.17,.32).rotation.y=.2;else{M(B(.5,.09,.38,.02),mat('#e8705a',{r:.8}),g,-1,1.19,.3).rotation.y=.25;M(B(.44,.08,.34,.02),mat('#f3efe6',{r:.8}),g,-.99,1.275,.3).rotation.y=-.1}
 /* objeto propio de cada oficio */
 const cl=mat('#fff3cf',{e:1.3});
 if(a.id==='clon'){const u=new THREE.Group();u.position.set(1.85,0,.75);g.add(u);M(C(.03,.03,1.9,10),osc,u,0,.95,0);for(let k=0;k<3;k++){const p=M(C(.022,.022,.6,8),osc,u,Math.cos(k*2.1)*.17,.2,Math.sin(k*2.1)*.17);p.rotation.set(Math.sin(k*2.1)*.7,0,-Math.cos(k*2.1)*.7)}const ar=M(new THREE.TorusGeometry(.4,.06,12,36),cl,u,0,2.05,0);ar.rotation.y=-.5+Math.PI;M(B(.24,.42,.05,.03),osc,u,0,2.05,.0).rotation.y=-.5}
 if(a.id==='media'){M(C(.3,.3,.09,28),mat('#e9b44c',{r:.3,m:.4}),g,1,1.19,.34);M(C(.3,.3,.09,28),mat('#f0c05e',{r:.3,m:.4}),g,1.03,1.28,.32);M(C(.3,.3,.09,28),mat('#e9b44c',{r:.3,m:.4}),g,.99,1.37,.35)}
 if(a.id==='motion'){[-1,1].forEach(s=>{M(B(.28,.48,.28,.05),osc,g,s*1.22,1.39,-.08);const k=M(C(.085,.085,.03,20),mat('#7a5cc0'),g,s*1.22,1.34,.07);k.rotation.x=Math.PI/2})}
 if(a.id==='comercial'){M(B(.4,.1,.34,.04),osc,g,-1,1.2,.32);const t=M(K(.055,.3),osc,g,-1,1.32,.32);t.rotation.z=Math.PI/2}
 if(a.id==='director'){[-1,1].forEach(s=>{const v=M(B(.06,2.1,3.3,.02),mat('#bfe6df',{r:.08,a:.24,cc:1}),g,s*2.36,1.08,-.2);v.castShadow=false;M(B(.1,.08,3.4,.03),osc,g,s*2.36,2.16,-.2)});M(C(.05,.11,.13),mat('#e9b44c',{m:.6,r:.25}),g,1.05,1.22,.42);M(C(.14,.05,.2),mat('#e9b44c',{m:.6,r:.25}),g,1.05,1.38,.42)}
 /* persona viva */
 const pg=new THREE.Group();pg.position.copy(g.position);viv.add(pg);a.pg=pg;a.P=persona(a,pg);a.k=0;a.p=(i*.13+.15)%.8;a.log=[a.ts[2],a.ts[1]];a.fase=i*1.7;a.fiesta=0;a.ops=0});

/* circuitos en el piso: de cada agente a la mesa de aprobación */
const MESA=new THREE.Vector3(VERT?0:-.2,.045,VERT?FD/2-2.4:FD/2-2.35),RUT=EQ.map((a,i)=>{const [x,z]=POS[i],z1=z+2.3,V=(a,b)=>new THREE.Vector3(a,.045,b),c=VERT?0:(x<-5?-5.7:x<0?-5.55:x<5?5.5:5.65);const l=VERT?[V(x,z+1.75),V(x,z1),V(Math.sign(x)*(.12+.1*(i>>1)),z1),V(Math.sign(x)*(.12+.1*(i>>1)),MESA.z)]:i<4?[V(x,z+1.75),V(x,z1-.05*i),V(c,z1-.05*i),V(c,MESA.z+(i%2?.25:-.1)),V(MESA.x,MESA.z+(i%2?.25:-.1))]:[V(x,z+1.75),V(x,z1+.12*(i-4)),V(x<0?-1.2+.3*(i-5):1+.3*(i-6),z1+.12*(i-4)),V(x<0?-1.2+.3*(i-5):1+.3*(i-6),MESA.z-1)];
 for(let k=1;k<l.length;k++){const p=l[k-1],q=l[k],d=p.distanceTo(q);const o=M(new THREE.BoxGeometry(Math.abs(q.x-p.x)+.045,.02,Math.abs(q.z-p.z)+.045),ledS,est,(p.x+q.x)/2,.012,(p.z+q.z)/2);o.castShadow=false}
 let tot=0;const ac=[0];for(let k=1;k<l.length;k++)ac.push(tot+=l[k].distanceTo(l[k-1]));return{l,ac,tot}});
const mHalo=new THREE.MeshBasicMaterial({map:tex(128,128,(x)=>{const g=x.createRadialGradient(64,64,2,64,64,62);g.addColorStop(0,'rgba(190,255,175,1)');g.addColorStop(.25,'rgba(81,202,59,.75)');g.addColorStop(1,'rgba(81,202,59,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false});
const PUL=EQ.map((a,i)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(.95,.95),mHalo);o.rotation.x=-Math.PI/2;o.position.y=.07;viv.add(o);return o});
const mGlow=new THREE.MeshBasicMaterial({map:tex(256,256,(x)=>{const g=x.createRadialGradient(128,128,10,128,128,126);g.addColorStop(0,'rgba(81,202,59,.42)');g.addColorStop(1,'rgba(81,202,59,0)');x.fillStyle=g;x.fillRect(0,0,256,256)}),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false});
[...POS.map(p=>[p[0],p[1]+.6,7,5]),[MESA.x,MESA.z,9,9]].forEach(([x,z,w,h])=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mGlow);o.rotation.x=-Math.PI/2;o.position.set(x,.062,z);viv.add(o)});
{const o=new THREE.Mesh(new THREE.PlaneGeometry(FW*2.3,FD*2.5),mGlow);o.rotation.x=-Math.PI/2;o.position.y=-.95;viv.add(o)}
function pulsos(t){PUL.forEach((o,i)=>{const R=RUT[i];let d=((t*2.6+i*4.1)%(R.tot+7));o.visible=d<R.tot&&!foco;if(!o.visible)return;let k=1;while(R.ac[k]<d)k++;o.position.lerpVectors(R.l[k-1],R.l[k],(d-R.ac[k-1])/(R.ac[k]-R.ac[k-1]));o.position.y=.075})}
/* zona común */
let tv,tvv;{const g=new THREE.Group();g.position.set(VERT?0:-.2,0,VERT?FD/2-2.4:FD/2-2.35);est.add(g);
 const al=M(C(VERT?2.6:3.1,VERT?2.6:3.1,.05,56),led,g,0,.012,0);al.castShadow=false;const a2=M(C(VERT?2.4:2.88,VERT?2.4:2.88,.05,56),mat('#1a2329',{r:.4,cc:.5}),g,0,.03,0);[1.95,1.2].forEach(q=>{const an=M(new THREE.TorusGeometry(q,.018,6,72),ledS,g,0,.06,0);an.rotation.x=Math.PI/2;an.castShadow=false});a2.castShadow=false;
 /* pantalla de aprobación, vertical */
 M(B(1.5,.16,.8,.07),osc,g,0,.1,-.9);M(C(.07,.07,.8),osc,g,0,.5,-.9);M(B(1.5,2.5,.16,.12),osc,g,0,1.85,-.9);
 tv=document.createElement('video');Object.assign(tv,{muted:true,loop:true,playsInline:true,crossOrigin:'anonymous'});tvv=new THREE.VideoTexture(tv);tvv.colorSpace=THREE.SRGBColorSpace;const v=new THREE.Mesh(new THREE.PlaneGeometry(1.32,2.32),new THREE.MeshBasicMaterial({map:tvv,toneMapped:false}));v.position.set(g.position.x,1.85,g.position.z-.812);viv.add(v);v.userData.tv=1;
 const so=(x,z,ry,c)=>{const s=new THREE.Group();s.position.set(x,0,z);s.rotation.y=ry;g.add(s);const m=mat(c,{r:.9,cc:0});M(B(2,.42,.9,.16),m,s,0,.36,0);M(B(2,.75,.3,.14),m,s,0,.68,-.42);[-1,1].forEach(k=>M(B(.28,.62,.9,.13),m,s,k*.98,.48,0));M(B(.44,.4,.18,.09),mat('#51ca3b',{r:.9,cc:0}),s,.5,.74,-.18).rotation.set(-.25,.2,.1)};
 if(!VERT){so(-2.15,.55,1.15,'#c9ced6');so(2.15,.55,-1.15,'#c9ced6')}
 M(C(.62,.62,.09,36),mMesa,g,0,.46,.75);M(C(.06,.09,.44),osc,g,0,.23,.75);M(C(.08,.065,.15,18),blanco,g,.2,.58,.72);M(B(.42,.04,.3,.012),mat('#5b8fd0',{r:.8}),g,-.18,.52,.8).rotation.y=.4}
if(!VERT){/* barra de café y archivo */
 const b=new THREE.Group();b.position.set(8.3,0,6.6);est.add(b);M(B(4,1.1,.95,.08),mat('#1f2b32',{r:.4,cc:.5}),b,0,.55,0);M(new THREE.BoxGeometry(3.8,.05,.04),led,b,0,.12,.5);M(new THREE.BoxGeometry(3.8,.05,.04),led,b,0,.98,.5);M(B(4.2,.12,1.12,.05),mMesa,b,0,1.14,0);M(B(.7,.72,.6,.1),mat('#c9ced6',{r:.25,m:.5}),b,-1.1,1.56,0);M(B(.46,.26,.1,.03),osc,b,-1.1,1.62,.29);M(C(.09,.08,.15,18),blanco,b,-1.1,1.28,.36);for(let i=0;i<4;i++)taza2(b,.1+i*.28);function taza2(p,x){M(C(.09,.075,.16,18),mat(['#f3efe6','#51ca3b','#e9b44c','#5b8fd0'][Math.round((x-.1)/.28)%4]),p,x,1.28,.05)}M(E(.13,16),mat('#e8705a'),b,1.5,1.3,.05);M(E(.13,16),mat('#e9b44c'),b,1.68,1.3,.18);[-1.1,0,1.1].forEach(x=>{M(C(.3,.3,.12,24),mat('#51ca3b',{r:.7,cc:0}),b,x,.82,1.1);M(C(.045,.045,.76),acero,b,x,.42,1.1);M(C(.24,.26,.05,24),acero,b,x,.05,1.1)});
 const f=new THREE.Group();f.position.set(-8.6,0,6.7);est.add(f);M(B(3.6,1.5,.7,.07),graf,f,0,.78,0);[0,1].forEach(r=>M(B(3.3,.58,.1,.02),mat('#121a1f',{r:.6}),f,0,.44+r*.68,.32));[0,1].forEach(r=>[-1.5,-.4,.7].forEach(x=>libros(f,x,.17+r*.68,.42,7,.95)));planta(-9.6,6.6,.01);{const p=M(C(.2,.15,.3),mat('#e8705a'),f,1.2,1.68,0);for(let i=0;i<9;i++){const h=M(E(.13,10),mat('#4b9b55'),f,1.2+Math.cos(i*2.4)*.15,1.95+(i%3)*.09,Math.sin(i*2.4)*.15);h.scale.set(.7,1.2,.5)}}M(E(.24,24),mat('#5b8fd0'),f,-.9,1.86,0);M(C(.14,.16,.06),mMesa,f,-.9,1.57,0);
 planta(-5.4,6.9,1.25);planta(4.6,7.3,1.15,1);planta(11,-2.4,1.1,1);planta(-11,-2.3,1.1);planta(0,-2.6,.85,1);planta(-5.7,-2.5,.8)}
else{planta(-4.6,FD/2-1.4,1.2);planta(4.6,FD/2-1.4,1.1,1)}

/* fundir todo lo estático por material */
est.updateMatrixWorld(true);{const L=new Map(),V=[];est.traverse(o=>{if(!o.isMesh)return;if(o.userData.vivo){V.push(o);return}const k=o.material.uuid+(o.castShadow?1:0);(L.get(k)||L.set(k,{m:o.material,s:o.castShadow,g:[]}).get(k)).g.push((o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld))});
 const est2=new THREE.Group();L.forEach(({m,s,g})=>{g.forEach(q=>{for(const n of Object.keys(q.attributes))if(!['position','normal','uv'].includes(n))q.deleteAttribute(n);q.clearGroups()});const o=new THREE.Mesh(mergeGeometries(g),m);o.castShadow=s;o.receiveShadow=true;est2.add(o)});V.forEach(o=>viv.attach(o));S.remove(est);S.add(est2)}
/* fundir las partes rígidas de cada persona */
function fundeGrupo(g,no=[]){const L=new Map(),Q=[];g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert();const rec=o=>{for(const h of [...o.children]){if(no.includes(h))continue;if(h.isMesh){const k=h.material.uuid+h.castShadow;(L.get(k)||L.set(k,{m:h.material,s:h.castShadow,g:[]}).get(k)).g.push((h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone()).applyMatrix4(inv.clone().multiply(h.matrixWorld)));Q.push(h)}rec(h)}};rec(g);Q.forEach(h=>h.removeFromParent());L.forEach(({m,s,g:gs})=>{gs.forEach(q=>{for(const n of Object.keys(q.attributes))if(!['position','normal','uv'].includes(n))q.deleteAttribute(n);q.clearGroups()});const o=new THREE.Mesh(mergeGeometries(gs),m);o.castShadow=s;o.receiveShadow=true;g.add(o)})}
EQ.forEach(a=>{const P=a.P;P.br.forEach(b=>{fundeGrupo(b.an);fundeGrupo(b,[b.an])});P.ojos.forEach(o=>fundeGrupo(o));fundeGrupo(P.cab,[...P.ojos]);fundeGrupo(P.cu,[P.cab,...P.br])});

/* ---------- mensajero ---------- */
const bot=new THREE.Group();viv.add(bot);{M(B(.62,.42,.74,.18),blanco,bot,0,.38,0);M(B(.5,.2,.05,.02),osc,bot,0,.42,.36);[-.1,.1].forEach(x=>M(E(.035,10),led,bot,x,.42,.39));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{M(C(.12,.12,.09,18),osc,bot,a*.3,.13,b*.24).rotation.z=Math.PI/2});M(C(.014,.014,.4,8),osc,bot,.2,.76,-.25);M(E(.05,10),led,bot,.2,.98,-.25)}
const carp=new THREE.Group();bot.add(carp);M(B(.5,.07,.4,.02),mat('#e9b44c',{r:.7}),carp,0,.64,.02);M(B(.44,.03,.34,.01),blanco,carp,0,.69,.02);
const pas=i=>new THREE.Vector3(POS[i][0]+(VERT?-Math.sign(POS[i][0])*2.45:1.9),0,POS[i][1]+(VERT?2.2:2.35));
const ruta=[],cola=[];const B0=pas(0);bot.position.copy(B0);let entrega=null,espera=0;
function pedir(a,b,tx){if(cola.length<4)cola.push({a,b,tx})}
function camino(p,q){return VERT?[new THREE.Vector3(0,0,p.z),new THREE.Vector3(0,0,q.z),q]:[new THREE.Vector3(p.x,0,p.z),new THREE.Vector3(p.z===q.z?q.x:5.65,0,p.z),new THREE.Vector3(p.z===q.z?q.x:5.65,0,q.z),q]}
function mueveBot(dt){if(ruta.length){const q=ruta[0],d=q.clone().sub(bot.position),l=d.length();if(l<.06){ruta.shift();return}const an=Math.atan2(d.x,d.z);let da=an-bot.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));bot.rotation.y+=da*Math.min(1,dt*9);if(Math.abs(da)<.7)bot.position.add(d.multiplyScalar(Math.min(1,dt*2.7/l)));bot.position.y=Math.abs(Math.sin(performance.now()/90))*.012;return}
 if(espera>0){espera-=dt;return}
 if(entrega){if(entrega.f===0){entrega.f=1;carp.visible=true;espera=.7;ruta.push(...camino(bot.position,pas(entrega.b)))}else{carp.visible=false;const a=EQ[entrega.b];a.fiesta=1.2;a.log.unshift(entrega.tx);a.log.length=Math.min(4,a.log.length);if(foco===a)ficha(a);entrega=null;espera=1.4}}
 else if(cola.length){entrega={...cola.shift(),f:0};carp.visible=false;ruta.push(...camino(bot.position,pas(entrega.a)))}}
carp.visible=false;

/* ---------- cámara ---------- */
const GEN={t:new THREE.Vector3(),az:VERT?.3:.42,po:VERT?.74:.86,d:40};const A={t:new THREE.Vector3(),az:GEN.az,po:GEN.po,d:46},D={t:new THREE.Vector3(),az:GEN.az,po:GEN.po,d:40};let foco=null;
const pon=(c,s)=>{c.position.set(s.t.x+s.d*Math.sin(s.po)*Math.sin(s.az),s.t.y+s.d*Math.cos(s.po),s.t.z+s.d*Math.sin(s.po)*Math.cos(s.az));c.lookAt(s.t);c.updateMatrixWorld()};
function ajustar(){W=innerWidth;H=innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.clearViewOffset();cam.updateProjectionMatrix();const v=new THREE.Vector3(),sup=VERT?118:30,inf=VERT?104:112;let lo=8,hi=130;GEN.t.set(0,.8,0);
 const cabe=d=>{pon(cam,{...GEN,d});let x0=9,x1=-9,y0=9,y1=-9;[-1,1].forEach(a=>[-1,1].forEach(b=>[-.7,AP].forEach(y=>{if(y>0&&a>0&&b>0)return;v.set(a*(FW/2+.45),y,b*(FD/2+.45)).project(cam);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)})));return[(x1-x0)/2<.97&&(y1-y0)/2<(H-sup-inf)/H,(x0+x1)/2,(y0+y1)/2]};
 for(let i=0;i<22;i++){const m=(lo+hi)/2;cabe(m)[0]?hi=m:lo=m}GEN.d=hi;const [,cx,cy]=cabe(hi);GEN.ox=cx;GEN.oy=cy-(inf-sup)/H;if(!foco)Object.assign(D,{az:GEN.az,po:GEN.po,d:GEN.d}),D.t.copy(GEN.t)}
let ofx=0,ofy=0;
function ver(a){foco=a;document.querySelectorAll('#dock button').forEach(b=>b.classList.toggle('on',b.dataset.i==(a?a.i:'g')));if(!a){D.t.copy(GEN.t);D.az=GEN.az;D.po=GEN.po;D.d=GEN.d;$('#fi').classList.remove('on');$('#ok').style.display='';return}
 D.t.set(POS[a.i][0]+(VERT?0:.1),VERT?1.72:1.75,POS[a.i][1]-.75);D.az=a.i%2?-.3:.3;D.po=1.22;D.d=Math.max(7,(W/H<1?7.6:7)*Math.max(1,.72/(W/H)));ficha(a);$('#fi').classList.add('on');if(W>=760)$('#ok').style.display='none'}
function ficha(a){$('#fn').textContent=a.n;$('#fr').textContent=a.r;$('#ft').textContent=a.ts[a.k];$('#lg').innerHTML=a.log.slice(0,3).map(l=>`<li>${l}</li>`).join('')}
let ar=null,mov=0;cv.addEventListener('pointerdown',e=>{ar=[e.clientX,e.clientY];mov=0;cv.classList.add('ag')});
addEventListener('pointermove',e=>{if(!ar)return;const dx=e.clientX-ar[0],dy=e.clientY-ar[1];ar=[e.clientX,e.clientY];mov+=Math.abs(dx)+Math.abs(dy);const c=foco?(foco.i%2?-.3:.3):GEN.az;D.az=THREE.MathUtils.clamp(D.az-dx*.005,c-.42,c+.42);if(!(TACTIL&&EMB))D.po=THREE.MathUtils.clamp(D.po-dy*.004,foco?1:.35,foco?1.4:1.12)});
const ray=new THREE.Raycaster();const suelta=e=>{cv.classList.remove('ag');if(ar&&mov<7&&e.type==='pointerup'){ray.setFromCamera(new THREE.Vector2(e.clientX/W*2-1,-e.clientY/H*2+1),cam);const pl=new THREE.Vector3();let m=null,md=1e9;EQ.forEach(a=>{const b=new THREE.Box3(new THREE.Vector3(POS[a.i][0]-2.2,0,POS[a.i][1]-2),new THREE.Vector3(POS[a.i][0]+2.2,2.8,POS[a.i][1]+1));if(ray.ray.intersectBox(b,pl)){const d=pl.distanceTo(cam.position);if(d<md){md=d;m=a}}});const t=viv.children.find(o=>o.userData.tv);if(ray.intersectObject(t).length&&PEN.length)revisar();else if(m&&m!==foco)ver(m);else if(!m&&foco)ver(null)}ar=null};
addEventListener('pointerup',suelta);addEventListener('pointercancel',suelta);cv.style.touchAction=EMB?'pan-y':'none';
cv.addEventListener('wheel',e=>{if(EMB&&!e.ctrlKey)return;e.preventDefault();D.d=THREE.MathUtils.clamp(D.d*(1+e.deltaY*.0012),foco?5:GEN.d*.45,foco?10:GEN.d*1.1)},{passive:false});

/* ---------- interfaz ---------- */
const PEN=[PZ[0],PZ[1]];let sig=2,avT;
function avisa(t){const a=$('#av');a.textContent=t;a.classList.add('on');clearTimeout(avT);avT=setTimeout(()=>a.classList.remove('on'),3600)}
function pend(){const n=PEN.length;$('#ok').classList.toggle('cero',!n);$('#okT').textContent=n?`${n} ${n>1?'piezas esperan':'pieza espera'} tu OK`:'Todo aprobado';$('#okS').textContent=n?'Nada sale sin que tú lo apruebes':'El equipo sigue trabajando';const e=EQ[0];e.et?.classList.toggle('esp',!!n);e.dk?.classList.toggle('esp',!!n);const m=(PEN[0]||PZ[(sig+3)%4]).m;if(tv.dataset.m!==m){tv.dataset.m=m;tv.src='media/'+m+'.mp4';tv.play().catch(()=>{})}}
function revisar(){const p=PEN[0];if(!p)return;$('#rt').textContent=p.t;$('#rp').textContent=p.d;const v=$('#rv');v.poster='media/'+p.m+'.jpg';v.src='media/'+p.m+'.mp4';v.play().catch(()=>{});$('#re').classList.add('on');$('#ra').focus()}
const cierra=()=>{$('#re').classList.remove('on');$('#rv').pause()};
$('#okB').onclick=revisar;$('#rx').onclick=cierra;$('#fx').onclick=()=>ver(null);addEventListener('keydown',e=>{if(e.key==='Escape')$('#re').classList.contains('on')?cierra():ver(null)});$('#re').onclick=e=>{if(e.target.id==='re')cierra()};
$('#ra').onclick=()=>{const p=PEN.shift();cierra();pend();cola.unshift({a:0,b:5,tx:`Programó «${p.t}»`});EQ.forEach(a=>a.fiesta=1.6);avisa(`Aprobado. El Publicador programa «${p.t}».`);repone()};
$('#rc').onclick=()=>{const p=PEN.shift();cierra();pend();cola.unshift({a:0,b:3,tx:`Recibió cambios para «${p.t}»`});avisa('Cambio pedido. El Editor de motion lo corrige y vuelve a pasar por ti.');repone()};
const repone=()=>setTimeout(()=>{if(PEN.length<2){PEN.push(PZ[sig++%4]);pend()}},26000);
const nom=$('#nom');nom.value=(Q.get('agencia')||'Tu agencia').slice(0,18);nom.onfocus=()=>nom.select();nom.oninput=()=>cartel(nom.value.trim()||'Tu agencia');nom.onkeydown=e=>{if(e.key==='Enter')nom.blur()};

function retratos(){const c2=new THREE.PerspectiveCamera(24,1,.1,60);R.setSize(120,120,false);const ds=[];EQ.forEach(a=>{const p=a.P.cab.getWorldPosition(new THREE.Vector3());c2.position.copy(p).add(new THREE.Vector3(.9,.3,3.9));c2.lookAt(p);R.render(S,c2);ds.push(cv.toDataURL('image/jpeg',.88))});return ds}
function dock(im){const d=$('#dock');const m=(i,h,t,f)=>{const b=document.createElement('button');b.dataset.i=i;b.innerHTML=`<span class="av">${h}</span>${t}`;b.onclick=f;d.append(b);return b.firstChild};
 m('g','<span class="ge"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#08210a" stroke-width="2.2" stroke-linejoin="round"><path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/></svg></span>','Oficina',()=>ver(null));
 EQ.forEach((a,i)=>{a.dk=m(i,`<img alt="" src="${im[i]}"><em></em>`,a.n,()=>ver(a));const e=document.createElement('div');e.className='et';e.innerHTML=`<i></i>${a.n}`;e.onclick=()=>ver(a);$('#ets').append(e);a.et=e})}

/* ---------- vida ---------- */
const v3=new THREE.Vector3();let ant=0,nf=0,pt=0,lent=0,niv=0;const DPR=Math.min(devicePixelRatio,VERT?1.6:2);
function baja(){niv++;R.setPixelRatio(niv==1?Math.min(DPR,1.25):niv==2?1:.8);if(niv==2){sol.shadow.mapSize.setScalar(1024);sol.shadow.map?.dispose();sol.shadow.map=null}R.setSize(W,H,false);lent=0}
const lerp=(a,b,k)=>a+(b-a)*k;
function vive(a,t,dt){const P=a.P,s=t+a.fase,esc=Math.sin(s*.55)>-.72;P.cu.position.y=.8+Math.sin(s*2)*.008;const mira=foco===a?1:0;
 const ty=mira?(a.i%2?-.28:.28):Math.sin(s*.45)*.3*(Math.sin(s*.2)>0?1:.3),tx=mira?-.06:(esc?.1:-.08)+Math.sin(s*1.1)*.03;P.cab.rotation.y=lerp(P.cab.rotation.y,ty,dt*4);P.cab.rotation.x=lerp(P.cab.rotation.x,tx,dt*4);P.cab.rotation.z=lerp(P.cab.rotation.z,mira?.07:0,dt*4);
 const pa=(s*.37)%1.6;P.ojos.forEach(o=>o.scale.y=pa<.05?.12:1);
 a.fiesta=Math.max(0,a.fiesta-dt);P.br.forEach((b,i)=>{const f=a.fiesta>0?1:0;b.rotation.x=lerp(b.rotation.x,f?-2.1+Math.sin(t*14+i)*.18:0,dt*9);const te=f||!esc?0:Math.max(0,Math.sin(t*15+a.fase*3+i*2.3))*.13;b.an.rotation.x=lerp(b.an.rotation.x,-te,dt*24)});if(a.fiesta>0)P.cu.position.y+=Math.abs(Math.sin(t*9))*.05;
 a.p+=dt/(15+a.i*1.9);if(a.p>=1){a.p=0;a.log.unshift(a.ts[a.k]);a.log.length=Math.min(4,a.log.length);a.k=(a.k+1)%3;const sg={director:2,guionista:4,clon:3,motion:0,publicador:1,analista:2,media:1,comercial:0}[a.id];pedir(a.i,sg,'Recibió trabajo de '+a.n);if(foco===a)ficha(a)}}
function cuadro(ms){requestAnimationFrame(cuadro);const t=ms/1000,dtr=t-ant,dt=Math.min(.05,dtr);ant=t;nf++;
 if(document.hidden)return;if(nf>60&&niv<3){lent=dtr>.034&&dtr<.4?lent+1:Math.max(0,lent-1);if(lent>40)baja()}const k=1-Math.exp(-Math.min(.12,dtr)*(QUIETO?30:3.6));A.t.lerp(D.t,k);A.az=lerp(A.az,D.az,k);A.po=lerp(A.po,D.po,k);A.d=lerp(A.d,D.d,k);
 const fx=foco?(W<760?0:.15):GEN.ox||0,fy=foco?(W<760?-.24:-.03):GEN.oy||0;ofx=lerp(ofx,fx,k);ofy=lerp(ofy,fy,k);cam.setViewOffset(W,H,ofx*W/2,-ofy*H/2,W,H);pon(cam,A);
 EQ.forEach(a=>vive(a,t,dt));mueveBot(dt);pulsos(t);if(nf%2){const a=foco&&nf%4==1?foco:EQ[pt=(pt+1)%8];a.pan.pinta(t+a.i*1.3)}
 if(nf%(niv>1?6:3)===0)R.shadowMap.needsUpdate=true;R.render(S,cam);
 EQ.forEach(a=>{v3.set(POS[a.i][0],.35,POS[a.i][1]+1.15).project(cam);const op=foco?0:1;a.et.style.opacity=op;a.et.style.pointerEvents=op?'':'none';a.et.style.transform=`translate(${(v3.x+1)*W/2}px,${(1-v3.y)*H/2}px) translate(-50%,-50%)`});
 if(foco)$('#fb').style.width=foco.p*100+'%'}
(async()=>{try{await Promise.race([Promise.all([document.fonts.load('700 40px "Space Grotesk"'),document.fonts.load('500 19px Inter')]),new Promise(r=>setTimeout(r,2500))])}catch{}cartel(nom.value);EQ.forEach(a=>a.pan.pinta(3+a.i));S.updateMatrixWorld(true);R.shadowMap.needsUpdate=true;R.render(S,cam);dock(retratos());ajustar();Object.assign(A,{az:GEN.az+.25,po:GEN.po-.12,d:GEN.d*1.25});pend();ver(null);addEventListener('resize',ajustar);addEventListener('pointerdown',()=>tv.play().catch(()=>{}),{once:true});requestAnimationFrame(cuadro);$('#ca').classList.add('no');window.__of={S,cam,niv:()=>niv,A,D,cola,EQ,ver,R,revisar,PEN}})();
