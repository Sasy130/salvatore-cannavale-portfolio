import * as THREE from './vendor/three.module.js';


export function roundedPlan(w,d,r){const s=new THREE.Shape(),x=-w/2,z=-d/2;s.moveTo(x+r,z);s.lineTo(x+w-r,z);s.quadraticCurveTo(x+w,z,x+w,z+r);s.lineTo(x+w,z+d-r);s.quadraticCurveTo(x+w,z+d,x+w-r,z+d);s.lineTo(x+r,z+d);s.quadraticCurveTo(x,z+d,x,z+d-r);s.lineTo(x,z+r);s.quadraticCurveTo(x,z,x+r,z);return s;}

export function addLuxuryDetails(ctx){
  const {boat,add,box,soft,cylinder,line,white,chrome,bronze,black,teak,upholstery,cream}=ctx;
  const led=new THREE.MeshStandardMaterial({color:0xffdfaf,emissive:0xffc58b,emissiveIntensity:1.4,roughness:.4});
  // Fit each hawse plate to the actual loft, including the bow rake.
  const shell=new THREE.Mesh(ctx.hull.body,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));
  for(const sign of [-1,1]){
    const ray=new THREE.Raycaster(new THREE.Vector3(-17.48,1.16,sign*4),new THREE.Vector3(0,0,-sign));
    const hit=ray.intersectObject(shell)[0];
    const normal=hit.face.normal.clone();
    if(normal.z*sign<0)normal.negate();
    const anchor=new THREE.Group();
    anchor.position.copy(hit.point).addScaledVector(normal,.025);
    anchor.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,sign),normal);
    anchor.name='Atria | recessed stainless anchor';
    boat.add(anchor);
    const part=(g,m,x,y,z)=>{const a=new THREE.Mesh(g,m);a.position.set(x,y,z);a.castShadow=true;anchor.add(a);return a};
    function plate(w,h,r,depth,material,offset){
      const shape=roundedPlan(w,h,r);
      const geometry=new THREE.ExtrudeGeometry(shape,{depth,bevelSize:.012,bevelThickness:.008,bevelSegments:3});
      geometry.translate(0,0,-depth/2);
      part(geometry,material,0,0,sign*offset);
    }
    plate(.79,.70,.19,.075,chrome,0);
    plate(.71,.62,.155,.024,black,.049);
    const steel=new THREE.MeshStandardMaterial({color:0xc2cacc,roughness:.29,metalness:.84});
    part(new THREE.CylinderGeometry(.039,.068,.51,16),steel,0,.035,sign*.109);
    const crown=part(new THREE.CylinderGeometry(.075,.075,.36,24),chrome,0,-.183,sign*.103);
    crown.rotation.z=Math.PI/2;
    for(const side of [-1,1]){
      const shape=new THREE.Shape();
      shape.moveTo(side*.055,-.215);
      shape.lineTo(side*.245,-.234);
      shape.lineTo(side*.298,.084);
      shape.lineTo(side*.15,-.068);
      shape.closePath();
      const fluke=new THREE.ExtrudeGeometry(shape,{depth:.052,bevelSize:.012,bevelThickness:.009,bevelSegments:3});
      fluke.translate(0,0,-.026);
      part(fluke,steel,0,0,sign*.124).rotation.x=sign*.23;
      for(const y of [-.208,.208])part(new THREE.SphereGeometry(.016,10,8),steel,side*.35,y,sign*.043);
    }
    part(new THREE.TorusGeometry(.058,.014,8,24),chrome,0,.253,sign*.106);
  }
  shell.material.dispose();
  const poolChildrenStart=boat.children.length;
  // Compact, genuinely recessed plunge pool with a molded rim and tiled basin.
  const shape=roundedPlan(2.5,2.70,.25),hole=roundedPlan(2.23,2.43,.20);shape.holes.push(new THREE.Path(hole.getPoints(32)));
  const rim=new THREE.ExtrudeGeometry(shape,{depth:.14,steps:1,bevelEnabled:true,bevelSize:.035,bevelThickness:.025,bevelSegments:3,curveSegments:32});rim.rotateX(-Math.PI/2);add(rim,white,11.27,1.62,.45);
  const tileCanvas=document.createElement('canvas');tileCanvas.width=tileCanvas.height=256;const tc=tileCanvas.getContext('2d');tc.fillStyle='#78a9ab';tc.fillRect(0,0,256,256);for(let j=0;j<8;j++)for(let i=0;i<8;i++){tc.fillStyle=['#84b6b5','#659a9e','#91bcba','#78a6aa'][(i*7+j*3)%4];tc.fillRect(i*32+1,j*32+1,30,30);}const map=new THREE.CanvasTexture(tileCanvas);map.colorSpace=THREE.SRGBColorSpace;map.wrapS=map.wrapT=THREE.RepeatWrapping;map.repeat.set(3,3);const tile=new THREE.MeshPhysicalMaterial({map,roughness:.26,clearcoat:.6});
  soft(2.28,.12,2.48,tile,11.27,.66,.45,.18);
  for(const s of [-1,1]){box(2.25,.91,.09,tile,11.27,1.15,.45+s*1.20);box(.10,.91,2.45,tile,11.27+s*1.075,1.15,.45);}
  const poolUniforms={time:{value:0},dusk:{value:0}};
  const poolMaterial=new THREE.ShaderMaterial({uniforms:poolUniforms,transparent:true,side:THREE.DoubleSide,depthWrite:false,vertexShader:`varying vec2 vUv;uniform float time;void main(){vUv=uv;vec3 p=position;p.y+=sin(p.x*12.+time*1.7)*cos(p.z*10.-time)*.007;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 vUv;uniform float time;uniform float dusk;void main(){vec2 p=vUv*22.;float c=sin(p.x+time*.9+sin(p.y*1.3-time*.6))*sin(p.y+time*.7+cos(p.x*.8));float caustic=pow(abs(c),7.);vec3 col=mix(vec3(.08,.46,.54),vec3(.20,.80,.85),dusk*.72)+caustic*.29;gl_FragColor=vec4(col,.74);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
  const waterGeometry=new THREE.ShapeGeometry(roundedPlan(2.18,2.38,.18),40);waterGeometry.rotateX(-Math.PI/2);const poolSurface=add(waterGeometry,poolMaterial,11.27,1.53,.45);poolSurface.castShadow=false;
  for(let i=0;i<3;i++)soft(.30,.13,.72,tile,10.43+i*.23,1.39-i*.23,1.05,.025);
  for(const z of [-.02,.42])line([[12.1,1.24,z],[12.1,1.9,z],[12.45,1.9,z],[12.45,1.68,z]],chrome,.025);
  for(const z of [-.45,1.35]){const poolLamp=new THREE.PointLight(0x5bd6d5,1.4,2.6,2);poolLamp.position.set(11.27,1.16,z);boat.add(poolLamp);cylinder(.035,.02,led,11.27,1.50,z);}
  const poolParts=boat.children.slice(poolChildrenStart),poolGroup=new THREE.Group();poolGroup.name='Atria | aft plunge pool';poolGroup.userData.dynamic=true;for(const part of poolParts)poolGroup.add(part);boat.add(poolGroup);
  for(const z of [2.35]){soft(1.65,.16,.69,white,9.55,1.70,z,.12);soft(1.57,.13,.64,upholstery,9.55,1.84,z,.10);const back=soft(.45,.14,.64,upholstery,8.99,1.99,z,.08);back.rotation.z=-.2;const towel=add(new THREE.CylinderGeometry(.08,.08,.47,24),cream,10.13,1.96,z);towel.rotation.z=Math.PI/2;}
  // A fabric ensign with a fixed luff and wind moving toward the stern.
  line([[13.0,1.7,2.9],[13.45,3.3,2.9]],chrome,.026);cylinder(.08,.06,chrome,13.0,1.72,2.9);
  const flagCanvas=document.createElement('canvas');flagCanvas.width=768;flagCanvas.height=512;const fc=flagCanvas.getContext('2d');fc.fillStyle='#16866a';fc.fillRect(0,0,256,512);fc.fillStyle='#f8f4e9';fc.fillRect(256,0,256,512);fc.fillStyle='#bb3d3c';fc.fillRect(512,0,256,512);const flagMap=new THREE.CanvasTexture(flagCanvas);flagMap.colorSpace=THREE.SRGBColorSpace;const flagMat=new THREE.MeshStandardMaterial({map:flagMap,side:THREE.DoubleSide,roughness:.9});
  const flagGeometry=new THREE.PlaneGeometry(1.05,.70,40,24);const flag=add(flagGeometry,flagMat,13.88,2.88,2.9);flag.castShadow=false;flag.userData.dynamic=true;
  let lastFlag=-1;const flagPos=flagGeometry.attributes.position,rest=Float32Array.from(flagPos.array);
  // Downward architectural washes keep the hull readable at dusk without bright point-light blobs.
  const washes=[];for(const s of [-1,1])for(const x of [-4,5]){const target=new THREE.Object3D();target.position.set(x,1.4,s*3.35);boat.add(target);const spot=new THREE.SpotLight(0xffd8a8,4,5.5,Math.PI*.28,.8,1.5);spot.position.set(x,4.21,s*3.12);spot.target=target;boat.add(spot);washes.push(spot);}
  return{setPoolVisible(value){poolGroup.visible=value;},update(t,dusk){poolUniforms.time.value=t;poolUniforms.dusk.value=dusk;led.emissiveIntensity=.48+dusk*.98;for(const l of washes)l.intensity=.35+dusk*4;if(t-lastFlag<1/30)return;lastFlag=t;for(let i=0;i<flagPos.count;i++){const x=rest[i*3],y=rest[i*3+1],u=(x+.525)/1.05;flagPos.setXYZ(i,x,y+Math.sin(u*6-t*2.5)*.035*u,Math.sin(u*10-t*3.2+y*3)*.11*u+Math.sin(u*17-t*4)*.025*u)}flagPos.needsUpdate=true;flagGeometry.computeVertexNormals();}};
}
