import * as THREE from './vendor/three.module.js';

export function buildGuestBath({boat,add,box,soft,cylinder,line,marble,wood,cream,bronze,chrome,warm,glass}){
  const ceramic=new THREE.MeshPhysicalMaterial({color:0xf7f4ed,roughness:.19,clearcoat:.6});
  const mirror=new THREE.MeshStandardMaterial({color:0xb6c4c6,metalness:.94,roughness:.13});
  box(2.8,.10,4.6,marble,-8.25,-1.06,0);
  box(2.8,.09,4.6,cream,-8.25,1.37,0);
  box(.1,2.36,4.6,marble,-9.65,.15,0);
  for(const z of [-2.30,2.30]){
    box(2.8,2.36,.1,marble,-8.25,.15,z);
    box(2.65,.03,.044,warm,-8.25,1.28,z*.955).castShadow=false;
  }
  // Twin basins on a suspended vanity, with a continuous stone splashback.
  soft(.50,.45,2.32,wood,-9.32,-.60,.78,.045);
  soft(.63,.076,2.43,marble,-9.26,-.33,.034);
  for(const z of [.21,1.35]){
    box(.02,.018,.42,bronze,-9.06,-.48,z);
    const profile=[[0,0],[.17,0],[.24,.06],[.245,.15],[.225,.15],[.19,.065],[0,.04]];
    const basin=add(new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),48),ceramic,-9.20,-.29,z);
    basin.scale.z=1.19;
    line([[-9.48,-.29,z],[-9.48,.02,z],[-9.31,.04,z],[-9.27,.0,z]],bronze,.017);
    soft(.054,1.06,.94,bronze,-9.55,.56,z,.026);
    soft(.036,1,.88,mirror,-9.505,.56,z,.017);
    for(const side of [-1,1])box(.018,.91,.018,warm,-9.48,.56,z+side*.452).castShadow=false;
  }
  // Walk-in shower at the port end, clear of the starboard entry.
  soft(1.46,.065,1.42,ceramic,-8.82,-.97,-1.51,.03);
  box(1.46,2.14,.026,glass,-8.82,.14,-.80);
  box(1.48,.033,.036,bronze,-8.82,1.22,-.80);
  box(.035,2.16,.035,bronze,-8.09,.14,-.80);
  line([[-9.52,-.26,-1.52],[-9.52,1.07,-1.52],[-8.88,1.07,-1.52]],chrome,.018);
  cylinder(.225,.04,bronze,-8.88,1.04,-1.52);
  box(.05,.18,.36,chrome,-9.54,.02,-1.52);
  box(.74,.018,.045,chrome,-8.84,-.93,-1.93);
  soft(.59,.38,.45,ceramic,-7.41,-.73,-1.83,.16);
  soft(.61,.07,.46,ceramic,-7.41,-.51,-1.83,.034);
  box(.21,.14,.026,bronze,-7.41,-.06,-2.23);
  line([[-7.76,.14,2.17],[-7.10,.14,2.17]],bronze,.018);
  soft(.46,.61,.066,cream,-7.43,-.14,2.13,.032);
  const lamp=new THREE.PointLight(0xffead3,3.8,3.8,2);
  lamp.position.set(-8.4,1.05,.05);
  boat.add(lamp);
  cylinder(.09,.04,bronze,-8.4,1.30,.05);
  cylinder(.07,.012,warm,-8.4,1.273,.05).castShadow=false;
}
