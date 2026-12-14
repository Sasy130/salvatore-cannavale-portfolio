import * as THREE from './vendor/three.module.js';
import {paddedGeometry,roundedSolid} from './realism.js';

export function buildTerraceFurniture({boat,upholstery,wood,bronze,marble,chrome}){
  const root=new THREE.Group();root.name='Atria | eight-seat aft dining terrace';root.position.z=-.85;boat.add(root);
  const mesh=(g,m,x,y,z,parent=root)=>{const a=new THREE.Mesh(g,m);a.position.set(x,y,z);a.castShadow=true;a.receiveShadow=true;parent.add(a);return a};
  const tube=(p,m,r=.013,parent=root)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(v=>new THREE.Vector3(...v))),24,r,6),m,0,0,0,parent);
  // The table is 765 mm above the finished deck after the yacht's vertical scaling.
  mesh(roundedSolid(2.8,.085,1.27,.18),marble,6.3,5.34,0);
  for(let x of [5.6,7]){mesh(roundedSolid(.48,.055,.72,.1),bronze,x,4.566,0);mesh(roundedSolid(.12,.71,.4,.035),wood,x,4.94,0);}
  const sides=24,rows=12;function backGeometry(){const p=[],uv=[],idx=[];for(let j=0;j<=rows;j++)for(let i=0;i<=sides;i++){let u=i/sides*2-1,v=j/rows;const x=u*.255,y=.57+v*.53,z=-.24-.085*(1-u*u)-v*.045;p.push(x,y,z);uv.push(i/sides,v)}for(let j=0;j<rows;j++)for(let i=0;i<sides;i++){let a=j*(sides+1)+i,b=a+sides+1;idx.push(a,a+1,b,a+1,b+1,b)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
  const backShell=new THREE.MeshStandardMaterial({color:0x776049,map:wood.map,roughness:.4,side:THREE.DoubleSide}),backCloth=upholstery.clone();backCloth.side=THREE.DoubleSide;
  for(let x of [5.35,6,6.65,7.3])for(let s of [-1,1]){const chair=new THREE.Group();root.add(chair);chair.position.set(x,4.535,s*1.03);chair.rotation.y=s<0?Math.PI:0;
    mesh(roundedSolid(.48,.055,.53,.08),wood,0,.425,0,chair);mesh(paddedGeometry(.46,.105,.52,.05),upholstery,0,.49,0,chair);
    for(let a of [-1,1])for(let b of [-1,1])tube([[a*.185,.012,b*.205],[a*.16,.405,b*.175]],bronze,.012,chair);
    const back=mesh(backGeometry(),backShell,0,0,-.015,chair);mesh(back.geometry,backCloth,0,0,.008,chair);
    for(let a of [-1,1]){tube([[a*.22,.43,.12],[a*.235,.68,.06],[a*.23,.72,-.23]],bronze,.012,chair);mesh(paddedGeometry(.075,.04,.29,.018),upholstery,a*.23,.7,-.055,chair);}
  }
  return{fabricMaterials:[backCloth],woodMaterials:[backShell]};
}

export function buildLoungeChair({boat,upholstery,wood,bronze},x,z,angle,floor=1.59){
  const group=new THREE.Group();group.name='Atria | swivel lounge chair';group.position.set(x,floor,z);group.rotation.y=angle;boat.add(group);
  const mesh=(g,m,x,y,z)=>{const a=new THREE.Mesh(g,m);a.position.set(x,y,z);a.castShadow=true;a.receiveShadow=true;group.add(a);return a};
  mesh(new THREE.CylinderGeometry(.23,.25,.035,40),bronze,0,.025,0);mesh(new THREE.CylinderGeometry(.042,.06,.21,24),bronze,0,.145,0);
  mesh(roundedSolid(.72,.11,.76,.16),wood,0,.28,0);mesh(paddedGeometry(.68,.16,.7,.08),upholstery,0,.395,.02);
  const back=mesh(paddedGeometry(.72,.63,.19,.09),upholstery,0,.66,-.32);back.rotation.x=-.12;
  for(let s of [-1,1]){mesh(paddedGeometry(.14,.33,.68,.065),upholstery,s*.35,.51,-.015);}
  return group;
}

export function addCabinetDetails({box,line,wood,bronze,chrome,black,add}){
  // Real panel divisions and recessed finger pulls on the bar and bedside cabinets.
  for(let z of [-1.48,-.5,.5,1.48]){box(.015,.86,.014,black,-3.986,2.12,z);line([[-3.976,2.49,z-.22],[-3.976,2.49,z+.22]],bronze,.006).castShadow=false;}
  for(let s of [-1,1]){box(.011,.012,.37,black,-2.754,5.03,s*1.28);line([[-2.747,5.13,s*1.28-.1],[-2.747,5.13,s*1.28+.1]],chrome,.005).castShadow=false;}
}

function instrument(kind){
  const canvas=document.createElement('canvas');
  canvas.width=960;
  canvas.height=576;
  const ctx=canvas.getContext('2d');
  ctx.scale(1.5,1.5);
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=4;
  const material=new THREE.MeshBasicMaterial({map,toneMapped:false});
  function label(text,x,y,size,color='#d9f3f4'){
    ctx.fillStyle=color;
    ctx.font='600 '+size+'px monospace';
    ctx.fillText(text,x,y);
  }
  function stroke(points,color,width=1){
    ctx.beginPath();
    for(const [x,y] of points)ctx.lineTo(x,y);
    ctx.strokeStyle=color;
    ctx.lineWidth=width;
    ctx.stroke();
  }
  function arc(x,y,r,start,end,color,width=1){
    ctx.beginPath();
    ctx.arc(x,y,r,start,end);
    ctx.strokeStyle=color;
    ctx.lineWidth=width;
    ctx.stroke();
  }
  function draw(time){
    ctx.fillStyle='#061521';
    ctx.fillRect(0,0,640,384);
    const speed=(14.2+.12*Math.sin(time*.7)).toFixed(1);
    if(kind===0){
      const angle=time*1.6;
      for(let i=1;i<=5;i++)arc(230,194,i*30,0,2*Math.PI,'#255052');
      for(let i=0;i<72;i++){
        const a=i*Math.PI/36;
        const point=r=>[230+r*Math.cos(a),194+r*Math.sin(a)];
        stroke([point(i%6?145:0),point(151)],'#427975');
      }
      for(let i=0;i<32;i++){
        const a=angle-i*.018;
        stroke([[230,194],[230+149*Math.cos(a),194+149*Math.sin(a)]],'rgba(70,246,162,'+(.34-i*.01)+')',3);
      }
      for(const [x,y] of [[154,107],[335,200],[281,273],[216,312],[170,241]]){
        arc(x,y,4,0,6.28,'#b1f68d',3);
      }
      label('3.0 NM',435,110,30);
      label('RANGE',435,76,15,'#7ba8b5');
      label('284°',435,203,30);
      label('HEADING',435,168,15,'#7ba8b5');
      label('NORTH UP',435,294,19,'#88dfbf');
    }else if(kind===1 || kind===3){
      ctx.fillStyle=kind===1?'#104380':'#a4cad0';
      ctx.fillRect(0,36,640,310);
      for(let j=0;j<7;j++){
        const contour=[];
        for(let x=0;x<=640;x+=4){
          const y=76+15*j+44*Math.sin(x*.009+j*.07)+14*Math.cos(x*.023)+6*Math.sin(x*.07);
          contour.push([x,y]);
        }
        stroke(contour,'#397183',1);
        if(!j){
          ctx.lineTo(640,36);ctx.lineTo(0,36);ctx.closePath();
          ctx.fillStyle=kind===1?'#487798':'#c6af84';ctx.fill();
        }
      }
      for(let x=30;x<640;x+=95)label(String(28+x%17),x,203+29*Math.sin(x),13,'#6194a5');
      const route=[[21,304],[218,249],[416,210],[628,239]];
      stroke(route,'#eeb75e',3);
      for(const [x,y] of route)arc(x,y,6,0,6.29,'#ffe9b9',2);
      stroke([[279,239],[308,216],[301,248],[293,237],[279,239]],'#f6ffff',3);
      label('SOG  '+speed+' kn',25,334,22);
      label('COG  284°',459,334,22);
    }else if(kind===4){
      const silhouette=[[40,221],[112,217],[158,185],[226,182],[259,141],[311,139],[330,105],[394,105],[414,143],[467,145],[506,185],[599,196],[546,248],[91,248],[40,221]];
      stroke(silhouette,'#9cdcff',3);
      for(const y of [195,211,228])stroke([[113,y],[538,y]],'#6697ba',2);
      for(let x=181;x<478;x+=26)stroke([[x,189],[x+14,189]],'#e4faff',5);
      stroke([[258,152],[443,152]],'#7ed7eb',6);
      stroke([[357,105],[357,69],[378,69]],'#c5dded',3);
      for(const [i,name] of ['POWER','WATER','FUEL'].entries()){
        const x=47+i*197;
        label(name,x,293,17);
        stroke([[x,312],[x+150,312]],'#314965',9);
        stroke([[x,312],[x+104+i*12,312]],'#79d7c3',9);
      }
    }else{
      for(const x of [165,475]){
        const rpm=1720+Math.round(7*Math.sin(time*.83+x));
        arc(x,185,112,2.4,7.04,'#2a4554',12);
        arc(x,185,112,2.4,2.4+rpm/2500*4.64,'#6ad5c9',12);
        arc(x,185,112,6.67,7.04,'#e58e62',12);
        for(let i=0;i<=25;i++){
          const a=2.4+i*4.64/25;
          const point=r=>[x+r*Math.cos(a),185+r*Math.sin(a)];
          stroke([point(i%5?94:87),point(101)],'#b9d1da',2);
        }
        label(String(rpm),x-52,194,44);
        label('RPM',x-17,222,18);
        label(x<300?'PORT':'STBD',x-24,282,19);
        label('82°C    4.2 bar',x-91,324,20,'#8bdabd');
      }
    }
    ctx.fillStyle='#0e2634';
    ctx.fillRect(0,0,640,36);ctx.fillRect(0,347,640,37);
    label(['RADAR','CHARTPLOTTER','ENGINE MONITOR','COASTAL CHART','VESSEL SYSTEMS'][kind],14,25,19);
    label('ATRIA   /   54',466,25,17,'#98bcc9');
    label(['TX    •    SEA AUTO','GPS    •    ROUTE 01','SYSTEMS NORMAL','GPS    •    3 NM','ALL SYSTEMS READY'][kind],14,372,16,'#92dabc');
    map.needsUpdate=true;
  }
  draw(0);
  return {material,draw};
}

export function buildBridge({boat,add,box,soft,cylinder,line,wood,teak,cream,upholstery,bronze,black,chrome,warm}){
  const displays=[4,3,1,0,2].map(instrument);
  const leather=new THREE.MeshStandardMaterial({color:0x172125,roughness:.72,normalMap:upholstery.normalMap,normalScale:new THREE.Vector2(.08,.08)});
  box(7.2,.035,4.4,teak,0,4.57,0);
  soft(1.04,.87,3.8,wood,-3.04,5.02,0,.12);
  soft(1.16,.11,3.94,leather,-3.03,5.49,0,.05);
  soft(.032,.025,3.81,bronze,-2.45,5.47,0,.01);
  // Raised helm pedestal and paired cabinetry leave the centre sightline open.
  soft(.56,.94,.98,leather,-2.53,5.08,0,.085);
  soft(.72,.098,1.08,black,-2.62,5.56,0,.04);
  for(const side of [-1,1]){
    for(const y of [4.78,5.19]){
      soft(.055,.38,1.32,wood,-2.50,y,side*1.21,.021);
      box(.025,.015,.29,chrome,-2.459,y+.115,side*1.21);
    }
    box(.96,.022,.023,warm,-3.04,5.56,side*1.95).castShadow=false;
    for(const y of [5.26,5.40])box(.025,.013,1.30,bronze,-2.46,y,side*1.21);
    soft(.94,.055,.16,leather,-2.98,5.58,side*2.045,.025);
  }
  soft(.49,.29,1.12,black,-3.25,5.67,0,.047);
  for(const z of [-.19,.19]){
    const repeater=add(new THREE.PlaneGeometry(.31,.15),displays[4].material,-2.997,5.709,z);
    repeater.rotation.y=Math.PI/2;
    repeater.castShadow=false;
  }
  // Overhead instrument pod attached to the deckhead.
  soft(1.33,.115,1.58,cream,-2.96,6.858,0,.05);
  soft(.71,.34,1.32,leather,-2.98,6.72,0,.045);
  const ceilingDisplay=add(new THREE.PlaneGeometry(.87,.285),displays[4].material,-2.615,6.716,0);
  ceilingDisplay.rotation.y=Math.PI/2;
  ceilingDisplay.castShadow=false;
  for(const side of [-1,1]){
    for(let i=0;i<5;i++)box(.012,.009,.12,chrome,-2.62,6.66+i*.028,side*.54);
    for(const x of [-3.83,-2.84,-1.86]){
      cylinder(.078,.034,chrome,x,6.905,side*1.63);
      cylinder(.059,.013,warm,x,6.883,side*1.63).castShadow=false;
    }
  }
  for(const z of [-1.76,1.76]){
    soft(.53,.07,.29,black,-2.8,5.56,z,.03);
    for(let i=0;i<5;i++){
      soft(.052,.04,.16,leather,-2.98+i*.09,5.61,z,.012);
      box(.014,.006,.08,i===2?warm:chrome,-2.98+i*.09,5.633,z).castShadow=false;
    }
  }
  for(const z of [.58,.78]){
    cylinder(.077,.035,chrome,-2.86,5.56,z);
    cylinder(.063,.082,black,-2.86,5.61,z);
    box(.036,.005,.009,cream,-2.88,5.653,z);
  }
  for(const [i,z] of [-1.495,-.805,.805,1.495].entries()){
    soft(.12,.515,.672,leather,-3.28,5.80,z,.024).rotation.z=.16;
    soft(.14,.061,.59,black,-3.25,5.55,z,.021);
    const screen=add(new THREE.PlaneGeometry(.615,.443),displays[i].material,-3.214,5.811,z);
    screen.rotation.set(0,Math.PI/2,.16,'ZYX');
    screen.castShadow=false;
    for(let j=0;j<5;j++){
      const offset=z-.21+j*.105;
      soft(.086,.033,.098,black,-2.96,5.56,offset,.012);
      box(.022,.005,.042,j===0?warm:cream,-2.96,5.579,offset).castShadow=false;
    }
  }
  const wheel=new THREE.Group();
  wheel.position.set(-2.09,5.34,0);
  wheel.rotation.set(0,Math.PI/2,.29,'ZYX');
  wheel.scale.set(.86,.86*1.13/.9,1);
  boat.add(wheel);
  wheel.add(new THREE.Mesh(new THREE.TorusGeometry(.32,.028,12,64),black));
  for(let i=0;i<4;i++){
    const a=2*Math.PI*i/4;
    const spoke=new THREE.Mesh(roundedSolid(.30,.04,.03,.012),chrome);
    spoke.rotation.z=a;
    spoke.position.set(.15*Math.cos(a),.15*Math.sin(a),0);
    wheel.add(spoke);
  }
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.085,.085,.38,32),bronze);
  hub.rotation.x=Math.PI/2;
  hub.position.z=-.14;
  wheel.add(hub);
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.072,.072,.018,48),leather);
  cap.rotation.x=Math.PI/2;
  cap.position.z=.058;
  wheel.add(cap);
  const inlay=new THREE.Mesh(new THREE.TorusGeometry(.065,.003,8,48),chrome);
  inlay.position.z=.068;
  wheel.add(inlay);
  for(const side of [-1,1]){
    const mark=new THREE.Mesh(roundedSolid(.008,.066,.005,.002),bronze);
    mark.position.set(side*.014,0,.071);
    mark.rotation.z=-side*.43;
    wheel.add(mark);
  }
  soft(.39,.17,.34,black,-2.65,5.61,-.62,.06);
  for(const z of [-.69,-.55]){
    soft(.32,.08,.12,chrome,-2.69,5.58,z,.03);
    line([[-2.65,5.675,z],[-2.76,5.765,z]],chrome,.018);
    soft(.12,.08,.1,black,-2.76,5.765,z,.035);
  }
  for(const z of [-.94,.94]){
    cylinder(.26,.06,chrome,-1.34,4.62,z);
    cylinder(.079,.59,chrome,-1.34,4.93,z);
    soft(.59,.19,.68,upholstery,-1.34,5.27,z,.085);
    soft(.15,.83,.68,upholstery,-1.04,5.63,z,.07).rotation.z=-.12;
    soft(.17,.24,.43,cream,-1,6.12,z,.08);
    for(const side of [-1,1])soft(.43,.11,.08,wood,-1.28,5.51,z+side*.35,.035);
  }
  for(const z of [-2.14,2.14])box(7.6,.02,.025,warm,-.18,6.91,z).castShadow=false;
  for(const x of [-1.85,1.75]){
    cylinder(.105,.04,chrome,x,6.91,0);
    cylinder(.083,.012,warm,x,6.884,0).castShadow=false;
    const light=new THREE.PointLight(0xffe6c6,2.6,3.4,2);
    light.position.set(x,6.74,0);
    boat.add(light);
  }
  let lastFrame=0;
  return function updateBridge(time,day){
    if(time-lastFrame<.1)return;
    lastFrame=time;
    for(const display of displays){
      display.material.color.setScalar(.68+.32*day);
      display.draw(time);
    }
  };
}
