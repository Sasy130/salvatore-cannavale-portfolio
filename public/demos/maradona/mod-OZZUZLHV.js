import{b as Zn,c as Dn,d as nn,e as Zl,f as Jn}from"./mod-PEJD7DIM.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var mc=0,Wa=1,gc=2;var Xa=1,xc=2,wn=3,dn=0,Ce=1,he=2,Hn=0,yi=1,wi=2,qa=3,Ya=4,_c=5,si=100,vc=101,yc=102,Mc=103,Sc=104,bc=200,Tc=201,wc=202,Ec=203,Cr=204,Ir=205,Ac=206,Rc=207,Cc=208,Ic=209,Pc=210,Dc=211,Lc=212,Uc=213,Nc=214,to=0,eo=1,no=2,Mi=3,io=4,so=5,ro=6,oo=7,Za=0,Fc=1,Oc=2,Gn=0,Bc=1,zc=2,kc=3,Vc=4,Hc=5,Gc=6,Wc=7;var Ja=300,Ei=301,Ai=302,ao=303,lo=304,Xs=306,pn=1e3,ii=1001,Pr=1002,Ge=1003,Xc=1004;var qs=1005;var mn=1006,co=1007;var li=1008;var En=1009,$a=1010,Ka=1011,ss=1012,ho=1013,ci=1014,gn=1015,rs=1016,uo=1017,fo=1018,os=1020,ja=35902,Qa=35899,tl=1021,el=1022,an=1023,Ki=1026,as=1027,po=1028,mo=1029,nl=1030,go=1031;var xo=1033,Ys=33776,Zs=33777,Js=33778,$s=33779,_o=35840,vo=35841,yo=35842,Mo=35843,So=36196,bo=37492,To=37496,wo=37808,Eo=37809,Ao=37810,Ro=37811,Co=37812,Io=37813,Po=37814,Do=37815,Lo=37816,Uo=37817,No=37818,Fo=37819,Oo=37820,Bo=37821,zo=36492,ko=36494,Vo=36495,Ho=36283,Go=36284,Wo=36285,Xo=36286;var ws=2300,Dr=2301,Rr=2302,Ba=2400,za=2401,ka=2402;var qc=3200,Yc=3201;var Zc=0,Jc=1,Wn="",fe="srgb",Si="srgb-linear",Es="linear",re="srgb";var vi=7680;var Va=519,$c=512,Kc=513,jc=514,il=515,Qc=516,th=517,eh=518,nh=519,Ha=35044,qo=35048;var sl="300 es",fn=2e3,As=2001;var zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jl=1234567,bs=Math.PI/180,ji=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function rl(i,t){return(i%t+t)%t}function bu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Tu(i,t,e){return i!==t?(e-i)/(t-i):0}function Ts(i,t,e){return(1-e)*i+e*t}function wu(i,t,e,n){return Ts(i,t,1-Math.exp(-e*n))}function Eu(i,t=1){return t-Math.abs(rl(i,t*2)-t)}function Au(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ru(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Cu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Iu(i,t){return i+Math.random()*(t-i)}function Pu(i){return i*(.5-Math.random())}function Du(i){i!==void 0&&(Jl=i);let t=Jl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lu(i){return i*bs}function Uu(i){return i*ji}function Nu(i){return(i&i-1)===0&&i!==0}function Fu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ou(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bu(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*u,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*u,l*c);break;case"ZXZ":i.set(a*u,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*g,a*p,l*c);break;case"YXY":i.set(a*p,l*h,a*g,l*c);break;case"ZYZ":i.set(a*g,a*p,l*h,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ji(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ks={DEG2RAD:bs,RAD2DEG:ji,generateUUID:ls,clamp:Jt,euclideanModulo:rl,mapLinear:bu,inverseLerp:Tu,lerp:Ts,damp:wu,pingpong:Eu,smoothstep:Au,smootherstep:Ru,randInt:Cu,randFloat:Iu,randFloatSpread:Pu,seededRandom:Du,degToRad:Lu,radToDeg:Uu,isPowerOfTwo:Nu,ceilPowerOfTwo:Fu,floorPowerOfTwo:Ou,setQuaternionFromProperEuler:Bu,normalize:Be,denormalize:Ji},$t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(l===0){t[e+0]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(l===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||a!==f||c!==p||h!==g){let m=1-l,d=a*f+c*p+h*g+u*x,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let w=Math.sqrt(y),T=Math.atan2(w,d*_);m=Math.sin(m*T)/w,l=Math.sin(l*T)/w}let v=l*_;if(a=a*m+f*v,c=c*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-l){let w=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=w,c*=w,h*=w,u*=w}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=l*g+h*u+a*p-c*f,t[e+1]=a*g+h*f+c*u-l*p,t[e+2]=c*g+h*p+l*f-a*u,t[e+3]=h*g-l*u-a*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=a(n/2),p=a(s/2),g=a(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,l=o*t._w+n*t._x+s*t._y+r*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let a=1-l*l;if(a<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(a),h=Math.atan2(c,l),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($l.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($l.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xa.copy(this).projectOnVector(t),this.sub(xa)}reflect(t){return this.sub(xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xa=new k,$l=new kn,Gt=class i{constructor(t,e,n,s,r,o,l,a,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],_=s[1],y=s[4],v=s[7],w=s[2],T=s[5],A=s[8];return r[0]=o*x+l*_+a*w,r[3]=o*m+l*y+a*T,r[6]=o*d+l*v+a*A,r[1]=c*x+h*_+u*w,r[4]=c*m+h*y+u*T,r[7]=c*d+h*v+u*A,r[2]=f*x+p*_+g*w,r[5]=f*m+p*y+g*T,r[8]=f*d+p*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,f=l*a-h*r,p=c*r-o*a,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(l*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*a)*x,t[5]=(s*r-l*e)*x,t[6]=p*x,t[7]=(n*a-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(_a.makeScale(t,e)),this}rotate(t){return this.premultiply(_a.makeRotation(-t)),this}translate(t,e){return this.premultiply(_a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_a=new Gt;function ol(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ih(){let i=Rs("canvas");return i.style.display="block",i}var Kl={};function Qi(i){i in Kl||(Kl[i]=!0,console.warn(i))}function sh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var jl=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ql=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zu(){let i={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?Es:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Si]:{primaries:t,whitePoint:n,transfer:Es,toXYZ:jl,fromXYZ:Ql,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fe},outputColorSpaceConfig:{drawingBufferColorSpace:fe}},[fe]:{primaries:t,whitePoint:n,transfer:re,toXYZ:jl,fromXYZ:Ql,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fe}}}),i}var Kt=zu();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fi,Lr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fi===void 0&&(Fi=Rs("canvas")),Fi.width=t.width,Fi.height=t.height;let s=Fi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ku=0,ts=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(va(s[o].image)):r.push(va(s[o]))}else r=va(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vu=0,ya=new k,ze=class i extends zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=mn,o=li,l=an,a=En,c=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=ls(),this.name="",this.source=new ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ya).x}get height(){return this.source.getSize(ya).y}get depth(){return this.source.getSize(ya).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ja)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pn:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Pr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pn:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Pr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Ja;ze.DEFAULT_ANISOTROPY=1;var ye=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],f=a[1],p=a[5],g=a[9],x=a[2],m=a[6],d=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(p+1)/2,w=(d+1)/2,T=(h+f)/4,A=(u+x)/4,R=(g+m)/4;return y>v&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=A/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=R/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ur=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new ze(s);this.textures=[];let o=n.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ts(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Ur{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cs=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nr=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,cn):cn.fromBufferAttribute(r,o),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)),cr.applyMatrix4(t.matrixWorld),this.union(cr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),hr.subVectors(this.max,xs),Oi.subVectors(t.a,xs),Bi.subVectors(t.b,xs),zi.subVectors(t.c,xs),$n.subVectors(Bi,Oi),Kn.subVectors(zi,Bi),mi.subVectors(Oi,zi);let e=[0,-$n.z,$n.y,0,-Kn.z,Kn.y,0,-mi.z,mi.y,$n.z,0,-$n.x,Kn.z,0,-Kn.x,mi.z,0,-mi.x,-$n.y,$n.x,0,-Kn.y,Kn.x,0,-mi.y,mi.x,0];return!Ma(e,Oi,Bi,zi,hr)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,Oi,Bi,zi,hr))?!1:(ur.crossVectors($n,Kn),e=[ur.x,ur.y,ur.z],Ma(e,Oi,Bi,zi,hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ln=[new k,new k,new k,new k,new k,new k,new k,new k],cn=new k,cr=new Tn,Oi=new k,Bi=new k,zi=new k,$n=new k,Kn=new k,mi=new k,xs=new k,hr=new k,ur=new k,gi=new k;function Ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gi.fromArray(i,r);let l=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),a=t.dot(gi),c=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Hu=new Tn,_s=new k,Sa=new k,ri=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);let e=_s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(Sa)),this.expandByPoint(_s.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Un=new k,ba=new k,fr=new k,jn=new k,Ta=new k,dr=new k,wa=new k,Fr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ba.copy(t).add(e).multiplyScalar(.5),fr.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(ba);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fr),l=jn.dot(this.direction),a=-jn.dot(fr),c=jn.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*a-l,f=o*l-a,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f=-r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f<=-g?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-a),r),p=f*(f+2*a)+c):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ba).addScaledVector(fr,f),p}intersectSphere(t,e){Un.subVectors(t.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){Ta.subVectors(e,t),dr.subVectors(n,t),wa.crossVectors(Ta,dr);let o=this.direction.dot(wa),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;jn.subVectors(this.origin,t);let a=l*this.direction.dot(dr.crossVectors(jn,dr));if(a<0)return null;let c=l*this.direction.dot(Ta.cross(jn));if(c<0||a+c>o)return null;let h=-l*jn.dot(wa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class i{constructor(t,e,n,s,r,o,l,a,c,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,u,f,p,g,x,m)}set(t,e,n,s,r,o,l,a,c,h,u,f,p,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=l,d[13]=a,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ki.setFromMatrixColumn(t,0).length(),r=1/ki.setFromMatrixColumn(t,1).length(),o=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=l*h,x=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=p+g*c,e[5]=f-x*c,e[9]=-l*a,e[2]=x-f*c,e[6]=g+p*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,p=a*u,g=c*h,x=c*u;e[0]=f+x*l,e[4]=g*l-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=p*l-g,e[6]=x+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,p=a*u,g=c*h,x=c*u;e[0]=f-x*l,e[4]=-o*u,e[8]=g+p*l,e[1]=p+g*l,e[5]=o*h,e[9]=x-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=l*h,x=l*u;e[0]=a*h,e[4]=g*c-p,e[8]=f*c+x,e[1]=a*u,e[5]=x*c+f,e[9]=p*c-g,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,p=o*c,g=l*a,x=l*c;e[0]=a*h,e[4]=x-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*a,p=o*c,g=l*a,x=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=l*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gu,t,Wu)}lookAt(t,e,n){let s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Qn.crossVectors(n,Ze),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Qn.crossVectors(n,Ze)),Qn.normalize(),pr.crossVectors(Ze,Qn),s[0]=Qn.x,s[4]=pr.x,s[8]=Ze.x,s[1]=Qn.y,s[5]=pr.y,s[9]=Ze.y,s[2]=Qn.z,s[6]=pr.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],_=n[3],y=n[7],v=n[11],w=n[15],T=s[0],A=s[4],R=s[8],S=s[12],M=s[1],D=s[5],F=s[9],P=s[13],N=s[2],B=s[6],L=s[10],O=s[14],U=s[3],W=s[7],K=s[11],q=s[15];return r[0]=o*T+l*M+a*N+c*U,r[4]=o*A+l*D+a*B+c*W,r[8]=o*R+l*F+a*L+c*K,r[12]=o*S+l*P+a*O+c*q,r[1]=h*T+u*M+f*N+p*U,r[5]=h*A+u*D+f*B+p*W,r[9]=h*R+u*F+f*L+p*K,r[13]=h*S+u*P+f*O+p*q,r[2]=g*T+x*M+m*N+d*U,r[6]=g*A+x*D+m*B+d*W,r[10]=g*R+x*F+m*L+d*K,r[14]=g*S+x*P+m*O+d*q,r[3]=_*T+y*M+v*N+w*U,r[7]=_*A+y*D+v*B+w*W,r[11]=_*R+y*F+v*L+w*K,r[15]=_*S+y*P+v*O+w*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*a*u-s*c*u-r*l*f+n*c*f+s*l*p-n*a*p)+x*(+e*a*p-e*c*f+r*o*f-s*o*p+s*c*h-r*a*h)+m*(+e*c*u-e*l*p-r*o*u+n*o*p+r*l*h-n*c*h)+d*(-s*l*h-e*a*u+e*l*f+s*o*u-n*o*f+n*a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],_=u*m*c-x*f*c+x*a*p-l*m*p-u*a*d+l*f*d,y=g*f*c-h*m*c-g*a*p+o*m*p+h*a*d-o*f*d,v=h*x*c-g*u*c+g*l*p-o*x*p-h*l*d+o*u*d,w=g*u*a-h*x*a-g*l*f+o*x*f+h*l*m-o*u*m,T=e*_+n*y+s*v+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=_*A,t[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*A,t[2]=(l*m*r-x*a*r+x*s*c-n*m*c-l*s*d+n*a*d)*A,t[3]=(u*a*r-l*f*r-u*s*c+n*f*c+l*s*p-n*a*p)*A,t[4]=y*A,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*A,t[6]=(g*a*r-o*m*r-g*s*c+e*m*c+o*s*d-e*a*d)*A,t[7]=(o*f*r-h*a*r+h*s*c-e*f*c-o*s*p+e*a*p)*A,t[8]=v*A,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*d-e*u*d)*A,t[10]=(o*x*r-g*l*r+g*n*c-e*x*c-o*n*d+e*l*d)*A,t[11]=(h*l*r-o*u*r-h*n*c+e*u*c+o*n*p-e*l*p)*A,t[12]=w*A,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*A,t[14]=(g*l*s-o*x*s-g*n*a+e*x*a+o*n*m-e*l*m)*A,t[15]=(o*u*s-h*l*s+h*n*a-e*u*a-o*n*f+e*l*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,f=r*c,p=r*h,g=r*u,x=o*h,m=o*u,d=l*u,_=a*c,y=a*h,v=a*u,w=n.x,T=n.y,A=n.z;return s[0]=(1-(x+d))*w,s[1]=(p+v)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(f+d))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+y)*A,s[9]=(m-_)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ki.set(s[0],s[1],s[2]).length(),o=ki.set(s[4],s[5],s[6]).length(),l=ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);let c=1/r,h=1/o,u=1/l;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,o,l=fn,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,x;if(a)g=r/(o-r),x=o*r/(o-r);else if(l===fn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===As)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=fn,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,x;if(a)g=1/(o-r),x=o/(o-r);else if(l===fn)g=-2/(o-r),x=-(o+r)/(o-r);else if(l===As)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ki=new k,hn=new Qt,Gu=new k(0,0,0),Wu=new k(1,1,1),Qn=new k,pr=new k,Ze=new k,tc=new Qt,ec=new kn,rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ec.setFromEuler(this),this.setFromQuaternion(ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xu=0,nc=new k,Vi=new kn,Nn=new Qt,mr=new k,vs=new k,qu=new k,Yu=new kn,ic=new k(1,0,0),sc=new k(0,1,0),rc=new k(0,0,1),oc={type:"added"},Zu={type:"removed"},Hi={type:"childadded",child:null},Ea={type:"childremoved",child:null},on=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new rn,n=new kn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Gt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(ic,t)}rotateY(t){return this.rotateOnAxis(sc,t)}rotateZ(t){return this.rotateOnAxis(rc,t)}translateOnAxis(t,e){return nc.copy(t).applyQuaternion(this.quaternion),this.position.add(nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ic,t)}translateY(t){return this.translateOnAxis(sc,t)}translateZ(t){return this.translateOnAxis(rc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mr.copy(t):mr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(vs,mr,this.up):Nn.lookAt(mr,vs,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oc),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zu),Ea.child=t,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oc),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,qu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};on.DEFAULT_UP=new k(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new k,Fn=new k,Aa=new k,On=new k,Gi=new k,Wi=new k,ac=new k,Ra=new k,Ca=new k,Ia=new k,Pa=new ye,Da=new ye,La=new ye,ni=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Fn.subVectors(n,e),Aa.subVectors(t,e);let o=un.dot(un),l=un.dot(Fn),a=un.dot(Aa),c=Fn.dot(Fn),h=Fn.dot(Aa),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*a-l*h)*f,g=(o*h-l*a)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,On)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,On.x),a.addScaledVector(o,On.y),a.addScaledVector(l,On.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pa.setScalar(0),Da.setScalar(0),La.setScalar(0),Pa.fromBufferAttribute(t,e),Da.fromBufferAttribute(t,n),La.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pa,r.x),o.addScaledVector(Da,r.y),o.addScaledVector(La,r.z),o}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Fn.subVectors(t,e),un.cross(Fn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),un.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Gi.subVectors(s,n),Wi.subVectors(r,n),Ra.subVectors(t,n);let a=Gi.dot(Ra),c=Wi.dot(Ra);if(a<=0&&c<=0)return e.copy(n);Ca.subVectors(t,s);let h=Gi.dot(Ca),u=Wi.dot(Ca);if(h>=0&&u<=h)return e.copy(s);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0)return o=a/(a-h),e.copy(n).addScaledVector(Gi,o);Ia.subVectors(t,r);let p=Gi.dot(Ia),g=Wi.dot(Ia);if(g>=0&&p<=g)return e.copy(r);let x=p*c-a*g;if(x<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(n).addScaledVector(Wi,l);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return ac.subVectors(r,s),l=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(ac,l);let d=1/(m+x+f);return o=x*d,l=f*d,e.copy(n).addScaledVector(Gi,o).addScaledVector(Wi,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=rl(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ua(o,r,t+1/3),this.g=Ua(o,r,t),this.b=Ua(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){let n=rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return Kt.workingToColorSpace(De.copy(this),t),Math.round(Jt(De.r*255,0,255))*65536+Math.round(Jt(De.g*255,0,255))*256+Math.round(Jt(De.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(De.copy(this),e);let n=De.r,s=De.g,r=De.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=fe){Kt.workingToColorSpace(De.copy(this),t);let e=De.r,n=De.g,s=De.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(gr);let n=Ts(ti.h,gr.h,e),s=Ts(ti.s,gr.s,e),r=Ts(ti.l,gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Ot;Ot.NAMES=rh;var Ju=0,bi=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=yi,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cr,this.blendDst=Ir,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Va,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(n.blending=this.blending),this.side!==dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ir&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Va&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ee=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new k,xr=new $t,$u=0,Ue=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$u++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ha,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ji(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ha&&(t.usage=this.usage),t}};var Ps=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ds=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bt=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ku=0,sn=new Qt,Na=new on,Xi=new k,Je=new Tn,ys=new Tn,Ae=new k,le=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ol(t)?Ds:Ps)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return Na.lookAt(t),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];ys.setFromBufferAttribute(l),this.morphTargetsRelative?(Ae.addVectors(Je.min,ys.min),Je.expandByPoint(Ae),Ae.addVectors(Je.max,ys.max),Je.expandByPoint(Ae)):(Je.expandByPoint(ys.min),Je.expandByPoint(ys.max))}Je.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Ae.fromBufferAttribute(l,c),a&&(Xi.fromBufferAttribute(t,c),Ae.add(Xi)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),l=[],a=[];for(let R=0;R<n.count;R++)l[R]=new k,a[R]=new k;let c=new k,h=new k,u=new k,f=new $t,p=new $t,g=new $t,x=new k,m=new k;function d(R,S,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),l[R].add(x),l[S].add(x),l[M].add(x),a[R].add(m),a[S].add(m),a[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,S=_.length;R<S;++R){let M=_[R],D=M.start,F=M.count;for(let P=D,N=D+F;P<N;P+=3)d(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new k,v=new k,w=new k,T=new k;function A(R){w.fromBufferAttribute(s,R),T.copy(w);let S=l[R];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),v.crossVectors(T,S);let D=v.dot(a[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,D)}for(let R=0,S=_.length;R<S;++R){let M=_[R],D=M.start,F=M.count;for(let P=D,N=D+F;P<N;P+=3)A(t.getX(P+0)),A(t.getX(P+1)),A(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,l=new k,a=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,g),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),p=0,g=0;for(let x=0,m=a.length;x<m;x++){l.isInterleavedBufferAttribute?p=a[x]*l.data.stride+l.offset:p=a[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Ue(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);a.push(p)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lc=new Qt,xi=new Fr,_r=new ri,cc=new k,vr=new k,yr=new k,Mr=new k,Fa=new k,Sr=new k,hc=new k,br=new k,ne=class extends on{constructor(t=new le,e=new ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Sr.set(0,0,0);for(let a=0,c=r.length;a<c;a++){let h=l[a],u=r[a];h!==0&&(Fa.fromBufferAttribute(u,t),o?Sr.addScaledVector(Fa,h):Sr.addScaledVector(Fa.sub(e),h))}e.add(Sr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),xi.copy(t.ray).recast(t.near),!(_r.containsPoint(xi.origin)===!1&&(xi.intersectSphere(_r,cc)===null||xi.origin.distanceToSquared(cc)>(t.far-t.near)**2))&&(lc.copy(r).invert(),xi.copy(t.ray).applyMatrix4(lc),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,w=y;v<w;v+=3){let T=l.getX(v),A=l.getX(v+1),R=l.getX(v+2);s=Tr(this,d,t,n,c,h,u,T,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let _=l.getX(m),y=l.getX(m+1),v=l.getX(m+2);s=Tr(this,o,t,n,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,w=y;v<w;v+=3){let T=v,A=v+1,R=v+2;s=Tr(this,d,t,n,c,h,u,T,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let _=m,y=m+1,v=m+2;s=Tr(this,o,t,n,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ju(i,t,e,n,s,r,o,l){let a;if(t.side===Ce?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===dn,l),a===null)return null;br.copy(l),br.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(br);return c<e.near||c>e.far?null:{distance:c,point:br.clone(),object:i}}function Tr(i,t,e,n,s,r,o,l,a,c){i.getVertexPosition(l,vr),i.getVertexPosition(a,yr),i.getVertexPosition(c,Mr);let h=ju(i,t,e,n,vr,yr,Mr,hc);if(h){let u=new k;ni.getBarycoord(hc,vr,yr,Mr,u),s&&(h.uv=ni.getInterpolatedAttribute(s,l,a,c,u,new $t)),r&&(h.uv1=ni.getInterpolatedAttribute(r,l,a,c,u,new $t)),o&&(h.normal=ni.getInterpolatedAttribute(o,l,a,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new k,materialIndex:0};ni.getNormal(vr,yr,Mr,f.normal),h.face=f,h.barycoord=u}return h}var es=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(x,m,d,_,y,v,w,T,A,R,S){let M=v/A,D=w/R,F=v/2,P=w/2,N=T/2,B=A+1,L=R+1,O=0,U=0,W=new k;for(let K=0;K<L;K++){let q=K*D-P;for(let Q=0;Q<B;Q++){let et=Q*M-F;W[x]=et*_,W[m]=q*y,W[d]=N,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[d]=T>0?1:-1,h.push(W.x,W.y,W.z),u.push(Q/A),u.push(1-K/R),O+=1}}for(let K=0;K<R;K++)for(let q=0;q<A;q++){let Q=f+q+B*K,et=f+q+B*(K+1),ht=f+(q+1)+B*(K+1),ft=f+(q+1)+B*K;a.push(Q,et,ft),a.push(et,ht,ft),U+=6}l.addGroup(p,U,S),p+=U,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ri(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=Ri(i[e]);for(let s in n)t[s]=n[s]}return t}function Qu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function al(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var oh={clone:Ri,merge:Ne},tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tf,this.fragmentShader=ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ri(t.uniforms),this.uniformsGroups=Qu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ls=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=new k,uc=new $t,fc=new $t,Le=class extends Ls{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ji*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,uc,fc),e.subVectors(fc,uc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qi=-90,Yi=1,Or=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(qi,Yi,t,e);s.layers=this.layers,this.add(s);let r=new Le(qi,Yi,t,e);r.layers=this.layers,this.add(r);let o=new Le(qi,Yi,t,e);o.layers=this.layers,this.add(o);let l=new Le(qi,Yi,t,e);l.layers=this.layers,this.add(l);let a=new Le(qi,Yi,t,e);a.layers=this.layers,this.add(a);let c=new Le(qi,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,l),t.setRenderTarget(n,3,s),t.render(e,a),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Us=class extends ze{constructor(t=[],e=Ei,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Br=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Us(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new es(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:Ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ce,blending:Hn});r.uniforms.tEquirect.value=e;let o=new ne(s,r),l=e.minFilter;return e.minFilter===li&&(e.minFilter=mn),new Or(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Se=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},nf={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(nf)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ns=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fs=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var zr=class extends ze{constructor(t=null,e=1,n=1,s,r,o,l,a,c=Ge,h=Ge,u,f){super(null,o,l,a,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zi=new Qt,dc=new Qt,wr=[],pc=new Tn,sf=new Qt,Ms=new ne,Ss=new ri,Xe=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $e(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),pc.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(pc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Ss.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),dc.multiplyMatrices(n,Zi),Ms.matrixWorld=dc,Ms.raycast(t,wr);for(let o=0,l=wr.length;o<l;o++){let a=wr[o];a.instanceId=r,a.object=this,e.push(a)}wr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $e(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(s*this.count),s,this.count,po,gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;r[a]=l,r.set(n,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oa=new k,rf=new k,of=new Gt,Sn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oa.subVectors(n,e).cross(rf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Oa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||of.getNormalMatrix(t),s=this.coplanarPoint(Oa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new ri,af=new $t(.5,.5),Er=new k,Os=class{constructor(t=new Sn,e=new Sn,n=new Sn,s=new Sn,r=new Sn,o=new Sn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],x=r[9],m=r[10],d=r[11],_=r[12],y=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,p-h,d-g,w-_).normalize(),s[1].setComponents(c+o,p+h,d+g,w+_).normalize(),s[2].setComponents(c+l,p+u,d+x,w+y).normalize(),s[3].setComponents(c-l,p-u,d-x,w-y).normalize(),n)s[4].setComponents(a,f,m,v).normalize(),s[5].setComponents(c-a,p-f,d-m,w-v).normalize();else if(s[4].setComponents(c-a,p-f,d-m,w-v).normalize(),e===fn)s[5].setComponents(c+a,p+f,d+m,w+v).normalize();else if(e===As)s[5].setComponents(a,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){_i.center.set(0,0,0);let e=af.distanceTo(t.center);return _i.radius=.7071067811865476+e,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Er.x=s.normal.x>0?t.max.x:t.min.x,Er.y=s.normal.y>0?t.max.y:t.min.y,Er.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Er)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Re=class extends ze{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bs=class extends ze{constructor(t,e,n=ci,s,r,o,l=Ge,a=Ge,c,h=Ki,u=1){if(h!==Ki&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},zs=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ks=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(p,2));function _(){let v=new k,w=new k,T=0,A=(e-t)/n;for(let R=0;R<=r;R++){let S=[],M=R/r,D=M*(e-t)+t;for(let F=0;F<=s;F++){let P=F/s,N=P*a+l,B=Math.sin(N),L=Math.cos(N);w.x=D*B,w.y=-M*n+m,w.z=D*L,u.push(w.x,w.y,w.z),v.set(B,A,L).normalize(),f.push(v.x,v.y,v.z),p.push(P,1-M),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let M=x[S][R],D=x[S+1][R],F=x[S+1][R+1],P=x[S][R+1];(t>0||S!==0)&&(h.push(M,D,P),T+=3),(e>0||S!==r-1)&&(h.push(D,F,P),T+=3)}c.addGroup(d,T,0),d+=T}function y(v){let w=g,T=new $t,A=new k,R=0,S=v===!0?t:e,M=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let D=g;for(let F=0;F<=s;F++){let N=F/s*a+l,B=Math.cos(N),L=Math.sin(N);A.x=S*L,A.y=m*M,A.z=S*B,u.push(A.x,A.y,A.z),f.push(0,M,0),T.x=B*.5+.5,T.y=L*.5*M+.5,p.push(T.x,T.y),g++}for(let F=0;F<s;F++){let P=w+F,N=D+F;v===!0?h.push(N,N+1,P):h.push(N+1,N,P),R+=3}c.addGroup(d,R,v===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var kr=class i extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(_){let y=new k,v=new k,w=new k;for(let T=0;T<e.length;T+=3)p(e[T+0],y),p(e[T+1],v),p(e[T+2],w),a(y,v,w,_)}function a(_,y,v,w){let T=w+1,A=[];for(let R=0;R<=T;R++){A[R]=[];let S=_.clone().lerp(v,R/T),M=y.clone().lerp(v,R/T),D=T-R;for(let F=0;F<=D;F++)F===0&&R===T?A[R][F]=S:A[R][F]=S.clone().lerp(M,F/D)}for(let R=0;R<T;R++)for(let S=0;S<2*(T-R)-1;S++){let M=Math.floor(S/2);S%2===0?(f(A[R][M+1]),f(A[R+1][M]),f(A[R][M])):(f(A[R][M+1]),f(A[R+1][M+1]),f(A[R+1][M]))}}function c(_){let y=new k;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new k;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=m(_)/2/Math.PI+.5,w=d(_)/Math.PI+.5;o.push(v,1-w)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],w=o[_+4],T=Math.max(y,v,w),A=Math.min(y,v,w);T>.9&&A<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let _=new k,y=new k,v=new k,w=new k,T=new $t,A=new $t,R=new $t;for(let S=0,M=0;S<r.length;S+=9,M+=6){_.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),T.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),w.copy(_).add(y).add(v).divideScalar(3);let D=m(w);x(T,M+0,_,D),x(A,M+2,y,D),x(R,M+4,v,D)}}function x(_,y,v,w){w<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var is=class i extends kr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Vn=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=t/l,f=e/a,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let _=d*f-o;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-_,0),x.push(0,0,1),m.push(y/l),m.push(1-d/a)}}for(let d=0;d<a;d++)for(let _=0;_<l;_++){let y=_+c*d,v=_+c*(d+1),w=_+1+c*(d+1),T=_+1+c*d;p.push(y,v,T),p.push(v,w,T)}this.setIndex(p),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Vs=class i extends le{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],a=[],c=[],h=[],u=t,f=(e-t)/s,p=new k,g=new $t;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let d=r+m/n*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),a.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let d=0;d<n;d++){let _=d+m,y=_,v=_+n+1,w=_+n+2,T=_+1;l.push(y,v,T),l.push(v,w,T)}}this.setIndex(l),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Hs=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new k,f=new k,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let _=[],y=d/n,v=0;d===0&&o===0?v=.5/e:d===n&&a===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let T=w/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+y*l),u.y=t*Math.cos(o+y*l),u.z=t*Math.sin(s+T*r)*Math.sin(o+y*l),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+v,1-y),_.push(c++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){let y=h[d][_+1],v=h[d][_],w=h[d+1][_],T=h[d+1][_+1];(d!==0||o>0)&&p.push(y,v,T),(d!==n-1||a<Math.PI)&&p.push(v,w,T)}this.setIndex(p),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vr=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hr=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ar(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function lf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gr=class extends Ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ba,endingEnd:Ba}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case za:r=t,l=2*e-n;break;case ka:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case za:o=t,a=2*n-e;break;case ka:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let w=0;w!==l;++w)r[w]=d*o[h+w]+_*o[c+w]+y*o[a+w]+v*o[u+w];return r}},Wr=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*u+o[a+f]*h;return r}},Xr=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ke=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ws:e=this.InterpolantFactoryMethodDiscrete;break;case Dr:e=this.InterpolantFactoryMethodLinear;break;case Rr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return Dr;case this.InterpolantFactoryMethodSmooth:return Rr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&lf(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rr,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let u=l*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[p+g]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ke.prototype.ValueTypeName="";Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=Dr;var oi=class extends Ke{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=ws;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};qr.prototype.ValueTypeName="color";var Yr=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};Yr.prototype.ValueTypeName="number";var Zr=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)kn.slerpFlat(r,0,o,c-l,o,c,a);return r}},Gs=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zr(this.times,this.values,this.getValueSize(),t)}};Gs.prototype.ValueTypeName="quaternion";Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends Ke{constructor(t,e,n){super(t,e,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=ws;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};Jr.prototype.ValueTypeName="vector";var $r=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ah=new $r,Kr=class{constructor(t){this.manager=t!==void 0?t:ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends Ls{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ws=class extends le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Qr=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ll="\\[\\]\\.:\\/",cf=new RegExp("["+ll+"]","g"),cl="[^"+ll+"]",hf="[^"+ll.replace("\\.","")+"]",uf=/((?:WC+[\/:])*)/.source.replace("WC",cl),ff=/(WCOD+)?/.source.replace("WCOD",hf),df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cl),pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cl),mf=new RegExp("^"+uf+ff+df+pf+"$"),gf=["material","materials","bones","map"],Ga=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cf,"")}static parseTrackName(t){let e=mf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Ga;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qg=new Float32Array(1);function hl(i,t,e,n){let s=xf(n);switch(e){case tl:return i*t;case po:return i*t/s.components*s.byteLength;case mo:return i*t/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case go:return i*t*2/s.components*s.byteLength;case el:return i*t*3/s.components*s.byteLength;case an:return i*t*4/s.components*s.byteLength;case xo:return i*t*4/s.components*s.byteLength;case Ys:case Zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Js:case $s:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:case Mo:return Math.max(i,16)*Math.max(t,8)/4;case _o:case yo:return Math.max(i,8)*Math.max(t,8)/2;case So:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zo:case ko:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ho:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xf(i){switch(i){case En:case $a:return{byteLength:1,components:1};case ss:case Ka:case rs:return{byteLength:2,components:1};case uo:case fo:return{byteLength:2,components:4};case ci:case ho:case gn:return{byteLength:4,components:1};case ja:case Qa:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ph(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vf(i){let t=new WeakMap;function e(l,a){let c=l.array,h=l.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(a,f),i.bufferData(a,c,h),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,a,c){let h=a.array,u=a.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(i.deleteBuffer(a.buffer),t.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,a),c.version=l.version}}return{get:s,remove:r,update:o}}var yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ef=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,If=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Lf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Uf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Gf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Wf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Xf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$f="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,td=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ad=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ud=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,fd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_d=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ad=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Cd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Id=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ld=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ud=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$d=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,op=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,pp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ep=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ap=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Rp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Up=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Np=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Op=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Bp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,kp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Wp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$p=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xt={alphahash_fragment:yf,alphahash_pars_fragment:Mf,alphamap_fragment:Sf,alphamap_pars_fragment:bf,alphatest_fragment:Tf,alphatest_pars_fragment:wf,aomap_fragment:Ef,aomap_pars_fragment:Af,batching_pars_vertex:Rf,batching_vertex:Cf,begin_vertex:If,beginnormal_vertex:Pf,bsdfs:Df,iridescence_fragment:Lf,bumpmap_pars_fragment:Uf,clipping_planes_fragment:Nf,clipping_planes_pars_fragment:Ff,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Bf,color_fragment:zf,color_pars_fragment:kf,color_pars_vertex:Vf,color_vertex:Hf,common:Gf,cube_uv_reflection_fragment:Wf,defaultnormal_vertex:Xf,displacementmap_pars_vertex:qf,displacementmap_vertex:Yf,emissivemap_fragment:Zf,emissivemap_pars_fragment:Jf,colorspace_fragment:$f,colorspace_pars_fragment:Kf,envmap_fragment:jf,envmap_common_pars_fragment:Qf,envmap_pars_fragment:td,envmap_pars_vertex:ed,envmap_physical_pars_fragment:fd,envmap_vertex:nd,fog_vertex:id,fog_pars_vertex:sd,fog_fragment:rd,fog_pars_fragment:od,gradientmap_pars_fragment:ad,lightmap_pars_fragment:ld,lights_lambert_fragment:cd,lights_lambert_pars_fragment:hd,lights_pars_begin:ud,lights_toon_fragment:dd,lights_toon_pars_fragment:pd,lights_phong_fragment:md,lights_phong_pars_fragment:gd,lights_physical_fragment:xd,lights_physical_pars_fragment:_d,lights_fragment_begin:vd,lights_fragment_maps:yd,lights_fragment_end:Md,logdepthbuf_fragment:Sd,logdepthbuf_pars_fragment:bd,logdepthbuf_pars_vertex:Td,logdepthbuf_vertex:wd,map_fragment:Ed,map_pars_fragment:Ad,map_particle_fragment:Rd,map_particle_pars_fragment:Cd,metalnessmap_fragment:Id,metalnessmap_pars_fragment:Pd,morphinstance_vertex:Dd,morphcolor_vertex:Ld,morphnormal_vertex:Ud,morphtarget_pars_vertex:Nd,morphtarget_vertex:Fd,normal_fragment_begin:Od,normal_fragment_maps:Bd,normal_pars_fragment:zd,normal_pars_vertex:kd,normal_vertex:Vd,normalmap_pars_fragment:Hd,clearcoat_normal_fragment_begin:Gd,clearcoat_normal_fragment_maps:Wd,clearcoat_pars_fragment:Xd,iridescence_pars_fragment:qd,opaque_fragment:Yd,packing:Zd,premultiplied_alpha_fragment:Jd,project_vertex:$d,dithering_fragment:Kd,dithering_pars_fragment:jd,roughnessmap_fragment:Qd,roughnessmap_pars_fragment:tp,shadowmap_pars_fragment:ep,shadowmap_pars_vertex:np,shadowmap_vertex:ip,shadowmask_pars_fragment:sp,skinbase_vertex:rp,skinning_pars_vertex:op,skinning_vertex:ap,skinnormal_vertex:lp,specularmap_fragment:cp,specularmap_pars_fragment:hp,tonemapping_fragment:up,tonemapping_pars_fragment:fp,transmission_fragment:dp,transmission_pars_fragment:pp,uv_pars_fragment:mp,uv_pars_vertex:gp,uv_vertex:xp,worldpos_vertex:_p,background_vert:vp,background_frag:yp,backgroundCube_vert:Mp,backgroundCube_frag:Sp,cube_vert:bp,cube_frag:Tp,depth_vert:wp,depth_frag:Ep,distanceRGBA_vert:Ap,distanceRGBA_frag:Rp,equirect_vert:Cp,equirect_frag:Ip,linedashed_vert:Pp,linedashed_frag:Dp,meshbasic_vert:Lp,meshbasic_frag:Up,meshlambert_vert:Np,meshlambert_frag:Fp,meshmatcap_vert:Op,meshmatcap_frag:Bp,meshnormal_vert:zp,meshnormal_frag:kp,meshphong_vert:Vp,meshphong_frag:Hp,meshphysical_vert:Gp,meshphysical_frag:Wp,meshtoon_vert:Xp,meshtoon_frag:qp,points_vert:Yp,points_frag:Zp,shadow_vert:Jp,shadow_frag:$p,sprite_vert:Kp,sprite_frag:jp},xt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},An={basic:{uniforms:Ne([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ne([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ne([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ne([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ne([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ne([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ne([xt.points,xt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ne([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ne([xt.common,xt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ne([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ne([xt.sprite,xt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ne([xt.common,xt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ne([xt.lights,xt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};An.physical={uniforms:Ne([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Yo={r:0,b:0,g:0},Ci=new rn,Qp=new Qt;function tm(i,t,e,n,s,r,o){let l=new Ot(0),a=r===!0?0:1,c,h,u=null,f=0,p=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,w=g(y);w===null?d(l,a):w&&w.isColor&&(d(w,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let w=g(v);w&&(w.isCubeTexture||w.mapping===Xs)?(h===void 0&&(h=new ne(new es(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Ri(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ci.copy(v.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qp.makeRotationFromEuler(Ci)),h.material.toneMapped=Kt.getTransfer(w.colorSpace)!==re,(u!==w||f!==w.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ne(new Vn(2,2),new We({name:"BackgroundMaterial",uniforms:Ri(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(w.colorSpace)!==re,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,v){y.getRGB(Yo,al(i)),n.buffers.color.setClear(Yo.r,Yo.g,Yo.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return l},setClearColor:function(y,v=1){l.set(y),a=v,d(l,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,d(l,a)},render:x,addToRenderList:m,dispose:_}}function em(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(M,D,F,P,N){let B=!1,L=u(P,F,D);r!==L&&(r=L,c(r.object)),B=p(M,P,F,N),B&&g(M,P,F,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(M,D,F,P),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function a(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,D,F){let P=F.wireframe===!0,N=n[M.id];N===void 0&&(N={},n[M.id]=N);let B=N[D.id];B===void 0&&(B={},N[D.id]=B);let L=B[P];return L===void 0&&(L=f(a()),B[P]=L),L}function f(M){let D=[],F=[],P=[];for(let N=0;N<e;N++)D[N]=0,F[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:P,object:M,attributes:{},index:null}}function p(M,D,F,P){let N=r.attributes,B=D.attributes,L=0,O=F.getAttributes();for(let U in O)if(O[U].location>=0){let K=N[U],q=B[U];if(q===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),K===void 0||K.attribute!==q||q&&K.data!==q.data)return!0;L++}return r.attributesNum!==L||r.index!==P}function g(M,D,F,P){let N={},B=D.attributes,L=0,O=F.getAttributes();for(let U in O)if(O[U].location>=0){let K=B[U];K===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(K=M.instanceColor));let q={};q.attribute=K,K&&K.data&&(q.data=K.data),N[U]=q,L++}r.attributes=N,r.attributesNum=L,r.index=P}function x(){let M=r.newAttributes;for(let D=0,F=M.length;D<F;D++)M[D]=0}function m(M){d(M,0)}function d(M,D){let F=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;F[M]=1,P[M]===0&&(i.enableVertexAttribArray(M),P[M]=1),N[M]!==D&&(i.vertexAttribDivisor(M,D),N[M]=D)}function _(){let M=r.newAttributes,D=r.enabledAttributes;for(let F=0,P=D.length;F<P;F++)D[F]!==M[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function y(M,D,F,P,N,B,L){L===!0?i.vertexAttribIPointer(M,D,F,N,B):i.vertexAttribPointer(M,D,F,P,N,B)}function v(M,D,F,P){x();let N=P.attributes,B=F.getAttributes(),L=D.defaultAttributeValues;for(let O in B){let U=B[O];if(U.location>=0){let W=N[O];if(W===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){let K=W.normalized,q=W.itemSize,Q=t.get(W);if(Q===void 0)continue;let et=Q.buffer,ht=Q.type,ft=Q.bytesPerElement,X=ht===i.INT||ht===i.UNSIGNED_INT||W.gpuType===ho;if(W.isInterleavedBufferAttribute){let Y=W.data,st=Y.stride,mt=W.offset;if(Y.isInstancedInterleavedBuffer){for(let at=0;at<U.locationSize;at++)d(U.location+at,Y.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let at=0;at<U.locationSize;at++)m(U.location+at);i.bindBuffer(i.ARRAY_BUFFER,et);for(let at=0;at<U.locationSize;at++)y(U.location+at,q/U.locationSize,ht,K,st*ft,(mt+q/U.locationSize*at)*ft,X)}else{if(W.isInstancedBufferAttribute){for(let Y=0;Y<U.locationSize;Y++)d(U.location+Y,W.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Y=0;Y<U.locationSize;Y++)m(U.location+Y);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Y=0;Y<U.locationSize;Y++)y(U.location+Y,q/U.locationSize,ht,K,q*ft,q/U.locationSize*Y*ft,X)}}else if(L!==void 0){let K=L[O];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(U.location,K);break;case 3:i.vertexAttrib3fv(U.location,K);break;case 4:i.vertexAttrib4fv(U.location,K);break;default:i.vertexAttrib1fv(U.location,K)}}}}_()}function w(){R();for(let M in n){let D=n[M];for(let F in D){let P=D[F];for(let N in P)h(P[N].object),delete P[N];delete D[F]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let F in D){let P=D[F];for(let N in P)h(P[N].object),delete P[N];delete D[F]}delete n[M.id]}function A(M){for(let D in n){let F=n[D];if(F[M.id]===void 0)continue;let P=F[M.id];for(let N in P)h(P[N].object),delete P[N];delete F[M.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function nm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function l(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function a(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=a}function im(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==an&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){let R=A===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==En&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==gn&&!R)}function a(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:w,maxSamples:T}}function sm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Sn,l=new Gt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,y=_*4,v=d.clippingState||null;a.value=v,v=h(g,f,y,p);for(let w=0;w!==y;++w)v[w]=e[w];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=a.value,g!==!0||m===null){let d=p+x*4,_=f.matrixWorldInverse;l.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,v=p;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,l),o.normal.toArray(m,v),m[v+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function rm(i){let t=new WeakMap;function e(o,l){return l===ao?o.mapping=Ei:l===lo&&(o.mapping=Ai),o}function n(o){if(o&&o.isTexture){let l=o.mapping;if(l===ao||l===lo)if(t.has(o)){let a=t.get(o).texture;return e(a,o.mapping)}else{let a=o.image;if(a&&a.height>0){let c=new Br(a.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let a=t.get(l);a!==void 0&&(t.delete(l),a.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var hs=4,lh=[.125,.215,.35,.446,.526,.582],Di=20,ul=new jr,ch=new Ot,fl=null,dl=0,pl=0,ml=!1,Pi=(1+Math.sqrt(5))/2,cs=1/Pi,hh=[new k(-Pi,cs,0),new k(Pi,cs,0),new k(-cs,0,Pi),new k(cs,0,Pi),new k(0,Pi,-cs),new k(0,Pi,cs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],om=new k,$o=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=om}=r;fl=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a,l),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fl,dl,pl),this._renderer.xr.enabled=ml,t.scissorTest=!1,Zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ei||t.mapping===Ai?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fl=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:rs,format:an,colorSpace:Si,depthBuffer:!1},s=uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=am(r)),this._blurMaterial=lm(r,t,e)}return s}_compileMaterial(t){let e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,ul)}_sceneToCubeUV(t,e,n,s,r){let a=new Le(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(ch),u.toneMapping=Gn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new ee({name:"PMREM.Background",side:Ce,depthWrite:!1,depthTest:!1}),m=new ne(new es,x),d=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,d=!0):(x.color.copy(ch),d=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(a.up.set(0,c[y],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+h[y],r.y,r.z)):v===1?(a.up.set(0,0,c[y]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+h[y],r.z)):(a.up.set(0,c[y],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+h[y]));let w=this._cubeSize;Zo(s,v*w,y>2?w:0,w,w),u.setRenderTarget(s),d&&u.render(m,a),u.render(t,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ei||t.mapping===Ai;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=t;let a=this._cubeSize;Zo(e,0,0,3*a,2*a),n.setRenderTarget(e),n.render(o,ul)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=hh[(s-r-1)%hh.length];this._blur(t,r-1,r,o,l)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,l){let a=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ne(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Di-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Di;m>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Di}`);let d=[],_=0;for(let A=0;A<Di;++A){let R=A/x,S=Math.exp(-R*R/2);d.push(S),A===0?_+=S:A<m&&(_+=2*S)}for(let A=0;A<d.length;A++)d[A]=d[A]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",l&&(f.poleAxis.value=l);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let v=this._sizeLods[s],w=3*v*(s>y-hs?s-y+hs:0),T=4*(this._cubeSize-v);Zo(e,w,T,3*v,2*v),a.setRenderTarget(e),a.render(u,ul)}};function am(i){let t=[],e=[],n=[],s=i,r=i-hs+1+lh.length;for(let o=0;o<r;o++){let l=Math.pow(2,s);e.push(l);let a=1/l;o>i-hs?a=lh[o-i+hs-1]:o===0&&(a=0),n.push(a);let c=1/(l-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*p),y=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let T=0;T<p;T++){let A=T%3*2/3-1,R=T>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];_.set(S,x*g*T),y.set(f,m*g*T);let M=[T,T,T,T,T,T];v.set(M,d*g*T)}let w=new le;w.setAttribute("position",new Ue(_,x)),w.setAttribute("uv",new Ue(y,m)),w.setAttribute("faceIndex",new Ue(v,d)),t.push(w),s>hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function uh(i,t,e){let n=new bn(i,t,e);return n.texture.mapping=Xs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lm(i,t,e){let n=new Float32Array(Di),s=new k(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function fh(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function dh(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function wl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function cm(i){let t=new WeakMap,e=null;function n(l){if(l&&l.isTexture){let a=l.mapping,c=a===ao||a===lo,h=a===Ei||a===Ai;if(c||h){let u=t.get(l),f=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return e===null&&(e=new $o(i)),u=c?e.fromEquirectangular(l,u):e.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),u.texture;if(u!==void 0)return u.texture;{let p=l.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new $o(i)),u=c?e.fromEquirectangular(l):e.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function s(l){let a=0,c=6;for(let h=0;h<c;h++)l[h]!==void 0&&a++;return a===c}function r(l){let a=l.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function hm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function um(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function a(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let y=0,v=_.length;y<v;y+=3){let w=_[y+0],T=_[y+1],A=_[y+2];f.push(w,T,T,A,A,w)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let w=y+0,T=y+1,A=y+2;f.push(w,T,T,A,A,w)}}else return;let m=new(ol(f)?Ds:Ps)(f,1);m.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:l,update:a,getWireframeAttribute:h}}function fm(i,t,e){let n;function s(f){n=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function a(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*x[_];e.update(d,n,1)}}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pm(i,t,e){let n=new WeakMap,s=new ye;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let S=function(){A.dispose(),n.delete(l),l.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=l.attributes.position.count*y,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*w*4*u),A=new Cs(T,v,w,u);A.type=gn,A.needsUpdate=!0;let R=y*4;for(let M=0;M<u;M++){let D=m[M],F=d[M],P=_[M],N=v*w*4*M;for(let B=0;B<D.count;B++){let L=B*R;p===!0&&(s.fromBufferAttribute(D,B),T[N+L+0]=s.x,T[N+L+1]=s.y,T[N+L+2]=s.z,T[N+L+3]=0),g===!0&&(s.fromBufferAttribute(F,B),T[N+L+4]=s.x,T[N+L+5]=s.y,T[N+L+6]=s.z,T[N+L+7]=0),x===!0&&(s.fromBufferAttribute(P,B),T[N+L+8]=s.x,T[N+L+9]=s.y,T[N+L+10]=s.z,T[N+L+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new $t(v,w)},n.set(l,f),l.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",g),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function mm(i,t,e,n){let s=new WeakMap;function r(a){let c=n.render.frame,h=a.geometry,u=t.get(a,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",l)===!1&&a.addEventListener("dispose",l),s.get(a)!==c&&(e.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,i.ARRAY_BUFFER),s.set(a,c))),a.isSkinnedMesh){let f=a.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function l(a){let c=a.target;c.removeEventListener("dispose",l),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Dh=new ze,ph=new Bs(1,1),Lh=new Cs,Uh=new Nr,Nh=new Us,mh=[],gh=[],xh=new Float32Array(16),_h=new Float32Array(9),vh=new Float32Array(4);function fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mh[s];if(r===void 0&&(r=new Float32Array(s),mh[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jo(i,t){let e=gh[t];e===void 0&&(e=new Int32Array(t),gh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;vh.set(n),i.uniformMatrix2fv(this.addr,!1,vh),Ee(e,n)}}function Mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;_h.set(n),i.uniformMatrix3fv(this.addr,!1,_h),Ee(e,n)}}function Sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;xh.set(n),i.uniformMatrix4fv(this.addr,!1,xh),Ee(e,n)}}function bm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function Am(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function Pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ph.compareFunction=il,r=ph):r=Dh,e.setTexture2D(t||r,s)}function Dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uh,s)}function Lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nh,s)}function Um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lh,s)}function Nm(i){switch(i){case 5126:return gm;case 35664:return xm;case 35665:return _m;case 35666:return vm;case 35674:return ym;case 35675:return Mm;case 35676:return Sm;case 5124:case 35670:return bm;case 35667:case 35671:return Tm;case 35668:case 35672:return wm;case 35669:case 35673:return Em;case 5125:return Am;case 36294:return Rm;case 36295:return Cm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Um}}function Fm(i,t){i.uniform1fv(this.addr,t)}function Om(i,t){let e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function Bm(i,t){let e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function zm(i,t){let e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function km(i,t){let e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vm(i,t){let e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hm(i,t){let e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gm(i,t){i.uniform1iv(this.addr,t)}function Wm(i,t){i.uniform2iv(this.addr,t)}function Xm(i,t){i.uniform3iv(this.addr,t)}function qm(i,t){i.uniform4iv(this.addr,t)}function Ym(i,t){i.uniform1uiv(this.addr,t)}function Zm(i,t){i.uniform2uiv(this.addr,t)}function Jm(i,t){i.uniform3uiv(this.addr,t)}function $m(i,t){i.uniform4uiv(this.addr,t)}function Km(i,t,e){let n=this.cache,s=t.length,r=jo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Dh,r[o])}function jm(i,t,e){let n=this.cache,s=t.length,r=jo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Uh,r[o])}function Qm(i,t,e){let n=this.cache,s=t.length,r=jo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Nh,r[o])}function t0(i,t,e){let n=this.cache,s=t.length,r=jo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lh,r[o])}function e0(i){switch(i){case 5126:return Fm;case 35664:return Om;case 35665:return Bm;case 35666:return zm;case 35674:return km;case 35675:return Vm;case 35676:return Hm;case 5124:case 35670:return Gm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return Zm;case 36295:return Jm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return t0}}var xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nm(e.type)}},_l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e0(e.type)}},vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},gl=/(\w+)(\])?(\[|\.)?/g;function yh(i,t){i.seq.push(t),i.map[t.id]=t}function n0(i,t,e){let n=i.name,s=n.length;for(gl.lastIndex=0;;){let r=gl.exec(n),o=gl.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){yh(e,c===void 0?new xl(l,i,t):new _l(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new vl(l),yh(e,u)),e=u}}}var us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);n0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Mh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var i0=37297,s0=0;function r0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Sh=new Gt;function o0(i){Kt._getMatrix(Sh,Kt.workingColorSpace,i);let t=`mat3( ${Sh.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Es:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+r0(i.getShaderSource(t),l)}else return r}function a0(i,t){let e=o0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function l0(i,t){let e;switch(t){case Bc:e="Linear";break;case zc:e="Reinhard";break;case kc:e="Cineon";break;case Vc:e="ACESFilmic";break;case Gc:e="AgX";break;case Wc:e="Neutral";break;case Hc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jo=new k;function c0(){Kt.getLuminanceCoefficients(Jo);let i=Jo.x.toFixed(4),t=Jo.y.toFixed(4),e=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function u0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function js(i){return i!==""}function Th(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d0=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(i){return i.replace(d0,m0)}var p0=new Map;function m0(i,t){let e=Xt[t];if(e===void 0){let n=p0.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yl(e)}var g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(i){return i.replace(g0,x0)}function x0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ah(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xa?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function v0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ei:case Ai:t="ENVMAP_TYPE_CUBE";break;case Xs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ai&&(t="ENVMAP_MODE_REFRACTION"),t}function M0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Za:t="ENVMAP_BLENDING_MULTIPLY";break;case Fc:t="ENVMAP_BLENDING_MIX";break;case Oc:t="ENVMAP_BLENDING_ADD";break}return t}function S0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function b0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=_0(e),c=v0(e),h=y0(e),u=M0(e),f=S0(e),p=h0(e),g=u0(r),x=s.createProgram(),m,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),d.length>0&&(d+=`
`)):(m=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),d=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Gn?l0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,a0("linearToOutputTexel",e.outputColorSpace),c0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),o=yl(o),o=Th(o,e),o=wh(o,e),l=yl(l),l=Th(l,e),l=wh(l,e),o=Eh(o),l=Eh(l),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=_+m+o,v=_+d+l,w=Mh(s,s.VERTEX_SHADER,y),T=Mh(s,s.FRAGMENT_SHADER,v);s.attachShader(x,w),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(D){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(T)||"",B=F.trim(),L=P.trim(),O=N.trim(),U=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,T);else{let K=bh(s,w,"vertex"),q=bh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+K+`
`+q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(L===""||O==="")&&(W=!1);W&&(D.diagnostics={runnable:U,programLog:B,vertexShader:{log:L,prefix:m},fragmentShader:{log:O,prefix:d}})}s.deleteShader(w),s.deleteShader(T),R=new us(s,x),S=f0(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,i0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var T0=0,Ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sl(t),e.set(t,n)),n}},Sl=class{constructor(t){this.id=T0++,this.code=t,this.usedTimes=0}};function w0(i,t,e,n,s,r,o){let l=new Is,a=new Ml,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,D,F,P){let N=F.fog,B=P.geometry,L=S.isMeshStandardMaterial?F.environment:null,O=(S.isMeshStandardMaterial?e:t).get(S.envMap||L),U=O&&O.mapping===Xs?O.image.height:null,W=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let K=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,q=K!==void 0?K.length:0,Q=0;B.morphAttributes.position!==void 0&&(Q=1),B.morphAttributes.normal!==void 0&&(Q=2),B.morphAttributes.color!==void 0&&(Q=3);let et,ht,ft,X;if(W){let ie=An[W];et=ie.vertexShader,ht=ie.fragmentShader}else et=S.vertexShader,ht=S.fragmentShader,a.update(S),ft=a.getVertexShaderID(S),X=a.getFragmentShaderID(S);let Y=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),mt=P.isInstancedMesh===!0,at=P.isBatchedMesh===!0,Tt=!!S.map,se=!!S.matcap,I=!!O,qt=!!S.aoMap,Pt=!!S.lightMap,Ut=!!S.bumpMap,St=!!S.normalMap,vt=!!S.displacementMap,tt=!!S.emissiveMap,Mt=!!S.metalnessMap,Yt=!!S.roughnessMap,Wt=S.anisotropy>0,C=S.clearcoat>0,b=S.dispersion>0,G=S.iridescence>0,j=S.sheen>0,nt=S.transmission>0,J=Wt&&!!S.anisotropyMap,At=C&&!!S.clearcoatMap,ut=C&&!!S.clearcoatNormalMap,Rt=C&&!!S.clearcoatRoughnessMap,wt=G&&!!S.iridescenceMap,ot=G&&!!S.iridescenceThicknessMap,gt=j&&!!S.sheenColorMap,Nt=j&&!!S.sheenRoughnessMap,Et=!!S.specularMap,pt=!!S.specularColorMap,kt=!!S.specularIntensityMap,z=nt&&!!S.transmissionMap,lt=nt&&!!S.thicknessMap,dt=!!S.gradientMap,yt=!!S.alphaMap,rt=S.alphaTest>0,it=!!S.alphaHash,It=!!S.extensions,Ht=Gn;S.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let ue={shaderID:W,shaderType:S.type,shaderName:S.name,vertexShader:et,fragmentShader:ht,defines:S.defines,customVertexShaderID:ft,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:at,batchingColor:at&&P._colorsTexture!==null,instancing:mt,instancingColor:mt&&P.instanceColor!==null,instancingMorph:mt&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Si,alphaToCoverage:!!S.alphaToCoverage,map:Tt,matcap:se,envMap:I,envMapMode:I&&O.mapping,envMapCubeUVHeight:U,aoMap:qt,lightMap:Pt,bumpMap:Ut,normalMap:St,displacementMap:f&&vt,emissiveMap:tt,normalMapObjectSpace:St&&S.normalMapType===Jc,normalMapTangentSpace:St&&S.normalMapType===Zc,metalnessMap:Mt,roughnessMap:Yt,anisotropy:Wt,anisotropyMap:J,clearcoat:C,clearcoatMap:At,clearcoatNormalMap:ut,clearcoatRoughnessMap:Rt,dispersion:b,iridescence:G,iridescenceMap:wt,iridescenceThicknessMap:ot,sheen:j,sheenColorMap:gt,sheenRoughnessMap:Nt,specularMap:Et,specularColorMap:pt,specularIntensityMap:kt,transmission:nt,transmissionMap:z,thicknessMap:lt,gradientMap:dt,opaque:S.transparent===!1&&S.blending===yi&&S.alphaToCoverage===!1,alphaMap:yt,alphaTest:rt,alphaHash:it,combine:S.combine,mapUv:Tt&&x(S.map.channel),aoMapUv:qt&&x(S.aoMap.channel),lightMapUv:Pt&&x(S.lightMap.channel),bumpMapUv:Ut&&x(S.bumpMap.channel),normalMapUv:St&&x(S.normalMap.channel),displacementMapUv:vt&&x(S.displacementMap.channel),emissiveMapUv:tt&&x(S.emissiveMap.channel),metalnessMapUv:Mt&&x(S.metalnessMap.channel),roughnessMapUv:Yt&&x(S.roughnessMap.channel),anisotropyMapUv:J&&x(S.anisotropyMap.channel),clearcoatMapUv:At&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&x(S.sheenRoughnessMap.channel),specularMapUv:Et&&x(S.specularMap.channel),specularColorMapUv:pt&&x(S.specularColorMap.channel),specularIntensityMapUv:kt&&x(S.specularIntensityMap.channel),transmissionMapUv:z&&x(S.transmissionMap.channel),thicknessMapUv:lt&&x(S.thicknessMap.channel),alphaMapUv:yt&&x(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(St||Wt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(Tt||yt),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:P.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Q,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Tt&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===re,decodeVideoTextureEmissive:tt&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===he,flipSided:S.side===Ce,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:It&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&S.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ue.vertexUv1s=c.has(1),ue.vertexUv2s=c.has(2),ue.vertexUv3s=c.has(3),c.clear(),ue}function d(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)M.push(D),M.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(_(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){l.disableAll(),M.supportsVertexTextures&&l.enable(0),M.instancing&&l.enable(1),M.instancingColor&&l.enable(2),M.instancingMorph&&l.enable(3),M.matcap&&l.enable(4),M.envMap&&l.enable(5),M.normalMapObjectSpace&&l.enable(6),M.normalMapTangentSpace&&l.enable(7),M.clearcoat&&l.enable(8),M.iridescence&&l.enable(9),M.alphaTest&&l.enable(10),M.vertexColors&&l.enable(11),M.vertexAlphas&&l.enable(12),M.vertexUv1s&&l.enable(13),M.vertexUv2s&&l.enable(14),M.vertexUv3s&&l.enable(15),M.vertexTangents&&l.enable(16),M.anisotropy&&l.enable(17),M.alphaHash&&l.enable(18),M.batching&&l.enable(19),M.dispersion&&l.enable(20),M.batchingColor&&l.enable(21),M.gradientMap&&l.enable(22),S.push(l.mask),l.disableAll(),M.fog&&l.enable(0),M.useFog&&l.enable(1),M.flatShading&&l.enable(2),M.logarithmicDepthBuffer&&l.enable(3),M.reversedDepthBuffer&&l.enable(4),M.skinning&&l.enable(5),M.morphTargets&&l.enable(6),M.morphNormals&&l.enable(7),M.morphColors&&l.enable(8),M.premultipliedAlpha&&l.enable(9),M.shadowMapEnabled&&l.enable(10),M.doubleSided&&l.enable(11),M.flipSided&&l.enable(12),M.useDepthPacking&&l.enable(13),M.dithering&&l.enable(14),M.transmission&&l.enable(15),M.sheen&&l.enable(16),M.opaque&&l.enable(17),M.pointsUvs&&l.enable(18),M.decodeVideoTexture&&l.enable(19),M.decodeVideoTextureEmissive&&l.enable(20),M.alphaToCoverage&&l.enable(21),S.push(l.mask)}function v(S){let M=g[S.type],D;if(M){let F=An[M];D=oh.clone(F.uniforms)}else D=S.uniforms;return D}function w(S,M){let D;for(let F=0,P=h.length;F<P;F++){let N=h[F];if(N.cacheKey===M){D=N,++D.usedTimes;break}}return D===void 0&&(D=new b0(i,M,S,r),h.push(D)),D}function T(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){a.remove(S)}function R(){a.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:R}}function E0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function A0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Rh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ch(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,g,x,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function l(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function a(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||A0),n.length>1&&n.sort(f||Rh),s.length>1&&s.sort(f||Rh)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:a,finish:h,sort:c}}function R0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ch,i.set(n,[o])):s>=r.length?(o=new Ch,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function C0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Ot};break;case"SpotLight":e={position:new k,direction:new k,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function I0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var P0=0;function D0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L0(i){let t=new C0,e=I0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new Qt,o=new Qt;function l(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,_=0,y=0,v=0,w=0,T=0,A=0;c.sort(D0);for(let S=0,M=c.length;S<M;S++){let D=c[S],F=D.color,P=D.intensity,N=D.distance,B=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*P,u+=F.g*P,f+=F.b*P;else if(D.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(D.sh.coefficients[L],P);A++}else if(D.isDirectionalLight){let L=t.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,U=e.get(D);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=D.shadow.matrix,_++}n.directional[p]=L,p++}else if(D.isSpotLight){let L=t.get(D);L.position.setFromMatrixPosition(D.matrixWorld),L.color.copy(F).multiplyScalar(P),L.distance=N,L.coneCos=Math.cos(D.angle),L.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),L.decay=D.decay,n.spot[x]=L;let O=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,O.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[x]=O.matrix,D.castShadow){let U=e.get(D);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=B,v++}x++}else if(D.isRectAreaLight){let L=t.get(D);L.color.copy(F).multiplyScalar(P),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=L,m++}else if(D.isPointLight){let L=t.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),L.distance=D.distance,L.decay=D.decay,D.castShadow){let O=D.shadow,U=e.get(D);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,U.shadowCameraNear=O.camera.near,U.shadowCameraFar=O.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=D.shadow.matrix,y++}n.point[g]=L,g++}else if(D.isHemisphereLight){let L=t.get(D);L.skyColor.copy(D.color).multiplyScalar(P),L.groundColor.copy(D.groundColor).multiplyScalar(P),n.hemi[d]=L,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==v||R.numSpotMaps!==w||R.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,R.directionalLength=p,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=v,R.numSpotMaps=w,R.numLightProbes=A,n.version=P0++)}function a(c,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let y=c[d];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:l,setupView:a,state:n}}function Ih(i){let t=new L0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function l(){t.setup(e)}function a(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:a,pushLight:r,pushShadow:o}}function U0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Ih(i),t.set(s,[l])):r>=o.length?(l=new Ih(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var N0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function O0(i,t,e){let n=new Os,s=new $t,r=new $t,o=new ye,l=new Vr({depthPacking:Yc}),a=new Hr,c={},h=e.maxTextureSize,u={[dn]:Ce,[Ce]:dn,[he]:he},f=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:N0,fragmentShader:F0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ne(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xa;let d=this.type;this.render=function(T,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Hn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=d!==wn&&this.type===wn,N=d===wn&&this.type!==wn;for(let B=0,L=T.length;B<L;B++){let O=T[B],U=O.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let W=U.getFrameExtents();if(s.multiply(W),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,U.mapSize.y=r.y)),U.map===null||P===!0||N===!0){let q=this.type!==wn?{minFilter:Ge,magFilter:Ge}:{};U.map!==null&&U.map.dispose(),U.map=new bn(s.x,s.y,q),U.map.texture.name=O.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let K=U.getViewportCount();for(let q=0;q<K;q++){let Q=U.getViewport(q);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),F.viewport(o),U.updateMatrices(O,q),n=U.getFrustum(),v(A,R,U.camera,O,this.type)}U.isPointLightShadow!==!0&&this.type===wn&&_(U,R),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,D)};function _(T,A){let R=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new bn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,R,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,R,p,x,null)}function y(T,A,R,S){let M=null,D=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)M=D;else if(M=R.isPointLight===!0?a:l,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let F=M.uuid,P=A.uuid,N=c[F];N===void 0&&(N={},c[F]=N);let B=N[P];B===void 0&&(B=M.clone(),N[P]=B,A.addEventListener("dispose",w)),M=B}if(M.visible=A.visible,M.wireframe=A.wireframe,S===wn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=R}return M}function v(T,A,R,S,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===wn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let P=t.update(T),N=T.material;if(Array.isArray(N)){let B=P.groups;for(let L=0,O=B.length;L<O;L++){let U=B[L],W=N[U.materialIndex];if(W&&W.visible){let K=y(T,W,S,M);T.onBeforeShadow(i,T,A,R,P,K,U),i.renderBufferDirect(R,null,P,K,T,U),T.onAfterShadow(i,T,A,R,P,K,U)}}}else if(N.visible){let B=y(T,N,S,M);T.onBeforeShadow(i,T,A,R,P,B,null),i.renderBufferDirect(R,null,P,B,T,null),T.onAfterShadow(i,T,A,R,P,B,null)}}let F=T.children;for(let P=0,N=F.length;P<N;P++)v(F[P],A,R,S,M)}function w(T){T.target.removeEventListener("dispose",w);for(let R in c){let S=c[R],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var B0={[to]:eo,[no]:ro,[io]:oo,[Mi]:so,[eo]:to,[ro]:no,[oo]:io,[so]:Mi};function z0(i,t){function e(){let z=!1,lt=new ye,dt=null,yt=new ye(0,0,0,0);return{setMask:function(rt){dt!==rt&&!z&&(i.colorMask(rt,rt,rt,rt),dt=rt)},setLocked:function(rt){z=rt},setClear:function(rt,it,It,Ht,ue){ue===!0&&(rt*=Ht,it*=Ht,It*=Ht),lt.set(rt,it,It,Ht),yt.equals(lt)===!1&&(i.clearColor(rt,it,It,Ht),yt.copy(lt))},reset:function(){z=!1,dt=null,yt.set(-1,0,0,0)}}}function n(){let z=!1,lt=!1,dt=null,yt=null,rt=null;return{setReversed:function(it){if(lt!==it){let It=t.get("EXT_clip_control");it?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),lt=it;let Ht=rt;rt=null,this.setClear(Ht)}},getReversed:function(){return lt},setTest:function(it){it?Y(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(it){dt!==it&&!z&&(i.depthMask(it),dt=it)},setFunc:function(it){if(lt&&(it=B0[it]),yt!==it){switch(it){case to:i.depthFunc(i.NEVER);break;case eo:i.depthFunc(i.ALWAYS);break;case no:i.depthFunc(i.LESS);break;case Mi:i.depthFunc(i.LEQUAL);break;case io:i.depthFunc(i.EQUAL);break;case so:i.depthFunc(i.GEQUAL);break;case ro:i.depthFunc(i.GREATER);break;case oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=it}},setLocked:function(it){z=it},setClear:function(it){rt!==it&&(lt&&(it=1-it),i.clearDepth(it),rt=it)},reset:function(){z=!1,dt=null,yt=null,rt=null,lt=!1}}}function s(){let z=!1,lt=null,dt=null,yt=null,rt=null,it=null,It=null,Ht=null,ue=null;return{setTest:function(ie){z||(ie?Y(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(ie){lt!==ie&&!z&&(i.stencilMask(ie),lt=ie)},setFunc:function(ie,Pn,Mn){(dt!==ie||yt!==Pn||rt!==Mn)&&(i.stencilFunc(ie,Pn,Mn),dt=ie,yt=Pn,rt=Mn)},setOp:function(ie,Pn,Mn){(it!==ie||It!==Pn||Ht!==Mn)&&(i.stencilOp(ie,Pn,Mn),it=ie,It=Pn,Ht=Mn)},setLocked:function(ie){z=ie},setClear:function(ie){ue!==ie&&(i.clearStencil(ie),ue=ie)},reset:function(){z=!1,lt=null,dt=null,yt=null,rt=null,it=null,It=null,Ht=null,ue=null}}}let r=new e,o=new n,l=new s,a=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,_=null,y=null,v=null,w=null,T=null,A=new Ot(0,0,0),R=0,S=!1,M=null,D=null,F=null,P=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,O=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=O>=1):U.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=O>=2);let W=null,K={},q=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),et=new ye().fromArray(q),ht=new ye().fromArray(Q);function ft(z,lt,dt,yt){let rt=new Uint8Array(4),it=i.createTexture();i.bindTexture(z,it),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<dt;It++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(lt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return it}let X={};X[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Mi),Ut(!1),St(Wa),Y(i.CULL_FACE),qt(Hn);function Y(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function st(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function mt(z,lt){return u[z]!==lt?(i.bindFramebuffer(z,lt),u[z]=lt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function at(z,lt){let dt=p,yt=!1;if(z){dt=f.get(lt),dt===void 0&&(dt=[],f.set(lt,dt));let rt=z.textures;if(dt.length!==rt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let it=0,It=rt.length;it<It;it++)dt[it]=i.COLOR_ATTACHMENT0+it;dt.length=rt.length,yt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(dt)}function Tt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let se={[si]:i.FUNC_ADD,[vc]:i.FUNC_SUBTRACT,[yc]:i.FUNC_REVERSE_SUBTRACT};se[Mc]=i.MIN,se[Sc]=i.MAX;let I={[bc]:i.ZERO,[Tc]:i.ONE,[wc]:i.SRC_COLOR,[Cr]:i.SRC_ALPHA,[Pc]:i.SRC_ALPHA_SATURATE,[Cc]:i.DST_COLOR,[Ac]:i.DST_ALPHA,[Ec]:i.ONE_MINUS_SRC_COLOR,[Ir]:i.ONE_MINUS_SRC_ALPHA,[Ic]:i.ONE_MINUS_DST_COLOR,[Rc]:i.ONE_MINUS_DST_ALPHA,[Dc]:i.CONSTANT_COLOR,[Lc]:i.ONE_MINUS_CONSTANT_COLOR,[Uc]:i.CONSTANT_ALPHA,[Nc]:i.ONE_MINUS_CONSTANT_ALPHA};function qt(z,lt,dt,yt,rt,it,It,Ht,ue,ie){if(z===Hn){x===!0&&(st(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),z!==_c){if(z!==m||ie!==S){if((d!==si||v!==si)&&(i.blendEquation(i.FUNC_ADD),d=si,v=si),ie)switch(z){case yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFunc(i.ONE,i.ONE);break;case qa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ya:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ya:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,y=null,w=null,T=null,A.set(0,0,0),R=0,m=z,S=ie}return}rt=rt||lt,it=it||dt,It=It||yt,(lt!==d||rt!==v)&&(i.blendEquationSeparate(se[lt],se[rt]),d=lt,v=rt),(dt!==_||yt!==y||it!==w||It!==T)&&(i.blendFuncSeparate(I[dt],I[yt],I[it],I[It]),_=dt,y=yt,w=it,T=It),(Ht.equals(A)===!1||ue!==R)&&(i.blendColor(Ht.r,Ht.g,Ht.b,ue),A.copy(Ht),R=ue),m=z,S=!1}function Pt(z,lt){z.side===he?st(i.CULL_FACE):Y(i.CULL_FACE);let dt=z.side===Ce;lt&&(dt=!dt),Ut(dt),z.blending===yi&&z.transparent===!1?qt(Hn):qt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let yt=z.stencilWrite;l.setTest(yt),yt&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),tt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function St(z){z!==mc?(Y(i.CULL_FACE),z!==D&&(z===Wa?i.cullFace(i.BACK):z===gc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),D=z}function vt(z){z!==F&&(L&&i.lineWidth(z),F=z)}function tt(z,lt,dt){z?(Y(i.POLYGON_OFFSET_FILL),(P!==lt||N!==dt)&&(i.polygonOffset(lt,dt),P=lt,N=dt)):st(i.POLYGON_OFFSET_FILL)}function Mt(z){z?Y(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function Yt(z){z===void 0&&(z=i.TEXTURE0+B-1),W!==z&&(i.activeTexture(z),W=z)}function Wt(z,lt,dt){dt===void 0&&(W===null?dt=i.TEXTURE0+B-1:dt=W);let yt=K[dt];yt===void 0&&(yt={type:void 0,texture:void 0},K[dt]=yt),(yt.type!==z||yt.texture!==lt)&&(W!==dt&&(i.activeTexture(dt),W=dt),i.bindTexture(z,lt||X[z]),yt.type=z,yt.texture=lt)}function C(){let z=K[W];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function wt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(z){et.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),et.copy(z))}function Nt(z){ht.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ht.copy(z))}function Et(z,lt){let dt=c.get(lt);dt===void 0&&(dt=new WeakMap,c.set(lt,dt));let yt=dt.get(z);yt===void 0&&(yt=i.getUniformBlockIndex(lt,z.name),dt.set(z,yt))}function pt(z,lt){let yt=c.get(lt).get(z);a.get(lt)!==yt&&(i.uniformBlockBinding(lt,yt,z.__bindingPointIndex),a.set(lt,yt))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,K={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,_=null,y=null,v=null,w=null,T=null,A=new Ot(0,0,0),R=0,S=!1,M=null,D=null,F=null,P=null,N=null,et.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Y,disable:st,bindFramebuffer:mt,drawBuffers:at,useProgram:Tt,setBlending:qt,setMaterial:Pt,setFlipSided:Ut,setCullFace:St,setLineWidth:vt,setPolygonOffset:tt,setScissorTest:Mt,activeTexture:Yt,bindTexture:Wt,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:G,texImage2D:wt,texImage3D:ot,updateUBOMapping:Et,uniformBlockBinding:pt,texStorage2D:ut,texStorage3D:Rt,texSubImage2D:j,texSubImage3D:nt,compressedTexSubImage2D:J,compressedTexSubImage3D:At,scissor:gt,viewport:Nt,reset:kt}}function k0(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return p?new OffscreenCanvas(C,b):Rs("canvas")}function x(C,b,G){let j=1,nt=Wt(C);if((nt.width>G||nt.height>G)&&(j=G/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor(j*nt.width),At=Math.floor(j*nt.height);u===void 0&&(u=g(J,At));let ut=b?g(J,At):u;return ut.width=J,ut.height=At,ut.getContext("2d").drawImage(C,0,0,J,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+At+")."),ut}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function m(C){return C.generateMipmaps}function d(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,b,G,j,nt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=b;if(b===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),b===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),b===i.RGBA){let At=nt?Es:Kt.getTransfer(j);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=At===re?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(C,b){let G;return C?b===null||b===ci||b===os?G=i.DEPTH24_STENCIL8:b===gn?G=i.DEPTH32F_STENCIL8:b===ss&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ci||b===os?G=i.DEPTH_COMPONENT24:b===gn?G=i.DEPTH_COMPONENT32F:b===ss&&(G=i.DEPTH_COMPONENT16),G}function w(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ge&&C.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){let b=C.target;b.removeEventListener("dispose",T),R(b),b.isVideoTexture&&h.delete(b)}function A(C){let b=C.target;b.removeEventListener("dispose",A),M(b)}function R(C){let b=n.get(C);if(b.__webglInit===void 0)return;let G=C.source,j=f.get(G);if(j){let nt=j[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(C),Object.keys(j).length===0&&f.delete(G)}n.remove(C)}function S(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let G=C.source,j=f.get(G);delete j[b.__cacheKey],o.memory.textures--}function M(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let nt=0;nt<b.__webglFramebuffer[j].length;nt++)i.deleteFramebuffer(b.__webglFramebuffer[j][nt]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=C.textures;for(let j=0,nt=G.length;j<nt;j++){let J=n.get(G[j]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(G[j])}n.remove(C)}let D=0;function F(){D=0}function P(){let C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function N(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function B(C,b){let G=n.get(C);if(C.isVideoTexture&&Mt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,C,b);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function L(C,b){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){X(G,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function O(C,b){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){X(G,C,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function U(C,b){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Y(G,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let W={[pn]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Pr]:i.MIRRORED_REPEAT},K={[Ge]:i.NEAREST,[Xc]:i.NEAREST_MIPMAP_NEAREST,[qs]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},q={[$c]:i.NEVER,[nh]:i.ALWAYS,[Kc]:i.LESS,[il]:i.LEQUAL,[jc]:i.EQUAL,[eh]:i.GEQUAL,[Qc]:i.GREATER,[th]:i.NOTEQUAL};function Q(C,b){if(b.type===gn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===co||b.magFilter===qs||b.magFilter===li||b.minFilter===mn||b.minFilter===co||b.minFilter===qs||b.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,W[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,W[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,W[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,K[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,K[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,q[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ge||b.minFilter!==qs&&b.minFilter!==li||b.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function et(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));let j=b.source,nt=f.get(j);nt===void 0&&(nt={},f.set(j,nt));let J=N(b);if(J!==C.__cacheKey){nt[J]===void 0&&(nt[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[J].usedTimes++;let At=nt[C.__cacheKey];At!==void 0&&(nt[C.__cacheKey].usedTimes--,At.usedTimes===0&&S(b)),C.__cacheKey=J,C.__webglTexture=nt[J].texture}return G}function ht(C,b,G){return Math.floor(Math.floor(C/G)/b)}function ft(C,b,G,j){let J=C.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,j,b.data);else{J.sort((ot,gt)=>ot.start-gt.start);let At=0;for(let ot=1;ot<J.length;ot++){let gt=J[At],Nt=J[ot],Et=gt.start+gt.count,pt=ht(Nt.start,b.width,4),kt=ht(gt.start,b.width,4);Nt.start<=Et+1&&pt===kt&&ht(Nt.start+Nt.count-1,b.width,4)===pt?gt.count=Math.max(gt.count,Nt.start+Nt.count-gt.start):(++At,J[At]=Nt)}J.length=At+1;let ut=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ot=0,gt=J.length;ot<gt;ot++){let Nt=J[ot],Et=Math.floor(Nt.start/4),pt=Math.ceil(Nt.count/4),kt=Et%b.width,z=Math.floor(Et/b.width),lt=pt,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,kt,z,lt,dt,G,j,b.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function X(C,b,G){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);let nt=et(C,b),J=b.source;e.bindTexture(j,C.__webglTexture,i.TEXTURE0+G);let At=n.get(J);if(J.version!==At.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);let ut=Kt.getPrimaries(Kt.workingColorSpace),Rt=b.colorSpace===Wn?null:Kt.getPrimaries(b.colorSpace),wt=b.colorSpace===Wn||ut===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let ot=x(b.image,!1,s.maxTextureSize);ot=Yt(b,ot);let gt=r.convert(b.format,b.colorSpace),Nt=r.convert(b.type),Et=y(b.internalFormat,gt,Nt,b.colorSpace,b.isVideoTexture);Q(j,b);let pt,kt=b.mipmaps,z=b.isVideoTexture!==!0,lt=At.__version===void 0||nt===!0,dt=J.dataReady,yt=w(b,ot);if(b.isDepthTexture)Et=v(b.format===as,b.type),lt&&(z?e.texStorage2D(i.TEXTURE_2D,1,Et,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Et,ot.width,ot.height,0,gt,Nt,null));else if(b.isDataTexture)if(kt.length>0){z&&lt&&e.texStorage2D(i.TEXTURE_2D,yt,Et,kt[0].width,kt[0].height);for(let rt=0,it=kt.length;rt<it;rt++)pt=kt[rt],z?dt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt.width,pt.height,gt,Nt,pt.data):e.texImage2D(i.TEXTURE_2D,rt,Et,pt.width,pt.height,0,gt,Nt,pt.data);b.generateMipmaps=!1}else z?(lt&&e.texStorage2D(i.TEXTURE_2D,yt,Et,ot.width,ot.height),dt&&ft(b,ot,gt,Nt)):e.texImage2D(i.TEXTURE_2D,0,Et,ot.width,ot.height,0,gt,Nt,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){z&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Et,kt[0].width,kt[0].height,ot.depth);for(let rt=0,it=kt.length;rt<it;rt++)if(pt=kt[rt],b.format!==an)if(gt!==null)if(z){if(dt)if(b.layerUpdates.size>0){let It=hl(pt.width,pt.height,b.format,b.type);for(let Ht of b.layerUpdates){let ue=pt.data.subarray(Ht*It/pt.data.BYTES_PER_ELEMENT,(Ht+1)*It/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Ht,pt.width,pt.height,1,gt,ue)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,pt.width,pt.height,ot.depth,gt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Et,pt.width,pt.height,ot.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,pt.width,pt.height,ot.depth,gt,Nt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Et,pt.width,pt.height,ot.depth,0,gt,Nt,pt.data)}else{z&&lt&&e.texStorage2D(i.TEXTURE_2D,yt,Et,kt[0].width,kt[0].height);for(let rt=0,it=kt.length;rt<it;rt++)pt=kt[rt],b.format!==an?gt!==null?z?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,pt.width,pt.height,gt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Et,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?dt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt.width,pt.height,gt,Nt,pt.data):e.texImage2D(i.TEXTURE_2D,rt,Et,pt.width,pt.height,0,gt,Nt,pt.data)}else if(b.isDataArrayTexture)if(z){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Et,ot.width,ot.height,ot.depth),dt)if(b.layerUpdates.size>0){let rt=hl(ot.width,ot.height,b.format,b.type);for(let it of b.layerUpdates){let It=ot.data.subarray(it*rt/ot.data.BYTES_PER_ELEMENT,(it+1)*rt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ot.width,ot.height,1,gt,Nt,It)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,gt,Nt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,ot.width,ot.height,ot.depth,0,gt,Nt,ot.data);else if(b.isData3DTexture)z?(lt&&e.texStorage3D(i.TEXTURE_3D,yt,Et,ot.width,ot.height,ot.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,gt,Nt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Et,ot.width,ot.height,ot.depth,0,gt,Nt,ot.data);else if(b.isFramebufferTexture){if(lt)if(z)e.texStorage2D(i.TEXTURE_2D,yt,Et,ot.width,ot.height);else{let rt=ot.width,it=ot.height;for(let It=0;It<yt;It++)e.texImage2D(i.TEXTURE_2D,It,Et,rt,it,0,gt,Nt,null),rt>>=1,it>>=1}}else if(kt.length>0){if(z&&lt){let rt=Wt(kt[0]);e.texStorage2D(i.TEXTURE_2D,yt,Et,rt.width,rt.height)}for(let rt=0,it=kt.length;rt<it;rt++)pt=kt[rt],z?dt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,gt,Nt,pt):e.texImage2D(i.TEXTURE_2D,rt,Et,gt,Nt,pt);b.generateMipmaps=!1}else if(z){if(lt){let rt=Wt(ot);e.texStorage2D(i.TEXTURE_2D,yt,Et,rt.width,rt.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Nt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Et,gt,Nt,ot);m(b)&&d(j),At.__version=J.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Y(C,b,G){if(b.image.length!==6)return;let j=et(C,b),nt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let J=n.get(nt);if(nt.version!==J.__version||j===!0){e.activeTexture(i.TEXTURE0+G);let At=Kt.getPrimaries(Kt.workingColorSpace),ut=b.colorSpace===Wn?null:Kt.getPrimaries(b.colorSpace),Rt=b.colorSpace===Wn||At===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let wt=b.isCompressedTexture||b.image[0].isCompressedTexture,ot=b.image[0]&&b.image[0].isDataTexture,gt=[];for(let it=0;it<6;it++)!wt&&!ot?gt[it]=x(b.image[it],!0,s.maxCubemapSize):gt[it]=ot?b.image[it].image:b.image[it],gt[it]=Yt(b,gt[it]);let Nt=gt[0],Et=r.convert(b.format,b.colorSpace),pt=r.convert(b.type),kt=y(b.internalFormat,Et,pt,b.colorSpace),z=b.isVideoTexture!==!0,lt=J.__version===void 0||j===!0,dt=nt.dataReady,yt=w(b,Nt);Q(i.TEXTURE_CUBE_MAP,b);let rt;if(wt){z&&lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,kt,Nt.width,Nt.height);for(let it=0;it<6;it++){rt=gt[it].mipmaps;for(let It=0;It<rt.length;It++){let Ht=rt[It];b.format!==an?Et!==null?z?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,0,0,Ht.width,Ht.height,Et,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,kt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,0,0,Ht.width,Ht.height,Et,pt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It,kt,Ht.width,Ht.height,0,Et,pt,Ht.data)}}}else{if(rt=b.mipmaps,z&&lt){rt.length>0&&yt++;let it=Wt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,kt,it.width,it.height)}for(let it=0;it<6;it++)if(ot){z?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,gt[it].width,gt[it].height,Et,pt,gt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,kt,gt[it].width,gt[it].height,0,Et,pt,gt[it].data);for(let It=0;It<rt.length;It++){let ue=rt[It].image[it].image;z?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,0,0,ue.width,ue.height,Et,pt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,kt,ue.width,ue.height,0,Et,pt,ue.data)}}else{z?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Et,pt,gt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,kt,Et,pt,gt[it]);for(let It=0;It<rt.length;It++){let Ht=rt[It];z?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,0,0,Et,pt,Ht.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,It+1,kt,Et,pt,Ht.image[it])}}}m(b)&&d(i.TEXTURE_CUBE_MAP),J.__version=nt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function st(C,b,G,j,nt,J){let At=r.convert(G.format,G.colorSpace),ut=r.convert(G.type),Rt=y(G.internalFormat,At,ut,G.colorSpace),wt=n.get(b),ot=n.get(G);if(ot.__renderTarget=b,!wt.__hasExternalTextures){let gt=Math.max(1,b.width>>J),Nt=Math.max(1,b.height>>J);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,Rt,gt,Nt,b.depth,0,At,ut,null):e.texImage2D(nt,J,Rt,gt,Nt,0,At,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),tt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,nt,ot.__webglTexture,0,vt(b)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,nt,ot.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(C,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let j=b.depthTexture,nt=j&&j.isDepthTexture?j.type:null,J=v(b.stencilBuffer,nt),At=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=vt(b);tt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,J,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,C)}else{let j=b.textures;for(let nt=0;nt<j.length;nt++){let J=j[nt],At=r.convert(J.format,J.colorSpace),ut=r.convert(J.type),Rt=y(J.internalFormat,At,ut,J.colorSpace),wt=vt(b);G&&tt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,Rt,b.width,b.height):tt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,Rt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);let nt=j.__webglTexture,J=vt(b);if(b.depthTexture.format===Ki)tt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(b.depthTexture.format===as)tt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Tt(C){let b=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=j}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let j=C.texture.mipmaps;j&&j.length>0?at(b.__webglFramebuffer[0],C):at(b.__webglFramebuffer,C)}else if(G){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),mt(b.__webglDepthbuffer[j],C,!1);else{let nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,J)}}else{let j=C.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),mt(b.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(C,b,G){let j=n.get(C);b!==void 0&&st(j.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Tt(C)}function I(C){let b=C.texture,G=n.get(C),j=n.get(b);C.addEventListener("dispose",A);let nt=C.textures,J=C.isWebGLCubeRenderTarget===!0,At=nt.length>1;if(At||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[ut]=[];for(let Rt=0;Rt<b.mipmaps.length;Rt++)G.__webglFramebuffer[ut][Rt]=i.createFramebuffer()}else G.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)G.__webglFramebuffer[ut]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(At)for(let ut=0,Rt=nt.length;ut<Rt;ut++){let wt=n.get(nt[ut]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&tt(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ut=0;ut<nt.length;ut++){let Rt=nt[ut];G.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ut]);let wt=r.convert(Rt.format,Rt.colorSpace),ot=r.convert(Rt.type),gt=y(Rt.internalFormat,wt,ot,Rt.colorSpace,C.isXRRenderTarget===!0),Nt=vt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,gt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,G.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Q(i.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let Rt=0;Rt<b.mipmaps.length;Rt++)st(G.__webglFramebuffer[ut][Rt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Rt);else st(G.__webglFramebuffer[ut],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(b)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ut=0,Rt=nt.length;ut<Rt;ut++){let wt=nt[ut],ot=n.get(wt),gt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,ot.__webglTexture),Q(gt,wt),st(G.__webglFramebuffer,C,wt,i.COLOR_ATTACHMENT0+ut,gt,0),m(wt)&&d(gt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,j.__webglTexture),Q(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let Rt=0;Rt<b.mipmaps.length;Rt++)st(G.__webglFramebuffer[Rt],C,b,i.COLOR_ATTACHMENT0,ut,Rt);else st(G.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,ut,0);m(b)&&d(ut),e.unbindTexture()}C.depthBuffer&&Tt(C)}function qt(C){let b=C.textures;for(let G=0,j=b.length;G<j;G++){let nt=b[G];if(m(nt)){let J=_(C),At=n.get(nt).__webglTexture;e.bindTexture(J,At),d(J),e.unbindTexture()}}}let Pt=[],Ut=[];function St(C){if(C.samples>0){if(tt(C)===!1){let b=C.textures,G=C.width,j=C.height,nt=i.COLOR_BUFFER_BIT,J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(C),ut=b.length>1;if(ut)for(let wt=0;wt<b.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let Rt=C.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let wt=0;wt<b.length;wt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let ot=n.get(b[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,G,j,0,0,G,j,nt,i.NEAREST),a===!0&&(Pt.length=0,Ut.length=0,Pt.push(i.COLOR_ATTACHMENT0+wt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Pt.push(J),Ut.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let wt=0;wt<b.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,At.__webglColorRenderbuffer[wt]);let ot=n.get(b[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&a){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function vt(C){return Math.min(s.maxSamples,C.samples)}function tt(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Mt(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Yt(C,b){let G=C.colorSpace,j=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Si&&G!==Wn&&(Kt.getTransfer(G)===re?(j!==an||nt!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Wt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=F,this.setTexture2D=B,this.setTexture2DArray=L,this.setTexture3D=O,this.setTextureCube=U,this.rebindTextures=se,this.setupRenderTarget=I,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=tt}function V0(i,t){function e(n,s=Wn){let r,o=Kt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ja)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$a)return i.BYTE;if(n===Ka)return i.SHORT;if(n===ss)return i.UNSIGNED_SHORT;if(n===ho)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===rs)return i.HALF_FLOAT;if(n===tl)return i.ALPHA;if(n===el)return i.RGB;if(n===an)return i.RGBA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===po)return i.RED;if(n===mo)return i.RED_INTEGER;if(n===nl)return i.RG;if(n===go)return i.RG_INTEGER;if(n===xo)return i.RGBA_INTEGER;if(n===Ys||n===Zs||n===Js||n===$s)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ys)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ys)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===vo||n===yo||n===Mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===bo||n===To)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===bo)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wo||n===Eo||n===Ao||n===Ro||n===Co||n===Io||n===Po||n===Do||n===Lo||n===Uo||n===No||n===Fo||n===Oo||n===Bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Do)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===ko||n===Vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ho||n===Go||n===Wo||n===Xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var H0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new zs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:H0,fragmentShader:G0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tl=class extends zn{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new bl,d={},_=e.getContextAttributes(),y=null,v=null,w=[],T=[],A=new $t,R=null,S=new Le;S.viewport=new ye;let M=new Le;M.viewport=new ye;let D=[S,M],F=new Qr,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Y=w[X];return Y===void 0&&(Y=new ns,w[X]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(X){let Y=w[X];return Y===void 0&&(Y=new ns,w[X]=Y),Y.getGripSpace()},this.getHand=function(X){let Y=w[X];return Y===void 0&&(Y=new ns,w[X]=Y),Y.getHandSpace()};function B(X){let Y=T.indexOf(X.inputSource);if(Y===-1)return;let st=w[Y];st!==void 0&&(st.update(X.inputSource,X.frame,c||o),st.dispatchEvent({type:X.type,data:X.inputSource}))}function L(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",O);for(let X=0;X<w.length;X++){let Y=T[X];Y!==null&&(T[X]=null,w[X].disconnect(Y))}P=null,N=null,m.reset();for(let X in d)delete d[X];t.setRenderTarget(y),p=null,f=null,u=null,s=null,v=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",L),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,mt=null,at=null;_.depth&&(at=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=_.stencil?as:Ki,mt=_.stencil?os:ci);let Tt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new bn(f.textureWidth,f.textureHeight,{format:an,type:En,depthTexture:new Bs(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let st={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new bn(p.framebufferWidth,p.framebufferHeight,{format:an,type:En,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(X){for(let Y=0;Y<X.removed.length;Y++){let st=X.removed[Y],mt=T.indexOf(st);mt>=0&&(T[mt]=null,w[mt].disconnect(st))}for(let Y=0;Y<X.added.length;Y++){let st=X.added[Y],mt=T.indexOf(st);if(mt===-1){for(let Tt=0;Tt<w.length;Tt++)if(Tt>=T.length){T.push(st),mt=Tt;break}else if(T[Tt]===null){T[Tt]=st,mt=Tt;break}if(mt===-1)break}let at=w[mt];at&&at.connect(st)}}let U=new k,W=new k;function K(X,Y,st){U.setFromMatrixPosition(Y.matrixWorld),W.setFromMatrixPosition(st.matrixWorld);let mt=U.distanceTo(W),at=Y.projectionMatrix.elements,Tt=st.projectionMatrix.elements,se=at[14]/(at[10]-1),I=at[14]/(at[10]+1),qt=(at[9]+1)/at[5],Pt=(at[9]-1)/at[5],Ut=(at[8]-1)/at[0],St=(Tt[8]+1)/Tt[0],vt=se*Ut,tt=se*St,Mt=mt/(-Ut+St),Yt=Mt*-Ut;if(Y.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Yt),X.translateZ(Mt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),at[10]===-1)X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Wt=se+Mt,C=I+Mt,b=vt-Yt,G=tt+(mt-Yt),j=qt*I/C*Wt,nt=Pt*I/C*Wt;X.projectionMatrix.makePerspective(b,G,j,nt,Wt,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function q(X,Y){Y===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Y.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Y=X.near,st=X.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(st=m.depthFar)),F.near=M.near=S.near=Y,F.far=M.far=S.far=st,(P!==F.near||N!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,N=F.far),F.layers.mask=X.layers.mask|6,S.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let mt=X.parent,at=F.cameras;q(F,mt);for(let Tt=0;Tt<at.length;Tt++)q(at[Tt],mt);at.length===2?K(F,S,M):F.projectionMatrix.copy(S.projectionMatrix),Q(X,F,mt)};function Q(X,Y,st){st===null?X.matrix.copy(Y.matrixWorld):(X.matrix.copy(st.matrixWorld),X.matrix.invert(),X.matrix.multiply(Y.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ji*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return a},this.setFoveation=function(X){a=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(X){return d[X]};let et=null;function ht(X,Y){if(h=Y.getViewerPose(c||o),g=Y,h!==null){let st=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let mt=!1;st.length!==F.cameras.length&&(F.cameras.length=0,mt=!0);for(let I=0;I<st.length;I++){let qt=st[I],Pt=null;if(p!==null)Pt=p.getViewport(qt);else{let St=u.getViewSubImage(f,qt);Pt=St.viewport,I===0&&(t.setRenderTargetTextures(v,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(v))}let Ut=D[I];Ut===void 0&&(Ut=new Le,Ut.layers.enable(I),Ut.viewport=new ye,D[I]=Ut),Ut.matrix.fromArray(qt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(qt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),I===0&&(F.matrix.copy(Ut.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),mt===!0&&F.cameras.push(Ut)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let I=u.getDepthInformation(st[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(at&&at.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<st.length;I++){let qt=st[I].camera;if(qt){let Pt=d[qt];Pt||(Pt=new zs,d[qt]=Pt);let Ut=u.getCameraImage(qt);Pt.sourceTexture=Ut}}}}for(let st=0;st<w.length;st++){let mt=T[st],at=w[st];mt!==null&&at!==void 0&&at.update(mt,Y,c||o)}et&&et(X,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let ft=new Ph;ft.setAnimationLoop(ht),this.setAnimationLoop=function(X){et=X},this.dispose=function(){}}},Ii=new rn,W0=new Qt;function X0(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,al(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&l(m,d)):d.isPointsMaterial?a(m,d,_,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ce&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ce&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=t.get(d),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,Ii.copy(v),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(Ii)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function l(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function a(m,d,_,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ce&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q0(i,t,e,n){let s={},r={},o=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function a(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(_,w);let T=t.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function h(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),w=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<l;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=s[_.id],v=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,A=v.length;T<A;T++){let R=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,M=R.length;S<M;S++){let D=R[S];if(p(D,T,S,w)===!0){let F=D.__offset,P=Array.isArray(D.value)?D.value:[D.value],N=0;for(let B=0;B<P.length;B++){let L=P[B],O=x(L);typeof L=="number"||typeof L=="boolean"?(D.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,F+N,D.__data)):L.isMatrix3?(D.__data[0]=L.elements[0],D.__data[1]=L.elements[1],D.__data[2]=L.elements[2],D.__data[3]=0,D.__data[4]=L.elements[3],D.__data[5]=L.elements[4],D.__data[6]=L.elements[5],D.__data[7]=0,D.__data[8]=L.elements[6],D.__data[9]=L.elements[7],D.__data[10]=L.elements[8],D.__data[11]=0):(L.toArray(D.__data,N),N+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,y,v,w){let T=_.value,A=y+"_"+v;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{let R=w[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return w[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(_){let y=_.uniforms,v=0,w=16;for(let A=0,R=y.length;A<R;A++){let S=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,D=S.length;M<D;M++){let F=S[M],P=Array.isArray(F.value)?F.value:[F.value];for(let N=0,B=P.length;N<B;N++){let L=P[N],O=x(L),U=v%w,W=U%O.boundary,K=U+W;v+=W,K!==0&&w-K<O.storage&&(v+=w-K),F.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=O.storage}}}let T=v%w;return T>0&&(v+=w-T),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:a,update:c,dispose:d}}var Ko=class{constructor(t={}){let{canvas:e=ih(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1;this._outputColorSpace=fe;let T=0,A=0,R=null,S=-1,M=null,D=new ye,F=new ye,P=null,N=new Ot(0),B=0,L=e.width,O=e.height,U=1,W=null,K=null,q=new ye(0,0,L,O),Q=new ye(0,0,L,O),et=!1,ht=new Os,ft=!1,X=!1,Y=new Qt,st=new k,mt=new ye,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function se(){return R===null?U:1}let I=n;function qt(E,V){return e.getContext(E,V)}try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),I===null){let V="webgl2";if(I=qt(V,E),I===null)throw qt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Pt,Ut,St,vt,tt,Mt,Yt,Wt,C,b,G,j,nt,J,At,ut,Rt,wt,ot,gt,Nt,Et,pt,kt;function z(){Pt=new hm(I),Pt.init(),Et=new V0(I,Pt),Ut=new im(I,Pt,t,Et),St=new z0(I,Pt),Ut.reversedDepthBuffer&&f&&St.buffers.depth.setReversed(!0),vt=new dm(I),tt=new E0,Mt=new k0(I,Pt,St,tt,Ut,Et,vt),Yt=new rm(v),Wt=new cm(v),C=new vf(I),pt=new em(I,C),b=new um(I,C,vt,pt),G=new mm(I,b,C,vt),ot=new pm(I,Ut,Mt),ut=new sm(tt),j=new w0(v,Yt,Wt,Pt,Ut,pt,ut),nt=new X0(v,tt),J=new R0,At=new U0(Pt),wt=new tm(v,Yt,Wt,St,G,p,a),Rt=new O0(v,G,Ut),kt=new q0(I,vt,Ut,St),gt=new nm(I,Pt,vt),Nt=new fm(I,Pt,vt),vt.programs=j.programs,v.capabilities=Ut,v.extensions=Pt,v.properties=tt,v.renderLists=J,v.shadowMap=Rt,v.state=St,v.info=vt}z();let lt=new Tl(v,I);this.xr=lt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=Pt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Pt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(L,O,!1))},this.getSize=function(E){return E.set(L,O)},this.setSize=function(E,V,Z=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=E,O=V,e.width=Math.floor(E*U),e.height=Math.floor(V*U),Z===!0&&(e.style.width=E+"px",e.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(L*U,O*U).floor()},this.setDrawingBufferSize=function(E,V,Z){L=E,O=V,U=Z,e.width=Math.floor(E*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(q)},this.setViewport=function(E,V,Z,$){E.isVector4?q.set(E.x,E.y,E.z,E.w):q.set(E,V,Z,$),St.viewport(D.copy(q).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(Q)},this.setScissor=function(E,V,Z,$){E.isVector4?Q.set(E.x,E.y,E.z,E.w):Q.set(E,V,Z,$),St.scissor(F.copy(Q).multiplyScalar(U).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(E){St.setScissorTest(et=E)},this.setOpaqueSort=function(E){W=E},this.setTransparentSort=function(E){K=E},this.getClearColor=function(E){return E.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,Z=!0){let $=0;if(E){let H=!1;if(R!==null){let ct=R.texture.format;H=ct===xo||ct===go||ct===mo}if(H){let ct=R.texture.type,_t=ct===En||ct===ci||ct===ss||ct===os||ct===uo||ct===fo,Ct=wt.getClearColor(),bt=wt.getClearAlpha(),zt=Ct.r,Vt=Ct.g,Lt=Ct.b;_t?(g[0]=zt,g[1]=Vt,g[2]=Lt,g[3]=bt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=zt,x[1]=Vt,x[2]=Lt,x[3]=bt,I.clearBufferiv(I.COLOR,0,x))}else $|=I.COLOR_BUFFER_BIT}V&&($|=I.DEPTH_BUFFER_BIT),Z&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),wt.dispose(),J.dispose(),At.dispose(),tt.dispose(),Yt.dispose(),Wt.dispose(),G.dispose(),pt.dispose(),kt.dispose(),j.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Mn),lt.removeEventListener("sessionend",Hl),di.stop()};function dt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=vt.autoReset,V=Rt.enabled,Z=Rt.autoUpdate,$=Rt.needsUpdate,H=Rt.type;z(),vt.autoReset=E,Rt.enabled=V,Rt.autoUpdate=Z,Rt.needsUpdate=$,Rt.type=H}function rt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function it(E){let V=E.target;V.removeEventListener("dispose",it),It(V)}function It(E){Ht(E),tt.remove(E)}function Ht(E){let V=tt.get(E).programs;V!==void 0&&(V.forEach(function(Z){j.releaseProgram(Z)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,Z,$,H,ct){V===null&&(V=at);let _t=H.isMesh&&H.matrixWorld.determinant()<0,Ct=xu(E,V,Z,$,H);St.setMaterial($,_t);let bt=Z.index,zt=1;if($.wireframe===!0){if(bt=b.getWireframeAttribute(Z),bt===void 0)return;zt=2}let Vt=Z.drawRange,Lt=Z.attributes.position,Zt=Vt.start*zt,ae=(Vt.start+Vt.count)*zt;ct!==null&&(Zt=Math.max(Zt,ct.start*zt),ae=Math.min(ae,(ct.start+ct.count)*zt)),bt!==null?(Zt=Math.max(Zt,0),ae=Math.min(ae,bt.count)):Lt!=null&&(Zt=Math.max(Zt,0),ae=Math.min(ae,Lt.count));let ve=ae-Zt;if(ve<0||ve===1/0)return;pt.setup(H,$,Ct,Z,bt);let de,ce=gt;if(bt!==null&&(de=C.get(bt),ce=Nt,ce.setIndex(de)),H.isMesh)$.wireframe===!0?(St.setLineWidth($.wireframeLinewidth*se()),ce.setMode(I.LINES)):ce.setMode(I.TRIANGLES);else if(H.isLine){let Ft=$.linewidth;Ft===void 0&&(Ft=1),St.setLineWidth(Ft*se()),H.isLineSegments?ce.setMode(I.LINES):H.isLineLoop?ce.setMode(I.LINE_LOOP):ce.setMode(I.LINE_STRIP)}else H.isPoints?ce.setMode(I.POINTS):H.isSprite&&ce.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Qi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Pt.get("WEBGL_multi_draw"))ce.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ft=H._multiDrawStarts,ge=H._multiDrawCounts,jt=H._multiDrawCount,qe=bt?C.get(bt).bytesPerElement:1,Ni=tt.get($).currentProgram.getUniforms();for(let Ye=0;Ye<jt;Ye++)Ni.setValue(I,"_gl_DrawID",Ye),ce.render(Ft[Ye]/qe,ge[Ye])}else if(H.isInstancedMesh)ce.renderInstances(Zt,ve,H.count);else if(Z.isInstancedBufferGeometry){let Ft=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ge=Math.min(Z.instanceCount,Ft);ce.renderInstances(Zt,ve,ge)}else ce.render(Zt,ve)};function ue(E,V,Z){E.transparent===!0&&E.side===he&&E.forceSinglePass===!1?(E.side=Ce,E.needsUpdate=!0,lr(E,V,Z),E.side=dn,E.needsUpdate=!0,lr(E,V,Z),E.side=he):lr(E,V,Z)}this.compile=function(E,V,Z=null){Z===null&&(Z=E),d=At.get(Z),d.init(V),y.push(d),Z.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),E!==Z&&E.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),d.setupLights();let $=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let _t=0;_t<ct.length;_t++){let Ct=ct[_t];ue(Ct,Z,H),$.add(Ct)}else ue(ct,Z,H),$.add(ct)}),d=y.pop(),$},this.compileAsync=function(E,V,Z=null){let $=this.compile(E,V,Z);return new Promise(H=>{function ct(){if($.forEach(function(_t){tt.get(_t).currentProgram.isReady()&&$.delete(_t)}),$.size===0){H(E);return}setTimeout(ct,10)}Pt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let ie=null;function Pn(E){ie&&ie(E)}function Mn(){di.stop()}function Hl(){di.start()}let di=new Ph;di.setAnimationLoop(Pn),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(E){ie=E,lt.setAnimationLoop(E),E===null?di.stop():di.start()},lt.addEventListener("sessionstart",Mn),lt.addEventListener("sessionend",Hl),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(V),V=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,V,R),d=At.get(E,y.length),d.init(V),y.push(d),Y.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ht.setFromProjectionMatrix(Y,fn,V.reversedDepth),X=this.localClippingEnabled,ft=ut.init(this.clippingPlanes,X),m=J.get(E,_.length),m.init(),_.push(m),lt.enabled===!0&&lt.isPresenting===!0){let ct=v.xr.getDepthSensingMesh();ct!==null&&ma(ct,V,-1/0,v.sortObjects)}ma(E,V,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(W,K),Tt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Tt&&wt.addToRenderList(m,E),this.info.render.frame++,ft===!0&&ut.beginShadows();let Z=d.state.shadowsArray;Rt.render(Z,E,V),ft===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,H=m.transmissive;if(d.setupLights(),V.isArrayCamera){let ct=V.cameras;if(H.length>0)for(let _t=0,Ct=ct.length;_t<Ct;_t++){let bt=ct[_t];Wl($,H,E,bt)}Tt&&wt.render(E);for(let _t=0,Ct=ct.length;_t<Ct;_t++){let bt=ct[_t];Gl(m,E,bt,bt.viewport)}}else H.length>0&&Wl($,H,E,V),Tt&&wt.render(E),Gl(m,E,V);R!==null&&A===0&&(Mt.updateMultisampleRenderTarget(R),Mt.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(v,E,V),pt.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],ft===!0&&ut.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ma(E,V,Z,$){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ht.intersectsSprite(E)){$&&mt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Y);let _t=G.update(E),Ct=E.material;Ct.visible&&m.push(E,_t,Ct,Z,mt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ht.intersectsObject(E))){let _t=G.update(E),Ct=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),mt.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),mt.copy(_t.boundingSphere.center)),mt.applyMatrix4(E.matrixWorld).applyMatrix4(Y)),Array.isArray(Ct)){let bt=_t.groups;for(let zt=0,Vt=bt.length;zt<Vt;zt++){let Lt=bt[zt],Zt=Ct[Lt.materialIndex];Zt&&Zt.visible&&m.push(E,_t,Zt,Z,mt.z,Lt)}}else Ct.visible&&m.push(E,_t,Ct,Z,mt.z,null)}}let ct=E.children;for(let _t=0,Ct=ct.length;_t<Ct;_t++)ma(ct[_t],V,Z,$)}function Gl(E,V,Z,$){let H=E.opaque,ct=E.transmissive,_t=E.transparent;d.setupLightsView(Z),ft===!0&&ut.setGlobalState(v.clippingPlanes,Z),$&&St.viewport(D.copy($)),H.length>0&&ar(H,V,Z),ct.length>0&&ar(ct,V,Z),_t.length>0&&ar(_t,V,Z),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Wl(E,V,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[$.id]===void 0&&(d.state.transmissionRenderTarget[$.id]=new bn(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float")?rs:En,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let ct=d.state.transmissionRenderTarget[$.id],_t=$.viewport||D;ct.setSize(_t.z*v.transmissionResolutionScale,_t.w*v.transmissionResolutionScale);let Ct=v.getRenderTarget(),bt=v.getActiveCubeFace(),zt=v.getActiveMipmapLevel();v.setRenderTarget(ct),v.getClearColor(N),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Tt&&wt.render(Z);let Vt=v.toneMapping;v.toneMapping=Gn;let Lt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),d.setupLightsView($),ft===!0&&ut.setGlobalState(v.clippingPlanes,$),ar(E,Z,$),Mt.updateMultisampleRenderTarget(ct),Mt.updateRenderTargetMipmap(ct),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ae=0,ve=V.length;ae<ve;ae++){let de=V[ae],ce=de.object,Ft=de.geometry,ge=de.material,jt=de.group;if(ge.side===he&&ce.layers.test($.layers)){let qe=ge.side;ge.side=Ce,ge.needsUpdate=!0,Xl(ce,Z,$,Ft,ge,jt),ge.side=qe,ge.needsUpdate=!0,Zt=!0}}Zt===!0&&(Mt.updateMultisampleRenderTarget(ct),Mt.updateRenderTargetMipmap(ct))}v.setRenderTarget(Ct,bt,zt),v.setClearColor(N,B),Lt!==void 0&&($.viewport=Lt),v.toneMapping=Vt}function ar(E,V,Z){let $=V.isScene===!0?V.overrideMaterial:null;for(let H=0,ct=E.length;H<ct;H++){let _t=E[H],Ct=_t.object,bt=_t.geometry,zt=_t.group,Vt=_t.material;Vt.allowOverride===!0&&$!==null&&(Vt=$),Ct.layers.test(Z.layers)&&Xl(Ct,V,Z,bt,Vt,zt)}}function Xl(E,V,Z,$,H,ct){E.onBeforeRender(v,V,Z,$,H,ct),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(v,V,Z,$,E,ct),H.transparent===!0&&H.side===he&&H.forceSinglePass===!1?(H.side=Ce,H.needsUpdate=!0,v.renderBufferDirect(Z,V,$,H,E,ct),H.side=dn,H.needsUpdate=!0,v.renderBufferDirect(Z,V,$,H,E,ct),H.side=he):v.renderBufferDirect(Z,V,$,H,E,ct),E.onAfterRender(v,V,Z,$,H,ct)}function lr(E,V,Z){V.isScene!==!0&&(V=at);let $=tt.get(E),H=d.state.lights,ct=d.state.shadowsArray,_t=H.state.version,Ct=j.getParameters(E,H.state,ct,V,Z),bt=j.getProgramCacheKey(Ct),zt=$.programs;$.environment=E.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(E.isMeshStandardMaterial?Wt:Yt).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",it),zt=new Map,$.programs=zt);let Vt=zt.get(bt);if(Vt!==void 0){if($.currentProgram===Vt&&$.lightsStateVersion===_t)return Yl(E,Ct),Vt}else Ct.uniforms=j.getUniforms(E),E.onBeforeCompile(Ct,v),Vt=j.acquireProgram(Ct,bt),zt.set(bt,Vt),$.uniforms=Ct.uniforms;let Lt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=ut.uniform),Yl(E,Ct),$.needsLights=vu(E),$.lightsStateVersion=_t,$.needsLights&&(Lt.ambientLightColor.value=H.state.ambient,Lt.lightProbe.value=H.state.probe,Lt.directionalLights.value=H.state.directional,Lt.directionalLightShadows.value=H.state.directionalShadow,Lt.spotLights.value=H.state.spot,Lt.spotLightShadows.value=H.state.spotShadow,Lt.rectAreaLights.value=H.state.rectArea,Lt.ltc_1.value=H.state.rectAreaLTC1,Lt.ltc_2.value=H.state.rectAreaLTC2,Lt.pointLights.value=H.state.point,Lt.pointLightShadows.value=H.state.pointShadow,Lt.hemisphereLights.value=H.state.hemi,Lt.directionalShadowMap.value=H.state.directionalShadowMap,Lt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Lt.spotShadowMap.value=H.state.spotShadowMap,Lt.spotLightMatrix.value=H.state.spotLightMatrix,Lt.spotLightMap.value=H.state.spotLightMap,Lt.pointShadowMap.value=H.state.pointShadowMap,Lt.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=Vt,$.uniformsList=null,Vt}function ql(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=us.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Yl(E,V){let Z=tt.get(E);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function xu(E,V,Z,$,H){V.isScene!==!0&&(V=at),Mt.resetTextureUnits();let ct=V.fog,_t=$.isMeshStandardMaterial?V.environment:null,Ct=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Si,bt=($.isMeshStandardMaterial?Wt:Yt).get($.envMap||_t),zt=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Vt=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Lt=!!Z.morphAttributes.position,Zt=!!Z.morphAttributes.normal,ae=!!Z.morphAttributes.color,ve=Gn;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ve=v.toneMapping);let de=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ce=de!==void 0?de.length:0,Ft=tt.get($),ge=d.state.lights;if(ft===!0&&(X===!0||E!==M)){let Oe=E===M&&$.id===S;ut.setState($,E,Oe)}let jt=!1;$.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==ge.state.version||Ft.outputColorSpace!==Ct||H.isBatchedMesh&&Ft.batching===!1||!H.isBatchedMesh&&Ft.batching===!0||H.isBatchedMesh&&Ft.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ft.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ft.instancing===!1||!H.isInstancedMesh&&Ft.instancing===!0||H.isSkinnedMesh&&Ft.skinning===!1||!H.isSkinnedMesh&&Ft.skinning===!0||H.isInstancedMesh&&Ft.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ft.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ft.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ft.instancingMorph===!1&&H.morphTexture!==null||Ft.envMap!==bt||$.fog===!0&&Ft.fog!==ct||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ut.numPlanes||Ft.numIntersection!==ut.numIntersection)||Ft.vertexAlphas!==zt||Ft.vertexTangents!==Vt||Ft.morphTargets!==Lt||Ft.morphNormals!==Zt||Ft.morphColors!==ae||Ft.toneMapping!==ve||Ft.morphTargetsCount!==ce)&&(jt=!0):(jt=!0,Ft.__version=$.version);let qe=Ft.currentProgram;jt===!0&&(qe=lr($,V,H));let Ni=!1,Ye=!1,gs=!1,xe=qe.getUniforms(),tn=Ft.uniforms;if(St.useProgram(qe.program)&&(Ni=!0,Ye=!0,gs=!0),$.id!==S&&(S=$.id,Ye=!0),Ni||M!==E){St.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xe.setValue(I,"projectionMatrix",E.projectionMatrix),xe.setValue(I,"viewMatrix",E.matrixWorldInverse);let He=xe.map.cameraPosition;He!==void 0&&He.setValue(I,st.setFromMatrixPosition(E.matrixWorld)),Ut.logarithmicDepthBuffer&&xe.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&xe.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Ye=!0,gs=!0)}if(H.isSkinnedMesh){xe.setOptional(I,H,"bindMatrix"),xe.setOptional(I,H,"bindMatrixInverse");let Oe=H.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),xe.setValue(I,"boneTexture",Oe.boneTexture,Mt))}H.isBatchedMesh&&(xe.setOptional(I,H,"batchingTexture"),xe.setValue(I,"batchingTexture",H._matricesTexture,Mt),xe.setOptional(I,H,"batchingIdTexture"),xe.setValue(I,"batchingIdTexture",H._indirectTexture,Mt),xe.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&xe.setValue(I,"batchingColorTexture",H._colorsTexture,Mt));let en=Z.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&ot.update(H,Z,qe),(Ye||Ft.receiveShadow!==H.receiveShadow)&&(Ft.receiveShadow=H.receiveShadow,xe.setValue(I,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(tn.envMap.value=bt,tn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&V.environment!==null&&(tn.envMapIntensity.value=V.environmentIntensity),Ye&&(xe.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ft.needsLights&&_u(tn,gs),ct&&$.fog===!0&&nt.refreshFogUniforms(tn,ct),nt.refreshMaterialUniforms(tn,$,U,O,d.state.transmissionRenderTarget[E.id]),us.upload(I,ql(Ft),tn,Mt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(us.upload(I,ql(Ft),tn,Mt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&xe.setValue(I,"center",H.center),xe.setValue(I,"modelViewMatrix",H.modelViewMatrix),xe.setValue(I,"normalMatrix",H.normalMatrix),xe.setValue(I,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Oe=$.uniformsGroups;for(let He=0,ga=Oe.length;He<ga;He++){let pi=Oe[He];kt.update(pi,qe),kt.bind(pi,qe)}}return qe}function _u(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function vu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,V,Z){let $=tt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),tt.get(E.texture).__webglTexture=V,tt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let Z=tt.get(E);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let yu=I.createFramebuffer();this.setRenderTarget=function(E,V=0,Z=0){R=E,T=V,A=Z;let $=!0,H=null,ct=!1,_t=!1;if(E){let bt=tt.get(E);if(bt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(bt.__webglFramebuffer===void 0)Mt.setupRenderTarget(E);else if(bt.__hasExternalTextures)Mt.rebindTextures(E,tt.get(E.texture).__webglTexture,tt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Lt=E.depthTexture;if(bt.__boundDepthTexture!==Lt){if(Lt!==null&&tt.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(E)}}let zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(_t=!0);let Vt=tt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Vt[V])?H=Vt[V][Z]:H=Vt[V],ct=!0):E.samples>0&&Mt.useMultisampledRTT(E)===!1?H=tt.get(E).__webglMultisampledFramebuffer:Array.isArray(Vt)?H=Vt[Z]:H=Vt,D.copy(E.viewport),F.copy(E.scissor),P=E.scissorTest}else D.copy(q).multiplyScalar(U).floor(),F.copy(Q).multiplyScalar(U).floor(),P=et;if(Z!==0&&(H=yu),St.bindFramebuffer(I.FRAMEBUFFER,H)&&$&&St.drawBuffers(E,H),St.viewport(D),St.scissor(F),St.setScissorTest(P),ct){let bt=tt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,bt.__webglTexture,Z)}else if(_t){let bt=V;for(let zt=0;zt<E.textures.length;zt++){let Vt=tt.get(E.textures[zt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+zt,Vt.__webglTexture,Z,bt)}}else if(E!==null&&Z!==0){let bt=tt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,bt.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(E,V,Z,$,H,ct,_t,Ct=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt){St.bindFramebuffer(I.FRAMEBUFFER,bt);try{let zt=E.textures[Ct],Vt=zt.format,Lt=zt.type;if(!Ut.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-$&&Z>=0&&Z<=E.height-H&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ct),I.readPixels(V,Z,$,H,Et.convert(Vt),Et.convert(Lt),ct))}finally{let zt=R!==null?tt.get(R).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,V,Z,$,H,ct,_t,Ct=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt)if(V>=0&&V<=E.width-$&&Z>=0&&Z<=E.height-H){St.bindFramebuffer(I.FRAMEBUFFER,bt);let zt=E.textures[Ct],Vt=zt.format,Lt=zt.type;if(!Ut.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.bufferData(I.PIXEL_PACK_BUFFER,ct.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ct),I.readPixels(V,Z,$,H,Et.convert(Vt),Et.convert(Lt),0);let ae=R!==null?tt.get(R).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,ae);let ve=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await sh(I,ve,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ct),I.deleteBuffer(Zt),I.deleteSync(ve),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,Z=0){let $=Math.pow(2,-Z),H=Math.floor(E.image.width*$),ct=Math.floor(E.image.height*$),_t=V!==null?V.x:0,Ct=V!==null?V.y:0;Mt.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,_t,Ct,H,ct),St.unbindTexture()};let Mu=I.createFramebuffer(),Su=I.createFramebuffer();this.copyTextureToTexture=function(E,V,Z=null,$=null,H=0,ct=null){ct===null&&(H!==0?(Qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=H,H=0):ct=0);let _t,Ct,bt,zt,Vt,Lt,Zt,ae,ve,de=E.isCompressedTexture?E.mipmaps[ct]:E.image;if(Z!==null)_t=Z.max.x-Z.min.x,Ct=Z.max.y-Z.min.y,bt=Z.isBox3?Z.max.z-Z.min.z:1,zt=Z.min.x,Vt=Z.min.y,Lt=Z.isBox3?Z.min.z:0;else{let en=Math.pow(2,-H);_t=Math.floor(de.width*en),Ct=Math.floor(de.height*en),E.isDataArrayTexture?bt=de.depth:E.isData3DTexture?bt=Math.floor(de.depth*en):bt=1,zt=0,Vt=0,Lt=0}$!==null?(Zt=$.x,ae=$.y,ve=$.z):(Zt=0,ae=0,ve=0);let ce=Et.convert(V.format),Ft=Et.convert(V.type),ge;V.isData3DTexture?(Mt.setTexture3D(V,0),ge=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Mt.setTexture2DArray(V,0),ge=I.TEXTURE_2D_ARRAY):(Mt.setTexture2D(V,0),ge=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);let jt=I.getParameter(I.UNPACK_ROW_LENGTH),qe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ni=I.getParameter(I.UNPACK_SKIP_PIXELS),Ye=I.getParameter(I.UNPACK_SKIP_ROWS),gs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,de.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,de.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,zt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Vt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Lt);let xe=E.isDataArrayTexture||E.isData3DTexture,tn=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let en=tt.get(E),Oe=tt.get(V),He=tt.get(en.__renderTarget),ga=tt.get(Oe.__renderTarget);St.bindFramebuffer(I.READ_FRAMEBUFFER,He.__webglFramebuffer),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,ga.__webglFramebuffer);for(let pi=0;pi<bt;pi++)xe&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tt.get(E).__webglTexture,H,Lt+pi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tt.get(V).__webglTexture,ct,ve+pi)),I.blitFramebuffer(zt,Vt,_t,Ct,Zt,ae,_t,Ct,I.DEPTH_BUFFER_BIT,I.NEAREST);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||tt.has(E)){let en=tt.get(E),Oe=tt.get(V);St.bindFramebuffer(I.READ_FRAMEBUFFER,Mu),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,Su);for(let He=0;He<bt;He++)xe?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,en.__webglTexture,H,Lt+He):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,en.__webglTexture,H),tn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Oe.__webglTexture,ct,ve+He):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Oe.__webglTexture,ct),H!==0?I.blitFramebuffer(zt,Vt,_t,Ct,Zt,ae,_t,Ct,I.COLOR_BUFFER_BIT,I.NEAREST):tn?I.copyTexSubImage3D(ge,ct,Zt,ae,ve+He,zt,Vt,_t,Ct):I.copyTexSubImage2D(ge,ct,Zt,ae,zt,Vt,_t,Ct);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else tn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(ge,ct,Zt,ae,ve,_t,Ct,bt,ce,Ft,de.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(ge,ct,Zt,ae,ve,_t,Ct,bt,ce,de.data):I.texSubImage3D(ge,ct,Zt,ae,ve,_t,Ct,bt,ce,Ft,de):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ct,Zt,ae,_t,Ct,ce,Ft,de.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ct,Zt,ae,de.width,de.height,ce,de.data):I.texSubImage2D(I.TEXTURE_2D,ct,Zt,ae,_t,Ct,ce,Ft,de);I.pixelStorei(I.UNPACK_ROW_LENGTH,jt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,qe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ni),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ye),I.pixelStorei(I.UNPACK_SKIP_IMAGES,gs),ct===0&&V.generateMipmaps&&I.generateMipmap(ge),St.unbindTexture()},this.initRenderTarget=function(E){tt.get(E).__webglFramebuffer===void 0&&Mt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Mt.setTextureCube(E,0):E.isData3DTexture?Mt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Mt.setTexture2DArray(E,0):Mt.setTexture2D(E,0),St.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,St.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var Me=Math.PI,Fe=[-1,1],Qo=42.2,ui=36.5,hi=1.22,Fh=[[-35,59,35,59],[35,-59,-35,-59],[38,51,38,-51],[-38,-51,-38,-22],[-38,22,-38,51]],Oh=[[-7.3,60.65],[-14.1,60.65],[12.4,60.65],[9.5,-60.65],[14.8,-60.65],[-13,-60.65]],Bh=[[-49.6,-29],[-50.2,-5.2],[-49.6,4.8],[-50.4,6.1],[-49.8,24.7],[48.5,-31],[48.4,-11.2],[48.3,13],[48.5,29],[48.1,30.5],[-17.2,-78],[11.7,-79],[13.1,-79.3],[-9.2,79.6],[15.7,78.9]],zh=[[-46.1,-7],[-46.1,8.5],[46,-17],[45.7,25],[-16,62],[18,-62]];function Qs(i,t,e){let n=document.createElement("canvas");n.width=Math.round(i*e),n.height=Math.round(t*e);let s=n.getContext("2d");return s.scale(n.width/i,n.height/t),s.translate(i/2,t/2),s}function ta(i,t=4){let e=new Re(i);return e.colorSpace=fe,e.anisotropy=t,e}function je(i,t,e,n,s){i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.stroke()}function _e(i,t,e,n,s,r){i.save(),i.translate(t,e),i.scale(n,s);let o=i.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,r),o.addColorStop(1,"transparent"),i.fillStyle=o,i.fillRect(-1,-1,2,2),i.restore()}function kh(i,t,e){i.save(),i.globalCompositeOperation="multiply";let n=i.createPattern(t,"repeat");i.fillStyle=n;for(let[s,r,o]of e)i.setTransform(s,0,0,r,0,0),i.globalAlpha=o,i.fillRect(0,0,i.canvas.width/s,i.canvas.height/r);i.restore()}function Y0(i,t){let e=Qs(136,216,t?8:10),n=o=>{e.beginPath(),e.arc(0,-Qo,o,Me,2*Me),e.arc(0,Qo,o,0,Me),e.closePath()};e.fillStyle="#7b8fa3",e.fillRect(-68,-108,136,216),e.strokeStyle="#27374855",e.lineWidth=.065;for(let o=-64;o<=64;o+=4)je(e,o,-108,o,108);for(let o=-108;o<=108;o+=6)je(e,-64,o,64,o);n(47.65),e.fillStyle="#728598",e.fill(),n(ui+8*hi),e.fillStyle="#2178bc",e.fill(),e.fillRect(-ui-8*hi,-63,8*hi,119),e.fillRect(-54,-44,2.7,88),e.fillRect(51,-42,2.7,84),n(ui),e.fillStyle="#9099a0",e.fill(),e.lineWidth=.084,e.strokeStyle="#f6f9ffdc";for(let o=0;o<=8;o++){let l=ui+hi*o;if(o<8&&(e.save(),n(l+.59),e.lineWidth=.68,e.strokeStyle=o%2?"#0c296c17":"#52c9ff1a",e.stroke(),e.restore()),n(l),e.stroke(),je(e,-l,-63,-l,56),o===8)break;e.save(),e.translate(0,Qo),e.rotate(-(2*Me*(hi*o-(o?.1:0))/(l+.2))),je(e,-l,0,-l-hi,0),e.restore();for(let a of[-59,41])e.save(),e.translate(-l-hi*.5,a),e.rotate(Me),e.fillStyle="#e3f5ff",e.font="bold 12px Arial,sans-serif",e.textAlign="center",e.scale(.08,.125),e.fillText(String(o+1),0,0),e.restore();for(let a=-38;a<43;a+=9.14)e.fillStyle="#ffc826",e.fillRect(-l-.32,a,.32,.11),e.fillStyle="#f06e5a",e.fillRect(l,a,.32,.11)}for(let o of[-63,-57.8,-20.5,42.2,56])je(e,-ui-8*hi,o,-ui,o);for(let o of[-54,-52.65,-51.3,51,52.35,53.7])je(e,o,-42,o,42);for(let o of Fe){for(let l of[-52.65,52.35])e.fillStyle="#5c6e7c",e.fillRect(l-1.5,o*40,3,-o*6.5),e.fillStyle="#87919b",e.fillRect(l-1.36,o*39.9,2.72,-o*6.25);e.fillStyle="#2466a5",e.fillRect(-32,63.5*o,64,4.2*o),e.fillRect(-2,59.5*o,4,17.8*o),e.strokeRect(-1.6,60*o,3.2,16*o),e.strokeRect(-31,65*o,62,o*1.22),e.beginPath(),e.arc(-14,71*o,1.25,0,2*Me),e.stroke(),e.fillStyle="#31394988",e.fillRect(-28,62*o,56,.12),e.fillStyle="#0c203960",e.fillRect(-39.5,o*5,3.3,o*15),_e(e,-37.9,o*12.5,3.8,12,"#081629be")}e.beginPath(),e.ellipse(-3,0,57,97,0,0,Me*2),e.strokeStyle="#2c4958",e.lineWidth=.17,e.stroke(),e.beginPath(),e.ellipse(-3,0,59.5,100,0,0,2*Me),e.strokeStyle="#2c664e",e.lineWidth=3,e.stroke(),e.lineWidth=.18,e.strokeStyle="#6e8191",n(ui),e.stroke();for(let[o,l,a,c]of Fh){let h=(a-o)*.5,u=(c-l)*.5;e.save(),e.translate(o+h,l+u),e.rotate(Math.atan2(u,h));let f=Math.hypot(h,u),p=e.createLinearGradient(0,-3,0,2.5);p.addColorStop(0,"#49cfff00"),p.addColorStop(.45,"#49d5ff6e"),p.addColorStop(.55,"#061932d9"),p.addColorStop(.67,"#071329a8"),p.addColorStop(1,"#07132900"),e.fillStyle=p,e.fillRect(-f,-3,2*f,5.5),e.restore()}for(let[o,l]of Oh)_e(e,o,l,1.8,1.13,"#081628b0"),e.strokeStyle="#111d2fad",e.lineWidth=.07,e.beginPath(),e.moveTo(o,l),e.bezierCurveTo(o+2.8,l+2.2,o+1.2,l+1.4,o+3.2,Math.sign(l)*59.8),e.stroke();for(let o of Fe){for(let l=-2;l<=2;l++)_e(e,o*42,l*19,16,13,"#b7eaff28");for(let l of Fe)_e(e,l*15,o*70,18,19,"#98c4ff24");_e(e,-37.6,o*19.9,2,1.3,"#061b369a"),_e(e,-38,o*4.4,2.2,1.6,"#061630b9")}let s=e.createLinearGradient(-64,0,-36,0);s.addColorStop(0,"#07315c"),s.addColorStop(1,"#1583cd"),e.fillStyle=s,e.fillRect(-65,-3.2,28.6,6.4),e.strokeStyle="#6fcbf3aa",e.lineWidth=.12,e.strokeRect(-65,-3,28.25,6),e.save(),e.translate(-48,0),e.scale(.22,.21),e.fillStyle="#d9f3ffdc",e.font="bold 16px Arial, sans-serif",e.textAlign="center",e.fillText("N A P O L I",0,6),e.restore();for(let[o,l]of zh)_e(e,o,l,2,2,"#0b1528b8"),e.fillStyle="#07162982",e.fillRect(o-.53,l-.4,1.15,.81);for(let[o,l]of Bh){_e(e,o,l,.64,.48,"#061129e0");for(let a of Fe)e.save(),e.translate(o,l),e.rotate(.6*a+o*.02),_e(e,0,-.62,.32,.94,"#03152e98"),_e(e,0,-1.24,.18,.24,"#08162850"),e.restore()}kh(e,i,[[1,1,.17],[9,4,.061],[58,18,.05]]),e.save(),e.scale(1,1.7);let r=e.createRadialGradient(0,0,36,0,0,62);return r.addColorStop(0,"#000c2600"),r.addColorStop(.59,"#05153157"),r.addColorStop(1,"#050e24da"),e.fillStyle=r,e.fillRect(-68,-64,136,128),e.restore(),e.canvas}function Z0(i,t,e){let n=Qs(74,112,e?14:20);n.fillStyle="#468738",n.fillRect(-37,-56,74,112);for(let r=-9;r<9;r++){let o=r>=6||r<-6?5.5:6,l=r>=6||r<-6?r*5.5+Math.sign(r)*3:r*6;n.fillStyle=r%2?"#6fc449":"#4cac3e",n.fillRect(-36.5,l-.01,73,o+.02),n.fillStyle="#082f1014",n.fillRect(-36.5,l,73,.1),n.fillStyle="#c9f49c13",n.fillRect(-36.5,l+.1,73,.08)}for(let r=0;r<14;r++)n.fillStyle=r%2?"#efffad0b":"#132f1e0a",n.fillRect(-36.4+r*5.2,-52.5,5.21,105),n.fillStyle="#28441522",n.fillRect(-36.4+r*5.2,-52.5,.15,105);for(let r=0;r<1400;r++)n.fillStyle=t()>.5?"#f0fce114":"#071d200f",n.fillRect(t()*76-38,t()*105-52.5,1+t()*21,.023+t()*.047);for(let r=0;r<4400;r++)n.fillStyle=t()>.36?"#0c452847":"#e8b26a4d",n.fillRect(t()*68-34,t()*105-52.5,.04+t()*.08,.045+t()*.1);kh(n,i,[[1,1,.32],[6,3,.13],[18,8,.075],[57,34,.071]]);for(let r=0;r<65;r++){let o=t()*65-32,l=t()*101-50;_e(n,o,l,1+t()*4,.45+t()*1.7,r%3?"#22390b16":"#ced87012")}for(let r of Fe){_e(n,r*21,0,29,34,"#cefb7f1e"),_e(n,0,r*36,36,24,"#daf69326"),_e(n,r*36.5,0,3.2,68,"#19cfff31");for(let o of Fe){_e(n,o*26,r*37,21,18,"#e1ffa723");for(let l=0;l<260;l++){n.fillStyle=l%3?"#afa55f60":"#4a3f2396";let a=o*t()*3.65,c=r*(52.54-(1-a*a/15)*t()*2.4);n.fillRect(a,c,t()*.11,t()*.16)}}_e(n,0,r*51.2,5,2.5,"#ab99538e"),_e(n,0,r*41.5,.65,.56,"#9873398c"),_e(n,r*34,r*52.5,1.75,1.25,"#bb914993"),_e(n,-r*34,r*52.5,1.58,1.3,"#ad924b94"),_e(n,r*31,7,30,55,"#ddf7b310")}n.lineWidth=.14,n.strokeStyle="#f8ffe9ed",n.fillStyle="#fcffef",n.strokeRect(-34,-52.5,68,105),je(n,-34,0,34,0),n.beginPath(),n.arc(0,0,9.15,0,2*Me),n.stroke(),n.beginPath(),n.arc(0,0,.18,0,2*Me),n.fill(),n.save();for(let r of Fe){n.strokeRect(-20.16,36,40.32,16.5),n.strokeRect(-9.16,47,18.32,5.5),n.beginPath(),n.arc(0,41.5,.16,0,Me*2),n.fill();let o=Math.acos(5.5/9.15);n.beginPath(),n.arc(0,41.5,9.15,-Me/2-o,-Me/2+o),n.stroke();for(let l of Fe)n.beginPath(),n.arc(34*l,52.5,1,l>0?Me:1.5*Me,l>0?Me*1.5:2*Me),n.stroke(),je(n,34.18*l,42.35,34.5*l,42.35),je(n,23.85*l,52.68,23.85*l,53),_e(n,3.66*l,52.5,.62,.55,"#0f2018a8"),_e(n,34*l,52.5,.5,.38,"#0f201865");_e(n,0,53.55,6,1.88,"#0b241e77"),n.save();for(let l of Fe){let a=l*2.2;n.lineWidth=.125,n.strokeStyle="#05162842";for(let c of[-3.72,3.72])je(n,c,52.5,c+a,51.1);je(n,-3.72+a,51.1,3.72+a,51.1)}n.restore(),n.save(),n.scale(-r,1),n.setLineDash([.36,.34]),n.lineWidth=.09,n.strokeRect(-36.25,4.6,1.25,15.8),n.restore(),n.rotate(Me)}n.restore(),n.save(),n.scale(1,1.45);let s=n.createRadialGradient(0,0,8,0,0,55);return s.addColorStop(0,"#22483000"),s.addColorStop(.54,"#16302208"),s.addColorStop(.78,"#09324b3b"),s.addColorStop(1,"#102c3694"),n.fillStyle=s,n.fillRect(-37,-42,74,84),n.restore(),n.canvas}function J0(){let i=Qs(24,1,80);i.translate(-12,-.5);let t=i.createLinearGradient(0,0,24,0);t.addColorStop(0,"#0277e4"),t.addColorStop(.18,"#035ad4"),t.addColorStop(.38,"#10c9ff"),t.addColorStop(.47,"#08255b"),t.addColorStop(.78,"#03499e"),t.addColorStop(1,"#0277e4"),i.fillStyle=t,i.fillRect(0,0,24,1),i.lineWidth=.039;for(let n=0;n<11;n++)i.beginPath(),i.moveTo(0,.03+n*.12),i.bezierCurveTo(9,n*.145+.29,13,n*.12-.75,24,n*.12+.03),i.strokeStyle="#98eaff33",i.stroke();for(let n of[.87,9.15,20.95]){i.save(),i.translate(n,0),i.transform(1,0,-.62,1,0,0);for(let s=0;s<5;s++)i.fillStyle=["#d4f8ff","#fff","#7bf5ff","#00bbff","#005bda"][s],i.fillRect(.52*s,0,.43-.048*s,1);i.restore()}i.font="italic 900 56px Arial, sans-serif",i.textAlign="center",i.fillStyle="#ffffff",i.save(),i.scale(.015,.012),i.fillText("N A P O L I",5.85/.015,60),i.restore(),i.save(),i.scale(.01,.01),i.fillText("DIEGO ARMANDO MARADONA",1595,70),i.restore();for(let n=0;n<24;n+=1.5)i.fillStyle="#0613236e",i.fillRect(n,0,.018,1);i.fillStyle="#bcf6ff99",i.fillRect(0,.005,24,.025),i.fillStyle="#0c2857",i.fillRect(0,.961,24,.039);let e=ta(i.canvas);return e.wrapS=pn,e}function El(i,t,e=null,n=!1){let s=[],r=[],o=[],l=[],a=new Ot;function c(u,f,p,g,x,m=[0,0,1,1]){let d=s.length/3;if(s.push(...u,...f,...p,...g),o.push(d,d+1,d+2,d,d+2,d+3),e){let[_,y,v,w]=m;l.push(_,y,v,y,v,w,_,w)}else for(let _=0;_<4;_++)a.set(Array.isArray(x)?x[_]:x),r.push(a.r,a.g,a.b)}function h(){let u=new le;u.setIndex(o),u.setAttribute("position",new Bt(s,3)),e?u.setAttribute("uv",new Bt(l,2)):u.setAttribute("color",new Bt(r,3));let f=new ee({map:e,side:he,vertexColors:!e,transparent:n,depthWrite:!n});f.forceSinglePass=!0;let p=new ne(u,f);p.name=t,i.add(p)}return{face:c,finish:h}}function $0(){let i=Qs(2,2,128);i.translate(-1,-1),i.lineWidth=.011,i.strokeStyle="#faffffdc";for(let e=0;e<=16;e++)je(i,0,e/8,2,e/8),je(i,e/8,0,e/8,2);i.globalCompositeOperation="source-atop",i.fillStyle="#168ad0";for(let e of[-2,0,2])i.beginPath(),i.moveTo(e,0),i.lineTo(e+1,0),i.lineTo(e+3,2),i.lineTo(e+2,2),i.fill();let t=ta(i.canvas);return t.wrapS=t.wrapT=pn,t}function K0(i){let e=Array.from({length:6},(l,a)=>{let c=Me*(2*a+1)/6;return[Math.sin(c),Math.cos(c)]}),n=new Ot,s=new Map;function r(l,a){return s.has(l)||s.set(l,e.map(([c,h])=>{let u=.42+.48*Math.abs(c)+.17*h;return n.setHex(l).multiplyScalar(u).getHex()})),s.get(l)[a]}for(let[l,[a,c]]of Bh.entries()){let d=function(v){let w;for(let[T,A,R,S,M,D]of v){let F=e.map(([P,N])=>m(A+S*P,T,R+M*N));if(w)for(let P=0;P<6;P++){let N=(P+1)%6;i(w[P],w[N],F[N],F[P],r(D,P))}w=F}};var o=d;let h=Math.atan2(a,c)+.61*Math.sin(l*31+1),u=Math.sin(h),f=Math.cos(h),p=.945+.049*Math.sin(l*91),g=l%5===0?16737063:15204115,x=[13535333,10642504,15907734,14130302][l%4],m=(v,w,T)=>[a+v*f+T*u,w*p-.04,c+T*f-v*u],_=1582135,y=2373200;d([[.81,0,-.02,.19,.13],[.91,0,-.02,.216,.155,_],[1.01,0,0,.235,.168,g],[1.07,0,0,.235,.17,14477805],[1.14,0,0,.234,.17,g],[1.185,0,0,.234,.17,12832980],[1.39,0,.015,.253,.159,g],[1.47,0,.015,.21,.134,g],[1.52,0,.025,.098,.105,y],[1.57,0,.028,.077,.081,_],[1.615,0,.066,.098,.11,x],[1.69,0,.042,.105,.127,x],[1.73,0,.042,.105,.122,n.setHex(x).multiplyScalar(.5).getHex()],[1.805,0,.027,.089,.1,_],[1.833,0,.025,0,0,y]]),i(m(-.078,1.736,.076),m(.078,1.736,.076),m(.063,1.716,.217),m(-.063,1.716,.217),y),i(m(-.023,1.676,.149),m(.023,1.676,.149),m(.005,1.65,.192),m(-.005,1.65,.192),x),i(m(-.012,.927,.136),m(.012,.927,.136),m(.012,1.5,.17),m(-.012,1.5,.17),_),i(m(.041,1.265,.16),m(.115,1.265,.16),m(.115,1.37,.16),m(.041,1.37,.16),[14411502,14411502,2714039,2714039]);for(let v of Fe){let w=.044*Math.sin(l*2.53)*v,T=v*(.156+.046*Math.cos(l));d([[0,T,.044+w,.08,.168],[.047,T,.044+w,.084,.162,5858419],[.1,T,-.021+w,.083,.086,725532],[.2,T,-.021+w,.08,.082,y],[.49,v*.125,.024+w,.085,.096,_],[.86,v*.103,-.015,.113,.126,y]]);let A=(l+(v===1?1:0))%3===0,R=v*(A?.105:.23),S=A?1.16:.91;d([[1.455,v*.18,.015,.045,.045],[1.385,v*.231,.016,.083,.092,y],[1.155,v*.266,.023+w,.07,.07,_],[S,v*(A?.14:.26),A?.214:.107,.061,.061,y],[S-.065,R,A?.253:.14,.044,.058,x],[S-.1,R,A?.252:.14,0,0,x]])}}}function j0(i){let t=El(i,"Arredi e panchine"),e=El(i,"Pannelli a bordo campo",J0()),n=El(i,"Reti",$0(),!0),{face:s}=t;K0(s);function r(a,c,h,u,f,p,g,x,m){let d=u/2,_=p/2,y=[a-d,c+f,h-_],v=[a+d,c+f,h-_],w=[a+d,c+f,h+_],T=[a-d,c+f,h+_];s(y,v,w,T,g);let A=[y,v,w,T];for(let R=0;R<4;R++){let S=A[R],M=A[(R+1)%4];s(S,M,[M[0],c,M[2]],[S[0],c,S[2]],[x,x,m,m])}}for(let[a,c,h,u]of Fh){let f=Math.hypot(h-a,u-c),p=(h-a)/f,g=(u-c)/f,x=(d,_,y)=>[a+p*d-g*y,_,c+g*d+p*y];e.face(x(f,.08,0),x(0,.08,0),x(0,.98,0),x(f,.98,0),null,[0,0,Math.round(f/24),1]),s(x(0,.08,.11),x(f,.08,.11),x(f,.98,.11),x(0,.98,.11),[725534,725534,2569286,2569286]),s(x(0,.98,0),x(f,.98,0),x(f,.98,.11),x(0,.98,.11),6583688);let m=Math.round(f/1.5);for(let d=0;d<m;d++){let _=(d+.5)*f/m;s(x(_-.036,.01,.78),x(_+.036,.01,.78),x(_+.036,.9,.11),x(_-.036,.9,.11),5596533),s(x(_-.4,.005,0),x(_+.4,.005,0),x(_+.4,.005,.88),x(_-.4,.005,.88),1318190),s(x(_-.3,.15,.12),x(_+.3,.15,.12),x(_+.3,.36,.12),x(_-.3,.36,.12),528156)}}for(let[a,c]of zh){r(a,.09,c,1.04,.61,.68,3424594,1516344,923173);for(let h of[.09,.51,.69])r(a,h,c,1.07,.025,.71,14409958,9544626,6517125);for(let h of Fe){r(a+h*.516,.09,c,.045,.61,.7,11911631,5730696,4084068);for(let u of Fe)r(a+h*.376,-.037,c+u*.225,.104,.126,.112,5135982,1516854,659227),r(a+h*.351,.443,c+u*.354,.07,.142,.019,9546172,12636125,4743284);r(a,.264,c+h*.352,.255,.105,.018,11123657,4411753,1119779)}}for(let[a,c]of Oh){r(a,1.03,c,.38,.32,.56,6189444,2305595,922662),r(a,1.08,c-Math.sign(c)*.34,.27,.23,.3,2571085,1450291,725530),r(a+.75,.035,c,.57,.39,.87,6582661,2637140,1516340),r(a+.75,.29,c,.59,.038,.89,12832730,10267580,7438489);for(let[h,u]of[[-.49,-.31],[.49,-.31],[0,.49]])s([a+h-.034,0,c+u],[a+h+.034,0,c+u],[a+.038,1.04,c],[a-.038,1.04,c],2306889)}for(let a of Fe){let c=12.5*a;r(-37.68,-.018,c,2.45,.16,14.6,2241610,3426657,1053987),r(-38.76,0,c,.13,.57,14.6,4350347,2442101,467267);let h=[[-38.81,.39],[-38.73,.67],[-38.56,.91],[-38.27,1.1],[-37.98,1.16],[-36.93,1.16],[-36.87,.98]],u=[669543,1071001,2264271,5945066,10212855,2125484,604009];for(let f=1;f<h.length;f++){let p=h[f-1],g=h[f];s([...p,c-7.3],[...p,c+7.3],[...g,c+7.3],[...g,c-7.3],[u[f-1],u[f-1],u[f],u[f]]);for(let x=-4;x<=4;x++){let m=c+x*1.82,d=([_,y],v)=>[_-.018,y+.02,m+v];s(d(p,-.033),d(p,.033),d(g,.033),d(g,-.033),14148587)}}for(let f=0;f<20;f++){let p=c-6.46+f*.68;r(-37.62,.12,p,.63,.07,.6,3772882,351402,467008),r(-37.92,.19,p,.18,.48,.54,9159919,1539016,1258602)}for(let f of Fe)r(-37.81,.1,c+7.25*f,1.76,.86,.055,9231359,4625598,2111574),r(-37.47,0,c+7.95*f,.76,.52,.47,15332341,2588122,2502248)}function o(a,c,h,u,f){for(let p=0;p<f.length;p++){let g=(x,m)=>[a+u*Math.cos(x*2*Me/f.length),m,c+u*Math.sin(x*2*Me/f.length)];s(g(p,0),g(p+1,0),g(p+1,h),g(p,h),f[p])}}let l=[16251903,14937845,12833507,13885678,15924223,16777215,16383231,16777215];for(let a of Fe){let c=52.5*a,h=54.59*a;for(let f of Fe){let p=f*3.72;o(p,c,2.56,.06,l),o(f*4.2,a*54.98,2.82,.048,[1004180,4567776,1400979,492735]),s([f*4.2,2.82,a*54.98],[f*4.2,2.79,a*54.98],[p,2.37,h],[p,2.39,h],11258082),r(p,.01,(c+h)/2,.06,.048,2.09,15133424,12834534,10729416),n.face([p,.05,c],[p,.05,h],[p,2.39,h],[p,2.46,c],null,[0,0,1.04,1.2]);let g=34*f;o(g,c,1.61,.028,[16776895,15393708,16383991,15657410]),s([g,1.6,c],[g-.23,1.58,c-.06],[g-.23,1.31,c-.09],[g,1.31,c],16774441),s([g-.23,1.58,c-.06],[g-.45,1.56,c+.05],[g-.45,1.28,c+.04],[g-.23,1.31,c-.09],16763904)}r(0,2.44,c,7.44,.12,.12,16777215,16777215,15266303),r(0,.01,h,7.44,.055,.066,15133425,13096687,10729160);let u=(c+h)*.5;n.face([-3.72,.04,h],[3.72,.04,h],[3.72,2.39,h],[-3.72,2.39,h],null,[0,0,3.72,1.2]),n.face([-3.72,2.39,h],[3.72,2.39,h],[3.72,2.31,u],[-3.72,2.31,u],null,[0,1.2,3.72,1.72]),n.face([-3.72,2.31,u],[3.72,2.31,u],[3.72,2.46,c],[-3.72,2.46,c],null,[0,1.72,3.72,2.24])}t.finish(),e.finish(),n.finish()}function Vh(){let i=new Se;i.name="Campo e pista di atletica";let t=typeof window<"u"&&(Math.min(window.innerWidth,window.innerHeight)<730||(navigator.deviceMemory||8)<=4),e=7943,n=()=>(e=1664525*e+1013904223>>>0,e/4294967296),s=Qs(128,128,1),r=s.createImageData(128,128);for(let _=0;_<r.data.length;_+=4){let y=n()*255;r.data[_]=r.data[_+1]=r.data[_+2]=y,r.data[_+3]=255}s.putImageData(r,0,0);let o=new le,l=[-3,0,0],a=[.5-3/136,.5],c=[];for(let _=0;_<128;_++){let y=_*Me/64,v=Math.cos(y),w=Math.sin(y),T=63*v*(1+.093*w*w)-3,A=100*w*(1+.062*v*v);l.push(T,0,A),a.push(.5+T/136,.5-A/216),c.push(0,1+(_+1)%128,_+1)}o.setIndex(c),o.setAttribute("position",new Bt(l,3)),o.setAttribute("uv",new Bt(a,2));let h=new ne(o,new ee({map:ta(Y0(s.canvas,t))}));h.name="Otto corsie",h.position.y=-.04,i.add(h);let u=new le,f=[-56,-54.4,-52.5,-50,-47,-44,-42.2,42.2,44,47,50,52.5,54.4,56];function p(_){return Math.sqrt((ui-.09)**2-Math.max(0,Math.abs(_)-Qo)**2)}let g=[],x=[],m=[];for(let _=0;_<f.length-1;_++){let y=f[_],v=f[_+1],w=_===0||_===f.length-2?5.85:p(y),T=_===0||_===f.length-2?5.85:p(v),A=g.length/3;for(let[R,S]of[[-w,y],[-T,v],[T,v],[w,y]])g.push(R,0,S),x.push(.5+R/74,.5-S/112);m.push(A,A+1,A+2,A,A+2,A+3)}u.setIndex(m),u.setAttribute("position",new Bt(g,3)),u.setAttribute("uv",new Bt(x,2));let d=new ne(u,new ee({map:ta(Z0(s.canvas,n,t),8)}));return d.name="Prato 105 \xD7 68 m",i.add(d),j0(i),i}var Al=Math.PI*2,Rl=i=>new Ot(i),Gh={side:he,vertexColors:!0};function ea(){let i=[],t=[],e=[],n=[];return{face(s,r,o,l,a,c=a,h=0,u=1){let f=i.length/3,p=Rl(a),g=Rl(c);for(let x of[s,r,o,l])i.push(x.x,x.y,x.z);for(let x of[p,p,g,g])t.push(x.r,x.g,x.b);n.push(h,0,u,0,u,1,h,1),e.push(f,f+1,f+2,f,f+2,f+3)},build(s){let r=new le;return r.setAttribute("position",new Bt(i,3)),r.setAttribute("color",new Bt(t,3)),r.setAttribute("uv",new Bt(n,2)),r.setIndex(e),new ne(r,s||new ee(Gh))}}}function Q0(){let i=document.createElement("canvas");i.width=2048,i.height=100;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,100);e.addColorStop(0,"#1c97ed"),e.addColorStop(.85,"#0e54ae"),e.addColorStop(1,"#0a2857"),t.fillStyle=e,t.fillRect(0,0,2048,100);for(let s=0;s<2048;s+=27)t.fillStyle=s%2?"#24bcef30":"#fff1",t.beginPath(),t.moveTo(s,0),t.lineTo(s+14,0),t.lineTo(s-24,100),t.lineTo(s-38,100),t.fill();t.fillStyle="#f8fcff",t.textAlign="center",t.font="italic 900 60px Arial",t.fillText("NAPOLI",315,73),t.fillText("NAPOLI",1330,73),t.font="bold 34px Arial",t.fillText("STADIO DIEGO ARMANDO MARADONA",810,64),t.fillText("FUORIGROTTA   \xB7   1959",1815,64);let n=new Re(i);return n.colorSpace=fe,n.wrapS=pn,n.anisotropy=4,n}function tg(i){let t=ea(),e=ea(),n=240;for(let r of[0,1]){let o=Dn[r],l=o.rows-1,a=(c,h,u,f)=>({...nn(r,h,c,u),y:f});for(let c=0;c<n;c++){let f=function(x,m,d,_,y,v,w){t.face(a(h,x,m,d),a(u,x,m,d),a(u,x,_,y),a(h,x,_,y),v,w)};var s=f;let h=c*Al/n,u=(c+1)*Al/n;for(let x=0;x<=l;x++){let m=o.y+x*o.step,d=-o.run/2,_=o.run/2+(r&&x===22?1.18:0);f(x,d,m,_+.015,m,x>15&&!r?4804706:5464177,2174529),f(x,d,m-o.step-.03,d,m,1254193,4215145)}let p=o.y+l*o.step;if(f(l,.3,p,9,p,6056317,2567484),f(l,8.5,p-3,8.5,p+(r?.1:3.3),1119518,593690),r){f(0,-.7,10.03,-.7,o.y,4478064,7576505),f(0,-.7,10.03,20,10.03,2766408,592915),f(0,-.72,o.y,-.32,o.y,8819612);let x=.87+.13*Math.cos(h*32);e.face(a(h,0,-.72,10.18),a(u,0,-.72,10.18),a(u,0,-.72,11.31),a(h,0,-.72,11.31),new Ot(x,x,x),16777215,-c/10,-(c+1)/10);for(let m of[.14,.43,.87])f(0,-.61,o.y+m,-.61,o.y+m+.036,1911607,10268093)}else{f(0,-.42,o.y,-2.36,o.y,5858675,8227993),f(0,-2.36,-.25,-2.36,o.y,2438212,5661555);for(let x of[.19,.76])f(0,-2.35,o.y+x,-2.35,o.y+x+.045,1319474,8557474);c%3===0&&f(l,5.1,p,5.1,10.02,1713465,331289),c%3===1&&f(l,3.8,9.91,4.14,9.91,16248225)}let g=r?-.61:-2.36;t.face(a(h,0,g,o.y),a(h+55e-5,0,g,o.y),a(h+55e-5,0,g,o.y+.9),a(h,0,g,o.y+.9),1055523,7571621)}}for(let r of Zn){if(r.special)continue;let o=r.tier,l=Dn[o],a=r.left;for(let c=r.first-1;c<r.last;c++){let h=l.run/2,u=.33/(l.z*Math.cos(a)**2+l.x*Math.sin(a)**2+c*l.run),f=l.y+c*l.step,p=(g,x,m)=>({...nn(o,c,a+g*u,x),y:m});t.face(p(-1,-h,f+.011),p(1,-h,f+.011),p(1,h,f+.011),p(-1,h,f+.011),8949912,6516868),t.face(p(-1,0,f),p(1,0,f),p(1,0,f+l.step/2),p(-1,0,f+l.step/2),3950161,10066064),t.face(p(-1,0,f+l.step/2),p(1,0,f+l.step/2),p(1,h,f+l.step/2),p(-1,h,f+l.step/2),11449526,7567483);for(let g of[-1,1])t.face(p(g*1,-h,f+.026),p(g*1.22,-h,f+.026),p(g*1.22,h,f+.026),p(g*1,h,f+.026),15381818)}}i.add(t.build(),e.build(new ee({...Gh,map:Q0()})))}function eg(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.font="bold 34px Arial",t.fillStyle="#192942",t.fillRect(0,0,i.width,i.height);for(let a=0;a<100;a++){let c=a%10*102.4,h=Math.floor(a/10)*51.2;t.fillStyle="#e7e9ec",t.fillRect(c+3,h+3,96,45),t.fillStyle="#152435",t.fillText(String(a),c+51,h+27);for(let u of[12,90])t.fillStyle="#767f87",t.beginPath(),t.arc(c+u,h+26,2.4,0,Al),t.fill()}let e=new Re(i);e.colorSpace=fe,e.anisotropy=4;let n=ea(),s=(a,c,h)=>({x:a,y:c,z:h});for(let a of[!0,!1]){let c=a?-.26:-.309,h=a?-.252:-.31,u=a?.058:-.058;n.face(s(-u,.739,c),s(u,.739,c),s(u,.794,h),s(-u,.794,h),16777215)}let r=new ee({map:e,side:he});r.onBeforeCompile=a=>{a.vertexShader=`attribute vec2 cell;
`+a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv=vMapUv*.1+cell;`)};let o=n.build(r).geometry;o.setAttribute("cell",new $e(new Float32Array(2600),2));let l=new Xe(o,r,1300);return l.frustumCulled=!1,l}function ng(i){i.material.onBeforeCompile=t=>{t.vertexShader=`varying vec3 seatCoord;
varying vec3 seatView;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
   seatCoord=position;
   seatView=(vec4(cameraPosition-instanceMatrix[3].xyz,0.)*instanceMatrix).xyz;`),t.fragmentShader=`varying vec3 seatCoord;
varying vec3 seatView;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec3 V=normalize(seatView-seatCoord);
   vec3 N=normalize(cross(dFdx(seatCoord),dFdy(seatCoord)));
   vec3 R=reflect(-V,N);
   float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);
   float gloss=pow(clamp(R.y,0.,1.),16.);
   float edge=smoothstep(.70,.86,seatCoord.y);
   diffuseColor.rgb=diffuseColor.rgb*(.62+.38*max(.0,N.y)+.22*edge)
     + vec3(.51,.76,1.)*(.105*rim+.28*gloss+.052*edge);
  `)}}function Hh(i){let t=ea(),e=(r,o,l)=>({x:r,y:o,z:l});if(i){let o=function([l,a,c],h,u){return e(h*c,a-.027*h*h,l+.062*h*h-(u?.037:0))};var s=o;let r=[[-.2,.31,.141],[-.242,.39,.188],[-.25,.57,.203],[-.267,.76,.213],[-.263,.815,.202],[-.23,.85,.153]];for(let l of[0,1])for(let a=0;a<r.length-1;a++){let c=l?[.24,.31,.53,.73,.85,.99]:[.24,.57,.84,.91,1,1],h=(u,f)=>new Ot(1,1,1).multiplyScalar(c[u]*(1-.31*f*f));for(let u=-1;u<.99;u+=.5){let f=(p,g)=>o(r[p],g,l);t.face(f(a,u),f(a,u+.5),f(a+1,u+.5),f(a+1,u),h(a,u),h(a+1,u)),a===4&&t.face(f(5,u),f(5,u+.5),o(r[5],u+.5,!l),o(r[5],u,!l),16777215)}for(let u of[-1,1])t.face(o(r[a],u,0),o(r[a+1],u,0),o(r[a+1],u,1),o(r[a],u,1),7963803)}t.face(e(-.207,.44,-.18),e(.207,.44,-.18),e(.207,.468,.165),e(-.207,.468,.165),9674670,16777215),t.face(e(-.207,.468,.165),e(.207,.468,.165),e(.184,.4,.19),e(-.184,.4,.19),13096936,7239041);for(let l of[-1,1])t.face(e(.184*l,.4,.19),e(.207*l,.468,.165),e(.207*l,.44,-.18),e(.184*l,.38,-.2),10464445,6650013);t.face(e(-.096,0,-.14),e(.096,0,-.14),e(.115,.43,-.12),e(-.115,.43,-.12),2569026,4607589),t.face(e(-.21,.01,-.34),e(.21,.01,-.34),e(.2,.01,.16),e(-.2,.01,.16),1318966,3752792)}else t.face(e(-.19,.28,-.18),e(.19,.28,-.18),e(.214,.846,-.25),e(-.214,.846,-.25),7309212,16777215),t.face(e(-.2,.43,-.17),e(.2,.43,-.17),e(.21,.46,.17),e(-.21,.46,.17),11712971,15397119);return t.build()}var ig=[480414,1403057,2129607,282009,1457014,2198996,1132419,5022687,14871798,15711299].map(Rl);function sg(){let i=document.createElement("canvas");i.width=640,i.height=64;let t=i.getContext("2d");t.font="italic 900 64px Arial",t.scale(620/t.measureText("NAPOLI").width,1.22),t.fillText("NAPOLI",0,50);let e=t.getImageData(0,0,640,64).data;return(n,s)=>Math.abs(n)<48&&s>=5&&s<=19&&e[4*(640*Math.floor((19-s)*4.2)+Math.floor((n+48)*6.66))+3]>128}function Wh(){let i=new Se;tg(i);let t=Hh(!0),e=Hh(!1);ng(t);let n=eg(),s=n.geometry.attributes.cell,r=new Xe(e.geometry,e.material,Zl),o=new Xe(t.geometry,t.material,1300);o.frustumCulled=r.frustumCulled=!1;let l=sg(),a=new Qt,c=new Ot,h=[],u=[],f=r.instanceMatrix.array,p=0,g=478;function x(){return g=Math.imul(g,1664525)+1013904223>>>0,g/4294967296}for(let y of Zn)if(!y.special)for(let v=y.first;v<=y.last;v++){let w=y.rows[v-y.first];for(let T=1;T<=w;T++){let A=Jn(y,v,T),{x:R,y:S,z:M,facing:D}=A,F=Math.min(1.13,Math.hypot(A.x-Jn(y,v,T+1).x,A.z-Jn(y,v,T+1).z)*2.02);a.makeRotationY(D).scale(new k(F,1,1)).setPosition(R,S,M),r.setMatrixAt(p,a);let P=x(),N=y.tier?.014+.3*(v/31)**2:.032+.16*(v/21)**3,B=P<N?8:P<N+.012+(v>24?.095:0)?9:Math.floor(x()*8);y.key==="d2"&&l(M,v)&&(B=8),c.copy(ig[B]).multiplyScalar((.72+x()*.31)*(.76+.24*Math.cos(A.angle*16)**2)*(y.tier?1.12-.43*(v/32)**4:Math.min(.95,1.26-.046*v))),r.setColorAt(p,c),u.push({x:R,y:S,z:M,num:T,facing:D,width:F,curve:/^[ab]/.test(y.key),letter:y.key==="d2"&&B===8,shade:y.tier?1.1-.3*(v/32)**4:Math.min(.94,1.12-.038*v)}),p++}}r.count=p,i.add(r,o,n);let m=f.slice(),d=y=>y*y;function _(y){let{x:v,y:w,z:T}=y;for(let A of h)f.set(m.subarray(A*16,A*16+16),A*16);h.length=0;for(let A=0;A<u.length;A++){let R=u[A];if(!(d(R.x-v)+d(R.y-w)+d(R.z-T)>110)){if(h.length>=1300)break;a.fromArray(m,A*16),o.setMatrixAt(h.length,a),n.setMatrixAt(h.length,a),s.setXY(h.length,R.num%10*.1,.9-Math.floor(R.num/10)*.1),r.getColorAt(A,c),o.setColorAt(h.length,c),f[A*16+13]=-100,h.push(A)}}n.count=o.count=h.length,s.needsUpdate=n.instanceMatrix.needsUpdate=!0,r.instanceMatrix.needsUpdate=o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0}return{group:i,update:_,seats:u,match(y){r.visible=!y,n.visible=!y}}}var me=(i,t,e)=>new k(i,t,e),oe=i=>new Ot(i),Xh=oe("#fff"),rg=me(0,1,0),ds=Math.PI*2,xn=(i,t)=>oe(i).multiplyScalar(t),Dt=6.9;function og(i,t,e){let n=i(1024,1024),s=(a,c,h,u,f)=>{n.fillStyle=a,n.fillRect(c,h,u,f)};function r(a,c,h,u){let f=n.createRadialGradient(a,c,0,a,c,h);f.addColorStop(0,u),f.addColorStop(1,"#ffb05000"),s(f,a-h,c-h,h*2,h*2)}s("#343a4b",0,0,1024,1024);for(let a=0;a<4;a++){let c=a%2*256,h=Math.floor(a/2)*256;s(["#48485a","#4c4a4b","#484956","#514d51"][a],c,h,256,256);for(let u=0;u<8;u++){let f=h+32*u;s("#1e2233",c,f,256,6);for(let p=0;p<8;p++){let g=c+p*32;s("#23293a",g+4,f+5,23,25);let x=e(),m=x<.16?"#ffbf6a":x<.23?"#fff5ce":x<.27?"#a1ceec":x<.36?"#99604c":"#11192b";s(m,g+6,f+7,18,18),x<.27&&r(g+16,f+15,24,"#ffad454a"),s("#121e33b0",g+15,f+7,1.6,18),a!==1&&s("#17172799",g+5,f+18,20,2)}a!==2&&(s("#85828c",c,f+28,256,2),s("#333a4f",c,f+30,256,2),s("#9c908d",c,f+21,256,1))}}for(let a=0;a<4;a++){let c=512+256*(a%2),h=256*Math.floor(a/2);s("#98909b",c,h,256,256),s("#3e455d",c+6,h+6,244,244),s(["#686475","#735956","#68636d","#615e60"][a],c+13,h+8,236,241);for(let u=0;u<20;u++){let f=c+18+e()*177,p=h+28+e()*169,g=10+e()*32,x=9+e()*20;s("#18263b6b",f-9,p+6,g+10,x),s("#49516a",f,p,g,x),s("#8b8893",f+1,p+1,g-2,x-5)}for(let u=0;u<18;u++)s("#20202e33",c+10,h+12+u*13,237,1)}let o=n.createLinearGradient(0,512,0,768);["#dceaff","#899dc0","#788ab0","#8c9bbb","#59677d"].forEach((a,c)=>o.addColorStop(c*.25,a)),s(o,0,512,512,256);for(let a=0;a<512;a+=8)s("#182d4e5e",a,512,1,256),s("#ffffff69",a+2,512,1,256);for(let a=512;a<768;a+=32)s("#0d1e3577",0,a,512,2),s("#f1f8ff70",0,a+2,512,1);s("#132c49",512,512,512,256);for(let a=0;a<4;a++)for(let c=0;c<12;c++){let h=512+c*42,u=512+a*64;s("#344964",h,u,40,62),s(a===0?"#99efff":a===1?"#207bce":a===2?"#ffdfb6":"#3e5b92",h+2,u+5,33,45),s("#00102177",h+4,u+12,32,38),s("#04182b",h+5,u+54,29,5);for(let f=2;f<49;f+=5)s("#283d576d",h,u+f,40,1.5)}s("#0d1e30",0,768,1024,128);for(let a=0;a<1024;a+=44){for(let c=0;c<5;c++)s("#436690",a,768+c*26,42,1);s("#52698d",a,768,2,128)}n.font="900 55px Arial, sans-serif",n.textAlign="center",n.shadowColor="#69dffa",n.shadowBlur=15,n.fillStyle="#edffff",n.fillText("STADIO DIEGO ARMANDO MARADONA",512,849,971),n.shadowBlur=0,s("#3299d0",0,773,1024,6),s("#3179bf",0,887,1024,6),s("#26283a",0,896,1024,128);for(let a=0;a<512;a+=5)s("#8495a930",a,896,1,127);for(let a=0;a<1024;a+=3)s("#d4a47b10",0,896+a/8,512,1);s("#1d2434",512,896,512,128);for(let a=0;a<3;a++){let c=905+39*a;for(let h=0;h<32;h++){let u=516+h*15;s("#646577",u,c,1,24),!(e()<.4)&&(s("#16162a",u+2,c,13,23),s(e()<.23?"#686777":e()<.44?"#2b2c37":"#454456",u+3,c+1,10,20),s("#141823",u+4,c+4,8,4),s("#141823",u+4,c+16,8,3))}r(536+a*174,c,70,"#e28c444f")}for(let a=0;a<1e4;a++)s("#fff2ba3a",e()*1024,e()*1024,1+e()*2,1);let l=t(n.canvas);return l.anisotropy=4,l}function ag(i,t){let e=[[-1.28,-7],[-.86,32],[-.5,65],[-.39,83],[-.29,135],[-.235,151],[-.208,163],[-.185,158],[-.14,165],[-.098,161],[-.066,153],[-.041,145],[-.026,150],[.013,190],[.059,219],[.067,217],[.078,220],[.1,214],[.115,199],[.145,185],[.193,143],[.28,106],[.31,90],[.39,75],[.5,54],[.9,30],[1.27,-7]];function n(r){let o=0;for(;o<e.length-1&&r>e[o+1][0];)o++;if(o>=e.length-1||r<-1.28)return 20;let[l,a]=e[o],[c,h]=e[o+1];return a+(h-a)*(r-l)/(c-l)}let s=["#605372","#544e6e","#444566","#33395a"];for(let r=0;r<4;r++){let o=1090-r*75,l=r===0?1024:472,a,c;for(let h=0;h<=l;h++){let u=h*ds/l-Math.PI,f=u-.53,p=35+20*Math.sin(u*7+r*4)+13*Math.cos(u*11+r*7)+9*Math.cos(u*16)+2.5*Math.sin(u*91),g=(r===0?Math.max(p*1.5,n(u)+12):p*.78+21-r*3)+t()*4,x=Math.min(1,Math.max(0,1-Math.abs(u)*1.25))*.27*(u+.13),m=r===0?x:0,d=me(o*Math.cos(f),g,o*Math.sin(f)),_=me(o*Math.cos(f+m),-12,o*Math.sin(f+m)),y=Math.sin(9*f+r*2)*.08,v=xn(s[r],.955+y+.017*t()),w=oe(s[r]).lerp(oe("#c49398"),[.41,.295,.185,.07][r]);a&&i.quad(a,c,_,d,v,w),a=d,c=_}}}function qh({batch:i,outer:t,tangent:e,canopy:n,drawing:s,texture:r,glowMap:o,board:l,tile:a,randomStream:c}){let h=c(493017),u=new Se;u.name="Fuorigrotta e il profilo del Vesuvio";let f=i(),p=i(),g=i(),{quad:x,beam:m}=f,d="#161a28",_="#2b3444",y="#ffdfb9",v="#ffba60",w=me(.57,0,.82),T=(L,O,U,W)=>l(g,L,w,rg,O,U,oe(W)),A=(L,O,U,W)=>l(g,L,me(1,0,0),me(0,0,1),O,U,oe(W)),R=(L,O,U,W,K,q)=>x(me(L,K,O),me(L+U,K,O),me(L+U,K,O+W),me(L,K,O+W),oe(q));function S(L,O,U,W,K,q,Q){let et=me(L,K,O),ht=me(L+U,K,O),ft=me(L+U,K,O+W),X=me(L,K,O+W),Y=et.clone().setY(K+q),st=ht.clone().setY(K+q),mt=ft.clone().setY(K+q),at=X.clone().setY(K+q);x(et,ht,st,Y,xn(Q,.52)),x(ht,ft,mt,st,xn(Q,.85)),x(ft,X,at,mt,xn(Q,.62)),x(X,et,Y,at,xn(Q,.38)),x(Y,st,mt,at,oe(Q))}ag(f,h);let M=128;for(let L=0;L<M;L++){let O=ds*L/M,U=ds*(L+1)/M,W=(q,Q,et,ht,ft,X)=>{let Y=t(O,q,Q),st=t(U,q,Q),mt=t(U,et,ht),at=t(O,et,ht);X?p.quad(st,Y,at,mt,oe(ft),oe(ft),X):x(Y,st,mt,at,oe(ft))},K=(q,Q,et,ht,ft)=>{let X=t(O,q,Q),Y=t(U,q,Q),st=t(U,et,ht),mt=t(O,et,ht);p.quad(X,Y,st,mt,oe(ft),oe(ft),a(0,896,512,128))};W(5,Dt-3,5,39.8,"#111a29"),W(6.7,Dt,6.7,31.2,"#adc7da",a(512,512,505,256)),W(6.7,31.2,6.7,41.4,"#586e8b",a(512,512,505,256));for(let q of[10.5,16.3,22.4,28.6,35,40.5])W(6.9,q,9,q,"#76809a"),W(9,q-.74,9,q,q===28.6?"#bdd9ea":"#526782"),W(9,q+.02,9,q+.24,q>26?"#208ed8":"#446b8b");if(W(7.7,40.8,7.7,42.15,"#a5b6d0"),W(6.3,42.05,7.8,42.05,"#879dbb"),m(t(O,8.3,Dt),t(O,8.5,41.9),.43,oe("#a7b3bd")),L%4===0){let q=t(O,9.3,Dt);m(q,t(O,10,41),1.25,oe("#7e8da5")),m(t(O,10,13),t(U,8.9,25),.42,oe("#92a4bc")),m(t(O,10,13),t(O-(U-O),8.9,25),.42,oe("#8999b0"));let Q=t(O,10.6,30);T(Q,10,28,"#238cfa"),T(t(O,10,12),11,9,y)}if(L%4===2){let q=t(O,10.4,29);T(q,11,22,"#1b75c3")}if(W(-1,Dt,19,Dt,"#283240"),K(19,Dt,37,Dt,"#eaeaff"),W(37,Dt,38,Dt+.12,"#666975"),W(38,Dt,42,Dt+.12,_),W(42,Dt,43,Dt,"#777177"),W(43,Dt,56,Dt,d),W(56,Dt,56.5,Dt,"#886d57"),W(56.5,Dt,60,Dt,_),W(60,Dt,390,Dt,"#1c2433"),W(390,Dt,870,Dt,"#2b3246"),L%8===0)W(56,Dt+.04,150,Dt+.04,d),m(t(O,56,Dt+.1),t(O,118,Dt+.1),.14,oe("#a29179"));else if(W(65,Dt+.05,84,Dt+.05,"#838da0",a(512+L%8*64,896,64,128)),W(88,Dt+.05,107,Dt+.05,"#a2a3ae",a(512+L%8*64,896,64,128)),L%4===2){let q=t(O,86,Dt+.4);T(q,8,6,v),A(q,39,39,"#c5722f")}if(W(49.5,Dt+.11,49.75,Dt+.11,"#746556"),L%2===0&&W(46.3,Dt+.1,46.54,Dt+.1,"#8f8577"),L%2===1)for(let q of[21,40]){let Q=t(O,q,Dt+.08),et=Q.clone().setY(Dt+7);m(Q,et,.11,oe("#586377"));let ht=q===40?v:"#bccfe2";T(et,6,6,ht),A(Q.clone().setY(Dt+.19),20,20,xn(ht,.53))}for(let q=0;q<4;q++){let Q=O+(U-O)*q/4,et=Q+(U-O)/4,ht=q%2?.16:.53,ft=q%2?.53:.16,X=(q%2?.68:1.04)*(.72+.16*Math.cos(2*O)+.11*h()),Y=xn("#edf7ff",X),st=n(Q,0,ht),mt=n(et,0,ft),at=n(et,1,ft),Tt=n(Q,1,ht);p.quad(st,mt,at,Tt,Y,Y,a(L%4*128+q*32,512,32,256)),q===0&&m(st,Tt,.15,oe("#596986"))}if(W(6.2,41.6,6.4,42.15,"#90a2bb"),L%4===0){let q=e(O,61,105),Q=(et,ht)=>n(O,et,.5+Math.sin(ht*Math.PI/6)*1.24).addScaledVector(q,(1.6+et*.52)*Math.cos(ht*Math.PI/6));for(let et=0;et<6;et++)x(Q(0,et),Q(0,et+1),Q(1,et+1),Q(1,et),xn("#a4d5ef",.22+.53*Math.sin(et*Math.PI/6)));for(let et=0;et<10;et++){let ht=et/10;m(Q(ht,0),Q(ht,2),.093,oe("#51638a")),m(Q(ht,2),Q(ht,4),.093,oe("#51638a")),m(Q(ht,4),Q(ht,6),.093,oe("#51638a"))}if(Math.abs(Math.cos(O))>.24){let et=n(O,-.008,.41);T(et,17,14,"#90caff"),A(et,30,17,"#90bfff")}}if(m(n(O,0,.1),n(U,0,.1),.26,oe("#cff6ff")),L%8===0)for(let q=0;q<6;q++){let Q=O+(U-O)*q*.15;m(t(Q,43.6,Dt+.17),t(Q,55,Dt+.17),.28,oe("#a4a8ae"))}if(h()>.36){let q=h()>.5?45:53,Q=e(O,145,192),et=t(O,q,Dt+.83),ht=et.clone().addScaledVector(Q,q===45?2:-2),ft=et.clone().addScaledVector(Q,q===45?-2:2);m(ht,ft,.88,oe(h()<.52?"#666d7c":"#343244")),T(ht,3,2,"#d9f0ff"),T(ft,4,2,"#ff4838")}}let D=2.65;for(let L=0;L<8;L++){let O=D-.254+L*.0635,U=O+.0635;p.quad(t(U,11,21),t(O,11,21),t(O,11,29),t(U,11,29),Xh,Xh,a((7-L)*128,768,128,128)),m(t(O,11.1,29),t(U,11.1,29),.14,oe("#64c4ef"))}function F(L,O,U,W,K,q){let Q=Dt+K,et=me(L,Dt,O),ht=me(L+U,Dt,O),ft=me(L+U,Dt,O+W),X=me(L,Dt,O+W),Y=et.clone().setY(Q),st=ht.clone().setY(Q),mt=ft.clone().setY(Q),at=X.clone().setY(Q),Tt=(.76+h()*.58)*(q?.62:1),se=xn("#9fb8d5",Tt),I=xn("#ffe5cb",Tt),qt=a(h()<.5?0:256,h()<.5?0:256,256,256),Pt=a(h()<.5?512:768,h()<.5?0:256,256,256);p.quad(et,ht,st,Y,se,se,qt),p.quad(ht,ft,mt,st,I,I,qt),p.quad(ft,X,at,mt,I,I,qt),p.quad(X,et,Y,at,se,se,qt),p.quad(Y,st,mt,at,se,I,Pt),q||(R(L-4,O+2,U+5,W+3,Dt+.12,"#0e1221"),S(L+3,O+3,U*.42,W*.35,Q-.2,1.4+h()*2,"#676479"),S(L+U*.66,O+W*.52,U*.16,W*.25,Q-.1,1.4,"#818497"),h()<.38&&T(me(L+4,Q+3,O+4),3,3,"#ea5449"))}function P(L,O,U){let W=me(L,Dt,O),K=me(L+U*.11,Dt+U+2,O),q=K.clone().setY(Dt+U-2.25);m(W,K,.23,oe("#1e202b")),R(L-U*.46,O-U*.13,U*.87,U*.5,Dt+.2,"#151c25");let Q=et=>me(L+Math.cos(et*ds/6)*U*.48,Dt+U-.75,O+Math.sin(et*ds/6)*U*.48);for(let et=0;et<6;et++)x(q,Q(et),K,Q(et+1),oe("#061821"),xn("#275058",.17+h()*.47))}for(let L=0;L<112;L++){if(L%6===0)continue;let O=t(L*ds/112+h()*.016,58+h()*4,Dt);P(O.x,O.z,5+h()*4)}for(let L=-11;L<=11;L++)for(let O=-11;O<=11;O++){let U=L*70,W=O*72;if(Math.hypot(U,W)>809||Math.hypot((Math.abs(U)-32)/166,(Math.abs(W)-31)/209)<1)continue;let K=Math.hypot(U,W)>430;R(U-32,W-32,64,64,Dt+.065,"#343644");let q=h()<.075;for(let Q=0;Q<(K?2:4);Q++){let et=U-28+Q%2*30,ht=W-29+Math.floor(Q/2)*31;if(q||h()<.16){if(!K)for(let ft=0;ft<5;ft++)P(et+h()*22,ht+h()*22,8+h()*3);continue}F(et,ht,17+11*h(),K?32+24*h():16+12*h(),7+h()*(K?19:28),K)}for(let Q=0;Q<(K?2:5);Q++){let et=me(U-35,Dt+1,W-32+Q*(K?33:14));Q%2===0&&(T(et,8,7,v),K||A(et.clone().setY(Dt+.25),25,25,"#ea7734"));let ht=me(U+28-Q*16,Dt+1,W+35);T(ht,7,5,h()<.44?"#ff6944":y)}}let N={side:he,vertexColors:!0,toneMapped:!1};u.add(f.finish(new ee({...N,fog:!1}),"Marciapiedi, alberi e rilievi")),u.add(p.finish(new ee({...N,map:og(s,r,h)}),"Copertura esterna, stadio e quartiere"));let B=g.finish(new ee({...N,transparent:!0,map:o(),fog:!1,blending:wi,depthWrite:!1}),"Illuminazione urbana");return B.material.forceSinglePass=!0,u.add(B),u}var Cl=Math.PI*2,Zh=32,Rn=Cl/Zh,_n=(i,t,e)=>new k(i,t,e),ir=_n(0,1,0),Jh=_n(-1,0,0),$h=(i,t,e,n)=>_n(Math.cos(i)*t,n,Math.sin(i)*e),te=(i,t,e)=>$h(i,104+t,144+t,e).addScaledVector(Jh,1.6),Ie=(i,t,e=0)=>$h(i,61+49*t,105+45*t,39.7+1.8*t+e).addScaledVector(Jh,1.6*t),tr=(i,t,e)=>_n(-Math.sin(i)*t,0,Math.cos(i)*e).normalize(),Cn=i=>new Ot(i),In=(i,t)=>i.clone().multiplyScalar(t);function na(){let i=[],t=[],e=[],n=[];function s(a,c,h=0,u=0){i.push(a.x,a.y,a.z),t.push(c.r,c.g,c.b),e.push(h,u)}function r(a,c,h,u,f,p=f,g=[0,0,1,1]){let x=i.length/3,[m,d,_,y]=g;s(a,f,m,d),s(c,p,_,d),s(h,p,_,y),s(u,f,m,y),n.push(x,x+1,x+2,x,x+2,x+3)}function o(a,c,h,u){let f=c.clone().sub(a).normalize(),p=_n().crossVectors(f,Math.abs(f.y)>.96?_n(0,0,1):ir).normalize().multiplyScalar(h),g=_n().crossVectors(p,f),x=g.clone().multiplyScalar(-.66),m=[g,x.clone().add(p),x.sub(p)],d=i.length/3;for(let _=0;_<3;_++){let y=In(u,_===0?1.26:_===1?.49:.22);s(a.clone().add(m[_]),y),s(c.clone().add(m[_]),y);let v=d+2*_,w=d+2*((_+1)%3);n.push(v,w,w+1,v,w+1,v+1)}}function l(a,c){let h=new le;h.setIndex(n),h.setAttribute("position",new Bt(i,3)),h.setAttribute("color",new Bt(t,3)),a.map&&h.setAttribute("uv",new Bt(e,2)),h.computeBoundingSphere();let u=new ne(h,a);return u.name=c,u}return{quad:r,beam:o,finish:l}}function sa(i){let t=new Re(i);return t.colorSpace=fe,t}function ra(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function ia(i){let t=i;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function lg(){let i=ra(512,128),t=ia(6285),e=Float32Array.from({length:4096},()=>t());function n(l,a){let c=Math.floor(l),h=Math.floor(a),u=l-c,f=a-h,p=u*u*(3-2*u),g=f*f*(3-2*f),x=(m,d)=>e[(m&63)+64*(d&63)];return((1-p)*x(c,h)+p*x(c+1,h))*(1-g)+((1-p)*x(c,h+1)+p*x(c+1,h+1))*g}let s=i.createImageData(512,128);for(let l=0;l<128;l++){let a=Math.max(0,1-l/107.5),c=Math.exp(-a*5.2);for(let h=0;h<512;h++){let u=Cl*h/512,f=Math.cos(u),p=Math.sin(u),g=Math.pow((1-f)*.5,2)*Math.exp(-((a-.046)**2)*172),x=0,m=.52;for(let v=1;v<=16;v*=2)x+=m*n((f*2+9*a)*v,(p*2+a*14)*v),m*=.53;let d=(x-.47)*Math.exp(-a*2),_=1.5*(t()-.5)+d*68,y=(l*512+h)*4;s.data[y]=5+c*38+g*203+_,s.data[y+1]=15+c*75+g*58+_,s.data[y+2]=36+c*120-g*12+_,s.data[y+3]=255}}i.putImageData(s,0,0);let r=sa(i.canvas),o=new ne(new Hs(1160,72,32,0,Cl,0,1.87),new ee({map:r,side:Ce,fog:!1,depthWrite:!1,toneMapped:!1}));return o.name="Cielo di Fuorigrotta",o.renderOrder=-2,o}function cg(){let i=ra(1024,1024),t=(u,f,p,g,x)=>{i.fillStyle=u,i.fillRect(f,p,g,x)},e=i.createLinearGradient(0,0,800,540);e.addColorStop(0,"#2ba6f6"),e.addColorStop(.42,"#0755af"),e.addColorStop(1,"#031d52"),t(e,0,0,1024,576),i.strokeStyle="#4ab9fc75",i.lineWidth=2;for(let u=0;u<24;u++)i.beginPath(),i.moveTo(-2,435+u*13),i.bezierCurveTo(420,583+u*13,580,80+u*20,1100,330+u*12),i.stroke();i.fillStyle="#f6fdff",i.textAlign="center",i.font="900 184px Arial, sans-serif",i.fillText("NAPOLI",512,338),i.font="700 31px Arial, sans-serif",i.fillText("STADIO DIEGO ARMANDO MARADONA",512,400);for(let u=0;u<576;u+=5)t("#09112d44",0,u,1024,1);let n="#d94340",s="#eee8d8",r="#2c559c",o="#229654",l="#f2bd34",a="#1d2535";[[o,s,n],[r,s,n],[a,l,n],[o,s,"#e4973d"],[r,l,n],[n,s,o],[s,r,n],[a,n,l],[n,s,r],[r,l],[r,s],[n,l,n],[n,s],[l,r,n],[n,s,n],[s,o,n]].forEach((u,f)=>{let p=f%8*128,g=576+Math.floor(f/8)*80;t(s,p,g,128,80);for(let x=0;x<u.length;x++)f<5?t(u[x],p+4+120*x/u.length,g+4,120/u.length,72):t(u[x],p+4,g+4+72*x/u.length,120,72/u.length)}),t("#33485e",0,736,1024,288);for(let u=0;u<5;u++)for(let f=0;f<4;f++){let p=28+53*f,g=764+55*u;t("#617891",p-24,g-25,48,50),t("#bbe7f8",p-20,g-20,40,40),t("#ffffff",p-17,g-18,34,36),t("#c4dbe8",p-23,g-1,46,2)}let h=ia(145);t("#415272",228,736,796,288);for(let u=228;u<1024;){let f=748+Math.floor(h()*139),p=28+Math.floor(h()*89);t(h()<.4?"#17233b":"#233250",u,f,p,288);for(let g=f+10;g<1024;g+=18)for(let x=u+6;x<u+p-8;x+=14)h()<.25&&t(h()<.75?"#edb681":"#a0c9dc",x,g,5+h()*3,5);u+=p}for(let u=736;u<1024;u+=75)t("#0c1a2e",228,u,796,8);for(let u=228;u<1024;u+=89)t("#0c1a2e",u,736,7,288);return sa(i.canvas)}function Yh(){let i=ra(256,256),t=i.createRadialGradient(128,128,0,128,128,128);for(let[e,n]of[[0,"#ffffff"],[.084,"#fbffffe6"],[.14,"#acddff9c"],[.22,"#95d4ff4e"],[.43,"#74bcff1c"],[.68,"#60a7ff0e"],[1,"#5892ff00"]])t.addColorStop(e,n);return i.fillStyle=t,i.fillRect(0,0,256,256),i.globalCompositeOperation="lighter",i.save(),i.translate(128,128),i.scale(1,.065),i.translate(-128,-128),i.globalAlpha=.35,i.fillRect(0,0,256,256),i.restore(),sa(i.canvas)}var er=(i,t,e,n)=>[(i+1)/1024,1-(t+n-1)/1024,(i+e-1)/1024,1-(t+1)/1024],nr=Cn("#ffffff");function qn(i,t,e,n,s,r,o,l){let a=(c,h)=>t.clone().addScaledVector(e,c*s*.5).addScaledVector(n,h*r*.5);i.quad(a(-1,-1),a(1,-1),a(1,1),a(-1,1),o,o,l)}function Kh(){let i=new Se;i.name="Copertura e terzo anello",i.add(lg());let t=na(),e=na(),n=na(),{quad:s,beam:r}=t,o=Cn("#111d2d"),l=Cn("#3f526a"),a=Cn("#677991"),c=Cn("#182a3e"),h=Cn("#445c77"),u=Cn("#748594"),f=ia(817);for(let m=0;m<Zh;m++){let d=Rn*m,_=d+Rn,y=tr(d,61,105),v=(R,S,M)=>{let D=R/8,F=tr(d,61+49*D,105+45*D);return Ie(d,D,M?-.3:-4.4-3.1*D).addScaledVector(F,S*(1.93+.37*D))};for(let R of[-1,1]){let S=te(d,5,0).addScaledVector(tr(d,109,149),R*2.35);r(S,v(8,R,!0),.68,l),r(S.clone().setY(26),v(6,R,!1),.46,a),r(v(0,R,!1),v(8,R,!1),.24,a),r(v(0,R,!0),v(8,R,!0),.22,l);for(let M=0;M<8;M++)r(v(M,R,!1),v(M,R,!0),.124,h),r(v(M,R,M%2===0),v(M+1,R,M%2!==0),.21,a),M>=5&&r(v(M,R,M%2===1),v(M+1,R,M%2===0),.11,l)}for(let R=0;R<=8;R++)r(v(R,-1,!1),v(R,1,!1),.155,h),R<8&&r(v(R,-1,!1),v(R+1,1,!1),.105,l);let w=16;for(let R=0;R<w;R++){let S=d+Rn*R/w,M=d+Rn*(R+1)/w,F=(L=>Ie(L,0,R%2?0:.37))(S),P=Ie(M,0,R%2?.37:0),N=(.74+f()*.32)*(R%2?1:.49)*(R<2||R>w-3?.53:1),B=In(c,N);s(F,P,Ie(M,1,R%2?.37:0),Ie(S,1,R%2?0:.37),B),s(F,P,Ie(M,0,-.32),Ie(S,0,-.32),In(u,N)),R%2===0&&r(Ie(M,0,-.18),Ie(M,1,-.18),.13,l)}for(let R=0;R<=8;R++){let S=R/8;if(r(Ie(d,S,-.38),Ie(_,S,-.38),.21,R===0?u:h),R%2===0){r(Ie(d,S,-1.34),Ie(_,S,-1.34),.115,a);for(let M=0;M<6;M++)r(Ie(d+Rn*M/6,S,M%2?-.4:-1.35),Ie(d+Rn*(M+1)/6,S,M%2?-1.35:-.4),.065,a)}}if(r(v(0,-1,!1),v(0,1,!0),.14,a),r(v(0,1,!1),v(0,-1,!0),.14,a),Math.abs(Math.cos(d))>.24){let R=_n(-y.z,0,y.x),S=_n(R.x*.46,.89,R.z*.46),M=Ie(d,0,-2.14).addScaledVector(R,1.33);qn(t,M,y,S,4.35,5.15,l);let D=M.clone().addScaledVector(R,.08);qn(e,D,y,S,4.16,4.94,nr,er(0,736,214,278));let F=In(Cn(m%3===0?"#e7f2ff":"#d6ecff"),.86+.29*f());qn(n,D.clone().addScaledVector(R,-.18),y,S,34,30,F),qn(n,D.clone().addScaledVector(R,.08),y,S,24,22,In(F,.37))}for(let R=0;R<6;R++){let S=d+R*Rn/6,M=S+Rn/6;for(let N=0;N<7;N++){let B=.79*N,L=27.55+.58*N;s(te(S,B,L),te(M,B,L),te(M,B+.79,L),te(S,B+.79,L),In(l,.5)),s(te(S,B,L),te(M,B,L),te(M,B,L-.58),te(S,B,L-.58),N===0?o:In(l,.68))}s(te(S,.04,26.99),te(M,.04,26.99),te(M,.04,21),te(S,.04,21),o);let D=m*6+R,F=(Math.imul(D,7)+Math.floor(m/3))%16,P=In(nr,.39+f()*.29);e.quad(te(S,.01,27.56),te(M,.01,27.56),te(M,.01,29.24),te(S,.01,29.24),P,P,er(F%8*128,576+Math.floor(F/8)*80,128,80)),r(te(S,0,29.29),te(M,0,29.29),.088,a),r(te(S,0,27.47),te(M,0,27.47),.1,h),r(te(S,0,27.5),te(S,0,29.3),.06,h),r(te(S,5.8,30.9),te(S,5.8,41.4),.16,l)}let T=er(228,736,796,288);m%3===0&&([T[0],T[2]]=[T[2],T[0]]),e.quad(te(d,6,30.5),te(_,6,30.5),te(_,6,41.6),te(d,6,41.6),In(nr,.28+.13*f()),In(nr,.31+.19*f()),T);let A=te(d,1.9,33.18);qn(t,A,y,ir,1.05,.48,Cn("#ffefd1")),qn(n,A.clone().addScaledVector(_n(-y.z,0,y.x),.1),y,ir,6.3,4.6,Cn("#ffe0a6")),r(A.clone().setY(33.42),v(7,1,!1),.125,l)}for(let m of[3.5*Rn,Math.PI+3.5*Rn]){let d=tr(m,104,144),_=te(m,-1.02,32.5);qn(t,_,d,ir,15.2,8.85,o);let y=_.clone().addScaledVector(_n(-d.z,0,d.x),.18);qn(e,y,d,ir,14.6,8.31,nr,er(0,0,1024,576));for(let v of[-1,1]){let w=_.clone().addScaledVector(d,v*7.54);r(w.clone().setY(27.5),w.clone().setY(37),.19,l)}}let p={side:he,vertexColors:!0,toneMapped:!1};i.add(t.finish(new ee(p),"Capriate, piloni e gradoni")),i.add(e.finish(new ee({...p,map:cg(),fog:!1}),"Maxischermi, bandiere e fari"));let g=n.finish(new ee({map:Yh(),vertexColors:!0,transparent:!0,blending:wi,depthWrite:!1,side:dn,fog:!1,toneMapped:!1}),"Diffusione dei fari");g.renderOrder=2,i.add(g);let x=qh({batch:na,outer:te,tangent:tr,canopy:Ie,drawing:ra,texture:sa,glowMap:Yh,board:qn,tile:er,randomStream:ia});return i.add(x),i.userData.exterior=x,i}var Il=["#0473b8","#1591ce","#103c77","#43bfff","#085189","#1162ad","#183150","#122133","#153663","#f2f4f3","#227aae","#11192a","#009cd8","#119ce4","#174a8b","#052240"],Qh=["#ae7457","#cf9774","#ebaf8b","#7b493a","#dda786","#ae7654","#efbb9c","#966243"],Pl=["#201b1a","#43332d","#2d2627","#19171c","#5b4132","#9a7957","#332e2e","#201d20","#746d68"],Dl="#f3f6f7",hg="#06132a",jh="#2394d7",ps=2*Math.PI;function oa(i){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}function Ll(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function tu(i){let t=new Re(i.canvas);return t.colorSpace=fe,t}function ug(){let i=Ll(1024,1024),t=oa(123);function e(s,r,...o){i.beginPath(),i.strokeStyle=s,i.lineWidth=r,i.lineCap="round",i.moveTo(o[0],o[1]);for(let l=2;l<o.length;l+=2)i.lineTo(o[l],o[l+1]);i.stroke()}function n(s,r,o,l,a){i.fillStyle=a,i.beginPath(),i.ellipse(s,r,o,l,0,0,ps),i.fill()}for(let s=0;s<64;s++){let r=Qh[s%8],o=s>55?Dl:Il[Math.floor(t()*Il.length)],l=s%9===1||s%6===0;i.save(),i.translate(s%8*128,Math.floor(s/8)*128);let a=i.createLinearGradient(0,40,0,118);a.addColorStop(0,o),a.addColorStop(.33,o),a.addColorStop(1,"#0c1826");for(let c of[-1,1]){let h=64+c*18;if(e(hg,16,64+9*c,78,64+12*c,120),l||t()>.85){let u=64+c*(l?40:32),f=13+t()*17;e(r,8,h,49,u,34,u+c*5,f),n(u+c*5,f,5,7,r),e(o,14,h-c*3,50,u-c*6,39)}else e(r,8,h,53,64+c*25,72,64+c*16,77),e(o,14,h-c*3,49,h+c*5,59)}i.fillStyle=a,i.beginPath(),i.moveTo(44,88),i.lineTo(41,49),i.quadraticCurveTo(64,35,87,49),i.lineTo(83,88),i.fill(),e("rgba(250,255,255,.52)",3,44,48,58,43,72,43,84,48),e("#0b112c55",5,46,57,48,84),e(r,13,64,39,64,44),n(64,31,11,14,r),n(64,24,12,8,Pl[s%9]),t()<.5&&n(64,29,11,10,Pl[s%9]),s%3===0&&(e(Dl,5,49,44,64,50,80,44),e(jh,5,62,50,74,72)),s%8===2&&e(jh,8,55,22,78,23),i.restore()}return tu(i)}function fg(i){let t=i.length,e=oa(4269),n=new Ws;n.copy(new Vn(1,1)),n.instanceCount=t;let s=new Float32Array(t*4),r=new Float32Array(t*4);for(let h=0;h<t;h++){let u=i[h],f=(u.curve?1.62:1.38)+.18*(e()-.5);s.set([u.x,u.y,u.z,f],4*h);let p=u.letter?56+Math.floor(e()*8):Math.floor(e()*56);r.set([p,e()*ps,u.shade*(.73+.32*e()),u.width],h*4)}n.setAttribute("anchor",new $e(s,4)),n.setAttribute("info",new $e(r,4));let o=ug(),l={atlas:{value:o},clock:{value:0},energy:{value:0},seat:{value:new k}},a=new We({uniforms:l,vertexShader:`
  attribute vec4 anchor,info;
  uniform vec3 seat;
  uniform float clock,energy;
  varying vec2 coord;
  varying float shade;
  void main(){
   vec3 base=anchor.xyz;
   if((distance(base,seat)<5.4&&distance(cameraPosition,seat)<24.)||distance(base,cameraPosition)<.82){
    gl_Position=vec4(3.,3.,3.,1.);
    return;
   }
   vec3 right=vec3(viewMatrix[0].x,0.,viewMatrix[2].x);
   float swing=sin(clock*3.1+info.y);
   float wave=sin(clock*5.9+info.y*.5+dot(base.xz,vec2(.082,.035)));
   float bob=wave*(.044+.104*energy)+swing*.031;
   base+=right*((uv.x-.5)*1.17*info.w+uv.y*(swing*.035+energy*wave*.065));
   base.y+=uv.y*(anchor.w*1.17+bob);
   gl_Position=projectionMatrix*viewMatrix*vec4(base,1.);
   shade=info.z+.06*wave;
   coord=(uv*.99+.005+vec2(mod(info.x,8.),7.-floor(info.x/8.)))*.125;
  }`,fragmentShader:`
  varying vec2 coord;
  varying float shade;
  uniform sampler2D atlas;
  void main(){
   vec4 c=texture2D(atlas,coord);
   if(c.a<.36) discard;
   gl_FragColor=vec4(c.rgb*shade+vec3(.008,.015,.029),1.);
   #include <colorspace_fragment>
  }`});a.map=o;let c=new ne(n,a);return c.frustumCulled=!1,c.name="Pubblico sugli spalti",{mesh:c,uniforms:l}}function dg(i){let t=[],e=[],n=[],s=[],r=[];function o(c,h,u=10){let f=t.length/3;for(let p=0;p<h.length;p++){let[g,x,m,d=0,_=0]=h[p],y=h[Math.max(0,p-1)],v=h[Math.min(h.length-1,p+1)];for(let w=0;w<=u;w++){let T=w/u,A=Math.sin(T*ps),R=Math.cos(T*ps),S=(y[1]-v[1])/Math.max(.001,v[0]-y[0]);t.push(_+x*A,g,d+m*R),e.push(A*.84,S,R),n.push(c),s.push(T,(g-.56)/.44);let M=f+p*(u+1)+w;w&&p&&r.push(M-u-2,M-u-1,M,M-u-2,M,M-1)}}}o(0,[[.41,.148,.11,-.04],[.52,.194,.116,-.032],[.62,.17,.128,-.045],[.735,.174,.128,-.032],[.86,.207,.12,-.023],[.905,.203,.104,-.01],[.956,.145,.081,.005],[.977,.074,.069,.011]],16),o(1,[[.898,.075,.075],[1.074,.069,.071,.032]]),o(2,[[.995,.04,.034,.084],[1.027,.073,.085,.039],[1.074,.093,.104,.028],[1.129,.097,.109,.024],[1.176,.087,.086,.016],[1.21,.034,.047,.018]],12),o(3,[[i===1?.976:i===2?1.109:1.063,.083,.073,-.018],[1.113,.104,.112,.004],[1.166,.106,.113,.018],[1.204,.085,.088,.014],[1.225,.05,.058,.018],[1.232,0,0,.025]],12);for(let c of[-1,1]){let h=c*.202;o(2,[[1.043,.006,.008,.02,c*.092],[1.071,.012,.02,.02,c*.094],[1.1,.009,.017,.024,c*.094],[1.103,.002,.006,.02,c*.092]],6),o(7,[[.695,.055,.064,.03,h],[.8,.061,.071,-.014,h],[.88,.059,.067,-.017,h*.94],[.922,.033,.059,-.012,h*.89],[.93,0,0,-.01,h*.84]],8),o(2,[[.565,.04,.04,.105,h],[.62,.048,.04,.061,h],[.725,.048,.05,.016,h]],7),o(5,[[.13,.062,.059,.225,c*.106],[.396,.072,.089,.23,c*.106],[.473,.09,.13,.159,c*.096],[.53,.077,.19,.09,c*.086],[.562,.018,.12,.02,c*.072]],8),o(5,[[.035,.051,.096,.285,c*.106],[.089,.066,.132,.276,c*.106],[.148,.063,.071,.23,c*.106]],8),o(4,[[.694,.059,.07,.03,h],[.715,.061,.072,.025,h]],8)}o(2,[[1.046,.012,.012,.132],[1.067,.016,.018,.137],[1.112,.004,.004,.13]],6),o(4,[[.942,.115,.086,.004],[.961,.11,.086,.004],[.972,.086,.086,.005]],14),i===2&&(o(6,[[1.126,.113,.115,.016],[1.172,.11,.119,.021],[1.222,.085,.09,.029],[1.236,0,0,.023]],12),o(6,[[1.13,.103,.096,.094],[1.148,.11,.105,.094]],10));let a=new le;for(let[c,h,u]of[["position",t,3],["normal",e,3],["part",n,1],["uv",s,2]])a.setAttribute(c,new Bt(h,u));return a.setIndex(r),a}function pg(){let i=Ll(1024,512);i.textAlign="center",i.fillStyle="white";for(let t=0;t<8;t++){i.font="bold 30px Arial";let e=t%4*256+128,n=Math.floor(t/4)*256;i.fillText("NAPOLI",e,n+56),i.font="900 147px Arial",i.fillText(["10","19","8","99","7","11","24","26"][t],e,n+189)}return tu(i)}function mg(){let i=Ll(512,512),t=oa(45),e=i.createImageData(512,512);for(let s=0;s<512;s++)for(let r=0;r<512;r++){let o=4*(s*512+r);e.data[o]=60+90*t()+31*Math.cos((r+s*2)*ps/4),e.data[o+1]=60+90*t(),e.data[o+2]=60+90*t(),e.data[o+3]=255}i.putImageData(e,0,0);for(let s=0;s<7200;s++){let r=t()*512,o=t()*512;i.strokeStyle=s%3?"#3b3d3f66":"#f6dccd83",i.beginPath(),i.moveTo(r,o),i.quadraticCurveTo(r+2*Math.cos(r),o+5,r-9*Math.cos(r*.037+o*.014),o+12+13*t()),i.stroke()}let n=new Re(i.canvas);return n.wrapS=n.wrapT=pn,n}function gg(){let i=mg(),t=pg(),e={weave:{value:i},atlas:{value:t},clock:{value:0},energy:{value:0}},n=new We({uniforms:e,side:he,vertexShader:`
  attribute float part;
  attribute vec4 jersey,complexion,mane;
  uniform float clock,energy;
  varying vec3 pigment;
   varying vec3 regional;
   varying float bias;
  varying vec3 surface;
  varying vec2 stamp;
  varying float printMask;
  varying vec3 ink;
  void main(){
   vec3 p=position;
   vec3 n=normal;
   float t=clock*2.7+complexion.w;
   float sway=sin(t)*.5+cos(t*1.85+1.)*.22;
   float lift=smoothstep(.35,1.2,p.y);
   p.x+=sway*lift*(.017+.027*energy);
   p.y+=sin(t*1.36)*lift*(.008+.015*energy);
   p.z+=lift*(.032+sin(.62*t)*.025);
   if(part==3.||part==6.||part==2.&&position.y>.99){
    float angle=.32*sin(t*.64)+.11*sway;
    mat2 head=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
    p.xz=head*p.xz;
    n.xz=head*n.xz;
   }
   vec4 world=instanceMatrix*vec4(p,1.);
   regional=position;bias=complexion.w;
   gl_Position=projectionMatrix*viewMatrix*world;
   vec3 light=normalize(vec3(.18,.89,.28));
   vec3 normalView=normalize(mat3(instanceMatrix)*n);
   float lambert=.48+.50*dot(light,normalView);
   ink=jersey.r>.5?vec3(.014,.138,.37):vec3(.92,.97,1.);
   vec3 c=jersey.rgb;
   if(part==7.&&p.y<.741)c*=.58;
   if(part==4.&&sin(complexion.w*4.)>.4)c=vec3(.04,.31,.74);
   if(part==1.||part==2.)c=complexion.rgb;
   if(part==3.)c=mane.rgb;
   if(part==4.)c=ink;
   if(part==5.)c=vec3(.021,.034,.07);
   float ao=smoothstep(.25,1.1,p.y);
   if(part==0.)lambert+=.055*sin(p.x*115.+p.y*6.)*(1.-smoothstep(.82,.88,p.y));
   pigment=c*max(.21,lambert)*(.27+.78*ao);
   float rim=pow(1.-abs(dot(normalView,normalize(cameraPosition-world.xyz))),3.);
   pigment+=vec3(.17,.28,.44)*(.23*rim+.27*max(0.,normalView.y));
   if(part==3.)pigment*=vec3(.57,.48,.44);
   printMask=(part==0.&&jersey.w>=0.)?1.:0.;
   stamp=vec2((uv.x-.5)*4.+.5,uv.y);
   surface=vec3(mod(jersey.w,4.),1.-floor(jersey.w/4.),part);
  }`,fragmentShader:`
   varying vec3 pigment;
   varying vec3 regional;
   varying float bias;
   varying vec3 ink;
   varying vec3 surface;
   varying vec2 stamp;
   varying float printMask;
   uniform sampler2D atlas;
   uniform sampler2D weave;
   void main(){
    vec3 col=pigment;
    float part=surface.z;
    vec3 p=regional;
    vec2 cloth=vec2(2.56*stamp.x+.3*bias,p.y*3.);
    vec3 grain=texture2D(weave,cloth).rgb;
    if(part==3.){
     vec2 hairUV=vec2(stamp.x*1.35+.3*bias,p.y*3.1);
     float n=texture2D(weave,hairUV).r;
     float lines=texture2D(weave,hairUV*vec2(3.9,.75)).r;
     col*=.36+.84*n+.72*lines;
    }else if(part==0.||part==7.||part==6.){
     col*=.86+grain.g*.25;
     float bar=sin(stamp.x*38.-p.y*7.+sin(p.y*44.+stamp.x*42.)*.52);
     col*=.93+bar*.103;
     if(cos(bias*5.)>.36&&part==0.&&p.y>.73&&p.y<.799)
       col=mix(col,ink,.43);
     if(part==7.&&p.y<.745)col=mix(col,ink,.62);
    }else if(part==2.&&p.z>.088&&p.y>1.){
     vec2 face=vec2(abs(p.x),p.y);
     float iris=1.-smoothstep(.002,.006,distance(face,vec2(.043,1.091)));
     float brow=1.-smoothstep(.002,.005,length((face-vec2(.043,1.108))*vec2(.2,1.)));
     float mouth=1.-smoothstep(.002,.004,length((face-vec2(0.,1.036))*vec2(.15,1.)));
     col*=1.-iris*.94-brow*.8-mouth*.73;
    }
    if(printMask>.9&&stamp.x>.0&&stamp.x<1.&&stamp.y>0.&&stamp.y<1.){
     float a=texture2D(atlas,(stamp+surface.xy)*vec2(.25,.5)).a;
     col=mix(col,ink*.6,a*.92);
    }
    col*=.79+.2*smoothstep(.55,1.23,p.y);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`});n.map=t,n.detailMap=i;let s=[0,1,2].map(c=>{let h=dg(c);for(let f of["jersey","complexion","mane"])h.setAttribute(f,new $e(new Float32Array(4*320),4));let u=new Xe(h,n,320);return u.count=0,u.frustumCulled=!1,u.name="Tifosi vicini",u}),r=new Ot,o=new Qt,l=new k;function a(c,h,u){if(u<.4)return;let f=oa((h+9)*719),p=v=>v[Math.floor(f()*v.length)],g=f(),x=s[g<.65?0:g<.84?1:2],m=x.count++,d=x.geometry.attributes;r.set(c.letter?Dl:p(Il)),d.jersey.setXYZW(m,r.r,r.g,r.b,f()>.31?Math.floor(f()*8):-1),r.set(p(Qh)),d.complexion.setXYZW(m,r.r,r.g,r.b,f()*ps),r.set(p(Pl)),d.mane.setXYZW(m,r.r,r.g,r.b,0);let _=Math.min(1.055,c.width)*(.845+f()*.135),y=.926+f()*.094+(c.curve?.28:.12)*Ks.smoothstep(u,2.1,6.6);o.makeRotationY(c.facing+(f()-.5)*.49).scale(l.set(_,y,_)).setPosition(c.x,c.y,c.z),x.setMatrixAt(m,o)}return{meshes:s,add:a,uniforms:e}}function eu(i){let t=new Se,e=fg(i),n=gg();t.add(e.mesh,...n.meshes);function s(o){e.uniforms.seat.value.copy(o);for(let l of n.meshes)l.count=0;for(let l=0;l<i.length;l++){let a=i[l],c=a.x-o.x,h=a.y-o.y,u=a.z-o.z;c*c+h*h+u*u<5.4*5.4&&n.add(a,l,Math.hypot(c,u))}for(let l of n.meshes){l.instanceMatrix.needsUpdate=!0;for(let a of["jersey","complexion","mane"])l.geometry.attributes[a].needsUpdate=!0}}function r(o,l,a){e.uniforms.clock.value=n.uniforms.clock.value=o,e.uniforms.energy.value=n.uniforms.energy.value=a;for(let c of n.meshes)c.visible=e.uniforms.seat.value.distanceTo(l)<24}return{group:t,update:r,updateSeat:s}}var ke=Math.PI,fi="#071e41",vn="#0877cf",yn="#23bdff",be="#f5fbff",xg=["CURVA A","CURVA B","FORZA NAPOLI","AVANTI NAPOLI","FEDE AZZURRA","DIEGO VIVE","PARTENOPE","UNICO AMORE","FIGLI DEL VESUVIO","NAPOLI 1926","NAPOLI NEL CUORE","FORZA AZZURRI"];function _g(){let i=document.createElement("canvas");i.width=i.height=2048;let t=i.getContext("2d"),e=(a,c,h,u,f)=>{t.fillStyle=a,t.fillRect(c,h,u,f)},n=(a,c)=>{t.fillStyle=a,t.beginPath();for(let[h,u]of c)t.lineTo(h,u);t.closePath(),t.fill()},s=(a,c,h,u,f,p,g="italic 900",x="Arial")=>{t.save(),t.font=g+" "+f+"px "+x,t.textAlign="center",t.textBaseline="middle",t.translate(c,h),t.scale(u/t.measureText(a).width,1),t.fillStyle=p,t.fillText(a,0,f*.065),t.restore()};function r(a,c,h,u){t.beginPath(),t.arc(a,c,h,0,2*ke),t.fillStyle=u,t.fill()}function o(a,c,h,u){r(a,160,c+6,h),r(a,160,c,u),r(a,160,c-7,h),r(a,160,c-11,u),s("N",a,160,c*1.27,c*1.67,h,"bold","Georgia,serif")}for(let a=0;a<16;a++){if(t.save(),t.translate(a%4*512,Math.floor(a/4)*320),t.beginPath(),t.rect(0,0,512,320),t.clip(),e([yn,vn,fi,be][a%4],0,0,512,320),a===0||a===6||a===9||a===11){let c=a===6?4:8;for(let h=0;h<c;h++)for(let u=0;u<c*.75;u++)(h+u)%2===0&&e(a===11?yn:be,512*h/c,320*u/(c*.75),512/c,320/(c*.75));a===9&&o(256,126,be,vn)}else if(a===2||a===8||a===15)e(a===15?yn:be,0,76,512,168),e(a===15?be:vn,0,87,512,146),s(a===8?"1926":"NAPOLI",256,160,a===8?345:468,145,a===15?fi:be);else if(a===3||a===7||a===12){let c=a===12?be:yn;for(let h=0;h<7;h++)a===7?n(h%2?be:yn,[[h*128-320,0],[h*128-192,0],[h*128+128,320],[h*128,320]]):h%2===0&&e(c,0,h*46,512,46)}else if(a===5||a===10)e(a===5?yn:vn,0,0,512,320),e(be,15,0,15,320),e(be,482,0,15,320),s(a===5?"10":"1926",256,170,388,302,be,"900");else if(a===14)e(vn,0,0,512,320),r(280,152,132,be),n(fi,[[0,190],[126,143],[184,90],[221,103],[251,77],[288,54],[325,64],[399,134],[512,180],[512,320],[0,320]]),s("NAPOLI",256,234,440,121,be);else{if(a===13)for(let c=0;c<16;c++){let h=u=>[256+400*Math.cos(u*ke/8),160+400*Math.sin(u*ke/8)];n("#0569ab",[[256,160],h(c),h(c+.5)])}o(256,132,a===4?vn:be,a===4?be:a===1?vn:fi)}t.strokeStyle="#013c6e8c",t.lineWidth=3,t.strokeRect(5,5,502,310),e("#fff5",8,7,5,310),t.restore()}xg.forEach((a,c)=>{t.save(),t.translate(c%2*1024,1280+Math.floor(c/2)*120);let h=[fi,fi,vn,be,yn,fi][c%6],u=h===be?vn:be;e(h,0,0,1024,120);for(let f of[5,109])e(c<2?yn:u,0,f,1024,5);for(let f of[18,923])for(let p=0;p<4;p++)for(let g=0;g<4;g++)(p+g)%2===0&&e(c<2?yn:u,f+p*21,18+g*21,21,21);s(a,512,59,778,107,u,c%3===0?"italic 900":"900"),t.restore()});for(let a=0;a<4;a++){let c=a*512,h=[be,vn,be,fi][a],u=[vn,be,yn,yn][a];e(u,c,2e3,512,48),e(h,c,2e3,512,4),e(h,c,2044,512,4);for(let f of[12,37,464,489])e(h,c+f,2e3,11,48);s("NAPOLI",c+256,2023,320,46,h)}let l=new Re(i);return l.colorSpace=fe,l.anisotropy=4,l}function vg(i){let t=[],e=[],n=[],s=[];function r(a,c,h,u){let f=nn(a,0,c),p=nn(a,0,c+.001),g=h*.001/Math.hypot(p.x-f.x,p.z-f.z),x=Math.ceil(h*2.7),m=a?12.04:1.55,d=a?10.04:.1,_=u%2*1024,y=1280+Math.floor(u/2)*120;for(let v=0;v<=x;v++){let w=v/x,T=c+(w-.5)*g,A=t.length/3,R=Math.sin(h*w*4.08+u)*.047+Math.sin(h*w*1.46)*.064;for(let S=0;S<2;S++){let M=nn(a,0,T,(a?-.94:-2.57)+R*(1.3-S*.8));t.push(M.x,(S?m:d)-.064*Math.abs(Math.sin(w*6*ke))+R*.4,M.z);let D=(.76+.15*Math.cos(h*w*4.08+u)+.13*Math.sin(h*w*1.46))*(S?1.12:.9);n.push(D,D,D),e.push((_+3+1018*w)/2048,1-(y+117-S*114)/2048)}v&&s.push(A-2,A,A+1,A-2,A+1,A-1)}}for(let a of[0,1]){let c=(.5+a)*ke;r(1,c,26,a);for(let h of[-1,1])r(1,c+h*.293,16,h<0?5+a:8+a),r(1,c+h*.56,21,h<0?10-a:4-a),r(0,c+h*.126,12,h<0?7+a:3+a),r(0,c+h*.378,14,h<0?4+a:10-a),r(0,c+h*.6,13,h<0?2+a:6+a)}for(let a of[-1,1])r(1,a*.49,16,a<0?4:7),r(0,a*.38,14,a<0?5:3),r(0,a*.144,15,a<0?10:11);r(1,0,24,2),r(1,ke+.535,17,6),r(1,ke-.229,18,8),r(1,ke+.132,22,10);let o=new le;o.setAttribute("position",new Bt(t,3)),o.setAttribute("color",new Bt(n,3)),o.setAttribute("uv",new Bt(e,2)),o.setIndex(s);let l=new ne(o,new ee({map:i,side:he,vertexColors:!0}));return l.name="Striscioni sulle balaustre",l}var yg=`
 attribute vec4 spec;
 attribute float part;
 uniform vec3 observer;
 uniform float seconds;
 uniform float energy;
 varying vec3 fabric;
 varying float shade;
 varying float plain;
 float sizeHere(float margin) {
  vec3 delta=observer-instanceMatrix[3].xyz;
  float d=length(delta);
  float nearEye=smoothstep(margin,margin+6.0,d);
  float front=dot(delta.xz,instanceMatrix[2].xz);
  return nearEye*max(smoothstep(0.0,12.0,front),smoothstep(27.5,43.0,observer.y));
 }
`,Mg=`
 float width=spec.x,side=spec.y,phase=spec.z,id=spec.w;
 float u=position.x,v=position.y;
 float t=seconds*(2.5+.49*sin(phase))+phase;
 float swing=(.148+.188*energy)*sin(t)+.083*sin(.54*t+phase);
 float top=1.28+width*.93;
 float y=part>.5?v*(top+.08):top-(1.-v)*width*.61;
 float x=position.x,z=position.z;
 float vis=sizeHere(7.5+width*1.76);
 shade=.91;
 plain=part;
 if(part<.5) {
  float roll=9.6*u-2.52*t+1.23*v+.55*sin(v*4.+t);
  float smallFold=roll*1.85+1.8*v+t;
  float gust=sin(1.23*t+phase);
  float pull=sin(roll)+.32*sin(smallFold);
  float twist=.22*gust+.33*sin(t-.7)*energy+.28*cos(phase);
  x=side*width*u*(.965-.41*twist*twist);
  y+=width*u*(.048*pull-.091*u+.046*gust);
  z=width*(twist*u+.119*pull*(.33+.67*u)*smoothstep(0.,.26,u));
  shade=.83+.13*sin(roll)+.095*cos(smallFold)+.09*v;
 }else shade=.55+.19*v;
 float bend=sin(swing),lift=cos(swing);
 vec3 transformed=vec3(x*lift-y*bend,x*bend+y*lift,z+.14*y*sin(.93*t));
 transformed*=vis;
 fabric=transformed;
 float s=side<0.?1.-u:u;
 vMapUv=vec2(4.+mod(id,4.)*512.+s*504.,2048.-floor(id/4.)*320.-316.+312.*v)/2048.;
`,Sg=`
 float signX=sign(position.x-.5);
 float h=.615+.115*energy+.06*sin(seconds*4.+spec.z)+.058*energy*sin(seconds*4.8+spec.w);
 float dip=.046*cos(position.x*6.283)+.045*sin(spec.z+seconds*2.7)*signX;
 float y=h+dip+.181*position.y;
 if(part>.5)y=(h+.16)*position.y;
 vec3 transformed=vec3((position.x-.5)*spec.x,y,.21+.042*cos(5.4*position.x+spec.z+seconds*3.));
 transformed*=sizeHere(9.);
 shade=.83+.11*cos(position.x*14.+seconds*3.+spec.z);
 plain=part;
 fabric=transformed;
 vMapUv=vec2(4.+spec.w*512.+504.*position.x,3.+42.*position.y)/2048.;
`,bg=`
 varying vec3 fabric;
 varying float shade;
 varying float plain;
`;function nu(i,t,e,n){let s=[],r=[],o=[],l=typeof matchMedia=="function"&&matchMedia("(pointer:coarse)").matches,a=n?l?3:5:l?11:14,c=n?1:l?5:7;for(let m=0;m<=c;m++)for(let d=0;d<=a;d++){let _=r.length;s.push(d/a,m/c,0),r.push(0),d&&m&&o.push(_-a-2,_-a-1,_,_-a-2,_,_-1)}function h(m,d,_){let y=r.length;s.push(m-_,0,0,m+_,0,0,d+_,1,0,d-_,1,0),r.push(1,1,1,1),o.push(y,y+1,y+2,y,y+2,y+3)}n?(h(.3,.13,.047),h(.7,.87,.047)):h(0,0,.026);let u=new le;u.setAttribute("position",new Bt(s,3)),u.setAttribute("part",new Bt(r,1)),u.setIndex(o);let f=new $e(new Float32Array(e.length*4),4);u.setAttribute("spec",f);let p=new ee({map:i,side:he});p.customProgramCacheKey=()=>n?"sciarpe":"bandiere",p.onBeforeCompile=m=>{Object.assign(m.uniforms,t),m.vertexShader=yg+m.vertexShader.replace("#include <begin_vertex>",n?Sg:Mg),m.fragmentShader=bg+m.fragmentShader.replace("#include <color_fragment>",n?`
   if (plain>.5) diffuseColor.rgb=vec3(.39,.21,.128);
   diffuseColor.rgb*=shade;
  `:`
   vec3 N=normalize(cross(dFdx(fabric),dFdy(fabric)));
   float soft=abs(dot(N,normalize(vec3(-.32,.81,.65))));
   float edge=abs(dot(N,normalize(vec3(.58,.47,.77))));
   if (plain>.5)diffuseColor.rgb=vec3(.42,.49,.59);
   diffuseColor.rgb=diffuseColor.rgb*shade*(.51+.91*soft)+vec3(.092)*pow(edge,10.);
  `)};let g=new Xe(u,p,e.length);g.frustumCulled=!1,g.name=n?"Sciarpata delle curve":"Bandieroni azzurri";let x=new Qt;return e.forEach(({p:m,w:d,dir:_,phase:y,id:v},w)=>{x.makeRotationY(m.facing),x.setPosition(m.x,m.y+(n?1.09:1.04),m.z),g.setMatrixAt(w,x),f.setXYZW(w,d,_,y,v)}),g}function iu(){let i=new Se;i.name="Tifo azzurro";let t=_g(),e=1926,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),s=[],r=[];function o(f,p,g,x,m,d){for(let _=0;_<m;_++){let y=p+g*2*((_+.29+.42*n())/m-.5),v=nn(f,Math.max(1,x+Math.floor(n()*5)-2),y),w=Math.min(d*(.68+.46*n()),f?7:(10.03-2.42-v.y)/1.35);s.push({p:v,w,dir:n()<.48?-1:1,phase:n()*31,id:Math.floor(n()*16)})}}for(let f of[.5*ke,1.5*ke])o(1,f,.715,4,19,3.55),o(1,f,.69,12,17,5.08),o(1,f,.72,20,16,5.9),o(1,f,.74,28,21,4.2),o(0,f,.67,3,14,3.08),o(0,f,.65,8,12,2.65);for(let f of[6,17,27])o(1,0,.737,f,14,f===17?4.8:3.64);o(0,0,.75,5,11,3.22),o(1,ke+.58,.14,10,5,4.38),o(1,ke+.18,.48,18,8,2.94),o(1,ke+.136,.508,6,12,4.43),o(1,ke+.269,.49,26,10,4.28),o(0,ke+.119,.486,4,9,2.85);for(let f of Zn)if(["a2","b2"].includes(f.key))for(let p=f.first;p<=f.last;p++){if(![3,5,8,11,12,15,18,21,23,26,28,30].includes(p))continue;let g=f.rows[p-f.first];for(let x=2;x<g;x+=2){if(n()<.15)continue;let m=Jn(f,p,x);r.push({p:m,w:.89+.125*n(),dir:1,phase:4*m.angle+p*.25+n(),id:Math.floor(n()*4)})}}let l={value:new k},a={value:0},c={value:0},h={observer:l,seconds:a,energy:c};i.add(vg(t),nu(t,h,s,!1),nu(t,h,r,!0));function u(f,p,g){l.value.copy(p),a.value=f,c.value=g}return{group:i,update:u}}var Tg=[[[0,1,-48],[4,2,-46],[9,-1,-43],[15,0,-41],[19,1,-42],[22,0,-44]],[[0,-14,-27],[1.6,-13,-22],[5,-10,-15],[10,-12,-6],[15,-11,2],[19,-10,5],[22,-10,-1]],[[0,-24,-20],[3.2,-25,-8],[4.8,-24,1],[9,-22,13],[15,-21,25],[18,-19,30],[20,-24,23]],[[0,10,-25],[4,8,-17],[10,10,-5],[16,8,2],[20,10,3]],[[0,24,-19],[6,22,-4],[11,28,12],[16,27,24],[20,26,22]],[[0,-7,-13],[3,-12,-3],[6.25,-6,8],[8,0,14],[11,3,21],[14,14,29],[18,15,37],[19.3,12,37]],[[0,19,-4],[5,18,8],[9.7,22,20],[12,25,32],[15,23,39],[19,21,42],[20,19,40]],[[0,5,-11],[5,4,0],[10,-4,14],[15.15,-7,30],[16,-6,32],[18,-6,38],[19,-5,38]],[[0,4,5],[5,2,15],[10,4,25],[13.55,5,36],[14.15,4,36.8],[15.4,1,36.3],[16.9,.35,39],[18,1,42.4],[19.4,2,46],[20,1,44]],[[0,-17,1],[6,-17,14],[12,-12,28],[16,-15,37],[19,-13,42],[20,-15,40]],[[0,1,-20],[6,-1,-6],[11,-4,4],[17,0,19],[19,-2,20]]],wg=[[[0,0,45],[5,-2,47],[10,2,48],[13,2.1,50],[15,-.5,50],[17.7,.3,50.75],[18.1,.1,50.8],[18.5,-1.47,50.8],[19,-1.91,50.8],[19.9,-1.91,50.8],[21,-.8,50.3],[21.65,-.12,49.05]],[[0,10,8],[6,8,19],[11,11,30],[14,6,38],[16,4,39],[18,3.2,43],[20,7,43],[22,11,36]],[[0,23,-2],[6,22,21],[10.5,20,29],[12,23.5,33.2],[15,20,40],[19,19,44],[22,23,33]],[[0,-12,9],[6,-10,21],[12,-6,34],[15,-3,38],[17,-1.4,40.5],[18,-1.2,43.6],[20,-6,44],[22,-9,36]],[[0,-24,0],[3,-23,0],[5,-21,5],[10,-18,24],[14,-17,35],[18,-16,41],[20,-18,42],[22,-22,31]],[[0,-11,-11],[4,-9,9],[6,-4,12],[7.8,-1.6,13.8],[8.6,-.6,14.9],[12,2,26],[15,1,32],[18,-3,36],[21,1,32]],[[0,-17,-18],[2,-16,-14],[4,-21,-8],[8,-13,5],[14,-14,19],[18,-15,25],[20,-16,22]],[[0,8,-11],[6,8,13],[10,15,19],[14,14,28],[18,13,34],[20,12,32]],[[0,-1,-24],[2,-9,-18],[6,-3,-9],[11,4,3],[16,7,9],[19,6,11]],[[0,20,-17],[6,14,8],[10,21,15],[12,22,24],[16,24,30],[20,20,23]],[[0,1,6],[6,1,18],[10,-4,24],[14,-9,30],[15.7,-8,33],[18,-9,36],[20,-12,34]]],su=[[0,14,-12],[5,6,2],[10,7,16],[15,9,24],[19,6,28],[21,2,25]],sr=Math.PI*2,ca=i=>Math.max(0,Math.min(1,i)),Ve=i=>(i=ca(i),i*i*(3-2*i)),ou=i=>i.map(([t,e,n])=>[t+24,-e,-n]);function au(i){function t(e,n){let s=i[e],r=i[(e+i.length-1)%i.length],o=i[(e+1)%i.length],l=(s[n]-r[n])/((48+s[0]-r[0])%48),a=(o[n]-s[n])/((48+o[0]-s[0])%48);return l*a>0?2*l*a/(l+a):0}return i.map(([e,n,s],r)=>[e,n,s,t(r,1),t(r,2)])}var Fl=Tg.map((i,t)=>au(i.concat(ou(wg[t]))));Fl.push(au(su.concat(ou(su))));function lu(i,t,e,n){let s=1;for(;s<i.length&&i[s][0]<=t;)s++;let r=i[s-1],o=i[s%i.length],l=(s===i.length?48:o[0])-r[0],a=(t-r[0])/l,c=a*a*(3-2*a),h=a*(1-a)*(1-a),u=a*a*(a-1),f=6*a*(1-a)/l,p=(1-a)*(1-3*a),g=a*(3*a-2);n.x=e*(r[1]+(o[1]-r[1])*c+l*(r[3]*h+o[3]*u)),n.z=e*(r[2]+(o[2]-r[2])*c+l*(r[4]*h+o[4]*u)),n.vx=e*((o[1]-r[1])*f+r[3]*p+o[3]*g),n.vz=e*((o[2]-r[2])*f+r[4]*p+o[4]*g)}var Nl=[0,1.6,4.8,0,0,8,12,16,18,0,0],Eg=[31,36,39,35,38,41,38,40,43,36,35,37];function cu(i,t,e,n){let s=t===22?11:t%11;lu(Fl[s],e,n,i);let r=Rg[s],o=e*12|0;if(i.phase=sr*(r[o]+(r[o+1]-r[o])*(e*12-o)+t*.217),i.speed=Math.hypot(i.vx,i.vz),i.run=ca(i.speed/5.6),i.kick=Nl[s]?Math.exp(-((e-Nl[s])**2)/.024):0,s===8&&(i.kick+=.73*Math.exp(-((e-14.15)**2)/.024)),i.tackle=s===5?Math.exp(-((e-31.82)**2)/.16):s===2?Math.exp(-((e-35.98)**2)/.19):0,i.height=t%11===0&&t!==22?1.055:.96+.072*(.5+.5*Math.sin(t*53)),i.y=(.928+.037*i.run*Math.cos(2*i.phase)-.24*i.tackle)*i.height,i.roll=0,i.stretch=0,i.catch=0,i.throw=0,s===0){let l=e-24;i.roll=1.47*Ve((l-18)/.77)*(1-Ve((l-19.75)/1.1)),i.stretch=Ve((l-18)/.43)*(1-Ve((l-18.5)/.37)),i.catch=Ve((l-18)/.42)*(1-Ve((l-21.65)/.31)),i.throw=Ve((l-21.12)/.53)*(1-Ve((l-21.65)/.33));let a=Ve((l-18.38)/.52)*(1-Ve((l-19.68)/1.25));i.y-=.14*Ve((l-17.32)/.43)*(1-Ve((l-17.94)/.28))+.73*a+.13*i.throw,i.vx*=1-i.catch,i.vz*=1-i.catch}}function Ag(i,t){let e=[0],n={};for(let s=0;s<576;s++)lu(i,(s+.5)/12,1,n),e.push(e[s]+(.4+Math.hypot(n.vx,n.vz))**.61);return e.map(s=>s*Eg[t]/e[576])}var Rg=Fl.map(Ag);function hu(i,t){let e=.05*i.stretch-.28*i.throw,n=.37+.71*i.stretch-.56*i.throw;t.x=i.x+Math.cos(i.yaw)*(e*Math.cos(i.roll)+n*Math.sin(i.roll))+Math.sin(i.yaw)*(.35+.25*i.throw),t.z=i.z-Math.sin(i.yaw)*(e*Math.cos(i.roll)+n*Math.sin(i.roll))+Math.cos(i.yaw)*(.35+.25*i.throw),t.y=i.y-e*Math.sin(i.roll)+n*Math.cos(i.roll)}var aa={},la={},Ul={};function uu(i,t){cu(Ul,11,24+i,-1),Ul.yaw=Math.PI,hu(Ul,t)}uu(18.5,aa);uu(21.65,la);var rr=[[0,-14,-26.44,.12,.02],[1.6,-13.36,-21.5,.12,.55],[3.2,-25,-7.5,.12,.03],[4.8,-23.46,1.34,.12,.17],[6.25,-5.61,8.35,.12,.02],[8,.58,14.18,.12,.27],[9.7,22.17,20.52,.12,.04],[12,24.38,32.14,.12,3.57],[13.55,4.68,36.28,.61,.09],[14.15,3.48,36.46,.12,.08],[15.15,-6.8,30.46,.12,.01],[16,-5.57,32.46,.12,.22],[16.9,.43,39.58,.12,.01],[18,.78,43.04,.12,.31],[18.5,aa.x,aa.z,aa.y,0],[21.65,la.x,la.z,la.y,2.11],[24,14,26.44,.12,0]];function Cg(i,t,e,n){if(i>=18.5&&i<=21.65)return hu(e,n);let s=1;for(;rr[s][0]<i;)s++;let r=rr[s-1],o=rr[s],l=(i-r[0])/(o[0]-r[0]),a=r[4]<.05?Math.abs(Math.sin(2*sr*l)):0;n.x=t*(r[1]+(o[1]-r[1])*l+.11*a),n.z=t*(r[2]+(o[2]-r[2])*l+.08*a),n.y=r[3]+(o[3]-r[3])*l+4*r[4]*l*(1-l)+.045*a}function ha(i,t,e){let n=(i%48+48)%48;for(let s=0;s<23;s++){let r=s>=11&&s<22,o=t[s];cu(o,s,r?(n+24)%48:n,r?-1:1),(s===0||s===11)&&(o.yaw=r?Math.PI:0)}Cg(n%24,n<24?1:-1,t[n<24?11:0],e);for(let s=0;s<23;s++){let r=t[s],o=e.x-r.x,l=e.z-r.z,a=Math.atan2(o,l);if(s===0||s===11)r.yaw+=ca(Math.abs(o)/12)*Math.sin(a-r.yaw)*.54*(1-Ve(5*r.catch));else{let c=(1-Ve((r.speed-.3)/1.25))*.96;r.yaw=Math.atan2(r.vx*(1-c)+c*Math.sin(a),r.vz*(1-c)+c*Math.cos(a))}}}function Ig(){let i=Array.from({length:23},()=>({})),t={},e=i.map(()=>new Float32Array(576));for(let s=0;s<576;s++){ha(s/12,i,t);for(let r=0;r<23;r++){let o=i[r],l=r<11?1:-1,a=(s/12+(l===1?0:24))%48,c=r%11===8&&a<15?14.15:Nl[r%11],h=o.yaw;if(r!==22&&c&&Math.abs(a-c)<.7){let u=rr.findIndex(g=>g[0]===c),f=rr[u+1],p=Math.atan2(f[1]*l-o.x,f[2]*l-o.z)-h;h+=Math.atan2(Math.sin(p),Math.cos(p))*Ve(1-Math.abs(a-c)/.7)}e[r][s]=h}}let n=e.map((s,r)=>s.map((o,l)=>{if(r===0||r===11)return o;let a=0,c=0;for(let h=-6;h<=6;h++){let u=s[(l+576+h)%576],f=7-Math.abs(h);a+=f*Math.sin(u),c+=f*Math.cos(u)}return Math.atan2(a,c)}));for(let s=0;s<n.length;s++)if(!(s===0||s===11))for(let r=0;r<4;r++){let o=n[s];n[s]=o.map((l,a)=>{let c=o[(a+575)%576]-l,h=o[(a+1)%576]-l;return l+.25*(Math.atan2(Math.sin(c),Math.cos(c))+Math.atan2(Math.sin(h),Math.cos(h)))})}return n}function ru(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Re(e);return n.colorSpace=fe,n}function Pg(i,t){function e(n,s,r,o,l){i.save(),i.translate(t*n,t*s),i.scale(t*r,t*o);let a=i.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,"rgba(4,17,28,"+l+")"),a.addColorStop(1,"rgba(4,17,28,0)"),i.fillStyle=a,i.fillRect(-1,-1,2,2),i.restore()}e(.5,.5,.18,.13,.54),e(.5,.5,.42,.29,.32);for(let n of[-1,1])i.save(),i.translate(t*.5,t*.5),i.rotate(n*.59),i.translate(-t*.5,-t*.5),e(.5,.5,.49,.11,.24),i.restore()}function Dg(i){i.textAlign="center",i.font="900 100px Arial, sans-serif",i.fillStyle="#ffffff";for(let t=0;t<11;t++)i.fillText(String(t+1),t%4*128+64,Math.floor(t/4)*128+103)}function Lg(){let i=new is(.12,6),t=i.attributes.position,e=[],n=new k,s=new k,r=new k,o=new Ot,l=new is(1).attributes.position;for(let a=0;a<t.count;a+=3){n.fromBufferAttribute(t,a),n.add(s.fromBufferAttribute(t,a+1)).add(s.fromBufferAttribute(t,a+2)).normalize();let c=0;for(let h=0;h<l.count;h++)c=Math.max(c,n.dot(r.fromBufferAttribute(l,h)));o.setHex(c>.976?862034:c>.965?4895999:16776944),o.multiplyScalar(.84+.53*n.y);for(let h=0;h<3;h++)e.push(o.r,o.g,o.b)}return i.setAttribute("color",new Bt(e,3)),i}function fu(){let i=new Se;i.name="Partita";let t=Array.from({length:23},()=>({})),e=Ig(),n=new ne(Lg(),new ee({vertexColors:!0})),s=n.position;n.name="Pallone",i.add(n);let r=new ne(new Vs(.52,.589,40).rotateX(-Math.PI/2),new ee({color:16777182,transparent:!0,opacity:.46,depthWrite:!1}));r.name="Proiezione del pallone",i.add(r);let o=new ks(.82,1,1,8).translate(0,.5,0),l=[];for(let P=0;P<o.attributes.position.count;P++){let N=o.attributes.normal,B=.76+.24*N.getY(P)+.16*Math.abs(N.getX(P))+.06*N.getZ(P);l.push(B,B,B)}o.setAttribute("color",new Bt(l,3));let a=new Xe(o,new ee({vertexColors:!0,side:he}),920);a.name="Calciatori e arbitro";let c=new Xe(new Vn(1,1).rotateX(-Math.PI/2),new ee({map:ru(128,Pg),transparent:!0,depthWrite:!1}),24);c.name="Ombre sul prato";let h=new le,u=new Float32Array(264),f=[],p=[];for(let P=0;P<22;P++){let N=4*P,B=P%11%4*.25,L=1-Math.floor(P%11/4)*.25;f.push(N,N+1,N+2,N,N+2,N+3),p.push(B,L,B+.25,L,B+.25,L-.25,B,L-.25)}h.setAttribute("position",new Ue(u,3).setUsage(qo)),h.setAttribute("uv",new Bt(p,2)),h.setIndex(f);let g=new ne(h,new ee({map:ru(512,Dg),alphaTest:.3,side:he}));g.name="Numeri di maglia";for(let P of[g,c,a])P.frustumCulled=!1,P.instanceMatrix&&P.instanceMatrix.setUsage(qo),i.add(P);let x=new Qt,m=new Qt,d=new Qt,_=new Ot,y=new k,v=0,w=!0;function T(P,N,B,L,O,U,W,K,q){let Q=L-P,et=O-N,ht=U-B,ft=Math.sqrt(et*et+ht*ht)||1e-5,X=Math.sqrt(Q*Q+ft*ft);x.set(ft/X*W,Q,0,P,-Q*et/ft/X*W,et,-ht/ft*K,N,-Q*ht/ft/X*W,ht,et/ft*K,B,0,0,0,1),a.setMatrixAt(v,d.multiplyMatrices(m,x)),w&&a.setColorAt(v,_.setHex(q)),v++}function A(P,N,B,L,O){x.makeScale(L,1,O),x.setPosition(N,.018,B),c.setMatrixAt(P,x)}let R=[15311989,9985603,16106136,7423025,12679764,9525833,15907975],S=[2694682,3482914,1513241,2301473,4861219],M=[1317931,16737586,16777199,1382177,16768842];function D(P,N){let B=N===22,L=!B&&N%11===0,O=N>10&&!B,U=R[N*3%R.length],W=S[N%5],K=B?527376:M[N%5],q=B?1317155:L?O?16755480:16187190:O?15082819:44287,Q=L||B?1448748:O?9638449:16777215,et=L||B?4017237:16777215,ht=Math.cos(P.yaw),ft=Math.sin(P.yaw),X=Math.cos(P.roll),Y=Math.sin(P.roll),st=P.height;m.set(st*ht*X,st*ht*Y,st*ft,P.x,-st*Y,st*X,0,P.y,-st*ft*X,-st*ft*Y,st*ht,P.z,0,0,0,1),A(N,P.x,P.z,3.8+Y,3.35);let mt=P.run*(1-P.catch),at=.042+.117*mt+.142*P.tackle+.093*P.throw;if(T(0,-.114,0,0,.057,0,.194,.134,Q),T(0,.134,at*.3,0,-.016,0,.18,.133,q),T(0,.5,at,0,.112,at*.3,.219,.143,q),T(0,.465,at,0,.56,at,.213,.137,q),T(0,.524,at,0,.627,at+.015,.078,.079,U),T(0,.542,at,0,.574,at+.003,.108,.107,et),!B)for(let I=0;I<4;I++){let qt=I<2;y.set(I===0||I===3?.105:-.105,qt?.471:.204,qt?at*.95-.151:at*.467-.135),y.applyMatrix4(m).toArray(u,12*N+3*I)}let Tt=at+.047;T(0,.706,Tt,0,.607,Tt+.022,.104,.12,U),T(0,.69,Tt,0,.797,Tt-.008,.105,.122,U);let se=.811+.024*Math.sin(N*15);T(0,.754,Tt-.018,0,se,Tt-.025,.109,.126,W),T(0,se-.008,Tt-.025,0,se+.031,Tt-.021,.095,.105,W),T(0,.671,Tt-.079,0,.779,Tt-.075,.087,.063,W),T(0,.652,Tt+.114,0,.705,Tt+.12,.02,.025,U),T(0,.631,Tt+.118,0,.638,Tt+.119,.027,.009,7420723),T(.082,.388,at*.8+.115,.082,.448,at*.91+.12,.025,.02,et);for(let I=-1;I<=1;I+=2){T(.04*I,.706,Tt+.101,.043*I,.718,Tt+.099,.021,.014,4994346),T(.096*I,.661,Tt-.012,.1*I,.714,Tt-.01,.022,.03,U);let qt=Math.sin(P.phase)*I,Pt=Math.max(0,Math.cos(P.phase)*I),Ut=I===1?P.kick:0,St=I===-1?P.tackle:0,vt=Ut+St,tt=.37*Pt*mt*(1-vt),Mt=I*.102,Yt=I*(.11+.056*P.catch+.116*St),Wt=.135+.57*qt*mt+.36*Pt*mt+.4*vt+.25*P.tackle,C=-.423*Math.cos(Wt),b=.423*Math.sin(Wt),G=Wt-.23-.66*mt*Pt+.15*vt-.44*P.tackle,j=I*(.132+.05*P.catch+.176*St),nt=(b+.424*Math.sin(G))*(1-vt)+.485*vt,J=-P.y/st+.079,At=ca(4*Pt+vt+Y),ut=J+(Math.max(J,C-.424*Math.cos(G))-J)*At+.063*Ut+.085*tt,Rt=(Mt+Yt)*.5;T(Mt,0,0,Rt,C*.59,b*.59,.121,.133,Q),T(Rt,C*.48,b*.48,Yt,C-.021,b,.092,.098,U);let wt=C*.79+ut*.21,ot=b*.79+nt*.21;T(Yt,C,b,Yt,wt,ot,.071,.074,U),T(Yt,wt,ot,j,ut,nt,.076,.081,q),T(Yt,wt,ot,Yt*.9+j*.1,wt*.9+ut*.1,ot*.9+nt*.1,.078,.082,et),T(j,ut,nt-.058,j,ut-.02,nt+.184,.067,.062,K);let gt=-qt*mt,Nt=.086*P.tackle+.107*P.kick,Et=I*(.266+Nt-.104*P.stretch),pt=.218+.072*gt*gt+.56*P.stretch,kt=at-.07+.235*gt+.14*P.catch,z=I*(.234+Nt)-.28*P.throw,lt=.081+.228*mt+.11*gt,dt=z*(1-P.catch)+(.05*P.stretch+I*.118-.28*P.throw)*P.catch,yt=lt*(1-P.catch)+(.37+.71*P.stretch-.56*P.throw)*P.catch,rt=(kt+.223+.069*gt)*(1-P.catch)+(.35+.25*P.throw)*P.catch;T(I*.17,.486,at,I*.1+Et*.53,.23+pt*.52,at*.5+kt*.5,.087,.084,q),T(I*.1+Et*.5,.255+pt*.48,at*.5+kt*.5,Et,pt,kt,.066,.07,L?q:U),T(Et,pt,kt,dt,yt,rt,.061,.061,L?q:U),T(dt,yt+.038,rt,dt,yt-.062,rt+.048,L?.083:.048,L?.087:.055,L?16383945:U)}}function F(P){let N=(P%48+48)%48;ha(N,t,s);let B=N*12|0,L=N*12-B;v=0;for(let O=0;O<23;O++){let U=t[O],W=e[O][B],K=e[O][(B+1)%576]-W;U.yaw=W+Math.atan2(Math.sin(K),Math.cos(K))*L,D(U,O)}A(23,s.x,s.z,.86,.75),r.position.set(s.x,.026,s.z),r.scale.setScalar(1+.11*s.y),n.rotation.set(N*sr*85/48,N*sr*19/48,N*sr*31/48),a.count=v,a.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,h.attributes.position.needsUpdate=!0,w=!1}return F(0),{group:i,ball:s,update:F}}function ua(i){return 58+30*Ks.clamp((1.45-i)/.84,0,1)}function du(){let i=new Le(58,1,.065,1600),t=new Fs,e=new k;t.background=new Ot(1058368),t.fog=new Ns(4545403,.00127);let n=Wh(),s=Kh();t.add(n.group,Vh(),s);let r=s.userData.exterior,o,l,a,c,h=!1;function u(d){c=d,n.update(d),h&&o.updateSeat(d)}function f(d){h!==d&&(d&&!o&&(o=eu(n.seats),l=iu(),a=fu(),t.add(o.group,l.group,a.group)),h=d,n.match(d),d&&c&&o.updateSeat(c),o&&(o.group.visible=l.group.visible=a.group.visible=d))}function p(d){return h?(a.update(d),a.ball):null}function g(d){return e.set(d.x,d.y-.43,d.z).project(i),e}function x(d,_,y,v=0){if(h){let w=v%24-18.5,T=w<0?Math.exp(w*.47):Math.exp(-w*.36),A=.12+.11*Math.cos(4*v)+T*.77;o.update(v,_,A),l.update(v,_,A)}i.aspect=y,i.position.set(_.x,_.y,_.z),i.rotation.set(_.pitch,-_.yaw,_.roll||0,"YXZ"),i.fov=_.fov,i.near=_.y>45?.6:.065,i.updateProjectionMatrix(),r&&(r.visible=_.y>33),d.render(t,i)}function m(){let d=new Set;t.traverse(_=>{_.geometry&&d.add(_.geometry),_.material&&(d.add(_.material),_.material.map&&d.add(_.material.map),_.material.detailMap&&d.add(_.material.detailMap)),_.isInstancedMesh&&d.add(_)}),d.forEach(_=>_.dispose())}return{render:x,project:g,update:u,dispose:m,mode:f,play:p}}var Ug=Math.PI,Yn=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Ol=(i,t,e)=>i+(t-i)*e,fa=(i,t,e)=>Math.max(t,Math.min(i,e)),Ng=i=>Math.atan2(Math.sin(i),Math.cos(i));function ms(i){let t=(n,s)=>(s[1]-n[1])/(s[0]-n[0]),e=i.map((n,s)=>{if(!s||s===i.length-1)return 0;let r=t(i[s-1],n),o=t(n,i[s+1]);return r*o>0?2*r*o/(r+o):0});return n=>{let s=1;for(;s<i.length-1&&n>i[s][0];)s++;let[r,o]=i[s-1],[l,a]=i[s],c=fa((n-r)/(l-r),0,1);return Ol(o,a,Yn(c))+(l-r)*c*(1-c)*((1-c)*e[s-1]-c*e[s])}}function pu(i){let{x:t,y:e,z:n}=i.p,s=e+1.23,r=Math.hypot(t,n),o=i.b.tier===1,l=Math.atan2(260,170),a=Ng(Math.atan2(t,-n)-l),c=a<-.25?-1:1,h=ms([[0,-311],[1.65,-221],[3.1,-110],[4,-42],[4.62,0],[5.16,r*.36],[5.92,r*.72],[6.62,r-9],[7.38,r-2.2],[8.6,r]]),u=ms([[0,170],[1.78,187],[3.24,147],[4.23,86],[4.88,51],[5.36,o?32.8+s*.06:26],[5.92,o?Math.min(31,s+7):Math.min(8.7,s+5)],[6.62,o?Math.min(30,s+3.9):Math.min(9.2,s+2.5)],[7.48,o?s+1:Math.min(9.54,s+.48)],[8.6,s]]),f=ms([[0,0],[3,4],[4.65,14],[5.85,12],[6.65,6.8],[7.36,2.1],[8.6,0]]),p=ms([[0,0],[2.5,.04+Math.abs(a)*.021],[4.3,.01],[5.34,-.049],[6.52,-.088],[7.8,.019],[8.6,0]]),g=ms([[0,-.38],[1.6,-.615],[3.03,-.925],[3.98,-.996],[4.9,-.6],[5.83,-.31],[6.43,-.315],[7.2,-.276],[8.6,-Math.atan2(s,r)]]),x=ms([[0,44],[1.85,48],[3.12,59],[4.38,70],[5.5,65],[6.2,59],[7.55,63],[8.6,58]]);return(m,d=1)=>{let _=fa(m,0,8.6),y=Yn((_-.58)/3.96),v=l+a*y,w=Math.sin(v),T=Math.cos(v),A=h(_),R=c*f(_),S=w*A-T*R,M=-T*A-w*R,D=u(_),F=fa((1.45-d)/.84,0,1),P=Math.atan2(Math.abs(R),Math.max(.001,r-A)),N=Ol(P,Ug,Yn((_-6.15)/2.45)),B=v+c*N,L=Ol(g(_),-Math.atan2(D-s,Math.hypot(t-S,n-M)),Yn((_-3.54)/1.45)*(1-Yn((_-5.8)/.85))),O=x(_)+(1-F)*8*(1-Yn(_/2.73))+F*(30+3*Yn((_-1.6)/1.4)-3*Yn((_-4)/1.8)),U=fa(.5625/d-1,0,.26)*54*(1-Yn(_/3));return{x:S,y:D,z:M,fov:O+U,pitch:L,yaw:B,roll:c*p(_)}}}var Qe=2*Math.PI,Ui=[-1,1],Fg="#0b63af";function Li(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d",{alpha:!1,willReadFrequently:!0});return e(s,i,t),{w:i,h:t,pixels:new Uint32Array(s.getImageData(0,0,i,t).data.buffer)}}function ln(i,t,e,n,s){i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.stroke()}function Og(i,t,e){i.scale(t/160,e/240),i.translate(80,120),i.fillStyle="#32465b",i.fillRect(-80,-120,160,240);function n(r){i.beginPath(),i.arc(0,-42.2,r,Math.PI,Qe),i.arc(0,42.2,r,0,Math.PI),i.closePath()}i.fillStyle="#526e87",n(49),i.fill(),i.fillStyle="#1865a8",n(46.26),i.fill(),i.fillRect(-46.26,-61,9.76,118),i.fillStyle="#7d91a4",n(36.5),i.fill(),i.strokeStyle="#c2dae8",i.lineWidth=.11;for(let r=0;r<=8;r++){let o=36.5+1.22*r;n(o),i.stroke(),ln(i,-o,-61,-o,57)}for(let r of[-61,-56,42.2,57])ln(i,-46.26,r,-36.5,r);i.save(),n(36.45),i.clip();for(let r=-9;r<9;r++){let o=r>=6||r<-6?5.5*r+Math.sign(r)*3:6*r;i.fillStyle=r%2?"#5aa837":"#74bc43",i.fillRect(-36.5,o,73,6.1)}i.fillStyle="#417d23";for(let r of Ui)i.fillRect(-6,52.5*r,12,3*r);i.fillStyle="#f8ffe9",i.fillRect(-.2,-.2,.4,.4);for(let r of Ui)i.fillRect(-.2,41.5*r-.2,.4,.4);let s=i.createRadialGradient(0,0,8,0,0,68);s.addColorStop(0,"#eaffae0a"),s.addColorStop(1,"#0c382168"),i.fillStyle=s,i.fillRect(-38,-57,76,114),i.restore()}function Bg(){let i=[];function t(...n){let s=[{x:n[0],z:n[1]}];for(let r=2;r<n.length;r+=2){let{x:o,z:l}=s.at(-1),a=n[r]-o,c=n[r+1]-l,h=Math.ceil(Math.hypot(a,c));for(let u=1;u<=h;u++)s.push({x:o+u*a/h,z:l+u*c/h})}i.push(s)}function e(n,s,r,o,l){let a=Math.ceil((l-o)*r*1.6),c=[];for(let h=0;h<=a;h++){let u=o+(l-o)*h/a;c.push({x:n+Math.cos(u)*r,z:s+Math.sin(u)*r})}i.push(c)}t(-34,-52.5,34,-52.5,34,52.5,-34,52.5,-34,-52.5),t(-34,0,34,0),e(0,0,9.15,0,Qe);for(let n of Ui){t(-20.16,n*52.5,-20.16,n*36,20.16,n*36,20.16,n*52.5),t(-9.16,n*52.5,-9.16,n*47,9.16,n*47,9.16,n*52.5);let s=-n*Math.PI/2,r=Math.acos(5.5/9.15);e(0,n*41.5,9.15,s-r,s+r);for(let o of Ui){let l=Math.atan2(-n,-o);e(34*o,52.5*n,1,l-.7854,l+.7854)}}return i}var Bl=["#05a3f5","#1061a9","#132947","#083363","#cbdfea","#59cdfb","#061428"];function zl(i,t=!1){let e=Dn[i].rows;return Li(2730,e*6,(n,s,r)=>{let o=341,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;n.fillStyle="#0a2956",n.fillRect(0,0,s,r);for(let a of Zn){if(a.tier!==i||a.special)continue;let c=s*(a.left+.769)/Qe,h=s*(a.right-a.left)/Qe;for(let u=a.first;u<=a.last;u++){let f=(e-u)*6,p=a.rows[u-a.first],g=(h-4)/p;n.fillStyle="#647589",n.fillRect(c,f,4,5);for(let x=0;x<p;x++){let m=l(),d=u/e;if(t){let _=c+4+x*g;n.fillStyle=a.key.startsWith("os")?"#8a1437":Bl[Math.floor(m*Bl.length)],n.fillRect(_,f+1.6,g,3.8),n.fillStyle=l()>.36?"#c98e69":"#71442e",n.fillRect(_+g*.24,f+.5,g*.55,1.9),n.fillStyle="#160f17",n.fillRect(_+g*.21,f,g*.61,1),l()<.18&&(n.fillStyle="#e2f6ff",n.fillRect(_-.2,f+.3,g+.6,.8));continue}n.fillStyle=d>.8&&m<.075?"#ffcd67":m<d*d*.39?"#e1f4ff":m>.7?"#094f9b":m>.52?"#278ad0":"#0069ba",n.fillRect(c+4+x*g,f+.2,Math.max(1,g-.16),4.8),n.fillStyle="#99e7ff66",n.fillRect(c+4+x*g,f,g,1)}}if(a.last>8&&a.first<3){let u=(e-a.first-3)*6;n.fillStyle="#04142d",n.fillRect(c+4,u,14,22),n.fillStyle="#d2e7ec",n.fillRect(c+4,u,14,1)}}if(i&&!t){n.fillStyle="#31465f",n.fillRect(0,46,s,4),n.fillStyle="#fcfeff",n.font="italic 900 106px Arial,sans-serif",n.textAlign="center";for(let a=0;a<6;a++)n.fillText("NAPOLI"[a],s*.769/Qe+(a-2.5)*75,147,71)}})}function zg(){let i=[],t=[],e=(d,_,y)=>({x:d,y:_,z:y}),n=(d,_,y,v,w,T=0,A=0,R=1,S=1)=>{let M=(D,F,P)=>({x:D.x,y:D.y,z:D.z,u:F*(d.w-1),v:P*(d.h-1)});i.push({image:d,corners:[M(_,T,A),M(y,R,A),M(v,R,S),M(w,T,S)]})},s=d=>Li(1,1,_=>{_.fillStyle=d,_.fillRect(0,0,1,1)}),r=s("#0d2138"),o=s("#5884a1"),l=s("#faffff"),a=s("#08152e"),c=Li(192,8,d=>{d.fillStyle=Fg,d.fillRect(0,0,192,8),d.fillStyle="#00a8ea",d.fillRect(67,0,60,8),d.fillStyle="#e3f7ff",d.font="bold 6px Arial",d.fillText("NAPOLI",19,6),d.fillText("NAPOLI",84,6),d.fillText("NAPOLI",149,6)});c.doubleSided=!0;let h=Li(192,160,d=>{d.fillStyle="#11233c",d.fillRect(0,0,192,160),d.strokeStyle="#4c6a85",d.lineWidth=1.6;for(let _=0;_<=192;_+=16)ln(d,_,0,_,160);for(let _=0;_<=160;_+=16)ln(d,0,_,192,_);d.strokeStyle="#020c1d",d.lineWidth=4;for(let _=0;_<192;_+=48)for(let y=0;y<160;y+=40)ln(d,_,y,_+48,y+40);d.fillStyle="#cbe9ff",d.fillRect(0,156,192,2)}),u=Li(2730,48,(d,_,y)=>{d.fillStyle="#08152e",d.fillRect(0,0,_,y);for(let v=0;v<6;v++)d.fillStyle="#192e47",d.fillRect(0,v*3+30,_,1);d.strokeStyle="#274260",d.lineWidth=2;for(let v=0;v<96;v++){let w=v*_/96;ln(d,w,0,w,y),ln(d,w,0,w+14,y)}}),f=[zl(0),zl(1)],p=96;for(let d=0;d<p;d++){let _=d/p,y=(d+1)/p,v=Qe*_-.769,w=Qe*y-.769;for(let A of[0,1]){let R=(D,F,P)=>{let N=nn(A,F,D);return N.y+=P,N},S=Dn[A].rows,M=(D,F,P,N,B,L=0,O=1)=>n(D,R(v,F,N),R(w,F,N),R(w,P,B),R(v,P,B),_,L,y,O);A?(M(f[A],30.5,23,.57,.57,0,8/S),M(f[A],23,22.5,.57,.57,8/S,8/S),M(f[A],22.5,-.5,.57,.34,8/S,1),M(u,30.5,30.5,14,.57),M(a,12,-.5,-2,-1.7)):M(f[A],20.5,-.5,.57,.39),M(r,-.5,-.5,.4,A?-1.7:-1.35),M(o,-.5,-.5,.42,.18)}let T=(A,R,S)=>e(Math.cos(A)*(61+48*R),S,Math.sin(A)*(105+43*R));if(n(h,T(v,1,41.5),T(w,1,41.5),T(w,0,39.7),T(v,0,39.7)),n(r,T(v,0,39.7),T(w,0,39.7),T(w,0,37.6),T(v,0,37.6)),d%3===0){let A=T(v,0,39.2),R=T(v,0,37.9);n(l,A,T(v+.036,0,39.2),T(v+.036,0,37.9),R),t.push(T(v+.018,0,38.55))}}let g=(d,_)=>e(d,0,_);n(Li(1120,1680,Og),g(-80,-120),g(80,-120),g(80,120),g(-80,120));let x=(d,_,y,v,w,T=0,A=1)=>n(d,e(_,A,y),e(v,A,w),e(v,T,w),e(_,T,y)),m=Li(100,30,d=>{d.fillStyle="#aac3b3",d.fillRect(0,0,100,30),d.fillStyle="#e7e8d8";for(let _=0;_<100;_+=5)d.fillRect(_,0,1,30);for(let _=0;_<30;_+=5)d.fillRect(0,_,100,1)});for(let d of Ui){let _=52.5*d;x(m,-3.66,54.55*d,3.66,54.55*d,0,2.38),x(l,-3.8,_,3.8,_,2.44,2.64);for(let y of Ui){let v=3.72*y;x(l,v-.12,_,v+.12,_,0,2.44),x(l,v,_,v,54.55*d,2.31,2.46),x(l,v,_,v,54.55*d,0,.12),x(l,y*34-.06,_,y*34+.06,_,0,1.58)}for(let y=-1;y<=1;y++)x(c,y*23+11.5*d,59*d,y*23-11.5*d,59*d);for(let y=-2;y<=2;y++)x(c,38*d,y*20-10*d,38*d,y*20+10*d);x(o,-38.9,5*d,-38.9,20*d,0,1.72),x(r,-36.8,5*d,-36.8,20*d,1.38,1.72)}return{faces:i,lights:t,crowd:f}}function kg(i,t,e,n,s){let r=0;for(let o=0;o<4;o++){let l=i[o],a=i[(o+1)%4],c=l.d;if(c>.08){let h=t[r++],u=1/c;h.x=n+e*l.x*u,h.y=s+e*l.y*u,h.k=u,h.u=l.u*u,h.v=l.v*u}if(c>.08!=a.d>.08){let h=t[r++],u=1/.08,f=(.08-c)/(a.d-c);h.x=n+e*(l.x+(a.x-l.x)*f)*u,h.y=s+e*(l.y+(a.y-l.y)*f)*u,h.k=u,h.u=(l.u+(a.u-l.u)*f)*u,h.v=(l.v+(a.v-l.v)*f)*u}}return r}function Vg(i,t,e,n,s,r,o){let l=s,a=0,c=n,h=0;for(let f=0;f<t;f++){let p=i[f];p.y<l&&(l=p.y),p.y>a&&(a=p.y),p.x<c&&(c=p.x),p.x>h&&(h=p.x)}if(c>=n||h<0||l>=s||a<0)return;let u=Math.min(s,Math.ceil(a));for(let f=Math.max(0,Math.ceil(l));f<u;f++){let p=1/0,g=-1/0,x,m,d,_,y,v;for(let N=0;N<t;N++){let B=i[N],L=i[(N+1)%t];if(B.y>f==L.y>f)continue;let O=(f-B.y)/(L.y-B.y),U=B.x+(L.x-B.x)*O;U<p&&(p=U,x=B.u+(L.u-B.u)*O,m=B.v+(L.v-B.v)*O,d=B.k+(L.k-B.k)*O),U>g&&(g=U,_=B.u+(L.u-B.u)*O,y=B.v+(L.v-B.v)*O,v=B.k+(L.k-B.k)*O)}let w=Math.max(0,Math.ceil(p)),T=Math.min(n,Math.ceil(g));if(w>=T)continue;let A=1/(g-p),R=(_-x)*A,S=(y-m)*A,M=(v-d)*A,D=x+R*(w-p),F=m+S*(w-p),P=d+M*(w-p);for(let N=f*n+w,B=f*n+T;N<B;N++,D+=R,F+=S,P+=M)P<=o[N]||(o[N]=P,r[N]=e.pixels[(F/P+.5|0)*e.w+(D/P+.5|0)])}}function or(i,t,e,n,s){i.beginPath(),i.arc(t,e,n,0,Qe),i.fillStyle=s,i.fill()}function Hg(i,t){let e=document.createElement("canvas");e.width=192,e.height=264;let n=e.getContext("2d");n.scale(3,3);let s=t%3?"#ae7358":"#75422c";n.fillStyle=s,n.fillRect(24,22,16,19),or(n,18,19,3,s),or(n,46,19,3,s);let r=n.createRadialGradient(36,6,0,32,15,16);r.addColorStop(0,["#442c25","#202135","#60402f"][t%3]),r.addColorStop(1,"#130d13"),n.fillStyle=r,n.beginPath(),n.ellipse(32,16,14,15,0,0,Qe),n.fill();let o=n.createLinearGradient(0,32,0,88);return o.addColorStop(0,i),o.addColorStop(1,"#081832"),n.fillStyle=o,n.beginPath(),n.moveTo(1,84),n.lineTo(3,50),n.quadraticCurveTo(4,38,23,34),n.lineTo(41,34),n.quadraticCurveTo(60,38,61,50),n.lineTo(63,84),n.quadraticCurveTo(32,89,1,84),n.fill(),n.fillStyle="#06132b66",n.beginPath(),n.moveTo(12,48),n.lineTo(16,85),n.lineTo(9,85),n.fill(),n.beginPath(),n.moveTo(52,48),n.lineTo(55,85),n.lineTo(48,85),n.fill(),n.strokeStyle=t%2&&t!==7?"#11b7ff":"#eafaff",n.lineWidth=3.5,n.beginPath(),n.moveTo(19,35),n.quadraticCurveTo(32,42,45,35),n.stroke(),t===1&&(n.fillStyle="#feffff",n.font="bold 20px Arial",n.textAlign="center",n.fillText("10",32,69)),e}function Gg(i,t,e){let s=.5*Math.sin(t.seed+e*Qe/3);i.lineWidth=.065,i.strokeStyle="#e2f1ff",ln(i,0,0,s,-4),i.translate(s,-4);let r=Math.sin(t.seed-e*Qe/2)*.75;function o(l,a,c){i.fillStyle=c,i.beginPath(),i.moveTo(0,l),i.bezierCurveTo(1,l+r,2,l-r,3.3,l+.15),i.lineTo(3.3,a+.15),i.bezierCurveTo(2,a-r,1,a+r,0,a),i.fill()}o(0,1.96,t.color),o(.74,1.23,"#f0fbff")}function Wg(i,t,e,n){let s=t.index,r=s===22,o=r?"#141923":s===0?"#f6ff36":s===11?"#ffab18":s<11?"#049ffd":"#91102f",l=r?"#101724":s>0&&s<11?"#ffffff":o,a=s%3?"#b16f46":"#653925",c=Math.sin(t.phase)*.18*t.run;i.fillStyle="#13382288",i.beginPath(),i.ellipse(.08,t.y,.53,.105,0,0,Qe),i.fill(),t.roll&&i.rotate(t.roll*(e*Math.cos(t.yaw)-n*Math.sin(t.yaw))),i.translate(0,.92),i.lineCap="round";for(let h of Ui){let u=h*(.17+c);i.lineWidth=.13,i.strokeStyle=a,ln(i,.09*h,-.79,u,-.09),ln(i,.21*h,-1.34,.31*h,-1.02+c*h),i.strokeStyle=o,ln(i,.14*h,-.38,u,-.09),i.strokeStyle="#172033",ln(i,u,-.06,u+.1,-.05)}i.fillStyle=l,i.fillRect(-.2,-1,.4,.36),i.fillStyle=o,i.fillRect(-.21,-1.5,.42,.55),i.fillRect(-.32,-1.49,.64,.19),or(i,0,-1.64,.15,a),or(i,0,-1.73,.12,"#191826")}function Xg(i){let t=[...Bl,"#95112b"].map(Hg),e=[],n=[],s=[],r=Array.from({length:23},(h,u)=>({index:u})),o={};for(let h of[0,1]){i[h].full=zl(h,!0);for(let u=0;u<42;u++){let f=Qe*u/42+.044*Math.sin(13*u+h),p=nn(h,(u*11+3*h)%Dn[h].rows,f);p.y+=1.04,p.seed=u*7+h,p.color=f>2.38&&f<2.73?"#91102f":u%3?"#0199ee":"#00459d",n.push(p)}}let l,a;function c(h,u,f){e.length=0,l=h,a=f;let p=u>11?1:0;for(let g of Zn){if(g.tier!==p||g.special)continue;let x=nn(p,12,(g.left+g.right)/2);if(!(Math.hypot(x.x-h,x.z-f)>26+75*(g.right-g.left))){for(let m=g.first;m<=g.last;m++)if(!(Math.abs(Dn[p].y+(m-1)*Dn[p].step+1.23-u)>4))for(let d=1;d<=g.rows[m-g.first];d++){let _=Jn(g,m,d),y=Math.hypot(_.x-h,_.z-f);y<.8||y>8||(_.y+=.9,_.fan=t[g.key.startsWith("os")?7:(d*17+m*5)%7],e.push(_))}}}}return(h,{x:u,y:f,z:p},g,x,m,d,_,y,v,w,T)=>{(u!==l||p!==a)&&c(u,f,p),ha(g,r,o),s.length=0;for(let A of[n,r,[o],e])for(let R of A){let S=R.x-u,M=R.y-f,D=R.z-p,F=y*S-v*D,P=T*F+w*M;if(P<.35||R.color&&P<14)continue;let N=_/P,B=x/2+N*(v*S+y*D),L=m/2+N*(w*F-T*M),O=N*(R.color?4.5:1.9);if(B<-O||L<-O||B>x+O||L>m+O)continue;let U=Math.round(L),W=Math.round(B);W>=0&&W<x&&U>=0&&U<m&&d[U*x+W]>1.06/P||(R.u=B,R.v=L,R.scale=N,s.push(R))}s.sort((A,R)=>A.scale-R.scale);for(let A of s)h.save(),h.translate(A.u,A.v),h.scale(A.scale,A.scale),A.fan?h.drawImage(A.fan,-.26,-.33,.52,.71):A.color?Gg(h,A,g):A===o?or(h,0,0,Math.max(.13,1.15/A.scale),"#fff"):Wg(h,A,v,y),h.restore()}}function mu(i){let t=i.getContext("2d",{alpha:!1}),e=document.createElement("canvas"),n=e.getContext("2d",{alpha:!1}),{faces:s,lights:r,crowd:o}=zg(),l=Bg(),a=Array.from({length:4},()=>({})),c=Array.from({length:6},()=>({})),h,u,f,p,g;return(x,m=!1,d=0)=>{let{x:_,y,z:v,yaw:w,pitch:T,fov:A}=x;if(!i.width||!i.height)return;let R=Math.min(1,Math.sqrt(49e4/(i.width*i.height))),S=Math.max(1,Math.round(i.width*R)),M=Math.max(1,Math.round(i.height*R));(!h||e.width!==S||e.height!==M)&&(e.width=S,e.height=M,h=n.createImageData(S,M),u=new Uint32Array(h.data.buffer),f=new Float32Array(S*M),g=null);let D=S/2,F=M/2,P=F/Math.tan(A*Math.PI/360),N=Math.sin(w),B=Math.cos(w),L=Math.sin(T),O=Math.cos(T);m&&!p&&(p=Xg(o));function U(){t.drawImage(e,0,0,i.width,i.height),m&&(t.save(),t.scale(i.width/S,i.height/M),p(t,x,d,S,M,f,P,N,B,L,O),t.restore())}if(g&&g.match===m&&g.x===_&&g.y===y&&g.z===v&&g.yaw===w&&g.pitch===T&&g.fov===A)return U();g={x:_,y,z:v,yaw:w,pitch:T,fov:A,match:m},f.fill(0);for(let W=0;W<M;W++){let K=Math.max(0,Math.min(1,1+((W-F)/P*O-L)*1.8))**2;u.fill(255<<24|54+124*K<<16|19+75*K<<8|3+18*K,W*S,(W+1)*S)}for(let W of s){for(let q=0;q<4;q++){let Q=W.corners[q],et=a[q],ht=Q.x-_,ft=Q.y-y,X=Q.z-v,Y=N*ht-B*X;et.x=B*ht+N*X,et.y=L*Y-O*ft,et.d=O*Y+L*ft,et.u=Q.u,et.v=Q.v}if(W.image.doubleSided){let[q,Q]=W.corners;if((q.z-v)*(Q.x-q.x)>(q.x-_)*(Q.z-q.z))for(let et of a)et.u=W.image.w-1-et.u}let K=kg(a,c,P,D,F);K>2&&Vg(c,K,m&&W.image.full||W.image,S,M,u,f)}n.putImageData(h,0,0),n.beginPath();for(let W of l){let K=!1;for(let q of W){let Q=q.x-_,et=q.z-v,ht=N*Q-B*et,ft=O*ht-L*y;if(ft<=.08){K=!1;continue}let X=D+P*(B*Q+N*et)/ft,Y=F+P*(L*ht+O*y)/ft;if(X>=0&&X<S&&Y>=0&&Y<M&&f[(Y|0)*S+(X|0)]>1.1/ft){K=!1;continue}K?n.lineTo(X,Y):n.moveTo(X,Y),K=!0}}n.strokeStyle="#f6ffe9df",n.lineWidth=Math.max(.85,.12*P/Math.hypot(_,y,v)),n.stroke(),n.globalCompositeOperation="lighter";for(let W of r){let K=W.x-_,q=W.y-y,Q=W.z-v,et=N*K-B*Q,ht=O*et+L*q;if(ht<1)continue;let ft=D+P*(B*K+N*Q)/ht,X=F+P*(L*et-O*q)/ht;if(ft<0||X<0||ft>=S||X>=M||f[(X|0)*S+(ft|0)]>1.08/ht)continue;let Y=Math.min(S*.14,P*10/ht),st=n.createRadialGradient(ft,X,0,ft,X,Y);st.addColorStop(0,"#d9faff"),st.addColorStop(.24,"#72bfff5f"),st.addColorStop(1,"#379bff00"),n.fillStyle=st,n.fillRect(ft-Y,X-Y,2*Y,2*Y)}n.globalCompositeOperation="source-over",U()}}var da=(i,t,e)=>Math.max(t,Math.min(i,e)),kl=i=>Math.atan2(Math.sin(i),Math.cos(i)),pa=matchMedia("(prefers-reduced-motion: reduce)"),Vl=matchMedia("(pointer:coarse)").matches;function zv(i,t,e,n){let s,r,o,l,a,c=!1,h=1,u=!0,f=0,p=0,g,x,m,d=!1,_,y,v=1,w=0,T=0,A=!1,R=!0,S=!1,M=!1,D=!1,F=null;function P(){D&&(D=!1,n.follow(!1),F&&(R=F.auto,m.fov=R?ua(v):F.value,F=null),U())}function N(){if(!(!S||!o||y||!c)){if(D){P();return}Pt(),e(),D=!0,n.follow(!0),F={auto:R,value:m.fov},R=!1,m.fov=Math.min(m.fov,v<1?42:36),U()}}function B(vt,tt){if(c){vt||P(),S=vt,M=tt;try{o?.mode(vt)}catch{et()}f=0,U()}}let L=new Map,O=()=>{s=document.createElement("canvas"),s.tabIndex=0,s.setAttribute("aria-label","Vista a 360 gradi. Usa le frecce o trascina, pi\xF9 e meno per lo zoom, zero per ricentrare."),i.replaceChildren(s),St()};function U(){c&&!a&&!document.hidden&&(a=requestAnimationFrame(Q))}function W(){if(w=Math.max(1,i.clientWidth),T=Math.max(1,i.clientHeight),v=w/T,R&&m&&(m.fov=ua(v)),r){let vt=Math.min(devicePixelRatio,Vl?1.8:1.75,Math.sqrt(295e4/(w*T))),tt=A?vt:Math.min(h,vt);r.setSize(Math.round(w*tt),Math.round(T*tt),!1)}else{let vt=Math.min(devicePixelRatio,1200/Math.max(w,T));s.width=Math.round(w*vt),s.height=Math.round(T*vt)}u=!1}function K(){y&&(y=null,f=0,Object.assign(x,g,m),n.stop(),U())}function q(){!o||!c||(P(),Pt(),y&&K(),ht(),y={path:pu(_),elapsed:0},n.start(),f=0,U())}function Q(vt){if(a=0,!c||document.hidden)return;let tt=S&&!M;if(tt&&f&&!u&&!d&&!y&&!st&&vt-f<(l?97:31)){U();return}u&&W();let Mt=!1,Yt=x,Wt=0,C=f?Math.max(.01,vt-f):16,b=S?n.gameTime():0,G=S&&o?.play(b);if(y&&(f&&(y.elapsed+=Math.min(C,240)*.001),Wt=y.elapsed,Wt>=8.6?K():(Yt=y.path(Wt,v),Mt=!0)),!y){if(D&&G){let J=G.x-g.x,At=g.z-G.z;m.yaw=x.yaw+kl(Math.atan2(J,At)-x.yaw),m.pitch=Math.atan2(G.y-g.y,Math.hypot(J,At))}let nt=pa.matches?1:1-Math.exp(-Math.min(C,520)/(d?18:st?82:D?165:65));for(let J of["pitch","yaw","fov"])x[J]+=(m[J]-x[J])*nt,Math.abs(x[J]-m[J])>3e-4?Mt=!0:x[J]=m[J]}if((Mt||tt)&&f>0&&C>0){p=.84*p+.16*Math.min(180,C);let nt=Vl&&devicePixelRatio>=2?1:.8;r&&p>48&&h>nt&&(h=Math.max(nt,h-.25),u=!0,p=0)}let j=!Mt&&!d&&!st&&!tt;A!==j&&(A=j,u=!0),u&&W();try{l?l(x,S,b):(o.render(r,Yt,v,b),y&&n.progress(Wt/8.6,Yt.y,o.project(g)))}catch{if(!l){et();return}t("Impossibile disegnare la visuale. Scegli un altro posto.")}f=Mt||tt?vt:0,f&&U()}function et(){l||(K(),P(),Pt(),L.clear(),d=!1,o?.dispose(),r?.dispose(),r=o=null,O(),l=mu(s),u=!0,s.dataset.mode="leggera",n.disable(),c&&s.focus({preventScroll:!0}),t("Modalit\xE0 leggera \xB7 Visuale semplificata"),U())}function ht(){R=!0,m={yaw:Math.atan2(-g.x,g.z),pitch:-Math.atan2(g.y,Math.hypot(g.x,g.z)),fov:ua(i.clientWidth/i.clientHeight)},x&&(x.yaw=m.yaw+kl(x.yaw-m.yaw)),U()}function ft(){K(),P(),mt=null,ht(),e()}function X(vt){K(),F=null,R=!1,m.fov=da(m.fov*vt,24,106),e(),U()}function Y(vt,tt){K(),P(),m.yaw+=vt,m.pitch=da(m.pitch+tt,-1.37,1.3),e(),U()}let st=!1,mt=null,at,Tt=0,se=new rn,I=new k;function qt(vt){if(!st||document.hidden||vt.alpha==null||vt.beta==null||vt.gamma==null)return;clearTimeout(at);let tt=Math.PI/180;se.set(vt.beta*tt,vt.gamma*tt,vt.alpha*tt,"ZXY"),I.set(0,0,-1).applyEuler(se);let Mt=Math.atan2(I.x,I.y),Yt=Math.asin(da(I.z,-1,1));if(mt&&!d){let Wt=kl(Mt-mt.yaw),C=Yt-mt.pitch;if(Math.abs(Wt)<.85&&Math.abs(C)<.7&&(Math.abs(Wt)>9e-4||Math.abs(C)>9e-4))Y(Wt,C);else if(Math.abs(Wt)+Math.abs(C)<.001)return}mt={yaw:Mt,pitch:Yt}}function Pt(){++Tt,clearTimeout(at),window.removeEventListener("deviceorientation",qt),st=!1,mt=null,n.gyro(!1),U()}async function Ut(){if(st)return Pt();P();let vt=++Tt;try{let tt=window.DeviceOrientationEvent;if(!tt||tt.requestPermission&&await tt.requestPermission()!=="granted")throw Error();if(vt!==Tt||!c||y)return;st=!0,n.gyro(!0),e(),window.addEventListener("deviceorientation",qt),at=setTimeout(()=>{Pt(),t("Sensore non disponibile. Trascina per esplorare.")},4e3)}catch{Pt(),t("Sensore non attivo. Trascina per esplorare.")}}function St(){let vt=()=>{let[tt,Mt]=L.values();return Mt?[(tt.x+Mt.x)/2,(tt.y+Mt.y)/2,Math.max(3,Math.hypot(tt.x-Mt.x,tt.y-Mt.y))]:[tt.x,tt.y,0]};s.onpointerdown=tt=>{tt.button!==0||!c||(K(),s.setPointerCapture(tt.pointerId),L.set(tt.pointerId,{x:tt.clientX,y:tt.clientY}),d=!0,e())},s.onpointermove=tt=>{if(!L.has(tt.pointerId))return;let[Mt,Yt,Wt]=vt();L.set(tt.pointerId,{x:tt.clientX,y:tt.clientY});let[C,b,G]=vt(),j=m.fov*.018/i.clientHeight;Y((Mt-C)*j,(b-Yt)*j),Wt&&G&&X(Wt/G)},s.onpointerup=s.onlostpointercapture=s.onpointercancel=tt=>{L.delete(tt.pointerId),d=!!L.size,U()},s.onwheel=tt=>{tt.preventDefault(),X(Math.exp(da(tt.deltaY*.0011,-.28,.28)))},s.onkeydown=tt=>{if(y&&(tt.key===" "||tt.key==="Enter")){tt.preventDefault(),K();return}let Mt={ArrowLeft:()=>Y(-.12,0),ArrowRight:()=>Y(.12,0),ArrowUp:()=>Y(0,.1),ArrowDown:()=>Y(0,-.1),"+":()=>X(.87),"=":()=>X(.87),"-":()=>X(1.15),0:ft}[tt.key];typeof Mt=="function"&&(tt.preventDefault(),Mt())}}O();try{r=new Ko({canvas:s,antialias:!0,alpha:!1,powerPreference:"high-performance"}),s.dataset.mode="3d",h=Math.min(devicePixelRatio,Vl?1.3:1.5),o=du(),s.addEventListener("webglcontextlost",vt=>{vt.preventDefault(),et()},{once:!0})}catch(vt){r&&console.warn(vt),et()}return new ResizeObserver(()=>{u=!0,mt=null,U()}).observe(i),pa.addEventListener("change",()=>{pa.matches&&K()}),document.addEventListener("visibilitychange",()=>{f=0,mt=null,L.clear(),d=!1,U()}),{get canvas(){return s},get flying(){return!!y},zoom:X,reset:ft,fly:q,finish:K,toggleMotion:Ut,stopMotion:Pt,configure:B,toggleFollow:N,go(vt,tt){let{x:Mt,y:Yt,z:Wt}=vt.p;c=!0,u=!0,K(),P(),Pt(),B(n.match,n.frozen);let C=g&&Math.hypot(Mt-g.x,Wt-g.z,Yt+1.23-g.y)<2.7;_=vt,g={x:Mt,y:Yt+1.23,z:Wt},!C||tt||!x?(ht(),x={...g,...m}):Object.assign(x,g),o?.update(g),tt&&s.focus({preventScroll:!0}),!pa.matches&&!l&&(tt||!C)&&q(),U()},pause(){c=!1,K(),P(),Pt(),d=!1,L.clear(),cancelAnimationFrame(a),a=0}}}export{zv as createScene};
