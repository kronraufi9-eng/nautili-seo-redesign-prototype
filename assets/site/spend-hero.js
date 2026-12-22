/* Hero B: scroll drives the camera; the break and the falling requests run on time */
(function(){const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],R=document.documentElement,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sw=$('#spSw'),wrap=$('.hwrap'),sh=$('.sh'),svg=$('.tide svg'),cam=$('#cam'),V=$('.tg[data-t=Platform]'),tide=$('.tide'),pools=$('#pools'),pl=$$('.pool');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),seg=(p,a,b)=>cl((p-a)/(b-a)),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const on=()=>R.classList.contains('hb'),mark=()=>$$('button',sw).forEach(b=>b.classList.toggle('on',(b.dataset.h==='b')===on()));
$$('button',sw).forEach(b=>b.addEventListener('click',()=>{localStorage.setItem('spHero',b.dataset.h);const u=new URL(location.href);u.searchParams.delete('hero');history.replaceState(null,'',u);R.classList.toggle('hb',b.dataset.h==='b'&&!RM);reset();scrollTo({top:0,behavior:'instant'})}));
// ---------- camera
let cur=0,raf=0,last=0,broken=false,arm=0;const S0=3.3;
function prog(){const r=wrap.getBoundingClientRect();return cl(-r.top/Math.max(1,r.height-innerHeight))}
function place(p){const e=io(seg(p,.05,.56)),u=svg.clientWidth/632,sm=innerWidth<=980,top=svg.getBoundingClientRect().top-sh.getBoundingClientRect().top-(sm?parseFloat(getComputedStyle(tide).translate.split(' ')[1])||0:0);
  // the first vial sits with its cap just under the header (or under the copy on phones)
  const vx=sm?985:1004,vy=sm?6:(158-top)/u,cx=(vx-S0*796)/(1-S0),cy=(vy-S0*173)/(1-S0),s=Math.exp(Math.log(S0)*(1-e));
  cam.setAttribute('transform',s<1.0005?'':`translate(${((1-s)*cx).toFixed(3)} ${((1-s)*cy).toFixed(3)}) scale(${s.toFixed(4)})`);
  R.style.setProperty('--e',seg(e,.34,.8).toFixed(3));R.style.setProperty('--l',(1-seg(e,.04,.3)).toFixed(3));R.style.setProperty('--t',seg(e,.93,1).toFixed(3));R.classList.toggle('up',e>.45);
  if(sm){const c=1-seg(p,.1,.34);R.style.setProperty('--c',c.toFixed(3));const h=tide.offsetHeight,y=(innerHeight-h)/2-tide.offsetTop+10;R.style.setProperty('--ty',(Math.min(0,y)*io(seg(p,.12,.5))).toFixed(1)+'px')}
  if(p>.72&&!broken)crack();else if(p<.64&&broken)heal()}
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
function watch(){ob&&ob.disconnect();if(!on())return formed();const r=$('.pbox').getBoundingClientRect();if(r.bottom<0)return formed();pools.classList.add('prep');ob=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){ob.disconnect();gather()}},{rootMargin:'0px 0px -38% 0px'});ob.observe($('.pbox'))}
$$('.tg').forEach(x=>x.addEventListener('click',()=>{if(on()&&pools.classList.contains('prep')){ob&&ob.disconnect();formed()}},true));
function reset(){mark();if(raf){cancelAnimationFrame(raf);raf=0}glass=[];drops=[];homes=[];clearTimeout(arm);broken=false;V.classList.remove('crk','brk');R.classList.remove('broke','up');['--e','--t','--l','--c','--ty'].forEach(k=>R.style.removeProperty(k));$$('.big-l .b').forEach(b=>{b._y=b._y||+b.getAttribute('y');b.setAttribute('y',b._y+(innerWidth<=760?2.5:0))});cam.removeAttribute('transform');if(on()){cur=prog();if(cur>.72){broken=true;V.classList.add('brk');R.classList.add('broke')}place(cur)}watch()}
addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{size();if(on()){place(cur);kick()}});reset();document.fonts&&document.fonts.ready.then(()=>on()&&place(cur));
})();
