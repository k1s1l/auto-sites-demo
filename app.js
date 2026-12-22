{const $=s=>document.querySelector(s),h1=$('h1'),fit=()=>{h1.style.fontSize='';let s=parseFloat(getComputedStyle(h1).fontSize);while(h1.scrollWidth>h1.clientWidth+1&&s>22)h1.style.fontSize=(s-=2)+'px'};fit();document.fonts.ready.then(fit);addEventListener('resize',fit);const cmp=$('#cmp'),r=$('#rng'),set=()=>cmp.style.setProperty('--x',r.value+'%');r.addEventListener('input',set);set();
const f=$('#frm'),m=$('#msg'),val=n=>f.elements[n].value.trim();
const show=sent=>{m.textContent=(sent?'Нова заявка':'Нова заявка (приклад)')+'\n\n'+val('p')+'\nАвто: '+(val('car')||'Skoda Octavia, 2016')+'\nІм\u02bcя: '+(val('nm')||'Олена')+'\nТелефон: '+(val('ph')||'067 000 00 00')};
f.addEventListener('input',()=>show(false));f.addEventListener('submit',e=>{e.preventDefault();show(true);m.classList.remove('new');void m.offsetWidth;m.classList.add('new');f.querySelector('button').textContent='Готово, дивіться приклад заявки';m.scrollIntoView({block:'center'})});show(false);
document.querySelectorAll('[data-p]').forEach(a=>a.addEventListener('click',()=>{const w=a.dataset.p.toLowerCase().slice(0,5),o=[...f.elements.p];(o.find(i=>i.value.toLowerCase().startsWith(w))||o[o.length-1]).checked=true;show(false)}));
if(window.H){const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Kyiv',weekday:'short',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date()),g=t=>p.find(x=>x.type===t).value,d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),h=+g('hour'),t=H[d];
$('tr[data-d="'+d+'"]').className='now';const open=t&&h>=t[0]&&h<t[1];$('#now').textContent=open?'Відчинено до '+t[1]+':00':'Зараз зачинено';$('#now').nextElementSibling.textContent='Пн–Пт 10–19, субота 11–18, неділя вихідний'}}

/* Intro: dark bay, the car drives in, brakes, lights come on, the wipe runs. render(t) draws any moment in ms. */
{const hero=document.querySelector('.hero'),cmp=document.querySelector('#cmp'),rng=document.querySelector('#rng'),h1=document.querySelector('h1'),END=3500;
const clamp=v=>Math.max(0,Math.min(1,v)),part=(t,a,b)=>clamp((t-a)/(b-a)),out=v=>1-(1-v)**3,io=v=>v<.5?4*v**3:1-(-2*v+2)**3/2,mix=(a,b,v)=>a+(b-a)*v;
const NS='http://www.w3.org/2000/svg',svgs=[...cmp.querySelectorAll('.lay svg')];
let live=false,raf=0,guard=0,start=0,name='',dim,beam,wheels=[],bodies=[],letters=[],stars=[];
const fades=[document.querySelector('nav'),document.querySelector('.say'),document.querySelector('.hint')];
const group=(parent,kids)=>{const g=document.createElementNS(NS,'g');kids[0].before(g);g.append(...kids);return g};
function setup(){live=true;
if(!wheels.length)svgs.forEach(s=>{const w=[...s.children].filter(e=>/^translate/.test(e.getAttribute('transform')||''));w.forEach(g=>wheels.push(group(g,[...g.children].slice(1))));
const body=[...s.children].filter(e=>!w.includes(e)&&e.tagName!=='defs'&&!e.classList.contains('shade')&&!(e.tagName==='g'&&e.hasAttribute('clip-path')&&e===s.lastElementChild));if(body.length)bodies.push(group(s,body));const fx=s.lastElementChild;if(fx.hasAttribute('clip-path'))bodies.push(group(s,[fx]))});
dim=document.createElement('div');dim.className='dim';hero.append(dim);
cmp.insertAdjacentHTML('beforeend','<svg class="beam" viewBox="0 0 1200 420" aria-hidden="true"><defs><linearGradient id="bm" x1="1" x2="0"><stop stop-color="#fff3c9" stop-opacity=".85"/><stop offset="1" stop-color="#fff3c9" stop-opacity="0"/></linearGradient><radialGradient id="gl"><stop stop-color="#fffbe8"/><stop offset=".25" stop-color="#fff3c9" stop-opacity=".8"/><stop offset="1" stop-color="#fff3c9" stop-opacity="0"/></radialGradient><radialGradient id="rd"><stop stop-color="#ff5a4a"/><stop offset="1" stop-color="#ff2a1a" stop-opacity="0"/></radialGradient></defs><path d="M118 246 L-900 120 L-900 400 L84 268Z" fill="url(#bm)"/><circle cx="116" cy="252" r="95" fill="url(#gl)"/><circle class="stop" cx="1098" cy="250" r="110" fill="url(#rd)"/></svg>');beam=cmp.lastElementChild;
name=h1.textContent;h1.setAttribute('aria-label',name);h1.textContent='';
name.split(' ').forEach((w,i)=>{if(i)h1.append(' ');const o=document.createElement('span');o.className='w';o.setAttribute('aria-hidden','true');[...w].forEach(c=>{const s=document.createElement('span');s.textContent=c;o.append(s);letters.push(s)});h1.append(o)});
if(/detail|wash/.test(document.body.className))[[56,20],[80,50],[33,46]].forEach(([x,y])=>{const s=document.createElement('i');s.className='star';s.style.left=x+'%';s.style.top=y+'%';cmp.append(s);stars.push(s)})}
function render(t){if(!live)setup();
const go=out(part(t,0,1350)),x=mix(125,0,go),wide=cmp.clientWidth*x/100;svgs.forEach(s=>s.style.transform=`translateX(${wide}px)`);beam.style.transform=`translateX(${wide}px)`;
wheels.forEach(w=>w.setAttribute('transform',`rotate(${(x*12/74*57.3).toFixed(1)})`));
const brake=part(t,650,1250),b=(t-1250)/1000,tilt=t<650?.5*(1-part(t,0,650)):t<1250?-1.5*Math.sin(brake*Math.PI/2):-1.5*Math.exp(-5*b)*Math.cos(b*15);
bodies.forEach(g=>g.setAttribute('transform',`rotate(${tilt.toFixed(3)} 600 320)`));
const L=[[1520,.35],[1640,.7]];let d=.78;for(const [a,v] of L)if(t>=a)d=v;if(t>=1800)d=.7*(1-part(t,1800,2150));dim.style.opacity=d;
beam.style.opacity=1-part(t,1900,2300);beam.querySelector('.stop').style.opacity=t<650||t>1700?0:1;
letters.forEach((s,i)=>s.style.transform=`translateY(${125*(1-out(part(t,1560+i*Math.min(55,500/letters.length),2060+i*Math.min(55,500/letters.length))))}%)`);
fades.forEach((e,i)=>e.style.opacity=part(t,1750+i*180,2150+i*180));
const wipe=t<2050;cmp.classList.toggle('drive',wipe);rng.value=t<2750?mix(100,6,io(part(t,2050,2750))):mix(6,50,io(part(t,2750,3350)));cmp.style.setProperty('--x',rng.value+'%');
stars.forEach((s,i)=>{const p=part(t,2350+i*170,2900+i*170);s.style.transform=`scale(${Math.sin(p*Math.PI)}) rotate(${p*90}deg)`})}
function finish(){cancelAnimationFrame(raf);clearTimeout(guard);if(!live)return;render(END);live=false;dim.remove();beam.remove();stars.forEach(s=>s.remove());stars=[];letters=[];h1.textContent=name;h1.removeAttribute('aria-label');[...svgs,...fades].forEach(e=>e.removeAttribute('style'));[...wheels,...bodies].forEach(e=>e.removeAttribute('transform'));['pointerdown','keydown','wheel','touchmove'].forEach(e=>removeEventListener(e,finish))}
function play(){finish();render(0);['pointerdown','keydown','wheel','touchmove'].forEach(e=>addEventListener(e,finish,{passive:true}));start=0;
const step=n=>{start=start||n;const t=n-start;if(t>=END)return finish();render(t);raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step);guard=setTimeout(finish,END+2500)}
window.intro={play,at:t=>{cancelAnimationFrame(raf);clearTimeout(guard);render(t)},finish};
if(!location.hash&&scrollY<40&&!matchMedia('(prefers-reduced-motion:reduce)').matches){if(!document.hidden)play();else{render(0);document.addEventListener('visibilitychange',play,{once:true})}}
hero.classList.add('ready')}
