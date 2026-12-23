/* Hero B: scroll drives the camera; the break and the falling requests run on time */
(function(){const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],R=document.documentElement,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sw=$('#spSw'),wrap=$('.hwrap'),sh=$('.sh'),svg=$('.tide svg'),cam=$('#cam'),V=$('.tg[data-t=Platform]'),tide=$('.tide'),pools=$('#pools'),pl=$$('.pool');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),seg=(p,a,b)=>cl((p-a)/(b-a)),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const on=()=>R.classList.contains('hb'),C=()=>R.classList.contains('hc'),mark=()=>{const m=C()?'c':on()?'b':'a';$$('button',sw).forEach(b=>b.classList.toggle('on',b.dataset.h===m))};
$$('button',sw).forEach(b=>b.addEventListener('click',()=>{localStorage.setItem('spHero',b.dataset.h);const u=new URL(location.href);u.searchParams.delete('hero');history.replaceState(null,'',u);R.classList.toggle('hb',b.dataset.h!=='a'&&!RM);R.classList.toggle('hc',b.dataset.h==='c'&&!RM);reset();scrollTo({top:0,behavior:'instant'})}));
// ---------- camera
let cur=0,raf=0,last=0,broken=false,arm=0;const S0=3.3;
function prog(){const r=wrap.getBoundingClientRect();return cl(-r.top/Math.max(1,r.height-innerHeight))}
function place(p){const c3=C(),e=io(c3?seg(p,.03,.4):seg(p,.05,.56)),u=svg.clientWidth/632,sm=innerWidth<=980,top=svg.getBoundingClientRect().top-sh.getBoundingClientRect().top-(sm?parseFloat(getComputedStyle(tide).translate.split(' ')[1])||0:0);
  // the first vial sits with its cap just under the header (or under the copy on phones)
  const vx=sm?985:1004,vy=sm?6:(158-top)/u,cx=(vx-S0*796)/(1-S0),cy=(vy-S0*173)/(1-S0),s=Math.exp(Math.log(S0)*(1-e));
  cam.setAttribute('transform',s<1.0005?'':`translate(${((1-s)*cx).toFixed(3)} ${((1-s)*cy).toFixed(3)}) scale(${s.toFixed(4)})`);
  R.style.setProperty('--e',seg(e,.34,.8).toFixed(3));R.style.setProperty('--l',(1-seg(e,.04,.3)).toFixed(3));R.style.setProperty('--t',seg(e,.93,1).toFixed(3));R.classList.toggle('up',e>.45);
  if(sm){const c=1-(c3?seg(p,.06,.22):seg(p,.1,.34));R.style.setProperty('--c',c.toFixed(3));const h=tide.offsetHeight,y=(innerHeight-h)/2-tide.offsetTop+10;R.style.setProperty('--ty',(Math.min(0,y)*io(c3?seg(p,.08,.34):seg(p,.12,.5))).toFixed(1)+'px')}
  if(c3){land(p);return dive(seg(p,.47,.8),p)}
  if(p>.72&&!broken)crack();else if(p<.64&&broken)heal()}
// ---------- C: fly through the glass into Platform's water
const inn=$('.inn'),inw=$('.in-w'),inf=$('.in-f');let motes=[],inside=null;
(function fill(){let q=5;const n=()=>(q=(q*16807)%2147483647)/2147483647;
  // requests hang at different depths, so they stream past the camera on the way in
  for(let i=0;i<400&&motes.length<40;i++){const z=.25+n()*1.5,a=n()*6.283,d=.12+n()*.9,X=Math.cos(a)*d*(1+z*.5),Y=Math.sin(a)*d*(1+z*.5);if(motes.some(m=>Math.hypot(m.X-X,m.Y-Y)<.13))continue;const el=document.createElement('i');el.innerHTML='<b class="bbl"></b>';el.style.setProperty('--w',(-n()*9).toFixed(1)+'s');el.style.setProperty('--t',(6+n()*6).toFixed(1)+'s');inf.appendChild(el);motes.push({el,X,Y,x:Math.cos(a)*d,y:Math.sin(a)*d,z,s:9+n()*17})}})();
// the bubble of the team you dived into comes up from the depth: small and far in the water, then right in front of you
const pw=$('.pwrap'),pb=$('.pbox'),pc=$('.pools-c'),tgs=$$('.tg'),SP=window.spPools;let target='Platform',vial=null,up=false,flying=0;
function aim(t){target=t;const i=tgs.findIndex(g=>g.dataset.t===t),wt=190+ +$('.lv rect',tgs[i]).getAttribute('y');vial={cx:796+104*i,wt,my:wt+(624-wt)*.42}}aim('Platform');
// on low screens the section is pinned a little higher, so the back link and the whole bubble fit; on phones the bubble goes to the top, its team right under it
function fit(){const l=SP.lens(),H=innerHeight;let S=0;if(l&&innerWidth<=760)S=pb.offsetTop-18;else if(l&&innerWidth>980){const a=pc.offsetTop+10,b=pb.offsetTop+l.offsetTop+l.offsetHeight;if(b>H-14)S=Math.max(0,a-Math.max(14,(H-b+a)/2))}pools.style.top=S?-S.toFixed(1)+'px':''}
const parts=()=>{const l=SP.lens();return l?$$('.mb',l):pl},clear=()=>{pb.style.scale=pb.style.transformOrigin=pb.style.opacity='';[...pl,...parts()].forEach(o=>o.style.scale=o.style.opacity='')};
function land(p){const z=seg(p,.64,.92),I=z>=1;R.classList.toggle('near',p>.8);pw.style.visibility=z>0?'visible':'';inw.style.setProperty('--lt',seg(p,.64,.86).toFixed(3));
  if(z<=0)up=false;else if(!up){up=SP.show(target);fit()}
  if(I!==inside){if(inside&&!I){clear();const t=SP.team();if(t&&t!==target)aim(t)}inside=I;R.classList.toggle('in',I);if(I)clear()}
  if(p<=.47&&!flying&&target!=='Platform')aim('Platform');
  if(I||z<=0)return;
  const s=pools.getBoundingClientRect(),e=1-Math.pow(1-z,2.4);pb.style.transformOrigin=`${(innerWidth/2-s.left-pb.offsetLeft).toFixed(1)}px ${(innerHeight/2-s.top-pb.offsetTop).toFixed(1)}px`;pb.style.scale=Math.exp(Math.log(.14)*(1-e)).toFixed(4);pb.style.opacity=seg(z,0,.16).toFixed(3);
  parts().forEach((o,i)=>{const k=seg(z,.1+i*.045,.6+i*.045);o.style.opacity=seg(k,0,.45).toFixed(3);o.style.scale=(.3+.7*(1-Math.pow(1-k,3))).toFixed(4)})}
function unland(){pw.style.visibility=pools.style.top='';up=false;stop();aim('Platform');SP.show(null);clear()}
// click a vial: the page scrolls itself through the glass and into that team
const stop=()=>{cancelAnimationFrame(flying);flying=0};['wheel','touchstart','keydown','pointerdown'].forEach(n=>addEventListener(n,()=>flying&&stop(),{passive:true}));
window.spHero={to(t){stop();aim(t);const a=scrollY,b=a+wrap.getBoundingClientRect().top+(wrap.offsetHeight-innerHeight)*.96,t0=performance.now(),ms=2900;
  (function f(n){const k=cl((n-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;scrollTo({top:a+(b-a)*e,behavior:'instant'});flying=k<1?requestAnimationFrame(f):0})(t0)}};
function dive(d,p){const o=seg(d,.3,.62);R.style.setProperty('--q',(1-seg(d,0,.22)).toFixed(3));if(d>0)R.style.setProperty('--t',(1-seg(d,0,.12)).toFixed(3));
  inn.style.visibility=d>.2?'visible':'hidden';inw.style.opacity=o.toFixed(3);inf.style.opacity=(o*(1-seg(p,.7,.83))).toFixed(3);svg.style.visibility=d>=.98?'hidden':'';
  if(d<=0)return;
  // hold the water's middle and pull it to the middle of the screen while the glass opens around you
  const W=innerWidth,H=innerHeight,r=svg.getBoundingClientRect(),b=sh.getBoundingClientRect(),u=svg.clientWidth/632,{cx,wt,my}=vial,S=Math.max(W/60,H/(624-wt)/.84)/u*1.25,s=Math.exp(Math.log(S)*(d<.5?2*d*d:1-Math.pow(-2*d+2,2)/2)),k=io(seg(d,0,.62)),ax=r.left-b.left+(cx-740)*u,ay=r.top-b.top+my*u,X=ax+(b.width/2-ax)*k,Y=ay+(H/2-ay)*k;
  cam.setAttribute('transform',`translate(${(cx*(1-s)+(X-ax)/u).toFixed(3)} ${(my*(1-s)+(Y-ay)/u).toFixed(3)}) scale(${s.toFixed(4)})`);
  const off=inn.getBoundingClientRect().left-b.left,m=s*u,L=X-off-30*m,T=Y-(my-wt)*m,Q=X-off+30*m,B=Y+(624-my)*m;
  inw.style.clipPath=inf.style.clipPath=d>=1?'none':`inset(${T.toFixed(1)}px ${(W-Q).toFixed(1)}px ${(H-B).toFixed(1)}px ${L.toFixed(1)}px round 0 0 ${(30*m).toFixed(1)}px ${(30*m).toFixed(1)}px)`;
  const f=seg(d,.25,1),fe=1-Math.pow(1-f,2);motes.forEach(t=>{const g=.18+fe*(.82+t.z*.5);t.el.style.transform=`translate(${(W/2+t.x*W*.62*g).toFixed(1)}px,${(H/2+t.y*H*.7*g).toFixed(1)}px) scale(${(t.s/18*(.3+fe*.7)*(.55+t.z*.55)).toFixed(3)})`})}
function tick(t){raf=0;const p=prog(),dt=Math.min(3,last?(t-last)/16.7:1);last=t;cur+=(p-cur)*(1-Math.pow(.88,dt));if(Math.abs(p-cur)<.0004)cur=p;place(cur);if(cur!==p)raf=requestAnimationFrame(tick);else last=0}
const kick=()=>{if(on()&&!raf)raf=requestAnimationFrame(tick)};
// ---------- canvas for glass and water (page coordinates)
const cv=document.createElement('canvas');cv.id='burst';cv.setAttribute('aria-hidden','true');const g=cv.getContext('2d');let D=1,W=0,H=0,glass=[],drops=[],homes=[],t0=0,lt=0,cr=0,U=1,O={x:0,y:0};
function size(){D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D}
const spr=(a,b,c,st)=>{const k=document.createElement('canvas');k.width=k.height=96;const x=k.getContext('2d'),q=x.createRadialGradient(36,30,2,48,48,46);q.addColorStop(0,a);q.addColorStop(.6,b);q.addColorStop(1,c);x.beginPath();x.arc(48,48,45,0,7);x.fillStyle=q;x.fill();x.lineWidth=2.2;x.strokeStyle=st;x.stroke();return k};
const BB=spr('#fff','#E5F0F7','#C7DEED','rgba(120,162,190,.95)'),BW=spr('#D3E8F4','#A9CDE4','#86B8D8','rgba(127,179,214,.4)');
let sd=9;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
const hw=y=>y<36?Math.sqrt(Math.max(0,1296-(36-y)**2)):y>404?Math.sqrt(Math.max(0,1296-(y-404)**2)):36;
function build(){const r=$('.gl',V).getBoundingClientRect();U=r.width/72;O={x:r.left+scrollX,y:r.top+scrollY};glass=[];drops=[];sd=9;
  const C=3,N=9,pt=[];for(let j=0;j<=N;j++){pt[j]=[];for(let i=0;i<=C;i++){const y=cl(j/N*440+(j&&j<N?(rn()-.5)*34:0),0,440),w=hw(y),x=36+(i/C*2-1)*w+(i&&i<C?(rn()-.5)*15:0);pt[j][i]=[x,y]}}
  const add=q=>{const x=q.reduce((a,p)=>a+p[0],0)/q.length,y=q.reduce((a,p)=>a+p[1],0)/q.length,dx=x-44,dy=y-178,d=Math.hypot(dx,dy)||1,f=520/(1+d/90);glass.push({q:q.map(p=>[(p[0]-x)*U,(p[1]-y)*U]),x:O.x+x*U,y:O.y+y*U,vx:dx/d*f*(.5+rn()*.7)+(rn()-.5)*90,vy:dy/d*f*.45-60-rn()*120,a:0,w:(rn()-.5)*7,f:0,fw:(rn()-.5)*9,l:.35+Math.abs(x-36)/36*.4})};
  for(let j=0;j<N;j++)for(let i=0;i<C;i++){const a=pt[j][i],b=pt[j][i+1],c=pt[j+1][i+1],d=pt[j+1][i];const k=rn();if(k<.3)add([a,b,c,d]);else if(k<.65){add([a,b,c]);add([a,c,d])}else{add([a,b,d]);add([b,c,d])}}
  for(let k=0;k<1500&&drops.length<(W<700?80:130);k++){const z=k<260?6+rn()*7:2.2+rn()*4.5,y=101+z+rn()*(332-2*z),x=36+(rn()*2-1)*(hw(y)-7-z);if(drops.some(d=>Math.hypot(d.lx-x,d.ly-y)<(d.z+z)*.86))continue;drops.push({lx:x,ly:y,z,x:O.x+x*U,y:O.y+y*U,vx:(x-40)*7+(rn()-.5)*130,vy:-90*rn()+(y-260)*.35,s:rn()*6.3})}}
function crack(){broken=true;R.classList.add('broke');clearTimeout(arm);if(!$('.tide').getClientRects().length)return;const r=$('.gl',V).getBoundingClientRect(),seen=r.bottom>0&&r.top<innerHeight;if(!seen){V.classList.add('brk');return}
  V.classList.add('crk');arm=setTimeout(()=>{V.classList.remove('crk');build();V.classList.add('brk');t0=performance.now();lt=0;run()},470)}
function heal(){broken=false;clearTimeout(arm);R.classList.remove('broke');glass=[];drops=[];V.classList.remove('crk','brk');$$('.gl,.gt,.tk,.bl',V).forEach(e=>e.animate([{opacity:0},{opacity:getComputedStyle(e).opacity}],{duration:600}));const l=$('.lv',V);l.animate([{transform:'translateY(346px)'},{transform:'none'}],{duration:1500,easing:'cubic-bezier(.22,.8,.24,1)'})}
const run=()=>{if(!cr){if(!cv.isConnected){document.body.appendChild(cv);size()}cr=requestAnimationFrame(draw)}};
const dot=(img,x,y,z,a)=>{if(y<-60||y>H+60||a<=0)return;g.globalAlpha=a;g.drawImage(img,x-z,y-z,z*2,z*2)};
function draw(t){cr=0;const real=lt?Math.min(.04,(t-lt)/1000):.016;lt=t;const T=(t-t0)/1000,slow=T<.42?.16:.16+.84*cl((T-.42)/.6),dt=real*slow,sy=scrollY;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);
  if(drops.length){const blue=1-cl((T-.25)/.7);
    if(T<.6){g.globalAlpha=.9*(1-T/.6);g.beginPath();g.roundRect(O.x+6*U,O.y+100*U-sy,60*U,334*U,[0,0,30*U,30*U]);const q=g.createLinearGradient(0,O.y+100*U-sy,0,O.y+434*U-sy);q.addColorStop(0,'#BFDDF0');q.addColorStop(1,'#7FB3D6');g.fillStyle=q;g.fill()}
    drops=drops.filter(d=>{d.vy+=1050*dt;d.vx*=1-.6*dt;d.x+=(d.vx+Math.sin(T*3+d.s)*16)*dt;d.y+=d.vy*dt;const a=1-cl((d.y-O.y-1500)/500);dot(BB,d.x,d.y-sy,d.z*U,a);if(blue>0)dot(BW,d.x,d.y-sy,d.z*U,a*blue);return a>0&&d.y-sy<H+900})}
  if(glass.length){const a=1-cl((T-1.5)/.9);g.lineJoin='round';glass=glass.filter(s=>{s.vy+=1500*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.a+=s.w*dt;s.f+=s.fw*dt;const y=s.y-sy;if(y>H+80||a<=0)return false;g.save();g.translate(s.x,y);g.rotate(s.a);g.scale(Math.cos(s.f),1);g.beginPath();s.q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.globalAlpha=a*(s.l+.25*Math.abs(Math.sin(s.f)));g.fillStyle='#E3EFF6';g.fill();g.globalAlpha=a*(.35+.6*cl(T/.5));g.lineWidth=1;g.strokeStyle='#8FB4CC';g.stroke();g.restore();return true})}
  if(homes.length){homes=homes.filter(h=>{const u=(t-h.t)/h.d;if(u<0)return true;if(u>=1){h.done&&h.done();return false}const e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,v=1-e,x=v*v*h.ax+2*v*e*h.cx+e*e*h.bx+Math.sin(u*8+h.s)*9*v,y=v*v*h.ay+2*v*e*h.cy+e*e*h.by;dot(BB,x,y-sy,h.z*(u>.86?1+(u-.86)*2:1),Math.min(1,u*8)*(u>.93?(1-u)/.07:1));return true})}
  if(glass.length||drops.length||homes.length)cr=requestAnimationFrame(draw);else{lt=0;g.clearRect(0,0,W,H)}}
// ---------- the next section: requests gather into pools
let ob=null;const formed=()=>pools.classList.remove('prep');
function gather(){const now=performance.now(),src=$('.gl',V).getBoundingClientRect(),sx=cl(src.left+src.width/2,60,innerWidth-60),top=scrollY-30;const P=pl.map(p=>{const r=p.getBoundingClientRect();return {p,x:r.left+r.width/2,y:r.top+scrollY+r.height/2,r:p.offsetWidth/2}});pools.classList.remove('prep');
  P.forEach((o,i)=>{const n=Math.round(9+o.r/9),del=i*130;const an=o.p.animate([{scale:0},{scale:.22,offset:.18},{scale:.62,offset:.55},{scale:1.07,offset:.8},{scale:.975,offset:.91},{scale:1}],{duration:1900,delay:850+del,easing:'cubic-bezier(.35,.1,.3,1)',fill:'backwards'});
    for(let k=0;k<n;k++){const a=rn()*6.3,q=o.r*.35*rn(),ax=sx+(rn()-.5)*innerWidth*.5,bx=o.x+Math.cos(a)*q,by=o.y+Math.sin(a)*q;homes.push({ax,ay:top-rn()*160,bx,by,cx:ax+(bx-ax)*.25,cy:top+(by-top)*.75,z:3+rn()*o.r*.13,t:now+del+k/n*1150,d:950+rn()*450,s:rn()*6})}});run()}
function watch(){ob&&ob.disconnect();if(!on()||C())return formed();const r=$('.pbox').getBoundingClientRect();if(r.bottom<0)return formed();pools.classList.add('prep');ob=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){ob.disconnect();gather()}},{rootMargin:'0px 0px -38% 0px'});ob.observe($('.pbox'))}
$$('.tg').forEach(x=>x.addEventListener('click',()=>{if(on()&&pools.classList.contains('prep')){ob&&ob.disconnect();formed()}},true));
function reset(){mark();if(raf){cancelAnimationFrame(raf);raf=0}glass=[];drops=[];homes=[];clearTimeout(arm);broken=false;V.classList.remove('crk','brk');R.classList.remove('broke','up','in','near');inside=null;unland();inn.style.visibility='';svg.style.visibility='';['--q','--e','--t','--l','--c','--ty'].forEach(k=>R.style.removeProperty(k));$$('.big-l .b').forEach(b=>{b._y=b._y||+b.getAttribute('y');b.setAttribute('y',b._y+(innerWidth<=760?2.5:0))});cam.removeAttribute('transform');if(on()){cur=prog();if(!C()&&cur>.72){broken=true;V.classList.add('brk');R.classList.add('broke')}place(cur)}watch()}
addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{size();if(on()){if(C()&&up)fit();place(cur);kick()}});reset();document.fonts&&document.fonts.ready.then(()=>on()&&place(cur));
})();
