/* Models + Providers index pages: search, filter chips, maker select, sort, show more */
(function(){
const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// ---------- models
const tb=$('#mtbl');
if(tb&&$('#q')){const rows=$$('a.tr.ix',tb),q=$('#q'),mk=$('#maker'),so=$('#sort'),more=$('[data-mm]'),cnt=$('#count');let f='',open=false;const LIMIT=12,TOTAL=465;
  const foot=tb.querySelector('.empty');
  function apply(){const v=q.value.trim().toLowerCase(),m=mk.value,s=so.value;
    const key=r=>s==='price'?parseFloat(r.dataset.price):s==='ctx'?-parseFloat(r.dataset.ctx):+r.dataset.rank;
    rows.sort((a,b)=>key(a)-key(b)||(+a.dataset.rank-+b.dataset.rank)).forEach(r=>tb.insertBefore(r,foot));
    const filtered=!!(v||m||f);let shown=0,match=0;
    rows.forEach(r=>{const ok=(!v||r.textContent.toLowerCase().includes(v))&&(!m||r.dataset.maker===m)&&(!f||r.dataset.tags.split(' ').includes(f));if(ok)match++;const vis=ok&&(filtered||open||match<=LIMIT);r.style.display=vis?'grid':'none';if(vis)shown++});
    tb.classList.toggle('none',match===0);
    cnt.textContent=filtered?`${match} matching model${match===1?'':'s'} in this preview`:`Showing ${shown} of ${TOTAL} · lowest list price shown`;
    more.style.visibility=filtered?'hidden':'visible';more.textContent=open?more.dataset.ml:more.dataset.mm}
  q.addEventListener('input',apply);mk.addEventListener('change',apply);so.addEventListener('change',apply);
  $$('.fchip',tb.previousElementSibling).forEach(b=>b.addEventListener('click',()=>{f=b.dataset.f;$$('.fchip',b.parentNode).forEach(x=>x.classList.toggle('on',x===b));apply()}));
  more.addEventListener('click',e=>{e.preventDefault();open=!open;apply()});apply()}
// ---------- providers
const pg=$('#pgrid');
if(pg&&$('#pq')){const cards=$$('.pg',pg),q=$('#pq'),more=$('[data-pmore]'),empty=pg.nextElementSibling;let f='',open=false;const LIMIT=12;
  function apply(){const v=q.value.trim().toLowerCase(),filtered=!!(v||f);let match=0;
    cards.forEach(c=>{const ok=(!v||c.textContent.toLowerCase().includes(v))&&(!f||c.dataset.tags.split(' ').includes(f));if(ok)match++;c.style.display=ok&&(filtered||open||match<=LIMIT)?'flex':'none'});
    empty.style.display=match?'none':'block';more.style.visibility=filtered?'hidden':'visible';more.textContent=open?more.dataset.pless:more.dataset.pmore}
  q.addEventListener('input',apply);
  $$('.fchip').forEach(b=>b.addEventListener('click',()=>{f=b.dataset.f;$$('.fchip',b.parentNode).forEach(x=>x.classList.toggle('on',x===b));apply()}));
  more.addEventListener('click',e=>{e.preventDefault();open=!open;apply()});apply()}
})();
