/* Spend attribution: gauges talk to pools, sortable workflows, a line you can drag */
(function(){const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],usd=n=>'$'+Math.round(n).toLocaleString('en-US');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
// gauges: tooltip on hover, click opens that team's pool
const tip=$('.ttip'),tide=$('.tide');
$$('.tg').forEach(g=>{const show=()=>{const r=$('.gl',g).getBoundingClientRect(),t=tide.getBoundingClientRect();tip.textContent=`${g.dataset.p}% of a ${usd(g.dataset.b)} budget`;tip.style.left=Math.max(0,Math.min(t.width-tip.offsetWidth,r.left-t.left+r.width/2-tip.offsetWidth/2))+'px';tip.style.top=(r.top-t.top-46)+'px';tip.classList.add('on')},hide=()=>tip.classList.remove('on');
  g.addEventListener('mouseenter',show);g.addEventListener('mouseleave',hide);g.addEventListener('focus',()=>{if(g.matches(':focus-visible'))show()});g.addEventListener('blur',hide);
  const go=()=>{hide();if(HC())return spHero.to(g.dataset.t);pick(g.dataset.t);toPools()};g.addEventListener('click',go);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
// numbers count up with the water
const nums=$$('.tl-r span');if(!RM){const T=nums.map(n=>+n.dataset.v);const run=()=>{const t0=performance.now();(function f(t){const k=1-Math.pow(1-Math.min(1,(t-t0)/2000),3);nums.forEach((n,i)=>n.textContent=usd(T[i]*k));if(k<1)requestAnimationFrame(f)})(t0)};
  const h=document.documentElement;if(h.classList.contains('ready'))run();else new MutationObserver((m,o)=>{if(h.classList.contains('ready')){o.disconnect();run()}}).observe(h,{attributes:true,attributeFilter:['class']})}
// pools: hover previews a team, click dives in, click again goes one level deeper
const DATA=JSON.parse($('#pool-data').textContent),sec=$('#pools'),stage=$('.pbox'),p0=$('.p0'),pd=$('.pd'),pp=$('.pp'),pools=$$('.pool'),rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const hash=t=>[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))%2147483646,7)+1;
pools.forEach((p,pi)=>{const R=rng(pi*77+13);const n=+p.dataset.n;let h='';
  for(let k=0;k<n+6;k++){const up=k>=n,z=up?1.6+R()*1.6:3.4+R()*2.6,a=up?20+R()*60:18+R()*64,y=up?12+R()*18:67+R()*14;h+=`<i class="bbl" style="left:${a}%;top:${y}%;width:${z}%;height:${z}%;--dx:${(R()*10-5).toFixed(1)}px;animation-delay:${(-R()*6).toFixed(1)}s;opacity:${up?.5:1};--k:${(1+z*.35).toFixed(2)}"></i>`}
  p.style.setProperty('--fw',(-pi*1.7)+'s');p.insertAdjacentHTML('beforeend',h);p.addEventListener('mouseenter',()=>prev(p.dataset.t));p.addEventListener('focus',()=>prev(p.dataset.t));p.addEventListener('click',()=>dive(p.dataset.t))});
function prev(t){if(stack.length||pd.dataset.t===t)return;pd.dataset.t=t;const k=DATA[t].kids,top=k.filter(x=>x.parts.length).slice(0,3);pd.classList.remove('sw');void pd.offsetWidth;pd.classList.add('sw');
  pd.innerHTML=`<h3>${t} · ${k.length>1?'top 3':'one name'}</h3>`+top.map(r=>`<div><b>${r.n}</b><span>${r.tool}</span><em>${usd(r.v)}</em></div>`).join('')+`<p>${k.length>1?'Open the pool to see how it happens.':'One agent runs all of it. Open the pool to see where.'}</p>`}
// --- jelly: bubbles follow the hand, wobble, slosh and push each other
function jelly(host,els,live,circle){if(RM)return {kick(){},stop(){}};let S=[],raf=0,m=null,hot=null,drag=null,last=0,dead=false;
  const measure=()=>S=els.map((e,i)=>({...(S[i]||{x:0,y:0,vx:0,vy:0,ix:0,iy:0}),e,bx:e.offsetLeft+e.offsetWidth/2,by:e.offsetTop+e.offsetHeight/2,r:e.offsetWidth/2}));
  const at=e=>{const r=host.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}},find=p=>S.find(s=>Math.hypot(p.x-s.bx-s.x,p.y-s.by-s.y)<s.r);
  const mark=h=>{if(h===hot)return;hot&&hot.e.classList.remove('hot');hot=h;h&&h.e.classList.add('hot')};
  function frame(t){raf=0;if(dead||!live()){last=0;return}const dt=Math.min(2,last?(t-last)/16.7:1);last=t;let go=!!(hot||drag);const n=Math.max(1,Math.round(dt));
    for(let k=0;k<n;k++){S.forEach(s=>{let tx=0,ty=0,K=.055;if(drag&&drag.s===s&&m){tx=m.x-drag.ox-s.bx;ty=m.y-drag.oy-s.by;K=.16}else if(s===hot&&m){tx=(m.x-s.bx)*.42;ty=(m.y-s.by)*.42;const q=Math.hypot(tx,ty),L=s.r*.42;if(q>L){tx*=L/q;ty*=L/q}K=.07}
        s.vx=(s.vx+(tx-s.x)*K)*.84;s.vy=(s.vy+(ty-s.y)*K)*.84;s.x+=s.vx;s.y+=s.vy});
      for(let i=0;i<S.length;i++)for(let j=0;j<i;j++){const a=S[i],b=S[j],dx=a.bx+a.x-b.bx-b.x,dy=a.by+a.y-b.by-b.y,d=Math.hypot(dx,dy)||1,g=Math.min(8,Math.hypot(a.bx-b.bx,a.by-b.by)-a.r-b.r),o=a.r+b.r+g-d;if(o>.01){const f=drag?drag.s:hot,wa=a===f?.12:b===f?.88:.5,nx=dx/d,ny=dy/d;a.x+=nx*o*wa;a.y+=ny*o*wa;b.x-=nx*o*(1-wa);b.y-=ny*o*(1-wa);a.vx+=nx*o*wa*.3;a.vy+=ny*o*wa*.3;b.vx-=nx*o*(1-wa)*.3;b.vy-=ny*o*(1-wa)*.3}}
      if(circle){const R=host.offsetWidth/2;S.forEach(s=>{const dx=s.bx+s.x-R,dy=s.by+s.y-R,d=Math.hypot(dx,dy)||1,o=d+s.r-R*.965;if(o>0){s.x-=dx/d*o;s.y-=dy/d*o}})}}
    S.forEach(s=>{const v=Math.hypot(s.vx,s.vy),a=Math.atan2(s.vy,s.vx),q=Math.min(.075,v*.0075),L=v=>Math.max(-13,Math.min(13,v));s.ix+=(L(-s.vx*1.7)-s.ix)*.16;s.iy+=(L(-s.vy*1.7)-s.iy)*.16;
      if(v>.03||Math.abs(s.x)+Math.abs(s.y)>.15||Math.abs(s.ix)+Math.abs(s.iy)>.1)go=true;
      s.e.style.transform=`translate(${s.x.toFixed(2)}px,${s.y.toFixed(2)}px) rotate(${a.toFixed(3)}rad) scale(${(1+q).toFixed(4)},${(1-q).toFixed(4)}) rotate(${(-a).toFixed(3)}rad)`;s.e.style.setProperty('--ix',s.ix.toFixed(2));s.e.style.setProperty('--iy',s.iy.toFixed(2))});
    if(go)raf=requestAnimationFrame(frame);else{last=0;S.forEach(s=>{s.x=s.y=s.vx=s.vy=0;s.e.style.transform=''})}}
  const kick=()=>{if(!raf&&!dead)raf=requestAnimationFrame(frame)};
  host.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||drag||!live())return;if(!raf)measure();m=at(e);mark(find(m)||null);if(hot)kick()});
  host.addEventListener('pointerleave',()=>{if(!drag){mark(null);kick()}});
  host.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button||!live())return;measure();m=at(e);const s=find(m);if(!s)return;drag={s,ox:m.x-s.bx-s.x,oy:m.y-s.by-s.y,sx:e.clientX,sy:e.clientY,mv:false};
    const mvf=e=>{m=at(e);if(!drag.mv&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>7){drag.mv=true;s.e.classList.add('grab');s.e.dataset.drag=1}if(drag.mv)kick()},up=()=>{removeEventListener('pointermove',mvf);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);s.e.classList.remove('grab');setTimeout(()=>delete s.e.dataset.drag,30);drag=null;mark(null);kick()};
    addEventListener('pointermove',mvf);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
  host.addEventListener('click',e=>{if(e.target.closest('[data-drag]')){e.stopPropagation();e.preventDefault()}},true);host.addEventListener('dragstart',e=>e.preventDefault());
  measure();return {kick:()=>{mark(null);measure();kick()},stop:()=>{dead=true;mark(null)}}}
// --- camera
let stack=[],busy=false;const EASE='cubic-bezier(.62,.02,.2,1)',MS=RM?0:950;
const box=el=>{const r=el.getBoundingClientRect(),s=stage.getBoundingClientRect();return {x:r.left-s.left,y:r.top-s.top,w:r.width}};
const jp=jelly(p0,pools,()=>!stack.length&&!busy);
const layer=()=>stack.length?stack.at(-1).el:p0;
function fly(from,lens,src,back){const b=box(from),f=box(lens),s=box(src),K=f.w/s.w,o={duration:MS,easing:EASE,fill:'both',direction:back?'reverse':'normal'};
  const A=lens.animate([{transform:`translate(${s.x-f.x}px,${s.y-f.y}px) scale(${1/K})`,opacity:0},{opacity:1,offset:.35},{transform:'none',opacity:1}],o);
  const B=from.animate([{transform:'none',opacity:1},{opacity:0,offset:.6},{transform:`translate(${f.x-b.x-K*(s.x-b.x)}px,${f.y-b.y-K*(s.y-b.y)}px) scale(${K})`,opacity:0}],o);return Promise.all([A.finished,B.finished]).then(()=>{A.cancel();B.cancel()})}
function lensFor(kids,deep){const l=document.createElement('div');l.className='lens';const R=rng(hash(kids[0].n));let h='',c=0;
  // tiny bubbles only where there is open water
  for(let i=0;i<400&&c<9;i++){const z=1+R()*1.3,a=R()*6.283,d=Math.sqrt(R())*44,x=50+Math.cos(a)*d,y=50+Math.sin(a)*d;if(kids.some(k=>Math.hypot(k.x+k.d/2-x,k.y+k.d/2-y)<k.d/2+z+2))continue;c++;h+=`<i class="bbl amb" style="left:${x-z/2}%;top:${y-z/2}%;width:${z}%;height:${z}%;--dx:${(R()*6-3).toFixed(1)}px;animation-delay:${(-R()*7).toFixed(1)}s"></i>`}
  l.innerHTML=h+kids.map((k,i)=>{const go=deep&&k.parts.length,T=go?'button type="button"':'div';return `<${T} class="mb${k.d<27?' sm':''}" data-i="${i}" style="--x:${k.x};--y:${k.y};--d:${k.d};--f:${k.f};--w:${(-R()*7).toFixed(1)}s"${go?` aria-label="Look inside ${k.n}, ${usd(k.v)}"`:''}><b>${k.n}</b><span>${usd(k.v)}</span>${k.tool&&k.parts.length?`<small>${k.tool}</small>`:''}</${go?'button':'div'}>`}).join('');
  $$('button.mb',l).forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const k=kids[b.dataset.i];enter(b,{t:stack[0].t,who:k})}));return l}
function enter(src,st){if(busy)return;busy=true;const from=layer(),d=DATA[st.t],one=d.kids.length===1;st.src=src;st.el=lensFor(st.who?st.who.parts:one?d.kids[0].parts:d.kids,!st.who&&!one);sec.classList.add('zoomed');stage.classList.add('busy');stage.appendChild(st.el);panel(st);
  const p=fly(from,st.el,src,false);stack.push(st);p.then(()=>{from.classList.add('off');from.inert=true;busy=false;stage.classList.remove('busy');st.j=jelly(st.el,$$('.mb',st.el),()=>!busy&&stack.at(-1)===st,true)})}
function out(n=1){if(busy||!stack.length)return;busy=true;const st=stack.pop();while(--n>0&&stack.length){const m=stack.pop();m.el.remove();st.src=m.src}const to=layer();to.classList.remove('off');to.inert=false;stage.classList.add('busy');if(stack.length)panel(stack.at(-1));else{sec.classList.remove('zoomed');pp.hidden=true}
  fly(to,st.el,st.src,true).then(()=>{st.el.remove();st.j&&st.j.stop();busy=false;stage.classList.remove('busy');if(!stack.length)jp.kick();else stack.at(-1).j.kick();if(kb)st.src.focus({preventScroll:true})})}
function dive(t){const p=pools.find(x=>x.dataset.t===t);if(stack.length)return;prev(t);enter(p,{t});setTimeout(()=>{const r=stack[0].el,sm=innerWidth<=980,k=sm?0:$('.crumbs',pp).getBoundingClientRect().top-stage.getBoundingClientRect().top-r.offsetTop,h=r.offsetHeight-k,y=stage.getBoundingClientRect().top+r.offsetTop+k,m=sm?18:Math.max(14,(innerHeight-h)/2);const hd=held();if((sm||y<0||y+h>innerHeight)&&!(hd&&y<m))scrollBy({top:y-m+hd,behavior:RM?'auto':'smooth'})},60)}
// in hero C the section is pinned while you fly up to it, with one team already open
const pw=$('.pwrap'),HC=()=>document.documentElement.classList.contains('hc'),held=()=>HC()?Math.max(0,pw.getBoundingClientRect().bottom-sec.getBoundingClientRect().bottom):0;
function toPools(){sec.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}
// the arrow, top right: swim on to the next team, in the order of the vials
const ORD=$$('.tg').map(g=>g.dataset.t).filter(t=>DATA[t]),nx=document.createElement('button');nx.type='button';nx.className='nx';nx.innerHTML='<span></span><i><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg></i>';stage.appendChild(nx);
const after=t=>ORD[(ORD.indexOf(t)+1)%ORD.length];
nx.addEventListener('click',e=>{e.stopPropagation();if(busy||!stack.length)return;const old=stack.at(-1),t=after(stack[0].t),k=kb;kb=false;
  while(stack.length>1)stack.shift().el.remove();stack=[];old.j&&old.j.stop();busy=true;stage.classList.add('busy');
  const d=DATA[t],one=d.kids.length===1,st={t,src:pools.find(p=>p.dataset.t===t)};prev(t);st.el=lensFor(one?d.kids[0].parts:d.kids,!one);stage.appendChild(st.el);panel(st);kb=k;stack.push(st);
  const A=old.el.animate([{transform:'none',opacity:1},{transform:'translate(-7%,12%) scale(.76)',opacity:0}],{fill:'both',duration:RM?0:360,easing:'cubic-bezier(.5,0,.8,.5)'}),B=st.el.animate([{transform:'translate(26%,12%) scale(.76)',opacity:0},{opacity:1,offset:.5},{transform:'none',opacity:1}],{fill:'both',duration:RM?0:820,delay:RM?0:280,easing:'cubic-bezier(.2,.75,.25,1)'});
  if(!RM)$$('.mb',st.el).forEach((b,i)=>b.animate([{scale:.4,opacity:0},{scale:1.05,opacity:1,offset:.7},{scale:1,opacity:1}],{duration:700,delay:380+i*45,easing:'ease-out',fill:'backwards'}));
  Promise.all([A.finished,B.finished]).then(()=>{old.el.remove();B.cancel();busy=false;stage.classList.remove('busy');st.j=jelly(st.el,$$('.mb',st.el),()=>!busy&&stack.at(-1)===st,true)})});
window.spPools={team:()=>stack.length?stack[0].t:null,lens:()=>stack.length?stack.at(-1).el:null,
  show(t){if(busy)return false;while(stack.length){const m=stack.pop();m.j&&m.j.stop();m.el.remove()}
    p0.classList.toggle('off',!!t);p0.inert=!!t;sec.classList.toggle('zoomed',!!t);if(!t){pp.hidden=true;return true}
    const k=kb,d=DATA[t],one=d.kids.length===1,st={t,src:pools.find(p=>p.dataset.t===t)};kb=false;prev(t);st.el=lensFor(one?d.kids[0].parts:d.kids,!one);stage.appendChild(st.el);panel(st);stack.push(st);st.j=jelly(st.el,$$('.mb',st.el),()=>!busy&&stack.at(-1)===st,true);kb=k;return true}};
$$('a[href="#pools"]').forEach(a=>a.addEventListener('click',e=>{if(HC()){e.preventDefault();spHero.to('Platform')}}));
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
  const nt=after(st.t);$('span',nx).textContent=nt;nx.setAttribute('aria-label','Next team: '+nt);
  pp.hidden=false;pp.classList.remove('sw');void pp.offsetWidth;pp.classList.add('sw');
  pp.innerHTML=`<div class="crumbs"><button type="button" class="bk" data-o="${w?2:1}">All teams</button>${w?`<span>/</span><button type="button" data-o="1">${st.t}</button>`:''}</div><h3>${w?w.n:st.t}<span>${usd(v)}</span></h3><p class="p">${line}</p>
  <div class="days"><div class="dh"><span>DAY BY DAY</span><b>Peak ${lab(pk)}</b></div><div class="dtip"></div><div class="db" tabindex="0" role="group" aria-label="Spend by day. Use the arrow keys.">${dd.map((x,i)=>`<i class="${i%7===4||i%7===5?'we':''}" style="--v:${(x/mx*100).toFixed(1)};--i:${i}"></i>`).join('')}</div><div class="dl"><span>1 DEC</span><span>22 DEC</span></div></div>
  <div class="sp2">${rows.slice(0,4).map(([n,x])=>`<div><b>${n}</b><em>${usd(x)}</em><u style="--v:${(x/v*100).toFixed(1)}"></u></div>`).join('')}</div>`;
  // hover a day: a card with that day, and the bubbles become that day
  const L=w?w.parts:one?one.parts:d.kids,by=L[0].q?L.map(daily):(()=>{const R=rng(hash(L[0].n)),raw=L.map(k=>dd.map(()=>k.v*(.55+R()*.9))),tot=dd.map((_,i)=>raw.reduce((a,x)=>a+x[i],0));return raw.map(x=>x.map((y,i)=>y/tot[i]*dd[i]))})();
  const db=$('.db',pp),tip=$('.dtip',pp),bars=$$('i',db),hd=$('.dh b',pp),pt=hd.textContent,mbs=$$('.mb',st.el);let cur=-1;
  const day=i=>{if(i===cur)return;cur=i;db.classList.toggle('on',i>=0);tip.classList.toggle('on',i>=0);bars.forEach((b,j)=>b.classList.toggle('now',j===i));hd.textContent=i<0?pt:'';
    const raw=i<0?[]:L.map((k,j)=>Math.sqrt(by[j][i]/k.v)),mr=Math.max(...raw),lv=i<0?1:.8+.2*Math.min(1,dd[i]/mx);
    mbs.forEach(b=>{const k=+b.dataset.i,x=i<0?0:by[k][i];$('span',b).textContent=usd(i<0?L[k].v:x);b.style.scale=i<0?'':Math.max(.4,raw[k]/mr*1.05*lv).toFixed(3)});if(i<0)return;
    const top=L.map((k,j)=>[k.n,by[j][i]]).sort((a,b)=>b[1]-a[1]).slice(0,3);tip.innerHTML=`<small>${DAY[i%7]} ${i+1} December</small><strong>${usd(dd[i])}</strong>`+top.map(([n,x])=>`<p>${n}<em>${usd(x)}</em></p>`).join('')+`<p><em>${Math.round(q*dd[i]/v).toLocaleString('en-US')} requests</em></p>`;
    const W=db.offsetWidth,c=(i+.5)/22*W,tw=tip.offsetWidth,l=Math.max(-10,Math.min(W-tw+10,c-tw/2));tip.style.left=l+'px';tip.style.setProperty('--c',(c-l)+'px')};
  const px=e=>{const r=db.getBoundingClientRect();day(Math.max(0,Math.min(21,Math.floor((e.clientX-r.left)/r.width*22))))};
  db.addEventListener('pointermove',px);db.addEventListener('pointerdown',px);db.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')day(-1)});db.addEventListener('blur',()=>day(-1));
  db.addEventListener('keydown',e=>{const n={ArrowLeft:-1,ArrowRight:1}[e.key];if(n){e.preventDefault();day(cur<0?pk:Math.max(0,Math.min(21,cur+n)))}});
  $$('.crumbs button',pp).forEach(b=>b.addEventListener('click',()=>out(+b.dataset.o)));if(kb)$('.bk',pp).focus({preventScroll:true})}
prev('Platform');
// workflows: sort, rows glide to their new place
const wf=$('.wf'),rows=$$('.wr[data-c]');function sort(k){$$('[data-sort]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sort===k));const old=new Map(rows.map(r=>[r,r.getBoundingClientRect().top]));rows.sort((a,b)=>b.dataset[k]-a.dataset[k]).forEach(r=>wf.appendChild(r));
  if(!RM)rows.forEach(r=>{const d=old.get(r)-r.getBoundingClientRect().top;if(d)r.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:760,easing:'cubic-bezier(.5,0,.2,1)'});if(d)$('.bb i',r).animate([{transform:'none'},{transform:`translateX(${d>0?-16:16}px) scale(1.18)`,offset:.45},{transform:'none'}],{duration:860,easing:'cubic-bezier(.4,0,.3,1)'})})}
$$('[data-sort]').forEach(b=>b.addEventListener('click',()=>sort(b.dataset.sort)));
// the bubbles leave their team's pool and land in the table
rows.forEach((r,i)=>$('.bb i',r).style.setProperty('--fw',(-i*1.1)+'s'));
if(!RM&&'IntersectionObserver'in window){const main=$('.sp'),air=document.createElement('div');air.className='air';main.appendChild(air);rows.forEach(r=>r.classList.add('wait'));
  const io=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;io.disconnect();const M=main.getBoundingClientRect(),pg=r=>({x:r.left-M.left+r.width/2,y:r.top-M.top+r.height/2}),top=-M.top;
    rows.forEach((r,i)=>{const dot=$('.bb i',r),b=pg(dot.getBoundingClientRect()),sz=dot.offsetWidth,team=$('.o',r).textContent.split(' · ')[1],src=stack.length?stack.at(-1).el:pools.find(p=>p.dataset.t===team),a=pg(src.getBoundingClientRect());a.y=Math.max(a.y+src.offsetHeight*.3,top-30);
      [0,1,2].forEach(k=>{const f=document.createElement('i');f.className='bbl';const z=k?6+k*3:sz;f.style.cssText=`width:${z}px;height:${z}px;opacity:0`;air.appendChild(f);const ax=a.x+(k?(k-1.5)*46:0),ay=a.y+k*10,cx=ax+(b.x-ax)*.18+(i%2?70:-70),cy=ay+(b.y-ay)*.72,K=[];
        for(let t=0;t<=1.0001;t+=1/26){const u=1-t,w=Math.sin(t*9+i+k)*8*u,x=u*u*ax+2*u*t*cx+t*t*b.x+w,y=u*u*ay+2*u*t*cy+t*t*b.y,q=k?(t>.8?1-(t-.8)*5:1):.42+.58*Math.min(1,t*1.25);K.push({transform:`translate(${(x-z*q/2).toFixed(1)}px,${(y-z*q/2).toFixed(1)}px) scale(${Math.max(.01,q).toFixed(3)})`,opacity:Math.min(1,t*9)})}
        f.animate(K,{duration:1750+k*130,delay:i*190+k*90,easing:'cubic-bezier(.45,.05,.25,1)',fill:'both'}).finished.then(()=>{f.remove();if(k)return;r.classList.remove('wait');dot.animate([{scale:1.16},{scale:.94,offset:.4},{scale:1.03,offset:.7},{scale:1}],{duration:620,easing:'ease-out'});
          const p=document.createElement('span');p.className='plop';p.style.cssText=`left:${b.x}px;top:${b.y+sz/2-2}px`;air.appendChild(p);p.animate([{transform:'scale(.3)',opacity:.9},{transform:'scale(1.5)',opacity:0}],{duration:900,easing:'cubic-bezier(.2,.6,.3,1)'}).finished.then(()=>p.remove())})})})},{rootMargin:'0px 0px -22% 0px'});io.observe(wf)}
// draw a line on the glass
const S=9120,Y0=224,PX=157/S,svg=$('.lg svg'),L=$('.lh');let lim=11400;const MIN=2500,MAX=12000;
function set(v){lim=Math.max(MIN,Math.min(MAX,Math.round(v/100)*100));L.setAttribute('transform',`translate(0 ${(Y0-lim*PX).toFixed(1)})`);const p=Math.round(S/lim*100);L.setAttribute('aria-valuenow',lim);L.setAttribute('aria-valuetext',usd(lim));$('#lim').textContent=`${usd(S)} of ${usd(lim)}`;$('#slk').textContent=p>100?`Growth crossed its December line by ${usd(S-lim)}.`:p===100?'Growth just reached its December line.':`Growth is at ${p}% of its December line.`}
const at=e=>{const m=svg.getScreenCTM().inverse(),pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return (Y0-pt.y)/PX};
L.addEventListener('pointerdown',e=>{L.setPointerCapture(e.pointerId);L.classList.add('dr');e.preventDefault();L.focus({preventScroll:true})});L.addEventListener('pointermove',e=>{if(L.classList.contains('dr'))set(at(e))});['pointerup','pointercancel'].forEach(n=>L.addEventListener(n,()=>L.classList.remove('dr')));
L.addEventListener('keydown',e=>{const d={ArrowUp:100,ArrowRight:100,ArrowDown:-100,ArrowLeft:-100,PageUp:1000,PageDown:-1000}[e.key];if(d){e.preventDefault();set(lim+d)}});
})();
