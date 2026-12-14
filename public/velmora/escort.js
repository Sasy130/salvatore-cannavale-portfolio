import * as THREE from './vendor/three.module.js';
import {roundedSolid} from './realism.js';

function hullGeometry(length, beam, depth){
  const stations = [[0,.025,.02],[.13,.53,.18],[.32,.90,.70],[.56,1,1],[.82,.94,.87],[1,.77,.62]];
  const positions=[],indices=[];
  const sides=18;
  for(const [t,width,draft] of stations){
    const x=(t-.5)*length;
    const sheer=.10+(.18*depth)*(1-t)**3;
    for(let i=0;i<=sides;i++){
      const angle=Math.PI*i/sides;
      positions.push(x,sheer-depth*draft*Math.sin(angle),beam*.5*width*Math.cos(angle));
    }
  }
  for(let row=0;row<stations.length-1;row++) for(let i=0;i<sides;i++){
    const a=row*(sides+1)+i,b=a+sides+1;
    indices.push(a,b,a+1,b,b+1,a+1);
  }
  for(let row=0;row<stations.length-1;row++){
    const a=row*(sides+1),b=a+sides+1;
    indices.push(a,a+sides,b,b,a+sides,b+sides);
  }
  const last=(stations.length-1)*(sides+1);
  for(let i=1;i<sides;i++) indices.push(last,last+i,last+i+1);
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function createEscort(scene){
  const root=new THREE.Group();
  scene.add(root);
  const paint=new THREE.MeshPhysicalMaterial({color:0xe9e5d9,roughness:.27,clearcoat:.85,side:THREE.DoubleSide});
  const dark=new THREE.MeshStandardMaterial({color:0x18272b,roughness:.46});
  const seat=new THREE.MeshStandardMaterial({color:0xc9ae88,roughness:.81});
  const deck=new THREE.MeshStandardMaterial({color:0x8e6650,roughness:.84});
  const metal=new THREE.MeshStandardMaterial({color:0xb8c9ca,metalness:.85,roughness:.24});
  const glass=new THREE.MeshPhysicalMaterial({color:0x77a0aa,transparent:true,opacity:.50,depthWrite:false,roughness:.13,side:THREE.DoubleSide});
  const aqua=new THREE.MeshPhysicalMaterial({color:0x377b7c,roughness:.31,clearcoat:.7,side:THREE.DoubleSide});
  const copper=new THREE.MeshPhysicalMaterial({color:0xae6436,roughness:.31,clearcoat:.7,side:THREE.DoubleSide});
  const runningLights=[0xc53439,0x39b083].map(color=>new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:1.6}));
  const clock={value:0},daylight={value:1};
  const wakeMaterial=new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{clock,daylight},
    vertexShader:`
      varying vec2 uvWake;
      void main(){uvWake=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,
    fragmentShader:`
      uniform float clock;uniform float daylight;varying vec2 uvWake;
      void main(){
        float t=uvWake.x;
        float z=abs(uvWake.y-.5);
        float edge=.13+t*.30;
        float rim=exp(-pow(abs(z-edge)/(.038+t*.026),2.));
        float jet=exp(-pow(z/(.045+t*.15),2.));
        float chop=.63+.19*sin(uvWake.y*89.+t*94.-clock*10.)+.18*sin(uvWake.y*137.-t*112.+clock*13.);
        float foam=(rim*.56+jet*.64)*chop*(1.-smoothstep(.20,1.,t))*smoothstep(0.,.025,t);
        gl_FragColor=vec4(mix(vec3(.38,.51,.69),vec3(.62,.77,.79),daylight),foam);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
  const craft=[];
  function addCraft(length,beam,depth,finish,x,z,tender){
    const model=new THREE.Group();
    root.add(model);
    model.add(new THREE.Mesh(hullGeometry(length,beam,depth),finish));

    function part(w,h,d,material,px,y,pz,r=.06){
      const mesh=new THREE.Mesh(roundedSolid(w,h,d,r),material);
      mesh.position.set(px,y,pz);
      model.add(mesh);
      return mesh;
    }
    function tube(points,radius,material){
      const curve=new THREE.CatmullRomCurve3(points.map(point=>new THREE.Vector3(...point)));
      const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,32,radius,12,false),material);
      model.add(mesh);
      return mesh;
    }
    function oval(rx,ry,rz,material,px,y,pz){
      const mesh=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),material);
      mesh.scale.set(rx,ry,rz);
      mesh.position.set(px,y,pz);
      model.add(mesh);
      return mesh;
    }
    if(tender){
      part(3.2,.09,1.67,deck,.35,.15,0,.045);
      for(const side of [-1,1]){
        const collar=[[2.42,.19,.87],[1.2,.19,.98],[-.65,.21,.97],[-1.60,.26,.74],[-2.15,.33,.41],[-2.37,.36,0]];
        const path=collar.map(([x,y,z])=>[x,y,z*side]);
        tube(path,.215,paint);
        tube(path.map(([x,y,z])=>[x,y,z+side*.208]),.024,dark);
        oval(.18,.21,.21,dark,2.42,.19,.87*side);
        for(const x of [-.35,.72,1.66]){
          const z=side*(x>1.5?.94:.98);
          tube([[x-.16,.39,z],[x-.1,.45,z],[x+.1,.45,z],[x+.16,.39,z]],.018,metal);
        }
        tube([[-.76,.49,side*.39],[-.74,.94,side*.39],[-.46,1.02,side*.39]],.022,metal);
        part(.14,.08,.08,runningLights[side<0?0:1],-.73,.56,side*.43,.02);
      }
      part(1.05,.49,.79,paint,-.43,.39,0,.14);
      part(.075,.44,.77,glass,-.79,.76,0,.035).rotation.z=.34;
      part(.57,.31,1.24,seat,.55,.35,0,.13);
      part(.22,.41,1.27,seat,.75,.49,0,.10);
      part(.49,.57,.45,dark,2.52,.04,0,.14);
      oval(.32,.23,.265,dark,2.52,.32,0);
      part(.43,.035,.525,metal,2.53,.32,0,.015);
      part(.58,.17,1.40,seat,1.62,.29,0,.075);
      part(.14,.37,1.42,seat,1.87,.42,0,.065);
      part(.64,.13,1.04,seat,-1.47,.31,0,.06);
      const helm=new THREE.Mesh(new THREE.TorusGeometry(.14,.018,8,24),dark);
      helm.rotation.y=Math.PI/2;
      helm.position.set(.13,.60,.16);
      model.add(helm);
    }else{
      oval(1.30,.155,.516,dark,.04,.14,0);
      oval(.84,.24,.46,finish,-.51,.29,0);
      oval(.64,.16,.29,dark,.38,.34,0);
      oval(.38,.115,.26,seat,.54,.42,0);
      oval(.21,.16,.26,glass,-.59,.48,0);
      tube([[-.47,.39,0],[-.36,.62,0]],.057,dark);
      tube([[-.27,.64,-.39],[-.38,.63,0],[-.27,.64,.39]],.034,dark);
      for(const side of [-1,1]){
        tube([[-1.18,.24,.20*side],[-.72,.27,.43*side],[.22,.21,.49*side],[1.19,.18,.38*side]],.038,finish);
        part(.88,.045,.145,dark,.38,.23,.36*side,.02);
        oval(.14,.036,.055,paint,-.91,.37,.31*side);
      }
      tube([[.72,.36,-.24],[1.05,.34,0],[.72,.36,.24]],.025,metal);
      part(.35,.07,.69,dark,1.18,.14,0,.032);
    }
    const lengthOfWake=tender?18:13;
    const wakeGeometry=new THREE.PlaneGeometry(lengthOfWake,tender?5:3.3);
    wakeGeometry.rotateX(-Math.PI/2);
    const wake=new THREE.Mesh(wakeGeometry,wakeMaterial);
    root.add(wake);
    craft.push({model,wake,x,z,length,trailOffset:lengthOfWake*.5,phase:craft.length*2.15,tender});
  }
  addCraft(4.9,2.27,.64,paint,29,1.0,true);
  addCraft(2.84,1.09,.38,aqua,33.2,-4.55,false);
  addCraft(2.84,1.09,.38,copper,34.4,5.25,false);

  return {update(time,light,visible){
    root.visible=visible;
    if(!visible)return;
    clock.value=time;daylight.value=light;
    for(const {model,wake,x,z,length,trailOffset,phase,tender} of craft){
      const cycle=time*(tender?.98:1.35)+phase;
      const surge=Math.sin(cycle*.61)*(tender?.55:1.15);
      const drift=Math.sin(cycle*.62)*(tender?.33:.72);
      const heading=Math.cos(cycle*.62)*(tender?.042:.082);
      model.position.set(x+surge,Math.sin(cycle)*.07+Math.sin(cycle*1.7)*.043,z+drift);
      model.rotation.set(Math.sin(cycle*.88)*.055,heading,Math.cos(cycle)*.067,'YXZ');
      const distance=length*.47+trailOffset;
      wake.rotation.y=heading;
      wake.position.set(model.position.x+Math.cos(heading)*distance,-.027,model.position.z-Math.sin(heading)*distance);
    }
  }};
}
