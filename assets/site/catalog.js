/* Model + provider pages: dot strips, model map, copy buttons, code tabs */
(function(){
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
// dot strip: every dot is a model in the catalogue, the bubble is this one
$$('.dots').forEach(d=>{const n=+d.dataset.n||120;let h='';for(let i=0;i<n;i++){const x=Math.pow(rnd(),1.7)*98+1,s=4+rnd()*2,y=6+rnd()*20;h+=`<i style="left:${x}%;top:${y}px;width:${s}px;height:${s}px;opacity:${.7+rnd()*.5}"></i>`}
  h+=`<span class="bead" style="left:${d.dataset.pos}%;top:${16}px" role="img" aria-label="${d.dataset.label||'This model'}"></span>`;d.innerHTML=h});
// model map (provider page): price against context
$$('.plot').forEach(p=>{const pts=JSON.parse(p.dataset.pts),hi=JSON.parse(p.dataset.hi);let h='';
  (p.dataset.yl?JSON.parse(p.dataset.yl):['$75','$25','$10','$3','$0']).forEach((t,i)=>{const y=10+i*65;h+=`<span class="g${i===4?' b':''}" style="top:${y}px"></span><span class="yl" style="top:${y}px">${t}</span>`});
  (p.dataset.xl?JSON.parse(p.dataset.xl):[['200K',12],['500K',50],['1M',93]]).forEach(([t,x])=>h+=`<span class="xl" style="left:calc(40px + (100% - 40px)*${x/100})">${t}</span>`);
  pts.forEach(([x,y])=>h+=`<i style="left:calc(40px + (100% - 40px)*${x});top:${10+y*260}px"></i>`);
  hi.forEach(([n,x,y])=>{const L=`calc(40px + (100% - 40px)*${x})`;h+=`<span class="bead" style="left:${L};top:${10+y*260}px"></span><span class="pl" style="left:${L};top:${10+y*260}px">${n}</span>`});p.innerHTML=h});
// copy (clipboard API with a fallback) + a visible "Copied" confirmation
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}a.remove();return ok}}
$$('[data-copy]').forEach(b=>b.addEventListener('click',async e=>{e.preventDefault();await copyText(b.dataset.copy);b.classList.add('ok');if(b.textContent.trim()==='Copy'){b._o='Copy';b.textContent='Copied'}clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove('ok');if(b._o)b.textContent=b._o},1800)}));
// code tabs: the card keeps the height of its tallest tab
$$('.code').forEach(c=>{const tabs=$$('.tabs button',c),pres=$$('pre',c);const fit=()=>{let m=0;pres.forEach(p=>{const h=p.hidden;p.hidden=false;p.style.minHeight='';m=Math.max(m,p.offsetHeight);p.hidden=h});pres.forEach(p=>p.style.minHeight=m+'px')};fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit);
  const cp=c.querySelector('.copy');tabs.forEach((t,i)=>t.addEventListener('click',()=>{tabs.forEach(x=>x.classList.toggle('on',x===t));pres.forEach((p,j)=>p.hidden=j!==i);if(cp)cp.dataset.copy=pres[i].innerText}))});
$$('.code .copy').forEach(b=>{const p=b.closest('.code').querySelector('pre:not([hidden])');if(p)b.dataset.copy=p.innerText});
// show all rows
$$('[data-more]').forEach(b=>{const tb=b.closest('.tbl');b.addEventListener('click',e=>{e.preventDefault();const open=tb.classList.toggle('all');b.textContent=open?b.dataset.less:b.dataset.more})});
})();
/* search inside a table (provider pages): opens the full list while typing */
(function(){document.querySelectorAll('input[data-filter]').forEach(q=>{const tb=document.querySelector(q.dataset.filter);if(!tb)return;const rows=[...tb.querySelectorAll('a.tr')];q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();tb.classList.toggle('all',!!v);rows.forEach(r=>r.style.display=!v||r.textContent.toLowerCase().includes(v)?'':'none')})})})();
