/* hero */
(()=>{
const clamp=(x)=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t;
const ease=(v,a,b)=>{let q=clamp((v-a)/(b-a));return q*q*(3-2*q)};
const plants=[[86,121,318,325,241,445],[560,14,336,434,725,447],[1051,12,406,436,1233,447],[22,491,377,507,206,997],[430,479,492,520,671,998],[934,463,592,540,1227,1002]];
const poses=[[0,0,211,219,136,210,388],[228,0,211,219,341,212,388],[452,0,211,219,557,212,388],[680,0,211,219,796,210,395],[0,224,218,226,130,447,398],[228,224,211,226,333,447,400],[452,224,211,226,556,447,400],[680,224,211,226,781,447,400]];
const pb=[0,2.42,3.6,5.0,5.45,5.78,8.15,9.1];
const extraPoses=[[49,23,661,701,530],[774,36,505,688,1160],[1498,37,505,687,1885]];
const growth=[0,2.4,3.6,4.8,6.25,7.75];
const sizes=[115,160,224,290,360,440];
function render(c,art,T,w,h,time){
 c.save();c.setTransform(w/900,0,0,h/600,0,0);c.clearRect(0,0,900,600);
 c.drawImage(art.bg,0,0,900,600);
 const grounded=ease(T,6.65,8.25); c.save();c.globalAlpha=grounded;c.drawImage(art.clean,0,0,900,600);c.restore();
 const px=587,py=mix(495,564,grounded);
 const finalGrowth=ease(T,6.35,8.75), treeWidthScale=mix(1,.92,finalGrowth), manScale=mix(1,.85,finalGrowth), manGround=mix(548,557,finalGrowth);
 const p= Math.max(0,growth.findLastIndex(x=>x<=T));
 const height = p===5?mix(440,550,ease(T,7.75,8.65)):mix(sizes[p],sizes[p+1],ease(T,growth[p],growth[p+1]));
 const fade=p===0?1:ease(T,growth[p],growth[p]+.43);
 function plant(i,a){
  const [sx,sy,sw,sh,ax,ay]=plants[i], s=height/sh, sxScale=s*treeWidthScale;
  c.save();c.globalAlpha=a;c.drawImage(art.plants,sx,sy,sw,sh,px+(sx-ax)*sxScale,py+(sy-ay)*s,sw*sxScale,sh*s);c.restore();
 }
 const sh=c.createRadialGradient(px,py+4,2,px,py+4,90);sh.addColorStop(0,'rgba(60,37,22,.24)');sh.addColorStop(1,'rgba(60,37,22,0)');
 c.save();c.translate(px,py+4);c.scale(1,.17);c.translate(-px,-py-4);c.fillStyle=sh;c.fillRect(px-91,py-91,182,182);c.restore();
 if(fade<1)plant(p-1,1-fade);plant(p,fade);
 // Single character: anchor shoes to the shared ground; short poses blend instead of changing the scene.
 let n=Math.max(0,pb.findLastIndex(x=>T>=x));
 const ma=n===0?1:ease(T,pb[n],pb[n]+.38), mx=mix(298,230,ease(T,4.8,6.2));
 const shadow=c.createRadialGradient(mx,manGround-1,2,mx,manGround-1,105);shadow.addColorStop(0,'rgba(49,28,15,.27)');shadow.addColorStop(1,'rgba(49,28,15,0)');
 c.save();c.translate(mx,manGround-1);c.scale(1,.15);c.translate(-mx,-manGround+1);c.fillStyle=shadow;c.fillRect(mx-107,manGround-108,214,214);c.restore();
 function man(j,a){if(j<3){const [sx,sy,sw,sh,ax]=extraPoses[j],s=382/sh; c.save();c.globalAlpha=a;c.drawImage(art.extra,sx,sy,sw,sh,mx+(sx-ax)*s,548-sh*s,sw*s,sh*s);c.restore();return;} const [sx,sy,sw,sh,ax,ay,H]=poses[j],s=H*manScale/(ay-sy-4);c.save();c.globalAlpha=a;c.drawImage(art.man,sx*1774/900,sy*887/450,sw*1774/900,sh*887/450,mx+(sx-ax)*s,manGround+(sy-ay)*s,sw*s,sh*s);c.restore()}
 if(ma<1)man(n-1,1-ma);man(n,ma);
 // Fertilizer falls from the mouth of the bag into the existing soil, no second plant.
 if(T<2.8){let strength=1-ease(T,2.36,2.8);
 const startX=mx+(680-530)*382/701,startY=548+(395-724)*382/701;
 for(let j=0;j<55;j++){const u=(time*.82+j*.131)%1;const x=mix(startX,px-8,u)+Math.sin(j*2.1)*11*u,y=mix(startY,py,Math.pow(u,1.65))+Math.sin(j)*5*u; c.save();c.globalAlpha=strength*Math.min(1,(1-u)*12);c.fillStyle=['#b18e56','#f1d39e','#d7b47b','#896442'][j%4];c.beginPath();c.ellipse(x,y,3.3+(j%4)*.35,2.5,j,0,Math.PI*2);c.fill();c.restore()}
 for(let j=0;j<3;j++){const u=(time*.55+j/3)%1;c.save();c.globalAlpha=strength*Math.min(1,u*9,(1-u)*8);c.translate(mix(startX+4,px-10,u),mix(startY-4,py-8,Math.pow(u,1.65)));c.rotate(.2+.25*u);c.font='bold 14px Arial';c.textAlign='center';c.fillStyle='#805131';c.fillText('HANA',0,0);c.restore()}}
 // Growth outcomes are anchored to the full canopy, not a separate image.
 const labels=[['LEADS',-.29,.22],['CUSTOMERS',.18,.18],['ORDERS',.31,.35],['APPS',-.12,.36],['WEBSITES',.13,.46],['SAAS',-.22,.53],['MARKETING',.10,.61],['SEO',-.04,.77]];
 const la=ease(T,6.45,8.2);
 if(la>0){for(let j=0;j<labels.length;j++){const [label,u,v]=labels[j],a=la*ease(T,6.45+j*.13,6.75+j*.13);if(a<=0)continue;
 const x=px+u*height*treeWidthScale,y=py-height+v*height+Math.sin(time*1.25+j)*1.7;
 c.save();c.globalAlpha=a;c.font='bold 13px Arial';const tw=c.measureText(label).width+17;c.shadowColor='rgba(31,28,8,.22)';c.shadowBlur=6;c.shadowOffsetY=2;c.fillStyle=j<3?'#f0ecd4':'#553c27';c.beginPath();c.roundRect(x-tw/2,y-11,tw,22,7);c.fill();c.shadowColor='transparent';c.fillStyle=j<3?'#36512b':'#fff6db';c.textAlign='center';c.textBaseline='middle';c.fillText(label,x,y);c.restore()}}
 function coin(x,y,r,spin,a){
 c.save();c.translate(x,y);c.scale(Math.max(.23,Math.abs(Math.cos(spin))),1);c.globalAlpha=a;c.shadowColor='rgba(105,67,24,.17)';c.shadowOffsetY=3;c.shadowBlur=5;
 let g=c.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#fff1ab');g.addColorStop(.43,'#eec96c');g.addColorStop(.75,'#c18a36');g.addColorStop(1,'#f6d77a');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill();c.shadowColor='transparent';c.strokeStyle='#f8e6a1';c.lineWidth=1.4;c.stroke();c.strokeStyle='#c39442';c.lineWidth=.8;c.beginPath();c.arc(0,0,r*.81,0,Math.PI*2);c.stroke();c.fillStyle='#80521d';c.font='bold '+Math.round(r*1.22)+'px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('₹',0,1);c.restore();
 }
 if(T>8.05){
 const money=ease(T,8.05,8.7);
 const hanging=[[-.35,.32],[-.22,.18],[.025,.27],[.27,.24],[.36,.44],[-.12,.64],[.21,.60],[-.30,.50]];
 for(let j=0;j<hanging.length;j++){const [u,v]=hanging[j],x=px+u*height*treeWidthScale,y=py-height+v*height,dx=Math.sin(time*1.6+j*1.4)*5,dy=24+(j%3)*4;c.save();c.globalAlpha=money*.85;c.strokeStyle='#b38a43';c.lineWidth=1.4;c.beginPath();c.moveTo(x,y);c.lineTo(x+dx,y+dy);c.stroke();c.restore();coin(x+dx,y+dy+12,14+(j%3)*2,.35*Math.sin(time+j),money);}
 for(let j=0;j<20;j++){let q=(time*.32+j*.197)%1,origin=px+Math.sin(j*5.19)*height*.34*treeWidthScale,ox=origin-(100+95*Math.sin(j*2.9))*q,oy=py-height+height*(.18+.25*(.5+.5*Math.sin(j*4.6)))+(360+30*Math.cos(j))*q;let a=ease(T,8.05,8.7)*Math.min(1,q*9,(1-q)*8);if(oy<580)coin(ox,oy,19+5*Math.sin(j*3.37),time*2.4+j,a);}}
 c.restore()
}

const stories=[
["01 / PLANT THE IDEA","Small<br>beginnings.","Big possibilities.","Your business deserves the right digital foundation. Let's grow it with HANA.","A kneeling businessman pours HANA fertilizer onto a small seedling."],
["02 / BUILD THE GROWTH","Give your<br>business","room to grow.","Websites, SaaS, mobile apps, SEO and digital marketing work together to reach more customers.","The businessman stands up in amazement as a single sapling grows into a tree."],
["03 / REAP THE REWARDS","More<br>customers.","More opportunity.","Turn digital visibility into leads, orders and revenue. Build your next chapter with HANA.","A delighted entrepreneur celebrates under a tall tree as money rains down."]];
const host=document.getElementById('hero'); const $=s=>host.querySelector(s),dots=[...host.querySelectorAll('.steps button')],stops=[...host.querySelectorAll('.stops div')],motion=matchMedia('(prefers-reduced-motion: reduce)'),art={man:new Image(),plants:new Image(),bg:new Image(),clean:new Image(),extra:new Image()},canvas=$('canvas'),ctx=canvas.getContext('2d');
let progress=0,previous=0,index=-1,raf=0,auto=0,paused=false;
const mobile=matchMedia('(max-width:760px)'),play=$('.hero-autoplay'),words=$('#words');
const navHeight=()=>document.getElementById('site-header').offsetHeight;
const heroTop=()=>host.getBoundingClientRect().top+scrollY;
const inHero=()=>host.getBoundingClientRect().bottom>navHeight()&&host.getBoundingClientRect().top<innerHeight;
function autoVisible(){
 const r=host.getBoundingClientRect();
 return Math.min(innerHeight,r.bottom)-Math.max(navHeight(),r.top)>=Math.min(r.height*.45,200);
}
function go(i){
 if(mobile.matches){if(paused)progress=[1.42,6.23,10][i];setStage(i);scheduleAuto(true);return}
 window.scrollTo({top:heroTop()-navHeight()+i*stops[0].offsetHeight,behavior:motion.matches?'instant':'smooth'});
}
dots.forEach((el,i)=>el.onclick=()=>go(i));
$('#next').onclick=()=>index===2?document.getElementById('hana-products').scrollIntoView({behavior:motion.matches?'instant':'smooth'}):go(index+1);
addEventListener('keydown',e=>{if(!mobile.matches&&inHero()&&!e.target.closest('input,textarea,button,a,[role=button]')&&['ArrowRight','ArrowLeft'].includes(e.key))go(Math.max(0,Math.min(2,index+(e.key==='ArrowRight'?1:-1))))});
function updateControl(){
 if(motion.matches){play.textContent='Next';play.setAttribute('aria-label','Next hero scene');play.setAttribute('aria-pressed','false');return}
 play.textContent=index===2&&!paused?'Replay':paused?'Play':'Pause';
 play.setAttribute('aria-label',index===2&&!paused?'Replay hero animation':paused?'Play hero animation':'Pause hero animation');
 play.setAttribute('aria-pressed',String(paused));
}
function setStage(i){
 if(i===index){if(inHero()&&!raf)run();return}
 index=i;const [label,title,accent,body,alt]=stories[i];
 $('.eyebrow').textContent=label;$('h1').innerHTML=title.replace('<br>',' <br>')+'<em>'+accent+'</em>';$('p').textContent=body;canvas.setAttribute('aria-label',alt);$('.counter b').textContent='0'+(i+1);dots.forEach((el,j)=>el.setAttribute('aria-current',String(i===j)));$('#next').textContent=i===2?'Continue ↓':'Scroll to grow ↓'; $('.hero-project').hidden=i!==2; $('.hero-caption span').textContent=['Every great business begins somewhere.','The right technology helps your business grow.','Growth becomes new opportunity.'][i];
 updateControl();
 if(!motion.matches)words.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:420});
 run();
}
function sync(){
 if(mobile.matches){if(index<0)setStage(0);else if(inHero()&&!raf)run();scheduleAuto();return}
 const i=Math.min(2,Math.max(0,Math.round((scrollY-heroTop()+navHeight())/Math.max(1,stops[0].offsetHeight))));
 setStage(i);
}
function scheduleAuto(reset=false){
 if(reset||!mobile.matches||!autoVisible()||document.hidden||motion.matches||paused||index>=2){clearTimeout(auto);auto=0}
 if(!mobile.matches||!autoVisible()||document.hidden||motion.matches||paused||index>=2||auto)return;
 auto=setTimeout(()=>{auto=0;if(autoVisible()&&!document.hidden&&!paused){setStage(index+1);scheduleAuto()}},index===0?4900:5600);
}
play.onclick=()=>{
 if(motion.matches){setStage((index+1)%3);return}
 if(index===2&&!paused){progress=0;setStage(0);scheduleAuto(true);return}
 paused=!paused;updateControl();run();scheduleAuto(true);
};
function run(){
 cancelAnimationFrame(raf);raf=0;if(!inHero()||!Object.values(art).every(a=>a.complete&&a.naturalWidth)||index<0)return;
 const now=performance.now(),dt=Math.min(.065,(now-previous)/1000);previous=now;
 const target=[1.42,6.23,10][index],freeze=mobile.matches&&paused;
 if(!freeze)progress=motion.matches?target:progress+Math.sign(target-progress)*Math.min(Math.abs(target-progress),dt*(target<progress?3:1.65));
 render(ctx,art,progress,canvas.width,canvas.height,motion.matches||freeze?4:now/1000);
 if(!motion.matches&&!freeze&&!document.hidden)raf=requestAnimationFrame(run);
}
new ResizeObserver(()=>{const d=Math.min(2,devicePixelRatio||1);canvas.width=Math.max(1,Math.round(canvas.clientWidth*d));canvas.height=Math.max(1,Math.round(canvas.clientHeight*d));sync();run()}).observe($('.scene'));
addEventListener('scroll',sync,{passive:true});
mobile.addEventListener('change',()=>{paused=false;sync();scheduleAuto(true);updateControl();run()});
motion.addEventListener('change',()=>{if(motion.matches){paused=false;play.textContent='Next';play.setAttribute('aria-label','Next hero scene')}else updateControl();run();scheduleAuto(true)});
document.addEventListener('visibilitychange',()=>{run();scheduleAuto(true)});
sync();for(const img of Object.values(art))img.onload=run;
art.man.src="assets/070253104b919f.png";
art.plants.src="assets/76721850081696.png";
art.clean.src="assets/db0566be65d9c2.png";
art.extra.src="assets/7cc43e4f55cb0a.png";
art.bg.src="assets/192fda79ee4fc2.png";
if(motion.matches){play.textContent='Next';play.setAttribute('aria-label','Next hero scene')}
scheduleAuto();
})();

/* products */

(()=>{
const root=document.querySelector('#hana-products'),modal=root.querySelector('dialog'),full=modal.querySelector('img'),grid=root.querySelector('.hp-grid');
const staticMode=matchMedia('(max-width:760px), (hover:none) and (pointer:coarse)');
root.style.setProperty('--sheet','url("assets/54223cd5b6b990.webp")');
const products=[
['HANA E-com','Track orders, stock and sales across all your stores in one dashboard.','assets/a4f13543a191b2.webp','#fff8f0',[0,1,6]],
['HANA MySite','Manage projects, materials, attendance and budgets across construction sites.','assets/9ed35a8a96a001.webp','#f7f7f6',[1,2,3]],
['OKOK Matrimony','Create a profile, discover compatible matches and connect with families.','assets/ecb9c9d476c593.webp','#fff9ee',[0,1,14]]
];
const activate=card=>root.querySelectorAll('.hp-card').forEach(el=>el.classList.toggle('on',!staticMode.matches&&el===card));
function renderProducts(){
 if(modal.open)modal.close();
 grid.replaceChildren();
 for(const [name,description,url,paper,icons] of products){
  const card=document.createElement('article'),isStatic=staticMode.matches;
  card.className='hp-card'+(isStatic?' hp-static':'');card.id=['hana-ecom','hana-mysite','okok-matrimony'][products.findIndex(p=>p[0]===name)];card.style.setProperty('--paper',paper);
  card.innerHTML=isStatic?'<div class="hp-screen"><img alt=""></div><h3></h3><p></p>':'<div class="hp-tech" aria-hidden="true"></div><button type="button" class="hp-screen"><img alt=""></button><h3></h3><p></p><button type="button" class="hp-action"><span>Explore product</span><b aria-hidden="true">↗</b></button>';
  card.querySelector('h3').textContent=name;
  card.querySelector('p').textContent=description;
  const screen=card.querySelector('.hp-screen'),pic=screen.firstChild;
  pic.src=url;pic.alt=name+' tablet preview';
  if(!isStatic){
   screen.setAttribute('aria-label','Show technology icons for '+name);
   icons.forEach((n,j)=>{
    const tile=document.createElement('span');
    tile.style.cssText='--x:'+n%4*100/3+'%;--y:'+Math.floor(n/4)*100/3+'%;--delay:'+j*70+'ms;--phase:'+(-j*.78)+'s';
    tile.append(document.createElement('i'));card.firstChild.append(tile);
   });
   card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')activate(card)});
   card.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!card.matches(':has(:focus-visible)'))activate(null)});
   card.addEventListener('focusin',()=>activate(card));
   card.addEventListener('focusout',()=>{if(card.classList.contains('on'))activate(null)});
   card.addEventListener('click',()=>activate(card));
   card.querySelector('.hp-action').onclick=e=>{e.stopPropagation();if(staticMode.matches)return;full.src=url;full.alt=pic.alt;modal.querySelector('strong').textContent=name;modal.showModal()};
  }
  grid.append(card);
 }
}
renderProducts();
staticMode.addEventListener('change',renderProducts);
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.hp-card'))activate(null)});
modal.querySelector('button').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
})();


/* expertise-section */

(()=>{
const section=document.querySelector('#expertise'), grid=section.querySelector('.hx-list');
const services=[
['SaaS Development','Manage stores, orders and inventory from one dashboard.','HANA MCP commerce dashboard','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',false],
['Mobile App Development','Let customers find and book services on Android and iOS.','Home services app','M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2 M10 5h4 M11 19h2',true],
['Web Development','Build responsive websites for visitors to search, sign up and connect.','OKOK Matrimony website','M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2 M2 9h20 M6 6.5h.1 M9 6.5h.1',false],
['UI/UX Design','Explore layouts and interactions with a clickable prototype.','Figma interface design','M3 21l1-5L17 3q1-1 2 0l2 2q1 1 0 2L8 20z M14 6l4 4 M4 16l4 4',false],
['SEO','Help customers find your products in search results.','Product search results','M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M16 16l6 6 M6 12l3-3 2 2 3-4',false],
['Digital Marketing','Reach new audiences through email, social media and ads.','Digital marketing campaign','M3 10l16-6v15L3 14z M7 16l2 5h3l-2-5 M22 10v3',true],
['WhatsApp & Instagram Automation','Automate replies, capture leads and follow up with customers across WhatsApp and Instagram.','Messaging and social media automation','M4 4h16q1 0 1 1v10q0 1-1 1H10l-5 4v-4H4q-1 0-1-1V5q0-1 1-1 M8 10h2m2 0h2m2 0h1 M16 4l-2 4h3l-2 4',true],
['Custom AI Development','Create your own branded AI assistants and intelligent tools for your business.','Custom branded AI assistant','M8 7h8q3 0 3 3v7q0 2-2 2H7q-2 0-2-2v-7q0-3 3-3 M12 7V3 M10 12h.2 M14 12h.2 M9 16h6 M3 11v5 M21 11v5',true]
];
const images=["assets/381cdbd95a950d.webp","assets/88b77b0859593b.webp","assets/a3ae7272ab4d86.webp","assets/92f3a8b70654ec.webp","assets/a90c42e5a0f550.webp","assets/8b4c631521160a.webp","assets/5a584b10c006c0.webp","assets/daf836132a1899.webp"];
let current=null,previewFrame=0;
const closingTimers=new Map(),staticMode=matchMedia('(max-width:760px), (hover:none) and (pointer:coarse)');
// Always rise vertically from the card's own top edge. Only horizontal
// clamping is applied at the edges of the viewport; no vertical fallback.
function previewPlacement(box,vw){
 const margin=12,mobile=vw<=760;
 const w=Math.min(vw-margin*2,mobile?Math.min(278,Math.max(240,box.width*1.65)):Math.min(440,Math.max(300,box.width*.98)));
 const h=Math.min(mobile?225:295,w*(mobile?.80:.76));
 const left=Math.max(margin,Math.min(vw-margin-w,box.left+(box.width-w)/2));
 return {x:left-box.left,w,h};
}
function positionPreview(button){
 const {x,w,h}=previewPlacement(button.getBoundingClientRect(),document.documentElement.clientWidth);
 for(const [key,value] of Object.entries({x,w,h}))button.style.setProperty('--preview-'+key,value+'px');
}
function updateLayer(){
 section.classList.toggle('has-preview',!!current||closingTimers.size>0);
}
function finishClosing(button){
 clearTimeout(closingTimers.get(button));
 closingTimers.delete(button);button.classList.remove('closing');updateLayer();
}
function closeCard(button){
 button.classList.add('closing');
 button.classList.remove('up');
 button.setAttribute('aria-pressed','false');
 button.querySelector('.hx-foot span').textContent='Preview demo';
 clearTimeout(closingTimers.get(button));
 closingTimers.set(button,setTimeout(()=>finishClosing(button),620));
}
function show(next){
 if(staticMode.matches&&next)return;
 if(current===next){if(next)positionPreview(next);return}
 if(current)closeCard(current);
 current=next;
 if(next){
  finishClosing(next);positionPreview(next);
  next.classList.add('up');next.setAttribute('aria-pressed','true');
  next.querySelector('.hx-foot span').textContent='Close preview';
 }
 updateLayer();
}
function refreshPreview(){
 if(!current||previewFrame)return;
 previewFrame=requestAnimationFrame(()=>{
  previewFrame=0;if(!current)return;
  const box=current.getBoundingClientRect(),nav=document.querySelector('.site-header');
  const top=nav?.getBoundingClientRect().bottom||0;
  // A tapped preview is tied to its card, never left floating over another
  // section once that card has moved off the visible screen.
  if(box.bottom<=top||box.top>=innerHeight){show(null);return}
  positionPreview(current);
 });
}
addEventListener('scroll',refreshPreview,{passive:true});
addEventListener('resize',refreshPreview,{passive:true});
function renderServices(){
 // Rebuild the semantic card type when switching between desktop and mobile,
 // clearing active/closing previews rather than leaving an invisible button.
 if(previewFrame){cancelAnimationFrame(previewFrame);previewFrame=0}
 closingTimers.forEach(timer=>clearTimeout(timer));closingTimers.clear();
 current=null;updateLayer();grid.replaceChildren();
 const isStatic=staticMode.matches;
 section.querySelector('.hx-head p').textContent=isStatic?'Practical digital solutions for every stage of your business.':'Hover over a service or select its card to see the preview rise above it.';
 services.forEach(([name,copy,alt,path,cut],i)=>{
  const card=document.createElement(isStatic?'article':'button');
  card.id=['service-saas','service-app','service-web','service-design','service-seo','service-marketing','service-automation','service-ai'][i];
  if(isStatic)card.className='hx-static-card';
  else{card.type='button';card.setAttribute('aria-pressed','false');card.setAttribute('aria-label',name+' — '+alt+' preview')}
  const body='<span class="hx-body"><span class="hx-top"><svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg><small></small></span><strong></strong><span class="hx-copy"></span>'+(!isStatic?'<span class="hx-foot"><span>Preview demo</span><b aria-hidden="true">↗</b></span>':'')+'</span>';
  card.innerHTML=(!isStatic?'<span class="hx-view"><span class="hx-model"><img draggable="false"></span></span>':'')+body;
  card.querySelector('path').setAttribute('d',path);
  card.querySelector('small').textContent=String(i+1).padStart(2,'0');
  card.querySelector('strong').textContent=name;
  card.querySelector('.hx-copy').textContent=copy;
  if(!isStatic){
   const img=card.querySelector('img');img.src=images[i];img.alt=alt;
   if(cut)img.parentNode.classList.add('hx-cut');
   card.onpointerenter=e=>{if(e.pointerType==='mouse')show(card)};
   card.onpointermove=e=>{
    if(e.pointerType!=='mouse'||current!==card)return;
    const box=card.getBoundingClientRect();
    card.style.setProperty('--yaw',((e.clientX-box.left)/box.width-.5)*13+'deg');
    card.style.setProperty('--pitch',6-8*(e.clientY-box.top)/box.height+'deg');
   };
   card.onpointerleave=e=>{if(e.pointerType==='mouse'&&current===card)show(null)};
   card.onclick=()=>show(current===card?null:card);
   card.onblur=()=>{if(current===card)show(null)};
  }
  grid.append(card);
 });
}
renderServices();
staticMode.addEventListener('change',renderServices);
// Desktop only; mobile cards are static articles with no preview controls.
document.addEventListener('pointerdown',e=>{if(!grid.contains(e.target))show(null)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')show(null)});
})();


/* process */

(()=>{
 const section=document.getElementById('how-we-work');
 section.querySelectorAll('li:not(:last-child)').forEach(step=>{
 step.insertAdjacentHTML('beforeend','<span class="link" aria-hidden="true"><svg viewBox="0 0 25 20"><path d="M4 3l7 7-7 7M14 3l7 7-7 7"/></svg></span>');
 });
 const control=section.querySelector('button');
 function pause(value){
 section.classList.toggle('paused',value);
 control.textContent=value?'Play animation':'Pause animation';
 }
 pause(matchMedia('(prefers-reduced-motion: reduce)').matches);
 control.onclick=()=>pause(!section.classList.contains('paused'));
})();


/* mission */

(()=>{
 const cards=document.querySelectorAll('#hana-mission article');
 if(!('IntersectionObserver' in window)){
   cards.forEach(card=>card.classList.add('hm-visible'));
   return;
 }
 const observer=new IntersectionObserver(entries=>{
   let delay=0;
   for(const entry of entries){
     const card=entry.target;
     card.classList.toggle('hm-visible',entry.isIntersecting);
     if(entry.intersectionRatio>=.12&&!card.classList.contains('hm-seen')){
       card.style.setProperty('--lag',delay+'ms');
       card.classList.add('hm-seen');
       delay+=90;
     }
   }
 },{threshold:[0,.12]});
 cards.forEach(card=>observer.observe(card));
})();


/* work */

(()=>{
const root=document.getElementById('hana-work');
const art = document.getElementById('hw-art');
function showScreen(target,type,pos){
 const img=art.cloneNode(false);
 img.removeAttribute('id'); img.removeAttribute('hidden'); img.removeAttribute('aria-hidden');
 const [x,y]=pos.split(' ').map(parseFloat);
 const phone=type==='app';
 img.style.width=phone?'600%':'200%';
 img.style.height='200%';
 img.style.left=-(phone?x*5:x)+'%';
 img.style.top=-y+'%';
 target.replaceChildren(img);
}
const grid=root.querySelector('.hw-grid'),dialog=root.querySelector('dialog');
const items=[
 ['Gift storefront','E-commerce design concept','tablet','#e4c2a7','0% 0%'],
 ['Construction presence','Business website concept','tablet','#d4d7c8','100% 0%'],
 ['Mobile learning','Learning app concept','app','#e5d8b6','20% 100%'],
 ['Business operations','SaaS dashboard concept','saas','#c7d1c0','100% 100%']
];
const auto=matchMedia('(hover:none), (pointer:coarse), (max-width:760px)');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
items.forEach(([title,desc,type,tone,pos])=>{
 const card=document.createElement('article');
 card.className='hw-item '+type;
 card.style.setProperty('--tone',tone);
 card.innerHTML='<button type="button" class="hw-stage"></button><h3></h3><p></p><div class="hw-actions"><button type="button">View concept ↗</button><button type="button">3D preview</button></div>';
 const stage=card.firstChild;
 stage.setAttribute('aria-label',title+' — fan out screens');
 card.querySelector('h3').textContent=title;
 card.querySelector('p').textContent=desc;
 const [open,toggle]=card.querySelectorAll('.hw-actions button');
 ['left','right','front'].forEach((layer,j)=>{
 const device=document.createElement('span');
 device.className='hw-device '+layer;
 device.setAttribute('aria-hidden','true');
 device.innerHTML='<span class="hw-glass"></span>';
 showScreen(device.firstElementChild,type,type==='app'?['0% 100%','40% 100%',pos][j]:pos);
 stage.append(device);
 });
 grid.append(card);
 let manual=null,hover=false,visible=false;
 function refresh(){
 const on=manual??(hover||(auto.matches&&visible&&!reduced.matches));
 card.classList.toggle('active',on);
 [toggle,stage].forEach(el=>el.setAttribute('aria-pressed',String(on)));
 }
 card.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=true;refresh()}};
 card.onpointerleave=e=>{if(e.pointerType==='mouse'){hover=false;manual=null;refresh()}};
 stage.onclick=toggle.onclick=()=>{manual=!card.classList.contains('active');refresh()};
 card.onkeydown=e=>{if(e.key==='Escape'){manual=false;refresh()}};
 open.onclick=()=>{
 dialog.querySelector('strong').textContent=title;
 const view=dialog.querySelector('.hw-large');
 view.classList.toggle('phone',type==='app');
 showScreen(view,type,pos);
 dialog.showModal();
 };
 const observer=new IntersectionObserver(entries=>{
 visible=entries[0].intersectionRatio>=.55;
 if(!visible)manual=null;
 refresh();
 },{threshold:[0,.55]});
 observer.observe(stage);
 auto.addEventListener('change',refresh);
 reduced.addEventListener('change',refresh);
 refresh();
});
dialog.querySelector('button').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
})();


/* industries */

(() => {
const config = [
 {name:"Retail & E-commerce",description:"Online store and inventory",sign:"SHOP",finalSign:"MARKET MALL",type:"retail",walls:["#e2c7a9","#aa8060","#b99573"],glass:"#5c7975",trim:"#6c513c"},
 {name:"Construction",description:"Project planning and site operations",sign:"SITE OFFICE",finalSign:"CONSTRUCTION",type:"construction",walls:["#d6c5ae","#9c8b76","#c1aa90"],glass:"#668080",trim:"#735a42"},
 {name:"Education",description:"Learning and student management",sign:"SCHOOL",finalSign:"ACADEMY",type:"education",walls:["#e7d5bb","#ac957d","#cbb69a"],glass:"#638394",trim:"#79634c"},
 {name:"Healthcare",description:"Appointments and patient workflows",sign:"CLINIC",finalSign:"MEDICAL CENTRE",type:"health",walls:["#f1e8dc","#b4a79a","#d0bfae"],glass:"#6c9998",trim:"#617d74"},
 {name:"Manufacturing",description:"Production and dispatch workflows",sign:"WORKSHOP",finalSign:"FACTORY",type:"factory",walls:["#cfc5b0","#8d8974","#a8a18a"],glass:"#77857b",trim:"#62634e"},
 {name:"Service Businesses",description:"Lead and customer management",sign:"OFFICE",finalSign:"BUSINESS CENTRE",type:"service",walls:["#ddcbb9","#a08d7b","#b8a490"],glass:"#647c7c",trim:"#594335"}
];
const growthLabels=[
 ["More customers","More orders","More sales"],
 ["More projects","Better planning","Faster delivery"],
 ["More admissions","Better learning","More reach"],
 ["More patients","Better care","More appointments"],
 ["More production","Faster dispatch","More orders"],
 ["More leads","More clients","More bookings"]
];
const grid=document.querySelector('.ind-grid'),atlas=document.getElementById('people');
const auto=matchMedia('(hover:none), (pointer:coarse), (max-width:760px)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const smooth=n=>{n=clamp(n);return n*n*(3-2*n)};
const palette=(ctx,a,b,x,y,x2,y2)=>{let g=ctx.createLinearGradient(x,y,x2,y2);g.addColorStop(0,a);g.addColorStop(1,b);return g};
// All architecture uses fixed isometric world coordinates. A growing module
// translates in elevation only, then locks to the same coordinates as its base.
function drawScene(ctx, W,H,c,p) {
 const k=Math.min(W/660,H/356)*1.12;
 const ox=W*.52,oy=H*.66;
 const project=(x,y,z=0)=>[ox+(x-y)*k*.88,oy+(x+y)*k*.40-z*k];
 const poly=(points,fill,stroke,line=.7)=>{ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=line*k;ctx.stroke()}};
 const face=(p,fill,stroke)=>poly(p.map(v=>project(...v)),fill,stroke);
 const line3=(a,b,stroke,width=1)=>{const aa=project(...a),bb=project(...b);ctx.beginPath();ctx.moveTo(...aa);ctx.lineTo(...bb);ctx.strokeStyle=stroke;ctx.lineWidth=width*k;ctx.stroke()};
 const box=(x,y,z,w,d,h,colors)=>{const X=x+w,Y=y+d,Z=z+h;face([[x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z]],colors[0]);face([[X,y,z],[X,Y,z],[X,Y,Z],[X,y,Z]],colors[1]);face([[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],colors[2]);};
 function front(x,y,z,w,h,fill){face([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],fill)}
 function side(x,y,z,d,h,fill){face([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],fill)}
 function windowFront(x,y,z,w,h,glass=c.glass,door=false){
   front(x-1,y+.35,z-1,w+2,h+2,c.trim);front(x,y+.65,z,w,h,glass);
   front(x+1,y+.85,z+h*.55,w-2,h*.40,"#d7e4d12d");
   face([[x+2,y+.9,z+2],[x+w*.46,y+.9,z+2],[x+w*.94,y+.9,z+h-2],[x+w*.60,y+.9,z+h-2]],"#f4e9cc33");
   front(x+w/2-.7,y+1,z,1.4,h,"#ebd8b5a8");
   if(!door)front(x,y+1,z+h*.49,w,1,"#ddceb6a0");
 }
 function windowSide(x,y,z,d,h){
   side(x+.35,y-1,z-1,d+2,h+2,c.trim);side(x+.6,y,z,d,h,c.glass);
   side(x+.8,y+1,z+h*.53,d-2,h*.41,"#d2e4dd38");side(x+.9,y+d*.52,z,1,h,"#d4cbb8a8");
 }
 function sign(x,y,z,w,h,label) {
   front(x,y+.5,z,w,h,c.trim);
   const a=project(x,y+1,z+h),b=project(x+w,y+1,z+h),d=project(x,y+1,z);
   ctx.save();ctx.transform((b[0]-a[0])/w,(b[1]-a[1])/w,(d[0]-a[0])/h,(d[1]-a[1])/h,a[0],a[1]);
   ctx.font='bold '+Math.min(9,w/(label.length*.63))+'px Arial';ctx.fillStyle='#fff5e4';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,w*.5,h*.52);ctx.restore();
 }
 function building(b,t,final=false){
  let a=smooth(t), drop=(1-a)*57, z=b.z+drop;
  if(a<=0)return;
  ctx.save();ctx.globalAlpha=clamp(a*2.9);
  const {x,y,w,d,h}=b;
  // Foundations, facade, glazing, parapets and roof are independent volumes.
  const skeletal=c.type==='construction'&&b.exposed;
  if(skeletal){
    box(x,y,z,w,d,4,["#b8a897","#8a7d70","#dfd2bc"]);
    for(let i=3;i<w-2;i+=21)for(let j of [3,d-5])box(x+i,y+j,z+4,3,3,h-4,["#b7aa99","#82766a","#d7cbbc"]);
  }else{
    box(x,y,z,w,d,h,c.walls);
  }
  if(!skeletal)for(let i=7;i<w-10;i+=23){let ww=Math.min(16,w-i-6);if(ww<7)continue;windowFront(x+i,y+d,z+5,ww,h-13,c.glass,b.ground&&i===7)}
  if(!skeletal)for(let j=7;j<d-10;j+=23){let dd=Math.min(15,d-j-6);if(dd>=7)windowSide(x+w,y+j,z+5,dd,h-13)}
  // Actual cornice slabs have thickness and project beyond the wall.
  box(x-2,y-2,z+h,w+4,d+4,3.8,["#b69b7e","#8e755e","#f2dfc6"]);
  if(!skeletal&&c.type==='service'){
    front(x+2,y+d+.9,z+5,w-4,h-11,"#506e72c9");
    for(let i=8;i<w-3;i+=10)front(x+i,y+d+1.1,z+5,1.1,h-11,"#d8cdbd");
    front(x+2,y+d+1.1,z+h*.58,w-4,1.1,"#d8cdbd");
    face([[x+3,y+d+1.2,z+5],[x+w*.32,y+d+1.2,z+5],[x+w*.68,y+d+1.2,z+h-6],[x+w*.42,y+d+1.2,z+h-6]],"#e2f0e62a");
  }
  if(c.type==='factory'){
    for(let j=3;j<d-4;j+=16){
     let Y=y+j, D=Math.min(13,d-j-2);
     face([[x,Y,z+h+4],[x+w,Y,z+h+4],[x+w,Y+D,z+h+14],[x,Y+D,z+h+14]],"#898b73");
     face([[x,Y+D,z+h+14],[x+w,Y+D,z+h+14],[x+w,Y+D+2,z+h+4],[x,Y+D+2,z+h+4]],"#d9dace");
     face([[x+w,Y,z+h+4],[x+w,Y+D,z+h+14],[x+w,Y+D+2,z+h+4]],"#a69c87");
    }
    if(b.ground){front(x+w*.30,y+d+.8,z+1,w*.45,h*.53,"#6f7061");for(let q=5;q<h*.53;q+=4)front(x+w*.30,y+d+1,z+q,w*.45,.8,"#b1b0a0")}
  }
  if(b.ground){box(x-3,y+d-2,z+h-9,w+6,9,2.1,[c.trim,"#876e54","#d7bfa2"]);sign(x+Math.max(5,(w-58)/2),y+d+7,z+h-8,Math.min(w-10,58),7,b.main?c.sign:c.type==='factory'?"UNIT":"");}
  if(c.type==='retail'&&b.ground){
    const awningY=y+d+9, awningZ=z+h-9;
    for(let i=0;i<w;i+=8){let a=Math.min(8,w-i);face([[x+i,y+d,awningZ],[x+i+a,y+d,awningZ],[x+i+a,awningY,awningZ-5],[x+i,awningY,awningZ-5]],i%16===0?"#a48462":"#e9d2af");}
    for(let i=8;i<w-12;i+=15){front(x+i,y+d+1,z+6,8,8,"#c7b18a");front(x+i+1,y+d+1.2,z+7,6,1.5,"#f5e0b5")}
  }
  if(c.type==='education'&&final){face([[x-1,y+d+1,z+h+4],[x+w+1,y+d+1,z+h+4],[x+w/2,y+d+1,z+h+17]],"#efe4cc");face([[x-1,y+d+1,z+h+4],[x+w/2,y+d+1,z+h+17],[x+w/2,y-1,z+h+17],[x-1,y-1,z+h+4]],"#c5aa8a");face([[x+w/2,y+d+1,z+h+17],[x+w+1,y+d+1,z+h+4],[x+w+1,y-1,z+h+4],[x+w/2,y-1,z+h+17]],"#ad9175")}
  if(c.type==='health'&&b.ground){box(x+w*.27,y+d,z+1,w*.48,11,2,[c.walls[0],c.walls[1],"#ece4d8"]);box(x+w*.30,y+d,z+3,w*.42,7,2,[c.walls[0],c.walls[1],"#fbf2e5"])}
  if(final&&b.main){sign(x+5,y+d,z+h-10,w-10,9,c.finalSign)}
  if(b.roof){box(x+w*.58,y+d*.16,z+h+4,w*.22,d*.26,5,["#b9a891","#847a6a","#e4d7be"]);for(let i=0;i<3;i++)line3([x+w*.60,y+d*.20+i*2,z+h+9],[x+w*.78,y+d*.20+i*2,z+h+9],"#7a7264",.7)}
  if(c.type==='construction'&&b.exposed){for(let a=4;a<w;a+=22){box(x+a,y+3,z+h+3,2,2,13,["#938373","#665e52","#c7b8a5"]);box(x+a,y+d-4,z+h+3,2,2,13,["#938373","#665e52","#c7b8a5"])}}
  ctx.restore();
 }
 function tree(x,y,size=1){
   const [px,py]=project(x,y,0);ctx.save();ctx.fillStyle='#4b583321';ctx.beginPath();ctx.ellipse(px+5*k,py+3*k,13*k*size,5*k*size,.18,0,Math.PI*2);ctx.fill();ctx.restore();
   box(x-1,y-1,0,2.5,2.5,15*size,["#8c6a47","#684b34","#b68d63"]);
   const [tx,ty]=project(x,y,15*size);for(let [dx,dy,r,col] of [[-5,1,7,"#506450"],[5,-3,7,"#617453"],[0,-7,8,"#71875e"],[-4,-7,5,"#91a276"]]){ctx.fillStyle=col;ctx.beginPath();ctx.arc(tx+dx*k*size,ty+dy*k*size,r*k*size,0,Math.PI*2);ctx.fill()}
 }
 function car(x,y,color){box(x,y,0,25,11,4,[color,"#6f716a","#ddd7ca"]);box(x+7,y+1,4,11,9,6,[color,"#607471","#d2ded9"]);box(x+1,y+10,0,4,2,3,["#3b3732","#393530","#5c5650"]);box(x+19,y+10,0,4,2,3,["#3b3732","#393530","#5c5650"])}
 ctx.clearRect(0,0,W,H);
 // A fixed foundation gives a visible sense of real expansion.
 const shadow=project(5,5,-9);ctx.save();ctx.fillStyle="#67452c33";ctx.filter='blur('+6*k+'px)';ctx.beginPath();ctx.ellipse(shadow[0],shadow[1],175*k,42*k,0,0,Math.PI*2);ctx.fill();ctx.restore();
 box(-138,-91,-8,252,180,8,["#b9a78d","#9e8c73","#ddcfb7"]);
 face([[-134,-87,.1],[110,-87,.1],[110,84,.1],[-134,84,.1]],"#cbbda4");
 // Paved plaza and perimeter landscape.
 for(let i=-130;i<112;i+=15)line3([i,64,.25],[i,84,.25],"#ad9e83",.45);
 for(let y=64;y<84;y+=7)line3([-130,y,.25],[112,y,.25],"#ad9e83",.45);
 const ground={x:-47,y:-31,z:0,w:82,d:63,h:48,ground:true,main:true,roof:true};
 const parts=c.type==='factory' ? [
  {x:-125,y:-31,z:0,w:77,d:63,h:48,ground:true,roof:true},
  {x:36,y:-31,z:0,w:66,d:63,h:48,ground:true,roof:true},
  {x:-47,y:-79,z:0,w:149,d:47,h:57,roof:true},
  {x:-125,y:-79,z:0,w:77,d:47,h:57,roof:true}
 ] : [
  {x:-124,y:-31,z:0,w:76,d:63,h:48,ground:true},
  {x:36,y:-31,z:0,w:66,d:63,h:48,ground:true},
  {x:-47,y:-31,z:52,w:82,d:63,h:43,main:true,roof:true},
  {x:-124,y:-31,z:52,w:76,d:63,h:36,roof:true,exposed:c.type==='construction'},
  {x:36,y:-31,z:52,w:66,d:63,h:36,roof:true,exposed:c.type==='construction'}
 ];
 if(c.type==='retail')parts.push({x:-39,y:-25,z:99,w:65,d:46,h:19,main:true,roof:false});
 if(c.type==='health')parts.push({x:-36,y:-21,z:99,w:59,d:43,h:19,main:true,roof:false});
 // Back modules are painted first. Within a vertical column, lower floors
 // are always painted before upper floors, including while they descend.
 const modules=[{b:ground,t:1,index:-1},...parts.map((b,i)=>({b,t:clamp(p*(parts.length+.2)-i),index:i}))];
 modules.sort((a,b)=>a.b.z-b.b.z || (a.b.x+a.b.y)-(b.b.x+b.b.y));
 modules.forEach(({b,t,index})=>building({...b,roof:b.roof&&!(index===-1&&c.type!=='factory'&&p>.49)&&!(index===2&&parts.length===6&&p>.82)},t,(index===2||index===5)&&c.type!=='factory'));
 if(c.type==='health'&&p>.87){const a=smooth((p-.87)/.13);ctx.save();ctx.globalAlpha=a;front(-8,22.9,103,4,12,"#e6f3e6");front(-12,23,107,12,4,"#e6f3e6");ctx.restore()}
 if(c.type==='education'&&p>.52){const [x,y]=project(-5,32.8,75);ctx.fillStyle='#f4ead7';ctx.strokeStyle='#887154';ctx.lineWidth=1.8*k;ctx.beginPath();ctx.arc(x,y,8*k,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-5*k);ctx.moveTo(x,y);ctx.lineTo(x+3*k,y+2*k);ctx.stroke()}
 if(c.type==='construction'&&p>.18){let a=smooth((p-.18)/.25),z=122*a;box(85,-68,0,5,5,z,["#c39843","#927034","#e3bc66"]);box(3,-68,z,126,5,4,["#c39843","#927034","#e3bc66"]);line3([13,-66,z],[13,-66,z-26*a],"#725d40",.9);box(11,-68,z-26*a,4,4,3,["#aa8650","#705737","#d0ad72"])}
 tree(-119,52,1);tree(98,49,1.0);tree(-100,64,.7);tree(100,-65,.75);
 if(p>.12){ctx.save();ctx.globalAlpha=smooth((p-.12)/.18);car(-60,58,c.type==='health'?"#f5eee3":"#b48265");car(51,57,"#c4c1aa");ctx.restore()}
}

const finishedArt=document.getElementById("completed-buildings");
const regions=[[0,39,693,326],[693,39,693,326],[1386,39,693,326],[0,392,693,364],[693,392,693,364],[1386,392,693,364]];
function renderIndustry(ctx,width,height,c,index,p){
 const ready=finishedArt.complete && finishedArt.naturalWidth>0;
 const mix=ready?smooth((p-.81)/.19):0;
 if(mix<1)drawScene(ctx,width,height,c,clamp(p/.81));
 else ctx.clearRect(0,0,width,height);
 if(mix<=0)return;
 ctx.save();
 if(mix<1){
   ctx.globalCompositeOperation="destination-out";
   ctx.fillStyle="black";
   ctx.globalAlpha=mix;
   ctx.fillRect(0,0,width,height);
   ctx.globalCompositeOperation="source-over";
 }
 const [sx,sy,sw,sh]=regions[index];
 const fit=Math.min(width*.96/sw,height*.85/sh);
 const w=sw*fit,h=sh*fit;
 ctx.globalAlpha=mix;
 ctx.imageSmoothingEnabled=true;
 ctx.imageSmoothingQuality='high';
 ctx.drawImage(finishedArt,sx,sy,sw,sh,(width-w)/2,(height-h)*.63,w,h);
 ctx.restore();
}
config.forEach((c,index)=>{
 const card=document.createElement('article');card.className='ind-card';card.style.setProperty('--column',index);
 card.innerHTML='<div class="ind-scene"><canvas aria-label="Animated architectural growth illustration" role="img"></canvas><div class="ind-growth-labels" aria-hidden="true"></div></div><h2></h2><p></p><button type="button" class="ind-toggle" aria-pressed="false">Explore growth</button><div class="ind-person" aria-hidden="true"><div class="pose rest"></div><div class="pose happy"></div></div>';
 card.querySelector('h2').textContent=c.name;card.querySelector('p').textContent=c.description;
 const chips=growthLabels[index].map(label=>{const el=document.createElement('span');el.className='growth-chip';el.textContent=label;card.querySelector('.ind-growth-labels').append(el);return el;});
 for(const pose of card.querySelectorAll('.pose')){const img=atlas.cloneNode();img.removeAttribute('id');img.removeAttribute('hidden');img.removeAttribute('class');pose.append(img)}
 grid.append(card);
 const canvas=card.querySelector('canvas'),ctx=canvas.getContext('2d'),button=card.querySelector('button');
 let p=0,start=0,target=0,started=0,frame=0,override=null,inside=false,visible=false;
 function paint(){renderIndustry(ctx,canvas.width,canvas.height,c,index,p);chips.forEach((chip,i)=>chip.classList.toggle("visible",p>=[.24,.52,.82][i]));}
 function resize(){const r=canvas.getBoundingClientRect();const d=Math.min(devicePixelRatio||1,2);canvas.width=Math.max(1,Math.round(r.width*d));canvas.height=Math.max(1,Math.round(r.height*d));paint()}
 function tick(now){const t=clamp((now-started)/(target>start?2750:900));p=start+(target-start)*t;paint();if(t<1)frame=requestAnimationFrame(tick);else frame=0}
 function update(){let next=(override??(inside||(auto.matches&&visible&&!reduced.matches)))?1:0;if(next===target)return;target=next;start=p;started=performance.now();cancelAnimationFrame(frame);card.classList.toggle('is-growing',!!target);button.setAttribute('aria-pressed',String(!!target));if(reduced.matches){p=target;paint();return}frame=requestAnimationFrame(tick)}
 card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){inside=true;update()}});
 card.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){inside=false;override=null;update()}});
 button.addEventListener('click',()=>{override=!target;update()});
 card.addEventListener('keydown',e=>{if(e.key==='Escape'){override=false;update()}});
 if(!finishedArt.complete)finishedArt.addEventListener("load",paint,{once:true});
 new ResizeObserver(resize).observe(canvas);
 new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.55;if(!visible)override=null;update()},{threshold:[0,.55,1]}).observe(card);
 auto.addEventListener('change',update);reduced.addEventListener('change',update);resize();
});
})();



/* contact */

(()=>{
const $=s=>document.querySelector('#hana-contact '+s),stage=$('.stage'),rig=$('.rig'),badge=$('.badge'),hit=$('#hit'),cord=$('#cord'),print=$('#print'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
let scale=1,x=0,y=0,vx=0,vy=0,angle=0,spin=0,bend=0,bv=0,drag=null,last=0,raf=0,prev=-1000;
const limit=(a,n)=>Math.max(-n,Math.min(n,a));
function draw(){
 const d='M300 -4 Q'+(300+x/2+bend)+' '+(99.5+y/2)+' '+(300+x)+' '+(203+y);
 cord.setAttribute('d',d);hit.setAttribute('d',d);
 print.setAttribute('textLength',Math.min(208,cord.getTotalLength()*.88));
 badge.style.transform='translate('+(192+x)+'px,'+(203+y)+'px) rotate('+angle+'rad)';
}
function fit(){scale=Math.min(stage.clientWidth/335,stage.clientHeight/678);rig.style.setProperty('--fit',scale);draw()}
new ResizeObserver(fit).observe(stage);fit();
function step(dt){
 let tx=0,ty=0,tb=0;
 if(drag){
 const dx=drag.dx,dy=drag.dy;
 tx=drag.x+dx*(drag.rope ? .82 : 1);ty=drag.y+dy;
 tx=228*Math.tanh(tx/228);ty=ty>0?114*Math.tanh(ty/114):117*Math.tanh(ty/117);
 tb=drag.rope?limit(dx*1.04,145):0;
 }
 const ax=(tx-x)*(drag?210:31)-vx*(drag?24:3.4);
 const ay=(ty-y)*(drag?250:102)-vy*(drag?25:5.6);
 vx+=ax*dt;vy+=ay*dt;x+=vx*dt;y+=vy*dt;
 bv+=((tb-bend)*125-9*bv-.32*ax)*dt;bend+=bv*dt;
 spin+=((-angle-x*.0017)*48-spin*4.3+limit(ax*.0025,13))*dt;
 angle=limit(angle+spin*dt,.49);
}
function frame(t){
 let dt=Math.max(0,Math.min(.045,(t-last)/1000));last=t;
 while(dt>0){const h=Math.min(dt,1/120);step(h);dt-=h}
 draw();
 if(drag||Math.abs(x)+Math.abs(y)+Math.abs(vx)+Math.abs(vy)+Math.abs(bend)+Math.abs(bv)+100*(Math.abs(angle)+Math.abs(spin))>.12){raf=requestAnimationFrame(frame)}
 else{x=y=vx=vy=angle=spin=bend=bv=raf=0;draw()}
}
function wake(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
function nudge(dir){if(reduce.matches||drag)return;vx+=dir*180;vy+=66;spin+=dir*.6;wake()}
for(const el of [hit,badge]){
 el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&performance.now()-prev>950&&!drag){prev=performance.now();nudge(e.clientX<rig.getBoundingClientRect().left+300*scale?1:-1)}});
 el.addEventListener('pointerdown',e=>{
 if(drag||e.button!==0)return;e.preventDefault();el.setPointerCapture(e.pointerId);
 drag={id:e.pointerId,rope:el===hit,px:e.clientX,py:e.clientY,dx:0,dy:0,x,y};rig.classList.add('pull');wake();
 });
 el.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;drag.dx=(e.clientX-drag.px)/scale;drag.dy=(e.clientY-drag.py)/scale});
 function release(e){if(!drag||drag.id!==e.pointerId)return;
 const tap=Math.hypot(drag.dx,drag.dy)<5;drag=null;rig.classList.remove('pull');prev=performance.now();
 if(reduce.matches){x=y=vx=vy=angle=spin=bend=bv=0;draw();return}
 vx=limit(vx,310)-x*1.8;vy=limit(vy,160)-y*2.1;
 if(tap)nudge(1);wake()}
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,release);
}
badge.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Enter',' ','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();nudge(e.key==='ArrowLeft'?-1:1)}});
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){nudge(-1);o.disconnect()}},{threshold:.4}).observe(stage)
})();


(()=>{
 const menu=document.querySelector('.site-menu'),nav=document.getElementById('site-links');
 function open(value){menu.setAttribute('aria-expanded',String(value));menu.setAttribute('aria-label',value?'Close navigation':'Open navigation');nav.classList.toggle('open',value)}
 menu.addEventListener('click',()=>open(menu.getAttribute('aria-expanded')!=='true'));
 nav.addEventListener('click',e=>{if(e.target.closest('a'))open(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
 const word=document.querySelector('.footer-word'),reduce=matchMedia('(prefers-reduced-motion:reduce)'),touch=matchMedia('(hover:none), (max-width:760px)');
 let visible=false,frame=0,touchedUntil=0,lastPoint=null;
 const clampSpot=n=>Math.max(0,Math.min(100,n));
 function light(x,y){word.style.setProperty('--spot-x',clampSpot(x)+'%');word.style.setProperty('--spot-y',clampSpot(y)+'%');word.classList.add('is-lit','has-glow')}
 function coords(e){const r=word.getBoundingClientRect();return [(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100]}
 function pointer(e){lastPoint=coords(e).map(clampSpot);light(...lastPoint);if(e.pointerType!=='mouse')touchedUntil=performance.now()+1800}
 word.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pointer(e)});
 word.addEventListener('pointermove',pointer,{passive:true});
 word.addEventListener('pointerdown',pointer,{passive:true});
 word.addEventListener('pointerleave',e=>{
  if(touch.matches)return;
  // Find the actual point where the cursor crossed the word's boundary.
  const end=coords(e);
  if(lastPoint){
   const d=end.map((v,i)=>v-lastPoint[i]);let t=1;
   d.forEach((n,i)=>{if(n>0&&end[i]>100)t=Math.min(t,(100-lastPoint[i])/n);else if(n<0&&end[i]<0)t=Math.min(t,-lastPoint[i]/n)});
   light(lastPoint[0]+t*d[0],lastPoint[1]+t*d[1]);
  }else light(...end);
  word.classList.remove('is-lit');lastPoint=null;
 });
 word.addEventListener('pointercancel',()=>{word.classList.remove('is-lit');lastPoint=null});
 // On phones the spotlight moves gently across the lettering instead of requiring hover.
 function animate(now){frame=0;if(!visible||!touch.matches||reduce.matches)return;if(now>touchedUntil)light(50+47*Math.sin(now/1600),50+18*Math.sin(now/2300));frame=requestAnimationFrame(animate)}
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible&&touch.matches&&!reduce.matches&&!frame)frame=requestAnimationFrame(animate);if(!visible){cancelAnimationFrame(frame);frame=0;word.classList.remove('is-lit')}},{threshold:.1}).observe(word);
 touch.addEventListener('change',()=>{if(!touch.matches){cancelAnimationFrame(frame);frame=0;word.classList.remove('is-lit')}else if(visible&&!frame&&!reduce.matches)frame=requestAnimationFrame(animate)});
 reduce.addEventListener('change',()=>{if(reduce.matches){cancelAnimationFrame(frame);frame=0;word.classList.remove('is-lit')}else if(visible&&touch.matches&&!frame)frame=requestAnimationFrame(animate)});
})();
