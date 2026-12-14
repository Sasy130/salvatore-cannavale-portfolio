import * as THREE from './vendor/three.module.js';

// Use the same panoramas as the sky, with the reflected ray in world space.
export function finishGlazing(material,sky){
  material.color.set(0x244651);
  material.roughness=.085;
  material.metalness=.025;
  material.clearcoat=.52;
  material.clearcoatRoughness=.055;
  material.envMapIntensity=1.15;
  material.depthWrite=false;
  material.onBeforeCompile=shader=>{
    const uniforms=sky.material.uniforms;
    for(const key of ['daySky','duskSky','daylight','nightAmount','skyReady']){
      shader.uniforms[key]=uniforms[key];
    }
    shader.fragmentShader=`
      uniform sampler2D daySky,duskSky;
      uniform float daylight,nightAmount,skyReady;
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 eyeRay=normalize(vViewPosition);
      vec3 ray=inverseTransformDirection(reflect(-eyeRay,normal),viewMatrix);
      float grazing=pow(1.-clamp(abs(dot(normal,eyeRay)),0.,1.),3.);
      vec2 panorama=vec2(atan(ray.z,ray.x)/6.2831853+.755,
                         .505+asin(clamp(abs(ray.y),0.,1.))*.312);
      vec3 skyLight=mix(texture2D(duskSky,panorama).rgb,texture2D(daySky,panorama).rgb,daylight);
      vec3 sea=mix(vec3(.021,.065,.09),skyLight*.58,exp(-abs(ray.y)*5.));
      vec3 reflected=mix(sea,skyLight,smoothstep(-.04,.04,ray.y));
      outgoingLight=mix(outgoingLight,reflected*(1.-nightAmount*.88),skyReady*(.36+.45*grazing));
      diffuseColor.a=mix(diffuseColor.a*.78,.96,grazing);
      #include <opaque_fragment>
    `);
  };
  material.customProgramCacheKey=()=> 'velmora-panoramic-glass-1';
}

export function buildSunDeck({soft,add,box,white,wood,cream,upholstery,chrome}){
  function cushion(x,y,z,length,width,tilt,material){
    const pad=soft(length,.205,width,material,x,y,z,.096);
    pad.rotation.z=tilt;
    const points=[];
    for(let i=0;i<80;i++){
      const a=i*Math.PI/40;
      const edge=n=>Math.sign(n)*Math.pow(Math.abs(n),.24);
      points.push(new THREE.Vector3(edge(Math.cos(a))*(length/2-.022),.065,edge(Math.sin(a))*(width/2-.022)));
    }
    const curve=new THREE.CatmullRomCurve3(points,true);
    const seam=add(new THREE.TubeGeometry(curve,96,.006,5,true),cream,x,y,z);
    seam.rotation.z=tilt;
    seam.castShadow=false;
  }
  function lounger(x,z,length,width,tilt){
    soft(length-.13,.15,width-.11,white,x,1.62,z,.052);
    soft(length,.185,width,white,x,1.78,z,.087);
    soft(length-.05,.055,width-.045,wood,x,1.894,z,.024);
    const hinge=x+length*.18;
    const footLength=length*.68-.10;
    const backLength=length*.32-.08;
    cushion(hinge-footLength/2-.022,2.025,z,footLength,width-.075,0,upholstery);
    const backX=hinge+backLength*.5*Math.cos(tilt);
    const backY=2.055+backLength*.5*Math.sin(tilt);
    cushion(backX,backY,z,backLength,width-.075,tilt,upholstery);
    soft(.26,.16,width*.67,cream,backX+.15*Math.cos(tilt)-.165*Math.sin(tilt),
      backY+.15*Math.sin(tilt)+.165*Math.cos(tilt),z,.072).rotation.z=tilt;
    for(const side of [-1,1]){
      const support=box(.038,backY-1.94,.035,chrome,backX,(backY+1.89)/2,z+side*width*.33);
      support.rotation.z=.19;
    }
  }
  for(const side of [-1,1]){
    lounger(-16.18,side*.73,2.17,1.01,.36);
    lounger(-12.49,side*.98,3.54,1.73,side>0?.47:.33);
  }
  soft(3.42,.15,.205,wood,-12.49,1.91,0,.055);
  for(const x of [-12.03,-11.65]){
    const ring=add(new THREE.TorusGeometry(.074,.011,8,32),chrome,x,1.993,0);
    ring.rotation.x=Math.PI/2;
  }
}
