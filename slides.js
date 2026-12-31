/* Slide decks you can click through on the page: big gold arrows, a counter, swipe, arrow keys and a full-size view. */
(()=>{
const DECKS={gear:[9,16/9],uniguessr:[7,16/9],doritos:[16,16/9],telus:[73,16/9],printoxe:[26,16/9],ea:[5,16/9],msft:[20,4/3],tfii:[32,4/3],mcd:[23,4/3],shak:[23,4/3],yum:[23,4/3],cambricon:[16,612/792],lundin:[13,612/792],portfolio:[39,595/842]};
const css=`
.deck{position:relative;display:flex;flex-direction:column;gap:10px;min-width:0}
.deck-stage{position:relative;overflow:hidden;border-radius:10px;background:#0B1D40;aspect-ratio:var(--box,16/9);cursor:zoom-in;touch-action:pan-y pinch-zoom;outline-offset:4px;box-shadow:0 1px 0 var(--hair,transparent),0 12px 22px -14px rgba(11,29,64,.45);user-select:none;-webkit-user-select:none}
.deck-stage img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;-webkit-user-drag:none}
.deck-bar{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;align-items:center;gap:10px}
.deck-b{appearance:none;border:0;padding:0;width:48px;height:48px;border-radius:50%;background:var(--papaya,#D99E1E);color:#0B1D40;display:grid;place-items:center;cursor:pointer;flex:none;transition:transform 140ms ease,background-color 160ms ease,opacity 160ms ease;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.deck-b svg{width:20px;height:20px;display:block}
.deck-b:disabled{opacity:.3;cursor:default}
.deck-b:focus-visible,.deck-stage:focus-visible{outline:3px solid #1F4FA3;outline-offset:3px}
@media (hover:hover) and (pointer:fine){.deck-b:not(:disabled):hover{background:#E9B437}}
.deck-b:not(:disabled):active{transform:scale(.93)}
.deck-n{font:500 .82rem/1.2 var(--mono,monospace);font-variant-numeric:tabular-nums;min-width:0}
.deck-n i{display:block;height:4px;border-radius:4px;background:color-mix(in srgb,currentColor 16%,transparent);margin-top:8px;overflow:hidden}
.deck-n i::after{content:"";display:block;height:100%;width:calc(var(--p,0)*100%);background:currentColor;border-radius:4px;transition:width 200ms ease}
.deck-full{height:48px;padding:0 14px;border:0;border-radius:999px;background:var(--papaya,#D99E1E);color:#0B1D40;font:800 .74rem/1 var(--sans,sans-serif);letter-spacing:.06em;text-transform:uppercase;display:inline-flex;align-items:center;gap:8px;cursor:pointer}
.deck-full svg{width:14px;height:14px}
.dv{border:0;padding:0;margin:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;background:#0B1D40;color:#F6EDD8;overflow:hidden}
.dv[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto}
.dv::backdrop{background:#0B1D40}
.dv-top{display:flex;align-items:center;gap:12px;padding:12px 16px}
.dv-top b{font:600 1.05rem/1.2 var(--sans,sans-serif);flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dv-top a{color:#F6EDD8;font:600 .85rem/1 var(--sans,sans-serif);padding:14px 6px;text-underline-offset:4px;white-space:nowrap}
.dv .deck-stage{border-radius:0;aspect-ratio:auto;height:100%;box-shadow:none;cursor:pointer}
.dv .deck-bar{padding:12px 16px calc(12px + env(safe-area-inset-bottom));grid-template-columns:auto minmax(0,420px) auto;justify-content:center;gap:18px}
.dv .deck-b,.dv .deck-full{--papaya:#E2AC34}
`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));
const ico=d=>`<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const L=ico('M12.5 4 6.5 10l6 6'),R=ico('M7.5 4l6 6-6 6'),X=ico('M4.5 4.5l11 11M15.5 4.5l-11 11'),F=ico('M12 3h5v5M17 3l-6 6M8 17H3v-5M3 17l6-6');
const btn=(c,h,l)=>{const b=document.createElement('button');b.type='button';b.className=c;b.innerHTML=h;b.setAttribute('aria-label',l);return b;};
const src=(id,i)=>`slides/${id}/${i}.webp`;
const word=id=>DECKS[id][1]<1?'Page':'Slide';

/* one player: a stage plus a bar. Used in the cards and in the full-size view. */
function player(tap){
  const stage=document.createElement('div');stage.className='deck-stage';
  const img=new Image();img.decoding='async';img.draggable=false;stage.appendChild(img);
  const bar=document.createElement('div');bar.className='deck-bar';
  const prev=btn('deck-b',L,'Previous slide'),next=btn('deck-b',R,'Next slide'),n=document.createElement('div');
  n.className='deck-n';n.setAttribute('aria-live','polite');const t=document.createElement('span'),p=document.createElement('i');n.append(t,p);
  bar.append(prev,n,next);
  const s={stage,bar,img,id:null,i:1,title:'',
    set(id,i,title){s.id=id;s.title=title;s.go(i);},
    go(i,user){const N=DECKS[s.id][0];s.i=i=Math.max(1,Math.min(N,i));img.src=src(s.id,i);img.alt=`${s.title}, ${word(s.id).toLowerCase()} ${i} of ${N}`;
      t.textContent=`${word(s.id)} ${i} / ${N}`;p.style.setProperty('--p',i/N);prev.disabled=i===1;next.disabled=i===N;
      if(user)for(const k of [i+1,i+2,i-1])if(k>0&&k<=N)new Image().src=src(s.id,k);}};
  prev.onclick=()=>s.go(s.i-1,1);next.onclick=()=>s.go(s.i+1,1);
  let x0=null,y0=0,swiped=false;
  stage.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;swiped=false;});
  stage.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.2){swiped=true;s.go(s.i+(dx<0?1:-1),1);}});
  stage.addEventListener('pointercancel',()=>{x0=null;});
  stage.addEventListener('click',e=>{if(swiped){swiped=false;return;}tap(s,e);});
  s.key=e=>{if(e.key==='ArrowRight'){s.go(s.i+1,1);e.preventDefault();}else if(e.key==='ArrowLeft'){s.go(s.i-1,1);e.preventDefault();}};
  return s;
}

let dv,big,ttl,pdf,from;
function open(id,title,href,i,back){
  if(!dv){dv=document.createElement('dialog');dv.className='dv';const top=document.createElement('div');top.className='dv-top';
    ttl=document.createElement('b');pdf=document.createElement('a');pdf.target='_blank';pdf.rel='noopener';pdf.textContent='Open PDF';const x=btn('deck-b',X,'Close');x.onclick=()=>dv.close();
    big=player((s,e)=>{const r=s.stage.getBoundingClientRect();s.go(s.i+(e.clientX-r.left<r.width*.35?-1:1),1);});
    top.append(ttl,pdf,x);dv.append(top,big.stage,big.bar);dv.addEventListener('keydown',big.key);
    dv.addEventListener('close',()=>{document.documentElement.style.overflow='';if(from)from.go(big.i);});document.body.appendChild(dv);}
  from=back||null;ttl.textContent=title;dv.setAttribute('aria-label',title);pdf.href=href;big.set(id,i||1,title);big.go(big.i,1);document.documentElement.style.overflow='hidden';dv.showModal();big.bar.lastChild.focus({preventScroll:true});
}

/* put a click-through deck inside el */
function mount(el,{id,title,href}){
  const s=player(()=>full());const full=()=>open(id,title,href,s.i,s);
  el.classList.add('deck');el.setAttribute('role','group');el.setAttribute('aria-label',title+' slides');
  s.stage.style.setProperty('--box',Math.max(4/3,DECKS[id][1]));s.img.loading='lazy';
  const f=btn('deck-full',F+'<span>Full size</span>','See '+title+' full size');f.onclick=e=>{e.stopPropagation();full();};
  s.bar.appendChild(f);el.addEventListener('keydown',s.key);el.append(s.stage,s.bar);s.set(id,1,title);
  /* get slide 2 ready as soon as the deck is on screen, so the first click is instant */
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();if(DECKS[id][0]>1)new Image().src=src(id,2);}}).observe(el);
  return s;
}
window.SlideDecks={mount,open};
document.querySelectorAll('[data-deck]').forEach(el=>{
  if(el.tagName==='A')el.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();open(el.dataset.deck,el.dataset.title,el.getAttribute('href'));});
  else mount(el,{id:el.dataset.deck,title:el.dataset.title,href:el.dataset.pdf});});
})();
