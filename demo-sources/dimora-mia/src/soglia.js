import './soglia.css';

// La maniglia porta lo scorrimento alla stessa posizione della visita verticale.
export function soglia({motion,goScene,photos}) {
 const gate = document.querySelector('.portal-wrap');
 const handle=document.createElement('button');
 handle.type='button';
 handle.className='maniglia';
 handle.innerHTML='<span aria-hidden="true">DM</span><small>Apri la porta</small>';
 handle.setAttribute('aria-label','Apri la porta della dimora');
 gate.querySelector('.portal-tilt').append(handle);
 const journey=document.querySelector('.journey');
 let gesture=null;
 function sync(){
  const show=motion() && window.scrollY < innerHeight*.18;
  if(handle.hidden===show)handle.hidden=!show;
  if(gesture && !motion())gesture=null;
 }
 addEventListener('scroll',sync,{passive:true});
 addEventListener('resize',sync);
 document.querySelector('#motion-toggle').addEventListener('click',()=>requestAnimationFrame(sync));sync();
 const jump=p=>scrollTo({top:journey.offsetTop+(journey.offsetHeight-innerHeight)*p,behavior:'instant'});
 gate.addEventListener('pointerdown',e=>{
  if(e.button!==0||!motion()||!e.isPrimary||scrollY>innerHeight*.18)return;
  gesture={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,p:0,width:gate.offsetWidth};
 });
 gate.addEventListener('pointermove',e=>{
  if(!gesture||gesture.id!==e.pointerId)return;
  const dx=Math.abs(e.clientX-gesture.x),dy=Math.abs(e.clientY-gesture.y);
  if(!gesture.moved){
   if(dy>9 && dy>dx){gesture=null;return}
   if(dx<8)return;
   gate.setPointerCapture(e.pointerId);
   gesture.moved=true;
  }
  gesture.p=Math.min(1,dx/(gesture.width*.54));
  jump(gesture.p*.165);
 });
 function end(e){
   if(!gesture||gesture.id!==e.pointerId)return;
   if(gesture.moved)goScene(gesture.p > .32 ? .243 : 0);
   gesture=null;
 }
 gate.addEventListener('pointerup',end);
 gate.addEventListener('pointercancel',end);
 gate.addEventListener('lostpointercapture',e=>{if(e.target===gate)end(e)});
 gate.addEventListener('click',e=>{
   if(!motion()||scrollY>innerHeight*.18||e.defaultPrevented)return;
   goScene(.243);
 });
 gate.addEventListener('dragstart',e=>e.preventDefault());
 const gallery=document.querySelector('#gallery-dialog');
 const img=document.querySelector('#gallery-image');
 const strip=document.createElement('div');
 strip.className='provini';strip.setAttribute('role','group');strip.setAttribute('aria-label','Scegli una fotografia');
 photos.forEach((p,i)=>{
  const btn=document.createElement('button');
  btn.type='button';
  btn.setAttribute('aria-label',p.name);
  btn.innerHTML='<img loading="lazy" alt="">';
  btn.addEventListener('click',()=>document.dispatchEvent(new CustomEvent('dimora:scatto',{detail:i})));
  strip.append(btn);
 });
 gallery.querySelector('.gallery-stage').after(strip);
 let pointer=null;
 img.addEventListener('pointerdown',e=>{
  if(!e.isPrimary)return;
  pointer={id:e.pointerId,x:e.clientX,y:e.clientY};
  img.setPointerCapture(e.pointerId);
 });
 img.addEventListener('pointercancel',()=>pointer=null);
 img.addEventListener('pointerup',e=>{
  if(pointer?.id!==e.pointerId)return;
  const dx=e.clientX-pointer.x;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(e.clientY-pointer.y)*1.25)gallery.querySelector(dx<0?'#gallery-next':'#gallery-prev').click();
  pointer=null;
 });
 img.draggable=false;
 gallery.querySelector('#gallery-name').setAttribute('aria-live','polite');
 return (n)=>{
  [...strip.children].forEach((btn,i)=>{
    const preview=btn.firstElementChild;
    if(preview.getAttribute('src')!==photos[i].src)preview.src=photos[i].src;
    btn.setAttribute('aria-pressed',String(i===n));
  });
  if(!motion())return;
  img.getAnimations().forEach(a=>a.cancel());
  img.animate([{opacity:.3,transform:'scale(.982)',clipPath:'inset(0 6%)'},{opacity:1,transform:'scale(1)',clipPath:'inset(0 0)'}],{duration:540,easing:'cubic-bezier(.15,.72,.23,1)'});
 };
}
