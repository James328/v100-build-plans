{
const P={
  grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  list:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h4"/>',
  sliders:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  cpu:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  gauge:'<path d="M4.5 18a9 9 0 1 1 15 0"/><path d="M12 14l4-5"/><circle cx="12" cy="14" r="1.5"/>',
  bench:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  alert:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
  check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  up:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  drop:'<path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
  scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  fan:'<circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 1-7 4-7s3 4-2 7.5M14 12c4 0 7 1 7 4s-4 3-7.5-2M12 14c0 4-1 7-4 7s-3-4 2-7.5M10 12c-4 0-7-1-7-4s4-3 7.5 2"/>',
  wind:'<path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8"/>',
  wrench:'<path d="M14.5 6.5a4 4 0 0 0 5 5L21 13l-8 8-3-3 6.5-6.5M14.5 6.5L13 5a4 4 0 0 1 5-2l-2.5 2.5 1 2 2 1L21 6a4 4 0 0 1-2 5"/><path d="M10 18l-4 4-3-3 4-4"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  paste:'<path d="M8 3h8v4l-2 2v4h-4V9L8 7z"/><path d="M10 13c0 3-4 3-4 6a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2c0-3-4-3-4-6"/>',
  torque:'<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M20 4v5h-5"/><circle cx="12" cy="12" r="2"/>',
  flame:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-6 1-9z"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2"/>',
  gpu:'<rect x="2" y="6" width="20" height="11" rx="1.5"/><circle cx="9" cy="11.5" r="3"/><path d="M15 9.5h4M15 12h4M15 14.5h4M5 17v3M8 17v3M11 17v3"/>',
  db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
  doc:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>',
  flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  box:'<path d="M12 3l9 4.5v9L12 21l-9-4.5v-9z"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9"/>',
  home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
  compare:'<rect x="3" y="4" width="7" height="16" rx="1"/><rect x="14" y="4" width="7" height="16" rx="1"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  split:'<path d="M6 3v6a6 6 0 0 0 6 6h0a6 6 0 0 1 6 6M18 3v6"/><circle cx="6" cy="3" r="1"/><circle cx="18" cy="3" r="1"/>'
};
const ico=(k,c)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${c?` class="${c}"`:''}>${P[k]||P.doc}</svg>`;
/* section id → icon */
const ID={layout:'grid',diagram:'grid',cutaway:'eye',parts:'list',summary:'list',stack:'layers',tune:'sliders',tuning:'sliders',
  engines:'cpu',perf:'gauge',bench:'bench',limits:'alert',risks:'alert',verify:'check',imprint:'check',check:'check',review:'split',
  upgrades:'up',next:'flag',phases:'route',sources:'book',loop:'drop',cooling:'drop',why:'scale',options:'compare',decide:'scale',
  rad:'fan',airflow:'wind',printed:'box',tools:'wrench',handling:'shield',paste:'paste',torque:'torque',burnin:'flame',maint:'cal',
  p40:'gpu',embeddings:'db',memory:'db',secure:'lock',links:'link',context:'chat',map:'map',workflow:'route'};
/* fallback by heading words, for sections without an id */
const TX=[[/plan|pick/i,'route'],[/side by side|compare/i,'compare'],[/source/i,'book'],[/cost|price|budget/i,'list'],[/temp|heat|cool/i,'fan']];
const pick=(id,t)=>ID[id]||(TX.find(([r])=>r.test(t))||[])[1]||'doc';

/* section titles */
for(const h of document.querySelectorAll('main h2, section h2, footer h2, .band h2')){
  if(h.closest('.strip')||h.classList.contains('ic'))continue;
  const s=h.closest('[id]');
  const k=pick(s?s.id:'',h.textContent);
  h.classList.add('ic');
  h.insertAdjacentHTML('afterbegin',`<span class="ict">${ico(k)}</span>`);
}
/* section pills */
for(const a of document.querySelectorAll('.nav a[href^="#"]')){
  const id=a.getAttribute('href').slice(1);
  a.insertAdjacentHTML('afterbegin',ico(pick(id,a.textContent)));
}
/* logo */
const home=document.querySelector('.site .home');
if(home)home.insertAdjacentHTML('afterbegin',ico('cpu','chip'));
/* cooling switch */
for(const a of document.querySelectorAll('.cswitch a')){
  const air=/heatsinks/.test(a.getAttribute('href'));
  const b=a.innerHTML;
  a.innerHTML=`<span class="ci${air?'':' drop'}">${ico(air?'fan':'drop')}</span><span class="ct">${b}</span>`;
}
/* overview plan tags */
document.querySelectorAll('.plan .tag').forEach((t,i)=>t.insertAdjacentHTML('afterbegin',ico(i?'up':'box')));
}
{
/* keep jump targets clear of the sticky section bar, and mark it when pinned */
const n=document.querySelector('.nav');
if(n){
  const fit=()=>{document.documentElement.style.scrollPaddingTop=(n.offsetHeight+12)+'px'};
  const ro=new ResizeObserver(fit);ro.observe(n);fit();
  const s=document.createElement('div');s.style.cssText='height:1px;margin-bottom:-1px';n.before(s);
  const io=new IntersectionObserver(([e])=>n.classList.toggle('stuck',!e.isIntersecting&&e.boundingClientRect.top<0));io.observe(s);
}
}
{
/* section bar highlight: the last section whose top has passed the bar; last one at page end; tapped one at once */
const n=document.querySelector('.nav');
if(n){
  const ls=[...n.querySelectorAll('a[href^="#"]')];
  const secs=ls.map(a=>[a,document.getElementById(a.getAttribute('href').slice(1))]).filter(([,s])=>s);
  let cur=null,hold=0,clicked=null,clickY=0;
  const set=a=>{
    if(a===cur)return;cur=a;
    ls.forEach(x=>x.classList.toggle('on',x===a));
    if(a&&n.scrollWidth>n.clientWidth){
      const l=a.offsetLeft-n.offsetLeft,r=l+a.offsetWidth;
      if(l<n.scrollLeft+16||r>n.scrollLeft+n.clientWidth-16)n.scrollTo({left:l-n.clientWidth/2+a.offsetWidth/2,behavior:'smooth'});
    }
  };
  const pick=()=>{
    if(Date.now()<hold)return;
    const line=n.getBoundingClientRect().bottom+24;
    let a=null;
    for(const [l,s] of secs){if(s.getBoundingClientRect().top<=line)a=l;else break}
    if(clicked&&Math.abs(scrollY-clickY)>60)clicked=null;
    if(clicked){set(clicked);return}
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4&&secs.length){
      const last=secs[secs.length-1];if(last[1].getBoundingClientRect().top<innerHeight)a=last[0];
    }
    set(a);
  };
  let raf=0;addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;pick()})},{passive:true});
  addEventListener('resize',pick);
  ls.forEach(a=>a.addEventListener('click',()=>{set(a);clicked=a;hold=Date.now()+700;setTimeout(()=>{clickY=scrollY;hold=0;pick()},750)}));
  pick();
}
}
{
/* lightbox: links to images open in a modal instead of a new page */
const IMG=/\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i;
const links=[...document.querySelectorAll('a[href]')].filter(a=>IMG.test(a.getAttribute('href'))&&a.querySelector('img'));
if(links.length){
  const css=document.createElement('style');
  css.textContent=`
.lb{border:0;padding:0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:transparent;color:#e6eaf6;overflow:hidden}
.lb::backdrop{background:rgba(6,8,14,.88)}
.lb[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto}
.lb .bar{display:flex;align-items:center;gap:8px;padding:10px max(14px,env(safe-area-inset-right)) 10px max(14px,env(safe-area-inset-left))}
.lb .cnt{font:500 14px Inter,system-ui,sans-serif;color:#9ba4bc;margin-inline-end:auto}
.lb button{font:600 14px Inter,system-ui,sans-serif;min-width:44px;min-height:44px;padding:0 12px;border:1px solid #33405f;border-radius:8px;background:#121a35;color:#e6eaf6;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}
.lb button:hover{background:#1240e0;border-color:#1240e0}
.lb button:focus-visible{outline:2px solid #86a2ff;outline-offset:2px}
.lb .x{font-size:24px;line-height:1}
.lb .stage{position:relative;overflow:auto;display:grid;place-items:center;padding:0 12px;overscroll-behavior:contain}
.lb .stage img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;background:#fff;border-radius:4px;box-shadow:0 10px 40px rgba(0,0,0,.5);cursor:zoom-in}
.lb.zoom .stage{place-items:start}
.lb.zoom .stage img{max-width:none;max-height:none;cursor:zoom-out}
.lb .nav2{position:absolute;top:50%;transform:translateY(-50%);width:48px;height:64px;font-size:28px;opacity:.85}
.lb .prev{left:max(8px,env(safe-area-inset-left))}.lb .next{right:max(8px,env(safe-area-inset-right))}
.lb.zoom .nav2,.lb.single .nav2{display:none}
.lb .cap{padding:10px 16px max(14px,env(safe-area-inset-bottom));font:15px/1.45 Inter,system-ui,sans-serif;color:#c9d2ec;text-align:center;max-width:90ch;margin:0 auto}
@media(max-width:600px){.lb .nav2{display:none}.lb .zl{display:none}}
@media (prefers-reduced-motion:no-preference){.lb[open] .stage img{animation:lbin .18s ease-out}@keyframes lbin{from{opacity:0;transform:scale(.97)}}}`;
  document.head.appendChild(css);
  const d=document.createElement('dialog');
  d.className='lb';d.setAttribute('aria-label','Image viewer');
  d.innerHTML=`<div class="bar"><span class="cnt" aria-live="polite"></span>
<button type="button" class="zl" aria-pressed="false">Zoom</button>
<a class="open" target="_blank" rel="noopener" style="display:none"></a>
<button type="button" class="x" aria-label="Close">×</button></div>
<div class="stage"><button type="button" class="nav2 prev" aria-label="Previous image">‹</button><img alt=""><button type="button" class="nav2 next" aria-label="Next image">›</button></div>
<p class="cap"></p>`;
  document.body.appendChild(d);
  const im=d.querySelector('.stage img'),cap=d.querySelector('.cap'),cnt=d.querySelector('.cnt'),zb=d.querySelector('.zl'),stage=d.querySelector('.stage');
  let i=0;
  const setZoom=z=>{d.classList.toggle('zoom',z);zb.setAttribute('aria-pressed',z);zb.textContent=z?'Fit':'Zoom';if(!z)stage.scrollTo(0,0)};
  const show=n=>{
    i=(n+links.length)%links.length;const a=links[i],t=a.querySelector('img');
    setZoom(false);
    im.src=a.getAttribute('href');im.alt=t.alt||'';
    const fc=a.closest('figure')?.querySelector('figcaption');
    cap.textContent=(fc?fc.textContent:t.alt||'').replace(/\s*Select to open full size\.?/i,'');
    cnt.textContent=links.length>1?`${i+1} / ${links.length}`:'';
  };
  d.classList.toggle('single',links.length<2);
  links.forEach((a,n)=>a.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0)return;
    e.preventDefault();show(n);
    try{d.showModal()}catch(err){d.setAttribute('open','')}
    d.querySelector('.x').focus();
  }));
  const close=()=>{d.close?d.close():d.removeAttribute('open')};
  d.querySelector('.x').addEventListener('click',close);
  d.querySelector('.prev').addEventListener('click',e=>{e.stopPropagation();show(i-1)});
  d.querySelector('.next').addEventListener('click',e=>{e.stopPropagation();show(i+1)});
  zb.addEventListener('click',()=>setZoom(!d.classList.contains('zoom')));
  im.addEventListener('click',e=>{e.stopPropagation();setZoom(!d.classList.contains('zoom'))});
  /* click on the dark area (not the image or controls) closes */
  d.addEventListener('click',e=>{if(e.target===d||e.target===stage||e.target.classList.contains('cap')||e.target.classList.contains('bar'))close()});
  d.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'&&!d.classList.contains('zoom')){e.preventDefault();show(i+1)}
    else if(e.key==='ArrowLeft'&&!d.classList.contains('zoom')){e.preventDefault();show(i-1)}
  });
  d.addEventListener('close',()=>{im.removeAttribute('src');links[i]?.focus({preventScroll:true})});
  /* swipe on phones */
  let sx=null;
  stage.addEventListener('touchstart',e=>{sx=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
  stage.addEventListener('touchend',e=>{if(sx==null||d.classList.contains('zoom'))return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>60)show(i+(dx<0?1:-1));sx=null},{passive:true});
}
}
