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
// pools
const TOP=JSON.parse($('#pool-data').textContent),pd=$('.pd'),pools=$$('.pool');
pools.forEach((p,pi)=>{let s=pi*77+13;const R=()=>(s=(s*16807)%2147483647)/2147483647;const n=+p.dataset.n;let h='';
  for(let k=0;k<n;k++){const up=k>=n-3,z=up?2.2+R()*1.2:3.4+R()*2.6,a=up?22+R()*56:18+R()*64,y=up?13+R()*15:67+R()*14;h+=`<i class="bbl" style="left:${a}%;top:${y}%;width:${z}%;height:${z}%;--dx:${(R()*10-5).toFixed(1)}px;animation-delay:${(-R()*6).toFixed(1)}s;opacity:${up?.6:1}"></i>`}
  p.insertAdjacentHTML('beforeend',h);p.addEventListener('click',()=>{pick(p.dataset.t);if(innerWidth<=980)pd.scrollIntoView({behavior:RM?'auto':'smooth',block:'nearest'})})});
function pick(t){pools.forEach(p=>p.setAttribute('aria-pressed',p.dataset.t===t));const d=TOP[t];pd.classList.remove('sw');void pd.offsetWidth;pd.classList.add('sw');
  pd.innerHTML=`<h3>${t} · ${d.rows.length>1?'top '+d.rows.length:'one name'}</h3>`+d.rows.map(r=>`<div><b>${r[0]}</b><span>${r[1]}</span><em>${usd(r[2])}</em></div>`).join('')+(d.note?`<p>${d.note}</p>`:'')}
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
