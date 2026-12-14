import * as THREE from './vendor/three.module.js';
import {buildDuvet} from './duvet.js';

export function addGuestDeck(ctx){
  const {boat,add,box,soft,cylinder,line,wood,teak,cream,upholstery,bronze,chrome,marble,black,warm}=ctx;
  const wall=new THREE.MeshStandardMaterial({color:0xe7dfcf,roughness:.83});

  // Finished cabin envelope lies inside the hull; the central passage connects both cabins.
  box(12.6,.09,4.7,teak,-.55,-1.06,0);const ceilingShape=new THREE.Shape();ceilingShape.moveTo(-6.85,-2.35);ceilingShape.lineTo(5.75,-2.35);ceilingShape.lineTo(5.75,2.35);ceilingShape.lineTo(-6.85,2.35);ceilingShape.closePath();const opening=new THREE.Path();opening.moveTo(-2.65,-.52);opening.lineTo(1.35,-.52);opening.lineTo(1.35,-2.08);opening.lineTo(-2.65,-2.08);opening.closePath();ceilingShape.holes.push(opening);const cg=new THREE.ExtrudeGeometry(ceilingShape,{depth:.09,bevelEnabled:false});cg.rotateX(-Math.PI/2);add(cg,wall,0,1.325,0);
  const velvet=new THREE.MeshStandardMaterial({color:0x34565a,map:cream.map,roughness:.92});
  const linen=new THREE.MeshStandardMaterial({color:0xd9cbb5,map:cream.map,roughness:.98});
  const walnut=new THREE.MeshStandardMaterial({color:0x714431,map:wood.map,roughness:.49});
  const clothMaterials=[];
  function lamp(x,z,power){
    const light=new THREE.PointLight(0xffe6c6,power,3.8,2);
    light.position.set(x,1.08,z);
    boat.add(light);
    cylinder(.075,.04,bronze,x,1.30,z);
    cylinder(.055,.014,warm,x,1.273,z).castShadow=false;
  }
  function portal(x,center){
    for(const side of [-1,1]){
      const edge=center+side*.52;
      const end=side*2.30;
      box(.10,2.34,Math.abs(end-edge),wood,x,.155,(edge+end)/2);
      box(.13,2.13,.032,bronze,x,.05,edge);
    }
    box(.11,.23,1.04,wood,x,1.21,center);
    box(.13,.024,1.05,bronze,x,1.09,center);
  }
  for(const side of [-1,1]){
    const z=side*2.3;
    box(12.6,2.36,.1,wall,-.55,.15,z);
    box(12.55,.12,.06,walnut,-.55,-.94,side*2.22);
    box(12.55,.07,.17,wood,-.55,1.255,side*2.16);
    box(12.5,.014,.026,warm,-.55,1.218,side*2.10).castShadow=false;
  }
  portal(-6.8,1.60);
  portal(-2.94,-.13);
  portal(2.42,-.13);
  portal(5.70,0);
  // Interior stair from the saloon down to the lower-deck landing.
  for(let i=0;i<12;i++){const x=-2.35+i*.285,top=1.57-i*.22;soft(.31,.095,1.10,wood,x,top-.048,1.30,.025);box(.04,.22,1.06,wood,x+.13,top-.15,1.30);line([[x+.14,top+.005,.83],[x+.14,top+.005,1.77]],warm,.006);}
  for(const z of [.70,1.90]){line([[-2.40,2.59,z],[.85,.17,z]],bronze,.023);for(let i of [0,4,8,11]){const x=-2.35+i*.285,top=1.57-i*.22;line([[x,top,z],[x,top+1.02,z]],bronze,.015);}}
  // Guard the deck edges around the opening, while leaving the head of the stair open.
  for(const z of [.49,2.11]){line([[-2.65,2.66,z],[1.40,2.66,z]],bronze,.022);for(const x of [-2.65,-1.3,.05,1.4])line([[x,1.59,z],[x,2.66,z]],bronze,.015);}
  line([[1.40,2.66,.49],[1.40,2.66,2.11]],bronze,.022);

  // The stair landing faces a recessed writing desk and a luggage cabinet.
  soft(4.84,.022,.78,linen,-.23,-.999,-.13,.01);
  soft(2.32,.08,.56,wood,-.28,-.16,-1.92,.036);
  for(const x of [-1.22,.66]){
    soft(.39,.75,.51,walnut,x,-.59,-1.94,.04);
    box(.24,.018,.024,bronze,x,-.32,-1.67);
  }
  cylinder(.30,.39,velvet,-.28,-.78,-1.41);
  cylinder(.29,.067,cream,-.28,-.55,-1.41);
  soft(1.74,.90,.05,bronze,-.28,.55,-2.19,.02);
  soft(1.68,.82,.055,marble,-.28,.55,-2.16,.02);
  for(const x of [-2.25,1.62]){
    soft(.86,2.22,.55,wood,x,.13,-1.95,.04);
    for(const side of [-1,1])box(.012,.43,.045,bronze,x+side*.048,.02,-1.66);
    lamp(x,-.57,2.4);
  }

  function berth(x,z,width,side){
    const head=x+side*.88;
    soft(1.43,.30,width-.12,walnut,x,-.85,z,.06);
    soft(1.61,.12,width+.06,wood,x,-.66,z,.045);
    soft(1.54,.26,width,cream,x,-.48,z,.105);
    const cover=new THREE.Group();
    cover.position.set(x-side*2.29,-5.75,z);
    cover.scale.z=width/1.76;
    if(side>0)cover.rotation.y=Math.PI;
    boat.add(cover);
    function place(geometry,material,x=0,y=0,z=0){
      const mesh=new THREE.Mesh(geometry,material);
      mesh.position.set(x,y,z);
      mesh.castShadow=mesh.receiveShadow=true;
      cover.add(mesh);
      return mesh;
    }
    function seam(points,material,radius){
      const curve=new THREE.CatmullRomCurve3(points.map(point=>new THREE.Vector3(...point)));
      return place(new THREE.TubeGeometry(curve,128,radius,5),material);
    }
    clothMaterials.push(buildDuvet({add:place,line:seam,upholstery,cream}));
    const count=width>1?2:1;
    for(let i=0;i<count;i++){
      const offset=(i-(count-1)/2)*width/count;
      soft(.36,.16,width/count-.075,cream,x+side*.49,-.205,z+offset,.075).rotation.z=side*.19;
      soft(.20,.26,width/count-.21,velvet,x+side*.26,-.163,z+offset,.09).rotation.z=side*.23;
    }
    soft(.31,.035,width+.025,linen,x-side*.425,-.268,z,.015);
    soft(.108,1.28,width+.12,linen,head,-.16,z,.05);
    box(.025,.016,width+.13,warm,head-side*.04,.50,z).castShadow=false;
  }

  // Recessed portlights with a bronze inner reveal and smoked glazing.
  const pane=new THREE.MeshPhysicalMaterial({
    color:0x274754,roughness:.13,metalness:.42,clearcoat:1,envMapIntensity:1.55
  });
  for(const [x,side] of [[-4.72,-1],[-4.72,1],[4.12,-1],[4.12,1]]){
    soft(1.68,.64,.105,wood,x,.52,side*2.206,.05);
    soft(1.58,.55,.09,bronze,x,.52,side*2.143,.042);
    soft(1.51,.49,.075,pane,x,.52,side*2.114,.035);
    soft(1.72,.05,.22,wood,x,.175,side*2.13,.024);
  }

  // Forward suite with a clear starboard passage to the bathroom.
  soft(2.72,.026,2.98,linen,-5.03,-.994,-.43,.012);
  berth(-5.71,-.43,1.75,-1);
  for(const z of [-1.64,.78]){
    soft(.42,.34,.47,walnut,-6.32,-.65,z,.045);
    soft(.45,.046,.50,marble,-6.32,-.455,z,.02);
    cylinder(.013,.94,bronze,-6.31,.84,z);
    cylinder(.103,.29,warm,-6.31,.235,z).castShadow=false;
    lamp(-5.17,z,2.1);
  }
  for(let i=0;i<17;i++)box(.043,1.95,.027,bronze,-6.72,.15,-1.95+i*.18);
  soft(.53,.32,1.43,velvet,-4.41,-.77,-.43,.10);
  soft(.45,.13,1.40,cream,-4.41,-.55,-.43,.06);
  lamp(-3.65,-.69,2.35);

  // Twin cabin with a central aisle leading straight to the aft lounge.
  for(const side of [-1,1]){
    const z=side*1.35;
    soft(2.61,.024,1.33,linen,4.14,-.996,z,.011);
    berth(4.55,z,.84,1);
    lamp(4.04,z,2.35);
    soft(.65,.62,.44,wood,3.06,-.68,side*1.95,.035);
    soft(.68,.05,.47,marble,3.06,-.34,side*1.95,.022);
    for(const y of [-.54,-.79])box(.23,.021,.025,bronze,3.06,y,side*1.72);
    box(.035,1.75,.026,warm,5.61,.11,side*.73).castShadow=false;
  }
  soft(3.1,.022,.84,velvet,4.07,-.997,0,.01);
  return {clothMaterials};
}

export function buildPrivateLounge({boat,box,soft,cylinder,sofa,wood,teak,cream,bronze,marble,warm}){
  const suede=new THREE.MeshStandardMaterial({color:0x315153,map:cream.map,roughness:.94});
  const oak=new THREE.MeshStandardMaterial({color:0x805740,map:wood.map,roughness:.5});
  const bottle=new THREE.MeshPhysicalMaterial({color:0x205249,roughness:.17,clearcoat:1});
  box(4.17,.10,4.66,teak,7.83,-1.06,0);
  box(4.17,.09,4.66,cream,7.83,1.37,0);
  box(.10,2.36,4.66,oak,9.87,.15,0);
  for(const side of [-1,1]){
    box(4.17,2.36,.09,oak,7.83,.15,side*2.29);
    for(let i=0;i<9;i++)box(.026,1.98,.042,bronze,6.02+i*.14,.12,side*2.215);
    box(4,.025,.045,warm,7.81,1.24,side*2.19).castShadow=false;
    const light=new THREE.PointLight(0xffd5a5,2.6,3.9,2);
    light.position.set(8.15,1.08,side*1.21);
    boat.add(light);
    cylinder(.085,.04,bronze,8.15,1.30,side*1.21);
    cylinder(.062,.015,warm,8.15,1.27,side*1.21).castShadow=false;
  }
  soft(2.91,.026,3.73,suede,7.75,-.995,0,.012);
  sofa(7.68,-.97,-1.59,2.44);
  sofa(7.68,-.97,1.59,2.44,Math.PI);
  for(const [x,z,r] of [[7.49,-.22,.48],[8.10,.28,.37]]){
    cylinder(r*.48,.39,bronze,x,-.78,z);
    cylinder(r,.063,marble,x,-.55,z);
  }
  soft(.51,.81,3.68,wood,9.52,-.58,0,.055);
  soft(.59,.072,3.78,marble,9.5,-.137,0,.033);
  soft(.065,1.21,3.26,suede,9.75,.54,0,.03);
  for(const y of [-.07,.49,1.06]){
    box(.33,.041,3.22,oak,9.58,y,0);
    box(.025,.013,3.10,warm,9.44,y-.024,0).castShadow=false;
  }
  for(const y of [-.045,.515])for(const z of [-1.28,-1.05,-.82,.74,.98,1.22]){
    const h=.21+.08*Math.abs(Math.sin(z*12+y));
    cylinder(.061,h,bottle,9.57,y+h/2,z);
    cylinder(.023,.10,bottle,9.57,y+h+.05,z);
    cylinder(.024,.024,bronze,9.57,y+h+.11,z);
    cylinder(.062,.076,cream,9.57,y+.12,z);
  }
  const barLight=new THREE.PointLight(0xffc383,1.4,2.15,2);
  barLight.position.set(9.15,.85,0);
  boat.add(barLight);
}
