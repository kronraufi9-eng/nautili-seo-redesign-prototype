/* Model + provider pages: dot strips, model map, copy buttons, code tabs */
(function(){
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
// dot strip: every dot is a model in the catalogue, the bubble is this one
$$('.dots').forEach(d=>{const n=+d.dataset.n||120;let h='';for(let i=0;i<n;i++){const x=Math.pow(rnd(),1.7)*98+1,s=4+rnd()*2,y=6+rnd()*20;h+=`<i style="left:${x}%;top:${y}px;width:${s}px;height:${s}px;opacity:${.7+rnd()*.5}"></i>`}
  h+=`<span class="bead" style="left:${d.dataset.pos}%;top:${16}px" role="img" aria-label="${d.dataset.label||'This model'}"></span>`;d.innerHTML=h});
// model map (provider page): price against context
$$('.plot').forEach(p=>{const pts=JSON.parse(p.dataset.pts),hi=JSON.parse(p.dataset.hi);let h='';
  ['$75','$25','$10','$3','$0'].forEach((t,i)=>{const y=10+i*65;h+=`<span class="g${i===4?' b':''}" style="top:${y}px"></span><span class="yl" style="top:${y}px">${t}</span>`});
  [['200K',12],['500K',50],['1M',93]].forEach(([t,x])=>h+=`<span class="xl" style="left:calc(40px + (100% - 40px)*${x/100})">${t}</span>`);
  pts.forEach(([x,y])=>h+=`<i style="left:calc(40px + (100% - 40px)*${x});top:${10+y*260}px"></i>`);
  hi.forEach(([n,x,y])=>{const L=`calc(40px + (100% - 40px)*${x})`;h+=`<span class="bead" style="left:${L};top:${10+y*260}px"></span><span class="pl" style="left:${L};top:${10+y*260}px">${n}</span>`});p.innerHTML=h});
// copy
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const t=b.dataset.copy;try{await navigator.clipboard.writeText(t)}catch(e){}b.classList.add('ok');const o=b.textContent;if(b.textContent.trim()==='Copy')b.textContent='Copied';clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove('ok');if(o.trim()==='Copy')b.textContent='Copy'},1800)}));
// code tabs
$$('.code').forEach(c=>{const tabs=$$('.tabs button',c),pres=$$('pre',c);tabs.forEach((t,i)=>t.addEventListener('click',()=>{tabs.forEach(x=>x.classList.toggle('on',x===t));pres.forEach((p,j)=>p.hidden=j!==i)}))});
})();
