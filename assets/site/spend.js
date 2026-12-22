/* Spend attribution: gauges talk to pools, sortable workflows, a line you can drag */
(function(){const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],usd=n=>'$'+Math.round(n).toLocaleString('en-US');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
// gauges: tooltip on hover, click opens that team's pool
const tip=$('.ttip'),tide=$('.tide');
$$('.tg').forEach(g=>{const show=()=>{const r=$('.gl',g).getBoundingClientRect(),t=tide.getBoundingClientRect();tip.textContent=`${g.dataset.p}% of a ${usd(g.dataset.b)} budget`;tip.style.left=Math.max(0,Math.min(t.width-tip.offsetWidth,r.left-t.left+r.width/2-tip.offsetWidth/2))+'px';tip.style.top=(r.top-t.top-46)+'px';tip.classList.add('on')},hide=()=>tip.classList.remove('on');
  g.addEventListener('mouseenter',show);g.addEventListener('mouseleave',hide);g.addEventListener('focus',()=>{if(g.matches(':focus-visible'))show()});g.addEventListener('blur',hide);
  const go=()=>{hide();pick(g.dataset.t);$('#pools').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})};g.addEventListener('click',go);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
// numbers count up with the water
const nums=$$('.tl-r span');if(!RM){const T=nums.map(n=>+n.dataset.v);const run=()=>{const t0=performance.now();(function f(t){const k=1-Math.pow(1-Math.min(1,(t-t0)/2000),3);nums.forEach((n,i)=>n.textContent=usd(T[i]*k));if(k<1)requestAnimationFrame(f)})(t0)};
  const h=document.documentElement;if(h.classList.contains('ready'))run();else new MutationObserver((m,o)=>{if(h.classList.contains('ready')){o.disconnect();run()}}).observe(h,{attributes:true,attributeFilter:['class']})}
// pools: hover previews a team, click dives in, click again goes one level deeper
const DATA=JSON.parse($('#pool-data').textContent),sec=$('#pools'),stage=$('.pbox'),p0=$('.p0'),pd=$('.pd'),pp=$('.pp'),pools=$$('.pool'),rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const hash=t=>[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))%2147483646,7)+1;
pools.forEach((p,pi)=>{const R=rng(pi*77+13);const n=+p.dataset.n;let h='';
  for(let k=0;k<n+6;k++){const up=k>=n,z=up?1.6+R()*1.6:3.4+R()*2.6,a=up?20+R()*60:18+R()*64,y=up?12+R()*18:67+R()*14;h+=`<i class="bbl" style="left:${a}%;top:${y}%;width:${z}%;height:${z}%;--dx:${(R()*10-5).toFixed(1)}px;animation-delay:${(-R()*6).toFixed(1)}s;opacity:${up?.5:1}"></i>`}
  p.insertAdjacentHTML('beforeend',h);p.addEventListener('mouseenter',()=>prev(p.dataset.t));p.addEventListener('focus',()=>prev(p.dataset.t));p.addEventListener('click',()=>dive(p.dataset.t))});
function prev(t){if(stack.length||pd.dataset.t===t)return;pd.dataset.t=t;pools.forEach(p=>p.classList.toggle('cur',p.dataset.t===t));const k=DATA[t].kids,top=k.filter(x=>x.parts.length).slice(0,3);pd.classList.remove('sw');void pd.offsetWidth;pd.classList.add('sw');
  pd.innerHTML=`<h3>${t} · ${k.length>1?'top 3':'one name'}</h3>`+top.map(r=>`<div><b>${r.n}</b><span>${r.tool}</span><em>${usd(r.v)}</em></div>`).join('')+`<p>${k.length>1?'Open the pool to see how it happens.':'One agent runs all of it. Open the pool to see where.'}</p>`}
// --- camera
let stack=[],busy=false;const EASE='cubic-bezier(.62,.02,.2,1)',MS=RM?0:950;
const box=el=>{const r=el.getBoundingClientRect(),s=stage.getBoundingClientRect();return {x:r.left-s.left,y:r.top-s.top,w:r.width}};
const layer=()=>stack.length?stack.at(-1).el:p0;
function fly(from,lens,src,back){const b=box(from),f=box(lens),s=box(src),K=f.w/s.w,o={duration:MS,easing:EASE,fill:'both',direction:back?'reverse':'normal'};
  const A=lens.animate([{transform:`translate(${s.x-f.x}px,${s.y-f.y}px) scale(${1/K})`,opacity:0},{opacity:1,offset:.35},{transform:'none',opacity:1}],o);
  const B=from.animate([{transform:'none',opacity:1},{opacity:0,offset:.6},{transform:`translate(${f.x-b.x-K*(s.x-b.x)}px,${f.y-b.y-K*(s.y-b.y)}px) scale(${K})`,opacity:0}],o);return Promise.all([A.finished,B.finished]).then(()=>{A.cancel();B.cancel()})}
function lensFor(kids,deep){const l=document.createElement('div');l.className='lens';const R=rng(hash(kids[0].n));let h='';for(let i=0;i<9;i++){const z=1+R()*1.4,a=R()*6.28,d=30+R()*13;h+=`<i class="bbl amb" style="left:${50+Math.cos(a)*d}%;top:${50+Math.sin(a)*d}%;width:${z}%;height:${z}%;--dx:${(R()*12-6).toFixed(1)}px;animation-delay:${(-R()*7).toFixed(1)}s"></i>`}
  l.innerHTML=h+kids.map((k,i)=>{const go=deep&&k.parts.length,T=go?'button type="button"':'div';return `<${T} class="mb${k.d<27?' sm':''}" data-i="${i}" style="--x:${k.x};--y:${k.y};--d:${k.d};--f:${k.f};--w:${(-R()*7).toFixed(1)}s"${go?` aria-label="Look inside ${k.n}, ${usd(k.v)}"`:''}><b>${k.n}</b><span>${usd(k.v)}</span>${k.tool&&k.parts.length?`<small>${k.tool}</small>`:''}</${go?'button':'div'}>`}).join('');
  $$('button.mb',l).forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const k=kids[b.dataset.i];enter(b,{t:stack[0].t,who:k})}));return l}
function enter(src,st){if(busy)return;busy=true;const from=layer(),d=DATA[st.t],one=d.kids.length===1;st.src=src;st.el=lensFor(st.who?st.who.parts:one?d.kids[0].parts:d.kids,!st.who&&!one);sec.classList.add('zoomed');stage.classList.add('busy');stage.appendChild(st.el);panel(st);
  const p=fly(from,st.el,src,false);stack.push(st);p.then(()=>{from.classList.add('off');from.inert=true;busy=false;stage.classList.remove('busy')})}
function out(n=1){if(busy||!stack.length)return;busy=true;const st=stack.pop();while(--n>0&&stack.length){const m=stack.pop();m.el.remove();st.src=m.src}const to=layer();to.classList.remove('off');to.inert=false;stage.classList.add('busy');if(stack.length)panel(stack.at(-1));else{sec.classList.remove('zoomed');pp.hidden=true}
  fly(to,st.el,st.src,true).then(()=>{st.el.remove();busy=false;stage.classList.remove('busy');if(kb)st.src.focus({preventScroll:true})})}
function dive(t){const p=pools.find(x=>x.dataset.t===t);if(stack.length)return;prev(t);enter(p,{t});setTimeout(()=>{const r=stack[0].el,h=r.offsetHeight,y=stage.getBoundingClientRect().top+r.offsetTop,m=innerWidth<=980?18:Math.max(12,(innerHeight-h)/2);if(innerWidth<=980||y<0||y+h>innerHeight)scrollBy({top:y-m,behavior:RM?'auto':'smooth'})},60)}
function pick(t){const go=()=>dive(t);if(stack.length){out(9);setTimeout(go,MS+80)}else setTimeout(go,RM?0:650)}
let kb=false;addEventListener('keydown',e=>{kb=true;if(e.key==='Escape'&&stack.length)out()});addEventListener('pointerdown',()=>kb=false);
stage.addEventListener('click',e=>{if(stack.length&&!e.target.closest('.lens'))out()});
// --- the story next to the lens
const DAY=['Tue','Wed','Thu','Fri','Sat','Sun','Mon'];
function daily(k){const R=rng(hash(k.n));const w=[...Array(22)].map((_,i)=>{const we=i%7===4||i%7===5;return (k.ag?(we?.62:1):(we?.06:1))*(.62+R()*.76)}),s=w.reduce((a,b)=>a+b);return w.map(x=>x/s*k.v)}
const add=(a,b)=>a.map((x,i)=>x+b[i]);
function split(list){const m={};list.forEach(([n,v])=>m[n]=(m[n]||0)+v);return Object.entries(m).sort((a,b)=>b[1]-a[1])}
function panel(st){const d=DATA[st.t],w=st.who,one=!w&&d.kids.length===1?d.kids[0]:null,ks=w?[w]:d.kids,v=w?w.v:d.v,q=ks.reduce((a,k)=>a+k.q,0),dd=ks.map(daily).reduce(add),mx=Math.max(...dd),pk=dd.indexOf(mx),per=v/q;
  const rows=split(ks.flatMap(k=>k.m.map(([m,s])=>[m,s*k.v])));const lab=i=>`${DAY[i%7]} ${i+1} Dec · ${usd(dd[i])}`;
  const line=w?`${w.ag?'An agent in':'On'} ${w.ag?st.t:w.tool+', in '+st.t}. ${q.toLocaleString('en-US')} requests at about $${per<.1?per.toFixed(3):per.toFixed(2)} each. ${w.parts.length>1?`${w.parts[0].n} is ${Math.round(w.parts[0].v/v*100)}% of it.`:`All of it is ${w.parts[0].n}.`}`
   :one?`${one.n} runs all of it: ${q.toLocaleString('en-US')} requests at about $${per.toFixed(3)} each, from ${one.parts.length} ${st.t==='CX'?'queues':'repos'}.`
   :`${Math.round(d.v/d.b*100)}% of a ${usd(d.b)} budget, across ${q.toLocaleString('en-US')} requests. ${d.kids[0].n} spends the most.`;
  pp.hidden=false;pp.classList.remove('sw');void pp.offsetWidth;pp.classList.add('sw');
  pp.innerHTML=`<div class="crumbs"><button type="button" class="bk" data-o="${w?2:1}">All teams</button>${w?`<span>/</span><button type="button" data-o="1">${st.t}</button>`:''}</div><h3>${w?w.n:st.t}<span>${usd(v)}</span></h3><p class="p">${line}</p>
  <div class="days"><div class="dh"><span>DAY BY DAY</span><b>Peak ${lab(pk)}</b></div><div class="db">${dd.map((x,i)=>`<i class="${i%7===4||i%7===5?'we':''}" style="--v:${(x/mx*100).toFixed(1)};--i:${i}" data-l="${lab(i)}"></i>`).join('')}</div><div class="dl"><span>1 DEC</span><span>22 DEC</span></div></div>
  <div class="sp2">${rows.slice(0,4).map(([n,x])=>`<div><b>${n}</b><em>${usd(x)}</em><u style="--v:${(x/v*100).toFixed(1)}"></u></div>`).join('')}</div>`;
  const hd=$('.dh b',pp),pt=hd.textContent;$$('.db i',pp).forEach(i=>{i.addEventListener('pointerenter',()=>hd.textContent=i.dataset.l);i.addEventListener('pointerleave',()=>hd.textContent=pt)});
  $$('.crumbs button',pp).forEach(b=>b.addEventListener('click',()=>out(+b.dataset.o)));if(kb)$('.bk',pp).focus({preventScroll:true})}
prev('Platform');
// workflows: sort, rows glide to their new place
const wf=$('.wf'),rows=$$('.wr[data-c]');function sort(k){$$('[data-sort]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sort===k));const old=new Map(rows.map(r=>[r,r.getBoundingClientRect().top]));rows.sort((a,b)=>b.dataset[k]-a.dataset[k]).forEach(r=>wf.appendChild(r));
  if(!RM)rows.forEach(r=>{const d=old.get(r)-r.getBoundingClientRect().top;if(d)r.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:600,easing:'cubic-bezier(.22,.8,.24,1)'})})}
$$('[data-sort]').forEach(b=>b.addEventListener('click',()=>sort(b.dataset.sort)));
// draw a line on the glass
const S=9120,Y0=224,PX=157/S,svg=$('.lg svg'),L=$('.lh');let lim=11400;const MIN=2500,MAX=12000;
function set(v){lim=Math.max(MIN,Math.min(MAX,Math.round(v/100)*100));L.setAttribute('transform',`translate(0 ${(Y0-lim*PX).toFixed(1)})`);const p=Math.round(S/lim*100);L.setAttribute('aria-valuenow',lim);L.setAttribute('aria-valuetext',usd(lim));$('#lim').textContent=`${usd(S)} of ${usd(lim)}`;$('#slk').textContent=p>100?`Growth crossed its December line by ${usd(S-lim)}.`:p===100?'Growth just reached its December line.':`Growth is at ${p}% of its December line.`}
const at=e=>{const m=svg.getScreenCTM().inverse(),pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return (Y0-pt.y)/PX};
L.addEventListener('pointerdown',e=>{L.setPointerCapture(e.pointerId);L.classList.add('dr');e.preventDefault();L.focus({preventScroll:true})});L.addEventListener('pointermove',e=>{if(L.classList.contains('dr'))set(at(e))});['pointerup','pointercancel'].forEach(n=>L.addEventListener(n,()=>L.classList.remove('dr')));
L.addEventListener('keydown',e=>{const d={ArrowUp:100,ArrowRight:100,ArrowDown:-100,ArrowLeft:-100,PageUp:1000,PageDown:-1000}[e.key];if(d){e.preventDefault();set(lim+d)}});
})();
