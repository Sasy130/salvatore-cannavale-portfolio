import {createGuidedVisit} from './guided-visit.js';
import {finishGlazing,buildSunDeck} from './exterior.js';
import {createEscort} from './escort.js';
import {advanceTour,finishTourGesture,completedTourLoop} from './tour-navigation.js';
import {batchStaticMeshes,createLightPool,initialPixelRatio,createAdaptiveResolution} from './performance.js';
import {buildMachinery} from './machinery.js';
import {buildGuestBath} from './guest-bath.js';
import {addLuxuryDetails} from './luxury-details.js';
import {addGuestDeck,buildPrivateLounge} from './guest-deck.js';
import * as THREE from './vendor/three.module.js';
import {buildDeck,buildCanopy,addGlazingDetails} from './architecture.js';
import {buildTerraceFurniture,buildLoungeChair,addCabinetDetails,buildBridge} from './furnishings.js';
import {createContactRenderer} from './rendering.js';
import {buildMarineRefit} from './marine-refit.js';
import {buildPlant} from './botany.js';
import {buildHull,addHullGlazing} from './hull.js';
import {sculptSuperstructure} from './sculpture.js';
import {createAtmosphere,createMaterialTextures,roundedSolid,paddedGeometry,createOcean,addMarineDetails} from './realism.js';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile=()=>innerWidth<=650;
const clamp=THREE.MathUtils.clamp, mix=THREE.MathUtils.lerp;
const palette={engine:[['Pearl Engineering','#dfe3df','Smalto tecnico chiaro e componenti in acciaio.'],['Graphite Machinery','#39464c','Finitura grafite per il gruppo propulsore.'],['Ocean Engineering','#315e71','Coperture blu e dettagli metallici.']],hull:[['Pearl White','#e5e2d7','Una luce senza tempo. La firma del Mediterraneo.'],['Midnight Blue','#183646','Profondo e deciso. Un carattere che si riconosce.'],['Champagne','#b6a083','Riflessi caldi, eleganza naturale.'],['Silver Mist','#929c9c','Una superficie scultorea, un nuovo orizzonte.']],fabric:[['Dune','#d9c9ad','Il calore della sabbia. Morbide geometrie da abitare.'],['Ivory','#f2ecdd','Una trama luminosa, una sensazione di leggerezza.'],['Cognac','#98684b','Profondità e carattere, in ogni ambiente.'],['Ocean','#496575','Le sfumature del mare, anche a bordo.']],wood:[['Natural Teak','#a28257','Venature naturali e un ritmo di dettagli sartoriali.'],['Smoked Oak','#5b4735','Il fascino di un legno scuro, dai toni intensi.'],['Silver Teak','#a5a093','Tonalità morbide e un’eleganza contemporanea.']]};
let selected={hull:0,fabric:0,wood:0,engine:0},enginePackage=0;try{const saved=JSON.parse(localStorage.getItem('velmora-atria'));if(saved)for(const k of Object.keys(selected))if(Number.isInteger(saved[k])&&palette[k][saved[k]])selected[k]=saved[k];enginePackage=localStorage.getItem('velmora-drive')==='1'?1:0}catch{}
let shaftView=false,shaftBlend=0,technicalView=false;
let material='hull',applyMaterials=()=>{},targetProgress=0,progress=0,chapter=0,open=false,look=false,ready=false,day=false,lightingMode=1,lookX=0,lookY=0,targetZoom=1,inspectionZoom=1;
let toastTimer;function toast(text){$('#toast').textContent=text;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3300)}
function setAtelier(value,focus=false){open=value;document.body.classList.toggle('atelier-open',open);$('#atelier').inert=!open;$('#atelier-toggle').setAttribute('aria-expanded',String(open));if(open){clearTimeout(loopReturnTimer);clearTimeout(wheelEnd);}if(focus)(open?$('#atelier-close'):$('#atelier-toggle')).focus()}
$('#atelier-toggle').onclick=()=>setAtelier(!open);$('#atelier-close').onclick=()=>setAtelier(false,true);
function renderMaterials(){$('#engine-options').hidden=material!=='engine';$$('[data-drive]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.drive)===enginePackage)));const current=palette[material][selected[material]];$('#material-name').textContent=current[0];$('#material-description').textContent=current[2];$('#material-number').textContent={hull:'01 — FINITURA ESTERNA',fabric:'02 — TESSUTI E RIVESTIMENTI',wood:'03 — LEGNI E PONTE',engine:'04 — SALA MACCHINE'}[material];$$('[data-material]').forEach(b=>b.setAttribute('aria-selected',b.dataset.material===material));$('#swatches').replaceChildren();palette[material].forEach((o,i)=>{let b=document.createElement('button');b.className='swatch'+(selected[material]===i?' selected':'');b.style.background=o[1];b.setAttribute('aria-label',o[0]);b.setAttribute('aria-pressed',String(selected[material]===i));b.title=o[0];b.onclick=()=>{selected[material]=i;renderMaterials();applyMaterials()};$('#swatches').append(b)});Object.keys(selected).forEach(k=>$('#sum-'+k).textContent=palette[k][selected[k]][0]);try{localStorage.setItem('velmora-atria',JSON.stringify(selected))}catch{}}
$$('[data-material]').forEach(b=>b.onclick=()=>{material=b.dataset.material;renderMaterials();if(material==='hull'&&chapter>=2)goTo(0);if(material==='fabric'&&chapter<2)goTo(2);if(material==='wood'&&chapter<2)goTo(7);if(material==='engine'&&chapter!==6)goTo(6)});$$('[data-drive]').forEach(b=>b.onclick=()=>{enginePackage=Number(b.dataset.drive);try{localStorage.setItem('velmora-drive',String(enginePackage))}catch{}renderMaterials();applyMaterials()});renderMaterials();
$('#save').onclick=()=>{const contents=['VELMORA — ATRIA 54','PRIVATE WORLDS AT SEA','',...Object.keys(selected).map(k=>({hull:'Scafo',fabric:'Tessuti',wood:'Legni',engine:'Macchine'}[k]+': '+palette[k][selected[k]][0])),'','Propulsione concept: '+(enginePackage?'V16 Performance':'V12 Grand Tour'),'Concept digitale a tre ponti. Lunghezza illustrativa: 54 m.','Modello e finiture dimostrativi, senza offerta commerciale.'].join('\n');const url=URL.createObjectURL(new Blob([contents],{type:'text/plain;charset=utf-8'}));let a=document.createElement('a');a.href=url;a.download='Velmora-Atria-54.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Il tuo Atria è stato salvato. Il viaggio continua.')};
const chapters=[
{label:'L’ORIZZONTE',title:'Il mare.<br>A un altro <em>livello.</em>',description:'Un solo yacht. Tre ponti da esplorare.<br>Scegli le finiture e disegna il tuo Atria.',cta:'SALI A BORDO'},
{label:'LA TERRAZZA DI POPPA',title:'Benvenuto<br>nel tuo <em>mondo.</em>',description:'Una terrazza sull’acqua.<br>Il mare si avvicina. Tutto il resto si allontana.',cta:'ENTRA NEL SALONE'},
{label:'IL SALONE',title:'Fuori il mare.<br>Dentro, <em>tu.</em>',description:'Il salone panoramico.<br>Da qui, la discesa alle cabine inferiori.',cta:'SCENDI ALLA VIP'},
{label:'PONTE INFERIORE · VIP',title:'Ospiti.<br>Con tutti i <em>privilegi.</em>',description:'Letto matrimoniale, testiera in lino<br>e accesso diretto al bagno.',cta:'VISITA IL BAGNO'},
{label:'PONTE INFERIORE · BAGNO',title:'Il tuo rituale.<br>In <em>mare.</em>',description:'Due lavabi in ceramica e una doccia<br>in vetro e pietra chiara.',cta:'SCOPRI LA CABINA OSPITI'},
{label:'PONTE INFERIORE · OSPITI',title:'Il lusso.<br>Da <em>condividere.</em>',description:'Due letti singoli, comodini in pietra<br>e luci di lettura individuali.',cta:'ENTRA NELLA LOUNGE'},
{label:'LOUNGE PRIVATA',title:'La sera.<br>A <em>bordo.</em>',description:'Due divani affacciati, tavolini in marmo<br>e un bar illuminato a poppa.',cta:'SCOPRI LA PLANCIA'},
{label:'PLANCIA DI COMANDO',title:'Al <em>timone.</em>',description:'Radar, rotta e motori. Tutti gli strumenti davanti a te.',cta:'PERSONALIZZA LA PLANCIA'},
{label:'SKY LOUNGE',title:'Sopra tutto.<br>Solo <em>il cielo.</em>',description:'Il terzo ponte. L’ultimo raggio di sole.<br>Il tuo Atria, esattamente come lo immagini.',cta:'FIRMA IL TUO ATRIA'}];
let storyTimer,storyChapter=0;function updateChapter(next){if(next===chapter)return;chapter=next;document.body.dataset.chapter=String(chapter);const c=chapters[chapter];$('#story').classList.add('changing');clearTimeout(storyTimer);storyTimer=setTimeout(()=>{storyChapter=next;$('#chapter-no').textContent=String(chapter+1).padStart(2,'0');$('#chapter-label').textContent=c.label;$('#chapter-title').innerHTML=c.title;$('#chapter-description').innerHTML=c.description;$('#enter').innerHTML=c.cta+' <span>↗</span>';$('#story').classList.remove('changing')},reduced?0:220);document.body.classList.toggle('interior',chapter>=2);$('#journey-count').innerHTML=`0${chapter+1} <i>/ 09</i>`;$$('[data-stop]').forEach((b,i)=>{b.toggleAttribute('aria-current',i===chapter);if(i===chapter){b.setAttribute('aria-current','step');if(innerWidth<=960){const nav=b.parentElement;nav.scrollTo({left:b.offsetLeft-(nav.clientWidth-b.offsetWidth)/2,behavior:reduced?'instant':'smooth'});}}b.classList.toggle('visited',i<chapter)});$('#previous').disabled=chapter===0;$('#next').disabled=false;}
let activeUntil=performance.now()+6000,loopReturnTimer;function returnToStart(){setAtelier(false);goTo(reduced?0:9);}function finishGesture(forward){const result=finishTourGesture(targetProgress,forward);targetProgress=result.target;clearTimeout(loopReturnTimer);if(result.returnToStart){activeUntil=performance.now()+7000;loopReturnTimer=setTimeout(()=>{if(!open&&!look)returnToStart()},1400);}}
function setTechnicalView(enabled){
  technicalView=enabled;
  $('#technical-view').setAttribute('aria-pressed',String(enabled));
  $('#technical-view').textContent=enabled?'TORNA ALLA LOUNGE':'SALA MACCHINE';
  $('#chapter-label').textContent=enabled?'PONTE TECNICO · SALA MACCHINE':chapters[6].label;
  $('#chapter-description').textContent=enabled?'I due motori sul ponte di servizio, sotto la lounge.':chapters[6].description;
}
function goTo(stop){
  clearTimeout(loopReturnTimer);clearTimeout(wheelEnd);
  if(chapter===6 || technicalView) setTechnicalView(false);
  shaftView=false;
  $('#engine-view').setAttribute('aria-pressed','false');
  $('#engine-view').textContent='ASSI ED ELICHE';
  lookX=lookY=0;targetZoom=1;targetProgress=clamp(stop,0,9);look=false;
  $('#free-look').setAttribute('aria-pressed','false');
}
$$('[data-stop]').forEach(b=>b.onclick=()=>goTo(Number(b.dataset.stop)));$('#next').onclick=()=>chapter===8?returnToStart():goTo(Math.floor(targetProgress+.1)+1);$('#previous').onclick=()=>goTo(Math.ceil(targetProgress-.1)-1);$('#previous').disabled=true;
$('#enter').onclick=()=>{const stop=storyChapter;if(stop<=6)goTo(stop+1);else{if(chapter!==stop)goTo(stop);material=stop===6?'engine':stop===7?'wood':'fabric';renderMaterials();setAtelier(true)}};$('.brand').onclick=e=>{e.preventDefault();goTo(0);setAtelier(false)};
$('#technical-view').onclick=()=>{
  if(technicalView){setTechnicalView(false);return;}
  goTo(6);
  setTechnicalView(true);
};
$('#engine-view').onclick=()=>{
  const enabled=!shaftView;
  goTo(6);
  shaftView=enabled;
  $('#engine-view').setAttribute('aria-pressed',String(enabled));
  $('#engine-view').textContent=enabled?'TORNA ALLA LOUNGE':'ASSI ED ELICHE';
  if(enabled){
    $('#chapter-label').textContent='PROPULSIONE · VISTA SUBACQUEA';
    $('#chapter-description').textContent='Linee d’asse, supporti ed eliche controrotanti.';
  }
};
let wheelEnd;
const visitButton = $('#guide');
const preferences = matchMedia('(prefers-reduced-motion: reduce)');
const visit = createGuidedVisit(state => {
  const [label, action] = {
    playing: ['Pausa', 'Metti in pausa la visita'],
    paused: ['Riprendi', 'Riprendi la visita guidata'],
    finished: ['Rivedi', 'Rivedi la visita guidata']
  }[state];
  document.body.dataset.visit = state;
  visitButton.querySelector('span').textContent = label;
  visitButton.setAttribute('aria-label',action);
});
visitButton.onclick = () => {
  if (visit.playing) {visit.pause(); return;}
  if (!ready || pointer) return;
  setAtelier(false);
  goTo(progress);
  visit.play(progress);
};
function takeControl(event) {
  if (!visit.playing) return;
  if ((event.type==='pointerdown' || event.type==='click') && visitButton.contains(event.target)) return;
  if (event.type==='keydown' && !['Escape','Home','End','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','PageDown','PageUp','Tab'].includes(event.key)) return;
  visit.pause();
}
for (const event of ['pointerdown','wheel','click','keydown']) {
  document.addEventListener(event,takeControl,{capture:true, passive:true});
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)visit.pause()});
preferences.addEventListener('change',()=>visit.pause());

addEventListener('wheel', e => {
  if (e.ctrlKey || e.target.closest('#atelier')) return;
  e.preventDefault();
  if (!ready || open || technicalView || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
  clearTimeout(loopReturnTimer);
  targetZoom = 1;
  const unit = e.deltaMode === 1 ? 20 : e.deltaMode === 2 ? innerHeight : 1;
  const delta = clamp(e.deltaY * unit, -120, 120) * .00045;
  targetProgress = advanceTour(targetProgress, delta);
  clearTimeout(wheelEnd);
  wheelEnd = setTimeout(() => {
    // Let isolated wheel ticks accumulate instead of snapping back to the last stop.
    const remaining = Math.round(targetProgress) - targetProgress;
    if (remaining * delta >= 0 && Math.abs(remaining) < .055) finishGesture(delta > 0);
  }, 280);
}, {passive:false});
addEventListener('keydown',e=>{if(e.key==='Escape'){setAtelier(false);return}if(e.target.closest('button,a'))return;const keys={ArrowDown:1,PageDown:1,ArrowRight:1,ArrowUp:-1,PageUp:-1,ArrowLeft:-1};if(keys[e.key]){e.preventDefault();goTo(Math.round(targetProgress)+keys[e.key])}if(e.key==='Home')goTo(0);if(e.key==='End')goTo(8)});
const world = $('#world');
let pointer = null;
world.addEventListener('pointerdown', e => {
  if (!e.isPrimary || pointer || open || !ready) return;
  pointer = {id:e.pointerId,x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,axis:null,forward:null};
  world.setPointerCapture(e.pointerId);
});
world.addEventListener('pointermove', e => {
  if (pointer?.id !== e.pointerId) return;
  const dx = e.clientX - pointer.px;
  const dy = e.clientY - pointer.py;
  pointer.px = e.clientX;
  pointer.py = e.clientY;
  if (look) {
    lookX -= dx * .003;
    lookY = clamp(lookY + dy * .002, -.5, .5);
    return;
  }
  if (e.pointerType === 'mouse' || technicalView) return;
  const travelX = Math.abs(e.clientX - pointer.x);
  const travelY = Math.abs(e.clientY - pointer.y);
  if (!pointer.axis && Math.max(travelX, travelY) >= 12) {
    pointer.axis = travelY > travelX * 1.15 ? 'vertical' : 'horizontal';
    return;
  }
  if (pointer.axis !== 'vertical' || !dy) return;
  clearTimeout(loopReturnTimer);
  const delta = -dy / Math.max(580, innerHeight * .85);
  targetProgress = advanceTour(targetProgress, delta);
  pointer.forward = delta > 0;
});
world.addEventListener('pointerup', e => {
  if (pointer?.id !== e.pointerId) return;
  if (!look && pointer.forward !== null) finishGesture(pointer.forward);
  pointer = null;
});
function clearPointer(e){
  if (pointer?.id === e.pointerId) pointer = null;
}
world.addEventListener('pointercancel', clearPointer);
world.addEventListener('lostpointercapture', clearPointer);
$('#free-look').onclick=()=>{look=!look;$('#free-look').setAttribute('aria-pressed',String(look));if(look)toast('Trascina la scena per guardarti intorno.');else{lookX=lookY=0;targetZoom=1}};
function zoomInspection(factor){if(chapter!==0)return;targetZoom=clamp(targetZoom*factor,.55,1.6);look=true;$('#free-look').setAttribute('aria-pressed','true')}
$('#zoom-in').onclick=()=>zoomInspection(.82);$('#zoom-out').onclick=()=>zoomInspection(1/.82);
$('#fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('#experience').requestFullscreen()}catch{toast('La modalità schermo intero non è disponibile in questa finestra.')}};
let audioCtx,audioGain,audioOn=false;$('#sound').onclick=async()=>{try{if(!audioCtx){audioCtx=new AudioContext();let buffer=audioCtx.createBuffer(1,audioCtx.sampleRate*4,audioCtx.sampleRate),samples=buffer.getChannelData(0),last=0;for(let i=0;i<samples.length;i++){last=(last+Math.random()*.04-.02)/1.02;samples[i]=last*7}let noise=audioCtx.createBufferSource();noise.buffer=buffer;noise.loop=true;let filter=audioCtx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=750;audioGain=audioCtx.createGain();audioGain.gain.value=0;noise.connect(filter).connect(audioGain).connect(audioCtx.destination);noise.start();let lfo=audioCtx.createOscillator(),depth=audioCtx.createGain();lfo.frequency.value=.13;depth.gain.value=.025;lfo.connect(depth).connect(audioGain.gain);lfo.start()}await audioCtx.resume();audioOn=!audioOn;audioGain.gain.setTargetAtTime(audioOn?.08:0,audioCtx.currentTime,.5);$('#sound').setAttribute('aria-pressed',String(audioOn));$('#sound span').textContent=audioOn?'SUONO ON':'SUONO OFF'}catch{toast('Audio non disponibile in questo browser.')}};

// The yacht, ocean and interiors below are generated geometry, not photographs.
try{const renderer=new THREE.WebGLRenderer({canvas:$('#world'),antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(initialPixelRatio(innerWidth,innerHeight,devicePixelRatio));renderer.setSize(innerWidth,innerHeight);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.03;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.outputColorSpace=THREE.SRGBColorSpace;
const post=createContactRenderer(renderer);const adaptive=createAdaptiveResolution(renderer,post);
const qualityButton=$('#quality');
qualityButton.addEventListener('click',()=>{
  const enabled=qualityButton.getAttribute('aria-pressed')!=='true';
  qualityButton.setAttribute('aria-pressed',String(enabled));
  adaptive.setUltra(enabled);
});
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,.22,1500);const boat=new THREE.Group();scene.add(boat);boat.scale.set(1.5,.9,1.13);boat.position.y=.75;scene.fog=new THREE.FogExp2(0x8aabb2,.00065);
const sunlight=new THREE.Vector3(.4,.43,-.92).normalize();
const underwaterColor=new THREE.Color(0x125260),surfaceFog=new THREE.Color(0x8aabb2);const startupAssets=new THREE.LoadingManager();
const texturesReady=new Promise(resolve=>{startupAssets.onLoad=resolve;});
const atmosphere=createAtmosphere(renderer,scene,sunlight,startupAssets);const skyUniforms=atmosphere.uniforms;
const hemi=new THREE.HemisphereLight(0xd6e8ef,0x314d57,.76);scene.add(hemi);const sun=new THREE.DirectionalLight(0xffedd6,3.15);sun.position.copy(sunlight).multiplyScalar(60);sun.castShadow=true;sun.shadow.mapSize.set(mobile()?1024:2048,mobile()?1024:2048);Object.assign(sun.shadow.camera,{left:-36,right:36,top:27,bottom:-27,near:1,far:160});sun.shadow.bias=-.0003;sun.shadow.normalBias=.008;scene.add(sun);const fill=new THREE.DirectionalLight(0xb5d3df,.34);fill.position.set(10,12,24);scene.add(fill);
const {teakTexture,teakBump,fabricTexture,fabricBump,marbleTexture,finishRoughness,metalGrain,stoneRoughness}=createMaterialTextures(renderer);
const paint=new THREE.MeshPhysicalMaterial({color:palette.hull[selected.hull][1],roughness:.25,roughnessMap:finishRoughness,metalness:0,clearcoat:.87,clearcoatRoughness:.12,ior:1.48,envMapIntensity:1.25});const white=new THREE.MeshPhysicalMaterial({color:0xf2f0e6,roughness:.33,roughnessMap:finishRoughness,metalness:0,clearcoat:.66,clearcoatRoughness:.19,envMapIntensity:1.1});const teak=new THREE.MeshStandardMaterial({color:palette.wood[selected.wood][1],map:teakTexture,roughness:.84,bumpMap:teakBump,bumpScale:.006});const upholstery=new THREE.MeshPhysicalMaterial({color:palette.fabric[selected.fabric][1],map:fabricTexture,roughness:.91,bumpMap:fabricBump,bumpScale:.003,sheen:.8,sheenRoughness:.95,sheenColor:0xddd6c5});const wood=new THREE.MeshStandardMaterial({color:0x76533d,roughness:.56});const chrome=new THREE.MeshStandardMaterial({color:0xd2d9db,metalness:1,roughness:.27,roughnessMap:metalGrain,envMapIntensity:1.25});const bronze=new THREE.MeshStandardMaterial({color:0xb49564,metalness:1,roughness:.27,envMapIntensity:1.2});const black=new THREE.MeshStandardMaterial({color:0x10282f,roughness:.3,metalness:.3});const glass=new THREE.MeshPhysicalMaterial({color:0xc2dce1,roughness:.055,metalness:0,clearcoat:1,clearcoatRoughness:.035,ior:1.52,transparent:true,opacity:.16,side:THREE.DoubleSide,depthWrite:false,envMapIntensity:1.5});const darkGlass=new THREE.MeshPhysicalMaterial({color:0x21424c,roughness:.075,metalness:.08,clearcoat:1,transparent:true,opacity:.84,side:THREE.DoubleSide,envMapIntensity:1.7});const marble=new THREE.MeshPhysicalMaterial({map:marbleTexture,color:0xeee8d9,roughness:.37,roughnessMap:stoneRoughness,clearcoat:.29,clearcoatRoughness:.27});const cream=new THREE.MeshStandardMaterial({color:0xeee9dc,roughness:.9,map:fabricTexture,bumpMap:fabricBump,bumpScale:.002});const rugMat=new THREE.MeshStandardMaterial({color:0xbdb6a3,roughness:1,map:fabricTexture});const warm=new THREE.MeshStandardMaterial({color:0xffd5a0,emissive:0xffb765,emissiveIntensity:1.5});const screenMat=new THREE.MeshBasicMaterial({color:0x2c606a});
// Poly Haven oak veneer and woven fabric, with linear tangent-space normals.
const finishLoader=new THREE.TextureLoader(startupAssets);
function finishMap(name,x,y){
  const map=finishLoader.load('./assets/'+name+'.jpg');
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.repeat.set(x,y);
  map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  return map;
}
const oak=finishMap('oak_veneer_01_diff',1,1);
oak.colorSpace=THREE.SRGBColorSpace;
wood.map=oak;

wood.normalMap=finishMap('oak_veneer_01_nor_gl',1,1);
wood.normalScale.set(.36,.36);
const weave=finishMap('fabric_pattern_07_nor_gl',2,2);
for(const surface of [upholstery,cream,rugMat]){
  surface.bumpMap=null;
  surface.normalMap=weave;
  surface.normalScale.setScalar(surface===rugMat?.48:.24);
}
// Thin laminated balustrades stay clear face-on and catch stronger grazing reflections.
glass.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`float edgeReflectance=pow(1.0-abs(dot(normalize(normal),normalize(vViewPosition))),3.0);diffuseColor.a*=mix(.55,1.5,edgeReflectance);
#include <opaque_fragment>`);};glass.customProgramCacheKey=()=> 'atria-laminated-glass-v1';
const unitBox=new THREE.BoxGeometry(1,1,1);function add(geometry,mat,x=0,y=0,z=0,parent=boat){let m=new THREE.Mesh(geometry,mat);m.position.set(x,y,z);if(geometry.type==='SphereGeometry')m.scale.set(1.13/1.5,1.13/.9,1);if(geometry.type==='LatheGeometry')m.scale.x=1.13/1.5;m.castShadow=!mat.transparent;m.receiveShadow=true;parent.add(m);return m}function box(w,h,d,mat,x,y,z,parent=boat){if(mat===teak){const g=new THREE.BoxGeometry(w,h,d),p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;for(let i=0;i<p.count;i++){if(Math.abs(n.getY(i))>.5)uv.setXY(i,p.getX(i)+x,p.getZ(i)+z);else if(Math.abs(n.getX(i))>.5)uv.setXY(i,p.getZ(i)+z,p.getY(i)+y);else uv.setXY(i,p.getX(i)+x,p.getY(i)+y)}return add(g,mat,x,y,z,parent)}let m=add(unitBox,mat,x,y,z,parent);m.scale.set(w,h,d);return m}
const windowOuter=new THREE.MeshPhysicalMaterial({color:0x21424c,metalness:.08,roughness:.075,clearcoat:1,clearcoatRoughness:.045,transparent:true,opacity:.84,side:THREE.FrontSide,depthWrite:false,envMapIntensity:1.7});finishGlazing(windowOuter,atmosphere.sky);finishGlazing(darkGlass,atmosphere.sky);const windowInner=glass.clone();windowInner.side=THREE.BackSide;windowInner.opacity=.15;function windowPane(w,h,x,y,z,side){const g=new THREE.PlaneGeometry(w,h);for(let m of [windowOuter,windowInner]){const pane=add(g,m,x,y,z);pane.rotation.y=side<0?Math.PI:0;pane.castShadow=false}}
const roundCache=new Map();function rounded(w,h,d,r=.08){const key=[w,h,d,r].join(',');if(!roundCache.has(key))roundCache.set(key,roundedSolid(w,h,d,r));return roundCache.get(key)}function soft(w,h,d,mat,x,y,z,r=.1){return add((mat===upholstery||mat===cream)&&h>.08?paddedGeometry(w,h,d,r):rounded(w,h,d,r),mat,x,y,z)}
function cylinder(r,h,mat,x,y,z){const m=add(new THREE.CylinderGeometry(r,r,h,24),mat,x,y,z);m.scale.x=1.13/1.5;return m}function line(points,mat=chrome,r=.018){return add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),Math.max(10,points.length*6),r,6,false),mat)}
function slab(points,y,thick,mat,bevel=.08,holes=[]){const closed=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(p[0],p[1],0)),true,'centripetal');const sh=new THREE.Shape(closed.getPoints(points.length*8).map(p=>new THREE.Vector2(p.x,p.y)));for(const [x0,x1,z0,z1] of holes){const h=new THREE.Path();h.moveTo(x0,-z0);h.lineTo(x1,-z0);h.lineTo(x1,-z1);h.lineTo(x0,-z1);h.closePath();sh.holes.push(h)}let g=new THREE.ExtrudeGeometry(sh,{depth:thick,bevelEnabled:bevel>0,bevelSegments:3,bevelSize:bevel,bevelThickness:bevel*.6,curveSegments:30});g.rotateX(-Math.PI/2);return add(g,mat,0,y,0)}
// A continuous, finely sampled hull with flared topsides and a tapered bow.
const stations=[[-20,.02,2.1],[-19.3,.55,2.05],[-17.8,1.3,1.96],[-15.5,2.2,1.83],[-13,2.8,1.74],[-10,3.25,1.68],[-8,3.4,1.62],[-4,3.52,1.57],[1,3.6,1.54],[6,3.58,1.48],[11.8,3.45,1.42],[13.2,3.25,1.4]];const hull=buildHull({stations,add,paint,white,black});addHullGlazing({hull,add,chrome,black,darkGlass});
const outline=[[-20,0],[-19.3,-.55],[-17.8,-1.3],[-15.5,-2.2],[-13,-2.8],[-10,-3.25],[-6,-3.5],[0,-3.58],[9,-3.5],[13.2,-3.25],[13.2,3.25],[9,3.5],[0,3.58],[-6,3.5],[-10,3.25],[-13,2.8],[-15.5,2.2],[-17.8,1.3],[-19.3,.55]];slab(outline,1.43,.12,teak,.025,[[-2.65,1.35,.52,2.08],[10.04,12.50,-.86,1.76]]);
// Sculpted sheer line, gunwales and dark hull glazing.
for(let side of [-1,1]){const sidePts=stations.map(s=>[s[0],s[2]+.08,side*s[1]]);line(sidePts,white,.065);line(stations.slice(1).map(s=>[s[0],.38,side*s[1]*.977]),black,.035)}
// Main deck: full-height glass saloon, aft terrace and forward sunpad.
buildDeck({add,cx:-6.25,rx:2.82,beam:2.98,aft:10,y:4.23,height:.30,white,teak,black,notch:[8.7,-1.95,-1.15]});
box(.16,2.55,5.1,wood,-7,2.9,0);for(let s of [-1,1]){box(13.8,.16,.15,white,.65,1.62,s*2.88);box(13.8,.14,.15,white,.65,4.15,s*2.88);for(let x of [-6.5,-2.7,1.1,4.9,8.2]){let pillar=box(.085,2.6,.1,black,x,2.91,s*2.88);if(x===-6.5)pillar.rotation.z=-.18}for(const [a,b] of [[-6.25,-2.7],[-2.7,1.1],[1.1,4.9],[4.9,8.2]])windowPane(b-a,1.62,(a+b)/2,3.29,s*2.89,s)}
// The stern portal stays open so the camera really enters the saloon.
for(let s of [-1,1]){box(.1,2.5,.13,chrome,8.4,2.9,s*1.65);box(.03,2.35,1.1,glass,8.4,2.91,s*2.25)}box(.12,.12,5.65,white,8.4,4.16,0);
// Only the primary camera needs cabin fittings. Water uses the exterior layer.
function excludeFromMirror(start){
  for(const part of boat.children.slice(start)){
    part.traverse(object=>{if(object.isMesh)object.layers.set(2);});
  }
}
camera.layers.enable(2);
const salonStart=boat.children.length;
// Salon furnishings, indirect light, a sculptural bar and dining setting.
slab([[-6.25,-2.75],[7.25,-2.75],[7.25,2.75],[-6.25,2.75]],1.565,.03,teak,0,[[-2.65,1.35,.52,2.08]]);soft(5.0,.035,3.2,rugMat,3.75,1.62,0,.2);function sofa(x,y,z,w=3.7,orientation=0){let group=new THREE.Group();boat.add(group);group.position.set(x,y,z);group.rotation.y=orientation;const cushion=(w,h,d,mat,x,y,z)=>{let m=new THREE.Mesh(mat===upholstery||mat===cream?paddedGeometry(w,h,d,.12):rounded(w,h,d,.08),mat);m.position.set(x,y,z);if(mat===cream&&h>.3){m.rotation.z=x<0?-.12:.1;m.rotation.x=-.1}m.castShadow=true;m.receiveShadow=true;group.add(m)};cushion(w,.16,.95,wood,0,.15,0);const seats=Math.ceil(w/.65);for(let i=0;i<seats;i++){const cx=-w/2+w/seats*(i+.5),cw=w/seats-.025;cushion(cw,.22,.88,upholstery,cx,.31,0);const pts=[];for(let j=0;j<=64;j++){const a=j/64*Math.PI*2;pts.push(new THREE.Vector3(cx+Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.3)*(cw/2-.018),.426,Math.sign(Math.sin(a))*Math.pow(Math.abs(Math.sin(a)),.3)*.415))}let piping=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),64,.004,5,true),upholstery);group.add(piping)}for(let x of [-w*.4,w*.4])for(let z of [-.32,.32]){let foot=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,.18,12),bronze);foot.position.set(x,.03,z);foot.castShadow=true;group.add(foot)}cushion(w,.60,.18,upholstery,0,.58,-.46);cushion(.18,.36,1.04,upholstery,-w/2,.46,0);cushion(.18,.36,1.04,upholstery,w/2,.46,0);for(let x of [-w*.32,w*.32])cushion(.44,.42,.18,cream,x,.64,-.25);return group}
sofa(3.1,1.65,-2.1,4.5,0);sofa(4.35,1.65,2.1,3.25,Math.PI);soft(2.1,.1,1.3,marble,3,2.07,0,.4);cylinder(.38,.425,bronze,3,1.8075,0);soft(.55,.025,.36,black,3.35,2.14,.15,.03);cylinder(.16,.025,bronze,2.5,2.136,-.18);
buildLoungeChair({boat,upholstery,wood,bronze},6.7,-1.7,0);buildLoungeChair({boat,upholstery,wood,bronze},6.7,1.7,Math.PI);for(let s of [-1,1]){box(12.3,.025,.035,warm,.5,4.07,s*2.65);box(12.3,.025,.035,warm,.5,1.73,s*2.65)}
soft(.72,1.04,4.55,wood,-4.35,2.1,0,.1);soft(.87,.075,4.65,marble,-4.35,2.67,0,.08);for(let z of [-1.45,-.45,.55,1.55]){cylinder(.27,.09,upholstery,-3.55,2.43,z);cylinder(.04,.8,bronze,-3.55,1.98,z)}box(.06,1.05,2.5,black,-6.87,3.05,0);box(.07,.94,2.37,screenMat,-6.82,3.05,0);
for(let z of [-1.8,-.6,.6,1.8]){cylinder(.12,.02,warm,-4.65,3.49,z).castShadow=false;let pendant=cylinder(.16,.25,bronze,-4.65,3.62,z);line([[-4.65,3.74,z],[-4.65,4.1,z]],bronze,.008)}
for(let x of [-3,2,6]){const l=new THREE.PointLight(0xffd5a3,3.8,4.3,2);l.position.set(x,3.98,0);boat.add(l)}
excludeFromMirror(salonStart);
// Aft beach club with integrated wide steps and a teak bathing platform.

// Continuous side deck railings, clear balustrades and mooring details.
function rail(points,y,glassPanel=false){y+=.27;line(points.map(p=>[p[0],y,p[1]]),chrome,.022);for(let i=0;i<points.length;i++)line([[points[i][0],y-1.1,points[i][1]],[points[i][0],y,points[i][1]]],chrome,.018);if(glassPanel){for(let i=0;i<points.length-1;i++){let a=points[i],b=points[i+1],len=Math.hypot(a[0]-b[0],a[1]-b[1]);let pane=box(len,.9,.014,glass,(a[0]+b[0])/2,y-.54,(a[1]+b[1])/2);pane.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0])}}}
for(let s of [-1,1]){rail([[-19.3,s*.55],[-17.8,s*1.3],[-15.5,s*2.2],[-13,s*2.8],[-10,s*3.25],[-5,s*3.5],[-1,s*3.5],[3,s*3.5],[7,s*3.45],[10,s*3.4],[12.9,s*3.18]],2.4);for(let x of [-10,7,12])soft(.32,.12,.17,chrome,x,1.75,s*(x<-8?2.75:3.2),.04)}
buildSunDeck({soft,add,box,white,wood,cream,upholstery,chrome});
cylinder(.2,.18,chrome,-18.8,1.8,0);line([[-19.5,1.85,0],[-18.8,1.8,0]],chrome,.045);
// Upper deck: panoramic wheelhouse, open at the aft portal.
buildDeck({add,cx:-4.65,rx:2.21,beam:2.44,aft:4.4,y:6.94,height:.28,white,teak,black,notch:[3.25,.65,1.45]});
for(let s of [-1,1]){box(8.45,.12,.13,white,-.525,4.57,s*2.3);box(8.45,.12,.13,white,-.525,6.85,s*2.3);for(let x of [-2.7,.4,3.8])box(.08,2.25,.1,black,x,5.72,s*2.3);for(const [a,b] of [[-4.65,-2.7],[-2.7,.4],[.4,3.8]])windowPane(b-a,1.43,(a+b)/2,6.045,s*2.3,s)}
const bridgeStart=boat.children.length;
const updateBridge=buildBridge({boat,add,box,soft,cylinder,line,wood,teak,cream,upholstery,bronze,black,chrome,warm});
excludeFromMirror(bridgeStart);
for(let s of [-1,1]){box(.1,2.25,.12,white,3.9,5.72,s*2.27);box(.025,2.13,.8,glass,3.9,5.72,s*1.85)}box(.1,.12,4.5,white,3.9,6.86,0);
// Aft upper terrace, dining area, external stairs between all three levels.
const furnished=buildTerraceFurniture({boat,upholstery,wood,bronze,marble,chrome});
// Third deck, sky lounge, jacuzzi and a floating hardtop.
soft(3.1,.35,2.6,white,-3.9,7.43,0,.55);soft(2.7,.12,2.2,black,-3.9,7.65,0,.5);const poolMat=new THREE.MeshPhysicalMaterial({color:0x438e94,metalness:.25,roughness:.08,transparent:true,opacity:.83});soft(2.55,.025,2.05,poolMat,-3.9,7.73,0,.45);sofa(.2,7.28,-1.5,3.4);sofa(.2,7.28,1.5,3.4,Math.PI);buildCanopy({add,white,black,chrome,warm});
const luxury=addLuxuryDetails({hull,boat,add,box,soft,cylinder,line,white,chrome,bronze,black,teak,upholstery,cream});
const loungeStart=boat.children.length;
buildPrivateLounge({boat,box,soft,cylinder,line,sofa,wood,teak,cream,bronze,marble,warm});
excludeFromMirror(loungeStart);
const machinery=buildMachinery({boat,add,box,soft,cylinder,line,white,chrome,bronze,black,warm});
const cabinsStart=boat.children.length;
buildGuestBath({boat,add,box,soft,cylinder,line,marble,wood,cream,bronze,chrome,warm,glass});
const guestDeck=addGuestDeck({boat,add,box,soft,cylinder,line,wood,teak,cream,upholstery,bronze,chrome,marble,black,warm});
excludeFromMirror(cabinsStart);
const refit=buildMarineRefit({boat,add,box,soft,cylinder,line,white,paint,teak,wood,chrome,bronze,glass,black,marble,warm});
// Palm-like indoor greenery, vases and small objects bring the spaces to life.
buildPlant({add,line},7.8,1.595,-2.35);buildPlant({add,line},-2.7,4.59,1.72);buildPlant({add,line},8.4,4.535,-1.9);
// Hull nameplate drawn to a texture, not an external image.
const nameCanvas=document.createElement('canvas');nameCanvas.width=1024;nameCanvas.height=192;const nameCtx=nameCanvas.getContext('2d');nameCtx.fillStyle='#c4ad82';nameCtx.textAlign='center';nameCtx.font='500 94px serif';nameCtx.fillText('V E L M O R A',512,115);const nameMap=new THREE.CanvasTexture(nameCanvas);const nameMat=new THREE.MeshBasicMaterial({map:nameMap,transparent:true,side:THREE.DoubleSide,depthWrite:false});const namePlate=add(new THREE.PlaneGeometry(2.5,.4),nameMat,13.49,.98,0);namePlate.rotation.y=Math.PI/2;
// Procedural open water: animated normals, sun glints and a trailing wake.
sculptSuperstructure({sky:atmosphere.sky,add,box,soft,line,cylinder,boat,white,black,glass,darkGlass,chrome,upholstery,teak,bronze});
addGlazingDetails({add,line,black,chrome});addCabinetDetails({box,line,wood,bronze,chrome,black,add});
const details=addMarineDetails({boat,add,box,soft,line,cylinder,paint,white,chrome,bronze,black,glass,teak,wood,cream,upholstery,warm,marble});
const ocean=createOcean(scene,sunlight,renderer);const escort=createEscort(scene);const underwaterSurface=new THREE.Mesh(new THREE.PlaneGeometry(2400,2400),new THREE.MeshBasicMaterial({color:0x2d7380,side:THREE.BackSide,transparent:true,opacity:.90,depthWrite:false}));underwaterSurface.rotation.x=-Math.PI/2;underwaterSurface.position.y=-.045;underwaterSurface.visible=false;scene.add(underwaterSurface);const oceanUniforms=ocean.material.uniforms;const reflectionRender=ocean.onBeforeRender;
ocean.onBeforeRender=function(renderer,scene,camera){
  if(technicalView || shaftBlend>.05 || (progress>2.68 && progress<6.30)) return;
  reflectionRender.call(this,renderer,scene,camera);
};
ocean.material.fragmentShader=ocean.material.fragmentShader.replace('vec4 noise = getNoise(', 'if(worldPosition.x > -14.5 && worldPosition.x < 18.4 && abs(worldPosition.z) < 2.72) discard; vec4 noise = getNoise(');ocean.material.needsUpdate=true;
applyMaterials=()=>{paint.color.set(palette.hull[selected.hull][1]);upholstery.color.set(palette.fabric[selected.fabric][1]);teak.color.set(palette.wood[selected.wood][1]);wood.color.set(palette.wood[selected.wood][1]).multiplyScalar(1.48);details.fabricMaterials.concat(furnished.fabricMaterials,guestDeck.clothMaterials).forEach(m=>m.color.copy(upholstery.color));furnished.woodMaterials.forEach(m=>m.color.copy(wood.color));machinery.apply(palette.engine[selected.engine][1],enginePackage);renderer.shadowMap.needsUpdate=true};applyMaterials();$('#light').onclick=()=>{lightingMode=(lightingMode+1)%3;day=lightingMode===0;$('#light span').textContent=['GIORNO','ORA D’ORO','ORA BLU'][lightingMode];$('#light').setAttribute('aria-label',['Passa al tramonto','Accendi la scena serale','Passa alla luce diurna'][lightingMode])};
const batches=batchStaticMeshes(boat),lightPool=createLightPool(boat,scene,mobile()?6:10);$('#world').dataset.staticMeshesBefore=batches.before;$('#world').dataset.staticMeshesAfter=batches.after;$('#world').dataset.sourceLights=lightPool.sourceCount;$('#world').dataset.activeLights=lightPool.activeCount;renderer.info.autoReset=false;
machinery.compartment.traverse(object=>object.layers.set(1));
scene.traverse(object=>{if(object.isLight) object.layers.enable(1);});
const technicalCameraPosition=new THREE.Vector3(6.10,-2.0,.04);
const technicalCameraTarget=new THREE.Vector3(11.45,-2.52,0);
const technicalBackground=new THREE.Color(0x1e292b);
activeUntil=performance.now()+6000;for(const event of ['pointerdown','wheel','keydown','visibilitychange'])addEventListener(event,()=>activeUntil=performance.now()+6000,{passive:true});
// Camera route. Intermediate waypoints enter through open portals, never through walls.
const keys=[
{t:0,p:[-29,22,36],at:[-8,4.2,-4]},
{t:.36,p:[-14,12,39],at:[0,3.4,0]},
{t:.72,p:[24,9,24],at:[3,3,0]},
{t:1,p:[17,4.05,.25],at:[8,2.65,.15]},
{t:1.4,p:[14,3.2,.4],at:[4,2.9,0]},
{t:2,p:[7.65,3.05,.18],at:[-2,2.85,0]},
{t:2.18,p:[1.0,3.0,-.1],at:[-2.5,2.3,1.3]},
{t:2.33,p:[-2.75,3.0,1.30],at:[-.8,1.3,1.3]},
{t:2.52,p:[-.5,1.65,1.30],at:[1.4,.1,1.3]},
{t:2.68,p:[1.65,.62,1.30],at:[1,.22,-.4]},
{t:2.78,p:[1.65,.60,-.13],at:[-3,.12,-.13]},
{t:2.93,p:[-2.45,.59,-.13],at:[-5.8,-.08,-.43]},
{t:3,p:[-3.34,.55,-.17],at:[-5.88,-.08,-.43]},
{t:3.18,p:[-3.62,.56,1.60],at:[-6.78,.14,1.6]},
{t:3.63,p:[-7.31,.56,1.60],at:[-9.17,.23,.55]},
{t:4,p:[-7.24,.54,.48],at:[-9.39,.14,.12]},
{t:4.15,p:[-7.31,.56,1.60],at:[-4,.18,1.60]},
{t:4.38,p:[-3.61,.56,1.60],at:[-3.18,.16,-.13]},
{t:4.52,p:[-3.45,.56,-.13],at:[1,.16,-.13]},
{t:4.81,p:[1.86,.57,-.13],at:[5.37,.04,0]},
{t:5,p:[2.78,.55,0],at:[5.42,-.19,0]},
{t:5.72,p:[5.21,.55,0],at:[8.25,.08,0]},
{t:6,p:[6.06,.55,0],at:[9.44,.04,0]},
{t:6.12,p:[5.18,.55,0],at:[2.1,.12,-.13]},
{t:6.24,p:[1.65,.60,-.13],at:[1.65,.12,1.3]},
{t:6.30,p:[1.65,.62,1.3],at:[-.8,1.5,1.3]},
{t:6.42,p:[-.5,1.65,1.3],at:[-2.75,2.7,1.3]},
{t:6.52,p:[-2.75,3.0,1.3],at:[8,3,0]},
{t:6.64,p:[10.5,3.2,.1],at:[2,3,0]},
{t:6.77,p:[14,7,6.5],at:[1,5.5,0]},
{t:6.9,p:[6,6.45,.15],at:[-.5,5.45,0]},
{t:7,p:[-.83,6.06,0],at:[-3.18,5.78,0]},
{t:7.22,p:[6.5,6.45,.15],at:[-1,5.5,0]},
{t:7.55,p:[10,9.4,6.8],at:[.1,7.6,0]},
{t:8,p:[5.4,8.8,3.65],at:[-1.3,7.8,0]},
{t:8.30,p:[13,16,14],at:[0,5,0]},
{t:8.65,p:[-6,25,35],at:[-5,4,0]},
{t:9,p:[-29,22,36],at:[-8,4.2,-4]}];
function sampleRoute(t){let index=keys.findIndex(k=>k.t>=t);if(index<=0)return{p:new THREE.Vector3(...keys[0].p),at:new THREE.Vector3(...keys[0].at)};const a=keys[index-1],b=keys[index],u=clamp((t-a.t)/(b.t-a.t),0,1),ease=u*u*(3-2*u);return{p:new THREE.Vector3(...a.p).lerp(new THREE.Vector3(...b.p),ease),at:new THREE.Vector3(...a.at).lerp(new THREE.Vector3(...b.at),ease)}}
let last=performance.now(),elapsed=0,frame=0,nightValue=0,dayValue=0;const q=new THREE.Quaternion(),camDirection=new THREE.Vector3(),up=new THREE.Vector3(0,1,0),right=new THREE.Vector3();
function resize(){adaptive.resize();camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}addEventListener('resize',resize);
$('#world').addEventListener('webglcontextlost',e=>{e.preventDefault();visit.pause();visitButton.disabled=true;$('#webgl-error').hidden=false});
// Cache the sun projection in hull space, so pitch and roll carry the shadow
// with the deck between shadow-map refreshes.
const hullShadow=new THREE.Matrix4();
const inverseHull=new THREE.Matrix4();
let shadowDay=-1;
function animate(now){requestAnimationFrame(animate);if(document.hidden&&frame>3&&now>activeUntil){last=now;return}const frameInterval=now-last;if(frameInterval<=0)return;const dt=Math.min((now-last)/1000,.05);last=now;elapsed+=dt;frame++;
const visitedPosition=visit.tick(frameInterval,preferences.matches);
if(visitedPosition!==null)targetProgress=progress=visitedPosition;
else progress=reduced?targetProgress:mix(progress,targetProgress,1-Math.exp(-dt*2.5));if(Math.abs(progress-targetProgress)<.0001)progress=targetProgress;if(completedTourLoop(progress,targetProgress)){progress=targetProgress=0;clearTimeout(loopReturnTimer);}const nearest=clamp(Math.round(progress),0,8);updateChapter(nearest);document.body.classList.toggle('loop-return',progress>8.02);document.body.classList.toggle('travelling',Math.abs(progress-Math.round(progress))>.13);$('#engine-view').hidden=nearest!==6;$('#technical-view').hidden=nearest!==6;document.body.classList.toggle('machinery-stop',nearest===6);if($('#zoom-in').disabled!==(nearest!==0)){$('#zoom-in').disabled=nearest!==0;$('#zoom-out').disabled=nearest!==0;}$('#journey-progress').style.width=`${clamp(progress/8,0,1)*100}%`;const route=sampleRoute(progress);if(mobile()&&progress<1.3){const phase=1-clamp(progress,0,1);route.at.x=mix(route.at.x,-2.3,phase);route.at.z=mix(route.at.z,0,phase);route.p.sub(route.at).multiplyScalar(1.18+phase*.97).add(route.at);route.at.y+=10*phase}if(mobile()&&progress>8.55){const home=THREE.MathUtils.smoothstep(progress,8.55,9);route.at.x=mix(route.at.x,-2.3,home);route.at.z=mix(route.at.z,0,home);route.p.sub(route.at).multiplyScalar(1+1.15*home).add(route.at);route.at.y+=10*home;}if(mobile()&&progress>6.65&&progress<7.3){const bridgeWeight=Math.max(0,1-Math.abs(progress-7)/.35);route.p.x+=bridgeWeight*.7}
shaftBlend=mix(shaftBlend,shaftView&&nearest===6?1:0,1-Math.exp(-dt*3));if(technicalView){route.p.copy(technicalCameraPosition);route.at.copy(technicalCameraTarget);}else if(shaftBlend>.001){route.p.lerp(new THREE.Vector3(18.5,-2.0,7.5),shaftBlend);route.at.lerp(new THREE.Vector3(13.9,-1.55,0),shaftBlend)}
const swell=reduced?0:Math.max(1-THREE.MathUtils.smoothstep(progress,.55,1.7),THREE.MathUtils.smoothstep(progress,8.5,9));boat.position.x=Math.sin(elapsed*.58)*.28*swell;
boat.position.y=.75+(Math.sin(elapsed*.93)*.103+Math.sin(elapsed*1.44)*.031)*swell;
boat.rotation.x=Math.sin(elapsed*.72)*.007*swell;
boat.rotation.y=Math.sin(elapsed*.51)*.006*swell;
boat.rotation.z=Math.sin(elapsed*1.04)*.010*swell;route.p.x*=1.5;route.at.x*=1.5;route.p.z*=1.13;route.at.z*=1.13;route.p.y=route.p.y*.9+.75;route.at.y=route.at.y*.9+.75;inspectionZoom=mix(inspectionZoom,targetZoom,reduced?1:1-Math.exp(-dt*6));if(look&&progress<1.5){const center=new THREE.Vector3(-2,4.5,0),offset=route.p.clone().sub(center);offset.applyAxisAngle(up,lookX);offset.y=Math.max(2,offset.y+lookY*15);if(progress<.5)offset.multiplyScalar(inspectionZoom);route.p.copy(center).add(offset);route.at.copy(center)}camera.position.copy(route.p);camDirection.copy(route.at).sub(route.p);if((lookX||lookY)&&!(look&&progress<1.5)){right.crossVectors(camDirection,up).normalize();q.setFromAxisAngle(up,lookX);camDirection.applyQuaternion(q);q.setFromAxisAngle(right,lookY);camDirection.applyQuaternion(q);route.at.copy(route.p).add(camDirection)}camera.lookAt(route.at);camera.fov=mix(42,58,clamp((progress-1.5)*2,0,1));camera.fov=mix(camera.fov,62,THREE.MathUtils.smoothstep(progress,2.45,2.85));camera.fov=mix(camera.fov,52,THREE.MathUtils.smoothstep(progress,6.2,6.8));camera.fov=mix(camera.fov,42,THREE.MathUtils.smoothstep(progress,8,9));
const convoyFraming=Math.max(1-THREE.MathUtils.smoothstep(progress,.22,.85),THREE.MathUtils.smoothstep(progress,8.5,9));
const portraitFov=THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(.235)/camera.aspect));
camera.fov=mix(camera.fov,Math.max(camera.fov,portraitFov),convoyFraming);
const helmWeight=1-THREE.MathUtils.smoothstep(Math.abs(progress-7),0,.19);
camera.fov=mix(camera.fov,Math.max(48,Math.min(83,THREE.MathUtils.radToDeg(2*Math.atan(.76/camera.aspect)))),helmWeight);
camera.updateProjectionMatrix();dayValue=mix(dayValue,day?1:0,1-Math.exp(-dt*2));oceanUniforms.time.value=reduced?0:elapsed;oceanUniforms.day.value=dayValue;skyUniforms.day.value=dayValue;nightValue=mix(nightValue,lightingMode===2?1:0,1-Math.exp(-dt*2));atmosphere.update(dayValue,nightValue);escort.update(reduced?0:elapsed,dayValue*(1-nightValue*.78),!technicalView&&shaftBlend<.5&&(progress<1.65||progress>6.7));refit.update(reduced?0:elapsed,Math.max(1-dayValue,nightValue));machinery.update(reduced?0:elapsed);if(progress>6.78&&progress<7.45&&!reduced)updateBridge(elapsed,dayValue);luxury.update(reduced?0:elapsed,Math.max(1-dayValue,nightValue));underwaterSurface.visible=shaftBlend>.90;atmosphere.sky.visible=shaftBlend<.90;scene.background=technicalView?technicalBackground:shaftBlend>.90?underwaterColor:null;scene.fog.color.copy(surfaceFog).lerp(underwaterColor,shaftBlend);scene.fog.density=mix(.00065,.043,shaftBlend);if(ocean.userData.surfaceDetails)ocean.userData.surfaceDetails.visible=shaftBlend<.5;scene.environmentIntensity=mix(1.4,.75,nightValue);sun.position.copy(sunlight).multiplyScalar(60);if(Math.abs(dayValue-shadowDay)>.12 || (Math.abs(dayValue-(day?1:0))<.01 && shadowDay!==(day?1:0))){
  renderer.shadowMap.needsUpdate=true;
}sun.color.setRGB(1,mix(.75,.95,dayValue),mix(.5,.86,dayValue));sun.intensity=mix(2.7,3.2,dayValue)*(1-nightValue*.94);hemi.intensity=mix(.58,.80,dayValue)*(1-nightValue*.62);fill.intensity=mix(.34,.09,nightValue);if(machinery.compartment.visible!==technicalView){
  machinery.compartment.visible=technicalView;
  camera.layers.set(technicalView?1:0);
  if(!technicalView)camera.layers.enable(2);
  renderer.shadowMap.needsUpdate=true;
}
warm.emissiveIntensity=.36+1.02*(1-dayValue);lightPool.update(camera,dt,dayValue);renderer.info.reset();const renderStart=performance.now();const refreshShadow=renderer.shadowMap.needsUpdate;
if(!refreshShadow){
  inverseHull.copy(boat.matrixWorld).invert();
  sun.shadow.matrix.multiplyMatrices(hullShadow,inverseHull);
}
post.render(scene,camera,progress>1.65 && progress<7.4);
if(refreshShadow){
  hullShadow.multiplyMatrices(sun.shadow.matrix,boat.matrixWorld);
  shadowDay=Math.abs(dayValue-(day?1:0))<.01 ? Number(day) : dayValue;
}
if(ready)adaptive.sample(frameInterval,now);if(frame%60===0){const canvas=$('#world');canvas.dataset.drawCalls=renderer.info.render.calls;canvas.dataset.triangles=renderer.info.render.triangles;canvas.dataset.renderMs=(performance.now()-renderStart).toFixed(1);canvas.dataset.pixelRatio=adaptive.ratio.toFixed(2);}if(frame===3){
  ready=true;
  visitButton.disabled=false;
  $('#loading').classList.add('loaded');
}
}
// Start the render clock only after all image loads have settled, including failures.
texturesReady.then(()=>{
  last=performance.now();
  requestAnimationFrame(animate);
});
}catch(error){console.error('Velmora 3D:',error);$('#loading').classList.add('loaded');$('#webgl-error').hidden=false;$('#loading-status').textContent='WEBGL NON DISPONIBILE'}
