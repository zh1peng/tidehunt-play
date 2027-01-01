(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Vf=0,gu=1,Gf=2;var Ha=1,Hf=2,Ur=3,Xi=0,si=1,Me=2,Yi=0,Os=1,Zi=2,vu=3,xu=4,Wf=5,ps=100,$f=101,Xf=102,qf=103,Yf=104,Zf=200,jf=201,Jf=202,Kf=203,jo=204,Jo=205,Qf=206,tp=207,ep=208,ip=209,np=210,sp=211,rp=212,ap=213,op=214,Al=0,El=1,Cl=2,Bs=3,Rl=4,kl=5,Il=6,Pl=7,yu=0,lp=1,cp=2,hn=0,bu=1,_u=2,Mu=3,wu=4,Su=5,Tu=6,Au=7;var Eu=300,ys=301,qs=302,Ll=303,Dl=304,Wa=306,Xn=1e3,En=1001,Ko=1002,Je=1003,hp=1004;var $a=1005;var Be=1006,Fl=1007;var ji=1008;var gi=1009,Cu=1010,Ru=1011,zr=1012,Nl=1013,zi=1014,un=1015,In=1016,Ul=1017,zl=1018,Or=1020,ku=35902,Iu=35899,Pu=1021,Lu=1022,Ti=1023,Cn=1026,bs=1027,Du=1028,Ol=1029,Ys=1030,Bl=1031;var Vl=1033,Xa=33776,qa=33777,Ya=33778,Za=33779,Gl=35840,Hl=35841,Wl=35842,$l=35843,Xl=36196,ql=37492,Yl=37496,Zl=37488,jl=37489,Jl=37490,Kl=37491,Ql=37808,tc=37809,ec=37810,ic=37811,nc=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,vc=36284,xc=36285,yc=36286;var ga=2300,Qo=2301,Yo=2302,ru=2400,au=2401,ou=2402;var up=3200;var dp=0,fp=1,dn="",Di="srgb",Vs="srgb-linear",va="linear",Se="srgb";var Us=7680;var lu=519,pp=512,mp=513,gp=514,bc=515,vp=516,xp=517,_c=518,yp=519,cu=35044,Zs=35048;var Fu="300 es",ln=2e3,xa=2001;function Nu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function M1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Tr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bp(){let n=Tr("canvas");return n.style.display="block",n}var xf={},Ar=null;function Uu(...n){let t="THREE."+n.shift();Ar?Ar("log",t,...n):console.log(t,...n)}function jt(...n){let t="THREE."+n.shift();Ar?Ar("warn",t,...n):console.warn(t,...n)}function qt(...n){let t="THREE."+n.shift();Ar?Ar("error",t,...n):console.error(t,...n)}function Er(...n){let t=n.join(" ");t in xf||(xf[t]=!0,jt(...n))}function _p(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lh=Math.PI/180,tl=180/Math.PI;function Br(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[n&255]+li[n>>8&255]+li[n>>16&255]+li[n>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function w1(n,t){return(n%t+t)%t}function Dh(n,t,e){return(1-e)*n+e*t}function la(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Si(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var tt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],v=r[a+2],g=r[a+3];if(o<=0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o>=1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==v){let p=l*d+c*f+h*v+u*g;p<0&&(d=-d,f=-f,v=-v,g=-g,p=-p);let m=1-o;if(p<.9995){let x=Math.acos(p),_=Math.sin(x);m=Math.sin(m*x)/_,o=Math.sin(o*x)/_,l=l*m+d*o,c=c*m+f*o,h=h*m+v*o,u=u*m+g*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+v*o,u=u*m+g*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],v=r[a+3];return t[e]=o*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-o*f,t[e+2]=c*v+h*f+o*d-l*u,t[e+3]=h*v-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fh.copy(this).projectOnVector(t),this.sub(Fh)}reflect(t){return this.sub(Fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fh=new N,yf=new Yn,se=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],v=i[8],g=s[0],p=s[3],m=s[6],x=s[1],_=s[4],y=s[7],w=s[2],T=s[5],A=s[8];return r[0]=a*g+o*x+l*w,r[3]=a*p+o*_+l*T,r[6]=a*m+o*y+l*A,r[1]=c*g+h*x+u*w,r[4]=c*p+h*_+u*T,r[7]=c*m+h*y+u*A,r[2]=d*g+f*x+v*w,r[5]=d*p+f*_+v*T,r[8]=d*m+f*y+v*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,v=e*u+i*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(o*i-s*a)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Nh.makeScale(t,e)),this}rotate(t){return this.premultiply(Nh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nh=new se,bf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S1(){let n={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===dn?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Er("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Er("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vs]:{primaries:t,whitePoint:i,transfer:va,toXYZ:bf,fromXYZ:_f,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:bf,fromXYZ:_f,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),n}var me=S1();function $n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ur,el=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ur===void 0&&(ur=Tr("canvas")),ur.width=t.width,ur.height=t.height;let s=ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ur}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($n(e[i]/255)*255):e[i]=$n(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},T1=0,Cr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uh(s[a].image)):r.push(Uh(s[a]))}else r=Uh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Uh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?el.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var A1=0,zh=new N,ui=class n extends qn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=En,s=En,r=Be,a=ji,o=Ti,l=gi,c=n.DEFAULT_ANISOTROPY,h=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=Br(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zh).x}get height(){return this.source.getSize(zh).y}get depth(){return this.source.getSize(zh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xn:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xn:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=Eu;ui.DEFAULT_ANISOTROPY=1;var ee=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(v+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(f+1)/2,w=(m+1)/2,T=(h+d)/4,A=(u+g)/4,C=(v+p)/4;return _>y&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=T/i,r=A/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=C/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=A/r,s=C/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-v)*(p-v)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-v)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends qn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new ui(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends il{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ya=class extends ui{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rr=class extends ui{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),To.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(t.matrixWorld),this.union(To)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ca),Ao.subVectors(this.max,ca),dr.subVectors(t.a,ca),fr.subVectors(t.b,ca),pr.subVectors(t.c,ca),os.subVectors(fr,dr),ls.subVectors(pr,fr),Ls.subVectors(dr,pr);let e=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Ls.z,Ls.y,os.z,0,-os.x,ls.z,0,-ls.x,Ls.z,0,-Ls.x,-os.y,os.x,0,-ls.y,ls.x,0,-Ls.y,Ls.x,0];return!Oh(e,dr,fr,pr,Ao)||(e=[1,0,0,0,1,0,0,0,1],!Oh(e,dr,fr,pr,Ao))?!1:(Eo.crossVectors(os,ls),e=[Eo.x,Eo.y,Eo.z],Oh(e,dr,fr,pr,Ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},On=[new N,new N,new N,new N,new N,new N,new N,new N],rn=new N,To=new ms,dr=new N,fr=new N,pr=new N,os=new N,ls=new N,Ls=new N,ca=new N,Ao=new N,Eo=new N,Ds=new N;function Oh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ds.fromArray(n,r);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=t.dot(Ds),c=e.dot(Ds),h=i.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var E1=new ms,ha=new N,Bh=new N,Zn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):E1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ha.subVectors(t,this.center);let e=ha.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ha,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ha.copy(t.center).add(Bh)),this.expandByPoint(ha.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bn=new N,Vh=new N,Co=new N,cs=new N,Gh=new N,Ro=new N,Hh=new N,ba=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Vh.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),cs.copy(this.origin).sub(Vh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Co),o=cs.dot(this.direction),l=-cs.dot(Co),c=cs.lengthSq(),h=Math.abs(1-a*a),u,d,f,v;if(h>0)if(u=a*l-o,d=a*o-l,v=r*h,u>=0)if(d>=-v)if(d<=v){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vh).addScaledVector(Co,d),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let i=Bn.dot(this.direction),s=Bn.dot(Bn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,i,s,r){Gh.subVectors(e,t),Ro.subVectors(i,t),Hh.crossVectors(Gh,Ro);let a=this.direction.dot(Hh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;cs.subVectors(this.origin,t);let l=o*this.direction.dot(Ro.crossVectors(cs,Ro));if(l<0)return null;let c=o*this.direction.dot(Gh.cross(cs));if(c<0||l+c>a)return null;let h=-o*cs.dot(Hh);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,v,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,v,g,p)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,v,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=v,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,i=t.elements,s=1/mr.setFromMatrixColumn(t,0).length(),r=1/mr.setFromMatrixColumn(t,1).length(),a=1/mr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,v=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=v+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d+g*o,e[4]=v*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-v,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d-g*o,e[4]=-a*u,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,v=o*h,g=o*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=g-d*u,e[8]=v*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*l,f=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C1,t,R1)}lookAt(t,e,i){let s=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),hs.crossVectors(i,Pi),hs.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),hs.crossVectors(i,Pi)),hs.normalize(),ko.crossVectors(Pi,hs),s[0]=hs.x,s[4]=ko.x,s[8]=Pi.x,s[1]=hs.y,s[5]=ko.y,s[9]=Pi.y,s[2]=hs.z,s[6]=ko.z,s[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],v=i[2],g=i[6],p=i[10],m=i[14],x=i[3],_=i[7],y=i[11],w=i[15],T=s[0],A=s[4],C=s[8],M=s[12],b=s[1],E=s[5],L=s[9],I=s[13],D=s[2],U=s[6],B=s[10],G=s[14],X=s[3],at=s[7],et=s[11],j=s[15];return r[0]=a*T+o*b+l*D+c*X,r[4]=a*A+o*E+l*U+c*at,r[8]=a*C+o*L+l*B+c*et,r[12]=a*M+o*I+l*G+c*j,r[1]=h*T+u*b+d*D+f*X,r[5]=h*A+u*E+d*U+f*at,r[9]=h*C+u*L+d*B+f*et,r[13]=h*M+u*I+d*G+f*j,r[2]=v*T+g*b+p*D+m*X,r[6]=v*A+g*E+p*U+m*at,r[10]=v*C+g*L+p*B+m*et,r[14]=v*M+g*I+p*G+m*j,r[3]=x*T+_*b+y*D+w*X,r[7]=x*A+_*E+y*U+w*at,r[11]=x*C+_*L+y*B+w*et,r[15]=x*M+_*I+y*G+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],g=t[7],p=t[11],m=t[15],x=l*f-c*d,_=o*f-c*u,y=o*d-l*u,w=a*f-c*h,T=a*d-l*h,A=a*u-o*h;return e*(g*x-p*_+m*y)-i*(v*x-p*w+m*T)+s*(v*_-g*w+m*A)-r*(v*y-g*T+p*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],g=t[13],p=t[14],m=t[15],x=u*p*c-g*d*c+g*l*f-o*p*f-u*l*m+o*d*m,_=v*d*c-h*p*c-v*l*f+a*p*f+h*l*m-a*d*m,y=h*g*c-v*u*c+v*o*f-a*g*f-h*o*m+a*u*m,w=v*u*l-h*g*l-v*o*d+a*g*d+h*o*p-a*u*p,T=e*x+i*_+s*y+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=x*A,t[1]=(g*d*r-u*p*r-g*s*f+i*p*f+u*s*m-i*d*m)*A,t[2]=(o*p*r-g*l*r+g*s*c-i*p*c-o*s*m+i*l*m)*A,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*A,t[4]=_*A,t[5]=(h*p*r-v*d*r+v*s*f-e*p*f-h*s*m+e*d*m)*A,t[6]=(v*l*r-a*p*r-v*s*c+e*p*c+a*s*m-e*l*m)*A,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*A,t[8]=y*A,t[9]=(v*u*r-h*g*r-v*i*f+e*g*f+h*i*m-e*u*m)*A,t[10]=(a*g*r-v*o*r+v*i*c-e*g*c-a*i*m+e*o*m)*A,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*A,t[12]=w*A,t[13]=(h*g*s-v*u*s+v*i*d-e*g*d-h*i*p+e*u*p)*A,t[14]=(v*o*s-a*g*s-v*i*l+e*g*l+a*i*p-e*o*p)*A,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,v=r*u,g=a*h,p=a*u,m=o*u,x=l*c,_=l*h,y=l*u,w=i.x,T=i.y,A=i.z;return s[0]=(1-(g+m))*w,s[1]=(f+y)*w,s[2]=(v-_)*w,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(d+m))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(v+_)*A,s[9]=(p-x)*A,s[10]=(1-(d+g))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;if(t.x=s[12],t.y=s[13],t.z=s[14],this.determinant()===0)return i.set(1,1,1),e.identity(),this;let r=mr.set(s[0],s[1],s[2]).length(),a=mr.set(s[4],s[5],s[6]).length(),o=mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),an.copy(this);let c=1/r,h=1/a,u=1/o;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,e.setFromRotationMatrix(an),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ln,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),v,g;if(l)v=r/(a-r),g=a*r/(a-r);else if(o===ln)v=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===xa)v=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ln,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),v,g;if(l)v=1/(a-r),g=a/(a-r);else if(o===ln)v=-2/(a-r),g=-(a+r)/(a-r);else if(o===xa)v=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},mr=new N,an=new He,C1=new N(0,0,0),R1=new N(1,1,1),hs=new N,ko=new N,Pi=new N,Mf=new He,wf=new Yn,Rn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wf.setFromEuler(this),this.setFromQuaternion(wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},k1=0,Sf=new N,gr=new Yn,Vn=new He,Io=new N,ua=new N,I1=new N,P1=new Yn,Tf=new N(1,0,0),Af=new N(0,1,0),Ef=new N(0,0,1),Cf={type:"added"},L1={type:"removed"},vr={type:"childadded",child:null},Wh={type:"childremoved",child:null},Fi=class n extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Rn,i=new Yn,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new se}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(Tf,t)}rotateY(t){return this.rotateOnAxis(Af,t)}rotateZ(t){return this.rotateOnAxis(Ef,t)}translateOnAxis(t,e){return Sf.copy(t).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tf,t)}translateY(t){return this.translateOnAxis(Af,t)}translateZ(t){return this.translateOnAxis(Ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Io.copy(t):Io.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(ua,Io,this.up):Vn.lookAt(Io,ua,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Vn),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cf),vr.child=t,this.dispatchEvent(vr),vr.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(L1),Wh.child=t,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cf),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,t,I1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,P1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Fi.DEFAULT_UP=new N(0,1,0);Fi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=new N,Gn=new N,$h=new N,Hn=new N,xr=new N,yr=new N,Rf=new N,Xh=new N,qh=new N,Yh=new N,Zh=new ee,jh=new ee,Jh=new ee,fs=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),on.subVectors(t,e),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){on.subVectors(s,e),Gn.subVectors(i,e),$h.subVectors(t,e);let a=on.dot(on),o=on.dot(Gn),l=on.dot($h),c=Gn.dot(Gn),h=Gn.dot($h),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,v=(a*h-o*l)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Zh.setScalar(0),jh.setScalar(0),Jh.setScalar(0),Zh.fromBufferAttribute(t,e),jh.fromBufferAttribute(t,i),Jh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zh,r.x),a.addScaledVector(jh,r.y),a.addScaledVector(Jh,r.z),a}static isFrontFacing(t,e,i,s){return on.subVectors(i,e),Gn.subVectors(t,e),on.cross(Gn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),on.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;xr.subVectors(s,i),yr.subVectors(r,i),Xh.subVectors(t,i);let l=xr.dot(Xh),c=yr.dot(Xh);if(l<=0&&c<=0)return e.copy(i);qh.subVectors(t,s);let h=xr.dot(qh),u=yr.dot(qh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(xr,a);Yh.subVectors(t,r);let f=xr.dot(Yh),v=yr.dot(Yh);if(v>=0&&f<=v)return e.copy(r);let g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector(yr,o);let p=h*v-f*u;if(p<=0&&u-h>=0&&f-v>=0)return Rf.subVectors(r,s),o=(u-h)/(u-h+(f-v)),e.copy(s).addScaledVector(Rf,o);let m=1/(p+g+d);return a=g*m,o=d*m,e.copy(i).addScaledVector(xr,a).addScaledVector(yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Po={h:0,s:0,l:0};function Kh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var fe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=w1(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Kh(a,r,t+1/3),this.g=Kh(a,r,t),this.b=Kh(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Di){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Di){let i=Mp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Di){return me.workingToColorSpace(ci.copy(this),t),Math.round(he(ci.r*255,0,255))*65536+Math.round(he(ci.g*255,0,255))*256+Math.round(he(ci.b*255,0,255))}getHexString(t=Di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(ci.copy(this),e);let i=ci.r,s=ci.g,r=ci.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(ci.copy(this),e),t.r=ci.r,t.g=ci.g,t.b=ci.b,t}getStyle(t=Di){me.workingToColorSpace(ci.copy(this),t);let e=ci.r,i=ci.g,s=ci.b;return t!==Di?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(us),this.setHSL(us.h+t,us.s+e,us.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(us),t.getHSL(Po);let i=Dh(us.h,Po.h,e),s=Dh(us.s,Po.s,e),r=Dh(us.l,Po.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new fe;fe.NAMES=Mp;var D1=0,gs=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Os,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=Jo,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jo&&(i.blendSrc=this.blendSrc),this.blendDst!==Jo&&(i.blendDst=this.blendDst),this.blendEquation!==ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ma=class extends gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new N,Lo=new tt,F1=0,ii=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=cu,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=la(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Si(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=la(e,this.array)),e}setX(t,e){return this.normalized&&(e=Si(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=la(e,this.array)),e}setY(t,e){return this.normalized&&(e=Si(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=la(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Si(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=la(e,this.array)),e}setW(t,e){return this.normalized&&(e=Si(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Si(e,this.array),i=Si(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Si(e,this.array),i=Si(i,this.array),s=Si(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Si(e,this.array),i=Si(i,this.array),s=Si(s,this.array),r=Si(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cu&&(t.usage=this.usage),t}};var wa=class extends ii{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Sa=class extends ii{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends ii{constructor(t,e,i){super(new Float32Array(t),e,i)}},N1=0,$i=new He,Qh=new Fi,br=new N,Li=new ms,da=new ms,ei=new N,ge=class n extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nu(t)?Sa:wa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $i.makeRotationFromQuaternion(t),this.applyMatrix4($i),this}rotateX(t){return $i.makeRotationX(t),this.applyMatrix4($i),this}rotateY(t){return $i.makeRotationY(t),this.applyMatrix4($i),this}rotateZ(t){return $i.makeRotationZ(t),this.applyMatrix4($i),this}translate(t,e,i){return $i.makeTranslation(t,e,i),this.applyMatrix4($i),this}scale(t,e,i){return $i.makeScale(t,e,i),this.applyMatrix4($i),this}lookAt(t){return Qh.lookAt(t),Qh.updateMatrix(),this.applyMatrix4(Qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(ei.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(ei),ei.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(ei)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Li.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];da.setFromBufferAttribute(o),this.morphTargetsRelative?(ei.addVectors(Li.min,da.min),Li.expandByPoint(ei),ei.addVectors(Li.max,da.max),Li.expandByPoint(ei)):(Li.expandByPoint(da.min),Li.expandByPoint(da.max))}Li.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ei.fromBufferAttribute(o,c),l&&(br.fromBufferAttribute(t,c),ei.add(br)),s=Math.max(s,i.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ii(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new N,l[C]=new N;let c=new N,h=new N,u=new N,d=new tt,f=new tt,v=new tt,g=new N,p=new N;function m(C,M,b){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,M),v.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),v.sub(d);let E=1/(f.x*v.y-v.x*f.y);isFinite(E)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(E),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(E),o[C].add(g),o[M].add(g),o[b].add(g),l[C].add(p),l[M].add(p),l[b].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,M=x.length;C<M;++C){let b=x[C],E=b.start,L=b.count;for(let I=E,D=E+L;I<D;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new N,y=new N,w=new N,T=new N;function A(C){w.fromBufferAttribute(s,C),T.copy(w);let M=o[C];_.copy(M),_.sub(w.multiplyScalar(w.dot(M))).normalize(),y.crossVectors(T,M);let E=y.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,E)}for(let C=0,M=x.length;C<M;++C){let b=x[C],E=b.start,L=b.count;for(let I=E,D=E+L;I<D;I+=3)A(t.getX(I+0)),A(t.getX(I+1)),A(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ii(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let v=t.getX(d+0),g=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,v=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let m=0;m<h;m++)d[v++]=c[f++]}return new ii(d,h,u)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kf=new He,Fs=new ba,Do=new Zn,If=new N,Fo=new N,No=new N,Uo=new N,tu=new N,zo=new N,Pf=new N,Oo=new N,Kt=class extends Fi{constructor(t=new ge,e=new Ma){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(tu.fromBufferAttribute(u,t),a?zo.addScaledVector(tu,h):zo.addScaledVector(tu.sub(e),h))}e.add(zo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(Do.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(Do,If)===null||Fs.origin.distanceToSquared(If)>(t.far-t.near)**2))&&(kf.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(kf),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=d.length;v<g;v++){let p=d[v],m=a[p.materialIndex],x=Math.max(p.start,f.start),_=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=x,w=_;y<w;y+=3){let T=o.getX(y),A=o.getX(y+1),C=o.getX(y+2);s=Bo(this,m,t,i,c,h,u,T,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let p=v,m=g;p<m;p+=3){let x=o.getX(p),_=o.getX(p+1),y=o.getX(p+2);s=Bo(this,a,t,i,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,g=d.length;v<g;v++){let p=d[v],m=a[p.materialIndex],x=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=x,w=_;y<w;y+=3){let T=y,A=y+1,C=y+2;s=Bo(this,m,t,i,c,h,u,T,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let p=v,m=g;p<m;p+=3){let x=p,_=p+1,y=p+2;s=Bo(this,a,t,i,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function U1(n,t,e,i,s,r,a,o){let l;if(t.side===si?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Xi,o),l===null)return null;Oo.copy(o),Oo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Oo);return c<e.near||c>e.far?null:{distance:c,point:Oo.clone(),object:n}}function Bo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Fo),n.getVertexPosition(l,No),n.getVertexPosition(c,Uo);let h=U1(n,t,e,i,Fo,No,Uo,Pf);if(h){let u=new N;fs.getBarycoord(Pf,Fo,No,Uo,u),s&&(h.uv=fs.getInterpolatedAttribute(s,o,l,c,u,new tt)),r&&(h.uv1=fs.getInterpolatedAttribute(r,o,l,c,u,new tt)),a&&(h.normal=fs.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};fs.getNormal(Fo,No,Uo,d.normal),h.face=d,h.barycoord=u}return h}var kr=class n extends ge{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function v(g,p,m,x,_,y,w,T,A,C,M){let b=y/A,E=w/C,L=y/2,I=w/2,D=T/2,U=A+1,B=C+1,G=0,X=0,at=new N;for(let et=0;et<B;et++){let j=et*E-I;for(let Lt=0;Lt<U;Lt++){let mt=Lt*b-L;at[g]=mt*x,at[p]=j*_,at[m]=D,c.push(at.x,at.y,at.z),at[g]=0,at[p]=0,at[m]=T>0?1:-1,h.push(at.x,at.y,at.z),u.push(Lt/A),u.push(1-et/C),G+=1}}for(let et=0;et<C;et++)for(let j=0;j<A;j++){let Lt=d+j+U*et,mt=d+j+U*(et+1),kt=d+(j+1)+U*(et+1),Yt=d+(j+1)+U*et;l.push(Lt,mt,Yt),l.push(mt,kt,Yt),X+=6}o.addGroup(f,X,M),f+=X,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function js(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function di(n){let t={};for(let e=0;e<n.length;e++){let i=js(n[e]);for(let s in i)t[s]=i[s]}return t}function z1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function zu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var wp={clone:js,merge:di},O1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O1,this.fragmentShader=B1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=z1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Gs=class extends Fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ds=new N,Lf=new tt,Df=new tt,hi=class extends Gs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(Lh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,Lf,Df),e.subVectors(Df,Lf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_r=-90,Mr=1,nl=class extends Fi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hi(_r,Mr,t,e);s.layers=this.layers,this.add(s);let r=new hi(_r,Mr,t,e);r.layers=this.layers,this.add(r);let a=new hi(_r,Mr,t,e);a.layers=this.layers,this.add(a);let o=new hi(_r,Mr,t,e);o.layers=this.layers,this.add(o);let l=new hi(_r,Mr,t,e);l.layers=this.layers,this.add(l);let c=new hi(_r,Mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Ta=class extends ui{constructor(t=[],e=ys,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Aa=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kr(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:Yi});r.uniforms.tEquirect.value=e;let a=new Kt(s,r),o=e.minFilter;return e.minFilter===ji&&(e.minFilter=Be),new nl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Wn=class extends Fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},V1={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,i),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Wn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var cn=class extends Fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var sl=class extends ui{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Je,h=Je,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class extends ii{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var eu=new N,G1=new N,H1=new se,An=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=eu.subVectors(i,e).cross(G1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(eu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||H1.getNormalMatrix(t),s=this.coplanarPoint(eu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ns=new Zn,W1=new tt(.5,.5),Vo=new N,Ea=class{constructor(t=new An,e=new An,i=new An,s=new An,r=new An,a=new An){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ln,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],v=r[8],g=r[9],p=r[10],m=r[11],x=r[12],_=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,m-v,w-x).normalize(),s[1].setComponents(c+a,f+h,m+v,w+x).normalize(),s[2].setComponents(c+o,f+u,m+g,w+_).normalize(),s[3].setComponents(c-o,f-u,m-g,w-_).normalize(),i)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,f-d,m-p,w-y).normalize();else if(s[4].setComponents(c-l,f-d,m-p,w-y).normalize(),e===ln)s[5].setComponents(c+l,f+d,m+p,w+y).normalize();else if(e===xa)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);let e=W1.distanceTo(t.center);return Ns.radius=.7071067811865476+e,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rl=class extends gs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ff=new He,hu=new ba,Go=new Zn,Ho=new N,Ca=class extends Fi{constructor(t=new ge,e=new rl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,t.ray.intersectsSphere(Go)===!1)return;Ff.copy(s).invert(),hu.copy(t.ray).applyMatrix4(Ff);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let v=d,g=f;v<g;v++){let p=c.getX(v);Ho.fromBufferAttribute(u,p),Nf(Ho,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let v=d,g=f;v<g;v++)Ho.fromBufferAttribute(u,v),Nf(Ho,v,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nf(n,t,e,i,s,r,a){let o=hu.distanceSqToPoint(n);if(o<e){let l=new N;hu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ra=class extends ui{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Je,this.minFilter=Je,this.generateMipmaps=!1,this.needsUpdate=!0}};var kn=class extends ui{constructor(t,e,i=zi,s,r,a,o=Je,l=Je,c,h=Cn,u=1){if(h!==Cn&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},al=class extends kn{constructor(t,e=zi,i=ys,s,r,a=Je,o=Je,l,c=Cn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ka=class extends ui{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Pr=class n extends ge{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],v=0,g=[],p=i/2,m=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function x(){let y=new N,w=new N,T=0,A=(e-t)/i;for(let C=0;C<=r;C++){let M=[],b=C/r,E=b*(e-t)+t;for(let L=0;L<=s;L++){let I=L/s,D=I*l+o,U=Math.sin(D),B=Math.cos(D);w.x=E*U,w.y=-b*i+p,w.z=E*B,u.push(w.x,w.y,w.z),y.set(U,A,B).normalize(),d.push(y.x,y.y,y.z),f.push(I,1-b),M.push(v++)}g.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let b=g[M][C],E=g[M+1][C],L=g[M+1][C+1],I=g[M][C+1];(t>0||M!==0)&&(h.push(b,E,I),T+=3),(e>0||M!==r-1)&&(h.push(E,L,I),T+=3)}c.addGroup(m,T,0),m+=T}function _(y){let w=v,T=new tt,A=new N,C=0,M=y===!0?t:e,b=y===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*b,0),d.push(0,b,0),f.push(.5,.5),v++;let E=v;for(let L=0;L<=s;L++){let D=L/s*l+o,U=Math.cos(D),B=Math.sin(D);A.x=M*B,A.y=p*b,A.z=M*U,u.push(A.x,A.y,A.z),d.push(0,b,0),T.x=U*.5+.5,T.y=B*.5*b+.5,f.push(T.x,T.y),v++}for(let L=0;L<s;L++){let I=w+L,D=E+L;y===!0?h.push(D,D+1,I):h.push(D+1,D,I),C+=3}c.addGroup(m,C,y===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new tt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new He;for(let f=0;f<=t;f++){let v=f/t;s[f]=this.getTangentAt(v,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(he(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,v))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(he(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Lr=class extends Ni{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends Lr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Wo=new N,iu=new Ou,nu=new Ou,su=new Ou,ll=class extends Ni{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Wo.subVectors(s[0],s[1]).add(s[0]),c=Wo);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Wo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),v<1e-4&&(v=g),p<1e-4&&(p=g),iu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,g,p),nu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,g,p),su.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,g,p)}else this.curveType==="catmullrom"&&(iu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),nu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),su.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(iu.calc(l),nu.calc(l),su.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function $1(n,t){let e=1-n;return e*e*t}function X1(n,t){return 2*(1-n)*n*t}function q1(n,t){return n*n*t}function pa(n,t,e,i){return $1(n,t)+X1(n,e)+q1(n,i)}function Y1(n,t){let e=1-n;return e*e*e*t}function Z1(n,t){let e=1-n;return 3*e*e*n*t}function j1(n,t){return 3*(1-n)*n*n*t}function J1(n,t){return n*n*n*t}function ma(n,t,e,i,s){return Y1(n,t)+Z1(n,e)+j1(n,i)+J1(n,s)}var Ia=class extends Ni{constructor(t=new tt,e=new tt,i=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new tt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ma(t,s.x,r.x,a.x,o.x),ma(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends Ni{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ma(t,s.x,r.x,a.x,o.x),ma(t,s.y,r.y,a.y,o.y),ma(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pa=class extends Ni{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Ni{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends Ni{constructor(t=new tt,e=new tt,i=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new tt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(pa(t,s.x,r.x,a.x),pa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Ni{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(pa(t,s.x,r.x,a.x),pa(t,s.y,r.y,a.y),pa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends Ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Uf(o,l.x,c.x,h.x,u.x),Uf(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this}},uu=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:ll,CubicBezierCurve:Ia,CubicBezierCurve3:cl,EllipseCurve:Lr,LineCurve:Pa,LineCurve3:hl,QuadraticBezierCurve:La,QuadraticBezierCurve3:ul,SplineCurve:Da}),dl=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new uu[s.type]().fromJSON(s))}return this}},Fa=class extends dl{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Pa(this.currentPoint.clone(),new tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new La(this.currentPoint.clone(),new tt(t,e),new tt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ia(this.currentPoint.clone(),new tt(t,e),new tt(i,s),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Da(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Lr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Dr=class extends Fa{constructor(t){super(t),this.uuid=Br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Fa().fromJSON(s))}return this}};function K1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Sp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=ng(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],v=n[d+1];f<o&&(o=f),v<l&&(l=v),f>h&&(h=f),v>u&&(u=v)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Na(r,a,e,o,l,c,0),a}function Sp(n,t,e,i,s){let r;if(s===pg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=zf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=zf(a/i|0,n[a],n[a+1],r);return r&&Fr(r,r.next)&&(za(r),r=r.next),r}function Hs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Fr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(za(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Na(n,t,e,i,s,r,a){if(!n)return;!a&&r&&lg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?tg(n,i,s,r):Q1(n)){t.push(l.i,n.i,c.i),za(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=eg(Hs(n),t),Na(n,t,e,i,s,r,2)):a===2&&ig(n,t,e,i,s,r):Na(Hs(n),t,e,i,s,r,1);break}}}function Q1(n){let t=n.prev,e=n,i=n.next;if(Oe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),v=i.next;for(;v!==t;){if(v.x>=h&&v.x<=d&&v.y>=u&&v.y<=f&&fa(s,o,r,l,a,c,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function tg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),v=Math.min(h,u,d),g=Math.max(o,l,c),p=Math.max(h,u,d),m=du(f,v,t,e,i),x=du(g,p,t,e,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=m&&y&&y.z<=x;){if(_.x>=f&&_.x<=g&&_.y>=v&&_.y<=p&&_!==s&&_!==a&&fa(o,h,l,u,c,d,_.x,_.y)&&Oe(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=g&&y.y>=v&&y.y<=p&&y!==s&&y!==a&&fa(o,h,l,u,c,d,y.x,y.y)&&Oe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=g&&_.y>=v&&_.y<=p&&_!==s&&_!==a&&fa(o,h,l,u,c,d,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=g&&y.y>=v&&y.y<=p&&y!==s&&y!==a&&fa(o,h,l,u,c,d,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function eg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Fr(i,s)&&Ap(i,e,e.next,s)&&Ua(i,s)&&Ua(s,i)&&(t.push(i.i,e.i,s.i),za(e),za(e.next),e=n=s),e=e.next}while(e!==n);return Hs(e)}function ig(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ug(a,o)){let l=Ep(a,o);a=Hs(a,a.next),l=Hs(l,l.next),Na(a,t,e,i,s,r,0),Na(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function ng(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Sp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(hg(c))}s.sort(sg);for(let r=0;r<s.length;r++)e=rg(s[r],e);return e}function sg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function rg(n,t){let e=ag(n,t);if(!e)return t;let i=Ep(e,n);return Hs(i,i.next),Hs(e,e.next)}function ag(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Fr(n,e))return e;do{if(Fr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Tp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Ua(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&og(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function og(n,t){return Oe(n.prev,n,t.prev)<0&&Oe(t.next,n,n.next)<0}function lg(n,t,e,i){let s=n;do s.z===0&&(s.z=du(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,cg(s)}function cg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function du(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function hg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Tp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function fa(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Tp(n,t,e,i,s,r,a,o)}function ug(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!dg(n,t)&&(Ua(n,t)&&Ua(t,n)&&fg(n,t)&&(Oe(n.prev,n,t.prev)||Oe(n,t.prev,t))||Fr(n,t)&&Oe(n.prev,n,n.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Fr(n,t){return n.x===t.x&&n.y===t.y}function Ap(n,t,e,i){let s=Xo(Oe(n,t,e)),r=Xo(Oe(n,t,i)),a=Xo(Oe(e,i,n)),o=Xo(Oe(e,i,t));return!!(s!==r&&a!==o||s===0&&$o(n,e,t)||r===0&&$o(n,i,t)||a===0&&$o(e,n,i)||o===0&&$o(e,t,i))}function $o(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Xo(n){return n>0?1:n<0?-1:0}function dg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ap(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ua(n,t){return Oe(n.prev,n,n.next)<0?Oe(n,t,n.next)>=0&&Oe(n,n.prev,t)>=0:Oe(n,t,n.prev)<0||Oe(n,n.next,t)<0}function fg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ep(n,t){let e=fu(n.i,n.x,n.y),i=fu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function zf(n,t,e,i){let s=fu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function za(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var pu=class{static triangulate(t,e,i=2){return K1(t,e,i)}},zs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Of(t),Bf(i,t);let a=t.length;e.forEach(Of);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Bf(i,e[l]);let o=pu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Of(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Bf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Oa=class n extends ge{constructor(t=new Dr([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:mg,_,y=!1,w,T,A,C;if(m){_=m.getSpacedPoints(h),y=!0,d=!1;let it=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,it),T=new N,A=new N,C=new N}d||(p=0,f=0,v=0,g=0);let M=o.extractPoints(c),b=M.shape,E=M.holes;if(!zs.isClockWise(b)){b=b.reverse();for(let it=0,ot=E.length;it<ot;it++){let J=E[it];zs.isClockWise(J)&&(E[it]=J.reverse())}}function I(it){let J=10000000000000001e-36,ut=it[0];for(let P=1;P<=it.length;P++){let Ot=P%it.length,Et=it[Ot],Wt=Et.x-ut.x,ft=Et.y-ut.y,k=Wt*Wt+ft*ft,S=Math.max(Math.abs(Et.x),Math.abs(Et.y),Math.abs(ut.x),Math.abs(ut.y)),O=J*S*S;if(k<=O){it.splice(Ot,1),P--;continue}ut=Et}}I(b),E.forEach(I);let D=E.length,U=b;for(let it=0;it<D;it++){let ot=E[it];b=b.concat(ot)}function B(it,ot,J){return ot||qt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ot,J)}let G=b.length;function X(it,ot,J){let ut,P,Ot,Et=it.x-ot.x,Wt=it.y-ot.y,ft=J.x-it.x,k=J.y-it.y,S=Et*Et+Wt*Wt,O=Et*k-Wt*ft;if(Math.abs(O)>Number.EPSILON){let q=Math.sqrt(S),nt=Math.sqrt(ft*ft+k*k),Y=ot.x-Wt/q,Nt=ot.y+Et/q,gt=J.x-k/nt,Dt=J.y+ft/nt,$t=((gt-Y)*k-(Dt-Nt)*ft)/(Et*k-Wt*ft);ut=Y+Et*$t-it.x,P=Nt+Wt*$t-it.y;let lt=ut*ut+P*P;if(lt<=2)return new tt(ut,P);Ot=Math.sqrt(lt/2)}else{let q=!1;Et>Number.EPSILON?ft>Number.EPSILON&&(q=!0):Et<-Number.EPSILON?ft<-Number.EPSILON&&(q=!0):Math.sign(Wt)===Math.sign(k)&&(q=!0),q?(ut=-Wt,P=Et,Ot=Math.sqrt(S)):(ut=Et,P=Wt,Ot=Math.sqrt(S/2))}return new tt(ut/Ot,P/Ot)}let at=[];for(let it=0,ot=U.length,J=ot-1,ut=it+1;it<ot;it++,J++,ut++)J===ot&&(J=0),ut===ot&&(ut=0),at[it]=X(U[it],U[J],U[ut]);let et=[],j,Lt=at.concat();for(let it=0,ot=D;it<ot;it++){let J=E[it];j=[];for(let ut=0,P=J.length,Ot=P-1,Et=ut+1;ut<P;ut++,Ot++,Et++)Ot===P&&(Ot=0),Et===P&&(Et=0),j[ut]=X(J[ut],J[Ot],J[Et]);et.push(j),Lt=Lt.concat(j)}let mt;if(p===0)mt=zs.triangulateShape(U,E);else{let it=[],ot=[];for(let J=0;J<p;J++){let ut=J/p,P=f*Math.cos(ut*Math.PI/2),Ot=v*Math.sin(ut*Math.PI/2)+g;for(let Et=0,Wt=U.length;Et<Wt;Et++){let ft=B(U[Et],at[Et],Ot);It(ft.x,ft.y,-P),ut===0&&it.push(ft)}for(let Et=0,Wt=D;Et<Wt;Et++){let ft=E[Et];j=et[Et];let k=[];for(let S=0,O=ft.length;S<O;S++){let q=B(ft[S],j[S],Ot);It(q.x,q.y,-P),ut===0&&k.push(q)}ut===0&&ot.push(k)}}mt=zs.triangulateShape(it,ot)}let kt=mt.length,Yt=v+g;for(let it=0;it<G;it++){let ot=d?B(b[it],Lt[it],Yt):b[it];y?(A.copy(w.normals[0]).multiplyScalar(ot.x),T.copy(w.binormals[0]).multiplyScalar(ot.y),C.copy(_[0]).add(A).add(T),It(C.x,C.y,C.z)):It(ot.x,ot.y,0)}for(let it=1;it<=h;it++)for(let ot=0;ot<G;ot++){let J=d?B(b[ot],Lt[ot],Yt):b[ot];y?(A.copy(w.normals[it]).multiplyScalar(J.x),T.copy(w.binormals[it]).multiplyScalar(J.y),C.copy(_[it]).add(A).add(T),It(C.x,C.y,C.z)):It(J.x,J.y,u/h*it)}for(let it=p-1;it>=0;it--){let ot=it/p,J=f*Math.cos(ot*Math.PI/2),ut=v*Math.sin(ot*Math.PI/2)+g;for(let P=0,Ot=U.length;P<Ot;P++){let Et=B(U[P],at[P],ut);It(Et.x,Et.y,u+J)}for(let P=0,Ot=E.length;P<Ot;P++){let Et=E[P];j=et[P];for(let Wt=0,ft=Et.length;Wt<ft;Wt++){let k=B(Et[Wt],j[Wt],ut);y?It(k.x,k.y+_[h-1].y,_[h-1].x+J):It(k.x,k.y,u+J)}}}Z(),K();function Z(){let it=s.length/3;if(d){let ot=0,J=G*ot;for(let ut=0;ut<kt;ut++){let P=mt[ut];Mt(P[2]+J,P[1]+J,P[0]+J)}ot=h+p*2,J=G*ot;for(let ut=0;ut<kt;ut++){let P=mt[ut];Mt(P[0]+J,P[1]+J,P[2]+J)}}else{for(let ot=0;ot<kt;ot++){let J=mt[ot];Mt(J[2],J[1],J[0])}for(let ot=0;ot<kt;ot++){let J=mt[ot];Mt(J[0]+G*h,J[1]+G*h,J[2]+G*h)}}i.addGroup(it,s.length/3-it,0)}function K(){let it=s.length/3,ot=0;vt(U,ot),ot+=U.length;for(let J=0,ut=E.length;J<ut;J++){let P=E[J];vt(P,ot),ot+=P.length}i.addGroup(it,s.length/3-it,1)}function vt(it,ot){let J=it.length;for(;--J>=0;){let ut=J,P=J-1;P<0&&(P=it.length-1);for(let Ot=0,Et=h+p*2;Ot<Et;Ot++){let Wt=G*Ot,ft=G*(Ot+1),k=ot+ut+Wt,S=ot+P+Wt,O=ot+P+ft,q=ot+ut+ft;ae(k,S,O,q)}}}function It(it,ot,J){l.push(it),l.push(ot),l.push(J)}function Mt(it,ot,J){we(it),we(ot),we(J);let ut=s.length/3,P=x.generateTopUV(i,s,ut-3,ut-2,ut-1);te(P[0]),te(P[1]),te(P[2])}function ae(it,ot,J,ut){we(it),we(ot),we(ut),we(ot),we(J),we(ut);let P=s.length/3,Ot=x.generateSideWallUV(i,s,P-6,P-3,P-2,P-1);te(Ot[0]),te(Ot[1]),te(Ot[3]),te(Ot[1]),te(Ot[2]),te(Ot[3])}function we(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function te(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return gg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new uu[s.type]().fromJSON(s)),new n(i,t.options)}},mg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new tt(r,a),new tt(o,l),new tt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],v=t[s*3+2],g=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-u),new tt(d,1-v),new tt(g,1-m)]:[new tt(o,1-l),new tt(h,1-u),new tt(f,1-v),new tt(p,1-m)]}};function gg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ba=class n extends ge{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,d=new tt,f=new N,v=new N,g=new N,p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(v)}for(let x=0;x<=e;x++){let _=i+x*h*s,y=Math.sin(_),w=Math.cos(_);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*y,u.y=t[T].y,u.z=t[T].x*w,a.push(u.x,u.y,u.z),d.x=x/e,d.y=T/(t.length-1),o.push(d.x,d.y);let A=l[3*T+0]*y,C=l[3*T+1],M=l[3*T+0]*w;c.push(A,C,M)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){let y=_+x*t.length,w=y,T=y+t.length,A=y+t.length+1,C=y+1;r.push(w,T,C),r.push(A,C,T)}this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("uv",new Xt(o,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var We=class n extends ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],v=[],g=[],p=[];for(let m=0;m<h;m++){let x=m*d-a;for(let _=0;_<c;_++){let y=_*u-r;v.push(y,-x,0),g.push(0,0,1),p.push(_/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let _=x+c*m,y=x+c*(m+1),w=x+1+c*(m+1),T=x+1+c*m;f.push(_,y,T),f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new Xt(v,3)),this.setAttribute("normal",new Xt(g,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ws=class n extends ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],v=[],g=[],p=[];for(let m=0;m<=i;m++){let x=[],_=m/i,y=0;m===0&&a===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let T=w/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+_*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),p.push(T+y,1-_),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let _=h[m][x+1],y=h[m][x],w=h[m+1][x],T=h[m+1][x+1];(m!==0||a>0)&&f.push(_,y,T),(m!==i-1||l<Math.PI)&&f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new Xt(v,3)),this.setAttribute("normal",new Xt(g,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $s=class n extends ge{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new N,u=new N,d=new N;for(let f=0;f<=i;f++)for(let v=0;v<=s;v++){let g=v/s*r,p=f/i*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(g),u.y=(t+e*Math.cos(p))*Math.sin(g),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(v/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=s;v++){let g=(s+1)*f+v-1,p=(s+1)*(f-1)+v-1,m=(s+1)*(f-1)+v,x=(s+1)*f+v;a.push(g,p,x),a.push(p,m,x)}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fl=class extends Jt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var pl=class extends gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ml=class extends gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}var Xs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gl=class extends Xs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ru,endingEnd:ru}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case au:r=t,o=2*e-i;break;case ou:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case au:a=t,l=2*i-e;break;case ou:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,v=(i-e)/(s-e),g=v*v,p=g*v,m=-d*p+2*d*g-d*v,x=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*v+1,_=(-1-f)*p+(1.5+f)*g+.5*v,y=f*p-f*g;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+x*a[c+w]+_*a[l+w]+y*a[u+w];return r}},vl=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},xl=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ui=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qo(e,this.TimeBufferType),this.values=qo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qo(t.times,Array),values:qo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ga:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Yo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Yo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&M1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let v=0;v!==i;++v){let g=e[u+v];if(g!==e[d+v]||g!==e[f+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Qo;var vs=class extends Ui{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=ga;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};yl.prototype.ValueTypeName="color";var bl=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};bl.prototype.ValueTypeName="number";var _l=class extends Xs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Va=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Ui{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ga;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};Ml.prototype.ValueTypeName="vector";var Zo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},wl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],v=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cp=new wl,Nr=class{constructor(t){this.manager=t!==void 0?t:Cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=new WeakMap,Sl=class extends Nr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Zo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=wr.get(a);u===void 0&&(u=[],wr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Tr("img");function l(){h(),e&&e(this);let u=wr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}wr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Zo.remove(`image:${t}`);let d=wr.get(this)||[];for(let f=0;f<d.length;f++){let v=d[f];v.onError&&v.onError(u)}wr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zo.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var Ga=class extends Nr{constructor(t){super(t)}load(t,e,i,s){let r=new ui,a=new Sl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var jn=class extends Gs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Jn=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Tl=class extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Bu="\\[\\]\\.:\\/",vg=new RegExp("["+Bu+"]","g"),Vu="[^"+Bu+"]",xg="[^"+Bu.replace("\\.","")+"]",yg=/((?:WC+[\/:])*)/.source.replace("WC",Vu),bg=/(WCOD+)?/.source.replace("WCOD",xg),_g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),Mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),wg=new RegExp("^"+yg+bg+_g+Mg+"$"),Sg=["material","materials","bones","map"],mu=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vg,"")}static parseTrackName(t){let e=wg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Sg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=mu;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k_=new Float32Array(1);function Gu(n,t,e,i){let s=Tg(i);switch(e){case Pu:return n*t;case Du:return n*t/s.components*s.byteLength;case Ol:return n*t/s.components*s.byteLength;case Ys:return n*t*2/s.components*s.byteLength;case Bl:return n*t*2/s.components*s.byteLength;case Lu:return n*t*3/s.components*s.byteLength;case Ti:return n*t*4/s.components*s.byteLength;case Vl:return n*t*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ya:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hl:case $l:return Math.max(n,16)*Math.max(t,8)/4;case Gl:case Wl:return Math.max(n,8)*Math.max(t,8)/2;case Xl:case ql:case Zl:case jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yl:case Jl:case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fc:case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gc:case vc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xc:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tg(n){switch(n){case gi:case Cu:return{byteLength:1,components:1};case zr:case Ru:case In:return{byteLength:2,components:1};case Ul:case zl:return{byteLength:2,components:4};case zi:case Nl:case un:return{byteLength:4,components:1};case ku:case Iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"182"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="182");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jp(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Eg(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){let v=u[d],g=u[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){let g=u[f];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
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
#endif`,Fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ng=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vg=`#ifdef USE_IRIDESCENCE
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
#endif`,Gg=`#ifdef USE_BUMPMAP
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,Kg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qg=`vec3 transformedNormal = objectNormal;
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
#endif`,tv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ev=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sv="gl_FragColor = linearToOutputTexel( gl_FragColor );",rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,av=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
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
#endif`,uv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mv=`#ifdef USE_GRADIENTMAP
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
}`,gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yv=`uniform bool receiveShadow;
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
#endif`,bv=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,_v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Av=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ev=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#endif`,Cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uv=`#if defined( USE_POINTS_UV )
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
#endif`,zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ov=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`#ifdef USE_MORPHTARGETS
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
#endif`,Wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jv=`#ifdef USE_NORMALMAP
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
#endif`,Jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dx=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_x=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cx=`uniform sampler2D t2D;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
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
}`,Dx=`#if DEPTH_PACKING == 3200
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
}`,Fx=`#define DISTANCE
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
}`,Nx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`uniform float scale;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Hx=`#define LAMBERT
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
}`,Wx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,$x=`#define MATCAP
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define NORMAL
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
}`,Yx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zx=`#define PHONG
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
}`,jx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
}`,Jx=`#define STANDARD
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
}`,Kx=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Qx=`#define TOON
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
}`,t2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,e2=`uniform float size;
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
}`,i2=`uniform vec3 diffuse;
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
}`,n2=`#include <common>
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
}`,s2=`uniform vec3 color;
uniform float opacity;
#include <common>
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
}`,r2=`uniform float rotation;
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
}`,a2=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Cg,alphahash_pars_fragment:Rg,alphamap_fragment:kg,alphamap_pars_fragment:Ig,alphatest_fragment:Pg,alphatest_pars_fragment:Lg,aomap_fragment:Dg,aomap_pars_fragment:Fg,batching_pars_vertex:Ng,batching_vertex:Ug,begin_vertex:zg,beginnormal_vertex:Og,bsdfs:Bg,iridescence_fragment:Vg,bumpmap_pars_fragment:Gg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Wg,clipping_planes_pars_vertex:$g,clipping_planes_vertex:Xg,color_fragment:qg,color_pars_fragment:Yg,color_pars_vertex:Zg,color_vertex:jg,common:Jg,cube_uv_reflection_fragment:Kg,defaultnormal_vertex:Qg,displacementmap_pars_vertex:tv,displacementmap_vertex:ev,emissivemap_fragment:iv,emissivemap_pars_fragment:nv,colorspace_fragment:sv,colorspace_pars_fragment:rv,envmap_fragment:av,envmap_common_pars_fragment:ov,envmap_pars_fragment:lv,envmap_pars_vertex:cv,envmap_physical_pars_fragment:bv,envmap_vertex:hv,fog_vertex:uv,fog_pars_vertex:dv,fog_fragment:fv,fog_pars_fragment:pv,gradientmap_pars_fragment:mv,lightmap_pars_fragment:gv,lights_lambert_fragment:vv,lights_lambert_pars_fragment:xv,lights_pars_begin:yv,lights_toon_fragment:_v,lights_toon_pars_fragment:Mv,lights_phong_fragment:wv,lights_phong_pars_fragment:Sv,lights_physical_fragment:Tv,lights_physical_pars_fragment:Av,lights_fragment_begin:Ev,lights_fragment_maps:Cv,lights_fragment_end:Rv,logdepthbuf_fragment:kv,logdepthbuf_pars_fragment:Iv,logdepthbuf_pars_vertex:Pv,logdepthbuf_vertex:Lv,map_fragment:Dv,map_pars_fragment:Fv,map_particle_fragment:Nv,map_particle_pars_fragment:Uv,metalnessmap_fragment:zv,metalnessmap_pars_fragment:Ov,morphinstance_vertex:Bv,morphcolor_vertex:Vv,morphnormal_vertex:Gv,morphtarget_pars_vertex:Hv,morphtarget_vertex:Wv,normal_fragment_begin:$v,normal_fragment_maps:Xv,normal_pars_fragment:qv,normal_pars_vertex:Yv,normal_vertex:Zv,normalmap_pars_fragment:jv,clearcoat_normal_fragment_begin:Jv,clearcoat_normal_fragment_maps:Kv,clearcoat_pars_fragment:Qv,iridescence_pars_fragment:tx,opaque_fragment:ex,packing:ix,premultiplied_alpha_fragment:nx,project_vertex:sx,dithering_fragment:rx,dithering_pars_fragment:ax,roughnessmap_fragment:ox,roughnessmap_pars_fragment:lx,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:hx,shadowmap_vertex:ux,shadowmask_pars_fragment:dx,skinbase_vertex:fx,skinning_pars_vertex:px,skinning_vertex:mx,skinnormal_vertex:gx,specularmap_fragment:vx,specularmap_pars_fragment:xx,tonemapping_fragment:yx,tonemapping_pars_fragment:bx,transmission_fragment:_x,transmission_pars_fragment:Mx,uv_pars_fragment:wx,uv_pars_vertex:Sx,uv_vertex:Tx,worldpos_vertex:Ax,background_vert:Ex,background_frag:Cx,backgroundCube_vert:Rx,backgroundCube_frag:kx,cube_vert:Ix,cube_frag:Px,depth_vert:Lx,depth_frag:Dx,distance_vert:Fx,distance_frag:Nx,equirect_vert:Ux,equirect_frag:zx,linedashed_vert:Ox,linedashed_frag:Bx,meshbasic_vert:Vx,meshbasic_frag:Gx,meshlambert_vert:Hx,meshlambert_frag:Wx,meshmatcap_vert:$x,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:jx,meshphysical_vert:Jx,meshphysical_frag:Kx,meshtoon_vert:Qx,meshtoon_frag:t2,points_vert:e2,points_frag:i2,shadow_vert:n2,shadow_frag:s2,sprite_vert:r2,sprite_frag:a2},St={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ln={basic:{uniforms:di([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:di([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new fe(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:di([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:di([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:di([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new fe(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:di([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:di([St.points,St.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:di([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:di([St.common,St.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:di([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:di([St.sprite,St.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:di([St.common,St.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:di([St.lights,St.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Ln.physical={uniforms:di([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Mc={r:0,b:0,g:0},Js=new Rn,o2=new He;function l2(n,t,e,i,s,r,a){let o=new fe(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function v(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function g(_){let y=!1,w=v(_);w===null?m(o,l):w&&w.isColor&&(m(w,1),y=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(_,y){let w=v(y);w&&(w.isCubeTexture||w.mapping===Wa)?(h===void 0&&(h=new Kt(new kr(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:js(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Js.copy(y.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(o2.makeRotationFromEuler(Js)),h.material.toneMapped=me.getTransfer(w.colorSpace)!==Se,(u!==w||d!==w.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Kt(new We(2,2),new Jt({name:"BackgroundMaterial",uniforms:js(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=me.getTransfer(w.colorSpace)!==Se,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(Mc,zu(n)),i.buffers.color.setClear(Mc.r,Mc.g,Mc.b,y,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(o,l)},render:g,addToRenderList:p,dispose:x}}function c2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(b,E,L,I,D){let U=!1,B=u(I,L,E);r!==B&&(r=B,c(r.object)),U=f(b,I,L,D),U&&v(b,I,L,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(b,E,L,I),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,E,L){let I=L.wireframe===!0,D=i[b.id];D===void 0&&(D={},i[b.id]=D);let U=D[E.id];U===void 0&&(U={},D[E.id]=U);let B=U[I];return B===void 0&&(B=d(l()),U[I]=B),B}function d(b){let E=[],L=[],I=[];for(let D=0;D<e;D++)E[D]=0,L[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:I,object:b,attributes:{},index:null}}function f(b,E,L,I){let D=r.attributes,U=E.attributes,B=0,G=L.getAttributes();for(let X in G)if(G[X].location>=0){let et=D[X],j=U[X];if(j===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),et===void 0||et.attribute!==j||j&&et.data!==j.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function v(b,E,L,I){let D={},U=E.attributes,B=0,G=L.getAttributes();for(let X in G)if(G[X].location>=0){let et=U[X];et===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(et=b.instanceColor));let j={};j.attribute=et,et&&et.data&&(j.data=et.data),D[X]=j,B++}r.attributes=D,r.attributesNum=B,r.index=I}function g(){let b=r.newAttributes;for(let E=0,L=b.length;E<L;E++)b[E]=0}function p(b){m(b,0)}function m(b,E){let L=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;L[b]=1,I[b]===0&&(n.enableVertexAttribArray(b),I[b]=1),D[b]!==E&&(n.vertexAttribDivisor(b,E),D[b]=E)}function x(){let b=r.newAttributes,E=r.enabledAttributes;for(let L=0,I=E.length;L<I;L++)E[L]!==b[L]&&(n.disableVertexAttribArray(L),E[L]=0)}function _(b,E,L,I,D,U,B){B===!0?n.vertexAttribIPointer(b,E,L,D,U):n.vertexAttribPointer(b,E,L,I,D,U)}function y(b,E,L,I){g();let D=I.attributes,U=L.getAttributes(),B=E.defaultAttributeValues;for(let G in U){let X=U[G];if(X.location>=0){let at=D[G];if(at===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(at=b.instanceColor)),at!==void 0){let et=at.normalized,j=at.itemSize,Lt=t.get(at);if(Lt===void 0)continue;let mt=Lt.buffer,kt=Lt.type,Yt=Lt.bytesPerElement,Z=kt===n.INT||kt===n.UNSIGNED_INT||at.gpuType===Nl;if(at.isInterleavedBufferAttribute){let K=at.data,vt=K.stride,It=at.offset;if(K.isInstancedInterleavedBuffer){for(let Mt=0;Mt<X.locationSize;Mt++)m(X.location+Mt,K.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)p(X.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let Mt=0;Mt<X.locationSize;Mt++)_(X.location+Mt,j/X.locationSize,kt,et,vt*Yt,(It+j/X.locationSize*Mt)*Yt,Z)}else{if(at.isInstancedBufferAttribute){for(let K=0;K<X.locationSize;K++)m(X.location+K,at.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let K=0;K<X.locationSize;K++)p(X.location+K);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let K=0;K<X.locationSize;K++)_(X.location+K,j/X.locationSize,kt,et,j*Yt,j/X.locationSize*K*Yt,Z)}}else if(B!==void 0){let et=B[G];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(X.location,et);break;case 3:n.vertexAttrib3fv(X.location,et);break;case 4:n.vertexAttrib4fv(X.location,et);break;default:n.vertexAttrib1fv(X.location,et)}}}}x()}function w(){C();for(let b in i){let E=i[b];for(let L in E){let I=E[L];for(let D in I)h(I[D].object),delete I[D];delete E[L]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;let E=i[b.id];for(let L in E){let I=E[L];for(let D in I)h(I[D].object),delete I[D];delete E[L]}delete i[b.id]}function A(b){for(let E in i){let L=i[E];if(L[b.id]===void 0)continue;let I=L[b.id];for(let D in I)h(I[D].object),delete I[D];delete L[b.id]}}function C(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:p,disableUnusedAttributes:x}}function h2(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)a(c[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=h[g]*d[g];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function u2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Ti&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==gi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==un&&!C)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:w,samples:T}}function d2(n){let t=this,e=null,i=0,s=!1,r=!1,a=new An,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let v=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let x=r?0:i,_=x*4,y=m.clippingState||null;l.value=y,y=h(v,d,_,f);for(let w=0;w!==_;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,v){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,v!==!0||p===null){let m=f+g*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,y=f;_!==g;++_,y+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function f2(n){let t=new WeakMap;function e(a,o){return o===Ll?a.mapping=ys:o===Dl&&(a.mapping=qs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ll||o===Dl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Aa(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var _s=4,Rp=[.125,.215,.35,.446,.526,.582],Qs=20,p2=256,ja=new jn,kp=new fe,Hu=null,Wu=0,$u=0,Xu=!1,m2=new N,Sc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=m2}=r;Hu=this._renderer.getRenderTarget(),Wu=this._renderer.getActiveCubeFace(),$u=this._renderer.getActiveMipmapLevel(),Xu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Hu,Wu,$u),this._renderer.xr.enabled=Xu,t.scissorTest=!1,Vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hu=this._renderer.getRenderTarget(),Wu=this._renderer.getActiveCubeFace(),$u=this._renderer.getActiveMipmapLevel(),Xu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:In,format:Ti,colorSpace:Vs,depthBuffer:!1},s=Ip(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ip(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=g2(r)),this._blurMaterial=x2(r,t,e),this._ggxMaterial=v2(r,t,e)}return s}_compileMaterial(t){let e=new Kt(new ge,t);this._renderer.compile(e,ja)}_sceneToCubeUV(t,e,i,s,r){let l=new hi(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(kp),u.toneMapping=hn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Kt(new kr,new Ma({name:"PMREM.Background",side:si,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,p=g.material,m=!1,x=t.background;x?x.isColor&&(p.color.copy(x),t.background=null,m=!0):(p.color.copy(kp),m=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let w=this._cubeSize;Vr(s,y*w,_>2?w:0,w,w),u.setRenderTarget(s),m&&u.render(g,l),u.render(t,l)}u.toneMapping=f,u.autoClear=d,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ys||t.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Vr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ja)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=0+c*1.25,f=u*d,{_lodMax:v}=this,g=this._sizeLods[i],p=3*g*(i>v-_s?i-v+_s:0),m=4*(this._cubeSize-g);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=v-e,Vr(r,p,m,3*g,2*g),s.setRenderTarget(r),s.render(o,ja),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=v-i,Vr(t,p,m,3*g,2*g),s.setRenderTarget(t),s.render(o,ja)}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&qt("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=c;let d=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qs-1),g=r/v,p=isFinite(r)?1+Math.floor(h*g):Qs;p>Qs&&jt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Qs}`);let m=[],x=0;for(let A=0;A<Qs;++A){let C=A/g,M=Math.exp(-C*C/2);m.push(M),A===0?x+=M:A<p&&(x+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=v,d.mipInt.value=_-i;let y=this._sizeLods[s],w=3*y*(s>_-_s?s-_+_s:0),T=4*(this._cubeSize-y);Vr(e,w,T,3*y,2*y),l.setRenderTarget(e),l.render(u,ja)}};function g2(n){let t=[],e=[],i=[],s=n,r=n-_s+1+Rp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-_s?l=Rp[a-n+_s-1]:a===0&&(l=0),e.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,g=3,p=2,m=1,x=new Float32Array(g*v*f),_=new Float32Array(p*v*f),y=new Float32Array(m*v*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,C=T>2?0:-1,M=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];x.set(M,g*v*T),_.set(d,p*v*T);let b=[T,T,T,T,T,T];y.set(b,m*v*T)}let w=new ge;w.setAttribute("position",new ii(x,g)),w.setAttribute("uv",new ii(_,p)),w.setAttribute("faceIndex",new ii(y,m)),i.push(new Kt(w,null)),s>_s&&s--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function Ip(n,t,e){let i=new qe(n,t,e);return i.texture.mapping=Wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function v2(n,t,e){return new Jt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:p2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ac(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function x2(n,t,e){let i=new Float32Array(Qs),s=new N(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Pp(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Lp(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Ac(){return`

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
	`}function y2(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ll||l===Dl,h=l===ys||l===qs;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Sc(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Sc(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function b2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Er("WebGLRenderer: "+i+" extension not supported."),s}}}function _2(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,v=u.attributes.position,g=0;if(f!==null){let x=f.array;g=f.version;for(let _=0,y=x.length;_<y;_+=3){let w=x[_+0],T=x[_+1],A=x[_+2];d.push(w,T,T,A,A,w)}}else if(v!==void 0){let x=v.array;g=v.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let w=_+0,T=_+1,A=_+2;d.push(w,T,T,A,A,w)}}else return;let p=new(Nu(d)?Sa:wa)(d,1);p.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function M2(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,v){v!==0&&(n.drawElementsInstanced(i,f,r,d*a,v),e.update(f,i,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,v);let p=0;for(let m=0;m<v;m++)p+=f[m];e.update(p,i,1)}function u(d,f,v,g){if(v===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,g,0,v);let m=0;for(let x=0;x<v;x++)m+=f[x]*g[x];e.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function w2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function S2(n,t,e){let i=new WeakMap,s=new ee;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let M=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let y=o.attributes.position.count*_,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*w*4*u),A=new ya(T,y,w,u);A.type=un,A.needsUpdate=!0;let C=_*4;for(let b=0;b<u;b++){let E=p[b],L=m[b],I=x[b],D=y*w*4*b;for(let U=0;U<E.count;U++){let B=U*C;f===!0&&(s.fromBufferAttribute(E,U),T[D+B+0]=s.x,T[D+B+1]=s.y,T[D+B+2]=s.z,T[D+B+3]=0),v===!0&&(s.fromBufferAttribute(L,U),T[D+B+4]=s.x,T[D+B+5]=s.y,T[D+B+6]=s.z,T[D+B+7]=0),g===!0&&(s.fromBufferAttribute(I,U),T[D+B+8]=s.x,T[D+B+9]=s.y,T[D+B+10]=s.z,T[D+B+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new tt(y,w)},i.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let v=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function T2(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var A2={[bu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[Mu]:"CINEON_TONE_MAPPING",[wu]:"ACES_FILMIC_TONE_MAPPING",[Tu]:"AGX_TONE_MAPPING",[Au]:"NEUTRAL_TONE_MAPPING",[Su]:"CUSTOM_TONE_MAPPING"};function E2(n,t,e,i,s){let r=new qe(t,e,{type:n,depthBuffer:i,stencilBuffer:s}),a=new qe(t,e,{type:In,depthBuffer:!1,stencilBuffer:!1}),o=new ge;o.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let l=new fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new Kt(o,l),h=new jn(-1,1,1,-1,0,1),u=null,d=null,f=!1,v,g=null,p=[],m=!1;this.setSize=function(x,_){r.setSize(x,_),a.setSize(x,_);for(let y=0;y<p.length;y++){let w=p[y];w.setSize&&w.setSize(x,_)}},this.setEffects=function(x){p=x,m=p.length>0&&p[0].isRenderPass===!0;let _=r.width,y=r.height;for(let w=0;w<p.length;w++){let T=p[w];T.setSize&&T.setSize(_,y)}},this.begin=function(x,_){if(f||x.toneMapping===hn&&p.length===0)return!1;if(g=_,_!==null){let y=_.width,w=_.height;(r.width!==y||r.height!==w)&&this.setSize(y,w)}return m===!1&&x.setRenderTarget(r),v=x.toneMapping,x.toneMapping=hn,!0},this.hasRenderPass=function(){return m},this.end=function(x,_){x.toneMapping=v,f=!0;let y=r,w=a;for(let T=0;T<p.length;T++){let A=p[T];if(A.enabled!==!1&&(A.render(x,w,y,_),A.needsSwap!==!1)){let C=y;y=w,w=C}}if(u!==x.outputColorSpace||d!==x.toneMapping){u=x.outputColorSpace,d=x.toneMapping,l.defines={},me.getTransfer(u)===Se&&(l.defines.SRGB_TRANSFER="");let T=A2[d];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,x.setRenderTarget(g),x.render(c,h),g=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Kp=new ui,Zu=new kn(1,1),Qp=new ya,tm=new Rr,em=new Ta,Dp=[],Fp=[],Np=new Float32Array(16),Up=new Float32Array(9),zp=new Float32Array(4);function Hr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Dp[s];if(r===void 0&&(r=new Float32Array(s),Dp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ec(n,t){let e=Fp[t];e===void 0&&(e=new Int32Array(t),Fp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function C2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function R2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function k2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function I2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function P2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,i))return;zp.set(i),n.uniformMatrix2fv(this.addr,!1,zp),Qe(e,i)}}function L2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,i))return;Up.set(i),n.uniformMatrix3fv(this.addr,!1,Up),Qe(e,i)}}function D2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,i))return;Np.set(i),n.uniformMatrix4fv(this.addr,!1,Np),Qe(e,i)}}function F2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function N2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function U2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function z2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function O2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function B2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function V2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function G2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function H2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zu.compareFunction=e.isReversedDepthBuffer()?_c:bc,r=Zu):r=Kp,e.setTexture2D(t||r,s)}function W2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||tm,s)}function $2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||em,s)}function X2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qp,s)}function q2(n){switch(n){case 5126:return C2;case 35664:return R2;case 35665:return k2;case 35666:return I2;case 35674:return P2;case 35675:return L2;case 35676:return D2;case 5124:case 35670:return F2;case 35667:case 35671:return N2;case 35668:case 35672:return U2;case 35669:case 35673:return z2;case 5125:return O2;case 36294:return B2;case 36295:return V2;case 36296:return G2;case 35678:case 36198:case 36298:case 36306:case 35682:return H2;case 35679:case 36299:case 36307:return W2;case 35680:case 36300:case 36308:case 36293:return $2;case 36289:case 36303:case 36311:case 36292:return X2}}function Y2(n,t){n.uniform1fv(this.addr,t)}function Z2(n,t){let e=Hr(t,this.size,2);n.uniform2fv(this.addr,e)}function j2(n,t){let e=Hr(t,this.size,3);n.uniform3fv(this.addr,e)}function J2(n,t){let e=Hr(t,this.size,4);n.uniform4fv(this.addr,e)}function K2(n,t){let e=Hr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Q2(n,t){let e=Hr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ty(n,t){let e=Hr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ey(n,t){n.uniform1iv(this.addr,t)}function iy(n,t){n.uniform2iv(this.addr,t)}function ny(n,t){n.uniform3iv(this.addr,t)}function sy(n,t){n.uniform4iv(this.addr,t)}function ry(n,t){n.uniform1uiv(this.addr,t)}function ay(n,t){n.uniform2uiv(this.addr,t)}function oy(n,t){n.uniform3uiv(this.addr,t)}function ly(n,t){n.uniform4uiv(this.addr,t)}function cy(n,t,e){let i=this.cache,s=t.length,r=Ec(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Zu:a=Kp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function hy(n,t,e){let i=this.cache,s=t.length,r=Ec(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||tm,r[a])}function uy(n,t,e){let i=this.cache,s=t.length,r=Ec(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||em,r[a])}function dy(n,t,e){let i=this.cache,s=t.length,r=Ec(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qp,r[a])}function fy(n){switch(n){case 5126:return Y2;case 35664:return Z2;case 35665:return j2;case 35666:return J2;case 35674:return K2;case 35675:return Q2;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return iy;case 35668:case 35672:return ny;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return ay;case 36295:return oy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return dy}}var ju=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=q2(e.type)}},Ju=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fy(e.type)}},Ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},qu=/(\w+)(\])?(\[|\.)?/g;function Op(n,t){n.seq.push(t),n.map[t.id]=t}function py(n,t,e){let i=n.name,s=i.length;for(qu.lastIndex=0;;){let r=qu.exec(i),a=qu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Op(e,c===void 0?new ju(o,n,t):new Ju(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Ku(o),Op(e,u)),e=u}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);py(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Bp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var my=37297,gy=0;function vy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Vp=new se;function xy(n){me._getMatrix(Vp,me.workingColorSpace,n);let t=`mat3( ${Vp.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case va:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Gp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vy(n.getShaderSource(t),o)}else return r}function yy(n,t){let e=xy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var by={[bu]:"Linear",[_u]:"Reinhard",[Mu]:"Cineon",[wu]:"ACESFilmic",[Tu]:"AgX",[Au]:"Neutral",[Su]:"Custom"};function _y(n,t){let e=by[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wc=new N;function My(){me.getLuminanceCoefficients(wc);let n=wc.x.toFixed(4),t=wc.y.toFixed(4),e=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function Sy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ty(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ka(n){return n!==""}function Hp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(n){return n.replace(Ay,Cy)}var Ey=new Map;function Cy(n,t){let e=re[t];if(e===void 0){let i=Ey.get(t);if(i!==void 0)e=re[i],jt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qu(e)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $p(n){return n.replace(Ry,ky)}function ky(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Iy={[Ha]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function Py(n){return Iy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ly={[ys]:"ENVMAP_TYPE_CUBE",[qs]:"ENVMAP_TYPE_CUBE",[Wa]:"ENVMAP_TYPE_CUBE_UV"};function Dy(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Ly[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Fy={[qs]:"ENVMAP_MODE_REFRACTION"};function Ny(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Fy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Uy={[yu]:"ENVMAP_BLENDING_MULTIPLY",[lp]:"ENVMAP_BLENDING_MIX",[cp]:"ENVMAP_BLENDING_ADD"};function zy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Uy[n.combine]||"ENVMAP_BLENDING_NONE"}function Oy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function By(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Py(e),c=Dy(e),h=Ny(e),u=zy(e),d=Oy(e),f=wy(e),v=Sy(r),g=s.createProgram(),p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ka).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ka).join(`
`),m.length>0&&(m+=`
`)):(p=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),m=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hn?"#define TONE_MAPPING":"",e.toneMapping!==hn?re.tonemapping_pars_fragment:"",e.toneMapping!==hn?_y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,yy("linearToOutputTexel",e.outputColorSpace),My(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ka).join(`
`)),a=Qu(a),a=Hp(a,e),a=Wp(a,e),o=Qu(o),o=Hp(o,e),o=Wp(o,e),a=$p(a),o=$p(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+p+a,y=x+m+o,w=Bp(s,s.VERTEX_SHADER,_),T=Bp(s,s.FRAGMENT_SHADER,y);s.attachShader(g,w),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(E){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(T)||"",U=L.trim(),B=I.trim(),G=D.trim(),X=!0,at=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,T);else{let et=Gp(s,w,"vertex"),j=Gp(s,T,"fragment");qt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+et+`
`+j)}else U!==""?jt("WebGLProgram: Program Info Log:",U):(B===""||G==="")&&(at=!1);at&&(E.diagnostics={runnable:X,programLog:U,vertexShader:{log:B,prefix:p},fragmentShader:{log:G,prefix:m}})}s.deleteShader(w),s.deleteShader(T),C=new Gr(s,g),M=Ty(s,g)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,my)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}var Vy=0,td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ed(t),e.set(t,i)),i}},ed=class{constructor(t){this.id=Vy++,this.code=t,this.usedTimes=0}};function Gy(n,t,e,i,s,r,a){let o=new _a,l=new td,c=new Set,h=[],u=new Map,d=s.logarithmicDepthBuffer,f=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,b,E,L,I){let D=L.fog,U=I.geometry,B=M.isMeshStandardMaterial?L.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||B),X=G&&G.mapping===Wa?G.image.height:null,at=v[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&jt("WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let et=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,j=et!==void 0?et.length:0,Lt=0;U.morphAttributes.position!==void 0&&(Lt=1),U.morphAttributes.normal!==void 0&&(Lt=2),U.morphAttributes.color!==void 0&&(Lt=3);let mt,kt,Yt,Z;if(at){let Te=Ln[at];mt=Te.vertexShader,kt=Te.fragmentShader}else mt=M.vertexShader,kt=M.fragmentShader,l.update(M),Yt=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);let K=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),It=I.isInstancedMesh===!0,Mt=I.isBatchedMesh===!0,ae=!!M.map,we=!!M.matcap,te=!!G,it=!!M.aoMap,ot=!!M.lightMap,J=!!M.bumpMap,ut=!!M.normalMap,P=!!M.displacementMap,Ot=!!M.emissiveMap,Et=!!M.metalnessMap,Wt=!!M.roughnessMap,ft=M.anisotropy>0,k=M.clearcoat>0,S=M.dispersion>0,O=M.iridescence>0,q=M.sheen>0,nt=M.transmission>0,Y=ft&&!!M.anisotropyMap,Nt=k&&!!M.clearcoatMap,gt=k&&!!M.clearcoatNormalMap,Dt=k&&!!M.clearcoatRoughnessMap,$t=O&&!!M.iridescenceMap,lt=O&&!!M.iridescenceThicknessMap,_t=q&&!!M.sheenColorMap,Ft=q&&!!M.sheenRoughnessMap,Ut=!!M.specularMap,bt=!!M.specularColorMap,oe=!!M.specularIntensityMap,z=nt&&!!M.transmissionMap,At=nt&&!!M.thicknessMap,dt=!!M.gradientMap,Ct=!!M.alphaMap,ct=M.alphaTest>0,st=!!M.alphaHash,xt=!!M.extensions,ne=hn;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ne=n.toneMapping);let Le={shaderID:at,shaderType:M.type,shaderName:M.name,vertexShader:mt,fragmentShader:kt,defines:M.defines,customVertexShaderID:Yt,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&I._colorsTexture!==null,instancing:It,instancingColor:It&&I.instanceColor!==null,instancingMorph:It&&I.morphTexture!==null,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Vs,alphaToCoverage:!!M.alphaToCoverage,map:ae,matcap:we,envMap:te,envMapMode:te&&G.mapping,envMapCubeUVHeight:X,aoMap:it,lightMap:ot,bumpMap:J,normalMap:ut,displacementMap:P,emissiveMap:Ot,normalMapObjectSpace:ut&&M.normalMapType===fp,normalMapTangentSpace:ut&&M.normalMapType===dp,metalnessMap:Et,roughnessMap:Wt,anisotropy:ft,anisotropyMap:Y,clearcoat:k,clearcoatMap:Nt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Dt,dispersion:S,iridescence:O,iridescenceMap:$t,iridescenceThicknessMap:lt,sheen:q,sheenColorMap:_t,sheenRoughnessMap:Ft,specularMap:Ut,specularColorMap:bt,specularIntensityMap:oe,transmission:nt,transmissionMap:z,thicknessMap:At,gradientMap:dt,opaque:M.transparent===!1&&M.blending===Os&&M.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ct,alphaHash:st,combine:M.combine,mapUv:ae&&g(M.map.channel),aoMapUv:it&&g(M.aoMap.channel),lightMapUv:ot&&g(M.lightMap.channel),bumpMapUv:J&&g(M.bumpMap.channel),normalMapUv:ut&&g(M.normalMap.channel),displacementMapUv:P&&g(M.displacementMap.channel),emissiveMapUv:Ot&&g(M.emissiveMap.channel),metalnessMapUv:Et&&g(M.metalnessMap.channel),roughnessMapUv:Wt&&g(M.roughnessMap.channel),anisotropyMapUv:Y&&g(M.anisotropyMap.channel),clearcoatMapUv:Nt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:gt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&g(M.sheenRoughnessMap.channel),specularMapUv:Ut&&g(M.specularMap.channel),specularColorMapUv:bt&&g(M.specularColorMap.channel),specularIntensityMapUv:oe&&g(M.specularIntensityMap.channel),transmissionMapUv:z&&g(M.transmissionMap.channel),thicknessMapUv:At&&g(M.thicknessMap.channel),alphaMapUv:Ct&&g(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ut||ft),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(ae||Ct),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Lt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:ae&&M.map.isVideoTexture===!0&&me.getTransfer(M.map.colorSpace)===Se,decodeVideoTextureEmissive:Ot&&M.emissiveMap.isVideoTexture===!0&&me.getTransfer(M.emissiveMap.colorSpace)===Se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Me,flipSided:M.side===si,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:xt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&M.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function m(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)b.push(E),b.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(x(b,M),_(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let b=v[M.type],E;if(b){let L=Ln[b];E=wp.clone(L.uniforms)}else E=M.uniforms;return E}function w(M,b){let E=u.get(b);return E!==void 0?++E.usedTimes:(E=new By(n,b,M,r),h.push(E),u.set(b,E)),E}function T(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),u.delete(M.cacheKey),M.destroy()}}function A(M){l.remove(M)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:C}}function Hy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Wy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function qp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Yp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,v,g,p){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:g,group:p},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=g,m.group=p),t++,m}function o(u,d,f,v,g,p){let m=a(u,d,f,v,g,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,v,g,p){let m=a(u,d,f,v,g,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||Wy),i.length>1&&i.sort(d||qp),s.length>1&&s.sort(d||qp)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function $y(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Yp,n.set(i,[a])):s>=r.length?(a=new Yp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Xy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new fe};break;case"SpotLight":e={position:new N,direction:new N,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function qy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Yy=0;function Zy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function jy(n){let t=new Xy,e=qy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new He,a=new He;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,v=0,g=0,p=0,m=0,x=0,_=0,y=0,w=0,T=0,A=0;c.sort(Zy);for(let M=0,b=c.length;M<b;M++){let E=c[M],L=E.color,I=E.intensity,D=E.distance,U=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Ys?U=E.shadow.map.texture:U=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=L.r*I,u+=L.g*I,d+=L.b*I;else if(E.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(E.sh.coefficients[B],I);A++}else if(E.isDirectionalLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,X=e.get(E);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=U,i.directionalShadowMatrix[f]=E.shadow.matrix,x++}i.directional[f]=B,f++}else if(E.isSpotLight){let B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(L).multiplyScalar(I),B.distance=D,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,i.spot[g]=B;let G=E.shadow;if(E.map&&(i.spotLightMap[w]=E.map,w++,G.updateMatrices(E),E.castShadow&&T++),i.spotLightMatrix[g]=G.matrix,E.castShadow){let X=e.get(E);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[g]=X,i.spotShadowMap[g]=U,y++}g++}else if(E.isRectAreaLight){let B=t.get(E);B.color.copy(L).multiplyScalar(I),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),i.rectArea[p]=B,p++}else if(E.isPointLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let G=E.shadow,X=e.get(E);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[v]=X,i.pointShadowMap[v]=U,i.pointShadowMatrix[v]=E.shadow.matrix,_++}i.point[v]=B,v++}else if(E.isHemisphereLight){let B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(I),B.groundColor.copy(E.groundColor).multiplyScalar(I),i.hemi[m]=B,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==v||C.spotLength!==g||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==x||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==w||C.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=p,i.point.length=v,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,C.directionalLength=f,C.pointLength=v,C.spotLength=g,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=x,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=w,C.numLightProbes=A,i.version=Yy++)}function l(c,h){let u=0,d=0,f=0,v=0,g=0,p=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let _=c[m];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(_.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(_.isRectAreaLight){let y=i.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function Zp(n){let t=new jy(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Jy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zp(n),t.set(s,[o])):r>=a.length?(o=new Zp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,t3=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],e3=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],jp=new He,Ja=new N,Yu=new N;function i3(n,t,e){let i=new Ea,s=new tt,r=new tt,a=new ee,o=new pl,l=new ml,c={},h=e.maxTextureSize,u={[Xi]:si,[si]:Xi,[Me]:Me},d=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Ky,fragmentShader:Qy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let v=new ge;v.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Kt(v,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let m=this.type;this.render=function(T,A,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;T.type===Hf&&(jt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),T.type=Ha);let M=n.getRenderTarget(),b=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Yi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=m!==this.type;I&&A.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=T.length;D<U;D++){let B=T[D],G=B.shadow;if(G===void 0){jt("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let X=G.getFrameExtents();if(s.multiply(X),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,G.mapSize.y=r.y)),G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ur){if(B.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new qe(s.x,s.y,{format:Ys,type:In,minFilter:Be,magFilter:Be,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new kn(s.x,s.y,un),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=Cn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Je,G.map.depthTexture.magFilter=Je}else{B.isPointLight?(G.map=new Aa(s.x),G.map.depthTexture=new al(s.x,zi)):(G.map=new qe(s.x,s.y),G.map.depthTexture=new kn(s.x,s.y,zi)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=Cn;let et=n.state.buffers.depth.getReversed();this.type===Ha?(G.map.depthTexture.compareFunction=et?_c:bc,G.map.depthTexture.minFilter=Be,G.map.depthTexture.magFilter=Be):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Je,G.map.depthTexture.magFilter=Je)}G.camera.updateProjectionMatrix()}let at=G.map.isWebGLCubeRenderTarget?6:1;for(let et=0;et<at;et++){if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,et),n.clear();else{et===0&&(n.setRenderTarget(G.map),n.clear());let j=G.getViewport(et);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),L.viewport(a)}if(B.isPointLight){let j=G.camera,Lt=G.matrix,mt=B.distance||j.far;mt!==j.far&&(j.far=mt,j.updateProjectionMatrix()),Ja.setFromMatrixPosition(B.matrixWorld),j.position.copy(Ja),Yu.copy(j.position),Yu.add(t3[et]),j.up.copy(e3[et]),j.lookAt(Yu),j.updateMatrixWorld(),Lt.makeTranslation(-Ja.x,-Ja.y,-Ja.z),jp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(jp,j.coordinateSystem,j.reversedDepth)}else G.updateMatrices(B);i=G.getFrustum(),y(A,C,G.camera,B,this.type)}G.isPointLightShadow!==!0&&this.type===Ur&&x(G,C),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(M,b,E)};function x(T,A){let C=t.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new qe(s.x,s.y,{format:Ys,type:In})),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,C,d,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,C,f,g,null)}function _(T,A,C,M){let b=null,E=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)b=E;else if(b=C.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=b.uuid,I=A.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let U=D[I];U===void 0&&(U=b.clone(),D[I]=U,A.addEventListener("dispose",w)),b=U}if(b.visible=A.visible,b.wireframe=A.wireframe,M===Ur?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=n.properties.get(b);L.light=C}return b}function y(T,A,C,M,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Ur)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let I=t.update(T),D=T.material;if(Array.isArray(D)){let U=I.groups;for(let B=0,G=U.length;B<G;B++){let X=U[B],at=D[X.materialIndex];if(at&&at.visible){let et=_(T,at,M,b);T.onBeforeShadow(n,T,A,C,I,et,X),n.renderBufferDirect(C,null,I,et,T,X),T.onAfterShadow(n,T,A,C,I,et,X)}}}else if(D.visible){let U=_(T,D,M,b);T.onBeforeShadow(n,T,A,C,I,U,null),n.renderBufferDirect(C,null,I,U,T,null),T.onAfterShadow(n,T,A,C,I,U,null)}}let L=T.children;for(let I=0,D=L.length;I<D;I++)y(L[I],A,C,M,b)}function w(T){T.target.removeEventListener("dispose",w);for(let C in c){let M=c[C],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var n3={[Al]:El,[Cl]:Il,[Rl]:Pl,[Bs]:kl,[El]:Al,[Il]:Cl,[Pl]:Rl,[kl]:Bs};function s3(n,t){function e(){let z=!1,At=new ee,dt=null,Ct=new ee(0,0,0,0);return{setMask:function(ct){dt!==ct&&!z&&(n.colorMask(ct,ct,ct,ct),dt=ct)},setLocked:function(ct){z=ct},setClear:function(ct,st,xt,ne,Le){Le===!0&&(ct*=ne,st*=ne,xt*=ne),At.set(ct,st,xt,ne),Ct.equals(At)===!1&&(n.clearColor(ct,st,xt,ne),Ct.copy(At))},reset:function(){z=!1,dt=null,Ct.set(-1,0,0,0)}}}function i(){let z=!1,At=!1,dt=null,Ct=null,ct=null;return{setReversed:function(st){if(At!==st){let xt=t.get("EXT_clip_control");st?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),At=st;let ne=ct;ct=null,this.setClear(ne)}},getReversed:function(){return At},setTest:function(st){st?K(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(st){dt!==st&&!z&&(n.depthMask(st),dt=st)},setFunc:function(st){if(At&&(st=n3[st]),Ct!==st){switch(st){case Al:n.depthFunc(n.NEVER);break;case El:n.depthFunc(n.ALWAYS);break;case Cl:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case Rl:n.depthFunc(n.EQUAL);break;case kl:n.depthFunc(n.GEQUAL);break;case Il:n.depthFunc(n.GREATER);break;case Pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ct=st}},setLocked:function(st){z=st},setClear:function(st){ct!==st&&(At&&(st=1-st),n.clearDepth(st),ct=st)},reset:function(){z=!1,dt=null,Ct=null,ct=null,At=!1}}}function s(){let z=!1,At=null,dt=null,Ct=null,ct=null,st=null,xt=null,ne=null,Le=null;return{setTest:function(Te){z||(Te?K(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(Te){At!==Te&&!z&&(n.stencilMask(Te),At=Te)},setFunc:function(Te,Tn,zn){(dt!==Te||Ct!==Tn||ct!==zn)&&(n.stencilFunc(Te,Tn,zn),dt=Te,Ct=Tn,ct=zn)},setOp:function(Te,Tn,zn){(st!==Te||xt!==Tn||ne!==zn)&&(n.stencilOp(Te,Tn,zn),st=Te,xt=Tn,ne=zn)},setLocked:function(Te){z=Te},setClear:function(Te){Le!==Te&&(n.clearStencil(Te),Le=Te)},reset:function(){z=!1,At=null,dt=null,Ct=null,ct=null,st=null,xt=null,ne=null,Le=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],v=null,g=!1,p=null,m=null,x=null,_=null,y=null,w=null,T=null,A=new fe(0,0,0),C=0,M=!1,b=null,E=null,L=null,I=null,D=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,G=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=G>=1):X.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=G>=2);let at=null,et={},j=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),mt=new ee().fromArray(j),kt=new ee().fromArray(Lt);function Yt(z,At,dt,Ct){let ct=new Uint8Array(4),st=n.createTexture();n.bindTexture(z,st),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xt=0;xt<dt;xt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(At,0,n.RGBA,1,1,Ct,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(At+xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return st}let Z={};Z[n.TEXTURE_2D]=Yt(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(n.DEPTH_TEST),a.setFunc(Bs),J(!1),ut(gu),K(n.CULL_FACE),it(Yi);function K(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function vt(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function It(z,At){return u[z]!==At?(n.bindFramebuffer(z,At),u[z]=At,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=At),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=At),!0):!1}function Mt(z,At){let dt=f,Ct=!1;if(z){dt=d.get(At),dt===void 0&&(dt=[],d.set(At,dt));let ct=z.textures;if(dt.length!==ct.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let st=0,xt=ct.length;st<xt;st++)dt[st]=n.COLOR_ATTACHMENT0+st;dt.length=ct.length,Ct=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,Ct=!0);Ct&&n.drawBuffers(dt)}function ae(z){return v!==z?(n.useProgram(z),v=z,!0):!1}let we={[ps]:n.FUNC_ADD,[$f]:n.FUNC_SUBTRACT,[Xf]:n.FUNC_REVERSE_SUBTRACT};we[qf]=n.MIN,we[Yf]=n.MAX;let te={[Zf]:n.ZERO,[jf]:n.ONE,[Jf]:n.SRC_COLOR,[jo]:n.SRC_ALPHA,[np]:n.SRC_ALPHA_SATURATE,[ep]:n.DST_COLOR,[Qf]:n.DST_ALPHA,[Kf]:n.ONE_MINUS_SRC_COLOR,[Jo]:n.ONE_MINUS_SRC_ALPHA,[ip]:n.ONE_MINUS_DST_COLOR,[tp]:n.ONE_MINUS_DST_ALPHA,[sp]:n.CONSTANT_COLOR,[rp]:n.ONE_MINUS_CONSTANT_COLOR,[ap]:n.CONSTANT_ALPHA,[op]:n.ONE_MINUS_CONSTANT_ALPHA};function it(z,At,dt,Ct,ct,st,xt,ne,Le,Te){if(z===Yi){g===!0&&(vt(n.BLEND),g=!1);return}if(g===!1&&(K(n.BLEND),g=!0),z!==Wf){if(z!==p||Te!==M){if((m!==ps||y!==ps)&&(n.blendEquation(n.FUNC_ADD),m=ps,y=ps),Te)switch(z){case Os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zi:n.blendFunc(n.ONE,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",z);break}else switch(z){case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vu:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",z);break}x=null,_=null,w=null,T=null,A.set(0,0,0),C=0,p=z,M=Te}return}ct=ct||At,st=st||dt,xt=xt||Ct,(At!==m||ct!==y)&&(n.blendEquationSeparate(we[At],we[ct]),m=At,y=ct),(dt!==x||Ct!==_||st!==w||xt!==T)&&(n.blendFuncSeparate(te[dt],te[Ct],te[st],te[xt]),x=dt,_=Ct,w=st,T=xt),(ne.equals(A)===!1||Le!==C)&&(n.blendColor(ne.r,ne.g,ne.b,Le),A.copy(ne),C=Le),p=z,M=!1}function ot(z,At){z.side===Me?vt(n.CULL_FACE):K(n.CULL_FACE);let dt=z.side===si;At&&(dt=!dt),J(dt),z.blending===Os&&z.transparent===!1?it(Yi):it(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ct=z.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ot(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(z){b!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),b=z)}function ut(z){z!==Vf?(K(n.CULL_FACE),z!==E&&(z===gu?n.cullFace(n.BACK):z===Gf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),E=z}function P(z){z!==L&&(B&&n.lineWidth(z),L=z)}function Ot(z,At,dt){z?(K(n.POLYGON_OFFSET_FILL),(I!==At||D!==dt)&&(n.polygonOffset(At,dt),I=At,D=dt)):vt(n.POLYGON_OFFSET_FILL)}function Et(z){z?K(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function Wt(z){z===void 0&&(z=n.TEXTURE0+U-1),at!==z&&(n.activeTexture(z),at=z)}function ft(z,At,dt){dt===void 0&&(at===null?dt=n.TEXTURE0+U-1:dt=at);let Ct=et[dt];Ct===void 0&&(Ct={type:void 0,texture:void 0},et[dt]=Ct),(Ct.type!==z||Ct.texture!==At)&&(at!==dt&&(n.activeTexture(dt),at=dt),n.bindTexture(z,At||Z[z]),Ct.type=z,Ct.texture=At)}function k(){let z=et[at];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(z){qt("WebGLState:",z)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(z){qt("WebGLState:",z)}}function q(){try{n.texSubImage2D(...arguments)}catch(z){qt("WebGLState:",z)}}function nt(){try{n.texSubImage3D(...arguments)}catch(z){qt("WebGLState:",z)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(z){qt("WebGLState:",z)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){qt("WebGLState:",z)}}function gt(){try{n.texStorage2D(...arguments)}catch(z){qt("WebGLState:",z)}}function Dt(){try{n.texStorage3D(...arguments)}catch(z){qt("WebGLState:",z)}}function $t(){try{n.texImage2D(...arguments)}catch(z){qt("WebGLState:",z)}}function lt(){try{n.texImage3D(...arguments)}catch(z){qt("WebGLState:",z)}}function _t(z){mt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),mt.copy(z))}function Ft(z){kt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),kt.copy(z))}function Ut(z,At){let dt=c.get(At);dt===void 0&&(dt=new WeakMap,c.set(At,dt));let Ct=dt.get(z);Ct===void 0&&(Ct=n.getUniformBlockIndex(At,z.name),dt.set(z,Ct))}function bt(z,At){let Ct=c.get(At).get(z);l.get(At)!==Ct&&(n.uniformBlockBinding(At,Ct,z.__bindingPointIndex),l.set(At,Ct))}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},at=null,et={},u={},d=new WeakMap,f=[],v=null,g=!1,p=null,m=null,x=null,_=null,y=null,w=null,T=null,A=new fe(0,0,0),C=0,M=!1,b=null,E=null,L=null,I=null,D=null,mt.set(0,0,n.canvas.width,n.canvas.height),kt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:vt,bindFramebuffer:It,drawBuffers:Mt,useProgram:ae,setBlending:it,setMaterial:ot,setFlipSided:J,setCullFace:ut,setLineWidth:P,setPolygonOffset:Ot,setScissorTest:Et,activeTexture:Wt,bindTexture:ft,unbindTexture:k,compressedTexImage2D:S,compressedTexImage3D:O,texImage2D:$t,texImage3D:lt,updateUBOMapping:Ut,uniformBlockBinding:bt,texStorage2D:gt,texStorage3D:Dt,texSubImage2D:q,texSubImage3D:nt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Nt,scissor:_t,viewport:Ft,reset:oe}}function r3(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(k,S){return f?new OffscreenCanvas(k,S):Tr("canvas")}function g(k,S,O){let q=1,nt=ft(k);if((nt.width>O||nt.height>O)&&(q=O/Math.max(nt.width,nt.height)),q<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Y=Math.floor(q*nt.width),Nt=Math.floor(q*nt.height);u===void 0&&(u=v(Y,Nt));let gt=S?v(Y,Nt):u;return gt.width=Y,gt.height=Nt,gt.getContext("2d").drawImage(k,0,0,Y,Nt),jt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Y+"x"+Nt+")."),gt}else return"data"in k&&jt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),k;return k}function p(k){return k.generateMipmaps}function m(k){n.generateMipmap(k)}function x(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(k,S,O,q,nt=!1){if(k!==null){if(n[k]!==void 0)return n[k];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Y=S;if(S===n.RED&&(O===n.FLOAT&&(Y=n.R32F),O===n.HALF_FLOAT&&(Y=n.R16F),O===n.UNSIGNED_BYTE&&(Y=n.R8)),S===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.R8UI),O===n.UNSIGNED_SHORT&&(Y=n.R16UI),O===n.UNSIGNED_INT&&(Y=n.R32UI),O===n.BYTE&&(Y=n.R8I),O===n.SHORT&&(Y=n.R16I),O===n.INT&&(Y=n.R32I)),S===n.RG&&(O===n.FLOAT&&(Y=n.RG32F),O===n.HALF_FLOAT&&(Y=n.RG16F),O===n.UNSIGNED_BYTE&&(Y=n.RG8)),S===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RG8UI),O===n.UNSIGNED_SHORT&&(Y=n.RG16UI),O===n.UNSIGNED_INT&&(Y=n.RG32UI),O===n.BYTE&&(Y=n.RG8I),O===n.SHORT&&(Y=n.RG16I),O===n.INT&&(Y=n.RG32I)),S===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),O===n.UNSIGNED_INT&&(Y=n.RGB32UI),O===n.BYTE&&(Y=n.RGB8I),O===n.SHORT&&(Y=n.RGB16I),O===n.INT&&(Y=n.RGB32I)),S===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),O===n.UNSIGNED_INT&&(Y=n.RGBA32UI),O===n.BYTE&&(Y=n.RGBA8I),O===n.SHORT&&(Y=n.RGBA16I),O===n.INT&&(Y=n.RGBA32I)),S===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),S===n.RGBA){let Nt=nt?va:me.getTransfer(q);O===n.FLOAT&&(Y=n.RGBA32F),O===n.HALF_FLOAT&&(Y=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Y=Nt===Se?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(k,S){let O;return k?S===null||S===zi||S===Or?O=n.DEPTH24_STENCIL8:S===un?O=n.DEPTH32F_STENCIL8:S===zr&&(O=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===zi||S===Or?O=n.DEPTH_COMPONENT24:S===un?O=n.DEPTH_COMPONENT32F:S===zr&&(O=n.DEPTH_COMPONENT16),O}function w(k,S){return p(k)===!0||k.isFramebufferTexture&&k.minFilter!==Je&&k.minFilter!==Be?Math.log2(Math.max(S.width,S.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?S.mipmaps.length:1}function T(k){let S=k.target;S.removeEventListener("dispose",T),C(S),S.isVideoTexture&&h.delete(S)}function A(k){let S=k.target;S.removeEventListener("dispose",A),b(S)}function C(k){let S=i.get(k);if(S.__webglInit===void 0)return;let O=k.source,q=d.get(O);if(q){let nt=q[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(k),Object.keys(q).length===0&&d.delete(O)}i.remove(k)}function M(k){let S=i.get(k);n.deleteTexture(S.__webglTexture);let O=k.source,q=d.get(O);delete q[S.__cacheKey],a.memory.textures--}function b(k){let S=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let nt=0;nt<S.__webglFramebuffer[q].length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[q][nt]);else n.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)n.deleteFramebuffer(S.__webglFramebuffer[q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let O=k.textures;for(let q=0,nt=O.length;q<nt;q++){let Y=i.get(O[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(O[q])}i.remove(k)}let E=0;function L(){E=0}function I(){let k=E;return k>=s.maxTextures&&jt("WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),E+=1,k}function D(k){let S=[];return S.push(k.wrapS),S.push(k.wrapT),S.push(k.wrapR||0),S.push(k.magFilter),S.push(k.minFilter),S.push(k.anisotropy),S.push(k.internalFormat),S.push(k.format),S.push(k.type),S.push(k.generateMipmaps),S.push(k.premultiplyAlpha),S.push(k.flipY),S.push(k.unpackAlignment),S.push(k.colorSpace),S.join()}function U(k,S){let O=i.get(k);if(k.isVideoTexture&&Et(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&O.__version!==k.version){let q=k.image;if(q===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,k,S);return}}else k.isExternalTexture&&(O.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+S)}function B(k,S){let O=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&O.__version!==k.version){Z(O,k,S);return}else k.isExternalTexture&&(O.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+S)}function G(k,S){let O=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&O.__version!==k.version){Z(O,k,S);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+S)}function X(k,S){let O=i.get(k);if(k.isCubeDepthTexture!==!0&&k.version>0&&O.__version!==k.version){K(O,k,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+S)}let at={[Xn]:n.REPEAT,[En]:n.CLAMP_TO_EDGE,[Ko]:n.MIRRORED_REPEAT},et={[Je]:n.NEAREST,[hp]:n.NEAREST_MIPMAP_NEAREST,[$a]:n.NEAREST_MIPMAP_LINEAR,[Be]:n.LINEAR,[Fl]:n.LINEAR_MIPMAP_NEAREST,[ji]:n.LINEAR_MIPMAP_LINEAR},j={[pp]:n.NEVER,[yp]:n.ALWAYS,[mp]:n.LESS,[bc]:n.LEQUAL,[gp]:n.EQUAL,[_c]:n.GEQUAL,[vp]:n.GREATER,[xp]:n.NOTEQUAL};function Lt(k,S){if(S.type===un&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Be||S.magFilter===Fl||S.magFilter===$a||S.magFilter===ji||S.minFilter===Be||S.minFilter===Fl||S.minFilter===$a||S.minFilter===ji)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,at[S.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,at[S.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,at[S.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,et[S.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,et[S.minFilter]),S.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,j[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Je||S.minFilter!==$a&&S.minFilter!==ji||S.type===un&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(k,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function mt(k,S){let O=!1;k.__webglInit===void 0&&(k.__webglInit=!0,S.addEventListener("dispose",T));let q=S.source,nt=d.get(q);nt===void 0&&(nt={},d.set(q,nt));let Y=D(S);if(Y!==k.__cacheKey){nt[Y]===void 0&&(nt[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),nt[Y].usedTimes++;let Nt=nt[k.__cacheKey];Nt!==void 0&&(nt[k.__cacheKey].usedTimes--,Nt.usedTimes===0&&M(S)),k.__cacheKey=Y,k.__webglTexture=nt[Y].texture}return O}function kt(k,S,O){return Math.floor(Math.floor(k/O)/S)}function Yt(k,S,O,q){let Y=k.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,O,q,S.data);else{Y.sort((lt,_t)=>lt.start-_t.start);let Nt=0;for(let lt=1;lt<Y.length;lt++){let _t=Y[Nt],Ft=Y[lt],Ut=_t.start+_t.count,bt=kt(Ft.start,S.width,4),oe=kt(_t.start,S.width,4);Ft.start<=Ut+1&&bt===oe&&kt(Ft.start+Ft.count-1,S.width,4)===bt?_t.count=Math.max(_t.count,Ft.start+Ft.count-_t.start):(++Nt,Y[Nt]=Ft)}Y.length=Nt+1;let gt=n.getParameter(n.UNPACK_ROW_LENGTH),Dt=n.getParameter(n.UNPACK_SKIP_PIXELS),$t=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let lt=0,_t=Y.length;lt<_t;lt++){let Ft=Y[lt],Ut=Math.floor(Ft.start/4),bt=Math.ceil(Ft.count/4),oe=Ut%S.width,z=Math.floor(Ut/S.width),At=bt,dt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),e.texSubImage2D(n.TEXTURE_2D,0,oe,z,At,dt,O,q,S.data)}k.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,gt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Dt),n.pixelStorei(n.UNPACK_SKIP_ROWS,$t)}}function Z(k,S,O){let q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=n.TEXTURE_3D);let nt=mt(k,S),Y=S.source;e.bindTexture(q,k.__webglTexture,n.TEXTURE0+O);let Nt=i.get(Y);if(Y.version!==Nt.__version||nt===!0){e.activeTexture(n.TEXTURE0+O);let gt=me.getPrimaries(me.workingColorSpace),Dt=S.colorSpace===dn?null:me.getPrimaries(S.colorSpace),$t=S.colorSpace===dn||gt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let lt=g(S.image,!1,s.maxTextureSize);lt=Wt(S,lt);let _t=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type),Ut=_(S.internalFormat,_t,Ft,S.colorSpace,S.isVideoTexture);Lt(q,S);let bt,oe=S.mipmaps,z=S.isVideoTexture!==!0,At=Nt.__version===void 0||nt===!0,dt=Y.dataReady,Ct=w(S,lt);if(S.isDepthTexture)Ut=y(S.format===bs,S.type),At&&(z?e.texStorage2D(n.TEXTURE_2D,1,Ut,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Ut,lt.width,lt.height,0,_t,Ft,null));else if(S.isDataTexture)if(oe.length>0){z&&At&&e.texStorage2D(n.TEXTURE_2D,Ct,Ut,oe[0].width,oe[0].height);for(let ct=0,st=oe.length;ct<st;ct++)bt=oe[ct],z?dt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,bt.width,bt.height,_t,Ft,bt.data):e.texImage2D(n.TEXTURE_2D,ct,Ut,bt.width,bt.height,0,_t,Ft,bt.data);S.generateMipmaps=!1}else z?(At&&e.texStorage2D(n.TEXTURE_2D,Ct,Ut,lt.width,lt.height),dt&&Yt(S,lt,_t,Ft)):e.texImage2D(n.TEXTURE_2D,0,Ut,lt.width,lt.height,0,_t,Ft,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Ut,oe[0].width,oe[0].height,lt.depth);for(let ct=0,st=oe.length;ct<st;ct++)if(bt=oe[ct],S.format!==Ti)if(_t!==null)if(z){if(dt)if(S.layerUpdates.size>0){let xt=Gu(bt.width,bt.height,S.format,S.type);for(let ne of S.layerUpdates){let Le=bt.data.subarray(ne*xt/bt.data.BYTES_PER_ELEMENT,(ne+1)*xt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,ne,bt.width,bt.height,1,_t,Le)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,bt.width,bt.height,lt.depth,_t,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,Ut,bt.width,bt.height,lt.depth,0,bt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,bt.width,bt.height,lt.depth,_t,Ft,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,Ut,bt.width,bt.height,lt.depth,0,_t,Ft,bt.data)}else{z&&At&&e.texStorage2D(n.TEXTURE_2D,Ct,Ut,oe[0].width,oe[0].height);for(let ct=0,st=oe.length;ct<st;ct++)bt=oe[ct],S.format!==Ti?_t!==null?z?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,bt.width,bt.height,_t,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,Ut,bt.width,bt.height,0,bt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?dt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,bt.width,bt.height,_t,Ft,bt.data):e.texImage2D(n.TEXTURE_2D,ct,Ut,bt.width,bt.height,0,_t,Ft,bt.data)}else if(S.isDataArrayTexture)if(z){if(At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Ut,lt.width,lt.height,lt.depth),dt)if(S.layerUpdates.size>0){let ct=Gu(lt.width,lt.height,S.format,S.type);for(let st of S.layerUpdates){let xt=lt.data.subarray(st*ct/lt.data.BYTES_PER_ELEMENT,(st+1)*ct/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,lt.width,lt.height,1,_t,Ft,xt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,_t,Ft,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,lt.width,lt.height,lt.depth,0,_t,Ft,lt.data);else if(S.isData3DTexture)z?(At&&e.texStorage3D(n.TEXTURE_3D,Ct,Ut,lt.width,lt.height,lt.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,_t,Ft,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,lt.width,lt.height,lt.depth,0,_t,Ft,lt.data);else if(S.isFramebufferTexture){if(At)if(z)e.texStorage2D(n.TEXTURE_2D,Ct,Ut,lt.width,lt.height);else{let ct=lt.width,st=lt.height;for(let xt=0;xt<Ct;xt++)e.texImage2D(n.TEXTURE_2D,xt,Ut,ct,st,0,_t,Ft,null),ct>>=1,st>>=1}}else if(oe.length>0){if(z&&At){let ct=ft(oe[0]);e.texStorage2D(n.TEXTURE_2D,Ct,Ut,ct.width,ct.height)}for(let ct=0,st=oe.length;ct<st;ct++)bt=oe[ct],z?dt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,_t,Ft,bt):e.texImage2D(n.TEXTURE_2D,ct,Ut,_t,Ft,bt);S.generateMipmaps=!1}else if(z){if(At){let ct=ft(lt);e.texStorage2D(n.TEXTURE_2D,Ct,Ut,ct.width,ct.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Ft,lt)}else e.texImage2D(n.TEXTURE_2D,0,Ut,_t,Ft,lt);p(S)&&m(q),Nt.__version=Y.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function K(k,S,O){if(S.image.length!==6)return;let q=mt(k,S),nt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+O);let Y=i.get(nt);if(nt.version!==Y.__version||q===!0){e.activeTexture(n.TEXTURE0+O);let Nt=me.getPrimaries(me.workingColorSpace),gt=S.colorSpace===dn?null:me.getPrimaries(S.colorSpace),Dt=S.colorSpace===dn||Nt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let $t=S.isCompressedTexture||S.image[0].isCompressedTexture,lt=S.image[0]&&S.image[0].isDataTexture,_t=[];for(let st=0;st<6;st++)!$t&&!lt?_t[st]=g(S.image[st],!0,s.maxCubemapSize):_t[st]=lt?S.image[st].image:S.image[st],_t[st]=Wt(S,_t[st]);let Ft=_t[0],Ut=r.convert(S.format,S.colorSpace),bt=r.convert(S.type),oe=_(S.internalFormat,Ut,bt,S.colorSpace),z=S.isVideoTexture!==!0,At=Y.__version===void 0||q===!0,dt=nt.dataReady,Ct=w(S,Ft);Lt(n.TEXTURE_CUBE_MAP,S);let ct;if($t){z&&At&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,oe,Ft.width,Ft.height);for(let st=0;st<6;st++){ct=_t[st].mipmaps;for(let xt=0;xt<ct.length;xt++){let ne=ct[xt];S.format!==Ti?Ut!==null?z?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,xt,0,0,ne.width,ne.height,Ut,ne.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,xt,oe,ne.width,ne.height,0,ne.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,xt,0,0,ne.width,ne.height,Ut,bt,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,xt,oe,ne.width,ne.height,0,Ut,bt,ne.data)}}}else{if(ct=S.mipmaps,z&&At){ct.length>0&&Ct++;let st=ft(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,oe,st.width,st.height)}for(let st=0;st<6;st++)if(lt){z?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,_t[st].width,_t[st].height,Ut,bt,_t[st].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,oe,_t[st].width,_t[st].height,0,Ut,bt,_t[st].data);for(let xt=0;xt<ct.length;xt++){let Le=ct[xt].image[st].image;z?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,xt+1,0,0,Le.width,Le.height,Ut,bt,Le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,xt+1,oe,Le.width,Le.height,0,Ut,bt,Le.data)}}else{z?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ut,bt,_t[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,oe,Ut,bt,_t[st]);for(let xt=0;xt<ct.length;xt++){let ne=ct[xt];z?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,xt+1,0,0,Ut,bt,ne.image[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,xt+1,oe,Ut,bt,ne.image[st])}}}p(S)&&m(n.TEXTURE_CUBE_MAP),Y.__version=nt.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function vt(k,S,O,q,nt,Y){let Nt=r.convert(O.format,O.colorSpace),gt=r.convert(O.type),Dt=_(O.internalFormat,Nt,gt,O.colorSpace),$t=i.get(S),lt=i.get(O);if(lt.__renderTarget=S,!$t.__hasExternalTextures){let _t=Math.max(1,S.width>>Y),Ft=Math.max(1,S.height>>Y);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,Y,Dt,_t,Ft,S.depth,0,Nt,gt,null):e.texImage2D(nt,Y,Dt,_t,Ft,0,Nt,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,k),Ot(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,nt,lt.__webglTexture,0,P(S)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,nt,lt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function It(k,S,O){if(n.bindRenderbuffer(n.RENDERBUFFER,k),S.depthBuffer){let q=S.depthTexture,nt=q&&q.isDepthTexture?q.type:null,Y=y(S.stencilBuffer,nt),Nt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ot(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,P(S),Y,S.width,S.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,P(S),Y,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Y,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,k)}else{let q=S.textures;for(let nt=0;nt<q.length;nt++){let Y=q[nt],Nt=r.convert(Y.format,Y.colorSpace),gt=r.convert(Y.type),Dt=_(Y.internalFormat,Nt,gt,Y.colorSpace);Ot(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,P(S),Dt,S.width,S.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,P(S),Dt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Dt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(k,S,O){let q=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,k),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(S.depthTexture);if(nt.__renderTarget=S,(!nt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q){if(nt.__webglInit===void 0&&(nt.__webglInit=!0,S.depthTexture.addEventListener("dispose",T)),nt.__webglTexture===void 0){nt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,S.depthTexture);let $t=r.convert(S.depthTexture.format),lt=r.convert(S.depthTexture.type),_t;S.depthTexture.format===Cn?_t=n.DEPTH_COMPONENT24:S.depthTexture.format===bs&&(_t=n.DEPTH24_STENCIL8);for(let Ft=0;Ft<6;Ft++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,_t,S.width,S.height,0,$t,lt,null)}}else U(S.depthTexture,0);let Y=nt.__webglTexture,Nt=P(S),gt=q?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,Dt=S.depthTexture.format===bs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Cn)Ot(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,gt,Y,0,Nt):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,gt,Y,0);else if(S.depthTexture.format===bs)Ot(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,gt,Y,0,Nt):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,gt,Y,0);else throw new Error("Unknown depthTexture format")}function ae(k){let S=i.get(k),O=k.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==k.depthTexture){let q=k.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",nt)};q.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=q}if(k.depthTexture&&!S.__autoAllocateDepthBuffer)if(O)for(let q=0;q<6;q++)Mt(S.__webglFramebuffer[q],k,q);else{let q=k.texture.mipmaps;q&&q.length>0?Mt(S.__webglFramebuffer[0],k,0):Mt(S.__webglFramebuffer,k,0)}else if(O){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=n.createRenderbuffer(),It(S.__webglDepthbuffer[q],k,!1);else{let nt=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Y)}}else{let q=k.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),It(S.__webglDepthbuffer,k,!1);else{let nt=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function we(k,S,O){let q=i.get(k);S!==void 0&&vt(q.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&ae(k)}function te(k){let S=k.texture,O=i.get(k),q=i.get(S);k.addEventListener("dispose",A);let nt=k.textures,Y=k.isWebGLCubeRenderTarget===!0,Nt=nt.length>1;if(Nt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=S.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[gt]=[];for(let Dt=0;Dt<S.mipmaps.length;Dt++)O.__webglFramebuffer[gt][Dt]=n.createFramebuffer()}else O.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let gt=0;gt<S.mipmaps.length;gt++)O.__webglFramebuffer[gt]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let gt=0,Dt=nt.length;gt<Dt;gt++){let $t=i.get(nt[gt]);$t.__webglTexture===void 0&&($t.__webglTexture=n.createTexture(),a.memory.textures++)}if(k.samples>0&&Ot(k)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let gt=0;gt<nt.length;gt++){let Dt=nt[gt];O.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[gt]);let $t=r.convert(Dt.format,Dt.colorSpace),lt=r.convert(Dt.type),_t=_(Dt.internalFormat,$t,lt,Dt.colorSpace,k.isXRRenderTarget===!0),Ft=P(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,_t,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,O.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),It(O.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,S);for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Dt=0;Dt<S.mipmaps.length;Dt++)vt(O.__webglFramebuffer[gt][Dt],k,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Dt);else vt(O.__webglFramebuffer[gt],k,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);p(S)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let gt=0,Dt=nt.length;gt<Dt;gt++){let $t=nt[gt],lt=i.get($t),_t=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(_t=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,lt.__webglTexture),Lt(_t,$t),vt(O.__webglFramebuffer,k,$t,n.COLOR_ATTACHMENT0+gt,_t,0),p($t)&&m(_t)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(gt=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,q.__webglTexture),Lt(gt,S),S.mipmaps&&S.mipmaps.length>0)for(let Dt=0;Dt<S.mipmaps.length;Dt++)vt(O.__webglFramebuffer[Dt],k,S,n.COLOR_ATTACHMENT0,gt,Dt);else vt(O.__webglFramebuffer,k,S,n.COLOR_ATTACHMENT0,gt,0);p(S)&&m(gt),e.unbindTexture()}k.depthBuffer&&ae(k)}function it(k){let S=k.textures;for(let O=0,q=S.length;O<q;O++){let nt=S[O];if(p(nt)){let Y=x(k),Nt=i.get(nt).__webglTexture;e.bindTexture(Y,Nt),m(Y),e.unbindTexture()}}}let ot=[],J=[];function ut(k){if(k.samples>0){if(Ot(k)===!1){let S=k.textures,O=k.width,q=k.height,nt=n.COLOR_BUFFER_BIT,Y=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(k),gt=S.length>1;if(gt)for(let $t=0;$t<S.length;$t++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Dt=k.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let $t=0;$t<S.length;$t++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[$t]);let lt=i.get(S[$t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,O,q,0,0,O,q,nt,n.NEAREST),l===!0&&(ot.length=0,J.length=0,ot.push(n.COLOR_ATTACHMENT0+$t),k.depthBuffer&&k.resolveDepthBuffer===!1&&(ot.push(Y),J.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,J)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let $t=0;$t<S.length;$t++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[$t]);let lt=i.get(S[$t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$t,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let S=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function P(k){return Math.min(s.maxSamples,k.samples)}function Ot(k){let S=i.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Et(k){let S=a.render.frame;h.get(k)!==S&&(h.set(k,S),k.update())}function Wt(k,S){let O=k.colorSpace,q=k.format,nt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||O!==Vs&&O!==dn&&(me.getTransfer(O)===Se?(q!==Ti||nt!==gi)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",O)),S}function ft(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=G,this.setTextureCube=X,this.rebindTextures=we,this.setupRenderTarget=te,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ot,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function a3(n,t){function e(i,s=dn){let r,a=me.getTransfer(s);if(i===gi)return n.UNSIGNED_BYTE;if(i===Ul)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ku)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Iu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cu)return n.BYTE;if(i===Ru)return n.SHORT;if(i===zr)return n.UNSIGNED_SHORT;if(i===Nl)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===un)return n.FLOAT;if(i===In)return n.HALF_FLOAT;if(i===Pu)return n.ALPHA;if(i===Lu)return n.RGB;if(i===Ti)return n.RGBA;if(i===Cn)return n.DEPTH_COMPONENT;if(i===bs)return n.DEPTH_STENCIL;if(i===Du)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===Ys)return n.RG;if(i===Bl)return n.RG_INTEGER;if(i===Vl)return n.RGBA_INTEGER;if(i===Xa||i===qa||i===Ya||i===Za)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Hl||i===Wl||i===$l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xl||i===ql||i===Yl||i===Zl||i===jl||i===Jl||i===Kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xl||i===ql)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zl)return r.COMPRESSED_R11_EAC;if(i===jl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jl)return r.COMPRESSED_RG11_EAC;if(i===Kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ql||i===tc||i===ec||i===ic||i===nc||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ql)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ec)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ic)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fc||i===pc||i===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fc)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gc||i===vc||i===xc||i===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var o3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l3=`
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

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ka(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Jt({vertexShader:o3,fragmentShader:l3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new We(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends qn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null,g=typeof XRWebGLBinding<"u",p=new id,m={},x=e.getContextAttributes(),_=null,y=null,w=[],T=[],A=new tt,C=null,M=new hi;M.viewport=new ee;let b=new hi;b.viewport=new ee;let E=[M,b],L=new Tl,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=w[Z];return K===void 0&&(K=new Ir,w[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=w[Z];return K===void 0&&(K=new Ir,w[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=w[Z];return K===void 0&&(K=new Ir,w[Z]=K),K.getHandSpace()};function U(Z){let K=T.indexOf(Z.inputSource);if(K===-1)return;let vt=w[K];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||a),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let Z=0;Z<w.length;Z++){let K=T[Z];K!==null&&(T[Z]=null,w[Z].disconnect(K))}I=null,D=null,p.reset();for(let Z in m)delete m[Z];t.setRenderTarget(_),f=null,d=null,u=null,s=null,y=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,It=null,Mt=null;x.depth&&(Mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=x.stencil?bs:Cn,It=x.stencil?Or:zi);let ae={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ae),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new qe(d.textureWidth,d.textureHeight,{format:Ti,type:gi,depthTexture:new kn(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new qe(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(Z){for(let K=0;K<Z.removed.length;K++){let vt=Z.removed[K],It=T.indexOf(vt);It>=0&&(T[It]=null,w[It].disconnect(vt))}for(let K=0;K<Z.added.length;K++){let vt=Z.added[K],It=T.indexOf(vt);if(It===-1){for(let ae=0;ae<w.length;ae++)if(ae>=T.length){T.push(vt),It=ae;break}else if(T[ae]===null){T[ae]=vt,It=ae;break}if(It===-1)break}let Mt=w[It];Mt&&Mt.connect(vt)}}let X=new N,at=new N;function et(Z,K,vt){X.setFromMatrixPosition(K.matrixWorld),at.setFromMatrixPosition(vt.matrixWorld);let It=X.distanceTo(at),Mt=K.projectionMatrix.elements,ae=vt.projectionMatrix.elements,we=Mt[14]/(Mt[10]-1),te=Mt[14]/(Mt[10]+1),it=(Mt[9]+1)/Mt[5],ot=(Mt[9]-1)/Mt[5],J=(Mt[8]-1)/Mt[0],ut=(ae[8]+1)/ae[0],P=we*J,Ot=we*ut,Et=It/(-J+ut),Wt=Et*-J;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Wt),Z.translateZ(Et),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Mt[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ft=we+Et,k=te+Et,S=P-Wt,O=Ot+(It-Wt),q=it*te/k*ft,nt=ot*te/k*ft;Z.projectionMatrix.makePerspective(S,O,q,nt,ft,k),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function j(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let K=Z.near,vt=Z.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),L.near=b.near=M.near=K,L.far=b.far=M.far=vt,(I!==L.near||D!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,D=L.far),L.layers.mask=Z.layers.mask|6,M.layers.mask=L.layers.mask&3,b.layers.mask=L.layers.mask&5;let It=Z.parent,Mt=L.cameras;j(L,It);for(let ae=0;ae<Mt.length;ae++)j(Mt[ae],It);Mt.length===2?et(L,M,b):L.projectionMatrix.copy(M.projectionMatrix),Lt(Z,L,It)};function Lt(Z,K,vt){vt===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=tl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Z){return m[Z]};let mt=null;function kt(Z,K){if(h=K.getViewerPose(c||a),v=K,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let It=!1;vt.length!==L.cameras.length&&(L.cameras.length=0,It=!0);for(let te=0;te<vt.length;te++){let it=vt[te],ot=null;if(f!==null)ot=f.getViewport(it);else{let ut=u.getViewSubImage(d,it);ot=ut.viewport,te===0&&(t.setRenderTargetTextures(y,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(y))}let J=E[te];J===void 0&&(J=new hi,J.layers.enable(te),J.viewport=new ee,E[te]=J),J.matrix.fromArray(it.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(it.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ot.x,ot.y,ot.width,ot.height),te===0&&(L.matrix.copy(J.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),It===!0&&L.cameras.push(J)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let te=u.getDepthInformation(vt[0]);te&&te.isValid&&te.texture&&p.init(te,s.renderState)}if(Mt&&Mt.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let te=0;te<vt.length;te++){let it=vt[te].camera;if(it){let ot=m[it];ot||(ot=new ka,m[it]=ot);let J=u.getCameraImage(it);ot.sourceTexture=J}}}}for(let vt=0;vt<w.length;vt++){let It=T[vt],Mt=w[vt];It!==null&&Mt!==void 0&&Mt.update(It,K,c||a)}mt&&mt(Z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),v=null}let Yt=new Jp;Yt.setAnimationLoop(kt),this.setAnimationLoop=function(Z){mt=Z},this.dispose=function(){}}},Ks=new Rn,c3=new He;function h3(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,zu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===si&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===si&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),_=x.envMap,y=x.envMapRotation;_&&(p.envMap.value=_,Ks.copy(y),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),p.envMapRotation.value.setFromMatrix4(c3.makeRotationFromEuler(Ks)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===si&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function u3(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let y=_.program;i.uniformBlockBinding(x,y)}function c(x,_){let y=s[x.id];y===void 0&&(v(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",p));let w=_.program;i.updateUBOMapping(x,w);let T=t.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){let _=u();x.__bindingPointIndex=_;let y=n.createBuffer(),w=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=s[x.id],y=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,A=y.length;T<A;T++){let C=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,b=C.length;M<b;M++){let E=C[M];if(f(E,T,M,w)===!0){let L=E.__offset,I=Array.isArray(E.value)?E.value:[E.value],D=0;for(let U=0;U<I.length;U++){let B=I[U],G=g(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,L+D,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,D),D+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,_,y,w){let T=x.value,A=_+"_"+y;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{let C=w[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return w[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function v(x){let _=x.uniforms,y=0,w=16;for(let A=0,C=_.length;A<C;A++){let M=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,E=M.length;b<E;b++){let L=M[b],I=Array.isArray(L.value)?L.value:[L.value];for(let D=0,U=I.length;D<U;D++){let B=I[D],G=g(B),X=y%w,at=X%G.boundary,et=X+at;y+=at,et!==0&&w-et<G.storage&&(y+=w-et),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=G.storage}}}let T=y%w;return T>0&&(y+=w-T),x.__size=y,x.__cache={},this}function g(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):jt("WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){let _=x.target;_.removeEventListener("dispose",p);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var d3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pn=null;function f3(){return Pn===null&&(Pn=new sl(d3,16,16,Ys,In),Pn.name="DFG_LUT",Pn.minFilter=Be,Pn.magFilter=Be,Pn.wrapS=En,Pn.wrapT=En,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}var Tc=class{constructor(t={}){let{canvas:e=bp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gi}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let g=f,p=new Set([Vl,Bl,Ol]),m=new Set([gi,zi,zr,Or,Ul,zl]),x=new Uint32Array(4),_=new Int32Array(4),y=null,w=null,T=[],A=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,b=!1;this._outputColorSpace=Di;let E=0,L=0,I=null,D=-1,U=null,B=new ee,G=new ee,X=null,at=new fe(0),et=0,j=e.width,Lt=e.height,mt=1,kt=null,Yt=null,Z=new ee(0,0,j,Lt),K=new ee(0,0,j,Lt),vt=!1,It=new Ea,Mt=!1,ae=!1,we=new He,te=new N,it=new ee,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function ut(){return I===null?mt:1}let P=i;function Ot(R,V){return e.getContext(R,V)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"182"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Le,!1),e.addEventListener("webglcontextcreationerror",Te,!1),P===null){let V="webgl2";if(P=Ot(V,R),P===null)throw Ot(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw qt("WebGLRenderer: "+R.message),R}let Et,Wt,ft,k,S,O,q,nt,Y,Nt,gt,Dt,$t,lt,_t,Ft,Ut,bt,oe,z,At,dt,Ct,ct;function st(){Et=new b2(P),Et.init(),dt=new a3(P,Et),Wt=new u2(P,Et,t,dt),ft=new s3(P,Et),Wt.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),k=new w2(P),S=new Hy,O=new r3(P,Et,ft,S,Wt,dt,k),q=new f2(M),nt=new y2(M),Y=new Eg(P),Ct=new c2(P,Y),Nt=new _2(P,Y,k,Ct),gt=new T2(P,Nt,Y,k),oe=new S2(P,Wt,O),Ft=new d2(S),Dt=new Gy(M,q,nt,Et,Wt,Ct,Ft),$t=new h3(M,S),lt=new $y,_t=new Jy(Et),bt=new l2(M,q,nt,ft,gt,v,l),Ut=new i3(M,gt,Wt),ct=new u3(P,k,Wt,ft),z=new h2(P,Et,k),At=new M2(P,Et,k),k.programs=Dt.programs,M.capabilities=Wt,M.extensions=Et,M.properties=S,M.renderLists=lt,M.shadowMap=Ut,M.state=ft,M.info=k}st(),g!==gi&&(C=new E2(g,e.width,e.height,s,r));let xt=new nd(M,P);this.xr=xt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=Et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(R){R!==void 0&&(mt=R,this.setSize(j,Lt,!1))},this.getSize=function(R){return R.set(j,Lt)},this.setSize=function(R,V,$=!0){if(xt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}j=R,Lt=V,e.width=Math.floor(R*mt),e.height=Math.floor(V*mt),$===!0&&(e.style.width=R+"px",e.style.height=V+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(j*mt,Lt*mt).floor()},this.setDrawingBufferSize=function(R,V,$){j=R,Lt=V,mt=$,e.width=Math.floor(R*$),e.height=Math.floor(V*$),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(g===gi){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(Z)},this.setViewport=function(R,V,$,W){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,V,$,W),ft.viewport(B.copy(Z).multiplyScalar(mt).round())},this.getScissor=function(R){return R.copy(K)},this.setScissor=function(R,V,$,W){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,V,$,W),ft.scissor(G.copy(K).multiplyScalar(mt).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(R){ft.setScissorTest(vt=R)},this.setOpaqueSort=function(R){kt=R},this.setTransparentSort=function(R){Yt=R},this.getClearColor=function(R){return R.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,$=!0){let W=0;if(R){let H=!1;if(I!==null){let wt=I.texture.format;H=p.has(wt)}if(H){let wt=I.texture.type,Rt=m.has(wt),Tt=bt.getClearColor(),Pt=bt.getClearAlpha(),zt=Tt.r,Zt=Tt.g,Gt=Tt.b;Rt?(x[0]=zt,x[1]=Zt,x[2]=Gt,x[3]=Pt,P.clearBufferuiv(P.COLOR,0,x)):(_[0]=zt,_[1]=Zt,_[2]=Gt,_[3]=Pt,P.clearBufferiv(P.COLOR,0,_))}else W|=P.COLOR_BUFFER_BIT}V&&(W|=P.DEPTH_BUFFER_BIT),$&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Le,!1),e.removeEventListener("webglcontextcreationerror",Te,!1),bt.dispose(),lt.dispose(),_t.dispose(),S.dispose(),q.dispose(),nt.dispose(),gt.dispose(),Ct.dispose(),ct.dispose(),Dt.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",uf),xt.removeEventListener("sessionend",df),Is.stop()};function ne(R){R.preventDefault(),Uu("WebGLRenderer: Context Lost."),b=!0}function Le(){Uu("WebGLRenderer: Context Restored."),b=!1;let R=k.autoReset,V=Ut.enabled,$=Ut.autoUpdate,W=Ut.needsUpdate,H=Ut.type;st(),k.autoReset=R,Ut.enabled=V,Ut.autoUpdate=$,Ut.needsUpdate=W,Ut.type=H}function Te(R){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Tn(R){let V=R.target;V.removeEventListener("dispose",Tn),zn(V)}function zn(R){p1(R),S.remove(R)}function p1(R){let V=S.get(R).programs;V!==void 0&&(V.forEach(function($){Dt.releaseProgram($)}),R.isShaderMaterial&&Dt.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,$,W,H,wt){V===null&&(V=ot);let Rt=H.isMesh&&H.matrixWorld.determinant()<0,Tt=g1(R,V,$,W,H);ft.setMaterial(W,Rt);let Pt=$.index,zt=1;if(W.wireframe===!0){if(Pt=Nt.getWireframeAttribute($),Pt===void 0)return;zt=2}let Zt=$.drawRange,Gt=$.attributes.position,ce=Zt.start*zt,Ce=(Zt.start+Zt.count)*zt;wt!==null&&(ce=Math.max(ce,wt.start*zt),Ce=Math.min(Ce,(wt.start+wt.count)*zt)),Pt!==null?(ce=Math.max(ce,0),Ce=Math.min(Ce,Pt.count)):Gt!=null&&(ce=Math.max(ce,0),Ce=Math.min(Ce,Gt.count));let Ve=Ce-ce;if(Ve<0||Ve===1/0)return;Ct.setup(H,W,Tt,$,Pt);let Ge,ke=z;if(Pt!==null&&(Ge=Y.get(Pt),ke=At,ke.setIndex(Ge)),H.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*ut()),ke.setMode(P.LINES)):ke.setMode(P.TRIANGLES);else if(H.isLine){let Ht=W.linewidth;Ht===void 0&&(Ht=1),ft.setLineWidth(Ht*ut()),H.isLineSegments?ke.setMode(P.LINES):H.isLineLoop?ke.setMode(P.LINE_LOOP):ke.setMode(P.LINE_STRIP)}else H.isPoints?ke.setMode(P.POINTS):H.isSprite&&ke.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Er("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ke.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))ke.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ht=H._multiDrawStarts,Ae=H._multiDrawCounts,xe=H._multiDrawCount,ki=Pt?Y.get(Pt).bytesPerElement:1,hr=S.get(W).currentProgram.getUniforms();for(let Ii=0;Ii<xe;Ii++)hr.setValue(P,"_gl_DrawID",Ii),ke.render(Ht[Ii]/ki,Ae[Ii])}else if(H.isInstancedMesh)ke.renderInstances(ce,Ve,H.count);else if($.isInstancedBufferGeometry){let Ht=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ae=Math.min($.instanceCount,Ht);ke.renderInstances(ce,Ve,Ae)}else ke.render(ce,Ve)};function hf(R,V,$){R.transparent===!0&&R.side===Me&&R.forceSinglePass===!1?(R.side=si,R.needsUpdate=!0,So(R,V,$),R.side=Xi,R.needsUpdate=!0,So(R,V,$),R.side=Me):So(R,V,$)}this.compile=function(R,V,$=null){$===null&&($=R),w=_t.get($),w.init(V),A.push(w),$.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),R!==$&&R.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights();let W=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let wt=H.material;if(wt)if(Array.isArray(wt))for(let Rt=0;Rt<wt.length;Rt++){let Tt=wt[Rt];hf(Tt,$,H),W.add(Tt)}else hf(wt,$,H),W.add(wt)}),w=A.pop(),W},this.compileAsync=function(R,V,$=null){let W=this.compile(R,V,$);return new Promise(H=>{function wt(){if(W.forEach(function(Rt){S.get(Rt).currentProgram.isReady()&&W.delete(Rt)}),W.size===0){H(R);return}setTimeout(wt,10)}Et.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let kh=null;function m1(R){kh&&kh(R)}function uf(){Is.stop()}function df(){Is.start()}let Is=new Jp;Is.setAnimationLoop(m1),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(R){kh=R,xt.setAnimationLoop(R),R===null?Is.stop():Is.start()},xt.addEventListener("sessionstart",uf),xt.addEventListener("sessionend",df),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;let $=xt.enabled===!0&&xt.isPresenting===!0,W=C!==null&&(I===null||$)&&C.begin(M,I);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(V),V=xt.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,V,I),w=_t.get(R,A.length),w.init(V),A.push(w),we.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),It.setFromProjectionMatrix(we,ln,V.reversedDepth),ae=this.localClippingEnabled,Mt=Ft.init(this.clippingPlanes,ae),y=lt.get(R,T.length),y.init(),T.push(y),xt.enabled===!0&&xt.isPresenting===!0){let Rt=M.xr.getDepthSensingMesh();Rt!==null&&Ih(Rt,V,-1/0,M.sortObjects)}Ih(R,V,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(kt,Yt),J=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,J&&bt.addToRenderList(y,R),this.info.render.frame++,Mt===!0&&Ft.beginShadows();let H=w.state.shadowsArray;if(Ut.render(H,R,V),Mt===!0&&Ft.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&C.hasRenderPass())===!1){let Rt=y.opaque,Tt=y.transmissive;if(w.setupLights(),V.isArrayCamera){let Pt=V.cameras;if(Tt.length>0)for(let zt=0,Zt=Pt.length;zt<Zt;zt++){let Gt=Pt[zt];pf(Rt,Tt,R,Gt)}J&&bt.render(R);for(let zt=0,Zt=Pt.length;zt<Zt;zt++){let Gt=Pt[zt];ff(y,R,Gt,Gt.viewport)}}else Tt.length>0&&pf(Rt,Tt,R,V),J&&bt.render(R),ff(y,R,V)}I!==null&&L===0&&(O.updateMultisampleRenderTarget(I),O.updateRenderTargetMipmap(I)),W&&C.end(M),R.isScene===!0&&R.onAfterRender(M,R,V),Ct.resetDefaultState(),D=-1,U=null,A.pop(),A.length>0?(w=A[A.length-1],Mt===!0&&Ft.setGlobalState(M.clippingPlanes,w.state.camera)):w=null,T.pop(),T.length>0?y=T[T.length-1]:y=null};function Ih(R,V,$,W){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||It.intersectsSprite(R)){W&&it.setFromMatrixPosition(R.matrixWorld).applyMatrix4(we);let Rt=gt.update(R),Tt=R.material;Tt.visible&&y.push(R,Rt,Tt,$,it.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||It.intersectsObject(R))){let Rt=gt.update(R),Tt=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),it.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),it.copy(Rt.boundingSphere.center)),it.applyMatrix4(R.matrixWorld).applyMatrix4(we)),Array.isArray(Tt)){let Pt=Rt.groups;for(let zt=0,Zt=Pt.length;zt<Zt;zt++){let Gt=Pt[zt],ce=Tt[Gt.materialIndex];ce&&ce.visible&&y.push(R,Rt,ce,$,it.z,Gt)}}else Tt.visible&&y.push(R,Rt,Tt,$,it.z,null)}}let wt=R.children;for(let Rt=0,Tt=wt.length;Rt<Tt;Rt++)Ih(wt[Rt],V,$,W)}function ff(R,V,$,W){let{opaque:H,transmissive:wt,transparent:Rt}=R;w.setupLightsView($),Mt===!0&&Ft.setGlobalState(M.clippingPlanes,$),W&&ft.viewport(B.copy(W)),H.length>0&&wo(H,V,$),wt.length>0&&wo(wt,V,$),Rt.length>0&&wo(Rt,V,$),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function pf(R,V,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let ce=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new qe(1,1,{generateMipmaps:!0,type:ce?In:gi,minFilter:ji,samples:Wt.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace})}let wt=w.state.transmissionRenderTarget[W.id],Rt=W.viewport||B;wt.setSize(Rt.z*M.transmissionResolutionScale,Rt.w*M.transmissionResolutionScale);let Tt=M.getRenderTarget(),Pt=M.getActiveCubeFace(),zt=M.getActiveMipmapLevel();M.setRenderTarget(wt),M.getClearColor(at),et=M.getClearAlpha(),et<1&&M.setClearColor(16777215,.5),M.clear(),J&&bt.render($);let Zt=M.toneMapping;M.toneMapping=hn;let Gt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),Mt===!0&&Ft.setGlobalState(M.clippingPlanes,W),wo(R,$,W),O.updateMultisampleRenderTarget(wt),O.updateRenderTargetMipmap(wt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Ce=0,Ve=V.length;Ce<Ve;Ce++){let Ge=V[Ce],{object:ke,geometry:Ht,material:Ae,group:xe}=Ge;if(Ae.side===Me&&ke.layers.test(W.layers)){let ki=Ae.side;Ae.side=si,Ae.needsUpdate=!0,mf(ke,$,W,Ht,Ae,xe),Ae.side=ki,Ae.needsUpdate=!0,ce=!0}}ce===!0&&(O.updateMultisampleRenderTarget(wt),O.updateRenderTargetMipmap(wt))}M.setRenderTarget(Tt,Pt,zt),M.setClearColor(at,et),Gt!==void 0&&(W.viewport=Gt),M.toneMapping=Zt}function wo(R,V,$){let W=V.isScene===!0?V.overrideMaterial:null;for(let H=0,wt=R.length;H<wt;H++){let Rt=R[H],{object:Tt,geometry:Pt,group:zt}=Rt,Zt=Rt.material;Zt.allowOverride===!0&&W!==null&&(Zt=W),Tt.layers.test($.layers)&&mf(Tt,V,$,Pt,Zt,zt)}}function mf(R,V,$,W,H,wt){R.onBeforeRender(M,V,$,W,H,wt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(M,V,$,W,R,wt),H.transparent===!0&&H.side===Me&&H.forceSinglePass===!1?(H.side=si,H.needsUpdate=!0,M.renderBufferDirect($,V,W,H,R,wt),H.side=Xi,H.needsUpdate=!0,M.renderBufferDirect($,V,W,H,R,wt),H.side=Me):M.renderBufferDirect($,V,W,H,R,wt),R.onAfterRender(M,V,$,W,H,wt)}function So(R,V,$){V.isScene!==!0&&(V=ot);let W=S.get(R),H=w.state.lights,wt=w.state.shadowsArray,Rt=H.state.version,Tt=Dt.getParameters(R,H.state,wt,V,$),Pt=Dt.getProgramCacheKey(Tt),zt=W.programs;W.environment=R.isMeshStandardMaterial?V.environment:null,W.fog=V.fog,W.envMap=(R.isMeshStandardMaterial?nt:q).get(R.envMap||W.environment),W.envMapRotation=W.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,zt===void 0&&(R.addEventListener("dispose",Tn),zt=new Map,W.programs=zt);let Zt=zt.get(Pt);if(Zt!==void 0){if(W.currentProgram===Zt&&W.lightsStateVersion===Rt)return vf(R,Tt),Zt}else Tt.uniforms=Dt.getUniforms(R),R.onBeforeCompile(Tt,M),Zt=Dt.acquireProgram(Tt,Pt),zt.set(Pt,Zt),W.uniforms=Tt.uniforms;let Gt=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Gt.clippingPlanes=Ft.uniform),vf(R,Tt),W.needsLights=x1(R),W.lightsStateVersion=Rt,W.needsLights&&(Gt.ambientLightColor.value=H.state.ambient,Gt.lightProbe.value=H.state.probe,Gt.directionalLights.value=H.state.directional,Gt.directionalLightShadows.value=H.state.directionalShadow,Gt.spotLights.value=H.state.spot,Gt.spotLightShadows.value=H.state.spotShadow,Gt.rectAreaLights.value=H.state.rectArea,Gt.ltc_1.value=H.state.rectAreaLTC1,Gt.ltc_2.value=H.state.rectAreaLTC2,Gt.pointLights.value=H.state.point,Gt.pointLightShadows.value=H.state.pointShadow,Gt.hemisphereLights.value=H.state.hemi,Gt.directionalShadowMap.value=H.state.directionalShadowMap,Gt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Gt.spotShadowMap.value=H.state.spotShadowMap,Gt.spotLightMatrix.value=H.state.spotLightMatrix,Gt.spotLightMap.value=H.state.spotLightMap,Gt.pointShadowMap.value=H.state.pointShadowMap,Gt.pointShadowMatrix.value=H.state.pointShadowMatrix),W.currentProgram=Zt,W.uniformsList=null,Zt}function gf(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Gr.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function vf(R,V){let $=S.get(R);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function g1(R,V,$,W,H){V.isScene!==!0&&(V=ot),O.resetTextureUnits();let wt=V.fog,Rt=W.isMeshStandardMaterial?V.environment:null,Tt=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Vs,Pt=(W.isMeshStandardMaterial?nt:q).get(W.envMap||Rt),zt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Zt=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Gt=!!$.morphAttributes.position,ce=!!$.morphAttributes.normal,Ce=!!$.morphAttributes.color,Ve=hn;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ve=M.toneMapping);let Ge=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ke=Ge!==void 0?Ge.length:0,Ht=S.get(W),Ae=w.state.lights;if(Mt===!0&&(ae===!0||R!==U)){let mi=R===U&&W.id===D;Ft.setState(W,R,mi)}let xe=!1;W.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Ae.state.version||Ht.outputColorSpace!==Tt||H.isBatchedMesh&&Ht.batching===!1||!H.isBatchedMesh&&Ht.batching===!0||H.isBatchedMesh&&Ht.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ht.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ht.instancing===!1||!H.isInstancedMesh&&Ht.instancing===!0||H.isSkinnedMesh&&Ht.skinning===!1||!H.isSkinnedMesh&&Ht.skinning===!0||H.isInstancedMesh&&Ht.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ht.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ht.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ht.instancingMorph===!1&&H.morphTexture!==null||Ht.envMap!==Pt||W.fog===!0&&Ht.fog!==wt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==Ft.numPlanes||Ht.numIntersection!==Ft.numIntersection)||Ht.vertexAlphas!==zt||Ht.vertexTangents!==Zt||Ht.morphTargets!==Gt||Ht.morphNormals!==ce||Ht.morphColors!==Ce||Ht.toneMapping!==Ve||Ht.morphTargetsCount!==ke)&&(xe=!0):(xe=!0,Ht.__version=W.version);let ki=Ht.currentProgram;xe===!0&&(ki=So(W,V,H));let hr=!1,Ii=!1,oa=!1,De=ki.getUniforms(),Mi=Ht.uniforms;if(ft.useProgram(ki.program)&&(hr=!0,Ii=!0,oa=!0),W.id!==D&&(D=W.id,Ii=!0),hr||U!==R){ft.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),De.setValue(P,"projectionMatrix",R.projectionMatrix),De.setValue(P,"viewMatrix",R.matrixWorldInverse);let wi=De.map.cameraPosition;wi!==void 0&&wi.setValue(P,te.setFromMatrixPosition(R.matrixWorld)),Wt.logarithmicDepthBuffer&&De.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&De.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),U!==R&&(U=R,Ii=!0,oa=!0)}if(Ht.needsLights&&(Ae.state.directionalShadowMap.length>0&&De.setValue(P,"directionalShadowMap",Ae.state.directionalShadowMap,O),Ae.state.spotShadowMap.length>0&&De.setValue(P,"spotShadowMap",Ae.state.spotShadowMap,O),Ae.state.pointShadowMap.length>0&&De.setValue(P,"pointShadowMap",Ae.state.pointShadowMap,O)),H.isSkinnedMesh){De.setOptional(P,H,"bindMatrix"),De.setOptional(P,H,"bindMatrixInverse");let mi=H.skeleton;mi&&(mi.boneTexture===null&&mi.computeBoneTexture(),De.setValue(P,"boneTexture",mi.boneTexture,O))}H.isBatchedMesh&&(De.setOptional(P,H,"batchingTexture"),De.setValue(P,"batchingTexture",H._matricesTexture,O),De.setOptional(P,H,"batchingIdTexture"),De.setValue(P,"batchingIdTexture",H._indirectTexture,O),De.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&De.setValue(P,"batchingColorTexture",H._colorsTexture,O));let Wi=$.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&oe.update(H,$,ki),(Ii||Ht.receiveShadow!==H.receiveShadow)&&(Ht.receiveShadow=H.receiveShadow,De.setValue(P,"receiveShadow",H.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Mi.envMap.value=Pt,Mi.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&V.environment!==null&&(Mi.envMapIntensity.value=V.environmentIntensity),Mi.dfgLUT!==void 0&&(Mi.dfgLUT.value=f3()),Ii&&(De.setValue(P,"toneMappingExposure",M.toneMappingExposure),Ht.needsLights&&v1(Mi,oa),wt&&W.fog===!0&&$t.refreshFogUniforms(Mi,wt),$t.refreshMaterialUniforms(Mi,W,mt,Lt,w.state.transmissionRenderTarget[R.id]),Gr.upload(P,gf(Ht),Mi,O)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Gr.upload(P,gf(Ht),Mi,O),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&De.setValue(P,"center",H.center),De.setValue(P,"modelViewMatrix",H.modelViewMatrix),De.setValue(P,"normalMatrix",H.normalMatrix),De.setValue(P,"modelMatrix",H.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let mi=W.uniformsGroups;for(let wi=0,Ph=mi.length;wi<Ph;wi++){let Ps=mi[wi];ct.update(Ps,ki),ct.bind(Ps,ki)}}return ki}function v1(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function x1(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,V,$){let W=S.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),S.get(R.texture).__webglTexture=V,S.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let $=S.get(R);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};let y1=P.createFramebuffer();this.setRenderTarget=function(R,V=0,$=0){I=R,E=V,L=$;let W=null,H=!1,wt=!1;if(R){let Tt=S.get(R);if(Tt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(P.FRAMEBUFFER,Tt.__webglFramebuffer),B.copy(R.viewport),G.copy(R.scissor),X=R.scissorTest,ft.viewport(B),ft.scissor(G),ft.setScissorTest(X),D=-1;return}else if(Tt.__webglFramebuffer===void 0)O.setupRenderTarget(R);else if(Tt.__hasExternalTextures)O.rebindTextures(R,S.get(R.texture).__webglTexture,S.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Zt=R.depthTexture;if(Tt.__boundDepthTexture!==Zt){if(Zt!==null&&S.has(Zt)&&(R.width!==Zt.image.width||R.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(R)}}let Pt=R.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(wt=!0);let zt=S.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[V])?W=zt[V][$]:W=zt[V],H=!0):R.samples>0&&O.useMultisampledRTT(R)===!1?W=S.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?W=zt[$]:W=zt,B.copy(R.viewport),G.copy(R.scissor),X=R.scissorTest}else B.copy(Z).multiplyScalar(mt).floor(),G.copy(K).multiplyScalar(mt).floor(),X=vt;if($!==0&&(W=y1),ft.bindFramebuffer(P.FRAMEBUFFER,W)&&ft.drawBuffers(R,W),ft.viewport(B),ft.scissor(G),ft.setScissorTest(X),H){let Tt=S.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,Tt.__webglTexture,$)}else if(wt){let Tt=V;for(let Pt=0;Pt<R.textures.length;Pt++){let zt=S.get(R.textures[Pt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Pt,zt.__webglTexture,$,Tt)}}else if(R!==null&&$!==0){let Tt=S.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Tt.__webglTexture,$)}D=-1},this.readRenderTargetPixels=function(R,V,$,W,H,wt,Rt,Tt=0){if(!(R&&R.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=S.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt]),Pt){ft.bindFramebuffer(P.FRAMEBUFFER,Pt);try{let zt=R.textures[Tt],Zt=zt.format,Gt=zt.type;if(!Wt.textureFormatReadable(Zt)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Gt)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-W&&$>=0&&$<=R.height-H&&(R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Tt),P.readPixels(V,$,W,H,dt.convert(Zt),dt.convert(Gt),wt))}finally{let zt=I!==null?S.get(I).__webglFramebuffer:null;ft.bindFramebuffer(P.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,V,$,W,H,wt,Rt,Tt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=S.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt]),Pt)if(V>=0&&V<=R.width-W&&$>=0&&$<=R.height-H){ft.bindFramebuffer(P.FRAMEBUFFER,Pt);let zt=R.textures[Tt],Zt=zt.format,Gt=zt.type;if(!Wt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ce),P.bufferData(P.PIXEL_PACK_BUFFER,wt.byteLength,P.STREAM_READ),R.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Tt),P.readPixels(V,$,W,H,dt.convert(Zt),dt.convert(Gt),0);let Ce=I!==null?S.get(I).__webglFramebuffer:null;ft.bindFramebuffer(P.FRAMEBUFFER,Ce);let Ve=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await _p(P,Ve,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ce),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,wt),P.deleteBuffer(ce),P.deleteSync(Ve),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,$=0){let W=Math.pow(2,-$),H=Math.floor(R.image.width*W),wt=Math.floor(R.image.height*W),Rt=V!==null?V.x:0,Tt=V!==null?V.y:0;O.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,$,0,0,Rt,Tt,H,wt),ft.unbindTexture()};let b1=P.createFramebuffer(),_1=P.createFramebuffer();this.copyTextureToTexture=function(R,V,$=null,W=null,H=0,wt=null){wt===null&&(H!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=H,H=0):wt=0);let Rt,Tt,Pt,zt,Zt,Gt,ce,Ce,Ve,Ge=R.isCompressedTexture?R.mipmaps[wt]:R.image;if($!==null)Rt=$.max.x-$.min.x,Tt=$.max.y-$.min.y,Pt=$.isBox3?$.max.z-$.min.z:1,zt=$.min.x,Zt=$.min.y,Gt=$.isBox3?$.min.z:0;else{let Wi=Math.pow(2,-H);Rt=Math.floor(Ge.width*Wi),Tt=Math.floor(Ge.height*Wi),R.isDataArrayTexture?Pt=Ge.depth:R.isData3DTexture?Pt=Math.floor(Ge.depth*Wi):Pt=1,zt=0,Zt=0,Gt=0}W!==null?(ce=W.x,Ce=W.y,Ve=W.z):(ce=0,Ce=0,Ve=0);let ke=dt.convert(V.format),Ht=dt.convert(V.type),Ae;V.isData3DTexture?(O.setTexture3D(V,0),Ae=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(O.setTexture2DArray(V,0),Ae=P.TEXTURE_2D_ARRAY):(O.setTexture2D(V,0),Ae=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let xe=P.getParameter(P.UNPACK_ROW_LENGTH),ki=P.getParameter(P.UNPACK_IMAGE_HEIGHT),hr=P.getParameter(P.UNPACK_SKIP_PIXELS),Ii=P.getParameter(P.UNPACK_SKIP_ROWS),oa=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ge.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ge.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,zt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Gt);let De=R.isDataArrayTexture||R.isData3DTexture,Mi=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let Wi=S.get(R),mi=S.get(V),wi=S.get(Wi.__renderTarget),Ph=S.get(mi.__renderTarget);ft.bindFramebuffer(P.READ_FRAMEBUFFER,wi.__webglFramebuffer),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ph.__webglFramebuffer);for(let Ps=0;Ps<Pt;Ps++)De&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,S.get(R).__webglTexture,H,Gt+Ps),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,S.get(V).__webglTexture,wt,Ve+Ps)),P.blitFramebuffer(zt,Zt,Rt,Tt,ce,Ce,Rt,Tt,P.DEPTH_BUFFER_BIT,P.NEAREST);ft.bindFramebuffer(P.READ_FRAMEBUFFER,null),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||S.has(R)){let Wi=S.get(R),mi=S.get(V);ft.bindFramebuffer(P.READ_FRAMEBUFFER,b1),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,_1);for(let wi=0;wi<Pt;wi++)De?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Wi.__webglTexture,H,Gt+wi):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Wi.__webglTexture,H),Mi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mi.__webglTexture,wt,Ve+wi):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mi.__webglTexture,wt),H!==0?P.blitFramebuffer(zt,Zt,Rt,Tt,ce,Ce,Rt,Tt,P.COLOR_BUFFER_BIT,P.NEAREST):Mi?P.copyTexSubImage3D(Ae,wt,ce,Ce,Ve+wi,zt,Zt,Rt,Tt):P.copyTexSubImage2D(Ae,wt,ce,Ce,zt,Zt,Rt,Tt);ft.bindFramebuffer(P.READ_FRAMEBUFFER,null),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Mi?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(Ae,wt,ce,Ce,Ve,Rt,Tt,Pt,ke,Ht,Ge.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(Ae,wt,ce,Ce,Ve,Rt,Tt,Pt,ke,Ge.data):P.texSubImage3D(Ae,wt,ce,Ce,Ve,Rt,Tt,Pt,ke,Ht,Ge):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,wt,ce,Ce,Rt,Tt,ke,Ht,Ge.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,wt,ce,Ce,Ge.width,Ge.height,ke,Ge.data):P.texSubImage2D(P.TEXTURE_2D,wt,ce,Ce,Rt,Tt,ke,Ht,Ge);P.pixelStorei(P.UNPACK_ROW_LENGTH,xe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ki),P.pixelStorei(P.UNPACK_SKIP_PIXELS,hr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ii),P.pixelStorei(P.UNPACK_SKIP_IMAGES,oa),wt===0&&V.generateMipmaps&&P.generateMipmap(Ae),ft.unbindTexture()},this.initRenderTarget=function(R){S.get(R).__webglFramebuffer===void 0&&O.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?O.setTextureCube(R,0):R.isData3DTexture?O.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?O.setTexture2DArray(R,0):O.setTexture2D(R,0),ft.unbindTexture()},this.resetState=function(){E=0,L=0,I=null,ft.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var p3=[45,54,66,54,66,75];function Cc(n,t,e){return t>0&&t<=512&&Array.isArray(n)&&n.length===t&&n.every((i,s)=>Number.isInteger(i)&&i>=0&&i<=p3[e]*1e3&&(!s||i>=n[s-1]))}function Rc(n,t){return n.best!==t.best?n.best>t.best?n:t:t.pace?n.pace?t.pace.at(-1)<n.pace.at(-1)?t:n:t:n}function im(n,t){let e=Math.round(t*1e3),i=0,s=n.length;for(;i<s;){let r=i+s>>>1;n[r]<=e?i=r+1:s=r}return i}function nm(n,t,e){if(e>n)return["record","破纪录","+"+(e-n)];if(t===null||t===0&&e===0)return["ready","最佳",n];let i=e-t;return i?i>0?["ahead","领先",i]:["behind","落后",-i]:["level","持平",e]}var F=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),pt=(n,t,e)=>n+(t-n)*e,Ue=(n,t,e,i)=>pt(n,t,1-Math.exp(-e*i)),$e=(n,t)=>Math.hypot(n.x-t.x,n.y-t.y),ie=Math.PI*2,pe=n=>Math.round(n).toLocaleString("en-US"),ye=n=>String(n).padStart(2,"0"),Ji=n=>ye(Math.floor((n+1e-7)/60))+":"+ye(Math.floor((n+1e-7)%60));function Kn(n){let t=Math.ceil((n-1e-7)*10);return Ji(t/10)+"."+t%10}var ri=n=>{let t=n>>>0;return()=>{t+=1831565813;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}},Re={sunfin:{name:"星斑鳃鲈",en:"Coral trout",len:94,speed:0,xp:0,height:.255,note:"橙红色的背上布满蓝斑。短距离爆发时，张开的下颌能把猎物和海水一起吸入。"},sprat:{name:"银鳀",en:"Anchovy",len:48,speed:70,xp:2,height:.162,note:"鳞片像镜子一样闪动。跟着它们的队形横穿鱼群，最容易积攒连猎。"},anthias:{name:"紫霞花鮨",en:"Lyretail anthias",len:63,speed:90,xp:3,height:.197,note:"偏爱结队游弋，受到惊吓会迅速散开。先绕到队首，再回身冲刺。"},butterfly:{name:"金蝶鱼",en:"Butterflyfish",len:75,speed:62,xp:4,height:.397,note:"尾柄旁的黑色眼斑会误导天敌。身体扁而高，转身灵活。"},tang:{name:"粉蓝刺尾鱼",en:"Powder blue tang",len:116,speed:84,xp:6,height:.31,note:"明黄背鳍和蓝色体侧极易辨认。第一次长大后就能反过来捕食它。"},clown:{name:"海葵鱼",en:"Anemonefish",len:70,speed:83,xp:4,height:.25,note:"白色条带在阴影中依然很醒目。它会突然折返，好好把握冲刺时机。"},lantern:{name:"蓝点灯笼鱼",en:"Lanternfish",len:57,speed:102,xp:3,height:.17,note:"身体上排着一列小小的发光器。追着蓝色光点，就能在深处找到它。"},mahi:{name:"鲯鳅",en:"Mahi-mahi",len:122,speed:125,xp:7,height:.17,note:"金绿色的体色会随着光线变化。它爱在激流里加速，可以在前方截击。"},tuna:{name:"蓝鳍金枪鱼",en:"Bluefin tuna",len:163,speed:117,xp:10,height:.215,note:"月牙形的尾鳍带来强劲推力。侧身绕开攻击，等第二次长大后再追它。"},cuda:{name:"大魣",en:"Great barracuda",len:168,speed:130,xp:11,height:.121,note:"善于蓄势突袭。看见红色的冲锋预警，横向切出它的进攻路线。"},grouper:{name:"巨石斑",en:"Giant grouper",len:211,speed:85,xp:17,height:.237,note:"珊瑚礁边的大口伏击者。长到最后一档，它的地盘就归你了。"},marlin:{name:"旗鱼",en:"Sailfish",len:218,speed:145,xp:18,height:.138,note:"背上张着一面高帆。习惯从远处穿越整片海域，小心那根长吻。"},shark:{name:"大白鲨",en:"Great white shark",len:306,speed:95,xp:45,height:.157,note:"普通白鲨始终比你大，别靠近它的嘴。只有白鲨之王冲锋扑空后，尾部才会露出金色弱点。"}};Object.assign(Re,{fusilier:{name:"黄尾梅鲷",en:"Yellowtail fusilier",len:58,speed:94,xp:3,height:.183,note:"金色的细线从眼睛一直延伸到尾部。它们成群离开珊瑚时，是连猎的好机会。"},emperor:{name:"皇帝神仙鱼",en:"Emperor angelfish",len:111,speed:79,xp:6,height:.324,note:"蓝黄条纹在礁石间显得格外醒目。第一次长大后就可以把它列入食谱。"},parrot:{name:"鹦嘴鱼",en:"Parrotfish",len:127,speed:88,xp:7,height:.29,note:"长着鸟喙似的牙齿，身披蓝绿相间的鳞片。它喜欢在海林与礁石间游动。"},lion:{name:"狮子鱼",en:"Lionfish",len:158,speed:61,xp:9,height:.38,note:"宽大的胸鳍像一对扇子。狮子鱼游得慢，却能突然加速扑向近处的猎物。"},hatchet:{name:"银斧鱼",en:"Hatchetfish",len:62,speed:82,xp:3,height:.327,note:"薄而高的身体像一把银色的小斧。游动时会突然变换水层，胸腹的光点能帮你追踪它。"},angler:{name:"深海鮟鱇",en:"Anglerfish",len:204,speed:66,xp:15,height:.314,note:"黑暗中摇晃的光点是它的诱饵。躲开第一次伏击，等长到第四阶再回来。"},viper:{name:"蝰鱼",en:"Viperfish",len:157,speed:137,xp:10,height:.154,note:"细长的牙齿突出嘴外。它游得很快，尤其要注意它蓄势后的直线冲锋。"},mackerel:{name:"青花鱼",en:"Mackerel",len:108,speed:122,xp:6,height:.205,note:"背部的波纹在阳光下忽隐忽现。预判它的方向，在水道前方等待。"}});var Ye=Object.keys(Re),Oi=[94,138,186,244],Qt=[{id:"shoals",name:"珊瑚浅滩",en:"Coral shallows",depth:6,color:"#5cf1e2",water:"#0a7597",song:"reef",goals:[50,141,317],info:"吃小鱼长大，最后反吃巨石斑",secondary:"完成 24 连猎",test:n=>n.bestCombo>=24,target:44,food:["sprat","sprat","anthias","butterfly","fusilier","tang","emperor"],danger:["tuna","grouper","lion"],count:20},{id:"kelp",name:"翡翠海林",en:"Emerald forest",depth:18,color:"#bdf7a1",water:"#006e69",song:"reef",goals:[56,167,358],info:"借助洋流，追上 6 条金鳍鱼并长到最大",secondary:"受伤不超过 1 次",test:n=>n.hits<=1,target:44,food:["sprat","clown","butterfly","fusilier","mahi","parrot","mackerel"],danger:["cuda","grouper","tuna"],count:21},{id:"wreck",name:"沉船湾",en:"Wreck bay",depth:32,color:"#fac983",water:"#12528a",song:"trench",goals:[61,183,415],info:"收集 3 颗珍珠，3 阶后找到黑珍珠，长到最大",secondary:"首次开贝取黑珠，受伤至多 1 次",test:n=>!!n.firstPearl&&n.hits<=1,target:62,food:["fusilier","anthias","clown","sprat","mahi","emperor","parrot"],danger:["lion","cuda","tuna","grouper","shark"],count:22},{id:"bloom",name:"荧潮幽谷",en:"Jellyfish bloom",depth:85,color:"#a6b3ff",water:"#23357c",song:"trench",goals:[56,174,394],info:"采集 3 次荧光，3 阶后追上两只星辉水母，长到最大",secondary:"全程不被水母电伤",test:n=>!n.shocks,target:62,food:["lantern","hatchet","anthias","hatchet","tang","mackerel"],danger:["viper","angler","tuna","shark"],count:22},{id:"vents",name:"熔火裂谷",en:"Ember rift",depth:156,color:"#ffad76",water:"#34426b",song:"hunt",goals:[59,177,375],info:"躲避喷口喷发，反吃 3 条旗鱼并长到最大",secondary:"不受喷伤或穿越 2 次",test:n=>!n.scalds||n.crossings>=2,target:73,food:["sprat","lantern","hatchet","clown","mahi","mackerel"],danger:["viper","angler","marlin","shark"],count:24},{id:"blue",name:"深蓝之眼",en:"Eye of the deep",depth:42,color:"#65e1ff",water:"#044079",song:"hunt",goals:[64,187,406],info:"长到最大，迎战白鲨之王",secondary:"决战中不受伤",test:n=>!n.bossHits,target:96,food:["sprat","lantern","fusilier","butterfly","anthias","mahi","tang","mackerel"],danger:["marlin","grouper","tuna","cuda","shark"],count:24}],sm=(n,t)=>F(830*t/Math.max(1,n),720,1460);function kc(n,t=720){let e=[6,6,12,12,15,13][n];return Qt[n].target+Math.round(e*F((t-820)/640))}var ai=[{name:"绯阳",en:"Sundrop",stars:0,color:"#ff9951",power:"烈潮",desc:"狂潮延长 2 秒，吸食更多猎物"},{name:"冰川",en:"Glacier",stars:2,color:"#81efff",power:"凝盾",desc:"每次长大时获得一层抵挡伤害的护盾"},{name:"琥珀",en:"Amber",stars:6,color:"#ffdf78",power:"闪击",desc:"冲刺恢复加快 30%，冲刺捕食额外加分"},{name:"夜虹",en:"Aurora",stars:12,color:"#ed8dff",power:"回响",desc:"连猎窗口延长 1 秒，连猎加成提高 25%"}],Qa={calm:"悠游",normal:"标准",wild:"狂海"},m3=()=>Object.fromEntries(Object.keys(Qa).map(n=>[n,{high:0,wave:0}]));function rm(n,t){let e=n.voyages[t.difficulty];e.high=Math.max(e.high,t.score),e.wave=Math.max(e.wave,t.wave),n.endless=Math.max(n.endless,e.high)}var Ic=()=>({music:58,sound:78,ambient:78,muted:!1,quality:"auto",motion:!0,marks:!0,mouse:1,skin:0,difficulty:"normal",medals:Qt.map(()=>[!1,!1,!1]),high:Qt.map(()=>0),fast:Qt.map(()=>null),career:{dodge:0,plumes:0,first:!1,photo:0,seen:0,pin:-1},trials:Qt.map(()=>({best:0,runs:0})),endless:0,voyages:m3(),bestChain:0,found:["sunfin"],eaten:{},tutorial:!1,last:0}),vi=n=>n.medals.flat().filter(Boolean).length,xi=n=>Math.min(Qt.length-1,n.medals.findIndex(t=>!t[0])<0?Qt.length-1:n.medals.findIndex(t=>!t[0])),Pc="tidehunt.profile.1";function Ms(n){let t=Ic();if(!n||typeof n!="object"||Array.isArray(n))return t;let e=s=>Number.isSafeInteger(s)&&s>0?Math.min(s,999999999):0;for(let s of["muted","motion","marks","tutorial"])typeof n[s]=="boolean"&&(t[s]=n[s]);["normal","wild","calm"].includes(n.difficulty)&&(t.difficulty=n.difficulty),["low","auto","high"].includes(n.quality)&&(t.quality=n.quality);for(let s of["sound","music","ambient"])Number.isFinite(n[s])&&(t[s]=Math.round(F(n[s],0,100)));Number.isFinite(n.ambient)||(t.ambient=t.sound),Number.isFinite(n.mouse)&&(t.mouse=F(n.mouse,.6,1.55));for(let s of Qt.keys()){let r=n.medals?.[s];Array.isArray(r)&&(t.medals[s]=[0,1,2].map(l=>r[l]===!0||r[l]===1)),t.high[s]=e(n.high?.[s]),t.trials[s]={best:e(n.trials?.[s]?.best),runs:e(n.trials?.[s]?.runs)};let a=n.trials?.[s]?.pace;Cc(a,t.trials[s].best,s)&&(t.trials[s].pace=a.slice());let o=n.fast?.[s];Number.isFinite(o)&&o>0&&o<86400&&(t.fast[s]=o)}let i=n.career;if(i&&typeof i=="object"&&!Array.isArray(i)){t.career.dodge=e(i.dodge),t.career.plumes=e(i.plumes),t.career.first=i.first===!0;for(let[s,r]of[["photo",63],["seen",4095],["pin",11]]){let a=i[s];Number.isInteger(a)&&a>=0&&a<=r&&(t.career[s]=a)}}t.career.plumes=Math.max(t.career.plumes,t.trials[4].best),t.endless=e(n.endless);for(let[s,r]of Object.entries(t.voyages)){let a=n.voyages?.[s];r.wave=e(a?.wave),r.high=e(a?.high),t.endless=Math.max(t.endless,r.high)}t.bestChain=e(n.bestChain),Array.isArray(n.found)&&(t.found=[...new Set(["sunfin",...n.found.filter(s=>Ye.includes(s))])]);for(let s of Ye){let r=e(n.eaten?.[s]);r&&(t.eaten[s]=r)}return t.last=Math.min(xi(t),e(n.last)),Number.isInteger(n.skin)&&ai[n.skin]?.stars<=vi(t)&&(t.skin=n.skin),t}function Lc(){try{return Ms(JSON.parse(localStorage.getItem(Pc)))}catch{return Ic()}}function am(n){try{return localStorage.setItem(Pc,JSON.stringify(n)),!0}catch{return!1}}var sd=new Map;function to(n){if(sd.has(n))return sd.get(n);let t=window.TIDE_FILES?.[n];if(!t)return new URL("./media/"+n,document.baseURI).href;let e=t.indexOf(","),i=t.slice(5,t.indexOf(";")),s=t.slice(e+1),r;if(Uint8Array.fromBase64)r=Uint8Array.fromBase64(s);else{let o=atob(s);r=new Uint8Array(o.length);for(let l=0;l<r.length;l++)r[l]=o.charCodeAt(l)}let a=URL.createObjectURL(new Blob([r],{type:i}));return sd.set(n,a),delete window.TIDE_FILES[n],a}var rd=n=>to("honors/"+n+".webp"),ws=n=>to("fish/"+n+".webp"),tr=n=>to("sea/"+n+".webp"),g3=new Ga;async function om(n){let t=new Map,e=[...Ye.map(s=>[s,ws(s)]),...Array.from({length:12},(s,r)=>["die"+r,rd(r)]),...Qt.map(({id:s})=>[s,tr(s)]),...["jelly","shell","fan","weed","muzzle","shark-face"].map(s=>[s,ws(s)])],i=0;return await Promise.all(e.map(async([s,r])=>{let a=await g3.loadAsync(r);a.colorSpace=dn,a.anisotropy=2,t.set(s,a),n(++i/e.length)})),t}var Ie=(n,t,e)=>{let i=F((n-t)/(e-t));return i*i*(3-2*i)},Ki=(n,t,e)=>Math.exp(-Math.pow((n-t)/e,2)),Wr=[.26,.92,1],$r=[1,.63,.18],lm=[.32,1,.66];function v3(n,t){let e={pins:[],fish:[],sparks:[],trails:[],shot:0},i=Ie(t,0,.48)*(1-Ie(t,5.5,6)),s=(u,d,f=1)=>e.pins.push({x:u,y:d,a:f*i}),r=(u,d,f,v,g,p={})=>e.fish.push({key:u,x:d,y:f,len:v,dir:g,...p,alpha:(p.alpha??1)*i}),a=(u,d,f,v=$r,g=.149)=>{let p=t-u;p>0&&p<.79&&e.sparks.push({age:p,x:d,y:f,hue:v,extent:g,a:i})},o=(u,d,f,v=1,g=0,p=Wr)=>e.trails.push({x:u,y:d,dir:f,alpha:v*i,rise:g,hue:p}),l=Math.cos(t*2.33)*.018,c=(u,d,f,v,g={},p=!0)=>{r("sunfin",u,d,f,v,{order:12,...g}),p&&s(u,d-f*.278-.007,g.alpha)},h=u=>-.23+Ki(t,u-.062,.139)*1.17;if(n===0){let u=Ie(t,1.2,2.9),d=Ie(t,2.72,3.22),f=.204+u*.235+.013*t,v=.088*(1-u)+l*.37,g=.354+d*.111,p=.668-.036*t;c(f,v,g,1,{pitch:.055+Ki(t,1.81,.36)*.21,bite:h(2.31),flare:Ki(t,2.64,.33)*.38});let m=1-Ie(t,2.22,2.39);m>0&&r("anthias",p,l*.7,.176*m,1),s(p,-.076,m),a(2.29,p,0,Wr),a(2.64,f,v,$r,.24),r("tang",.906-.005*t-.063*d,-.098+.097*d-l*.46,.224,-1,{alpha:.28+.72*d,haze:.35-.28*d}),e.shot=t<1.82?0:t<2.95?1:2}else if(n===1){let u=Ie(t,2.14,3),d=Ie(t,2.4,2.88),f=.218+.012*t+d*.286,v=.055-d*.178+l*.54,g=.768-.411*u-.019*t,p=.055+.026*u;c(f,v,.29,1,{pitch:.037+Ki(t,2.55,.16)*.575,flare:Ki(t,2.55,.235)*.42}),r("cuda",g,p,.516,-1,{motion:.54+1.05*Ki(t,2.68,.41),bite:Ki(t,2.64,.24)}),s(g-.115,p-.087);let m=f+.108,x=g-.201;e.path={x:m,y:.055,w:Math.max(.02,x-m),a:Ie(t,.58,1.13)*(1-Ie(t,2.15,2.42))*i},o(f-.108,v+.032,-1,Ki(t,2.88,.39),.179),a(2.615,.411,-.02,Wr,.188),e.shot=t<1.1?0:t<2.81?1:2}else if(n===2){let u=Ie(t,2.14,3.22),d=Ie(t,3.02,3.57),f=.185+.056*t+.095*u,v=.006+l;c(f,v,.335,1,{bite:Math.max(h(1.5),h(2.76),h(4.04)),flare:d*.119});for(let[g,p,m,x]of[[0,"sprat",1.5,-.051],[1,"butterfly",2.76,.025],[2,"clown",4.04,.081]]){let _=Ie(t,m-1.35,m),y=1-Ie(t,m-.098,m+.082),w=pt(.515+.208*g,f+.144,_),T=pt(x+.011*Math.sin(3*t+g),v,_),A=g===0?Wr:g===1?$r:lm;g&&s(w,T-.081,y),y>.01&&r(p,w,T,y*[.132,.16,.166][g],-1,{flare:g?.14:0,tint:g===1?[1.34,1.12,.58]:null}),a(m,f+.127,v,A)}for(let g=0;g<7;g++){let p=t-3.38-g*.24,m=Ie(p,0,.85),x=g%2===0?-1:1,_=Ie(p,-.27,.23)*(1-Ie(m,.84,1));_>.01&&r("sprat",pt(.846+g%3*.05,f+.152,m),pt((.062+g*.024)*x,v,m),.097,-1,{alpha:_,pitch:.39*x})}o(f-.137,v,-1,d,0,$r),e.shot=t<1.78?0:t<3.23?1:2}else if(n===3){let u=Ie(t,1.96,2.35),d=Ie(t,3.65,3.86),f=Ie(t,2.6,3.96),v=.175+t*.016+f*.277,g=.095+l-f*.077;c(v,g,.354,1,{pitch:.05+Ki(t,3.2,.31)*.137,bite:h(3.71)});let p=.69+.02*Math.cos(t*1.42),m=-.047+l;e.jelly={x:p,y:m,size:.29,sting:u<.52,available:u>.52&&d<.9};let x=m-.123;s(p,x,u*(1-d)),s(p,x,1-u),a(3.72,p,m+.057,Wr,.208),e.shot=t<2.16?0:t<3.72?1:2}else if(n===4){let u=Ie(t,1,1.94),d=Ie(t,3.28,4.09),f=Ie(t,4.11,5.75),v=.737+.055*Math.sin(t*.8)-.136*d+.142*f,g=-.118+l*.52+.175*d-.105*f,p=.695-.359*u-.047*f,m=.067,x=p+.639*.315,_=Ie(t,1.86,2.18)*(1-Ie(t,3.93,4.12));c(v,g,.294,-1,{pitch:-.054-Ki(t,3.46,.24)*.72+.31*f,bite:h(4.01)}),r("shark",p,m,.639,-1,{weak:_,bite:Ki(t,1.26,.36),motion:.35+Ki(t,1.45,.31)*1.27}),s(p-.165,m-.114,1-u),s(x,m,_),e.path={x:.042,y:m,w:Math.max(.06,p-.311),a:(1-Ie(t,1.01,1.51))*i},a(4,x,m,$r,.216),e.shot=t<1.84?0:t<3.94?1:2}else{let u=Ie(t,3.97,5.62),d=.181+.069*t+.211*u;c(d,l,.34,1,{pitch:.044,bite:Math.max(h(1.41),h(2.44),h(3.54)),flare:.18*u});for(let f=0;f<10;f++){let v=1.41+f*.35,g=1-Ie(t,v-.12,v+.03),p=d+.15+(v-t)*.125,m=Math.sin(1.44*t+f*4)*.052*F(v-t)*2;f===4&&s(p,m-.052,g),g>.02&&r(f===4?"clown":f%2?"sprat":"fusilier",p,m,g*(f===4?.134:.093),1),a(v,d+.16,l,f===4?lm:Wr,.081)}o(d-.151,l,-1,u),e.shot=t<1.36?0:t<4.07?1:2}return e}function cm(n,t,e,i,s){let r=t.slot;if(!r||!r.w||!r.h)return;t.time+=i*(s.motion?1:.72);let a=(t.time+.74)%6,o=v3(t.page,a),l=r.w*n.w,c=r.h*n.h,h=Math.min(l,c*1.89),u=g=>r.x*n.w+(g-.5)*h,d=g=>r.y*n.h+g*h;n.bg.subject.value.set(r.x,1-r.y,1.12*h,-1);for(let[g,p]of o.fish.entries()){let{key:m,x,y:_,dir:y,len:w,order:T,alpha:A,flare:C,weak:M,bite:b,motion:E,tint:L}=p,I={key:m,x:u(x),y:d(_),phase:e*(g?4.2:3.8)+3*g,dir:y,pitch:p.pitch??Math.sin(a*2.64+g)*.069};n.drawFish(I,h*w,{order:T||5,z:g?16:36,skin:g?0:t.skin,alpha:A,flare:C,weak:M,bite:b,motion:E??.8,tint:L,detail:w>.146,haze:.019,yaw:.096+.087*Math.sin(a*.92+g),roll:.075*Math.cos(a*.98+g)}),C&&n.auras.draw(I.x,I.y,h*w,h*w*.8,$r,C*1.21*A)}if(o.jelly){let g=o.jelly;n.medusae.show({...g,x:u(g.x),y:d(g.y),size:h*g.size,rare:!0,phase:.2,id:5,orbit:0,lean:0},{width:n.w,height:n.h,seed:"manual",special:3},e,n.d,n.auras,1)}for(let g of o.sparks){let p=g.age/.79,m=h*g.extent,x=(1-p)*(1-p)*g.a;n.auras.draw(u(g.x),d(g.y),m*1.63,m,g.hue,x*.81);for(let _=0;_<29;_++){let y=ie*_/29+p*.48,w=(.64+.34*Math.cos(_*97))*Math.sqrt(p)*m,T=m*(.041+(_%6===0?.089:0));n.wakes.draw(u(g.x)+Math.cos(y)*w,d(g.y)+Math.sin(y)*w-p*p*m*.42,T,T,g.hue,x,_%6===0?3:_%7===0?1:0,y)}}for(let{x:g,y:p,dir:m,rise:x,alpha:_,hue:y}of o.trails)if(!(_<.02))for(let w=0;w<66;w++){let T=(e*1.03+w*.5596)%1,A=g+m*T*.224,C=p+T*x+Math.sin(11*w+T*5)*(.019+T*.021),M=h*(w%8===0?.014:.006);n.wakes.draw(u(A),d(C),M,M,y,_*(1-T),w%8===0?1:0,0),n.auras.draw(u(A),d(C),h*.066,h*.051,y,_*(1-T)*.218)}let f=t.overlay;if(!f)return;function v(g,p){if(!p||p.a<.005){g.style.opacity="0";return}g.style.left=(.5+(p.x-.5)*h/l)*100+"%",g.style.top=(.5+p.y*h/c)*100+"%",g.style.opacity=p.a,p.w&&(g.style.width=p.w*h/l*100+"%")}f.pins.forEach((g,p)=>v(g,o.pins[p])),v(f.line,o.path),t.shot!==o.shot&&(t.shot=o.shot,f.caption.textContent=t.shots[o.shot],s.motion&&f.caption.animate([{opacity:.23,translate:"0 .36em"},{opacity:1,translate:"0 0"}],{duration:195}))}var hm={apex:4.715,laurel:0};function um(n){if(!n)return"harbor";if(n.level===5&&!n.endless){if(n.done?.won)return"laurel";if(n.boss||n.trial)return"apex"}return n.trial?"race":n.cfg.song}var dm=(n,t)=>(n%t+t)%t;function ad(n,t=0){return dm(n.clock-(n.ready||0)+(2.66-2.09)+t,70.2)}function fm(n,t){return dm(n-t+70.2/2,70.2)-70.2/2}var pm=["harbor","reef","trench","hunt","race","apex","laurel"];var Qi=[{name:"双色接力",en:"Reef relay",unit:"组",duration:45,tier:1,threshold:[3,18,40],specimen:"anthias",description:"先吃银鳀，再吃紫霞花鮨。每凑成一组记 1 组，立即恢复冲刺。其他鱼不打断接力。",lesson:"跟着金色菱形吃，银鳀和紫霞花鮨交替",tactic:"别追落单的小鱼。找两种鱼混游的地方，吃完一组立刻冲向下一条。"},{name:"追潮穿环",en:"Slipstream",unit:"环",duration:54,tier:1,threshold:[8,24,50],specimen:"butterfly",description:"按箭头方向游过亮环，每穿一环恢复冲刺。远处的细环是下一道门，洋流会跟着路线换向。",lesson:"看箭头，从正确的一侧游穿亮环",tactic:"水环只认通过时的方向。错过就绕回箭尾一侧，再沿箭头冲刺。"},{name:"满载归舱",en:"Pearl courier",unit:"分",duration:66,tier:2,threshold:[5,14,30],specimen:"shell",description:"开贝取珠，游到上方的金色收集环交货。一次带回 1、2、3 颗分别记 1、3、6 分。受伤会掉光随身珍珠。",lesson:"收集珍珠，送到上方金环。满载交货得 6 分",tactic:"珍珠越多，单颗越值钱。看到天敌逼近，可以先带一两颗回去。"},{name:"荧潮节拍",en:"Bloom cadence",unit:"分",duration:54,tier:1,threshold:[6,15,28],specimen:"jelly",description:"找收缩的光环，触碰蓝色水母得 1 分。两圈重合发出金光时触碰，得 3 分。避开粉色伞盖。",lesson:"蓝色可采，等双环重合得 3 分",tactic:"采完先游到三只水母之间偏下的位置。等双环靠近，再向水母冲刺。"},{name:"穿泉取珠",en:"Thermal diver",unit:"珠",duration:66,tier:2,threshold:[2,5,8],specimen:"marlin",description:"靠近热泉一侧，喷发后横向冲刺穿过去。穿越成功时紫珠点亮，2.5 秒内触碰它才得分。",lesson:"等热泉喷发，横向冲刺穿过，再取紫珠",tactic:"取珠后离开中线，游到追兵身后。下次预警再游回来，留出一个身位横冲。"},{name:"诱鲨破标",en:"Shark bait",unit:"分",duration:75,tier:3,threshold:[4,11,17],specimen:"shark",description:"共 9 轮。与浮标齐平诱导白鲨，红线锁定后上下躲开。撞破浮标和咬住尾部弱点各得 1 分。",lesson:"先与浮标齐平，红线出现再上下躲开",tactic:"提前停在浮标同一高度，让红线穿过浮标。即使浮标没破，仍能咬住鱼尾得分。"}],ts=["未获牌","铜牌","银牌","金牌"],od=n=>6164511+n*196613>>>0,Ai=(n,t)=>Qi[n].threshold.filter(e=>t>=e).length,Dn=(n,t)=>n.trials?.[t]?.best||0,er=(n,t)=>Number.isInteger(t)&&t>=0&&t<Qi.length&&(t<=xi(n)||t>0&&Ai(t-1,Dn(n,t-1))>0);function Fc(n){let t=Qi.findIndex((i,s)=>er(n,s)&&Ai(s,Dn(n,s))===0);if(t>=0)return t;let e=Qi.findIndex((i,s)=>er(n,s)&&Ai(s,Dn(n,s))<3);return Math.max(0,e)}function mm(n,t){let e=n.trials[t.level],i=e.best,s={best:t.points};return Cc(t.splits,t.points,t.level)&&(s.pace=t.splits.slice()),Rc(e,s)===s&&(e.best=s.best,s.pace?e.pace=s.pace:delete e.pace),e.runs++,{record:t.points>i,old:i,better:Ai(t.level,i)<t.rank}}var b3=(n,t)=>Array.from({length:n},(e,i)=>t(i)),eo=["sprat","anthias"],_3=[0,1,3,6],M3=n=>Math.min(n.height-2*n.top-66,723),Qn=(n,t)=>n.height*.5+M3(n)*(t-.5),gm=(n,t,e)=>$e(n,t)<e||n.mouth&&$e(n.mouth,t)<e,w3=(n,t)=>gm(n,t,33+n.len*.116),S3=n=>n>0?"向右":"向左",Dc=class{constructor(t){this.level=t,this.cfg=Qi[t],this.splits=[],this.points=0,this.index=0,this.cargo=0,this.lastHit=-1,this.quarry=eo[0],this.marked=new Set,this.target=null,this.ahead=null,this.warning=0,this.armed=0,this.loom=-1,this.fails=0,this.perfect=0,this.collected=0,this.crossed=0,this.tail=0,this.buoys=0,this.lastSound=null,this.cardinal=1,this.saved=0;let e=ri(od(t)^30340);this.course=b3(128,i=>({x:e(),y:e(),z:e(),dir:i%2?1:-1}))}get rank(){return Ai(this.level,this.points)}get next(){return this.cfg.threshold[this.rank]||this.cfg.threshold[2]}get progress(){return F(this.points/this.next)}remaining(t){return Math.max(0,this.cfg.duration-t.clock)}start(t){t.tier=this.cfg.tier,t.limit=this.cfg.duration,t.player.len=t.player.visLen=Oi[t.tier],t.player.immune=2.8,t.fish=t.fish.filter(e=>!e.mark&&e.key!=="shark");for(let e of t.fish)e.gold=!1;if(t.specialTimer=1/0,this.level===0){t.fish=t.fish.filter(e=>eo.includes(e.key)||e.len>t.player.len);for(let e=0;e<6;e++){let i=this.course[e];t.spawn(eo[e%2],t.width*(.13+.74*i.x),Qn(t,.12+i.y*.76),i.dir,{age:2})}this.findPrey(t)}else if(this.level===1)t.player.x=t.width*.14,t.player.y=Qn(t,.37),this.showGate(t);else if(this.level===2)this.showDock(t);else if(this.level===3)t.hazards=[],this.bloom(t);else if(this.level===4){for(let e of t.fish)e.key==="angler"&&(e.y=e.py=Qn(t,.21),e.cool=11.62);this.showGem(t)}else this.level===5&&(t.startBoss(),t.boss.wait=2.95,this.roundNav=0,this.showBuoy(t))}resize(t){if(this.level===1&&(this.showGate(t),this.lastGate=null),this.level===2&&this.showDock(t),this.level===3&&this.bloom(t),this.level===4){this.showGem(t);for(let e of t.hazards)e.course&&(e.x=t.width*.5,e.passage=null)}this.level===5&&this.showBuoy(t)}reward(t,e,i,s){if(t.done||t.clock>t.limit+1e-6)return;let r=this.rank;this.points+=e;for(let a=0;a<e;a++)this.splits.push(Math.round(t.clock*1e3));this.lastHit=t.clock,t.player.glow=Math.max(t.player.glow,.31),t.player.boost=0,t.emit("scoreTrial",{x:i.x,y:i.y,by:e,verb:s,unit:this.cfg.unit,rank:this.rank>r?this.rank:0})}findPrey(t){this.marked.clear();let e=t.player,i=0,s=[];for(let r of t.fish){if(r.key!==this.quarry||r.gone||r.x<12||r.x>t.width-12)continue;let a=$e(r,e);s.push({id:r.id,d:a})}s.sort((r,a)=>r.d-a.d);for(let r of s)if(this.marked.add(r.id),++i>=3)break}relay(t,e){e.key===this.quarry&&(this.index++,this.quarry=eo[this.index%2],this.index%2===0?this.reward(t,1,e,"接力"):t.emit("relay",{x:e.x,y:e.y}),this.loom=-1)}gate(t,e){let i=this.course[e%128],s=Math.floor(e/3)%2?-1:1,r=s>0?e%3:2-e%3,a=t.width*.5+Math.min(1124,t.width*.815)*[-.362,.014,.362][r],o=Qn(t,(s>0?.26:.74)+.174*(i.y-.5)+.028*Math.sin(t.clock*.82+e*2.5));return{x:a,y:o,dir:s,r:F(t.width*.069,65,92)}}showGate(t){this.target=this.gate(t,this.index),this.ahead=this.gate(t,this.index+1);let e=t.current;e.dir=this.target.dir,e.y=this.target.y,e.force=96,e.timer=5}ring(t){let e=this.target,i=t.player,s=(i.px-e.x)*e.dir,r=(i.x-e.x)*e.dir;s<=0&&r>0&&Math.abs(i.y-e.y)<e.r&&(this.lastGate={...e,hit:Math.atan2(e.y-i.y,-e.dir*e.r*.52)},this.reward(t,1,e,"穿环"),this.index++,this.showGate(t))}showDock(t){this.target={x:t.width*.5+Math.sin(t.clock*.44)*Math.min(112,t.width*.19),y:Qn(t,.13)+Math.sin(t.clock*.81)*11,r:69}}dock(t){if(this.cargo&&gm(t.player,this.target,this.target.r)){let e=this.cargo;this.collected+=e,this.cargo=0,e===3&&this.perfect++,this.reward(t,_3[e],this.target,"交货")}}damage(t){this.level===4&&(t.attackTimer=Math.max(t.attackTimer,7.74)),this.cargo&&(this.fails+=this.cargo,t.emit("drop",{x:t.player.x,y:t.player.y,count:this.cargo}),this.cargo=0)}bloom(t){let e=t.width,i=t.height;if(!t.hazards.length)for(let h=0;h<3;h++)t.hazards.push({type:"jelly",id:t.nextId(),phase:1.9*h,beat:-1,rest:0,cool:0});let s=2.7,r=Math.floor((t.clock+1e-7)/s),a=t.clock-r*s,o=[1,0,1,2,0,2,1,2,0,1][r%10],l=Math.min(841,e*.72),c=2.09;for(let h=0;h<3;h++){let u=t.hazards[h];u.x=e*.5+(h-1)*l*.418+.039*l*Math.cos(.71*t.clock+h),u.y=Qn(t,h===1?.31:.63)+Math.sin(t.clock*.9+h*2.07)*Math.min(55,i*.076);let d=h===o&&u.beat!==r;u.open=d&&a>.65,u.sting=!u.open&&u.beat!==r&&u.rest<t.clock&&(!d||a<.39),u.tick=s-a,u.available=u.open,u.pulse=u.open&&a>1.85,u.beatPeak=u.open&&Math.abs(a-c)<.255,u.focus=d,u.r=47}this.index=r,this.target=t.hazards[o],this.untilBeat=c-a,this.radial=F(this.untilBeat/c),this.lastSound!==r&&this.untilBeat<=.48&&this.target.focus&&(t.emit("beat",{x:this.target.x,y:this.target.y}),this.lastSound=r)}harvest(t,e){if(e.available=!1,t.player.boost=0,this.level===2){e.cool=e.tick+.04,this.cargo++,t.emit("cargo",{x:e.x,y:e.y,n:this.cargo});return}e.beat=this.index,e.focus=!1,e.open=!1,e.rest=t.clock+1.18,e.beatPeak&&this.perfect++,this.collected++,this.reward(t,e.beatPeak?3:1,e,e.beatPeak?"合拍":"荧光")}showGem(t){let e=this.course[this.index%128];this.target={x:t.width*.5+this.cardinal*Math.min(314,t.width*.327),y:Qn(t,.24+e.y*.52),r:41}}thermal(t){let e=t.clock;e>=1.15+this.index*6.48&&(this.index++,this.cardinal=t.player.x<t.width*.5?1:-1,this.showGem(t),t.ventCount++,t.hazards.push({type:"vent",x:t.width*.5,y:t.bottom+20,id:t.nextId(),t:0,warn:2.05,until:3.97,course:!0}),t.emit("warn",{kind:"vent",x:t.width*.5,y:t.bottom}),this.armed=0),this.armed&&this.armed<e&&(this.fails++,this.armed=0)}ignite(t,e){this.crossed++,this.armed=t.clock+2.5,this.cardinal=e,this.showGem(t),t.emit("ignite",{x:this.target.x,y:this.target.y})}catchGem(t){this.armed&&t.clock<=this.armed&&w3(t.player,this.target)&&(this.armed=0,this.reward(t,1,this.target,"取珠"))}showBuoy(t){let e=this.course[this.index%128],i=this.index%2?.702+.133*e.y:.298-.133*e.y;this.target={x:t.width*(.47+.06*e.x),y:Qn(t,i),r:F(t.height*.092,69,88)}}collideShark(t,e,i){this.shattered||e.mode!=="charge"||!this.target||$e(i,this.target)<this.target.r&&(this.buoys++,this.shattered=!0,this.reward(t,1,this.target,"破标"))}counter(t,e){this.tail++,this.reward(t,1,e,"咬尾")}returnShark(t,e){if(this.index++,this.index>=9){this.complete=!0,t.finish(this.rank>0);return}this.shattered=!1,this.roundNav=t.navTime,this.showBuoy(t),e.wait=Math.max(.6,2.95+this.index*8.21-t.clock)}tick(t){let e=Math.ceil(this.remaining(t)-1e-7);e<=5&&e>0&&this.warning!==e&&(this.warning=e,t.emit("lastSeconds",{n:e})),this.level===1&&this.showGate(t),this.level===2&&this.showDock(t),this.level===3&&this.bloom(t),this.level===4&&this.thermal(t)}update(t){if(this.level===0&&(t.clock>this.loom&&(this.loom=t.clock+.126,this.findPrey(t)),t.clock>=this.saved)){this.saved=t.clock+.73;for(let e of eo)if(t.fish.filter(i=>i.key===e).length<5){let i=t.player.x>t.width*.5?-1:1,s=this.course[(this.index+Math.floor(t.clock*3))%128];t.enter(e,{speed:128},i,Qn(t,.08+.84*(e==="sprat"?s.y:s.x)))}}this.level===1&&this.ring(t),this.level===2&&this.dock(t),this.level===4&&this.catchGem(t),t.clock+1e-7>=t.limit&&t.finish(this.rank>0)}goal(t){let e=this.target,i=t.boss;if(this.level===0)return this.quarry==="sprat"?"先吃银鳀":"再吃紫霞花鮨";if(this.level===1)return(t.player.x-e.x)*e.dir>0?e.dir>0?"先绕回亮环左侧":"先绕回亮环右侧":S3(e.dir)+"穿过亮环";if(this.level===2)return this.cargo===3?"满载！回金环交货":"随身珍珠 "+this.cargo+" / 3";if(this.level===3)return e.focus?e.available?e.beatPeak?"合拍！快触碰":this.untilBeat<0?"蓝色仍可采":"还有 "+this.untilBeat.toFixed(1)+" 秒合拍":"等水母变蓝":"准备下一拍";if(this.level===4){if(this.armed)return"取紫珠　"+Math.max(0,this.armed-t.clock).toFixed(1)+" 秒";let s=t.hazards[0];return t.clock-this.lastHit<2.46&&this.lastHit>=0?"避开追兵，等待下轮":!s||s.rewarded||s.t>=s.until-.22?"靠近中线，准备冲刺":s.erupt?"横向冲刺穿过热泉":"等喷发，再横冲"}return i?.mode==="weak"?"咬住金色弱点":i?.mode==="windup"||i?.mode==="charge"?"红线锁定，快躲开":i?.mode==="exit"?"准备下一轮":this.index+1+" / 9　与浮标齐平"}state(t){let e=this.target,i=s=>s?{x:Math.round(s.x),y:Math.round(s.y),r:s.r,dir:s.dir}:void 0;return{id:this.level+1,name:this.cfg.name,unit:this.cfg.unit,points:this.points,rank:this.rank,thresholds:this.cfg.threshold,remain:+this.remaining(t).toFixed(2),goal:this.goal(t),target:i(e),next:i(this.ahead),quarry:this.level===0?this.quarry:void 0,marked:[...this.marked],cargo:this.cargo,beat:this.untilBeat,active:e?.focus,armed:this.armed?this.armed-t.clock:0,shattered:!!this.shattered,perfect:this.perfect,delivered:this.collected,crossings:this.crossed,tail:this.tail,buoys:this.buoys}}};var hd=["grouper","butterfly","shell","jelly","marlin","shark"],ud=["巨石斑","金鳍鱼","黑珍珠","星辉水母","旗鱼","白鲨之王"],dd=n=>Math.max(0,Qt.findIndex(t=>t.food.includes(n)||t.danger.includes(n)));function fd(n,t,e,i,s){let r=n==="map"||n==="trials",a=n==="book",o=a&&!s.found.includes(e),l=n==="trials"?Qi[t].specimen:r?hd[t]:a?e:"sunfin",c=r?t:a?dd(l):[0,5,1,3][i];return{kind:n,level:c,key:l,skin:l!=="sunfin"?0:a?s.skin:i,hidden:o,orbit:0,lean:0,yaw:0,roll:0,drag:null,inspect:0,total:0,slot:null}}function vm(n,t){let e=n.done.won,i="sunfin";return e||(i=n.lastCause==="白鲨之王"?"shark":n.lastCause==="水母放电"?"jelly":Ye.find(r=>Re[r].name===n.lastCause)||"sunfin"),{...fd("result",n.level,i,n.skin,t),level:n.level,key:i,won:e,dir:e?n.player.dir:1,skin:i==="sunfin"?n.trial?t.skin:n.skin:0}}function Nc(n,t){if(!n||!t)return;n.kind==="guide"&&(n.overlay={pins:t.querySelectorAll(".lesson-pin"),line:t.querySelector(".lesson-path"),caption:t.nextElementSibling});let{left:e,top:i,width:s,height:r}=t.getBoundingClientRect();n.slot={x:(e+s*.5)/innerWidth,y:(i+r*.5)/innerHeight,w:s/innerWidth,h:r/innerHeight}}var ld=[.82,.96,1],cd=[1,.66,.18];function xm(n,t,e,i,s){if(t.kind==="guide")return cm(n,t,e,i,s);let{key:r,slot:a}=t;if(!a||a.w<=0||a.h<=0)return;let o=t.kind==="map"||t.kind==="trials",l=t.kind==="result",c=n.images.get(r).image,h=c.height/c.width,u=n.w,d=n.h,f=a.w*u,v=a.h*d,g=s.motion?1:.24,p=o&&r==="butterfly",m=r==="shell",x=r==="jelly",_=m?.99:x?1.39:h+.034,y=Math.min(f*(o?.95:.96),v/_*.987);t.total+=i,t.inspect=Math.max(0,t.inspect-i),t.drag||(t.orbit=Ue(t.orbit,0,t.inspect>0?.08:3.4,i),t.lean=Ue(t.lean,0,t.inspect>0?.28:4.8,i)),t.yaw=Ue(t.yaw,t.orbit,19,i),t.roll=Ue(t.roll,t.lean,15,i);let w=n.offset.x*g,T=n.offset.y*g,A=u*a.x+(Math.sin(e*.65)*g+w)*f*.012,C=d*a.y+(Math.cos(e*.828)*g-T)*v*.029,M=t.origin,b=M?F(t.total/.604):1,E=b*b*(3-2*b);if(M&&(A=pt(M.x*u,A,E),C=pt(M.y*d,C,E),y=pt(M.length*u,y,E)),l&&t.won)for(let mt=0;mt<63;mt++){let kt=(mt*.33729+e*(.085+.032*Math.sin(mt)))%1,Z=(.5+.49*Math.sin(mt*44.71+e*.151+kt*1.23)-.5)*f,K=C+v*(.53-kt*1.37),vt=Math.sin(kt*Math.PI)*(.6+.4*Math.cos(mt*15.41+e*2.56)),It=y*(.003+.006*(mt%4===0)+.014*(mt%11===0));n.wakes.draw(A+Z,K,It,It,ld,.72*vt,mt%11===0?3:mt%6===0?1:0,e*.41),mt%4===0&&n.auras.draw(A+Z,K,It*11,It*7,cd,vt*.39)}if(n.bg.subject.value.set(A/u,1-C/d,y*(x||m?1.78:1),0),m||x){let mt={width:u,height:d,seed:"gallery",special:3},kt={x:A,y:C+(m?.111:-.129)*y,available:!0,rare:!0,sting:l,phase:0,id:5,size:y,orbit:t.yaw,lean:t.roll};m?n.shells.show(kt,mt,e,i,n.d,n.bits,n.auras):n.medusae.show(kt,mt,e,n.d,n.auras,1);return}let L=r==="shark",I=r==="sunfin",D=L?1.84:r==="marlin"?2.43:I?2.89:3.21,U=M?M.phase+t.total*D+.204*(1-Math.exp(-4.1*t.total)):e*D+.81,B=(l?-.075:L?.026:.046)+Math.sin(e*.57)*.026+T*.062+t.roll*.084,G={key:r,x:A,y:C,dir:l?t.dir:-1,phase:U,pitch:M?pt(M.pitch,B,E):B},X=[F(n.offset.x*1.61-.18,-.83,.68)+.08*Math.tanh(Math.sin(e*.98)*6),-n.offset.y*1.32-.04*Math.sin(e*1.61)],at=I?-.306+.06*Math.sin(3.31*e)+.76*((1+Math.cos(e*.81+2.71))*.5)**33:L?.067+.505*((1+Math.cos(e*.816+.94))*.5)**8:void 0,et=36;t.hidden||n.auras.draw(A,C-y*.018,y*.81,y*h*1.15,p?cd:ld,p?.37:.104);let j=(I?.202:.127)+Math.cos(e*.558)*.098+w*.169+t.yaw,Lt=-.054+.071*Math.cos(e*.047+U*.311)+t.roll;if(n.drawFish(G,y,{z:et,order:10,yaw:pt(.042+.041*Math.sin(U),j,E),roll:pt(Math.cos(U*.51)*.076,Lt,E),motion:pt(.41,.836,E),eyes:X,bite:at,detail:!0,haze:.013,skin:t.skin,tint:p?[1.25,1.04,.64]:void 0,shadow:t.hidden?.99:0}),p||!t.hidden&&r==="angler"){let mt=p?cd:ld,kt=p?.47:.224;for(let Yt=0;Yt<(p?21:11);Yt++){let Z=(Yt*.641+e*.151)%1,K=A+y*((p?.274:-.381)+(Z-.44)*kt-.062*Math.cos(13*Yt+1.65*e)),vt=C+y*((p?.02:-.09)-Z*(p?.13:.31)+Math.sin(5*Yt+e)*kt*.35),It=y*(Yt%3?.006:.018);n.wakes.draw(K,vt,It,It,mt,.74*Math.sin(Z*Math.PI),Yt%3?0:3,e*.45)}}}var yi={seek:{name:"逐光",en:"Sonar",tag:"寻食",sig:"echo",hue:"#7df9d9",intro:"断食 3 秒后追踪附近小鱼。下一口多补 8% 饱食度。",limit:"冷却 12 秒"},surge:{name:"蓄势",en:"Jetstream",tag:"爆发",sig:"comet",hue:"#7adfff",intro:"冲刺就绪后等 1 秒，吸食范围扩大 40%。冲刺捕食后 0.75 秒内再吃一条，奖 600 分。",limit:"奖励冷却 5 秒"},prize:{name:"悬赏",en:"Bounty",tag:"得分",sig:"catch",hue:"#ffd071",intro:"每隔 11 秒标出一条猎物。5 秒内吃到它，额外获得 850 分。",limit:"追逐金色靶环"},counter:{name:"回锋",en:"Riposte",tag:"反击",sig:"flash",hue:"#ffb080",intro:"完美闪避或穿过热泉后，3 秒内反吃一条鱼，奖励 900 分和 6% 饱食度。",limit:"冷却 6 秒"},frenzy:{name:"余潮",en:"Afterglow",tag:"连猎",sig:"surge",hue:"#ddb1ff",intro:"每达成 10 连猎，下次狂潮延长 1.2 秒。若正在狂潮中，立即延长。",limit:"每次狂潮最多延长一次"},mend:{name:"蜕鳞",en:"Regenesis",tag:"恢复",sig:"lotus",hue:"#85fac3",intro:"本波吃掉 6 条中大型鱼，受伤时恢复一颗心。满血时保留到下一次受伤。",limit:"每波一次"},school:{name:"集群",en:"Shoal",tag:"引鱼",sig:"school",hue:"#8ed5ff",intro:"在一次连猎中吃掉 6 条小鱼，召来一队银鳀，沿你前方的水层游过。",limit:"冷却 14 秒"},stride:{name:"破阵",en:"Lancer",tag:"猎手",sig:"lancer",hue:"#ffab8e",intro:"在冲刺中吃掉一条中大型鱼，额外获得 450 分。",limit:"冷却 4 秒"}},io=Object.keys(yi),T3=128,md=155;function zc(n){let t=Math.min((n.evo?.trophies||0)/3,F((n.waveClock-(n.evo?.peak??0))/5));return F(Math.max((n.xp-n.cfg.goals[2])/T3,t))}var pd=(n,t,e=null)=>{let i=null,s=1/0,r=n.player;for(let a of n.fish){if(a.gone||a.len>r.len||a.gold||a.heal||a.supply||a.x<22||a.x>n.width-22)continue;let o=a.x-r.x,l=a.y-r.y,c=Math.hypot(o,l),u=t?-a.len+.064*Math.abs(c-366)-(a.x>.22*n.width&&a.x<n.width*.78?32:0):c;if(e){let d=a.x+F(.32*a.vx,-70,70),f=e.filter(g=>(r.x-g.x)*(d-g.x)<0).length,v=Math.min(...e.map(g=>Math.abs(g.x-d)));u+=f===1?-370:f>1?350:0,u+=v<70?282:0,u+=Math.abs(r.y-a.y)*.43+(d<24||d>n.width-24?315:0)}u<s&&(i=a,s=u)}return i},Uc=class{constructor(t){this.rng=ri((t^181834611)>>>0),this.active=[],this.hits={},this.bonuses={},this.draws=0,this.first=!1,this.pending=null,this.lastMeal=0,this.charged=!1,this.nextFever=!1,this.resetWave()}resetWave(){this.mended=!1,this.mature=0,this.trophies=0,this.lastHarvest=-1,this.peak=null,this.seek=null,this.target=null,this.tiny=0,this.wake=0,this.seekReady=0,this.bounty=3.8,this.targetUntil=0,this.dashReady=0,this.jet=!1,this.double=0,this.charged=!1,this.called=!1,this.revenge=0,this.expiry=0,this.schoolReady=0,this.lancer=0,this.lastMeal=0}has(t){return this.active.includes(t)}draw(t,e){if(this.pending||t.done)return;this.first=!0;let i=[],s=a=>{let o=a.filter(l=>!this.has(l)&&!i.includes(l));o.length&&i.push(o[Math.floor(this.rng()*o.length)])};for(s(["mend","seek","school"]),s(["surge","frenzy",...t.evades||t.crossings||t.level===4?["counter"]:[]]),s(["prize","stride",...t.level===4?["counter"]:[]]);i.length<3;)s(io);let r=this.active.length>=3;this.pending={reason:e,keys:i,replace:r,number:++this.draws},t.dashBuffer=0,t.emit("choose",{number:this.draws})}choose(t,e){var a,o;let i=this.pending;if(!i||!Number.isInteger(e)||e<0||e>2&&!(e===3&&i.replace))return!1;this.pending=null;let s=i.keys[e]||null,r=null;return s&&(i.replace?(r=this.active[e],this.active[e]=s):this.active.push(s),(a=this.hits)[s]??(a[s]=0),(o=this.bonuses)[s]??(o[s]=0),this.has("frenzy")||(this.nextFever=!1),this.has("surge")||(this.jet=this.charged=!1),(!this.has("prize")||s==="prize")&&(this.target=null,this.bounty=t.waveClock+2.1),this.has("seek")||(this.seek=null)),t.dashBuffer=0,t.emit("adapt",{id:s,dropped:r,wave:t.wave,number:i.number}),!0}award(t,e,i=0,s=0){this.hits[e]=(this.hits[e]||0)+1,this.bonuses[e]=(this.bonuses[e]||0)+i,i&&(t.score+=i),s&&(t.hunger=Math.min(100,t.hunger+s)),t.emit("proc",{id:e,x:t.player.x,y:t.player.y,points:i,food:s})}dash(){this.jet=this.charged&&this.has("surge"),this.charged=!1,this.wake=0}seedSupply(t){if(this.lastHarvest===t.ventCount)return;this.lastHarvest=t.ventCount;let e=pd(t,!1,t.hazards.filter(i=>i.type==="vent"));e&&(this.target===e&&(this.target=null,this.bounty=t.waveClock+.16),this.seek===e&&(this.seek=null),e.supply=t.height>=1100?10:7,t.emit("seed",{x:e.x,y:e.y,food:e.supply}))}escape(t){!this.has("counter")||t.waveClock<this.revenge||(this.expiry=t.waveClock+3)}frenzy(t){this.extended=!1,this.feverLimit=t.fever,this.nextFever&&this.extend(t)}extend(t){this.nextFever=!1,this.extended=!0,t.fever+=1.2,this.feverLimit=t.fever,this.award(t,"frenzy")}restore(t){this.has("mend")&&this.mature>=6&&!this.mended&&t.player.hp<t.maxHp&&t.player.hp>0&&(this.mended=!0,t.player.hp++,this.award(t,"mend"),t.emit("heal",{x:t.player.x,y:t.player.y}))}eat(t,e){let i=t.waveClock;e.supply&&(t.hunger=Math.min(100,t.hunger+e.supply),t.emit("supply",{x:e.x,y:e.y,food:e.supply})),this.has("seek")&&i-this.lastMeal>=3&&i>=this.seekReady&&(this.award(t,"seek",0,8),this.seekReady=i+12),this.lastMeal=i,this.seek=null,this.has("prize")&&this.target===e&&i<=this.targetUntil&&(this.target=null,this.award(t,"prize",850)),this.has("counter")&&i<this.expiry&&(this.revenge=i+6,this.expiry=0,this.award(t,"counter",900,6)),this.has("surge")&&i>=this.dashReady&&(i<=this.double&&this.double>0?(this.award(t,"surge",600),this.double=0,this.dashReady=i+5):t.player.dash>0&&this.jet&&(this.double=i+.75)),t.player.dash>0&&e.len>=102&&this.has("stride")&&i>=this.lancer&&(this.award(t,"stride",450),this.lancer=i+4),t.combo%10===0&&this.has("frenzy")&&(t.fever>0&&!this.extended?this.extend(t):this.nextFever=!0),e.len>=102&&this.has("mend")&&(this.mature++,this.restore(t)),t.combo===1&&(this.tiny=0),e.len<90&&this.has("school")&&i>=this.schoolReady&&++this.tiny>=6&&(this.tiny=0,this.schoolReady=i+14,this.called=!0,this.award(t,"school")),t.tier===3&&e.len>=md&&(this.trophies=Math.min(3,this.trophies+1))}update(t,e){!this.first&&t.wave===1&&t.tier>=2&&this.draw(t,"growth");let i=t.waveClock,s=t.player;if(this.has("surge")&&(this.wake=s.boost||s.dash?0:this.wake+e,this.charged=this.wake>=1,s.dash||(this.jet=!1)),this.has("seek")&&i>=this.seekReady&&i-this.lastMeal>=3&&(!this.seek||this.seek.gone||this.seek.x<0||this.seek.x>t.width)&&(this.seek=pd(t,!1)),this.has("prize")){let r=this.target;r&&(i>this.targetUntil||r.gone||r.x<0||r.x>t.width)&&(this.target=null),i>=this.bounty&&(this.target=pd(t,!0),this.bounty=i+(this.target?11:.44),this.targetUntil=i+5)}if(this.called){this.called=!1;let r=s.x<t.width*.5?1:-1,a=F(s.y+s.vy*.19,t.top+56,t.bottom-56),o=t.nextId();for(let l=0;l<5;l++){let c=r===1?-30-l*46:t.width+30+l*46,h=a+[-14,11,3,-23,22][l];t.spawn("sprat",c,h,r,{school:o,sway:i,speed:138})}}}};function ir(n,t){return t===n.dir?!1:(n.dir=t,n.turn=1-F(n.turn||0),!0)}function gd(n){return n*n*(3-2*n)}function Xr(n){return n.turn>0?Math.cos(Math.PI*gd(n.turn)):1}function vd(n){return n.key==="sunfin"?n.dash>0?10.6:7.8:n.key==="marlin"?4.48:5.03}function ym(n){ir(n,-n.dir),n.vx*=.36,n.cool=Math.max(n.cool,1.93),n.bankDelay=.364,n.edgeIn=0}function bm(n,t,e,i,s){let r=n.fish.length,a=t.len>n.power,o=Re[t.key].height*t.len,l=0,c=0,h=s,u=!a&&(n.player.dash>0||n.fever>0)&&Math.abs(n.player.x-t.x)<n.player.len*.65+100&&Math.abs(n.player.y-t.y)<118,d=t.y-n.top<48?1:n.bottom-t.y<41?-1:0;for(let g=0;g<r;g++){let p=n.fish[g];if(p===t||p.gone)continue;let m=t.x-p.x,x=t.y-p.y,_=t.len+p.len;if(Math.abs(m)>.52*_+151||Math.abs(x)>.226*_+78)continue;let y=t.school!=null&&p.school===t.school,w=p.len>n.power,T=_*(y?.437:.513)+7,A=(o+Re[p.key].height*p.len)*.48+(y?6:13),C=m/T,M=x/A,b=(t.vx-p.vx)/T,E=(t.vy-p.vy)/A,L=F(-(C*b+M*E)/(b*b+E*E+1e-4),0,y?.263:.416),I=C+L*b,D=M+L*E,U=I*I+D*D;if(U>1.25)continue;let B=C*C+M*M,G=F(1-B),X=F(1-U*.8)*(1-L*.943),et=(y?.76:a&&!w?.61:!a&&w?1.25:1)*(102*G+79*X),j=Math.abs(x)>2?Math.sign(x):t.id>p.id?1:-1;d&&j!==d&&Math.abs(x)<12&&Math.abs(t.vx-p.vx)<87&&(j=d),l+=j*et*(Math.abs(C)>.68?.846:1),c+=Math.sign(m)*et*(t.dir===p.dir?.45:.125),h=Math.max(h,4.28+G*2.6)}let f=u?.315:1;e+=F(c,-92,92)*f,i+=F(l,-162,162)*f;let v=n.boss;if(v&&v.mode!=="approach"){let g=v.pitch||0,p=Math.sin(g),m=Math.cos(g),x=t.x-v.x,_=v.y+x*v.dir*p/Math.max(.5,m),y=t.y-_,w=F(v.len*.154+o*.38+61,99,179),T=x*v.dir,A=v.mode==="windup"||v.mode==="charge";if(A&&T>-v.len*.6&&Math.abs(y)<w){let I=_<n.top+w*.75?1:_>n.bottom-w*.71||y<0?-1:1,D=F(1-Math.abs(y)/w);i+=I*(55+189*D),e+=v.dir*p*D*31,h=Math.max(h,6.61)}let C=v.x,M=v.y;A&&v.stop!=null&&(C=v.stop,M=v.y+(C-v.x)*v.dir*p/Math.max(.5,m));let b=t.x-C+.315*v.len*v.dir*m,E=t.y-M+.315*v.len*p,L=147+t.len*.214;if(v.mode!=="exit"&&b*b+E*E<L*L){let I=Math.sqrt(b*b+E*E),D=F(1-I/L),U=E<0?-1:1;i+=U*(73+223*D),e+=Math.sign(b)*(62+177*D),h=Math.max(h,7.81)}}return t.y<n.top+60&&(i+=F((n.top+60-t.y)*1.46,0,115)),t.y>n.bottom-44&&(i-=F((t.y-n.bottom+44)*1.7,0,115)),{vx:e,vy:i,rate:h}}function _m(n,t,e,i,s){for(let r of n.hazards){if(r.type!=="vent"||r.t<.36||r.t>r.until-.24)continue;let a=t.x-r.x,o=Math.abs(a);if(o>179)continue;let l=a<0?-1:1,c=F((r.t-.36)/.94),h=64+t.len*.177+F(Math.abs(e)*.21,11,45);t.dir!==l&&o<h*c&&t.heatTurn!==r.id&&t.x>0&&t.x<n.width&&(o>22&&!t.mark&&t.cool<2.4&&(ir(t,l),t.cool=1.07,e=l*Math.abs(e)),t.heatTurn=r.id);let u=F(1-o/(h+17))*c;u>0&&(e+=l*u*(r.erupt?154:95),i-=F((t.y-n.top)/116)*u*(r.erupt?216:67),s=Math.max(s,4.64+u*2.4))}return{vx:e,vy:i,rate:s}}function Mm(n,t,e){let i=n.hazards[0];if(!i?.course||i.t<.19||i.t>i.warn+.87)return e;let s=t.x-i.x,r=s>=0?1:-1,a=Math.abs(s),o=n.ventCount===1,l=t.len*.405+Math.abs(t.vx)*.322+(o?169:99);if(t.dir===r||a>l||t.heatTurn===i.id||a<24)return e;let c=F((i.t-(o?.19:.74))/.72);if(!c)return e;let h=F((l-a)/66)*c,u=Math.max(e.rate,4.2);return a>l-21||c<.6?{vx:e.vx*(1-.58*h),vy:e.vy-62*h,rate:u}:(t.heatTurn=i.id,ir(t,r),t.cool=Math.max(t.cool,1.46),{vx:r*Math.abs(e.vx)*.91,vy:e.vy-59,rate:6.55})}function wm(n,t){let e=[...new Set([...n.cfg.food,...n.cfg.danger,...n.fish.map(s=>s.key)])].filter(s=>Re[s].len>Oi[t-1]&&Re[s].len<=Oi[t]),i=s=>Re[s].xp+(n.fish.some(r=>r.key===s&&r.x>0&&r.x<n.width)?36:0);if(e.sort((s,r)=>i(r)-i(s)),t===3&&!n.endless){if(n.level===0)return["grouper"];if(n.level===4)return["marlin"];if(n.level===5)return[]}return e.slice(0,2)}var fn=[1,6,4,5,3,3];var Ss=["巨石斑","金鳍鱼","珍珠","荧光","旗鱼","反击"],Sm={2:"黑珍珠",3:"星辉"};function qr(n){return n.endless||n.trial||![2,3].includes(n.level)?"free":n.special<3?"gather":n.tier<2?"wait":n.special<fn[n.level]?"rare":"done"}function Oc(n){let t=n.boss;if(n.done)return n.done.won?"海域通过":"狩猎结束";if(t)return t.entryDir?"首领接近中":t.mode==="weak"?"咬住金色弱点！":t.mode==="charge"||t.mode==="windup"?t.hp===1&&!t.repeat?"连续冲锋，先躲两次！":"游出红色水道！":t.repeat?"警惕折返！":"等待下一次冲锋";let e=n.level;if(e===0)return n.tier===3?"反吃巨石斑":"长到 4 阶，反吃巨石斑";if(e===5)return"长到 4 阶，迎战白鲨之王";let i=fn[e],s=Math.min(n.special,i),r=n.tier<3?"成长至 4 阶　·　":"",a=n.tier<3?"　·　成长至 4 阶":"";switch(qr(n)){case"gather":return(n.tier<2?"成长至 3 阶　·　":"")+Ss[e]+" "+s+" / 3";case"wait":return"成长至 3 阶，"+(e===2?"寻找黑珍珠":"唤醒水母群");case"rare":return(e===2?"收集黑珍珠":"星辉 "+(s-3)+" / 2")+a;case"done":return(e===2?"珍珠已集齐":"星辉已集齐")+a}return s===i?Ss[e]+"已捕获"+a:r+Ss[e]+" "+s+" / "+i}function Tm(n){n.awakeAt=n.waveClock;let t=n.level===2;if(t){let e=n.player.x>n.width*.5?0:2;for(let i=0;i<n.hazards.length;i++){let s=n.hazards[i];s.rare=i===e,s.cool=0,s.available=!1,s.open=!1}}else{let e=n.hazards.length+2,i=n.height*.5;for(let s of[-1,1]){let r=s<0?-55:n.width+55,a=i+s*n.height*.084;n.hazards.push({type:"jelly",x:r,y:a,anchor:r,base:a,phase:2.4+s,id:n.nextId()})}for(let s=0;s<e;s++){let r=n.hazards[s];r.joinX=r.x,r.joinY=r.y,r.orbit=(s/e-.32)*Math.PI*2,r.rare=!0,r.cool=0,r.open=!0,r.available=!1}}n.emit("awaken",{key:t?"shell":"jelly",x:n.player.x,y:n.player.y})}var Am=n=>n*n,xd=(n,t=1)=>n===0?t:Math.sign(n),Vc=1/120,bd=n=>n.player.hp*350+Math.round(Math.max(0,n.limit-n.clock))*15,A3=(n,t)=>t.len>n.len,no=n=>n===3?3.1:2.1,_d=n=>n===2?1.08:1.55,Yr=n=>38+n.len*.058,Md=n=>Math.max(0,(n.t-n.warn)*(n.course?n.y*3.5:1250)),E3=(n,t)=>n.erupt&&n.t<n.until-.22&&Math.abs(t.x-n.x)<Yr(t)&&t.y>n.y-Md(n),so=n=>n.len*(n.key==="cuda"?.068:.091)*(n.boss?1.38:1),wd=(n,t)=>n.len*.108+so(t),Sd=n=>n==="cuda"||n==="marlin"||n==="shark"||n==="viper",ro=(n,t)=>(Sd(n.key)?634:482)*t.scale*Math.min(1.28,t.heat),ao=n=>Sd(n.key)?.82:.72;function Em(n,t,e){let i=Oi[Oi.length-1],s=Yr({len:i}),r=Math.max(n*.13,i*.37+s+22),a=2*s+46;if(2*r>=n)return[n*.5];let o=F(t.x+t.vx*.37,r,n-r);if(e<2||n-r*2<a)return[o];let l=Math.min(n-r*2,Math.max(.35*n,a)),c=o>n*.5?-1:1,h=F(o+c*l,r,n-r);return[h-c*l,h]}function C3(n,t,e,i,s){let r=e-n,a=i-t,o=F(-(n*r+t*a)/(r*r+a*a+1e-6));return Am(n+r*o)+Am(t+a*o)<=s*s}var Cm=(n,t)=>Qt[n].food.filter(e=>Re[e].len<=t);function ue(n,t=.38){let e=Xr(n),i=n.pitch*e;return{x:n.x+Math.cos(i)*n.dir*n.len*t*e,y:n.y+Math.sin(i)*n.len*t*e}}function yd(n,t,e,i,s,r,a=1){let{len:o,speed:l}=Re[t];return{id:n,key:t,x:e,y:i,dir:s,phase:r,speed:l,len:o*a,px:e,py:i,vx:s*l,vy:0,pitch:0,turn:0,bite:0,spurt:0,mode:"patrol",cool:2.5+r*.55,wait:0,age:0,gold:!1,mark:!1}}var Bc=class{constructor({level:t=0,endless:e=!1,width:i=1280,height:s=720,seed:r=12345,skin:a=0,difficulty:o="normal",trial:l=!1}={}){l&&(e=!1,a=0,r=od(t),o="normal"),this.trial=l?new Dc(t):null,this.rng=ri(r),this.seed=r,this.width=i,this.height=s,this.skin=a,this.level=t,this.limit=kc(t,s),this.endless=e,this.difficulty=o,this.evo=e?new Uc(r):null,this.easy=o==="calm",this.hard=o==="wild",this.scale=this.easy?.8:this.hard?1.17:1,this.maxHp=this.easy?5:this.hard?2:3,this.player={...yd(0,"sunfin",i*.39,s*.5,1,0),hp:this.maxHp,immune:2.4,shield:0,speed:364,vx:0,visLen:94,dash:0,boost:0,dx:1,dy:0,knock:0,feed:0,blink:0,glow:0},this.clock=0,this.spawnId=1,this.wave=1,this.score=0,this.meals=0,this.combo=0,this.bestCombo=0,this.chain=0,this.fever=0,this.rush=0,this.hits=0,this.bossHits=0,this.special=0,this.waveClock=0,this.events=[],this.done=null,this.hunger=100,this.boss=null,this.lastCause="",this.caught={},this.seen=new Set(["sunfin"]),this.dashes=0,this.evades=0,this.crossings=0,this.navTime=0,this.dashBuffer=0,this.tier=0,this.xp=0,this.growTime=0,this.delay=0,this.initArea(),this.trial?.start(this)}get cfg(){return Qt[this.level]}get power(){return this.player.len}get top(){return Math.min(96,this.height*.122)}get bottom(){return this.height-Math.min(83,this.height*.112)}get heat(){return this.endless?Math.min(2.05,1+(this.wave-1)*.135+this.waveClock*.0018):1+this.level*.048}get entryXp(){return this.tier?this.cfg.goals[this.tier-1]:0}get growthXp(){return Math.max(0,this.xp-this.entryXp)}get growthTarget(){return this.tier>=3?0:this.cfg.goals[this.tier]-this.entryXp}get progress(){return this.tier>=3?1:this.growthXp/this.growthTarget}emit(t,e={}){this.events.push({type:t,...e})}pop(){let t=this.events;return this.events=[],t}random(t,e){return t+(e-t)*this.rng()}pick(t){return t[Math.floor(this.rng()*t.length)]}nextId(){return this.spawnId++}resize(t,e){let i=t/this.width,s=e/this.height,r=this.boss&&this.trial?{...this.boss,buoyY:this.trial.target.y,width:this.width}:null;for(let o of[this.player,...this.fish,...this.hazards,this.boss].filter(Boolean))o.x*=i,o.y*=s,o.px=o.x,o.py=o.y,o.base&&(o.base*=s),o.anchor&&(o.anchor*=i),o.joinX!=null&&(o.joinX*=i,o.joinY*=s),o.stop&&(o.stop*=i),o.type==="shell"&&(o.y=e-Math.min(83,e*.112)-(o.x>t*.4&&o.x<t*.6?88:65)-Math.max(0,e-820)*.15),o.type==="vent"&&(o.y=e-Math.min(83,e*.112)+20);this.current&&(this.current.y*=s),this.width=t,this.height=e,this.trial?.resize(this);let a=this.hazards.filter(o=>o.type==="vent");if(a.length&&!this.trial){let o=Em(t,{x:a[0].x,vx:0},a.length>1?3:1),l=o.some((c,h)=>Math.abs(a[h].x-c)>5);for(let c=0;c<a.length;c++){if(c===o.length){this.hazards=this.hazards.filter(h=>h!==a[c]);break}a[c].x=o[c],a[c].passage=null,l&&(a[c].t=0,a[c].erupt=!1)}}if(this.boss){let o=this.boss;if(o.len=this.bossLength(),r){let l=(h,u,d)=>h.dir>0?d:u-d,c=(h,u,d)=>l(h,u,-h.len*.37+36*d);if(o.y=F(this.trial.target.y+r.y-r.buoyY,this.top+47,this.bottom-42),o.mode==="windup"||o.mode==="charge")if(o.stop=l(o,t,t-o.len*.46),o.mode==="windup")o.x=c(o,t,o.warningTime-o.wait);else{let h=c(o,t,o.warningTime),u=F((r.x-c(r,r.width,r.warningTime))/(r.stop-c(r,r.width,r.warningTime)));o.x=pt(h,o.stop,u),o.passSpeed=Math.abs(o.stop-h)/1.42}o.mode==="exit"&&(o.x=l(o,t,t+(l(r,r.width,r.x)-r.width)*o.len/r.len))}else(o.mode==="windup"||o.mode==="charge")&&this.telegraph(o,o.dir);o.mode==="weak"&&(o.x=o.dir>0?t-o.len*.46:o.len*.46,o.y=F(o.y,this.top+47,this.bottom-42))}}initArea(){this.fish=[],this.hazards=[],this.boss=null,this.current=null,this.evo?.resetWave(),this.tier=0,this.xp=0,this.player.len=Oi[0],this.wave>1&&(this.player.visLen=this.player.len),this.special=0,this.awakeAt=null,this.firstPearl=!1,this.shocks=0,this.scalds=0,this.waveClock=0,this.reinforce=0,this.specialTimer=2.6,this.shoal=11,this.attackTimer=5.5,this.ventTimer=5.6,this.ventCount=0,this.healTimer=12;let t=this.width,e=this.height,i=this.player,s=this.level,r=Cm(s,this.power);for(let l=0;l<4;l++){let c=F(i.x+104+l*55,36,t-35);this.spawn(l<3?"sprat":r[r.length-1],c,i.y+[-7,22,-29,-7][l],-1,{age:2,cool:4,learner:!0})}let a=["grouper","cuda","tuna","angler","marlin","grouper"][s];this.spawn(a,.83*t,.29*e,-1,{age:1.6,cool:6,mark:s===0||s===4}),this.spawn(s===0?"tang":s===1?"parrot":s===2?"lion":s===3?"tuna":"grouper",t*.16,e*.73,1,{age:1.6,cool:8}),s>=2&&this.spawn(s===3?"viper":s===4?"angler":"tang",t*.88,e*.72,-1,{age:1.6,cool:7}),s>=4&&this.spawn("shark",t*1.12,e*.48,-1,{cool:6});let o=this.desiredCount();for(let l=this.fish.length;l<o;l++){let c=this.pick(r);for(let h=0;h<60;h++){let u=this.random(33,t-33),d=this.random(this.top+20,this.bottom-10);if(Math.hypot(i.x-u,i.y-d)>132&&this.fish.every(f=>Math.hypot(f.x-u,(f.y-d)*1.5)>(f.len+Re[c].len)*.5+23)||h===59){this.spawn(c,u,d,this.rng()>.5?1:-1,{age:2});break}}}if(s===1&&this.makeCurrent(),s===2)for(let l=0;l<3;l++){let c=(.17+.33*l)*t;this.hazards.push({type:"shell",x:c,y:this.bottom-(l===1?88:65)-Math.max(0,e-820)*.15,id:this.nextId(),phase:2.4*l,open:!1,cool:0})}if(s===3)for(let l=0;l<(this.width<860?2:3);l++){let c=e*(l%2?.36:.67),h=t*(l+.5)/(this.width<860?2:3);this.hazards.push({type:"jelly",x:h,y:c,base:c,anchor:h,id:this.nextId(),phase:1.9*l,open:!1,cool:0})}}desiredCount(){return Math.round(this.cfg.count*F(Math.sqrt(this.width*this.height/921600),.8,1.27))-Math.min(3,this.tier)+(this.endless?Math.min(3,this.wave-1):0)}spawn(t,e,i,s,r={}){let a=yd(this.nextId(),t,e,i,s,this.random(0,ie),this.random(.957,1.04));return a.speed*=this.random(.89,1.13)*(a.len>this.power?this.scale:1),a.baseSpeed=a.speed,a.vx=a.speed*s,Object.assign(a,r),this.fish.push(a),a}enter(t,e={},i=this.rng()>.5?1:-1,s){let r=this.player,a=this.width,o=Re[t].len;o>r.len&&(i===1&&r.x<230||i===-1&&r.x>a-230)&&(i*=-1);let l=s??this.random(this.top+30,this.bottom-30);for(let c=0;c<10&&!(!this.fish.some(h=>Math.abs(h.y-l)<(h.len+o)*.18+7&&(i===1?h.x<a*.17:h.x>a*.83))||s!==void 0);c++)l=this.random(this.top+30,this.bottom-30);return this.spawn(t,i===1?-o*.52:a+o*.52,l,i,e)}replenish(t){this.reinforce-=t,this.specialTimer-=t,this.shoal-=t,this.healTimer-=t;let e=this.level,i=this.player,s=this.fish.filter(o=>o.len>i.len).length,r=this.hard&&e===4&&!this.endless,a=this.trial?[1,2,2,1,2,0][e]:Math.min(6,2+Math.floor(e*.52)+(this.hard&&!r?1:0)+(this.endless?Math.min(3,this.wave):0));if(this.boss){this.reinforce<=0&&this.fish.length<8&&(this.enter(this.pick(["sprat","butterfly","tang"])),this.reinforce=.8);return}if(this.specialTimer<=0){if(e===0&&!this.fish.some(o=>o.key==="grouper")&&this.enter("grouper",{mark:!0}),e===1&&this.fish.filter(o=>o.gold).length<3){let o=this.current.dir;this.enter(this.rng()>.42?"butterfly":"clown",{gold:!0,speed:124},o,this.current.y+this.random(-42,42))}e===4&&this.fish.filter(o=>o.key==="marlin").length<(this.tier===3?2:1)&&this.enter("marlin",{mark:!0}),this.specialTimer=e===1?4.7:2.1}if(this.reinforce<=0){let o=this.fish.length-s,l=this.fish.length<this.desiredCount()||o<9,c=this.cfg.danger.filter(h=>Re[h].len>i.len&&(h!=="shark"||!this.fish.some(u=>u.key==="shark"))&&(h!=="grouper"||e!==0)&&(h!=="marlin"||e!==4||!this.fish.some(u=>u.key==="marlin")));if(s<a&&c.length&&(l||s===0||this.waveClock>6&&this.rng()<.075)&&(s===0||this.rng()<.4)){let h=this.pick(c);this.enter(h,{mark:e===4&&h==="marlin"}),this.reinforce=1.6}else if(l){let h=Cm(e,i.len);this.tier>=2&&h.push(...this.cfg.danger.filter(d=>Re[d].len<=i.len&&Re[d].len<180)),this.tier>=3&&e>=2&&h.push(e===3||e===4?"angler":"grouper"),r&&this.tier>=1&&h.push("mackerel","mahi","mahi"),this.endless&&this.wave>=3&&this.tier>=1&&h.push("mackerel","emperor","parrot","mahi");let u=this.pick(h);this.enter(u,{gold:this.rng()<.045}),this.reinforce=this.random(.43,.68)}else this.reinforce=.32}if(this.shoal<=0){let o=this.rng()<.5?-1:1,l=this.random(this.top+72,this.bottom-72),h=this.endless&&this.tier>=1&&(!this.hard&&!this.easy&&e===4||this.wave>=3)?this.pick(e===3?["mackerel","mackerel","emperor"]:["mackerel","mackerel","mahi"]):e===3?"lantern":this.pick(["anthias","sprat","sprat"]),u=Math.min(7,this.desiredCount()+6-this.fish.length);for(let d=0;d<u;d++){let f=this.enter(h,{school:this.spawnId-d,speed:132,sway:this.waveClock,gold:e===1&&d===3},o,l+this.random(-47,47));f.x-=o*d*39}this.shoal=this.random(14,21)}this.healTimer<=0&&(i.hp<this.maxHp&&!this.fish.some(o=>o.heal)&&this.enter("butterfly",{heal:!0}),this.healTimer=this.easy?10:this.hard?24:13)}makeCurrent(){let t=this.current;this.current={dir:t?-t.dir:1,y:this.height*(t?.dir===1?.67:.34),timer:10.5,force:140}}flow(t){if(!this.current)return 0;let e=this.current;return e.dir*e.force*F(1-(Math.abs(t-e.y)-30)/58)*F(Math.min(e.timer,10.5-e.timer))}holdChain(t){!this.combo||!this.chain||(this.chain=Math.max(this.chain,Math.min(this.chain+t,no(this.skin)+t*.65)),this.chainMax=Math.max(this.chainMax||no(this.skin),this.chain))}crossVent(t,e){let i=Yr(e),s=e.x-t.x;if(t.passage){let o=t.passage,l=s*o.dir,c=l>=o.radius;if(c&&t.t-o.time<=.31&&!t.rewarded&&(this.crossings++,this.score+=350,this.evo?.escape(this),this.trial?.ignite(this,o.dir),e.boost=Math.min(e.boost,.43),e.glow=Math.max(.22,e.glow),this.holdChain(1.1),this.emit("crossing",{x:e.x,y:e.y,pts:350,dir:o.dir}),t.rewarded=!0),c||t.t-o.time>.31||l<-o.radius-2)t.passage=null;else return}let r=E3(t,e);if(!r&&!(t.course&&t.erupt&&t.t<t.until-.22&&Math.abs(s)<i))return;let a=Math.sign(e.vx);if(e.dash>0&&Math.abs(e.vx)>408&&e.bx*a>.42&&(e.px-t.x)*a<=-i+1e-4){t.passage={time:t.t,dir:a,radius:i};return}r&&this.damage(t,"热泉喷发")}nextVent(){this.ventCount++;let t=Em(this.width,this.player,this.tier),e=this.easy?1.23:this.hard?1.61:1.38;for(let i of t)this.hazards.push({type:"vent",id:this.nextId(),x:i,y:this.bottom+20,t:0,warn:1.65,until:1.65+e+.22});this.ventTimer=this.random(7.6,9.18)/this.scale,this.emit("warn",{kind:"vent",x:t[0],y:this.bottom})}hazardsStep(t){this.current&&(this.current.timer-=t,this.current.timer<=0&&this.makeCurrent()),this.level===4&&!this.trial&&(this.ventTimer-=t,this.ventTimer<=0&&this.nextVent());let e=this.player;this.awakeAt===null&&qr(this)==="rare"&&Tm(this);for(let i of this.hazards){if(i.type==="vent"){i.t+=t,i.t>=i.warn&&!i.erupt&&(i.erupt=!0,this.emit("vent",{x:i.x,y:i.y}),this.evo?.seedSupply(this)),i.erupt&&this.crossVent(i,e),i.t>=i.until&&(i.gone=!0);continue}let s=i.type==="jelly";if(s&&this.trial){i.available&&Math.min($e(e,i),$e(e.mouth,i))<39+e.len*.08?this.trial.harvest(this,i):i.sting&&$e(e,i)<32+e.len*.08&&this.damage(i,"水母放电");continue}let r=this.waveClock+i.phase,a=qr(this),o=this.awakeAt!==null,l=o?this.waveClock-this.awakeAt:0;if(s)if(o){let v=F(l/1.2),g=v*v*(3-2*v),p=i.orbit+l*.278;i.x=pt(i.joinX,this.width*(.5+.32*Math.cos(p)+.024*Math.sin(r*.94)),g),i.y=pt(i.joinY,this.height*(.502+.246*Math.sin(p)+.025*Math.sin(r*1.32)),g)}else i.x=i.anchor+Math.cos(r*.69)*this.width*.067,i.y=i.base+Math.sin(r*.94)*this.height*.135;i.cool=Math.max(0,i.cool-t);let c=s?6.5:6.2,h=s?2.95:2.4,u=o?s?Math.max(0,l-.73)+h+.074:l+h-.83:r;i.tick=c-u%c,i.open=i.tick<c-h,i.sting=s&&!i.open&&i.tick<c-.46,i.pulse=s&&i.open&&i.tick<.76,!s&&(a==="wait"||o&&(!i.rare||i.spent))&&(i.open=!1);let d=a==="free"||a==="gather"||a==="rare"&&!!i.rare;if(i.available=!!(d&&i.open&&!i.cool&&!i.spent&&(!o||l>(s?1.16:.79))),this.trial){this.trial.cargo>=3&&(i.available=!1),i.available&&Math.min($e(e,i),$e(e.mouth,i))<34+e.len*.08&&this.trial.harvest(this,i);continue}let f=Math.min($e(i,e),$e(i,ue(e)));if(i.available&&f<(s?39:34)+e.len*.08){this.special++,i.available=!1,i.cool=i.tick+.04;let v=!!i.rare;v&&(i.spent=!0,this.holdChain(s?1.4:2.25));let g=v&&!s&&u<c;g&&(this.firstPearl=!0);let p=g?2500:0,m=p+(v?s?850:1250:450),x=this.endless?0:v?s?13:23:s?6:10;this.score+=m,e.boost=0,this.hunger=Math.min(100,this.hunger+9),this.emit("special",{x:i.x,y:i.y,key:i.type,n:this.special,score:m,rare:v,bonus:p,item:v?Sm[this.level]:null,gain:x}),x&&this.nourish(x)}else i.sting&&$e(i,e)<32+e.len*.08&&this.damage(i,"水母放电")}this.hazards=this.hazards.filter(i=>!i.gone)}hurtCheck(t){let e=this.player;if(e.immune>0||t.age<.53||t.bite>.23||t.mode==="windup"||t.bankDelay>0||t.turn>.18)return;let i=ue(t,.355),s=ue(e,.23),r=wd(e,t);($e(i,e)<r||$e(i,s)<r*.95)&&i.x>8&&i.x<this.width-8&&this.damage(i,t.boss?"白鲨之王":Re[t.key].name)&&(t.bite=.36,t.cool=4,t.boss||(t.mode="recover",t.wait=.64,t.vx*=.53,t.vy*=.42))}damage(t,e){let i=this.player;if(i.immune>0||this.done)return!1;if(i.dash>.058&&e!=="饥饿")return e!=="水母放电"&&e!=="热泉喷发"&&(this.evades++,this.score+=500,this.evo?.escape(this),i.immune=.78,i.glow=.18,i.boost=Math.min(i.boost,.31),this.holdChain(1.1),this.emit("evade",{x:i.x,y:i.y,pts:500})),!1;let s=i.shield>0;s?i.shield=0:(this.boss&&this.bossHits++,this.hits++,e==="热泉喷发"&&this.scalds++,e==="水母放电"&&this.shocks++,i.hp--,this.trial?.damage(this),this.combo=0,this.chain=0,this.rush=0),i.immune=s?1.3:2.38,i.knock=.13,this.lastCause=e;let r=Math.max(1,$e(i,t));return i.vx=(i.x-t.x)/r*440,i.vy=(i.y-t.y)/r*440,i.boost=0,this.emit("hit",{x:i.x,y:i.y,sx:t.x,sy:t.y,shield:s,cause:e,hp:i.hp}),i.hp===0?this.finish(!1):s||this.evo?.restore(this),!0}control(t,e){let i=this.player;i.px=i.x,i.py=i.y,i.beforeMouth=ue(i);for(let m of["dash","boost","immune","bite","knock","feed","glow"])i[m]=Math.max(0,i[m]-e);t.boost&&(this.dashBuffer=.15);let s=t.x||0,r=t.y||0,a=t.pointer,o=Math.min(1,Math.hypot(s,r));if(a){s=a.x-i.x,r=a.y-i.y;let m=Math.hypot(s,r);o=F((m-3.5)/(86/(t.sensitivity||1)))}let l=Math.hypot(s,r)||1;s/=l,r/=l,o>.04&&(i.dx=s,i.dy=r,this.navTime+=e,Math.abs(s)>.105&&(o>.16||!a)&&ir(i,xd(s,i.dir))),this.dashBuffer>0&&!i.boost&&!i.knock&&(this.dashes++,i.dash=.199,i.boost=_d(this.skin),this.evo?.dash(),this.dashBuffer=0,i.bx=i.dx,i.by=i.dy,this.emit("dash",{x:i.x,y:i.y,dx:i.dx,dy:i.dy})),this.dashBuffer=Math.max(0,this.dashBuffer-e);let c=(i.speed+this.tier*10)*(this.fever>0?1.106:1),h=o>.01?17.6:22,u=c*s*o,d=c*r*o;if(i.dash>0){let m=1-i.dash/.2,x=o*m*.53,_=(1230+this.tier*68)*(1-.48*m*m);i.vx=pt(i.bx,s,x)*_,i.vy=pt(i.by,r,x)*_}else{let m=i.knock>0?4:h;if(i.vx=Ue(i.vx,u,m,e),i.vy=Ue(i.vy,d,m,e),a&&o<.36&&!i.knock){let x=Math.max(0,l-2)*8.5,_=Math.hypot(i.vx,i.vy);_>x&&_>0&&(i.vx*=x/_,i.vy*=x/_)}}let f=this.flow(i.y)*(a?F(l/55):1),v=i.len*.37,g=i.len*.115;i.x=F(i.x+(i.vx+f)*e,v,this.width-v),i.y=F(i.y+i.vy*e,this.top-17+g,this.bottom+31-g);let p=Math.atan2(i.vy,Math.abs(i.vx)+107);i.pitch=Ue(i.pitch,F(p,-1.09,1.09),15,e),i.turn=Math.max(0,i.turn-e*vd(i)),i.visLen=Ue(i.visLen,i.len,6,e),i.phase+=e*(3.1+Math.min(18,Math.hypot(i.vx,i.vy)*.024)),i.mouth=ue(i)}fishStep(t,e){let i=this.player,s=this.width,r=A3(i,t),a=t.threat;t.threat=r,a&&!r&&(t.mode="patrol",t.cool=0,t.bite=0,t.wait=0),t.age+=e,t.cool-=e,t.wait-=e,t.bite=Math.max(0,t.bite-e),t.turn=Math.max(0,t.turn-vd(t)*e),t.bankDelay>0&&(t.bankDelay=Math.max(0,t.bankDelay-e)),t.edgeIn=0,t.px=t.x,t.py=t.y;let o=i.x-t.x,l=i.y-t.y,c=Math.max(1,Math.hypot(o,l)),h=r?t.speed*this.heat:t.speed,u=t.school!==void 0,d=t.dir*h,f=Math.sin(t.phase*.134+t.age*.79)*h*.37,v=3.1;if(r){let p=Sd(t.key),m=this.level===4&&this.hazards.some(x=>x.type==="vent"&&x.t-x.warn>-(p?1.04:.89)&&x.t-x.warn<(x.course?1.47:s<900?.91:.44));if(t.mode==="patrol"&&t.cool<=0&&t.age>1.1&&this.attackTimer<=0&&!m&&c>t.len*.47+85&&c<Math.min(625,s*.6)&&t.x>t.len*.31&&t.x<s-t.len*.31&&i.immune<.28&&Math.abs(l)<c*.78&&(t.mode="windup",t.warningTime=t.wait=(p?.9:.77)/this.scale,t.aimX=o/c,t.aimY=l/c,ir(t,xd(o,t.dir)),this.attackTimer=(this.level===0?7.25:this.random(3.3,4.6))/(this.scale*this.heat),this.emit("warn",{kind:"fish",x:t.x,y:t.y})),t.mode==="windup")v=10,d=-t.aimX*38,f=-t.aimY*38,t.wait<=0&&(t.mode="charge",t.wait=ao(t),this.emit("lunge",{x:t.x,y:t.y}));else if(t.mode==="charge"){v=22;let x=ro(t,this);d=t.aimX*x,f=t.aimY*x,t.wait<=0&&(t.mode="recover",t.wait=.82,t.cool=4.1)}else t.mode==="recover"?(d*=.31,f*=.25,v=7,t.wait<0&&(t.mode="patrol")):t.dir*o>t.len*.44&&c<390&&this.waveClock>2.8&&(f+=F(l*.47,-.64*h,.64*h))}else{let p=Math.max(0,1-(c-i.len*.28)/(t.gold?184:128)),m=t.learner&&this.waveClock<4;if(t.key==="hatchet"&&(f+=Math.sin(t.age*2.7+t.id)*63),t.key==="mackerel"&&(f+=Math.cos(t.age*2.34+t.id)*26),p>0&&!m&&(t.cool<0&&t.dir*o>18&&p>.28&&(ir(t,xd(-o)),t.cool=1.1),d=t.dir*h*(1+p*(t.gold?1.32:1.05)),f-=l/c*h*p*.93,v=6),u){let _=t.id-t.school-1,y=this.waveClock-t.sway-_*.129;f+=Math.cos(y*1.14)*29+7.11*Math.sin(2.24*y+_),d*=1+.109*Math.sin(y*1.66)}m&&(d*=.52,f*=.21);let x=this.fever>0?1:i.dash>0?.54:0;if(x>0){let _=$e(i.mouth,t),y=(i.len*.235+93*x)*(i.dash>0&&this.evo?.jet?1.4:1),w=F(1-_/y);w>0&&(d+=(i.mouth.x-t.x)*w*13,f+=(i.mouth.y-t.y)*w*13,v=17)}}if(t.mode==="patrol"){let p=bm(this,t,d,f,v);if(!r&&this.level===4&&this.hazards.length&&(p=_m(this,t,p.vx,p.vy,p.rate)),r&&this.trial&&this.level===4&&(p=Mm(this,t,p)),d=p.vx,f=p.vy,v=p.rate,t.mark&&t.age>.87){let m=(t.dir<0?t.x:s-t.x)-t.len*.37;m<h*.56&&(t.edgeIn=F(1-m/(h*.56)),d*=1-.44*t.edgeIn*t.edgeIn)}}t.vx=Ue(t.vx,d,v,e),t.vy=Ue(t.vy,f,v,e),t.x+=(t.vx+this.flow(t.y)*.47)*e,t.y=F(t.y+t.vy*e,this.top+2,this.bottom-5);let g=t.mode==="windup"?Math.asin(t.aimY):Math.atan2(t.vy,Math.abs(t.vx)+34);if(t.pitch=Ue(t.pitch,F(g,-.98,.98),8,e),t.phase+=e*(3.2+Math.min(15,Math.hypot(t.vx,t.vy)*3.2/t.len))*(1+.092*Math.sin(t.id*71.4)),t.x>-t.len*.3&&t.x<s+t.len*.3&&this.seen.add(t.key),t.mark&&t.mode==="patrol"&&t.age>1.3&&(t.x<t.len*.37&&t.dir<0||t.x>s-t.len*.37&&t.dir>0)&&ym(t),t.age>1&&(t.dir===-1&&t.x<-t.len*.6||t.dir===1&&t.x>s+t.len*.6)&&(t.gone=!0),r)this.hurtCheck(t);else{let p=i.mouth,m=i.beforeMouth,x=i.len*.136+t.len*.225+(i.dash>0?10:4),_=$e(t,i)<i.len*.133+t.len*.127;t.x>-5&&t.x<s+5&&(_||C3(m.x-t.px,m.y-t.py,p.x-t.x,p.y-t.y,x))?this.eat(t):$e(t,p)<x+33&&(i.bite=Math.max(i.bite,.085))}}eat(t){if(this.done||this.evo?.pending||t.gone)return;t.gone=!0;let e=this.player,i=Re[t.key].xp+(t.gold?4:0);e.bite=.235,e.feed=.24,this.caught[t.key]=(this.caught[t.key]||0)+1,this.seen.add(t.key),this.meals++,this.combo++,this.bestCombo=Math.max(this.bestCombo,this.combo),this.chain=this.chainMax=Math.max(this.chain,no(this.skin));let s=Math.min(this.combo-1,9)*.22*(this.skin===3?1.25:1),r=Math.round((i*22+12)*(1+s)*(e.dash>0?this.skin===2?2:1.5:1)*(this.fever>0?2:1)*(t.gold?1.55:1)/5)*5;this.score+=r,this.hunger=Math.min(100,this.hunger+3.9+i*.4);let a=this.level===0&&t.key==="grouper"||this.level===1&&t.gold||this.level===4&&t.key==="marlin";a&&this.special++,t.heal&&(e.hp=Math.min(this.maxHp,e.hp+1)),t.gold&&(e.boost=0),this.emit("eat",{x:t.x,y:t.y,dir:t.dir,pitch:t.pitch,len:t.len,phase:t.phase,key:t.key,pts:r,gold:t.gold,heal:t.heal,special:a,combo:this.combo,dash:e.dash>0,big:t.len>=112}),this.evo?.eat(this,t),this.trial&&this.level===0&&this.trial.relay(this,t),this.fever===0&&(this.rush+=1+(t.gold?2:0)+(e.dash>0?.35:0),this.rush>=10&&(this.rush=0,this.fever=this.skin===0?5.5:3.5,this.evo?.frenzy(this),this.emit("fever",{x:e.x,y:e.y}))),this.trial||this.nourish(i)}nourish(t){let e=this.player;this.xp+=t,this.tier<3&&this.xp>=this.cfg.goals[this.tier]&&(this.tier++,this.growTime=1.6,e.len=Oi[this.tier],e.glow=.62,e.immune=Math.max(e.immune,1.16),this.skin===1&&(e.shield=1),!this.hard&&this.tier===2&&e.hp<this.maxHp&&(e.hp++,this.emit("heal",{x:e.x,y:e.y})),e.boost=0,this.emit("grow",{x:e.x,y:e.y,tier:this.tier,len:e.len}),this.tier===3&&(this.evo&&(this.evo.peak=this.waveClock),(this.level===0||this.level===4)&&(this.specialTimer=0),!this.endless&&this.level===5&&this.startBoss()))}startBoss(){this.fish=this.fish.filter(i=>!i.gone&&i.len<140).slice(0,8);let t=yd(this.nextId(),"shark",-330,this.height*.5,1,0);Object.assign(t,{mode:"approach",hp:3,wait:2.15,boss:!0,len:this.bossLength(),age:5,repeat:!1,entryDir:this.player.x>this.width*.5?1:-1}),this.boss=t;let e=this.player;!this.hard&&e.hp===1&&(e.hp++,this.emit("heal",{x:e.x,y:e.y})),e.immune=2.1,this.seen.add("shark"),this.emit("boss",{x:t.x,y:t.y})}bossLength(){return F(this.width*.52,325,468)}telegraph(t,e){let i=this.player,s=this.width;t.dir=e||t.entryDir||(t.repeat?-t.dir:i.x>s*.5?1:-1),t.entryDir=0,t.len=this.bossLength(),t.x=t.dir===1?-t.len*.37:s+t.len*.37,t.stop=t.dir===1?s-t.len*.46:t.len*.46;let r=this.top+47,a=this.bottom-42,o=F(this.trial?i.y:i.y+i.vy*.16,r,a),l=Math.max(Math.abs(t.stop-t.x),80),c=F(Math.abs(i.x-t.x),170,l),h=t.hp===2||t.repeat?o>this.height*.5?1:-1:0;t.y=F(o-h*c*.335,r,a);let u=F((o-t.y)/c,(r-t.y)/l,(a-t.y)/l);t.pitch=Math.atan(u),t.aimX=t.dir*Math.cos(t.pitch),t.aimY=Math.sin(t.pitch),t.mode="windup",t.warningTime=t.wait=(t.repeat?1.08:1.46-(3-t.hp)*.117)/this.scale,this.emit("warn",{x:t.x,y:t.y,kind:"boss",twice:t.hp===1&&!t.repeat,repeat:t.repeat})}bossStep(t){let e=this.boss,i=this.player,s=this.width;if(e.wait-=t,e.age+=t,e.phase+=t*(e.mode==="charge"?9:3.5),e.bite=Math.max(0,e.bite-t),e.mode==="approach")e.wait<=0&&this.telegraph(e);else if(e.mode==="windup")e.x+=e.aimX*t*36,e.y+=e.aimY*t*36,e.wait<=0&&(e.mode="charge",this.trial&&(e.passSpeed=Math.abs(e.stop-e.x)/(Math.abs(e.aimX)*1.42)),this.emit("lunge",{x:e.x,y:e.y,boss:!0}));else if(e.mode==="charge"){let r=t*(this.trial?e.passSpeed:(790+81*(3-e.hp))*this.scale);if(e.x+=e.aimX*r,e.y+=e.aimY*r,this.trial?.collideShark(this,e,ue(e,.365)),this.hurtCheck(e),this.done)return;e.dir*(e.stop-e.x)<=0&&(e.hp===1&&!e.repeat?(e.mode="exit",e.repeat=!0,this.emit("returning",{x:e.x,y:e.y})):(e.x=e.stop,e.mode="weak",e.weakPeriod=e.wait=this.trial?2.48:(3.25-(3-e.hp)*.33)/this.scale,e.repeat=!1,this.emit("weak",ue(e,-.315))))}else if(e.mode==="weak"){e.y+=Math.sin(e.phase)*t*11,e.pitch=Ue(e.pitch,0,3,t);let r=ue(e,-.315);if(($e(i.mouth,r)<66||$e(i,r)<53)&&(!this.trial||this.navTime>this.trial.roundNav)){if(this.trial?this.trial.counter(this,r):e.hp--,i.bite=.25,this.special++,i.glow=.32,this.score+=1500,this.player.immune=1.35,this.player.boost=0,this.emit("counter",{x:r.x,y:r.y,hp:e.hp,score:1500}),e.hp===0){i.len=e.len+32,this.caught.shark=1,this.meals++,this.emit("eat",{...e,pts:3e3,combo:++this.combo,big:!0,special:!0}),this.bestCombo=Math.max(this.bestCombo,this.combo),this.score+=3e3,this.boss=null;return}e.mode="exit"}else e.wait<=0&&(e.mode="exit")}else e.mode==="exit"&&(e.x+=e.dir*t*(this.trial?e.len/.588:e.repeat?940:472),(e.x<-e.len*.54||e.x>s+e.len*.54)&&(e.mode="approach",e.wait=e.repeat?.28:1.06,this.trial?.returnShark(this,e)))}finish(t){if(this.done)return;if(this.trial){let{rank:i,points:s}=this.trial;this.done={won:i>0,trial:!0,points:s,rank:i,score:s,clock:this.clock,medals:[!1,!1,!1]},this.emit("end",this.done);return}let e=t?[!0,this.clock<=this.limit+1e-7,this.cfg.test(this)]:[!1,!1,!1];t&&(this.score+=bd(this)),this.done={won:t,medals:e,score:this.score,clock:this.clock},this.emit("end",this.done)}step(t,e={}){if(this.done||this.evo?.pending||(this.clock+=t,this.waveClock+=t,this.attackTimer-=t,this.trial?.tick(this),this.growTime=Math.max(0,this.growTime-t),this.fever=Math.max(0,this.fever-t),this.chain>0&&(this.chain=Math.max(0,this.chain-t),this.chain||(this.combo=0,this.rush=0)),this.control(e,t),this.hazardsStep(t),this.done))return;if(this.boss){if(this.bossStep(t),this.done)return;if(!this.boss&&this.special>=fn[this.level]){this.finish(!0);return}}let i=this.fish;for(let s of i){if(this.fishStep(s,t),this.done)return;if(this.fish!==i)break}if(this.fish=this.fish.filter(s=>!s.gone),this.replenish(t),this.trial)this.trial.update(this);else if(this.endless){if(this.hunger=Math.max(0,this.hunger-t*(5.5+Math.min(5.4,this.wave*.6))*this.scale*(1-.13*F((this.height-820)/640))),!this.hunger&&this.damage({x:this.player.x,y:this.player.y+10},"饥饿")&&(this.hunger=25),this.done)return;if(this.tier===3&&zc(this)>=1){let s=this.player.hp<this.maxHp;this.wave++,this.level=(this.level+1)%Qt.length,this.player.immune=3,this.player.hp=Math.min(this.player.hp+1,this.maxHp),this.score+=2200,this.hunger=100,this.initArea(),this.emit("wave",{level:this.level,wave:this.wave,restored:s}),(this.wave===2||this.wave%2===1)&&this.evo.draw(this,"migration")}else this.evo.update(this,t)}else this.tier===3&&this.special>=fn[this.level]&&this.finish(!0)}};var Zr=n=>n*n*(3-2*n);function nr(n,t){let e=n*n*n,i=new Float32Array(e);for(let s=0;s<e;s++)i[s]=t();return function(r,a,o){r*=n,a*=n,o*=n;let l=Math.floor(r),c=Math.floor(a),h=Math.floor(o),u=Zr(r-l),d=Zr(a-c),f=Zr(o-h),v=(l%n+n)%n,g=(v+1)%n,p=(c%n+n)%n*n,m=(p+n)%(n*n),x=(h%n+n)%n*n*n,_=(x+n*n)%e,y=pt(i[v+p+x],i[g+p+x],u),w=pt(i[v+m+x],i[g+m+x],u),T=pt(i[v+p+_],i[g+p+_],u),A=pt(i[v+m+_],i[g+m+_],u);return pt(pt(y,w,d),pt(T,A,d),f)}}var Td;function Rm(){if(Td)return Td;let n=ri(571420),t=48,e=new Uint8Array(t*t*t*4),i=nr(5,n),s=nr(11,n),r=nr(23,n),a=nr(6,n),o=nr(7,n),l=0,c=u=>Math.round(F(u)*255);for(let u=0;u<t;u++)for(let d=0;d<t;d++)for(let f=0;f<t;f++){let v=f/t,g=d/t,p=u/t,m=s(v,g,p),x=r(v,g,p);e[l++]=c(.59*i(v,g,p)+.267*m+.143*x),e[l++]=c(.774*a(v,g,p)+.226*m),e[l++]=c(.81*o(v,g,p)+.19*x),e[l++]=c(x)}let h=new Rr(e,t,t,t);return h.name="Mineral suspension",h.format=Ti,h.wrapS=h.wrapT=h.wrapR=Xn,h.minFilter=h.magFilter=Be,h.generateMipmaps=!1,h.unpackAlignment=1,h.needsUpdate=!0,Td=h,h}var Gc=[1,.271,.092],km=[1,.822,.601],Ad=n=>Zr(F(n)),jr=ri(69352),R3=Array.from({length:119},(n,t)=>({lead:jr(),x:jr()*2-1,speed:338+579*jr(),spin:jr()*ie,size:.8+1.58*jr(),air:jr()<.219}));function k3(n){let t=n.t-n.warn,e=Ad(n.t/.418),i=Ad((n.until-n.t)/.427),s=F(n.t/n.warn),r=.42*s+.29*s*s+.37*Ad(t/.085),a=F(r)*i,o=F(Md(n),0,n.y+196);return{age:t,tip:o,heat:a,warning:s,rising:e,release:i,opacity:e*i}}function I3(n){let t=ri(n),e=nr(21,t),i=[],s=[],r=[];function a(l,c,h,u,d,f){let v=i.length/3,g=f?61:25,p=f?28:14,m=t()*7.8,x=t()*5.51;for(let _=0;_<p+6;_++){let y=F(_/p),w=Math.max(0,_-p),T=Zr(y),A=w<3?0:w===3?.27:w===4?.78:1;for(let C=0;C<g;C++){let M=ie*C/g,b=Math.cos(M),E=Math.sin(M),L=y*h,I=e(.87+b*u*.004+x,L*.0034,E*u*.005),D=e(2.5+b*u*.009,L*.008,E*u*.013),U=.613*I+.387*D,B=1+.1*Math.cos(4*M+m)+.11*Math.sin(2*M+L*.051+m),G=.815+.362*Math.cos(2*y+m)+.21*y+1.57*(1-y)**2;f&&(G=.952+.247*(1-y)+1.06*(1-y)**2);let X=[1,.95,.847,.635,.519,.048][w];G*=u*B*(.755+.59*U)*X;let at=L-109+(I-.51)*(13-4*y)+(D-.43)*3,et=l+G*b+d*T,j=c+E*G+Math.sin(1.77*y+m)*5;if(at+=[0,2.08,2.71,1.49,-4.7,-13][w]*(f?1:.582),at-=.234*j,i.push(et,at,j),s.push(A,U,f?1:0,y),_>0){let Lt=v+(_-1)*g+C,mt=v+(_-1)*g+(C+1)%g,kt=Lt+g,Yt=mt+g;r.push(Lt,kt,mt,mt,kt,Yt)}}}}for(let l=0;l<19;l++){let c=l%2?1:-1,h=6+t()*13,u=(24+t()*53)*c;a(u,t()*55-24,t()*26+84-Math.abs(u)*.67,h,t()*19-8,!1)}a(-29,19,89,13,-2,!1),a(24,17,83,12,7,!1),a(0,0,109,24,0,!0);let o=new ge;return o.setAttribute("position",new Xt(i,3)),o.setAttribute("volcanic",new Xt(s,4)),o.setIndex(r),o.computeVertexNormals(),o}var P3=`
  attribute vec4 volcanic;
  varying vec3 N;
  varying vec3 local;
  varying vec4 state;
  void main(){
    N=normal;
    state=volcanic;
    local=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,L3=`
  uniform highp sampler3D field;
  uniform float t,heat,jetOn,opacity;
  varying vec3 N;
  varying vec3 local;
  varying vec4 state;
  void main(){
    vec3 n=normalize(N);
    vec4 mineral=texture(field,local*.021);
    vec4 rock=texture(field,local*.0431);
    float rough=.597*mineral.r+.271*rock.a+.13*state.y;
    float height=smoothstep(-85.,-8.,local.y);
    float cavity=state.x;
    float flue=state.z;
    float soot=1.-smoothstep(.52,.691,rough);
    float lighting=dot(n,normalize(vec3(-.42,.88,.39)));
    float top=max(.02,lighting)*(.63+.49*rock.g);
    float fleck=smoothstep(.67,.83,rock.a);
    vec3 c=mix(vec3(.112,.158,.202),vec3(.427,.339,.242),smoothstep(.35,.68,rough));
    c*=.218+.823*top;
    c+=vec3(.18,.21,.23)*fleck*(.34+top*.66);
    c*=.53+.47*height;
    float front=max(.0,dot(n,normalize(vec3(-local.x,29.-local.y,15.-local.z))));
    float inner=1.-smoothstep(16.,63.,length(local.xz)+.34*abs(local.y));
    float crack=1.-smoothstep(.009,.047,abs(rough-.632));
    float veins=1.-smoothstep(.009,.044,abs(.71*mineral.b+.29*rock.g-.483));
    float ember=(.37*crack+.73*veins)*smoothstep(.341,.691,rough)*(.23+.63*height);
    ember*=.72+.31*sin(t*7.14+mineral.r*3.56);
    ember+=.37*front*inner;
    ember+=pow(height,6.)*inner*mineral.g;
    ember+=cavity*(.37+flue*1.1)+.38*max(0.,n.y)*flue*height;
    c*=1.-cavity*.74;
    c+=vec3(1.23,.184,.034)*heat*ember;
    c+=vec3(1.,.614,.159)*pow(heat,2.7)*smoothstep(.48,1.41,ember);
    gl_FragColor=vec4(c,opacity);
  }
`,D3=`
  uniform float tile,extent,tip;
  varying vec2 local;
  void main(){
    local=vec2((uv.x-.5)*278.,mix(-13.,tip+93.,uv.y));
    gl_Position=vec4(tile+uv.x-1.,(local.y+13.)/extent*2.-1.,.0,1.);
  }
`,F3=`
  uniform vec2 view,origin;
  uniform float tile,extent,tip;
  varying vec2 lookup;
  void main(){
    vec2 local=vec2((uv.x-.5)*278.,mix(-13.,tip+93.,uv.y));
    vec2 p=origin+local*vec2(1.,-1.);
    lookup=vec2((tile+uv.x)*.5,(local.y+13.)/extent);
    gl_Position=vec4(p/view*vec2(2.,-2.)+vec2(-1.,1.),.73,1.);
  }
`,N3=`
  uniform sampler2D ash;
  varying vec2 lookup;
  void main(){
    gl_FragColor=texture2D(ash,lookup);
  }
`,U3=`
  uniform highp sampler3D field;
  uniform float t,heat,jetOn,opacity,age,tip,samples,wobble;
  varying vec2 local;
  float hash(vec2 p){
    vec3 p3=fract(p.xyx*vec3(.1021,.1537,.0781));
    p3+=dot(p3,p3.zxy+33.1);
    return fract((p3.y+p3.x)*p3.z);
  }
  void main(){
    float y=local.y;
    if(y>tip+57.)discard;
    float advect=t-.00227*y;
    float zt=t*.431+wobble;
    float fall=smoothstep(-12.,3.,y)*(1.-smoothstep(tip-29.,tip+42.,y));
    float plume=smoothstep(-13.,144.,y);
    float atrium=smoothstep(.0,267.,y);
    float med=1.-smoothstep(39.,404.,y);
    vec3 coord=vec3(local.x*.0053+wobble,y*.00416-t*1.462,zt);
    vec3 flow=texture(field,coord).rgb-.5;
    float lift=4.37*sin(advect*4.87+wobble)+6.49*sin(advect*3.12);
    float x=local.x-lift*plume;
    x-=flow.g*(11.+14.*atrium);
    float expansion=.75+.25*smoothstep(-11.,46.,y);
    float radius=(29.+11.*plume+4.*flow.x)*expansion;
    float width=1.-exp(-max(0.,y)*.004);
    float billow=17.+7.4*sin(.055*y-t*8.72+wobble)+3.6*cos(.037*y-t*5.91);
    float spread=radius+(billow+8.)*width;
    float ox=abs(x);
    if(ox>spread+52.)discard;
    float jitter=hash(floor(gl_FragCoord.xy))-.5;
    vec3 optical=vec3(0.);
    float opacitySum=0.;
    float ratio=14./samples;
    float fade=opacity*fall*mix(.54,1.,jetOn);
    float jetHeat=heat*(.51+.49*med);
    float cap=smoothstep(-4.,24.,y);
    for(int k=0;k<19;k++){
      if(float(k)>=samples||opacitySum>.99)break;
      float z=(.5-(float(k)+.5+.75*jitter)/samples)*159.;
      vec3 pos=vec3(x,y,z);
      vec3 axis=vec3(x,y-213.*t,z);
      vec3 offset=vec3(wobble,.0,.19*t);
      vec3 uvw=axis*vec3(.008,.005,.009)+offset;
      vec3 wave=texture(field,uvw*.63+flow*.163).rgb-.5;
      vec4 pulse=texture(field,uvw+wave*.43+flow*.051);
      vec4 fine=texture(field,uvw*2.22+vec3(.142*t,.82*t,wobble)+.24*pulse.rgb);
      float coreDistance=length(pos.xz);
      vec2 roll=(pulse.gb-.5)*37.+wave.yz*27.;
      float a=length(pos.xz+roll*width);
      float turb=(pulse.r-.5)*2.37+(fine.r-.5)*1.23+(fine.a-.5)*.423;
      float core=1.-smoothstep(14.,35.,coreDistance);
      float radial=(spread-a)*.017;
      float ash=smoothstep(.073,.481,turb+radial);
      float outer=1.-smoothstep(-3.,42.,a-spread);
      float veil=clamp(.11+.347*turb+radial,0.,1.);
      float raw=clamp(ash*.79+veil*.56,0.,1.)*outer;
      float trial=texture(field,uvw+wave*.43+flow*.051+vec3(-.056,.064,.037)).r;
      float grad=clamp((pulse.r-trial)*3.76,0.,1.);
      float foam=clamp(.74+1.57*(fine.g-.546),.0,1.);
      float lit=clamp((.79*grad+.398*foam)*(.45+smoothstep(-.56,.25,turb)),.0,1.);
      float opacityHere=fade*(1.-exp(-(raw+.832*core)*ratio*.427));
      vec3 soot=vec3(.023,.031,.045);
      vec3 mineral=vec3(.273,.374,.421);
      vec3 silt=mix(soot,mineral,lit*(1.-.65*core)*(.37+.63*width));
      float lantern=1.-smoothstep(6.,34.+med*7.,coreDistance);
      float ember=smoothstep(.29,.762,pulse.g+.416*(fine.g-.5));
      float rawLight=.843*lantern+ember*.089;
      rawLight*=jetHeat*(1.-.34*ash);
      float near=1.-smoothstep(.0,128.,y);
      vec3 radiant=vec3(1.323,.218,.06)*rawLight*(.57+.97*near);
      radiant+=vec3(.93,.428,.069)*pow(rawLight,2.6)*near;
      radiant+=vec3(.84,.163,.021)*ash*near*heat*.419;
      vec3 layer=silt*(1.-.52*rawLight)+radiant;
      float g=(1.-opacitySum)*opacityHere;
      optical+=layer*g;
      opacitySum+=g;
    }
    vec3 color=optical/max(.002,opacitySum);
    float eddy=texture(field,coord*1.481+flow*.117).r;
    float coreX=abs(local.x+4.*flow.g);
    float filament=1.-smoothstep(.74,8.7,abs(coreX-33.-4.*flow.r));
    float col=filament*smoothstep(.316,.732,eddy);
    float amber=1.-smoothstep(24.,41.,coreX);
    color+=vec3(.681,.139,.032)*col*jetOn*(.67+.27*med);
    color+=vec3(.367,.063,.012)*jetHeat*amber*(.38+.42*eddy);
    color+=vec3(.916,.18,.013)*jetHeat*(1.-cap)*exp(-x*x*.0014);
    gl_FragColor=vec4(color,opacitySum);
  }
`,Hc=class{constructor(t,e){this.scene=t,this.pool=[],this.atlas=new cn,this.camera=new Gs,this.color=new fe,this.target=new qe(2,2,{depthBuffer:!1,stencilBuffer:!1}),this.warp=[e.boil0.value,e.boil1.value]}create(t){let e={tile:{value:t},extent:{value:0},ash:{value:this.target.texture},t:{value:0},field:{value:Rm()},age:{value:0},heat:{value:0},jetOn:{value:0},opacity:{value:1},tip:{value:0},samples:{value:14},wobble:{value:0},view:{value:new tt},origin:{value:new tt}},i=new We(1,1),s=new Kt(i,new Jt({uniforms:e,vertexShader:F3,fragmentShader:N3,depthWrite:!1,depthTest:!1,transparent:!0})),r=new Kt(i,new Jt({uniforms:e,vertexShader:D3,fragmentShader:U3,depthWrite:!1,depthTest:!1,blending:Yi}));r.frustumCulled=!1,r.visible=!1,this.atlas.add(r);let a=new Kt(I3(15837+t*253),new Jt({uniforms:e,vertexShader:P3,fragmentShader:L3,depthWrite:!0,depthTest:!0,transparent:!0,side:Me}));return a.material.forceSinglePass=!0,a.renderOrder=-17,s.frustumCulled=!1,s.renderOrder=-16,s.visible=a.visible=!1,this.scene.add(s,a),{u:e,plume:s,basalt:a,volume:r}}prepare(){var t;for(let e=0;e<2;e++)(t=this.pool)[e]??(t[e]=this.create(e))}project(t,e,i,s){if(!this.used)return;let r=Math.min(i*(s===2?.854:.768),s===2?1.295:s===1?.895:.69),a=32*Math.ceil(278*r/16),o=16*Math.ceil((e+267)*r/16);this.target.setSize(a,o);let l=t.getRenderTarget(),c=t.getClearAlpha();t.getClearColor(this.color),t.setRenderTarget(this.target),t.setClearColor(0,0),t.render(this.atlas,this.camera),t.setRenderTarget(l),t.setClearColor(this.color,c)}begin(){this.used=0;for(let t of this.warp)t.set(0,0,0,0)}show(t,e,i,s,r,a,o,l){var L;let c=this.used++,h=(L=this.pool)[c]??(L[c]=this.create(c)),{u,basalt:d,plume:f}=h,{age:v,tip:g,heat:p,warning:m,rising:x,release:_,opacity:y}=k3(t),w=e.width,T=e.height,A=-147,C=1-A/r,M=(1-x)*74+(1-_)*27;d.position.set((t.x-w*.5)*C,(T*.5-t.y-M)*C,A),d.scale.setScalar(C),d.visible=y>.001,h.volume.visible=f.visible=y>.001,u.extent.value=T+267,u.t.value=i,u.view.value.set(w,T),u.origin.value.set(t.x,t.y+M),u.tip.value=t.erupt?g:12+m*61,u.heat.value=p,u.age.value=v,u.wobble.value=t.id*.89,u.samples.value=l===2?18:l===1?13:8,u.jetOn.value=t.erupt?1:0,u.opacity.value=y,this.warp[c]&&this.warp[c].set(t.x,t.y,u.tip.value,p);let b=.244+.15*Math.sin((t.t+m*m)*14),E=y*(.14+.57*p+b*(t.erupt?.37:1));if(o.draw(t.x,t.y,118+p*43,52+p*61,Gc,E*.887,0),o.draw(t.x,t.y-4,60,31,[1,.31,.059],E,0),t.erupt){for(let I of R3){let D=((i+t.id*1.173)*I.speed+I.lead*(t.y+98))%(t.y+98);if(D>g)continue;let U=Math.sin(D*.017+1.5*i+I.spin+t.id*2.15),B=t.x+I.x*(I.air?44:32)+(I.air?11:5.6)*U,G=t.y-D,X=1-F(D/T)*.41,at=I.size*(I.air?1.39:1);o.draw(B,G,at,at*(I.air?1:1.51+I.size*.657),I.air?km:Gc,y*(.34+.47*X),I.air?1:4,U*.195)}if(s>0)for(let I=0;I<Math.round(75*s);I++)a.add(t.x+(Math.random()-.5)*59,t.y,Math.random()*166-83,-415-Math.random()*1703,2.1+Math.random()*4,.59,Gc,1)}else{let I=Math.pow(m,1.53);for(let D=0;D<24;D++){let U=(D*.147+2+(i+t.id*1.189)*(.37+D%7*.028))%1,B=t.x+Math.cos(12.73*D+U*.66)*(21+24*U),G=t.y+M-U*(107+83*I);o.draw(B,G,1.46+D%4,2.1+D%4,D%3?km:Gc,(1-U)*(.35+.34*I)*y,1)}}}end(){for(let t=this.used;t<this.pool.length;t++)this.pool[t].plume.visible=!1,this.pool[t].volume.visible=!1,this.pool[t].basalt.visible=!1}};var oo=n=>{let t=F(n);return t*t*(3-2*t)},Ed=[1,.695,.251],z3=[1,.966,.79],O3=[.52,.89,1];function B3(n,t,e){let i=F(1-n.wait/2.15),s=-n.entryDir,r=Math.sin(i*Math.PI),a=Math.min(t*.829,e*1.63),o=a*(.45+.83*oo(i*1.47)),l=t*.5+s*((i-.416)*t*.948+a*(i-.39)*.91),c=e*(.409-.044*r+.069*Math.cos(i*6.18-.7)),h=oo(i/.274)*oo((1-i)/.275),u=-.124*Math.cos(i*6.34)+.041;return{phase:i,dir:s,length:o,x:l,y:c,theta:u,high:r,power:h}}function V3(n,t,e,i){let{w:s,h:r,bg:a}=n,o=B3(t,s,r),{x:l,y:c,dir:h,length:u,theta:d,phase:f,high:v,power:g}=o,p={...t,x:l,y:c,dir:h,phase:2+f*9.3,pitch:d},m=-804+v*383,x=oo((f-.02)/.25)*oo((1-f)/.214),_=.368*Math.cos(f*5.13)+.094;n.drawFish(p,u,{z:m,haze:.25,detail:!0,order:-56,alpha:x*(i?.78:.543),yaw:_,shadow:Math.max(.091,Math.sqrt(g)*.96),motion:.72,roll:.114*Math.sin(e*1.53),bite:.027}),a.umbra.value.set(l/s,1-c/r,g*.92,u/s),n.flakes.uniforms.pursuit.value.set(l,r-c,u*.29,i?.277:.11)}function Im(n,t,e,i,s){if(t.mode==="approach"){t.entryDir&&V3(n,t,e,s);return}let{w:r,h:a,bg:o,wakes:l,auras:c,bits:h}=n,u=t.mode==="charge",d=t.mode==="windup",f=t.mode==="weak",v=d?F(1-t.wait/t.warningTime):0,g=f?.91+.086*Math.sin(e*10.42):0,p=u?1:d?.47+v*.51:0,m=f?Math.sin(3.1*e)*.091:0;if(n.drawFish(t,t.len,{detail:!0,z:-16,bite:u?1:d?.31+.47*v:f?-.13:.04,haze:.03,order:4,weak:g,hunt:p,roll:m,flare:t.mode==="exit"?.045:0,motion:u?1.6:d?.72+v*.53:f?.78:.95}),f&&!n.negative){let x=ue(t,-.315),_=t.wait/t.weakPeriod,y=.5+.5*Math.cos((_*2.3-1.9*Math.log(1.3-_))*4.67);c.draw(x.x,x.y,136,93,Ed,.414+.13*y),h.draw(x.x,x.y,45,43,Ed,.24);for(let w=0;w<4;w++){let T=(e*.466+w*.255)%1,A=w*8.13+T*2.74,C=pt(54,8,T),M=5+Math.sin(T*3.14)*3.47;h.draw(x.x+Math.cos(A)*C,x.y+Math.sin(A)*C,M,M*1.46,z3,.719*Math.sin(T*3.14),3,-A)}if(i>0&&Math.random()<i*19){let w=ue(t,-.377+Math.random()*.1);l.add(w.x,w.y+Math.random()*12,Math.random()*50-25,-111-Math.random()*71,3+Math.random()*4,.614,Ed,3,{angle:e,gain:.66})}}if(u||d){let x=ue(t,.379);if(o.umbra.value.set(t.x/r,1-t.y/a,p*.419,t.len/r),n.flakes.uniforms.pursuit.value.set(x.x,a-x.y,t.len*.31,p*(s?1.17:.24)),!i)return;let _=Math.atan2(t.aimY,t.aimX),y=u?1:v*.31;u&&c.draw(x.x,x.y,103,61,[.365,.706,.994],.181,0,_);for(let w=0;w<Math.round(i*(u?156:58)*y);w++){let T=Math.random()>.5?-1:1,A=t.len*(.171+Math.random()*.237),C=t.len*(.045+Math.random()*.057)*T,M=t.x+t.aimX*A-t.aimY*C,b=t.y+t.aimY*A+t.aimX*C,E=144+Math.random()*260,L=(52+Math.random()*124)*T;l.add(M,b,-t.aimX*E-t.aimY*L,-t.aimY*E+t.aimX*L,1.91+Math.random()*4.4,.343+Math.random()*.32,O3,1,{gain:.26+Math.random()*.46})}}}var Jr=68,G3=`
  attribute vec4 wave;
  attribute vec3 hue;
  varying vec3 tint;
  uniform vec2 field;
  varying vec4 v;
  void main(){
    v=wave;
    tint=hue;
    gl_Position=vec4(position.xy/field*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  }
`,H3=`
  varying vec4 v;
  uniform float t;
  varying vec3 tint;
  float pulse(float x,float width){
    return exp(-abs(x)*width);
  }
  void main(){
    float q=v.x;
    float curl=v.w;
    float dist=v.y;
    float along=dist*.88-t*1.71;
    float rise=sin(curl+along*4.6)*.21+.196*sin(dist*39.+curl*1.67)*smoothstep(.025,.21,dist);
    float flash=sin(34.21*along+5.*rise+curl);
    float sparkle=sin(167.61*along+17.*rise+curl*.13+7.412*t);
    float thin=1./max(.078,fwidth(q)*1.21);
    float glint=pulse(q-rise,thin)*(.73+.16*flash+.11*sparkle);
    float spray=pulse(q-rise-.2+.23*sin(along*9.6+curl*.7),thin*1.3);
    float halo=pulse(q-rise,3.72);
    float tail=1.-smoothstep(.73,.991,abs(q));
    float shatter=smoothstep(.04,.294,dist);
    float fracture=.63+.243*sin(19.9*curl+dist*23.)+.107*sin(curl*8.7+t*37.)+sparkle*.12;
    float gain=(.593*glint+.323*spray+.42*halo)*tail*mix(1.,fracture,shatter);
    vec3 rgb=mix(tint,vec3(.958,.987,1.),glint*.353);
    // The newest segment is the overlap inside the moving fin. Dissolve its
    // straight cap before concentrating the eddy some distance downstream.
    gl_FragColor=vec4(rgb,gain*v.z*smoothstep(.007,.052,dist));
  }
`,lo=class{constructor(t){this.samples=[];let e=new ge;this.positions=new ii(new Float32Array(4*Jr*3),3).setUsage(Zs),this.wave=new ii(new Float32Array(4*Jr*4),4).setUsage(Zs),this.hue=new ii(new Float32Array(4*Jr*3),3).setUsage(Zs),e.setAttribute("position",this.positions),e.setAttribute("wave",this.wave),e.setAttribute("hue",this.hue);let i=[];for(let r=0;r<Jr-1;r++)for(let a=0;a<2;a++){let o=r*4+a*2;i.push(o,o+1,o+4,o+1,o+5,o+4)}e.setIndex(i),this.u={field:{value:new tt},t:{value:0}};let s=new Jt({uniforms:this.u,vertexShader:G3,fragmentShader:H3,transparent:!0,depthWrite:!1,depthTest:!1,side:Me,blending:Zi});s.forceSinglePass=!0,this.mesh=new Kt(e,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,t.add(this.mesh),this.reset()}reset(){this.samples.length=0,this.mesh.visible=!1,this.owner=-1,this.time=0,this.next=0,this.last=null}sample(t,e,i,s){let r=t.visLen||t.len,a=t.boss?t.aimX*903:t.vx,o=t.boss?t.aimY*903:t.vy,l=Math.hypot(a,o),c=F((l-106)/651),h=Xr(t),u=(t.pitch||0)*h,d=t.dir*Math.cos(u)*h,f=Math.sin(u)*h,v=Math.max(1,l),g=pt(d,a/v,.57),p=pt(f,o/v,.57),m=Math.max(.1,Math.hypot(g,p)),x=t.boss?.328:t.key==="sunfin"?.357:.346,[_,y,w]=t.boss?[.49,.76,.83]:i?[1,.615,.182]:[.198,.751,1],T=c*(e?1:i?.88:.073+c*.137);return{x:t.x-r*x*d,y:t.y-r*x*f,tx:g/m,ty:p/m,size:r*(t.boss?.078:.068),sweep:t.phase-6.66,speed:c,gain:T*s,life:(e?.56:i?.43:.35)*(t.boss?1.04:1),red:_,green:y,blue:w,age:0}}update(t,e,i,s,r=!1,a=!1,o=1){this.time+=e,t&&t.id!==this.owner&&(this.reset(),this.owner=t.id);let l=!1;for(let d of this.samples)d.age+=e,d.age<d.life&&d.gain>.011&&(l=!0);for(;this.samples.length&&this.samples[0].age>.598;)this.samples.shift();if(t){let d=this.sample(t,r,a,o),f=this.last||d,v=1/96;for(;this.next<=e+1e-6;){let g=e>0?this.next/e:1,p={};for(let m in d)p[m]=pt(f[m],d[m],g);p.age=Math.max(0,e-this.next),this.samples.push(p),l=l||p.gain>.011,this.next+=v}this.next-=e,this.last=d}else this.last=null;if(this.samples.length>Jr&&this.samples.splice(0,this.samples.length-Jr),this.mesh.visible=l&&this.samples.length>1,!this.mesh.visible)return;this.u.field.value.set(i,s),this.u.t.value=this.time;let c=this.samples.at(-1),h=this.positions,u=this.wave;for(let d=0;d<this.samples.length;d++){let f=this.samples[d],v=F(f.age/f.life),g=1-Math.exp(-f.age*6.33),p=(f.size*1.1+37)*f.speed*g,m=f.size*(.622+.634*g)+f.speed*g*17.7,x=f.x-f.tx*p,_=f.y-f.ty*p-f.age*f.age*24,y=this.samples[d-1]?.gain??0,w=this.samples[d+1]?.gain??0,T=f.gain*.51+y*.279+w*.211,A=F((f.age-c.age)/.051),C=T*(1-v)**1.68*A*A*(3-2*A),M=(4.1+f.size*.397)*(1+g*1.52);for(let b=0;b<2;b++){let E=b===0?-1:1,L=1.4*E+f.sweep+g*3.51,I=Math.sin(L),D=(.79+.21*I+.19*Math.sin(L*2.17)*g)*m,U=.9*g*Math.sin(L-1.77);for(let B=0;B<2;B++){let G=d*4+b*2+B,X=B*2-1,at=x+f.tx*U*f.size*.37,et=_+f.ty*U*f.size*.37,j=(D+X*M)*E;h.setXYZ(G,at-f.ty*j,et+f.tx*j,0),this.hue.setXYZ(G,f.red,f.green,f.blue),u.setXYZW(G,X,f.age,C*(.77+.23*I),L)}}}h.needsUpdate=u.needsUpdate=this.hue.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,12*(this.samples.length-1))}};var W3=`
varying vec3 nrm;
varying vec3 local;
varying vec3 world;
uniform vec2 size;
uniform float finish;
uniform float t;
float slack(float f){
  // A travelling bend dies at both ends. The mooring is fixed on the bed.
  return -f*size.x+sin(3.1415926*f)*(.042+.021*sin(1.91*t-3.9*f)
    +.012*cos(t*.88-7.4*f))*min(size.y,825.);
}
void main(){
  local=position;
  nrm=normalMatrix*normal;
  world=(modelMatrix*vec4(position,1.)).xyz;
  if(finish>2.5&&finish<3.5){
    float k=.5-local.y;
    float angle=atan((slack(k+.01)-slack(k-.01))/max(1.,size.y*.02));
    world.x+=slack(k);
    world.z-=k*127.;
    nrm.xy=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*nrm.xy;
  }
  vec4 pos=viewMatrix*vec4(world,1.);
  // Keep a timed passage exactly over its physical gate, even at 32:9.
  pos.xy*=-pos.z/cameraPosition.z;
  gl_Position=projectionMatrix*pos;
}`,$3=`
  varying vec3 nrm;
  varying vec3 local;
  varying vec3 world;
  uniform vec3 color;
  uniform float finish;
  uniform float t;
  uniform float emission;
  uniform float opacity;
  uniform sampler2D water;
  uniform vec2 size;
  uniform vec2 range;
  float sq(float x){return x*x;}
  void main(){
    vec3 n=normalize(nrm);
    if(!gl_FrontFacing)n=-n;
    vec3 v=normalize(cameraPosition-world);
    vec3 l=normalize(vec3(-.42,.81,.49));
    float ndv=clamp(dot(v,n),0.,1.);
    float a=atan(local.y,local.x);
    float turn=fract(.25-a*.15915494);
    if(turn>range.y||turn<range.x)discard;
    float fres=pow(1.-ndv,2.7);
    vec3 reflected=reflect(-v,n);
    vec2 st=.5+reflected.xy*.393;
    vec3 caustic=texture2D(water,st,2.45).rgb;
    float film=smoothstep(-.2,.9,n.y);
    float incidence=smoothstep(-.28,.97,dot(n,l));
    vec3 sun=vec3(1.,.934,.73);
    float spec=pow(max(0.,dot(n,normalize(l+v))),54.);
    float line=pow(max(0.,reflected.y),9.);
    float point=pow(max(0.,dot(reflected,normalize(vec3(.5,-.4,.27)))),24.);
    float glitter=sin(a*7.-t*2.4)*.5+.5;
    float scratch=.5+.5*sin(local.y*291.+3.1*sin(local.z*22.)+3.7*cos(81.*local.x));
    float ripple=sin(world.x*.027+world.y*.041-.76*t);
    ripple=.36+.64*pow(.5+.5*cos(world.y*.119+t+4.153*ripple),6.);
    vec3 base=color;
    if(finish>1.5&&finish<2.5){
      // Fired enamel signal float: two horizontal bars of reflective tape
      // and a submerged verdigris skirt below the water line.
      float y=local.y;
      float band=step(.47,y)*step(y,.675)+step(-.59,y)*step(y,-.345);
      base=mix(base,vec3(.93,.967,.763),band);
      base=mix(base,vec3(.169,.326,.329),1.-smoothstep(-.73,-.68,y));
      base*=.967+.046*scratch;
    }
    vec3 rgb=base*(.34+.21*ndv+.49*incidence+.096*film);
    rgb+=caustic*(.167+.44*fres)+sun*(spec*.73+line*.24+point*.31);
    rgb+=vec3(.58,.913,.982)*(.276*fres+.117*film*ripple);
    if(finish<.5){
      float s=cos(a*68.);
      float tooth=smoothstep(.55,.9,s);
      float sunward=.5+.5*sin(a+.66);
      float inlay=smoothstep(.39,.91,cos(a*8.-.44*t));
      rgb*=.56+.37*incidence+.109*sunward;
      rgb+=sun*tooth*(.107+.126*glitter)+vec3(.118,.083,.027)*inlay*sunward;
      rgb*=1.+.097*(scratch-.5);
    }else if(finish<1.5){
      // Thin-film nacre. The moving colored underlayer is independent of
      // the two reflected highlights on the polished outer shell.
      vec3 phase=vec3(0.,1.82,3.46)+ndv*9.6+n.y*2.63+.25*sin(t*1.7);
      vec3 opal=.63+.33*cos(phase);
      float spot=exp(-28.*(sq(n.x+.421)+sq(n.y-.46)));
      rgb=mix(rgb,base*opal+.23*opal,.52)+n.z*base*.14;
      rgb+=fres*vec3(.44,.72,.94)+sun*spot*.82;
    }
    float strength=emission;
    float alpha=opacity;
    if(finish<.5)strength*=.25+.62*incidence+.2*sin(a+.46);
    if(finish>2.5&&finish<3.5){
      float k=.5-local.y;
      float winding=cos(1.185*world.y+atan(local.z,local.x)*3.);
      rgb*=.837+.144*winding;
      rgb=mix(rgb,vec3(.015,.129,.178),.72*k);
      alpha*=1.-.91*smoothstep(.1,.968,k);
    }
    if(finish>3.5){
      float shock=abs(cos(a-size.y)-cos(3.14159265*size.x));
      float crest=exp(-shock*11.);
      rgb+=sun*(.4+crest*.82);
      alpha*=.14+.84*crest;
    }
    rgb+=base*strength*(.57+.43*glitter)+sun*(strength*.13*incidence);
    gl_FragColor=vec4(rgb,alpha);
  }`,Bi=[.956,.948,.692],pn=[.161,.97,.861],Cd=[.188,.776,.99],Wc=[.189,.365,.402],mn=[.975,.594,.143],co=[.704,.443,1],X3=[1,.281,.091],Rd=[.91,.999,1];function q3(){let n=new Dr;n.moveTo(-.57,-.83),n.lineTo(-.08,-.83),n.lineTo(.64,0),n.lineTo(-.08,.83),n.lineTo(-.57,.83),n.lineTo(.04,0),n.closePath();let t=[[0,-1],[.34,-.99],[.51,-.86],[.72,-.52],[.788,-.19],[.79,.16],[.68,.535],[.36,.83],[.3,.91],[.235,.97],[0,.97]];return{hoop:new $s(1,.053,12,92),filament:new $s(1,.014,8,84),rim:new $s(1,.102,10,52),lens:new Ws(1,28,18),buoy:new Ba(t.map(e=>new tt(...e)),36),tether:new Pr(1,.77,1,12,53,!0),pipe:new Pr(1,1,1,29),pointer:new Oa(n,{depth:.132,bevelThickness:.043,bevelSize:.044,bevelSegments:3,steps:1})}}var $c=class{constructor(t){this.scene=t,this.pool=[],this.geos=null,this.active=0}hide(){for(let t=0;t<this.active;t++)this.pool[t].visible=!1;this.active=0}begin(t,e,i){this.geos??(this.geos=q3()),this.width=e.width,this.height=e.height,this.clock=i,this.environment=t.shoal.environment,this.light=t.auras,this.specks=t.wakes}put(t,e,i,s,r,a,o=0,l=1,c=0){let h=this.active++,u=this.pool[h];if(!u){let f=new Jt({vertexShader:W3,fragmentShader:$3,side:Me,transparent:!0,depthTest:!0,uniforms:{color:{value:new N},finish:{value:0},t:{value:0},emission:{value:0},opacity:{value:1},water:{value:null},range:{value:new tt(0,1)},size:{value:new tt}}});f.forceSinglePass=!0,u=new Kt(this.geos[t],f),u.frustumCulled=!1,this.pool.push(u),this.scene.add(u)}u.visible=!0,u.geometry=this.geos[t],u.position.set(e-this.width*.5,this.height*.5-i,s),u.rotation.set(0,0,0),u.scale.setScalar(r),u.renderOrder=s<0?1.36:9;let d=u.material.uniforms;return u.material.depthWrite=l>.72,d.color.value.set(...a),d.finish.value=c,d.emission.value=o,d.opacity.value=l,d.t.value=this.clock,d.water.value=this.environment,d.range.value.set(0,1),u}glow(t,e,i,s,r){this.light.draw(t,e,i,i,s,r)}ring(t,e,i,s,r,a=1,o=-66,l=1,c=!1){let h=this.put(c?"filament":"hoop",t,e,o,i,s,r,a);return h.material.uniforms.range.value.set(0,l),h}arrow(t,e,i,s,r,a,o){let l=this.put("pointer",t,e,-38,i,r,a,o);l.rotation.z=s===1?0:Math.PI}pearl(t,e,i,s=1,r=-27){let a=s?co:[.409,.422,.563];this.put("lens",t,e,r,i,a,s*.29,.97,1),this.glow(t,e,i*4.48,co,.26+.47*s),s&&this.specks.draw(t-i*.46,e-i*.44,i*1.37,i*1.37,Rd,.5+s*.27,3,this.clock*.43)}orbit(t,e,i,s,r,a=Y3(this.clock)){for(let o=0;o<s;o++){let l=o*ie/s+a,c=i*(.974+.048*Math.sin(3*l+a*3)),h=2+1.7*(1+Math.sin(5.08*o+a*7));this.specks.draw(t+c*Math.cos(l),e+c*Math.sin(l),h,h,r,.63,0,a)}}passage(t,e,i,s=!1){let r=this.clock,{x:a,y:o,r:l,dir:c}=t,h=e?Cd:i?mn:pn,u=e?.54:1,d=this.ring(a,o,l,h,.31,u,e?-88:6,1,e),f=c*(1.068+Math.sin(r*1.27)*.064);if(d.rotation.y=f,!e){let g=this.ring(a,o,l*1.104,Bi,.42,.64,5,1,!0);g.rotation.y=f,this.glow(a,o,2.5*l,h,.32);for(let p=0;p<37;p++){let m=p*ie/37+r*.93*c,x=a+l*Math.cos(f)*Math.cos(m),_=o+l*Math.sin(m),y=.5+.5*Math.sin(p*19.74+r*5.74);this.specks.draw(x,_,3+y*4,3+y*4,Rd,y*.89,0,r)}}let v=e?1:3;for(let g=0;g<v;g++){let p=e?.37:.4+.6*(.5+.5*Math.sin(r*7.35-g*1.83)),m=e?0:(g-1)*l*.218;this.arrow(a+c*m,o,l*(e?.204:.235),c,e?Cd:Bi,p,e?.57:.65+.35*p)}if(i||s){let g=a-c*l*1.164,p=.5+.5*Math.sin(r*5.96);this.ring(g,o,l*(.24+p*.041),mn,.449,.62+p*.34,-21,1,!0),this.glow(g,o,l*(.84+.19*p),mn,.26+.22*p),this.arrow(g,o,l*.171,c,Bi,.54,.81)}}discharge(t,e){let i=t.lastGate,s=e.clock-t.lastHit;if(!i||s<0||s>.32)return;let r=F(s/.32),a=1-(1-r)**1.85,o=this.put("hoop",i.x,i.y,-8,i.r*(1+.16*a),Bi,.7,(1-r*r)*.84,4);o.rotation.y=i.dir*1.05,o.material.uniforms.size.value.set(a,i.hit);for(let l=0;l<2;l++){let c=i.hit+(l?-1:1)*a*Math.PI,h=i.x+i.r*Math.cos(c)*.56,u=i.y-i.r*Math.sin(c);this.glow(h,u,81,pn,.78*(1-r)),this.specks.draw(h,u,19,19,Rd,.91*(1-r),3,this.clock)}}dock(t,e){let{x:i,y:s,r}=t,a=e?mn:Wc;this.ring(i,s,r,a,e?.61:.12,1,-72),this.ring(i,s,r*1.137,Bi,.52,.66,-75,1,!0),this.glow(i,s,r*2.87,mn,e?.35:.14);for(let o=0;o<3;o++){let l=i+(o-1)*r*.537,c=s+r*(o===1?-.24:.214);this.ring(l,c,r*.228,Bi,.13,1,-40),e>o&&this.pearl(l,c,r*.184,1)}e&&this.orbit(i,s,r*1.08,21,Bi)}cadence(t){let e=t.target;if(!e.focus)return;let i=66,s=e.beatPeak?mn:pn;if(!e.available){let a=F((.65-(t.untilBeat-1.44))/.65);for(let o=0;o<3;o++){let l=this.ring(e.x,e.y,i*(1.56+.32*a),e.sting?Wc:Cd,.14,e.sting?.47:.7,-90,.067,!0);l.rotation.z=o*ie/3+this.clock*.42}return}let r=F(t.untilBeat/1.35,-.52,1);this.ring(e.x,e.y,i,s,.43,.86,-88,1,!0),this.ring(e.x,e.y,i*(1+r*.87),s,.57,e.beatPeak?1:.73,-91),this.orbit(e.x,e.y,i,18,s),e.beatPeak&&this.glow(e.x,e.y,212,mn,.83)}prize(t,e){let i=t.hazards[0];if(!e.armed&&(!i||i.rewarded||i.t>=i.until-.22))return;let s=e.target,r=!!e.armed,a=s.r;if(this.pearl(s.x,s.y,21,r?1:0),this.ring(s.x,s.y,a,r?co:Bi,.4,r?1:.58,-34,r?F((e.armed-t.clock)/2.5):1),r)this.orbit(s.x,s.y,a,17,co);else if(i){let o=e.cardinal;for(let l=0;l<2;l++){let c=o*(-104+l*24),h=i.x+c,u=s.y;this.arrow(h,u,18,o,i.erupt?pn:Bi,.74,i.erupt?F((i.until-.22-i.t)/.133):.68),i.erupt&&this.glow(h,u,56,pn,.36)}}}float(t,e){let i=t.boss;if(e.shattered||!i||i.mode==="exit"||i.mode==="weak")return;let{x:s,y:r,r:a}=e.target,o=2.7*Math.sin(2.96*this.clock),l=.098*Math.sin(this.clock*1.87),c=a*.539,h=r+o,u=Math.abs(r-(i.mode==="approach"?t.player.y:i.y))<a;this.put("buoy",s,h,-59,c,X3,.05,1,2).rotation.z=l;for(let m of[-1,1])this.put("rim",s+m*c*l*.75,h+m*.74*c,-59,c*.533,Bi).rotation.set(Math.PI/2-.13,l,0);this.put("pipe",s-c*l,h-1.06*c,-59,1,Wc).scale.set(c*.179,c*.46,c*.179),this.put("lens",s-c*l,h-1.34*c,-59,c*.224,u?pn:mn,.87),this.glow(s-c*l,h-1.34*c,59,u?pn:mn,.58+.21*Math.cos(this.clock*6.7));let d=.117*Math.sin(this.clock*1.91-.5),f=m=>c*Math.sin(l)+m*d,v=h+c*Math.cos(l),g=Math.max(12,t.height-v-36),p=this.put("tether",s+f(36),v+36+g*.5,-59,1,Wc,.048,.67,3);p.scale.set(1.94,g,1.94),p.material.uniforms.size.value.set(f(36),g);for(let m=0;m<4;m++){let x=3+m*9.9,_=this.put("rim",s+f(x),v+x,-58,6.4,mn,.16);_.scale.x=4.49,_.rotation.y=(m%2?.96:.31)+l,_.rotation.z=d}if(this.ring(s,r,a,u?pn:mn,.46,.9,-83,1,!0),this.orbit(s,r,a,18,u?pn:Bi),i.mode==="approach"){this.ring(s,r,a*1.09,Bi,.47,.87,-80,F(i.wait/3.5));let m=t.player.x<s?1:-1,x=Math.abs(t.player.x-s);for(let _=a+15;_<x+6;_+=27)this.specks.draw(s-m*_,r,8,3,u?pn:Bi,.6)}}render(t,e,i){this.begin(t,e,i);let s=e.trial;if(s.level===0)for(let r of e.fish)s.marked.has(r.id)&&this.glow(r.x,r.y,r.len*1.574,r.key==="anthias"?co:pn,.367);else s.level===1?(this.discharge(s,e),this.passage(s.ahead,!0,!1),this.passage(s.target,!1,(e.player.x-s.target.x)*s.target.dir>0,s.index>0&&s.index%3===0)):s.level===2?this.dock(s.target,s.cargo):s.level===3?this.cadence(s):s.level===4?this.prize(e,s):this.float(e,s)}},Y3=n=>n*.83;var kd=`
uniform sampler2D optics;
uniform float area;

float sunlight(){
  if(area<.5)return 1.;
  if(area<1.5)return .84;
  if(area<2.5)return .63;
  if(area<3.5)return .23;
  if(area<4.5)return .14;
  return .62;
}
vec3 sunRGB(){
  if(area==1.)return vec3(.99,1.,.70);
  if(area==2.)return vec3(1.,.93,.76);
  if(area==3.)return vec3(.43,.71,1.);
  if(area==4.)return vec3(.41,.9,.88);
  return vec3(.71,.962,1.);
}
vec3 sunDirection(){
  float tilt=area==1.||area==2.?-.46:area==0.?.24:.035;
  return normalize(vec3(tilt,.86,.54));
}
`,gn=`
${kd}
vec2 projector(vec3 world){
  vec3 light=sunDirection();
  vec2 p=world.xz+world.y*vec2(-light.x,.82);
  return mat2(.913,.404,-.404,.913)*p/639.+vec2(.174,.408);
}
vec2 swell(vec2 p){
  // The texture stores the power-weighted average wave normal in G and B.
  vec3 broad=texture2D(optics,p*.71,1.8).rgb;
  return clamp(broad.gb/max(.014,broad.r)-.5,-.3,.3);
}
float sunFlux(vec2 p){
  float wave=texture2D(optics,p,.43).r;
  float crossWave=texture2D(optics,mat2(.713,-1.26,1.26,.713)*p+.712,.74).r;
  return .82*wave+.31*crossWave-.193;
}
// Preserve colour and highlight texture when several refracted rays overlap.
vec3 softRoll(vec3 c){
  const float k=.857;
  return min(c,vec3(k))+(1.-k)*(1.-exp(-max(c-k,0.)/(1.-k)));
}
`,Xc=`
uniform vec4 columnLens;
uniform vec2 columnShift;
uniform vec4 tideOccluder;
vec2 waterColumn(){
  if(columnLens.x<.0000001)return vec2(1.,0.);
  vec2 st=gl_FragCoord.xy*columnLens.xy+columnShift;
  float ratio=columnLens.z,sea=columnLens.w;
  vec2 uv=.5+(st-.5)*.958*vec2(min(1.,ratio),min(1.,1./ratio));
  float h=1.-uv.y;
  float sunX=sea==1.?.193:sea==2.?.138:sea==0.?.681:sea==3.?.573:.504;
  float theta=(uv.x-sunX)/(.267+h*1.16);
  float beam=exp(-2.61*pow(abs(theta),1.37))*(1.-smoothstep(.21,.92,h));
  float sky=.768+.195*beam+.162*(1.-h);
  float shade=0.;
  if(tideOccluder.z>.001){
    float dx=(st.x-tideOccluder.x-.127*(h-.25))/max(.125,tideOccluder.w);
    float dy=(st.y-tideOccluder.y)*1.56;
    shade=tideOccluder.z*(.23+.77*exp(-2.74*dx*dx-2.3*dy*dy));
  }
  return vec2(sky*(1.-.39*shade),shade);
}
`;var Z3=`
  uniform vec2 size;
  uniform vec4 bubble;
  uniform float bank;
  varying vec2 q;
  varying vec2 world;
  void main(){
    q=position.xy*1.17;
    float s=sin(bank),c=cos(bank);
    world=bubble.xy+mat2(c,s,-s,c)*(q*bubble.zw);
    gl_Position=vec4(2.*world/size-1.,0.,1.);
  }
`,j3=`
  ${Xc}
  uniform sampler2D patchTex;
  uniform vec2 size;
  uniform vec4 bubble,copyBox;
  uniform float bank,clock,turbulence,film,emergence,detail;
  uniform vec3 strike;
  varying vec2 q;
  varying vec2 world;
  float sat(float x){return clamp(x,0.,1.);}
  float sq(float x){return x*x;}
  void main(){
    // An ellipsoidal film carried by the body. Two travelling harmonics
    // perturb its normal while a pressure pulse follows a blocked attack.
    float radius=length(q);
    if(radius<.49||radius>1.161)discard;
    vec2 n=q/radius;
    float s=sin(bank),c=cos(bank);
    vec2 face=mat2(c,s,-s,c)*n;
    float f=clock*2.185;
    float curl=.009*sin(5.92*n.x+2.5*n.y+f)+.0067*sin(6.*n.y-2.73*n.x-1.34*f);
    float pressure=dot(face,strike.xy);
    float peak=pow(max(0.,pressure),7.);
    float pop=1.-strike.z;
    float thrust=peak*pop;
    curl+=.027*turbulence*sin(3.7*n.y-f*1.4);
    float wave=.17*sin(2.64*strike.z)*pop;
    float r=radius+curl+thrust*.11-wave;
    float rim=1.-r;
    float width=clamp(fwidth(r)*.91,.0035,.051);
    float side=smoothstep(-width*1.45,width*.12,rim);
    float shine=sat(dot(face,vec2(-.43,.901)));
    float glow=sat(dot(face,vec2(.324,-.945)));
    float spec=pow(shine,12.);
    float reflectance=.17+.88*spec+.47*pow(glow,5.);
    float g=cos(17.*face.x+13.*face.y+clock*1.32);
    float feather=1.-smoothstep(.0,.176,abs(rim));
    float edge=(1.-smoothstep(.001,.019+width,abs(rim)))*(.36+.64*shine);
    float thread=exp(-sq((rim-.028-.007*g)/(.008+width)))*.57;
    float flake=exp(-sq((rim-.071-.019*g)/(.035+width)))*spec;
    float filmLight=reflectance*(edge+thread*.54+.24*feather)+flake*.37;
    float caustic=exp(-sq((rim-.123-.021*g)/.079))*(.068+.136*spec);
    float iridescence=.5+.49*sin(9.84*n.x-46.*rim+clock*1.21);
    vec3 seaGlass=mix(vec3(.05,.467,.782),vec3(.19,.862,.874),iridescence);
    vec3 glint=mix(seaGlass,vec3(.91,1.,1.),.18+.72*spec);
    float hit=thrust*(.18+.83*feather)+pop*pop*.09;
    float waveFront=smoothstep(.17,.91,emergence);
    float material=(filmLight*.83+caustic+hit)*film;
    float fill=.79*smoothstep(.55,.88,r)*side*detail*film;
    vec3 dst=vec3(0.);
    if(detail>.5){
      vec2 base=(world-copyBox.xy)/copyBox.zw;
      // The steep inner shoulder behaves as a short diverging lens.
      vec2 off=face*min(bubble.z,bubble.w)*(.086+.086*pop)*feather/copyBox.zw;
      vec3 behind=texture2D(patchTex,base-off).rgb;
      float sub=1.-.17*feather+.066*spec;
      dst=behind*sub+seaGlass*feather*(.126+.14*spec);
      dst=mix(dst,seaGlass,.099*feather);
    }
    float alpha=sat(fill+material);
    vec3 light=material*mix(glint,vec3(.965,1.,1.),sat(2.*thrust+.44*(1.-waveFront)));
    vec2 exposure=waterColumn();
    light*=mix(1.,exposure.x,.835)*(1.-.163*exposure.y);
    vec3 rgb=(fill*dst+light)/max(.001,alpha);
    float soften=smoothstep(.491,.652,radius)*(1.-smoothstep(1.022,1.159,radius));
    gl_FragColor=vec4(rgb,alpha*soften);
  }
`,qc=class{constructor(t){let e={size:{value:new tt},bubble:{value:new ee},bank:{value:0},clock:{value:0},columnLens:{value:new ee},columnShift:{value:new tt},tideOccluder:{value:new ee},patchTex:{value:null},copyBox:{value:new ee},detail:{value:0},turbulence:{value:0},film:{value:1},emergence:{value:1},strike:{value:new N(0,0,1)}},i=new Jt({uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:Z3,fragmentShader:j3}),s=new Kt(new We(2,2),i);this.u=e,this.mesh=s,this.point=new tt,this.dims=new tt,s.visible=!1,s.frustumCulled=!1,s.renderOrder=9,s.onBeforeRender=r=>this.capture(r),t.add(s),this.clear()}capture(t){let e=this.u;if(!e.detail.value)return;let i=t.getRenderTarget(),{x:s,y:r}=i?this.dims.set(i.width,i.height):t.getDrawingBufferSize(this.dims),{x:a,y:o}=e.bubble.value,l=i?.viewport.x||0,c=i?.viewport.y||0,h=(i?.viewport.z||s)/e.size.value.x,u=(i?.viewport.w||r)/e.size.value.y,d=Math.ceil(Math.max(h,u)*385/32)*32,f=Math.min(s,d),v=Math.min(r,d);(!this.patch||this.patch.image.width!==f||this.patch.image.height!==v)&&(this.patch?.dispose(),this.patch=new Ra(f,v),this.patch.minFilter=this.patch.magFilter=Be,e.patchTex.value=this.patch);let g=F(Math.round(a*h+l-f*.5),0,s-f),p=F(Math.round(o*u+c-v*.5),0,r-v);e.copyBox.value.set((g-l)/h,(p-c)/u,f/h,v/u),t.copyFramebufferToTexture(this.patch,this.point.set(g,p))}clear(){this.crack=1,this.mesh.visible=!1,this.age=0}strike(t,e=!0){let i=t.sx-t.x,s=t.y-t.sy,r=Math.hypot(i,s);this.crack=e?0:1,this.u.strike.value.set(r>.001?i/r:.707,r>.001?s/r:.707,this.crack)}show(t,e,i,s){let r=this.u;s?(this.crack=1,this.age=Math.min(1,this.age+i*3.9)):this.crack<1?this.crack=Math.min(1,this.crack+i*2.83):this.age=0;let a=s||this.crack<1;if(this.mesh.visible=a,!a)return;e.shoal&&(r.columnLens.value=e.shoal.columnLens,r.columnShift.value=e.shoal.columnShift,r.tideOccluder.value=e.shoal.occluder);let o=Xr(t),l=F(Math.hypot(t.vx,t.vy)/984),c=Math.max(118,t.visLen),h=1+.049*l,u=s?1:1-this.crack,d=1+.122*Math.sin(Math.PI*this.age),f=c*d,v=f*h*(.409+.161*Math.abs(o)),g=f*(.406-.042*l);r.size.value.set(e.w,e.h),r.bubble.value.set(t.x,e.h-t.y,v,g),r.bank.value=-t.pitch*t.dir*o,r.clock.value=e.amb,r.film.value=u*(.863+.035*Math.sin(e.amb*3.46)),r.strike.value.z=this.crack,r.emergence.value=this.age,r.detail.value=e.detail>0?1:0,r.turbulence.value=l}};function J3(n){let t=F(n,0,10.5);return t<1?t*t*.5:t<9.5?t-.5:9.5-.5*(10.5-t)**2}function K3(n,t){let i=ri(84427),s=[],r=new Jn;r.copy(new We(1,1,12,1)),r.instanceCount=136;for(let l=0;l<136;l++)s.push(i(),i(),i(),i());r.setAttribute("seed",new qi(new Float32Array(s),4));let a=new Jt({uniforms:t,transparent:!0,side:Me,depthTest:!1,depthWrite:!1,blending:Zi,vertexShader:`
      uniform vec2 field;
      uniform vec4 current;
      uniform float t;
      attribute vec4 seed;
      varying vec2 st;
      varying vec3 color;
      varying float alpha;
      varying float lengthType;
      void main(){
        st=uv;
        float dir=sign(current.y+.00001);
        float extent=abs(current.y);
        float lane=(seed.x-.5)*117.;
        float outer=abs(lane)/58.5;
        float flow=1.-smoothstep(30.,88.,abs(lane));
        float speed=(1.12+seed.z*.761)*flow;
        float pos=fract(seed.y+current.z*speed/(field.x+518.));
        float type=seed.w;
        float longWake=smoothstep(.894,.977,type);
        float shortWake=1.-smoothstep(.395,.687,type);
        float arc=mix(39.+53.*type,4.+11.*seed.z,shortWake);
        arc=mix(arc,163.+161.*seed.z,longWake);
        float stroke=mix(.96+.364*seed.z,1.21+seed.x*.83,shortWake)+.24*longWake;
        float x=(field.x+518.)*pos-259.-dir*(1.-uv.x)*arc;
        float life=t*.648+seed.y*3.01;
        float a=x*.0116+lane*.026-life;
        float vortex=sin(x*.021-dir*life*.95+lane*.0196+t*.26);
        float choppy=cos(x*.044+seed.y*15.+t*.63);
        float b=x*.022+seed.z*7.98+life*.49;
        float curl=(sin(a)*9.53+cos(b)*2.11+1.83*vortex+.49*choppy)*(1.+.19*outer);
        float width=stroke*(.31+.83*uv.x);
        float y=current.x+lane+curl+position.y*width*1.82;
        gl_Position=vec4(vec2(x,y)/field*vec2(2.,-2.)+vec2(-1.,1.),.91,1.);
        float ripple=.78+.22*cos(life+b);
        alpha=ripple*extent*(.237+.414*seed.z)*(1.-.57*longWake)*(.73+.26*flow);
        color=mix(vec3(.21,.776,.861),vec3(.827,.977,.763),seed.z);
        lengthType=longWake;
      }
    `,fragmentShader:`
      varying vec2 st;
      varying vec3 color;
      varying float alpha;
      varying float lengthType;
      void main(){
        float w=abs(st.y-.5)*2.;
        float tail=pow(st.x,1.24-lengthType*.72);
        float head=smoothstep(.933,1.,st.x);
        float center=1.-smoothstep(.06,1.,w);
        float flare=pow(st.x,13.)*(1.-head)*(.37+.53*lengthType);
        float strength=tail*(1.-head)*.65+flare*1.31;
        gl_FragColor=vec4(color,center*strength*alpha);
      }
    `});a.forceSinglePass=!0;let o=new Kt(r,a);return o.frustumCulled=!1,o.renderOrder=-42,n.add(o),o}function Q3(n,t){let e=ri(342376),i=new Jn;i.copy(new We(1,1,8,61));let s=[],r=[],a=[];function o(u,d,f,v,g,p,m,x,_,y,w){s.push(u,d,f,v),r.push(g,p,m,x),a.push(_,y,w,e())}let l=[[27,933,-67,13,.18],[67,635,-38,8,.08],[-81,878,68,11,.02],[-21,1023,16,10,.35],[-47,232,-40,6,.13],[23,216,47,6,.49],[124,107,-11,4,.2],[-147,168,6,5,.45]];for(let u=0;u<l.length;u++){let[d,f,v,g,p]=l[u],m=u*1.8113+2.49;o(d,f,v,m,0,1,5+e()*7,0,m,p,0);let x=Math.min(1,f/322);o(d,f,v,m,.907,174*x,31*x,Math.sign(d)*.28,m+.25,p+.26,1);for(let _=0;_<g;_++){let y=.065+.875*(_+e()*.71)/g,w=(_%2===1?1:-1)*(.24+e()*.83),T=x*(110+e()*134)*(1.14-y*.239),A=(18+e()*28)*x*(1.01-y*.16),C=m+e()*5.74;o(d,f,v,m,y,T,A,w,C,p+e()*.42,1),_%2===0&&o(d,f,v,m,y,7.8+e()*7,6+e()*4,w,C,p+.45,2)}}i.instanceCount=s.length/4,i.setAttribute("root",new qi(new Float32Array(s),4)),i.setAttribute("frond",new qi(new Float32Array(r),4)),i.setAttribute("pigment",new qi(new Float32Array(a),4));let c=new Jt({uniforms:t,transparent:!0,side:Me,depthTest:!1,depthWrite:!1,vertexShader:`
      attribute vec4 root;
      attribute vec4 frond;
      attribute vec4 pigment;
      uniform float t;
      uniform vec2 field;
      uniform vec4 current;
      uniform vec2 cameraDrift;
      varying vec2 st;
      varying vec3 world;
      varying vec3 colour;
      varying float kind;
      varying float shade;
      varying float far;
      float tide(float y){
        return current.y*(1.-smoothstep(10.,242.,abs(field.y-y-current.x)));
      }
      vec3 stalk(float s){
        float side=sign(root.x);
        float origin=root.x+(side<0.?field.x:0.);
        float y=s*root.y-36.;
        float wave=sin(6.27*s-root.w-t*.492)+.54*cos(9.13*s-t*.571+root.w*.392);
        float x=origin+root.z*s+sqrt(max(.001,s))*14.*wave;
        x+=s*tide(y)*34.+cameraDrift.x*17.;
        y+=cameraDrift.y*8.;
        float z=-76.+18.*sin(root.w+4.*s)+8.*wave;
        return vec3(x,y,z);
      }
      void main(){
        st=uv;
        float s=uv.y;
        float side=sign(root.x);
        float f=frond.w,p=pigment.x;
        shade=pigment.y;
        kind=pigment.z;
        float width=frond.z;
        vec3 v=stalk(kind<.5?s:frond.x);
        float light=tide(v.y);
        float angle=t*.78+p;
        float flutter=sin(t*1.21-6.*s+p);
        float bend=sin(angle-3.96*s)*(.067+.052*abs(light));
        if(kind<.5){
          width*=.041+.967*sqrt(max(0.,1.-s*s));
          v.x+=position.x*width;
          v.z+=width*.442*sqrt(1.-4.*position.x*position.x);
        }else if(kind<1.5){
          float len=frond.y;
          float c=cos(f),b=sin(f);
          float pulse=light*sin(1.04*t-p-3.21*s)*.024;
          float passing=.628+.368*cos(p*8.21);
          float sway=sin(p+t*.462)*.114;
          float theta=f+.36*light+.29*b*s+sway+.159*flutter*s;
          float branch=sin(theta);
          vec2 d=vec2(branch,cos(theta));
          vec2 up=vec2(cos(theta),-branch);
          vec2 stem=mix(vec2(b,c),d,s*.87)+vec2(light*.081,.0);
          float flicker=sin(p*.779+s*12.7+t*.961);
          float taper=pow(max(.0,sin(3.14159*s)),.564);
          float wrinkles=1.+.089*sin(p+35.*s)+.046*sin(87.*s+p*.32);
          float curl=.33+f*3.2+s*(3.45+passing*3.37)+.445*flutter+.63*sin(8.*s-p);
          float rib=position.x*width*taper*wrinkles;
          v.xy+=s*len*stem;
          v.xy+=up*(s*len*(bend*.665+.022*flicker+pulse)+rib*cos(curl));
          v.z+=s*len*(.12+.146*sin(angle-5.73*s))+rib*sin(curl);
          v.z-=position.x*position.x*width*taper*.418;
        }else{
          float q=position.x*2.;
          float r=1.-q*q;
          float a=s*3.141593;
          float lift=width*sqrt(max(.0,r))*.419*sin(a);
          v.xy+=vec2(s*f*8.+position.x*width*sin(a),s*frond.y);
          v.z+=lift+3.;
        }
        float d=min(v.x,field.x-v.x)/min(field.x,1280.);
        far=smoothstep(.041,.206,d);
        world=v-vec3(.5*field,0.);
        colour=mix(vec3(.141,.179,.065),vec3(.438,.457,.102),shade);
        colour*=.83+.12*sin(s*5.17+p);
        if(kind<.5)colour*=.583;
        if(kind>1.5)colour=vec3(.526,.405,.106);
        gl_Position=vec4(v.xy/field*2.-1.,.727,1.);
      }
    `,fragmentShader:`
      ${gn}
      varying vec2 st;
      varying vec3 world;
      varying vec3 colour;
      varying float kind;
      varying float shade;
      varying float far;
      float hash(vec2 q){
        vec3 p=fract(vec3(q.xyx)*vec3(.1293,.1632,.1683));
        p+=dot(p,p.yzx+19.36);
        return fract((p.x+p.y)*p.z);
      }
      void main(){
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));
        if(n.z<0.)n=-n;
        vec3 L=sunDirection();
        float diff=dot(n,L);
        float light=.417+.57*max(0.,diff);
        float gloss=pow(max(0.,dot(n,normalize(L+vec3(0.,0.,1.)))),25.);
        float x=abs(st.x*2.-1.);
        float ridge=1.-smoothstep(.0,.109,x);
        float edge=smoothstep(.78,.999,x);
        float fiber=sin(47.*st.x+2.713*sin(6.8*st.y));
        float grain=hash(floor(st*vec2(22.,123.)));
        float rays=sin(217.*st.y+.83*x+2.24*st.x);
        float ca=sunFlux(projector(world));
        float side=1.-smoothstep(-334.,392.,world.x);
        vec3 tissue=colour*(1.+.064*rays+.087*fiber+.17*(grain-.5));
        tissue+=vec3(.183,.18,.039)*(.4*ridge+.72*edge);
        vec3 tissueLight=tissue*light;
        tissueLight+=vec3(.579,.846,.439)*gloss*.311;
        tissueLight+=tissue*vec3(.82,.83,.45)*max(0.,-diff)*.424;
        tissueLight*=.712+side*.611;
        tissueLight+=max(ca,0.)*vec3(.165,.193,.088)*side;
        vec3 water=vec3(.009,.163,.153);
        vec3 c=mix(tissueLight,water,.26+.29*far);
        float fade=1.-.59*far;
        gl_FragColor=vec4(c,fade*(.82+.17*shade));
      }
    `});c.forceSinglePass=!0;let h=new Kt(i,c);return h.frustumCulled=!1,h.renderOrder=-48,n.add(h),h}var Yc=class{constructor(t){this.u={field:{value:new tt},t:{value:0},optics:{value:null},area:{value:1},current:{value:new ee},cameraDrift:{value:new tt}},this.leaves=Q3(t,this.u),this.bubbles=K3(t,this.u),this.leaves.visible=this.bubbles.visible=!1}update(t,e,i,s,r){let a=t?.current;if(this.leaves.visible=this.bubbles.visible=!!a,!a)return;let o=this.u;o.t.value=e,o.field.value.set(t.width,t.height),o.optics.value=s,o.current.value.set(a.y,t.flow(a.y)/a.force,a.dir*a.force*J3(10.5-a.timer),0),o.cameraDrift.value.copy(i).multiplyScalar(r?-1:0)}};var sr=[[0,-.207,.254,.058],[.078,-.211,.247,.061],[.147,-.209,.217,.052],[.182,-.195,.181,.041],[.252,-.165,.152,.031],[.353,-.122,.132,.024],[.48,-.079,.116,.018],[.598,-.047,.103,.014],[.737,-.012,.09,.0098],[.849,.013,.081,.0068],[.932,.027,.071,.0046],[.981,.035,.055,.0027],[1,.041,.042,4e-4]];function Id(n,t){let e=0;for(;e<sr.length-2&&n>sr[e+1][0];)e++;let i=sr[e],s=sr[e+1],r=sr[Math.max(0,e-1)],a=sr[Math.min(sr.length-1,e+2)],o=s[0]-i[0],l=F((n-i[0])/o),c=(s[t]-r[t])*o/(s[0]-r[0]),h=(a[t]-i[t])*o/(a[0]-i[0]);return pt(i[t],s[t],l*l*(3-2*l))+l*(1-l)*((1-l)*c-l*h)}function tb(n=!0){let t=[],e=[],i=[],s=[];function r(h,u,d,f){let v=t.length/3;for(let g=0;g<=h;g++){let p=g/h,m=v+g*(u+1);s.push([m,m+u]);for(let x=0;x<=u;x++){let _=x/u,[y,w,T]=f(p,_);if(t.push(y,w,T),e.push(d,p,_),g===h||x===u)continue;let A=v+g*(u+1)+x,C=A+u+1;i.push(A,C,A+1,A+1,C,C+1)}}}r(n?104:54,n?32:18,0,(h,u)=>{let d=Math.sin((h-.5)*Math.PI),f=Math.abs(d),v=Id(f,1),g=Id(f,2),p=Id(f,3),m=u*ie,x=.5-.5*Math.cos(m),_=pt(v,g,x),y=.282-.61*(x-.214)**2,w=(Math.sin(m)*(1.28-.685*x)+y)*p;return w-=.019*Math.exp(-f*f*23)*x*x,w+=.017*Math.sin(x*Math.PI)*Math.exp(-((f-.12)**2)*462),w-=.0048*f+.013*x,[_,w,d*.5]}),r(50,8,1,(h,u)=>{let d=u*ie,f=.0028+.0094*(1-h)**4;return[.182+.606*h,-.021+.0074*h+Math.cos(d)*f,Math.sin(d)*f]}),r(10,8,2,(h,u)=>{let d=pt(.116+.104*h,.235-.007*h,.5+.5*Math.cos(u*ie)),f=.013+Math.sin(h*Math.PI*.496)*.077;return[d,f,(1-h)*.0084*Math.sin(u*ie)]});for(let h of[-1,1])r(10,10,3,(u,d)=>{let f=.132+.102*u,v=Math.sin(Math.PI*u)**.55;return[f,-.023+.01*Math.cos(d*ie)*v,h*(.056-.017*u+.028*v*Math.sin(d*ie))]}),r(26,24,4,(u,d)=>{let f=.5-.5*Math.cos(d*ie),v=pt(-1.927,2.135+u*.84,f),g=(.94+.29*Math.sin(u*Math.PI))*(1-u**5)**.42,p=(1+.15*Math.sin(d*ie))*g,m=-.159-.157*u+.026*u*u+.008*f,x=.0075-.054*u+.028*u*u*u+Math.sin(v)*.018*p+.009*f,_=.061+.012*u-.022*u*u+Math.cos(v)*.022*p;return[m,x,h*_]}),r(12,8,5,(u,d)=>{let f=Math.sin(u*Math.PI),v=d*ie;return[-.183+.0174*Math.cos(u*Math.PI),.013+.0128*Math.sin(v)*f,h*(.092+.015*Math.cos(v)*f)]});let a=new ge;a.setAttribute("position",new Xt(t,3)),a.setAttribute("piece",new Xt(e,3)),a.setIndex(i),a.computeVertexNormals(),a.computeBoundingSphere();let o=a.getAttribute("normal"),l=new N,c=new N;for(let[h,u]of s)l.fromBufferAttribute(o,h),c.fromBufferAttribute(o,u),l.add(c).normalize(),o.setXYZ(h,l.x,l.y,l.z),o.setXYZ(u,l.x,l.y,l.z);return a}var eb=`
  uniform vec3 stroke;
  attribute vec3 piece;
  varying vec3 station,original,point,velvet;
  varying vec2 screen;
  void main(){
    vec3 p=position;
    vec3 nn=normal;
    station=piece;
    original=p;
    float lateral=abs(p.z)*2.;
    float beat=stroke.x;
    float delay=clamp(4.*p.x+.34,0.,1.);
    // Integrate tangent directions along the span. The wingtip lags the
    // shoulder on both strokes. Bending conserves span rather than scaling.
    if(lateral>.144&&piece.x<.5){
      float segment=(lateral-.144)/7.;
      vec2 arc=vec2(0.,.072);
      float twist=0.;
      for(int i=0;i<7;i++){
        float s=(float(i)+.5)*segment;
        float a=min(1.,2.6*s);
        float wave=sin(beat-s*2.29-.659*delay+sign(p.z)*.163);
        twist=(.875*wave-.071+.062*s)*a*(1.+.28*s);
        arc+=vec2(sin(twist),cos(twist))*segment*.5;
      }
      float rise=position.y;
      float rot=-sign(position.z)*twist;
      nn.yz=mat2(cos(rot),sin(rot),-sin(rot),cos(rot))*nn.yz;
      p.y=arc.x+rise*cos(twist);
      p.z=sign(position.z)*(arc.y-rise*sin(twist));
      p.x+=lateral*lateral*.0089*sin(beat-.8*lateral+delay);
    }
    if(piece.x>.5&&piece.x<1.5){
      float u=piece.y;
      p.z+=u*u*(.036*sin(beat*.536-4.6*u)+stroke.y);
      p.y+=u*(.021*sin(beat-3.9*u)-.03*u);
    }
    if(piece.x>3.5&&piece.x<4.5){
      p.y+=.012*piece.y*piece.y*cos(beat*.54-.5*piece.y+sign(p.z)*.46);
    }
    vec4 w=modelMatrix*vec4(p,1.);
    point=w.xyz;
    velvet=normalMatrix*nn;
    gl_Position=projectionMatrix*viewMatrix*w;
    screen=gl_Position.xy/gl_Position.w*.5+.5;
  }`,ib=`
  ${gn}
  uniform vec3 water;
  uniform vec3 stroke;
  uniform sampler2D seabed;
  uniform float aspect;
  varying vec3 station,original,point,velvet;
  varying vec2 screen;
  float square(float x){return x*x;}
  float freckle(vec2 q){
    vec2 cell=floor(q);
    float h=fract(sin(dot(cell,vec2(123.517,71.13)))*32768.66);
    float h2=fract(h*17.71);
    vec2 u=fract(q)-.27-.46*vec2(h,h2);
    return (1.-smoothstep(.063,.16,length(u)))*smoothstep(.48,.73,h);
  }
  void main(){
    vec3 n=normalize(velvet+vec3(.000001));
    vec3 eye=normalize(cameraPosition-point);
    n*=dot(n,eye)<0.?-1.:1.;
    float ndv=clamp(dot(eye,n),0.,1.);
    float rim=square(1.-ndv);
    float x=original.x,z=abs(original.z),part=station.x;
    float back=step(.5,station.z);
    float white=1.-smoothstep(.12,.45,z+.19*max(0.,x-.067));
    float ventral=smoothstep(.49,.509,station.z)*(1.-smoothstep(.94,.972,station.z));
    vec3 graphite=vec3(.055,.082,.104);
    float collar=exp(-square((x+.079+.18*z)*17.)-square((z-.101)*16.));
    float saddle=exp(-square((x-.078)*15.)-square((z-.171)*12.));
    float scallop=max(0.,.43*sin(33.*x+64.*z)+.26*sin(94.*x-26.*z));
    float ivory=clamp(smoothstep(.47,.605,collar+.25*scallop)+.56*saddle,0.,1.);
    vec3 dorsal=mix(graphite,vec3(.56,.62,.64),ivory*.92);
    float crease=exp(-square((z-.037)*136.)-square((x-.031)*7.));
    dorsal+=vec3(.106,.115,.12)*crease;
    vec3 belly=mix(graphite,vec3(.86,.912,.922),white*.95);
    float spots=freckle(vec2(x,original.z)*38.)*white*smoothstep(-.115,.143,x);
    belly*=1.-.82*spots;
    // Five paired ventral slits converge toward the median line.
    float channel=0.;
    for(int i=0;i<5;i++){
      float j=float(i);
      float seam=x+.108-.032*j-.018*cos((z-.036)*23.)+.14*z;
      float slit=exp(-square(seam*268.))*(1.-smoothstep(.024,.046-.002*j,abs(z-.059)));
      channel=max(channel,slit);
    }
    belly*=1.-.65*channel;
    belly+=.035*vec3(.72,.93,1.)*cos(z*133.+47.*x)*exp(-square((z-.046)*29.));
    vec3 pigment=mix(dorsal,belly,ventral);
    if(x<-.188&&z<.074){
      float b=original.y-.003+z*z*1.1;
      pigment=mix(pigment,vec3(.027,.047,.05),1.-smoothstep(.006,.016,abs(b)));
    }
    if(part>.5) pigment=graphite;
    if(part>3.5){
      float fold=smoothstep(.52,.88,station.z);
      pigment=mix(vec3(.103,.123,.151),belly*.89,fold);
      pigment*=.671+.329*smoothstep(.0,.35,abs(.5-station.z));
    }
    if(part>4.5)pigment=mix(graphite,vec3(.422,.563,.521),smoothstep(.23,.89,rim));
    vec3 sun=sunDirection();
    vec2 focus=projector(point);
    float caustic=sunFlux(focus);
    float lit=.19+.69*max(.0,dot(sun,n))+.15*n.y;
    float sheen=pow(max(0.,dot(normalize(eye+sun),n)),43.);
    vec3 lum=pigment*(.19+.806*lit)+sunRGB()*(.037+.197*sheen+.093*rim);
    lum*=1.+.68*caustic;
    vec3 tint=mix(vec3(.007,.075,.109),water*.54,.564);
    vec3 c=tint+.629*lum*vec3(.41,.853,1.);
    c+=.115*rim*sunRGB();
    // Long paths absorb contrast, not opacity. Sample the low spatial
    // frequencies of this exact stretch of water as veiling light so no
    // branch tips or surface ripples can be seen through the body.
    vec2 sky=.5+(screen-.5)*.958*vec2(min(1.,aspect),min(1.,1./aspect));
    vec3 haze=textureLod(seabed,sky,5.74).rgb;
    vec3 veil=mix(haze,water,.193)+sunRGB()*.045;
    float power=clamp(stroke.z*2.314,0.,1.);
    float body=clamp(stroke.z,.34,.848);
    c=mix(veil*.869,c,body);
    c*=1.-.096*(1.-rim);
    if(area==0.){
      float v=1.-screen.y;
      power*=1.-smoothstep(.863,1.032,screen.x+.384*v);
    }
    if(area==1.)power*=1.-smoothstep(.311,.517,abs(screen.x-.5));
    gl_FragColor=vec4(c,power);
  }`;function nb(n,t,e,i,s=!1){if(t!==0&&t!==1&&t!==5)return null;let r=e?2.07:t===0?3.6:t===1?7.9:13.31,a=e?34.2:t===1?48.7:43.86,o=e?16.7:t===1?18.1:16.22,l=((n-r)%a+a)%a/o;if(l>=1)return null;let c=!e&&t===1,h=c?1:-1,u=1.31-l*1.62+.034*Math.sin(l*ie),d=c?1-u:u,f=n*2.11+.276*Math.sin(n*.659),v=e?.078*F((i-.72)*1.75)*Math.exp(-(((d-.676)/.166)**2))*(.5+.5*Math.cos(f+.56)):0,g=(e?.199:t===1?.233:.243)+(e?.021:.036)*Math.cos(5.9*l+.47)-.014*Math.sin(f-.63)+.037*l-v,p=F(Math.sin(Math.PI*l)*1.772),m=(e?.74:t===1?.47:t===5?.427:.491)*(s?1.29:1)*p,x=(e?.374:.457)*(.915+.17*Math.sin(5.8*l-.23))*Math.min(1,.733*i+.162);return{x:d,y:g,beat:f,width:x,opacity:m,direction:h,yaw:h<0?.752+.243*Math.sin(6.1*l+.4):Math.PI-.94-.327*Math.sin(5.83*l),bank:h*(.498+.224*Math.cos(7.73*l)+.091*Math.sin(f-1.5)),tilt:h*(.103*Math.sin(f)+.244*Math.cos(4.96*l)),descent:.043*Math.sin(6.4*l),vis:p}}var Zc=class{constructor(t,e){this.u={seabed:{value:null},aspect:{value:1},stroke:{value:new N},area:{value:0},optics:{value:e},water:{value:new N}};let i=tb(),s=(r,a)=>{let o=new Jt({uniforms:this.u,vertexShader:eb,side:Me,transparent:!0,depthWrite:r,colorWrite:!r,depthTest:!0,fragmentShader:r?"void main(){gl_FragColor=vec4(1.);}":ib});o.forceSinglePass=!0;let l=new Kt(i,o);return l.frustumCulled=!1,l.renderOrder=a,t.add(l),l};this.primer=s(!0,-86),this.mesh=s(!1,-85)}update(t,e,i,s,r,a){let{w:o,h:l,d:c}=t,h=!r&&!s?.boss&&!s?.trial?nb(e,i,!s,o/l,!!t.negative):null;this.primer.visible=this.mesh.visible=!!h;let u=t.bg.pass.value;if(u.set(0,0,0,0),!h)return;let{x:d,y:f,width:v,opacity:g,beat:p,bank:m,tilt:x,yaw:_,descent:y}=h,w=this.u;w.seabed.value=t.bg.view.value,w.aspect.value=t.bg.ratio.value,w.stroke.value.set(p,y,g),w.water.value.copy(a),w.area.value=i;let T=-.411*c,A=1-T/c,C=v*l*A;for(let M of[this.primer,this.mesh])M.position.set((d-.5)*o*A,(.5-f)*l*A,T),M.scale.setScalar(C),M.rotation.set(m,_,x,"ZYX");u.set(d,1-f,v*l/o,g)}};function sb(){let n=[],t=[],e=[],r=[];for(let o=0;o<=55;o++){let l=o/55;r.push([l,.059+.022*(1-l*l),0])}r.push([1.008,.058,1],[1.013,.047,1],[1.011,.033,1],[1.003,.024,1],[1.002,.019,1.53],[1.002,-.035,1.53],[1.007,-.045,1],[1.013,-.059,1],[1.003,-.072,1],[.943,-.075,1],[0,-.075,1]);for(let o=0;o<r.length;o++){let[l,c,h]=r[o];for(let u=0;u<=288;u++){let d=ie*u/288,f=l+(h>1.2?.0053*Math.cos(96*d):0);if(n.push(f*Math.cos(d),f*Math.sin(d),c),e.push(h,d),u===288||o===r.length-1)continue;let v=o*289+u,g=v+288+1;t.push(v,g,g+1,v,g+1,v+1)}}let a=new ge;return a.setAttribute("position",new Xt(n,3)),a.setAttribute("cut",new Xt(e,2)),a.setIndex(t),a.computeVertexNormals(),a}var Pm=`
  uniform sampler2D pattern;
  float emboss(vec3 c){
    float base=dot(c,vec3(.412,.431,.157));
    return smoothstep(.046,.63,base)*.68+.32*c.r;
  }`,rb=`
  ${Pm}
  uniform vec3 lamp;
  attribute vec2 cut;
  varying vec2 st,edge;
  varying vec3 nrm,eye,across,up;
  void main(){
    st=position.xy*.5+.5;
    vec3 p=position;
    edge=cut;
    if(cut.x<.5){
      float h=emboss(textureLod(pattern,st,2.3).rgb);
      float rim=1.-smoothstep(.95,.997,length(position.xy));
      p.z+=rim*(.041*h-.009);
    }
    vec4 v=modelViewMatrix*vec4(p,1.);
    eye=-v.xyz;
    nrm=normalize(normalMatrix*normal);
    across=normalize(normalMatrix[0]);
    up=normalize(normalMatrix[1]);
    gl_Position=projectionMatrix*v;
  }`,ab=`
  ${Pm}
  uniform vec3 lamp;
  uniform float earned;
  uniform float arrival;
  varying vec2 st,edge;
  varying vec3 nrm,eye,across,up;
  float ridge(vec2 p){return emboss(texture2D(pattern,p,.36).rgb);}
  float sq(float a){return a*a;}
  void main(){
    vec3 v=normalize(eye);
    vec3 l=normalize(lamp);
    vec3 n=normalize(nrm);
    vec3 c=texture2D(pattern,st).rgb;
    float metal=smoothstep(.063,.51,c.r-c.b+.1*c.g);
    float bright=dot(c,vec3(.28,.60,.12));
    float spec=0.;
    vec2 r=st*2.-1.;
    float radius=length(r);
    float gloss=0.;
    if(edge.x<.43&&radius<1.001){
      vec2 stepUV=vec2(1.3/480.,0.);
      vec2 d=vec2(ridge(st+stepUV)-ridge(st-stepUV),
                  ridge(st+stepUV.yx)-ridge(st-stepUV.yx));
      vec3 thin=normalize(cross(across,up)+.116*(across*r.x+up*r.y));
      float raised=smoothstep(.831,.917,radius)*.36;
      n=normalize(thin-(across*d.x+up*d.y)*(.473+raised));
      float shine=max(0.,dot(n,normalize(l+v)));
      spec=(.39+.6*bright)*(.045*pow(shine,11.)+.56*pow(shine,138.));
      gloss=exp(-sq((r.y*.32+r.x*.74-arrival)*9.))*.39;
      float ambient=.736+.184*abs(n.z);
      c*=ambient+.184*max(0.,dot(l,n));
    }else{
      float phase=edge.y*96.;
      float grain=sin(phase)*smoothstep(1.06,1.37,edge.x);
      n=normalize(n+grain*.35*across);
      metal=1.;
      float diffuse=.38+.57*max(0.,dot(l,n))+.126*grain;
      c=vec3(1.,.665,.257)*diffuse;
      spec=.112+pow(max(0.,dot(n,normalize(l+v))),54.);
    }
    vec3 b=reflect(-v,n);
    float streak=exp(-sq((b.x-.214*b.y+.33+.39*l.x)*18.));
    streak+=.5*exp(-sq((b.y+b.x*.18-.65)*12.));
    float fresnel=pow(1.-min(1.,abs(dot(n,v))),4.);
    vec3 highlight=mix(vec3(.704,.878,1.),vec3(1.,.874,.571),metal);
    c+=highlight*(spec+streak*(.061+.16*metal)+gloss+.19*fresnel);
    vec3 pearl=vec3(.945,1.,1.05)*dot(c,vec3(.283,.554,.163));
    vec3 pewter=mix(pearl,c,.414)*.856;
    c=mix(pewter+vec3(.001,.026,.058),c,earned);
    c=min(c,vec3(.858))+.142*(1.-exp(-max(vec3(0.),c-.858)/.173));
    gl_FragColor=vec4(c,1.);
  }`,jc=class{constructor(t){let e=this.uniforms={pattern:{value:null},earned:{value:0},arrival:{value:-3},lamp:{value:new N}},i=new Jt({vertexShader:rb,fragmentShader:ab,uniforms:e,transparent:!0,side:Me,depthWrite:!0,depthTest:!0});i.forceSinglePass=!0,this.mesh=new Kt(sb(),i),this.mesh.renderOrder=14,this.mesh.visible=!1,this.mesh.frustumCulled=!1,t.add(this.mesh)}show(t,e,i,s,r){let{w:a,h:o,d:l}=t,c=e.slot;if(!c)return;let h=Math.min(c.w*a,c.h*o),u=a*c.x,d=o*c.y,f=this.uniforms,v=this.mesh,g=r?i:1.124;e.total+=s,e.inspect=Math.max(0,e.inspect-s),e.drag||(e.orbit=Ue(e.orbit,0,e.inspect>0?.247:3.3,s),e.lean=Ue(e.lean,0,e.inspect>0?.273:4.3,s)),e.yaw=Ue(e.yaw,e.orbit,18.3,s),e.roll=Ue(e.roll,e.lean,16.3,s),v.visible=!0,f.earned.value=Number(e.unlocked),f.pattern.value=t.images.get("die"+e.id),f.lamp.value.set(-.419+.21*Math.sin(g*1.334)+t.offset.x*.73,.462+.124*Math.cos(g*.8),1),f.arrival.value=r?-1.6+e.total*2.17:-2;let p=r?-.138*Math.exp(-e.total*6.2)+.097*Math.sin(g*.877)+t.offset.x*.158:0,m=64,x=1-m/l;v.position.set((u-.5*a)*x,(.5*o-d)*x,m),v.scale.setScalar(h*.438*x),v.lookAt(t.camera.position),v.rotateY(e.yaw+p),v.rotateX(e.roll+(r?.044*Math.sin(g*.671)-t.offset.y*.16:0)),v.rotateZ(.013*Math.sin(g*.498)),t.bg.subject.value.set(u/a,1-d/o,h*2.5,0);let _=e.unlocked?[1,.648,.166]:[.298,.798,1];t.auras.draw(u,d,h*.784,h*.831,_,.464);for(let y=0;y<32;y++){let w=.207*Math.sin(7.328*y)+.584,T=2.399963*y+.109*g,A=.5+.5*Math.sin(g*1.3+4.26*y),C=u+Math.cos(T)*h*w,M=d+Math.sin(T)*h*w,b=h*(y%6===2?.033:.0041)*(.51+A);t.auras.draw(C,M,b,b,_,F(.866*A),y%6===2?3:1,-T)}}};var ob=[[.664,.166,.379,223,36.75,1.087,352,[["tang",65,1.13,-.018,-.019],["tang",79,0,.023,0],["tang",59,1.74,.033,.016],["tang",44,3.52,-.007,-0],["tang",56,2.93,.02,.007]]],[.596,.731,.452,276,47.6,1.85,406,[["butterfly",68,0,-.042,-.019],["butterfly",55,1.61,-.022,.007],["butterfly",51,2.07,.034,-.021]]],[.579,.758,.524,185,29.4,4.986,307,[["anthias",50,0,.003,0],["anthias",57,1.12,-.038,.002],["anthias",44,.58,.045,.01],["anthias",34,2.06,.012,.008],["anthias",45,3.6,-.012,.007]]],[.615,.238,.481,159,30.19,1.887,749,[["sprat",47,0,.014,-0],["sprat",56,.5,-.023,0],["sprat",39,.17,.054,.019],["sprat",43,1.38,.026,0],["sprat",35,1.26,-.038,.022],["sprat",42,2.13,.011,.006]]],[.639,.466,.538,388,50.53,3.543,967,[["fusilier",61,.32,-.022,0],["fusilier",48,1.38,.01,.02],["fusilier",57,1.11,-.082,.019]]]];function Lm(n,t,e,i,s){let r=t<=e,a=0;for(let[o,l,c,h,u,d,f,v]of ob)for(let[g,p,m,x,_]of v){a++;let y=ie/u,w=n-m,T=d+y*w+.029*Math.sin(w*y*3.04),A=Math.max(.18,.34*c*t/h),C=h*Math.sin(T),M=-c*t*Math.sin(T)*y,b=h*Math.cos(T)*y,E=Math.hypot(M,b),L=-f+C-m*11,I=.71+.32*Math.cos(1.7*w+a*2.84),D=F(.5+.5*C/h),U=o+c*Math.cos(T)+_+.006*Math.sin(a+w*1.4),B=l+x+.026*Math.sin(T*2+a*.124)+.007*Math.sin(w*1.19+a*2.017)+.029*Math.cos(3.07*T+l);r&&(B=l<.5?B*.689:.375+B*.583);let G=F(1.17-Math.abs(U-.69)*.624),X=r?F(3.64*(B-.172))*F(4.66*(.772-B)):F((.563-U)*4.23)*F((B-.129)*9)*F((.811-B)*8),at=F(.167+.324*(1-D)+.23*X+.12*f/960),et=U*t-i.x*(96+L*.073),j=B*e+i.y*(45+L*.036),Lt=e*(.052*y*Math.cos(T*2+a*.124)+.0083*Math.cos(w*1.19+a*2.017)-.089*y*Math.sin(3.07*T+l)),mt=F(Math.atan2(b,Math.abs(M)),-1.567,1.567),kt=M<0?-1:1,Yt=n*(3.38+a%7*.231)+a*2.37,Z=F(Math.atan2(Lt,E),-.44,.44),K={key:g,dir:kt,x:et,y:j,pitch:Z,phase:Yt,vx:M,vy:Lt},vt=p*(.71+D*.36)*(r?.83:1);et<-vt||et>t+vt||s(K,vt,{individual:a,yaw:mt,z:L,order:1,haze:at,alpha:(1-X*.51)*G,roll:.031*Math.sin(Yt)+.117*F(Math.cos(T)*A,-1,1),motion:.52+.18*I})}}var lb=`
  uniform float clock;
  varying vec2 source;
  varying vec2 slope;
  const float TAU=6.28318531;
  void wave(inout vec3 h,vec2 k,float height,float phase,float speed){
    vec2 f=k*TAU;
    float az=dot(f,source)+phase+speed*clock;
    h.x+=height*sin(az);
    h.yz+=height*f*cos(az);
  }
  void main(){
    source=position.xy;
    vec3 sheet=vec3(0.);
    wave(sheet,vec2(2.,1.),.0052,2.71, .68);
    wave(sheet,vec2(0.,3.),.00428,.89,-.76);
    wave(sheet,vec2(4.,2.),.00248,4.36, .84);
    wave(sheet,vec2(3.,-5.),.00161,1.89,-1.13);
    wave(sheet,vec2(-6.,1.),.00129,1.43,1.25);
    wave(sheet,vec2(0.,7.),.00091,4.98,-1.39);
    wave(sheet,vec2(8.,6.),.00051,1.99,-1.71);
    wave(sheet,vec2(-4.,9.),.000375,3.11,1.81);
    wave(sheet,vec2(11.,3.),.000291,.57,-1.97);
    wave(sheet,vec2(-9.,-6.),.000239,1.75, 1.42);
    wave(sheet,vec2(5.,7.),.00039, .78, -1.579);
    slope=sheet.yz;
    vec3 normal=normalize(vec3(-sheet.yz,1.));
    vec3 incident=normalize(vec3(-.062,.021,-1.));
    vec3 ray=refract(incident,normal,.75018);
    vec2 ground=source+ray.xy*(.598+sheet.x)/-ray.z;
    gl_Position=vec4(ground*2.-1.,0.,1.);
  }
`,cb=`
  uniform float pixels;
  varying vec2 source;
  varying vec2 slope;
  void main(){
    vec2 dx=dFdx(source)*pixels,dy=dFdy(source)*pixels;
    float flux=abs(dx.x*dy.y-dx.y*dy.x);
    float e=min(flux*.177,.861);
    gl_FragColor=vec4(e,clamp(.5+slope,0.,1.)*e,1.);
  }
`,Jc=class{constructor(){this.scene=new cn,this.camera=new jn(-1,1,1,-1,.01,2),this.camera.position.z=1,this.shapes=[72,139,207].map(t=>new We(1.32,1.32,t,t).translate(.5,.5,0)),this.paint=new Jt({vertexShader:lb,fragmentShader:cb,uniforms:{clock:{value:0},pixels:{value:0}},side:Me,transparent:!0,depthTest:!1,depthWrite:!1,blending:Zi}),this.paint.forceSinglePass=!0,this.mesh=new Kt(this.shapes[1],this.paint),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.target=new qe(384,384,{depthBuffer:!1,stencilBuffer:!1,wrapS:Xn,wrapT:Xn,minFilter:ji,magFilter:Be,generateMipmaps:!0,type:gi}),this.texture=this.target.texture,this.texture.name="Refracted daylight",this.clear=new fe,this.last=-1}update(t,e,i=1){let s=[224,384,512][i],r=this.target.width!==s;if(!r&&e>=this.last&&e-this.last<(i===0?.058:.021))return;this.last=e,r&&this.target.setSize(s,s),this.mesh.geometry=this.shapes[i],this.paint.uniforms.clock.value=e,this.paint.uniforms.pixels.value=s;let a=t.getRenderTarget(),o=t.getClearColor(this.clear),l=t.getClearAlpha();t.setRenderTarget(this.target),t.setClearColor(0,1),t.render(this.scene,this.camera),t.setRenderTarget(a),t.setClearColor(o,l)}};var ho={sunfin:[[.293,.555,.64],[.308,.538,.662],[.324,.516,.681],[.347,.498,.698],[.372,.477,.708],[.398,.461,.698],[.424,.455,.675],[.442,.46,.645],[.455,.472,.603],[.462,.496,.567],[.464,.522,.535]],anthias:[[.201,.528,.565],[.211,.516,.586],[.227,.499,.618],[.245,.471,.639],[.263,.459,.648],[.282,.442,.657],[.304,.438,.648],[.323,.446,.627],[.337,.468,.601],[.345,.511,.569],[.347,.538,.548]],grouper:[[.341,.533,.576],[.36,.508,.655],[.399,.474,.727],[.433,.45,.773],[.48,.438,.763],[.516,.445,.735],[.545,.513,.701],[.552,.572,.648],[.554,.603,.626]],angler:[[.437,.611,.672],[.455,.566,.741],[.485,.527,.795],[.529,.482,.867],[.556,.486,.895],[.59,.504,.867],[.615,.567,.808],[.632,.611,.746],[.636,.678,.695]],tuna:[[.28,.525,.539],[.302,.505,.575],[.325,.48,.596],[.353,.469,.581],[.385,.465,.551],[.43,.463,.521],[.471,.466,.493],[.492,.474,.477]],tang:[[.218,.581,.601],[.236,.562,.634],[.253,.526,.669],[.282,.484,.651],[.306,.453,.63],[.334,.419,.603],[.356,.4,.55],[.368,.39,.469],[.37,.398,.408]],butterfly:[[.265,.605,.63],[.282,.586,.65],[.313,.542,.695],[.348,.507,.716],[.381,.475,.698],[.412,.481,.62],[.424,.54,.574]],clown:[[.269,.609,.646],[.292,.554,.713],[.329,.508,.782],[.369,.473,.812],[.408,.469,.819],[.438,.5,.797],[.456,.54,.73],[.465,.611,.662]],parrot:[[.297,.575,.601],[.318,.549,.636],[.351,.504,.674],[.383,.461,.695],[.414,.416,.687],[.448,.395,.633],[.468,.393,.583],[.482,.414,.487],[.484,.425,.436]],mahi:[[.201,.539,.565],[.216,.505,.606],[.235,.494,.626],[.258,.486,.576],[.288,.48,.544],[.314,.477,.515],[.346,.474,.488]],mackerel:[[.255,.44,.492],[.28,.421,.526],[.303,.413,.54],[.344,.413,.5],[.373,.417,.453],[.397,.422,.43]],fusilier:[[.269,.54,.587],[.285,.526,.607],[.302,.514,.624],[.33,.504,.61],[.358,.492,.574],[.389,.487,.535],[.404,.482,.495]],cuda:[[.283,.526,.545],[.301,.506,.602],[.322,.493,.623],[.344,.488,.58],[.383,.48,.539],[.425,.458,.47]]};function Dm(n,t,e){let i=n[0],s=n.at(-1);if(t<i[0]-.013||t>s[0]+.019)return[0,0,0];let r=n.findIndex(f=>f[0]>t),a=n[r<0?n.length-1:Math.max(0,r-1)],o=r<0?s:n[r],l=Math.max(0,Math.min(1,(t-a[0])/(o[0]-a[0]||1))),c=a[1]+(o[1]-a[1])*l,h=a[2]+(o[2]-a[2])*l,u=Math.min((t-i[0])*2.73,(s[0]-t)*3.5,e-c,h-e),d=(t-i[0])/(s[0]-i[0]);return[Math.min(.068,Math.max(-.068,u)),d,s[0]]}var hb={sprat:{upper:[.011,.54],lower:[.009,.592],hinge:[.032,.566],half:.019,depth:.03},anthias:{upper:[.015,.477],lower:[.012,.518],hinge:[.043,.506],half:.024,depth:.027},butterfly:{upper:[.011,.599],lower:[.011,.631],hinge:[.038,.615],half:.014,depth:.019},tang:{upper:[.014,.622],lower:[.012,.653],hinge:[.037,.634],half:.023,depth:.03},clown:{upper:[.009,.505],lower:[.009,.542],hinge:[.038,.526],half:.023,depth:.023},parrot:{upper:[.016,.561],lower:[.018,.633],hinge:[.05,.588],half:.026,depth:.039},hatchet:{upper:[.031,.484],lower:[.023,.563],hinge:[.064,.556],half:.019,depth:.034},mackerel:{upper:[.011,.509],lower:[.009,.596],hinge:[.046,.578],half:.028,depth:.027},mahi:{upper:[.012,.533],lower:[.009,.623],hinge:[.053,.594],half:.031,depth:.03},tuna:{upper:[.019,.523],lower:[.012,.608],hinge:[.068,.582],half:.037,depth:.045},viper:{upper:[.028,.375],lower:[.013,.811],hinge:[.097,.626],half:.036,depth:.046},emperor:{upper:[.013,.51],lower:[.01,.566],hinge:[.042,.53],half:.021,depth:.027},fusilier:{upper:[.014,.484],lower:[.008,.549],hinge:[.041,.522],half:.022,depth:.024},marlin:{upper:[.166,.572],lower:[.173,.646],hinge:[.23,.607],half:.028,depth:.068},lantern:{upper:[.052,.465],lower:[.041,.502],hinge:[.127,.489],half:.014,depth:.041},lion:{upper:[.046,.545],lower:[.047,.643],hinge:[.098,.606],half:.035,depth:.041},grouper:{upper:[.041,.413],lower:[.018,.609],hinge:[.115,.534],half:.057,depth:.091},cuda:{upper:[.036,.485],lower:[.019,.641],hinge:[.128,.568],half:.035,depth:.112},angler:{upper:[.119,.349],lower:[.058,.738],hinge:[.237,.575],half:.099,depth:.127}},ub={sunfin:[.132,.397,.0227],shark:[.1321,.386,.0123],grouper:[.137,.339,.0169],cuda:[.1692,.431,.0164],angler:[.288,.351,.029],sprat:[.0849,.537,.0277],anthias:[.0889,.444,.024],butterfly:[.148,.531,.033],tang:[.128,.4,.0207],clown:[.127,.432,.027],lantern:[.21,.5,.024],mahi:[.079,.541,.0142],tuna:[.112,.507,.0184],marlin:[.232,.58,.0121],fusilier:[.1153,.464,.029],emperor:[.149,.412,.026],parrot:[.144,.395,.0189],lion:[.147,.479,.0179],hatchet:[.133,.471,.041],viper:[.12,.424,.0258],mackerel:[.104,.493,.026]},Fm=n=>n*n*(3-2*n);function Nm(n,t,e,i){let{verts:s,uv:r,indices:a,attr:o,parts:l}=e;function c(p,m,x,_,y,w,T,A=0,C=0){s.push(p-.5,(.5-m)*t,x),r.push(p,1-m),o.push(0,0,y,C),l.push(_,w,T,A)}function h(p,m,x,_){let y=s.length/3;for(let w=0;w<=p;w++)for(let T=0;T<=m;T++){if(_(w/p,T/m),w===p||T===m)continue;let A=y+w*(m+1)+T,C=A+m+1;x?a.push(A,C,A+1,C,C+1,A+1):a.push(A,A+1,C,C,A+1,C+1)}}let u=hb[n],d=n==="shark",f=n==="sunfin";if(f||d){let p=function(m,x){let _=Math.abs(x),y=_*_;if(d){let A=m?.064+.111*y:.093+.082*y,C=m?.519-.027*Math.sin(Math.PI*y)+.032*y*y:.673-.122*y**1.28;return[A,C,.0625*x]}let w=m?.0205+.0845*y:.006+.099*y,T=m?.492+.068*y:.567-.007*y;return[w,T,.0502*x]};h(84,21,!0,(m,x)=>{let _=m*ie,y=Math.sin(_),[w,T,A]=p(Math.cos(_)>0,y),C=d?.218:.135,M=d?.569:.541,b=pt(C,w+.013,1-(1-x)**1.42),E=pt(M,T,x);c(b,E,x*A*(d?.94:1),1,Math.sign(y),m,x,d?1:0)}),h(84,18,!0,(m,x)=>{let _=m*ie,y=Math.cos(_)>0,w=Math.sin(_),[T,A,C]=p(y,w),M=d?.203:.132,b=d?.553:.539,E=b-(d?.113:.096)*Math.cos(_),L=pt(T+.011,M,x**1.19),I=pt(b+(A-b)*.947,E,x),D=i(M,E)*.915,U=pt(C*(d?.9:.975),Math.sign(w)*Math.min(D,(d?.084:.061)*Math.abs(w)**.54),Fm(x));c(L,I,U,6,Math.sign(w),m,x,y?1:-1)});for(let m of[!0,!1])h(64,18,!1,(x,_)=>{let y=x*2-1,[w,T,A]=p(m,y),C=Math.PI*(_-.5),M=1-Math.cos(C),b=1-Math.abs(y)**3,E=(d?.011:m?.017:.0172)*(.29+.71*b),I=w+(d?.005:m?.001:.006)+M*.012,D=T+((m?-1:1)+Math.sin(C))*E;c(I,D,A*(d?.94:1),5,Math.sign(y),x,_,m?1:-1)});if(d){h(96,24,!0,(m,x)=>{let _=m*ie,y=Math.sin(_),w=Math.cos(_),T=w>0,[A,C,M]=p(T,y),b=Math.abs(y)**3,E=.532-(T?.164:.186)*w,L=pt(A+.009,.221,x**1.29)-.016*Math.sin(Math.PI*x)*(1-b),I=pt(C-(T?.007:-.007)*(1-b),E,x**.84),D=T?.0018:.0081,U=pt(M*.94,.0978*y,x)+D*Math.sin(x*Math.PI)*y;c(L,I,U,7,Math.sign(y),m,x,T?1:-1)});for(let m of[!0,!1]){let x=m?13:11;for(let _=0;_<x;_++){let y=(_/(x-1)-.5)*1.726,[w,T,A]=p(m,y),C=w+.006,M=T+(m?-.0075:.009),b=(m?.048:.042)*(1-y*y*.444)*(.953+.14*Math.sin(_*2.28)),E=(m?.00529:.00485)*(1-.24*y*y)*(.981+.143*Math.cos(_*3.17));h(10,7,m,(L,I)=>{let D=L*ie,U=C+Math.cos(D)*E*(1-I)*.719+I*I*.0021,B=M+(m?1:-1)*I*b,G=.92*A+Math.sin(D)*E*(1-I**1.2)-y*I*.0027+.0016*I*Math.cos(_*1.67);c(U,B,G,4,Math.sign(y),I,Math.abs(y),m?1:-1)})}}}}else if(u){let{upper:p,lower:m,hinge:x,half:_,depth:y}=u;h(60,14,!0,(w,T)=>{let A=w*ie,C=Math.cos(A),M=Math.sin(A),b=C>0?p:m,E=pt(x[0],b[0],Math.abs(C)**1.48),L=pt(x[1],b[1],Math.abs(C)**.78),I=pt(E,x[0]+y*.73,(1-T)**1.16),D=pt(x[1],L,T);c(I,D,T*_*Math.sign(M)*Math.pow(Math.abs(M),.808),1,Math.sign(M),w,T,0)}),h(60,17,!0,(w,T)=>{let A=w*ie,C=Math.cos(A),M=Math.sin(A),b=C>0?p:m,E=pt(x[0],b[0],Math.abs(C)**1.48),L=pt(x[1],b[1],Math.abs(C)**.78),I=E-.004,D=x[0]+.053,U=pt(I,D,T**1.57),B=(x[1]-L)*.97,G=x[1]-B-(C>0?1:-1)*T*(C>0?.058:.053),X=_*Math.sign(M)*Math.pow(Math.abs(M),.808),at=(n==="grouper"?.761:.49)*Math.sqrt(Math.max(0,Math.sin(T*Math.PI))),et=X*(.986+at-.19*T);c(U,G,et,6.27,Math.sign(M),w,T,C>0?1:-1)})}if(d){let p=[[.388,.485],[.397,.496],[.406,.509],[.414,.517],[.422,.523],[.429,.53],[.438,.535],[.446,.54],[.456,.545],[.466,.551],[.476,.558],[.486,.564],[.497,.571],[.507,.576],[.519,.583],[.532,.59],[.546,.598],[.563,.604],[.583,.609],[.61,.61]];for(let m of[1,-1])for(let x of[1,-1])h(38,17,x===m,(_,y)=>{let w=Math.floor(19*_),T=_*19-w,A=X=>pt(p[w][X],p[Math.min(19,1+w)][X],T),C=pt(A(0)+8e-4,A(1)-8e-4,y),M=.62+.369*_,b=Math.pow(Math.max(0,Math.sin(y*Math.PI)),.543)*(1-_**1.35),E=.621+.026*y,L=.957-.007*m,I=pt(.381+.134*y,.582+.003*m,_)-.041*Math.sin(Math.PI*_)*(1-.794*y),D=pt(E,L,_)+(.04-.077*y)*Math.sin(_*3.14159)-(.012+.011*x)*b,U=i(.382+.119*y,E),B=pt(U-.01,.301,_**.78)+.024*Math.sin(_*2.76);c(I,D,m*(B+.0043*x*b),3.2,m,_,y,x);let G=r.length-2;r[G]=C,r[G+1]=1-M})}let v={lion:[.136,.486,.128,.042],parrot:[.073,.465,.105,.037],grouper:[.147,.683,.027,.026]}[n];if(v){let[p,m,x,_]=v;h(34,8,!0,(y,w)=>{let T=y*ie,A=x*Math.cos(T)*w,C=_*Math.sin(T)*w;c(p+.019*w*w,m+A,C,8,Math.sign(C),y,w)})}let g=ub[n];if(g){let[p,m,x]=g;for(let _ of[1,-1])h(48,11,_===1,(y,w)=>{let T=y*ie,A=w*Math.cos(T),C=w*Math.sin(T),M=Math.sqrt(Math.max(0,1-w*w)),b=p+A*x-x*(f?.062:.121)*M,E=m+C*x/t,L=x*(.017+M*(f?.318+.117*A:.407+.178*A));c(b,E,_*(i(b,E)+L),2,_,A,C,x,1)})}if(ho[n]){let p=ho[n],m=(x,_)=>{let y=x*(p.length-1),w=Math.floor(y),T=y-w,A=C=>p[F(w+C,0,p.length-1)][_];return pt(pt(A(0),A(1),T),pt(A(-1),A(2),.333+T*.334),.086)};for(let x of[1,-1])for(let _ of[1,-1])h(32,25,_===-x,(y,w)=>{let T=m(y,0),A=pt(m(y,1),m(y,2),w),C=i(T,A)+.0019+_*46e-5+.002*Fm(y);c(T,A,C*x,f||n==="anthias"?3:3.08,x,y,w,_)})}}var Kc={sunfin:[0,1e3,571,604,562,615,559,620,558,625,467,630,460,634,454,638,449,643,446,647,439,650,432,653,427,658,420,661,413,664,408,668,403,671,396,674,393,677,386,681,382,683,376,686,372,687,367,691,362,692,357,695,353,697,348,700,345,702,341,706,337,709,332,711,328,714,323,717,319,720,315,724,310,728,308,730,302,733,298,735,294,738,290,740,285,743,283,744,279,745,275,747,271,748,269,749,265,750,261,750,259,752,255,753,252,754,248,755,247,757,245,758,242,758,240,759,237,760,235,762,233,763,231,763,229,764,227,765,224,765,223,767,222,768,219,768,212,769,200,769,183,769,169,771,154,772,159,779,161,801,147,820,132,838,121,850,106,865,97,875,119,886,121,875,118,888,111,898,99,910,88,920,79,929,69,937,61,945,52,953,45,959,37,965,32,970,26,974,75,922,74,930,71,936,64,942,58,949,51,954,45,960,37,965,30,972,26,975,20,979,16,983,11,987,7,989,65,992,60,994,54,996,49,771,44,769,39,769,34,769,30,768,26,768,74,768,73,767,68,765,64,765,59,764,55,764,51,763,47,762,94,760,92,760,88,759,84,758,80,757,78,755,74,754,113,753,114,750,111,749,109,748,107,749,104,755,102,764,125,771,128,779,130,786,128,792,135,797,142,783,145,791,151,797,152,803,157,808,161,795,166,798,166,805,166,810,165,816,171,821,174,827,175,832,175,839,176,844,179,849,179,853,181,857,183,860,185,855,186,859,192,863,194,864,195,867,199,868,203,868,205,868,210,864,213,862,217,862,222,860,227,851,229,830,235,825,241,803,243,791,250,773,257,752,264,735,270,720,280,700,288,672,296,594,305,592,317,592,334,591,356,591,414,591,415,591,415,591,415,591,415,592,414,594,414,595,413,596,412,599,409,601,406,605,403,607,400,611,395,615,391,619,386,624,381,628,376,633,371,637,365,642,360,647,353,652,347,657,341,663,336,668,329,673,323,680,315,685,309,691,303,696,296,702,290,707,284,712,279,717,272,724,266,729,260,735,253,740,247,745,242,750,236,755,231,760,226,765,221,769,216,774,210,779,205,783,200,787,197,791,192,796,188,798,184,802,180,806,176,808,174,811,170,815,168,816,164,820,161,821,159,824,157,825,155,826,154,827,152,829,150,829,150,830,149,830,149,830,149,830,149,829,150,829,151,827,152,825,154,824,156,820,160,817,164,812,0,1e3],sprat:[0,1e3,520,627,493,650,475,672,462,690,444,708,431,721,417,734,408,743,395,752,386,761,377,766,368,775,359,779,355,783,346,788,342,788,337,788,333,792,328,792,324,797,319,801,315,801,315,806,310,806,306,810,306,810,301,815,301,815,301,815,297,819,297,819,297,819,297,819,297,819,297,819,297,819,297,819,297,819,297,819,292,846,283,873,261,904,230,926,203,944,172,962,145,975,118,984,92,797,69,792,51,788,33,788,20,783,47,779,342,779,346,788,350,806,350,837,355,859,359,886,359,913,364,931,368,944,373,958,377,900,382,850,386,815,391,792,395,766,400,739,404,699,408,694,417,685,422,681,426,676,431,672,435,667,440,663,444,663,449,663,449,672,440,681,435,694,422,708,408,725,395,739,382,757,359,775,346,788,328,810,310,828,292,842,279,859,261,873,252,886,239,895,234,904,234,908,0,1e3],anthias:[0,1e3,515,548,437,566,409,585,391,597,370,612,352,624,334,636,322,642,307,654,292,660,276,669,267,678,255,684,243,690,231,696,222,702,213,705,201,711,168,715,147,718,116,718,110,739,83,775,65,802,65,832,47,856,50,878,38,896,32,911,32,926,23,938,26,947,20,956,23,965,20,974,14,980,23,986,20,702,32,702,29,702,26,721,26,739,35,757,32,763,35,778,35,790,32,781,35,790,38,799,41,805,44,805,47,808,53,808,59,808,62,808,65,808,71,808,77,805,83,805,89,799,98,793,107,787,119,778,131,766,153,573,165,588,183,600,216,615,319,633,307,651,292,666,276,684,261,699,243,718,228,733,216,748,198,766,186,781,174,796,159,811,147,826,134,841,125,853,113,869,104,884,95,896,86,905,77,917,71,926,65,935,62,941,59,947,56,950,56,68,56,65,59,62,0,1e3,0,1e3],butterfly:[0,1e3,589,644,582,650,575,655,566,662,555,666,541,673,521,682,500,689,475,698,450,710,427,719,400,728,377,735,352,744,329,753,313,760,295,771,281,778,268,787,254,794,243,801,231,808,174,814,177,819,133,826,104,828,131,833,104,844,79,860,106,874,83,885,60,899,42,908,79,919,60,931,44,940,31,949,19,956,49,962,35,972,26,976,15,981,47,985,35,874,26,887,17,896,10,905,38,899,28,908,22,917,17,924,38,933,31,937,26,933,19,940,42,944,35,953,31,958,28,962,40,958,38,965,40,967,47,969,56,969,58,969,63,967,69,967,74,965,81,960,88,956,95,951,104,944,108,940,117,931,129,921,136,912,147,899,161,883,174,862,192,835,213,666,252,678,445,689,436,700,427,714,418,723,411,737,402,748,393,760,382,771,375,780,363,789,354,794,345,764,336,705,329,650,327,541,0,1e3],tang:[0,1e3,587,626,569,676,548,684,517,689,480,699,436,710,379,725,340,741,314,757,293,775,275,790,259,803,243,816,228,829,215,840,204,850,191,858,181,866,171,874,158,882,142,887,129,892,116,897,105,900,92,905,85,913,74,926,66,936,59,947,53,954,46,962,40,970,35,975,30,980,27,986,22,991,17,991,14,913,12,918,12,923,9,931,9,936,9,941,9,947,9,949,9,952,12,954,12,957,14,960,17,960,20,960,22,960,27,957,30,954,33,954,38,952,43,949,48,947,53,944,59,939,66,931,72,926,79,918,90,910,98,900,105,889,118,876,129,866,145,853,160,837,178,819,197,801,217,783,246,759,275,730,306,694,358,629,418,639,408,652,397,665,382,681,368,694,355,707,340,720,327,733,311,746,301,757,288,767,275,777,264,785,254,796,243,801,233,809,228,814,220,819,215,819,215,230,0,1e3],clown:[0,1e3,483,593,456,617,431,641,407,655,375,673,351,684,337,698,332,708,324,722,313,733,305,743,294,751,286,757,276,765,267,770,259,773,251,778,241,784,233,789,224,792,219,797,211,800,206,805,200,808,195,810,190,867,181,899,165,910,125,926,103,934,71,945,69,964,58,974,39,980,31,988,28,991,23,993,12,991,12,985,17,977,17,961,12,929,17,784,28,778,34,778,47,776,63,776,69,778,109,792,144,808,190,794,195,802,190,816,187,832,187,835,181,848,179,862,168,872,160,875,155,883,152,888,149,891,147,894,149,891,152,894,152,891,157,886,165,880,173,872,184,864,198,848,222,824,407,671,405,676,399,684,394,695,388,703,383,714,375,727,364,741,353,754,345,765,335,776,327,784,316,794,310,800,305,802,302,802,300,802,302,797,305,789,310,778,321,765,337,741,356,711,388,673,431,620,0,1e3],lantern:[0,1e3,476,498,467,493,467,493,463,502,463,502,463,507,458,511,458,515,458,520,454,529,450,533,450,546,445,555,441,564,432,581,428,594,419,612,414,625,406,643,401,656,397,664,388,678,384,691,379,700,371,704,366,713,362,721,353,726,353,735,349,739,344,743,340,752,336,752,331,787,331,831,327,871,322,901,322,932,318,958,318,976,314,770,314,770,314,770,309,770,309,770,305,770,305,770,305,765,300,765,296,765,287,765,270,761,235,761,200,761,169,774,138,814,112,853,90,884,68,914,46,936,33,958,20,971,15,704,353,700,357,691,362,686,371,682,375,678,384,691,388,704,397,726,397,743,388,757,379,761,366,682,375,629,450,625,454,625,463,625,463,629,458,643,450,656,436,678,419,700,401,721,384,743,362,770,344,796,322,822,309,840,296,857,279,879,265,897,257,906,252,923,248,932,243,257,0,1e3],mahi:[0,1e3,535,646,469,669,413,687,369,702,346,713,324,724,306,735,291,743,280,750,272,754,261,761,239,765,209,769,183,769,157,772,135,772,109,776,87,776,72,776,57,772,43,776,31,802,24,831,17,857,13,880,13,902,13,920,20,939,24,954,31,969,43,980,54,991,65,757,72,754,83,754,94,754,102,750,109,750,117,746,124,746,135,743,146,739,154,739,165,735,176,735,183,735,194,735,206,750,213,769,220,783,228,806,235,820,239,835,246,780,250,761,257,746,265,739,272,728,276,717,283,706,291,698,294,687,302,676,306,669,313,657,317,650,324,643,331,635,339,624,346,617,354,609,361,598,372,591,380,580,391,569,413,539,435,543,428,554,413,572,387,598,365,624,339,650,313,676,291,702,265,728,243,754,220,776,198,802,180,820,157,843,139,865,120,883,106,902,91,917,76,928,65,935,61,69,0,1e3],tuna:[0,1e3,599,627,500,642,485,658,472,670,460,683,444,695,432,707,420,717,407,729,398,735,385,745,373,754,361,763,351,769,342,776,330,782,324,788,314,794,305,797,299,803,289,807,283,810,277,813,271,816,265,819,259,822,252,825,249,828,243,831,237,841,234,875,200,906,163,933,119,955,82,974,51,986,26,837,29,837,70,834,101,834,116,834,132,831,141,831,150,828,163,825,169,822,178,819,190,816,203,813,212,810,228,803,240,800,231,794,215,788,197,782,181,776,163,772,147,776,135,788,122,803,110,822,101,834,94,847,91,862,348,875,354,884,342,893,376,899,385,906,376,909,395,639,392,652,429,621,429,618,416,636,457,593,454,596,460,599,481,571,469,587,494,562,494,562,497,559,485,571,463,593,429,633,385,676,345,714,314,748,280,782,252,810,228,834,206,859,184,881,172,896,159,909,153,918,0,1e3],cuda:[0,1e3,650,697,448,707,420,711,415,711,415,716,406,716,401,721,392,721,383,721,373,725,369,725,359,725,350,725,340,725,331,725,322,730,308,730,303,735,293,739,284,739,279,739,270,744,265,744,256,744,251,744,246,749,242,749,232,754,228,754,223,754,223,758,223,758,218,763,218,768,214,815,214,862,209,899,195,932,167,955,134,960,120,763,92,763,82,763,77,763,82,758,87,758,115,758,115,754,157,754,195,754,228,749,228,749,232,744,237,744,237,739,242,735,242,735,246,730,246,725,246,721,242,716,218,711,190,711,162,716,134,735,110,763,87,791,63,819,54,838,45,862,190,880,256,899,289,904,340,692,345,622,350,617,359,613,364,608,369,603,373,599,378,599,378,599,369,608,350,631,322,660,293,688,256,721,223,754,190,791,162,819,134,852,101,880,73,908,54,932,35,951,26,969,12,979,0,1e3],grouper:[0,1e3,586,645,581,662,374,668,366,674,346,682,335,691,326,696,318,702,309,708,298,713,287,719,278,727,270,733,261,739,253,742,244,742,233,742,225,744,216,744,208,747,199,750,194,753,185,758,179,764,171,767,165,773,160,775,154,781,148,784,143,787,140,790,134,792,131,838,126,880,97,908,75,919,83,928,61,917,38,928,58,948,41,965,24,979,41,987,24,990,44,965,41,801,24,795,47,795,44,792,30,790,52,787,52,784,41,778,69,775,64,767,52,761,86,756,78,750,103,753,97,775,120,795,112,809,109,795,100,806,92,818,89,838,89,855,89,869,95,880,100,883,106,886,120,880,131,871,148,855,168,835,194,795,233,586,377,589,366,600,349,617,332,631,318,648,301,662,287,677,273,688,258,702,244,713,230,725,222,733,210,742,205,747,196,750,196,747,196,725,213,696,261,651,335,572,0,1e3],marlin:[0,1e3,0,1e3,0,1e3,0,1e3,559,562,559,562,559,565,559,565,559,568,559,568,559,570,559,573,559,576,559,579,559,579,559,631,556,636,556,642,553,648,550,657,547,662,542,671,536,680,527,685,522,691,510,700,499,705,487,711,476,714,464,717,424,723,323,726,254,728,194,757,154,789,114,818,102,835,105,858,119,878,128,895,134,912,148,907,148,740,154,737,154,737,145,737,142,737,139,734,131,734,125,731,122,731,111,731,96,728,93,728,85,726,70,726,65,726,53,723,39,723,36,726,30,731,22,757,36,786,42,809,53,832,53,849,82,751,85,703,111,697,116,694,162,691,171,688,231,685,234,688,283,703,395,714,553,694,565,680,585,671,602,659,602,659,596,668,573,691,547,720,513,754,481,786,453,818,427,841,401,866,378,889,358,912,338,930,323,947,306,961,295,976,286,984,277,990,272,280,0,1e3],shark:[0,1e3,386,399,379,425,374,440,371,455,366,463,364,471,361,486,356,499,353,506,351,509,348,514,346,534,343,532,341,537,338,527,335,534,333,534,330,693,328,700,325,705,323,710,320,713,318,716,315,716,313,716,310,718,310,718,307,718,305,716,302,716,300,716,300,713,297,713,295,713,292,710,290,710,287,710,284,713,282,713,279,713,277,713,277,713,274,713,272,713,269,713,267,713,267,713,264,713,261,713,259,710,259,710,256,710,254,838,254,894,251,920,249,935,249,943,246,948,244,948,244,930,241,904,241,881,239,858,239,838,236,820,236,805,233,790,233,777,233,764,231,756,231,749,231,739,228,728,228,718,228,716,228,716,226,718,226,718,226,718,226,718,226,718,226,718,223,718,221,718,216,728,210,739,203,751,190,761,177,774,162,784,147,795,136,802,124,815,108,825,98,835,85,846,75,856,65,866,55,874,47,881,40,892,32,899,27,907,22,917,19,922,14,930,11,938,9,945,9,950,223,955,246,963,259,968,272,973,282,978,284,983,287,986,290,989,292,991,295,991,297,659,300,654,302,652,305,647,310,644,313,639,315,634,320,629,323,624,325,621,328,616,330,616,335,614,338,614,343,616,346,621,348,626,353,629,356,634,361,636,364,642,366,647,371,647,369,568,364,568,356,565,353,565,348,573,346,578,371,583,389,588,402,591,407,555,409,545,412,542,417,540,420,537,422,537,425,534,427,532,432,532,435,532,438,532,440,532,438,537,435,545,430,555,422,570,412,585,399,601,389,614,376,631,366,647,351,662,341,675,328,690,315,705,305,718,292,728,282,741,272,751,264,759,254,769,246,774,239,779,228,784,221,790,213,792,205,790,198,320,193,297,188,284,182,269,180,236,177,213,180,185,0,1e3],fusilier:[0,1e3,484,567,462,582,444,600,429,614,411,632,397,643,382,658,371,668,353,683,342,694,332,705,317,716,306,723,295,734,284,741,274,748,266,755,255,763,248,766,237,777,230,781,223,788,216,792,212,795,205,803,201,806,197,810,194,813,187,835,187,853,183,875,179,897,176,915,176,929,172,947,172,958,168,969,158,976,143,987,125,824,107,821,89,821,78,821,60,817,53,817,34,813,31,810,20,810,20,806,31,803,38,799,49,795,71,799,82,813,92,832,107,842,121,846,132,857,147,871,158,879,172,889,179,893,190,871,205,839,216,817,230,792,241,774,255,752,270,734,288,705,303,690,321,665,335,643,357,625,382,578,411,574,415,574,411,582,397,596,382,614,361,632,342,650,321,672,299,694,277,716,259,737,234,759,212,781,190,799,172,817,150,835,132,850,118,864,103,875,92,882,85,889,85,889,0,1e3],emperor:[0,1e3,543,587,494,604,484,616,474,630,460,648,448,667,426,684,401,701,370,711,345,723,328,740,313,752,289,765,267,777,245,787,226,796,209,806,194,816,179,823,165,830,152,838,143,843,130,850,118,857,106,862,99,867,91,882,84,891,77,901,72,911,62,921,57,928,52,938,50,943,45,950,43,955,38,962,33,965,30,970,28,974,26,977,23,979,21,984,18,987,18,989,16,991,13,904,11,906,11,909,11,916,11,921,9,926,9,928,9,935,9,938,9,940,9,938,9,943,9,943,9,943,9,943,9,943,11,945,11,943,11,943,11,943,13,943,13,940,13,938,16,935,16,933,18,928,21,923,23,918,26,913,28,906,30,901,35,891,38,884,43,872,45,862,50,848,57,830,67,813,77,789,89,738,104,618,126,635,287,648,274,660,262,670,252,674,245,670,243,643,248,609,279,567,348,509,0,1e3],parrot:[0,1e3,451,599,414,654,396,678,375,699,357,712,307,720,257,728,228,733,207,741,186,749,170,757,159,762,149,770,141,775,136,780,136,786,133,788,136,793,138,799,141,804,149,809,154,814,164,817,175,822,178,825,175,830,170,833,164,836,159,841,151,843,149,862,141,883,120,901,107,917,91,933,75,946,64,954,51,964,43,972,36,980,28,986,25,986,22,988,17,991,17,991,14,991,12,833,12,828,9,825,9,822,12,822,12,838,12,859,17,870,20,883,22,896,25,901,28,909,30,914,36,914,41,914,43,917,49,917,57,912,59,909,64,904,70,896,75,888,80,880,91,870,99,859,107,846,114,836,122,820,138,804,149,791,162,772,175,757,191,741,209,725,233,651,338,664,328,678,314,691,304,701,291,717,280,728,270,738,259,749,251,757,243,764,238,772,233,775,230,778,228,778,230,772,241,649,0,1e3],lion:[0,1e3,0,1e3,597,601,589,616,563,693,348,719,344,662,340,660,346,664,356,705,372,693,399,719,415,756,261,735,263,687,277,687,311,689,322,691,157,717,175,715,190,825,291,869,309,879,171,883,92,904,52,916,76,835,297,861,289,894,240,916,210,930,177,942,147,894,115,910,90,928,70,944,48,956,31,971,19,979,163,910,141,922,123,936,104,944,90,952,72,960,56,971,46,973,33,979,25,985,15,989,94,991,80,922,70,920,60,926,50,932,40,936,113,940,104,946,96,948,90,816,84,825,78,833,72,845,70,851,68,859,70,865,72,871,161,875,157,875,153,869,151,857,151,847,186,839,186,823,184,810,186,788,188,656,192,668,200,685,212,699,297,713,313,723,470,739,461,747,455,756,447,764,437,768,429,770,423,770,417,766,415,758,411,749,413,741,415,725,425,701,439,683,463,630,500,573,0,1e3],hatchet:[0,1e3,544,584,546,603,466,629,452,647,438,664,426,685,414,699,404,718,395,728,386,739,376,749,369,758,362,770,353,784,346,796,336,808,329,820,320,831,313,843,303,853,294,862,287,874,279,883,270,893,263,902,256,909,246,919,242,923,235,930,228,935,221,938,213,940,206,942,202,945,195,947,188,947,180,949,173,949,169,949,162,949,157,949,154,947,145,947,133,945,117,940,103,938,88,938,74,945,63,954,65,966,39,975,29,982,22,985,39,985,44,966,58,942,67,909,112,888,121,867,140,848,223,836,379,820,386,801,390,789,390,763,390,754,388,732,386,723,386,716,390,706,400,692,404,680,404,654,419,614,489,614,492,612,492,617,489,619,482,624,478,629,471,633,463,638,454,645,445,650,438,654,428,664,419,669,409,676,402,683,404,690,402,697,379,702,383,709,369,711,362,711,374,718,702,706,0,1e3],angler:[0,1e3,133,205,116,222,107,783,92,802,68,819,49,841,32,857,23,872,16,886,11,900,8,910,8,915,11,922,13,929,18,941,25,953,35,941,42,941,54,941,66,944,80,946,92,953,109,956,126,963,143,970,159,977,174,992,188,987,198,984,210,984,217,984,219,984,219,982,217,980,215,977,212,982,212,987,210,987,210,984,207,989,207,975,207,963,207,956,207,953,200,953,195,944,207,944,215,936,212,936,219,939,222,917,219,915,212,903,203,898,186,893,169,886,147,881,128,848,109,850,145,857,126,869,109,884,95,898,143,912,131,898,116,912,167,920,152,896,157,905,195,920,193,929,231,891,236,848,270,848,275,809,323,821,474,670,469,680,459,694,447,711,433,730,416,752,397,769,380,785,368,797,351,809,342,821,330,831,323,841,315,848,313,850,320,824,337,812,347,771,382,673,433,661,517,582,0,1e3],viper:[0,1e3,764,872,483,890,405,894,335,916,327,881,318,872,314,868,310,859,310,855,305,851,301,842,301,838,301,833,301,829,301,829,305,825,301,816,301,807,301,807,301,807,301,803,301,807,301,812,297,859,297,838,297,799,297,790,297,790,297,786,297,781,297,781,297,781,297,777,297,773,297,773,297,773,297,773,297,768,301,768,301,768,301,768,301,768,301,764,292,764,266,764,232,760,206,760,167,760,292,760,305,790,314,790,314,833,327,786,180,755,162,924,353,738,357,729,357,725,361,721,366,721,370,716,374,716,379,712,383,708,387,708,392,703,396,699,400,699,396,703,383,725,387,738,366,734,392,703,431,682,439,665,444,660,448,656,452,656,452,652,457,652,452,656,444,669,426,686,405,712,379,738,361,760,340,786,348,807,292,829,275,846,292,868,253,890,236,894,370,387,0,1e3,0,1e3,0,1e3,0,1e3],mackerel:[0,1e3,507,616,487,633,470,650,453,663,440,676,427,689,414,699,404,709,394,719,380,726,370,736,357,743,347,749,337,752,331,759,321,766,311,769,304,772,297,776,291,782,284,782,277,789,271,789,264,792,261,796,257,799,254,799,248,802,244,806,244,832,241,869,238,895,231,922,204,949,168,972,141,985,108,816,78,816,55,816,28,816,18,816,51,816,98,816,138,812,161,812,188,809,204,809,228,806,244,802,248,799,251,792,254,789,257,786,257,782,241,779,221,772,201,769,181,766,161,769,148,789,171,812,228,836,244,852,274,875,284,892,304,889,337,746,337,719,334,676,364,676,357,679,380,650,394,643,387,650,417,616,424,616,420,623,450,593,450,596,467,583,470,573,480,570,473,583,453,606,434,630,407,656,377,686,350,716,321,746,301,769,277,792,254,819,234,839,218,855,204,869,198,882,191,889,0,1e3]},Um={sunfin:.452,sprat:.311544,anthias:.4361,butterfly:.678516,tang:.537815,clown:.525424,lantern:.3,mahi:.353403,tuna:.428382,cuda:.279895,grouper:.45974,marlin:.458498,shark:.509753,fusilier:.377565,emperor:.558583,parrot:.507343,lion:.694366,hatchet:.586445,angler:.551587,viper:.303548,mackerel:.395013};var zm=`
float membrane(){
  if(shark>.5)return 0.;
  if(part.x>2.5)return smoothstep(.12,.88,part.y);
  float tail=smoothstep(.812,.938,st.x);
  float limb=smoothstep(.021,.883,fin);
  return max(limb,tail);
}
float glancing(float x){return x*x;}
vec3 skinDetail(vec3 albedo, vec3 N,vec3 V,vec3 L,vec3 sky,
  vec3 reflected,vec2 refraction,float trans,float illum,inout float opacity){
  vec2 pixel=1./vec2(textureSize(coat,0));
  vec3 Y=vec3(.291,.588,.121);
  vec3 m=texture2D(coat,st).rgb;
  vec3 l=texture2D(coat,st-vec2(pixel.x*1.38,0.)).rgb;
  vec3 r=texture2D(coat,st+vec2(pixel.x*1.38,0.)).rgb;
  vec3 top=texture2D(coat,st+vec2(0.,pixel.y*1.24)).rgb;
  vec3 low=texture2D(coat,st-vec2(0.,pixel.y*1.24)).rgb;
  float micro=clamp(dot(m-.25*(l+r+top+low),Y),-.152,.129);
  float incidence=max(0.,dot(N,L));
  float facing=clamp(dot(N,V),0.,1.);
  vec3 snell=normalize(vec3(refraction*.33,1.));
  vec3 light=normalize(L+vec3(snell.x,.013,snell.y));
  vec3 sunspot=normalize(light+V);
  float wet=pow(max(0.,dot(N,sunspot)),92.);
  float thin=smoothstep(.06,.55,trans);
  // The red trout's fin margins have a narrow blue structural band. Vary its
  // visibility with the angle to the surface, leaving the blue ocelli alone.
  float pigment=smoothstep(.029,.231,m.b-m.r)*smoothstep(.37,.724,m.g)*thin;
  if(hero>.5&&skin<.5){
    float tint=.49+.31*(1.-incidence);
    vec3 margin=mix(vec3(.486,.254,.12),albedo*.74+.045,.47);
    albedo=mix(albedo,margin,pigment*tint);
  }
  vec3 c=albedo;
  if(trans>.0){
    float strut=smoothstep(-.017,.067,micro);
    // Ray struts are opaque. The tissue between them becomes thin and
    // transmits light from behind when unfurled broadside to the camera.
    float veil=trans*(.58+.42*facing)*(.86-.53*strut);
    float scatter=pow(max(0.,dot(-N,light)),.6);
    float back=.24+.29*incidence+.37*scatter;
    c*=1.-trans*(.117-.079*strut);
    c+=trans*back*(.026+.049*strut)*sky;
    vec3 transmission=albedo*vec3(.109,.048,.033)+sky*.052;
    c+=transmission*veil*(.72+illum*.42);
    c+=(.084*.5+.084*back)*trans*reflected;
    opacity*=1.-closeView*veil*(.293+pigment*.46);
    if(part.x>2.5)c*=.762+.224*smoothstep(.0,.46,part.y);
  }
  // The scales' long facets form a broken ribbon under the surface. Use a
  // curved reflection lobe modulated by the individual raised scale edges.
  float ribbon=smoothstep(.152,.356,st.x)*(1.-smoothstep(.673,.87,st.x));
  float plates=(1.-thin)*(shark>.5?.13:1.)*(part.x>2.5?.0:1.);
  float rail=.385+.177*refraction.x+.063*sin(12.56*st.x+refraction.y);
  float sun=exp(-glancing((N.y-rail)*12.9));
  float glint=smoothstep(.014,.079,micro)*sun;
  vec3 opal=.71+.22*cos(vec3(0.,1.62,3.45)+facing*8.3+5.3*N.y+5.1*refraction.x);
  c+=plates*ribbon*opal*sky*glint*illum*(.219+.112*incidence);
  c+=wet*sky*illum*(.034+.082*thin);
  c+=albedo*micro*(.23+.17*plates);
  c*=1.+(incidence-.5)*(.097+.059*plates);
  c+=sky*plates*ribbon*pow(1.-facing,3.)*.071*incidence;
  return c;
}
`;function Om(n,t,e,i,s=!1){let r=Number.isFinite(n)&&n>0,a=r?n*2.3999632297:0,o=Math.sin(a*1.613),l=Math.sin(a),c=Math.sin(a*1.1618),h=Math.sin(a*1.49),u=.5+.5*Math.sin(e*(3.1+o*.46)+a*2.218),d=r?Math.sin(i*.761+a+1.17*o):0,f=t==="angler",v=f?.735+.186*Math.sin(e*(2.76+.85*o)+a*1.22)+.079*Math.cos(e*1.27+a):0,g=s?.42:1;return{pulse:u,lamp:v,warmth:l*g,reflectance:c*g,angle:r?.112*o+.063*Math.sin(i*.58+a):0,roll:r?.128*h+.064*Math.sin(i*.378+a*.77):0,fin:r?.54*d+.46*h:0,gape:r?f?-.33+.27*u+.084*o:(u-.59)*.17:0,motion:r?1+.124*l:1}}var db={fusilier:[.13,[53,40,33,28,23,20,18,17,17,18,20,22,24,28,34,39,41],[55,64,70,75,78,81,83,84,84,83,81,78,73,68,61,56,55]],emperor:[.148,[48,46,34,24,16,11,8,6,5,5,7,9,13,18,23,30,39,44],[53,65,73,79,83,85,86,86,86,85,85,82,80,78,72,66,61,56]],parrot:[.217,[52,35,18,13,13,17,16,15,14,14,15,17,21,25,29,32,34,36],[57,72,75,78,81,83,84,85,86,85,83,79,75,70,66,63,59,58]],lion:[.15,[60,52,47,41,37,35,33,33,34,34,36,39,42,46,49,51,53],[62,68,70,71,72,72,72,72,71,70,69,67,65,63,62,61,61]],hatchet:[.111,[55,43,38,34,30,26,23,19,16,18,23,29,35,39,42,47,49],[57,67,74,80,85,90,94,95,95,95,93,87,80,72,66,60,59]],angler:[.262,[72,52,38,31,27,24,21,21,20,20,21,23,27,32,38,44,46],[76,83,90,94,95,97,99,98,99,96,94,90,84,79,72,68,64]],viper:[.125,[82,31,30,30,30,29,29,29,29,29,30,31,36,37,39,41,45,46],[86,94,85,83,81,80,79,78,77,77,76,75,73,71,69,68,66,65]],mackerel:[.169,[59,43,37,32,29,26,24,23,23,23,24,25,27,29,33,39,45,47],[61,68,73,76,78,80,82,82,82,82,80,79,77,74,71,65,59,57]],sunfin:[.162,[53,42,35,29,24,22,20,19,19,21,24,28,32,37,41,42,43,44],[59,66,70,74,76,77,77,77,77,77,75,73,69,64,59,58,57,56]],sprat:[.119,[57,44,38,34,32,30,29,29,29,30,31,34,35,37,39,42,44,45],[62,71,76,79,80,81,82,83,82,81,80,79,77,74,71,68,66,65]],butterfly:[.125,[62,55,45,33,25,20,15,12,10,9,9,10,12,15,23,31,40,44],[64,67,71,75,80,83,86,88,89,89,89,88,86,83,78,72,65,62]],tang:[.132,[61,47,30,22,17,13,11,10,9,10,12,15,20,26,33,41,45],[63,70,78,84,88,91,92,92,92,91,89,84,78,74,67,62,59]],anthias:[.137,[51,36,29,23,20,18,17,17,18,20,23,26,30,34,38,39],[54,61,66,70,72,72,72,71,69,67,64,61,58,56,55,55]],cuda:[.111,[65,41,37,33,28,24,22,21,20,20,21,22,24,26,29,32,36,38],[68,72,73,73,75,75,76,76,77,77,76,75,73,70,67,64,61,60]],tuna:[.205,[60,45,39,34,29,26,24,22,20,19,20,22,27,32,38,43,46,50],[62,69,74,78,81,82,84,84,84,83,82,79,75,71,66,62,60,56]],shark:[.195,[37,35,32,30,28,26,24,23,22,22,23,26,29,32,36,39,42,43],[39,51,71,72,71,71,71,72,72,71,70,69,66,63,60,57,54,53]],grouper:[.225,[57,34,29,25,21,17,15,14,14,15,17,20,23,28,34,37,39],[63,69,72,74,75,77,79,80,80,80,79,78,75,70,64,60,58]],lantern:[.098,[49,46,45,43,40,37,34,33,31,30,29,30,31,34,37,41,45,47],[50,50,53,58,66,71,74,76,77,77,77,76,74,70,68,66,63,61]],marlin:[.133,[56,56,56,56,55,51,46,43,41,41,42,44,47,50,53,55,58,59],[57,57,57,63,66,70,72,73,74,74,74,73,72,71,70,69,67,66]],clown:[.169,[54,36,31,26,22,19,17,16,16,17,20,24,28,33,38,42,43],[57,68,74,77,79,81,81,81,80,78,76,74,71,67,63,61,60]],mahi:[.162,[61,34,27,23,20,19,20,22,24,26,28,30,33,36,40,43,45],[63,72,76,77,78,78,77,76,75,74,72,69,65,61,57,54,53]]};function uo(n,t){let e=t*20,i=Math.floor(e),s=e-i,r=h=>n[F(h,0,n.length-1)]*.01,a=r(i-1),o=r(i),l=r(i+1),c=r(i+2);return o+.5*s*(l-a+s*(2*a-5*o+4*l-c+s*(3*(o-l)+c-a)))}function fb(n,t,e){let[i,s,r]=db[n],a=n==="sunfin",o=e?a?172:128:42,l=e?48:12,c=e?12:4,h=[],u=[],d=[],f=[],v=[],g=l+c*2+1,p=Kc[n],m=e&&!a&&n!=="anthias"?ho[n]:null,x={sunfin:.004,shark:.006,grouper:.006,angler:0,lion:.015,viper:.009,marlin:.05,lantern:.013,parrot:.009,hatchet:.01}[n]??.011;function _(A){let C=Math.max(x,A)*(p.length/2-1),M=2*Math.floor(C),b=C-M*.5,E=Mt=>pt(p[M+Mt],p[M+2+Mt]??p[M+Mt],b)*.001,L=E(0),I=E(1),D=Math.min((I-L)*.075,e?.006:.015),U=x>0&&A<(a||n==="shark"||n==="grouper"?.137:n==="lion"?.039:n==="marlin"?.104:.066),B=n==="shark"&&A<.416,G=L+.0015+(1-F(A/.084))*.0013,X=.392+.324*Math.sqrt(1-(1-F(A/.106))**3),at=n==="shark"&&A>.388&&A<.698,et=F((A-.388)/.035)*F((.698-A)/.048),j=pt(G,Math.max(G,uo(s,A)-.004),et),Lt=at?j:B?G:a&&A<.021?.467:U?L+D:F(uo(s,A),L+D,I-D),mt=B?A<.126?X:Math.min(.71,I-.0011):U?I-D:F(uo(r,A),Lt+2e-4,I-D);n==="lion"&&A<.14&&(Lt=.592-.2*F((A-.025)/.115),mt=.612+.09*F((A-.019)/.044));let kt=(Lt+mt)*.5;if(x>0&&!a&&n!=="shark"&&A<x*1.25){let Mt=F(A/(x*1.25)),ae=.27+.73*Math.sqrt(Mt*(2-Mt));Lt=pt(kt,Lt,ae),mt=pt(kt,mt,ae)}let Yt=F(A/((s.length-1)*.05)),Z=F((s.length*.05-A)*15),K=i*.5*Math.pow(Math.max(1e-4,Math.sin(Math.PI*Math.pow(Yt,.73))),.64)*Z,vt=n==="shark"?1+.027*(1-F((A-.138)/.183)):1,It=A===0?0:Math.min(K*vt,(mt-Lt)*t*.59);return{top:Lt,bottom:mt,center:kt,radius:It,dorsal:at?L:Lt}}function y(A,C,M){if(!a)return[M,0,0];let b=Math.exp(-(((A-.132)/.026)**2+((C-.397)/.057)**2)*1.3),E=Math.exp(-(((A-.225)/.059)**2+((C-.493)/.15)**2)*1.4),L=(A-.375)/.09,I=(C-.58)/.125,D=F(1-(L*L+I*I))*F((A-.26)*6);return[M+F(M/.024)*(.0071*b+.009*E+D*(e?.004:.012)),D,b]}function w(A,C){let{top:M,bottom:b,center:E,radius:L}=_(A),I=(C-E)/((b-M)*.5);return y(A,C,Math.sqrt(Math.max(0,1-I*I))*L)[0]+3e-4}for(let A of[1,-1]){let C=h.length/3;for(let M=0;M<=o;M++){let b=M/o,E=e?b*(.411+b*.589):b,{top:L,bottom:I,center:D,radius:U,dorsal:B}=_(E),G=F((E-.789)/.071),X=G*G*(3-2*G),at=pt(uo(s,.813),uo(r,.813),.5),et=n==="shark"?.019*Math.sin(Math.PI*F((E-.416)/.155)):0;for(let j=-c;j<=l+c;j++){let mt=(F(j/l)-.5)*Math.PI,kt=D+(I-L)*.5*Math.sin(mt),Yt=et>21e-6&&B<L-.006;j<0&&(kt=pt(L,Yt?B+.0045:0,-j/c)),j>l&&(kt=pt(I,1,(j-l)/c)),X>0&&(kt=pt(kt,(j+c)/(l+2*c),X));let Z=pt(F(Math.max(-j,j-l)/c),Math.min(1,Math.abs(kt-at)*1.94),X),[K,vt,It]=y(E,kt,Math.max(0,Math.cos(mt))*U),Mt=K;if(X>0){let J=(kt-at)/.057,ut=(E-.824)/.064,P=i*.071*Math.exp(-J*J-ut*ut),Ot=(.0013+.0014*F((.96-E)/.105))*Math.sin(Math.PI*kt);Mt=pt(K,P+Ot,X)}if(Yt&&kt<L+.133){let J=F((kt-B-.0045)/(L-B-.0045)),ut=Math.exp(-Math.max(0,kt-L)*31),P=et*Math.pow(J,.67)*ut;Mt=Math.hypot(K,P)}h.push(E-.5,(.5-kt)*t,(Mt+(Yt&&j<0?0:26e-5*Z))*A),u.push(Math.max(E,x),1-kt);let ae=n==="angler"?.518:n==="tang"?.4:n==="grouper"?.295:.35,we=(kt-L)/Math.max(.001,I-L),te=F(1-((E-ae)/.113)**2-((we-.61)/.243)**2);f.push(Z,a?vt:n==="shark"||n==="anthias"&&e||m?0:te*te,A,It),m?v.push(0,...Dm(m,E,kt)):v.push(0,0,0,0);let it=n==="shark"?j<0&&E<.395||j>=l&&E<.249:E<(a||n==="grouper"?.129:x*1.1)&&(j<0||j>=l),ot=e&&n==="shark"&&E>.248&&E<.627&&j>=l;if(!it&&!ot&&M<o&&j<l+c){let J=C+M*g+j+c,ut=J+g;A===1?d.push(J,J+1,ut,ut,J+1,ut+1):d.push(J,ut,J+1,ut,ut+1,J+1)}}}}e&&Nm(n,t,{verts:h,uv:u,indices:d,attr:f,parts:v},w);let T=new ge;if(T.setAttribute("position",new Xt(h,3)),T.setAttribute("uv",new Xt(u,2)),T.setAttribute("anatomy",new Xt(f,4)),T.setAttribute("feature",new Xt(v,4)),T.setIndex(d),T.computeVertexNormals(),e){let A=T.getAttribute("normal"),C=(o+1)*g;for(let M=0;M<=o;M++)for(let b of[0,l]){let E=M*g+b+c;if(Math.abs(h[3*E+2])>5e-4)continue;let L=A.getX(E)+A.getX(E+C),I=A.getY(E)+A.getY(E+C),D=Math.hypot(L,I);D>1e-4&&(A.setXYZ(E,L/D,I/D,0),A.setXYZ(E+C,L/D,I/D,0))}}return T.computeBoundingSphere(),T.boundingSphere.radius+=.26,T}var pb=`
attribute vec4 anatomy;
attribute vec4 feature;
uniform vec4 swim;
uniform float hero;
uniform float breath;
uniform vec4 nature;
uniform float shark;
varying vec2 st;
varying vec3 norm;
varying vec3 world;
varying float fin;
varying vec2 pectoral;
varying float lens;
varying vec4 part;
varying vec4 snout;
void main(){
  float u=uv.x;
  float phase=swim.x;
  float motion=swim.y;
  float strike=swim.z;
  float front=abs(normalize(modelMatrix[0].xyz).z);
  strike*=1.-.61*smoothstep(.69,1.,front);
  vec3 v=position;
  // A travelling wave accelerates from the peduncle through the caudal fin.
  float amp=(.018+u*u*u*.122)*motion;
  float theta=phase-6.9*u;
  float offset=sin(theta)*amp;
  v.z+=offset+pow(u,4.)*sin(theta+.6)*swim.w;
  v.x-=u*u*u*motion*(.031+.021*cos(theta*2.));
  v.y+=.0049*sin(phase*.53+u*5.)*u;
  float feather=anatomy.x;
  v.z+=feather*.013*sin(phase*.89-u*11.-feather*2.);
  // A folded ray fan twists progressively away from the dorsal/ventral
  // midline during a bank. Its tissue lags the trunk at the distal edge.
  if(feather>.0){
    float origin=smoothstep(.174,.291,u)*(1.-smoothstep(.669,.81,u));
    float high=step(.5,uv.y);
    float bend=feather*(.52+.48*feather)*origin;
    float strength=(.34+.66*front)*(.65+.35*motion);
    float lateral=sin(.816*phase-6.3*u+high*2.73+feather*.91);
    v.z+=bend*strength*(.028+.081*lateral)*(.52+.48*hero);
    v.y-=bend*(.011+.017*front)*abs(lateral)*(2.*high-1.);
  }
  part=feature;
  float base=.319+.149*sin(phase*.79-.414+anatomy.z*.21)+2.12*swim.w+.054*strike;
  float elevation=sin(phase*.79-1.524);
  pectoral=vec2(base,elevation);
  if(hero<.5&&anatomy.y>.001){
    float fold=anatomy.y*nature.z;
    v.z+=anatomy.z*(.0134*anatomy.y+.0088*fold);
    v.y+=fold*.0047;
  }
  snout=vec4(position.z,normalize(modelMatrix[2].xyz).z,front,anatomy.z);
  vec3 n=normal;
  if(feature.x>3.12&&feature.x<3.5){
    float span=feature.y;
    float side=anatomy.z;
    float flex=sin(phase*.46+side*1.78-span*.77);
    float bend=span*(.64+.36*span);
    float plane=.031*flex+.013*strike;
    plane+=(feature.z-.5)*.052*(.41+.59*front)*sqrt(max(0.,1.-span));
    float trim=-.017*side+.013*sin(phase*.43);
    v.y+=bend*(plane+trim*.61);
    v.z+=side*bend*(.014*flex+.023);
    v.x+=bend*(.015*sin(.51*phase+.74*side)+.039*side);
    n.z-=side*plane*n.y*3.4;
  }else if(feature.x>2.5&&feature.x<3.5){
    float root=feature.y;
    float tip=smoothstep(0.,1.,root);
    float fan=sin(phase*.79-root*.55+anatomy.z*.21);
    float open=.319+.149*fan+2.12*swim.w+.054*strike;
    float lift=sin(phase*.79-1.14-root*.5);
    float ray=(feature.z-.48)*.74;
    float extension=feature.x>3.04?.751:1.;
    v.z+=anatomy.z*(.003+root*.127*sin(open)+ray*tip*.009*sin(phase))*extension;
    v.x-=root*.119*(1.-cos(open))*extension;
    v.y+=tip*(.008*lift-.0029*cos(phase*1.2+ray));
    n.x-=n.z*anatomy.z*open;
  }
  // Teeth are attached to their respective jaw, including the tips that
  // cross the mouth midline. The throat stretches between the two hinges.
  float vertical=1.-uv.y;
  float split=mix(.517+.036*smoothstep(.014,.053,u),.592,shark);
  float width=feature.x>.5&&feature.x<1.5?.055:.004+.03*smoothstep(.052,.111,u);
  float lower=smoothstep(split-width,split+width,vertical);
  if(feature.x>3.5)lower=feature.w<0.?1.:0.;
  if(shark>.5&&u<.089&&vertical<.635&&feature.x<.5)lower=0.;
  if(feature.x>.5&&feature.x<1.5&&(hero>.5||shark>.5)){
    lower=smoothstep(-.21,.21,-cos(feature.y*6.283185));
  }
  float hinge=1.-smoothstep(mix(.017,.066,shark),mix(.136,.195,shark),u);
  if(feature.x>4.5)hinge=1.-smoothstep(.702,1.,abs(feature.y*2.-1.));
  if(feature.x>5.5)hinge=(1.-feature.z)*(1.-smoothstep(.702,1.,abs(sin(feature.y*6.283185))));
  if(feature.x>3.5&&feature.x<4.5){
    hinge=1.-smoothstep(.702,1.,feature.z);
    float reveal=smoothstep(.42,.92,front);
    v.y+=feature.w*feature.y*.024*(1.-reveal);
  }
  if(feature.x>.5&&feature.x<1.5&&(hero>.5||shark>.5)){
    float nearCorner=abs(sin(feature.y*6.283185));
    hinge=feature.z*(1.-smoothstep(.702,1.,nearCorner));
    if(hero>.5){
      // Recess the floor behind the lip. The paired folds follow the jaw
      // as the small rounded tongue appears below the throat in profile.
      float lowerArc=smoothstep(.2,.7,-cos(feature.y*6.283185));
      float inset=smoothstep(.21,.86,feature.z);
      float dome=exp(-pow(abs(u-.054)*53.,2.)-6.7*nearCorner*nearCorner);
      v.y-=lowerArc*inset*(.0093-.0058*dome)*(.68+.32*max(0.,strike));
    }
  }
  float jaw=hinge*lower;
  float lip=hinge*(1.-lower);
  v.y+=(-.056*jaw+.013*lip)*strike*(1.-.37*shark);
  if(strike<0.&&hero>.5){
    v.x-=(-.17*lip+.81*jaw)*.032*strike;
  }else v.x-=(lip+.25*jaw)*.019*strike*(1.-.54*shark);
  if(hero>.5&&feature.x<.5&&u<.021){
    // Round off the median seam of the lower lip. Only a few stations on
    // either side receive this bevel, leaving the jaw's hinge undisturbed.
    float edge=1.-smoothstep(.004,.021,u);
    float dz=clamp((vertical-.585)/.023,-1.,1.);
    v.x+=jaw*edge*(.0017+.0082*dz*dz);
  }
  if(shark>.5&&feature.x<.5&&u<.094){
    float station=position.x+.5;
    float bevel=1.-smoothstep(.0,.026,station);
    float curvature=clamp((vertical-.404)*30.,-1.,1.);
    v.x+=bevel*(.0062+.0061*curvature*curvature);
    v.y-=bevel*.0067;
    float under=smoothstep(.398,.519,vertical)*(1.-smoothstep(.542,.611,vertical));
    float round=1.-smoothstep(.006,.089,u);
    float nostril=smoothstep(.395,.536,vertical)*(1.-smoothstep(.54,.61,vertical));
    float crease=smoothstep(.01,.046,abs(position.z))*(1.-smoothstep(.042,.086,u));
    v.x+=(under*round*.018+nostril*crease*.005)*smoothstep(.35,.97,front);
  }
  if(shark>.5&&feature.x<.5&&u<.248){
    float swing=smoothstep(.657,.97,front);
    float join=swing*(1.-smoothstep(.161,.238,u));
    float side=abs(position.z);
    float lid=.492-.045*smoothstep(.04,.084,side);
    float mask=smoothstep(lid-.042,lid+.064,vertical)*join;
    v.z-=mask*position.z*.289;
    v.x+=.102*mask;
  }
  float gill=exp(-pow(abs(u-.242)*16.,2.));
  v.z+=breath*gill*position.z*.08;
  if(feature.x>5.5&&feature.x<6.8){
    float headOn=smoothstep(.611,.96,front);
    float slot=sin(6.283185*feature.y);
    float reach=smoothstep(.0,.81,feature.z);
    float arch=cos(6.283185*feature.y);
    float wall=hero>.5?.01015:.0039;
    wall+=max(0.,-arch)*.021+.0027*abs(arch);
    v.z+=headOn*reach*slot*wall;
    v.y-=shark*reach*(.0091+.0112*headOn)*max(0.,-arch);
  }
  n.x+=n.z*amp*6.9*cos(theta);
  norm=normalize(normalMatrix*n);
  st=uv;fin=feather;lens=anatomy.w;
  vec4 w=modelMatrix*vec4(v,1.);
  if(feature.x>5.5&&feature.x<6.8){
    vec3 ray=w.xyz-cameraPosition;
    // A camera-relative Z offset used to push cheek lining *behind* the
    // shoulder on distant/foreshortened fish. Bias in anatomical units.
    float gap=min(.217,.109*length(modelMatrix[0].xyz)/max(length(ray),.01));
    w.xyz+=ray*gap;
  }
  world=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,mb=`
${gn}
${Xc}
uniform sampler2D coat;
uniform sampler2D faceMap;
uniform float shark;
uniform vec3 apex;
uniform sampler2D environment;
uniform float closeView;
uniform float fairy;
uniform vec2 look;
uniform vec4 heat0,heat1;
uniform float clock;
uniform float hero;
uniform float skin;
uniform float haze;
uniform float flare;
uniform vec3 water;
uniform vec3 tint;
uniform vec4 nature;
uniform float alpha;
varying vec2 st;
varying vec3 norm;
varying vec3 world;
varying float fin;
varying vec2 pectoral;
varying float lens;
varying vec4 part;
varying vec4 snout;
${zm}
vec3 cheekbone(){
  float across=clamp(snout.x*3.06,-.37,.37);
  float v=1.-st.y;
  float y=.145+1.61*(v-.215)+.021*exp(-pow(abs(v-.4)*17.,2.));
  y+=.146*across*across;
  y=min(y,.641);
  vec3 bridge=texture2D(faceMap,vec2(.5+across,1.-y)).rgb;
  return bridge*vec3(.861,.891,.936);
}
vec3 reflectedFire(vec4 heat,vec3 n){
  float x=heat.x-world.x;
  float y=world.y-heat.y;
  float beam=1.-smoothstep(0.,136.,abs(x));
  float near=1.-smoothstep(heat.z,heat.z+98.,y);
  float lum=heat.w*beam*near;
  float lit=max(.0,dot(n,normalize(vec3(x,-37.,37.))));
  vec3 hue=mix(vec3(.77,.133,.053),vec3(.931,.344,.137),lit);
  return hue*lum*(.093+.294*lit);
}
void main(){
  if(!gl_FrontFacing&&part.x<5.5)discard;
  // A deep, oblique first pass through the shafts of surface light.
  if(apex.x>.0){
    vec4 raw=texture2D(coat,st,1.62);
    if(raw.a<.34&&part.x<.5)discard;
    float sil=part.x>.5?1.:smoothstep(.27,.76,raw.a);
    vec3 n=normalize(norm);
    float hot=smoothstep(.28,.87,n.y);
    float contrast=apex.x;
    float rim=pow(1.-abs(n.z),4.5);
    vec3 deep=vec3(.012,.093,.161);
    float shade=smoothstep(.26,.8,raw.g);
    deep+=vec3(.026,.076,.083)*shade*(.36+.47*hot);
    deep+=vec3(.075,.281,.304)*(.31+rim)*hot*(.87+.13*sin(world.x*.055+clock*1.274));
    deep+=vec3(.037,.073,.081)*max(.0,n.y)*rim;
    deep=mix(water*vec3(.39,.713,.846),deep,contrast);
    gl_FragColor=vec4(deep,alpha*sil);
    return;
  }

  if(part.x>7.5){
    vec2 q=vec2(st.x+.92*abs(snout.x),st.y);
    vec4 fold=texture2D(coat,vec2(q.x,clamp(q.y,.311,.526)));
    vec3 side=texture2D(coat,vec2(.225+.061*abs(snout.x),.495+(q.y-.5)*.371)).rgb;
    vec3 layer=mix(side,fold.rgb,smoothstep(.62,.957,fold.a));
    gl_FragColor=vec4(mix(layer*.816,water,haze),alpha);
    return;
  }
  if(part.x>6.71){
    if(snout.z<.626)discard;
    float k=part.z;
    float arc=part.y*6.283185;
    float side=sin(arc),axis=cos(arc);
    float s=abs(side);
    float y=.76-.11*axis-.124*side*side;
    float rim=axis>.0?min(y,.634):y+.018*(1.-s);
    float cheek=.705-(axis>.0?.262:.224)*axis-.062*s*s;
    float yy=mix(rim,cheek,pow(k,.77));
    float xx=mix(.223,.352,k)*side;
    vec4 sampleFace=texture2D(faceMap,vec2(.5+xx,1.-yy));
    float rimShade=mix(.63,.92,smoothstep(.0,.31,k))*(1.-.181*max(0.,axis));
    rimShade*=.951+.071*axis-.068*side;
    vec3 edge=sampleFace.rgb*rimShade;
    float bone=smoothstep(.34,.91,k)*smoothstep(-.27,.38,axis);
    bone=max(bone,smoothstep(.457,.502,st.y)*smoothstep(.006,.252,k));
    edge=mix(edge,cheekbone(),bone);
    gl_FragColor=vec4(mix(softRoll(edge),water,haze),alpha);
    return;
  }
  if(part.x>5.5){
    float k=part.z;
    float s=abs(sin(part.y*6.283185));
    float ripple=.024*cos(28.1*k+s*19.);
    if(part.x>6.18){
      vec3 cheek=texture2D(coat,vec2(clamp(st.x+.132,.263,.398),clamp(st.y,.39,.57))).rgb;
      float fold=.63-.19*smoothstep(.38,.842,k)+ripple;
      vec3 tissue=mix(vec3(.295,.136,.125),cheek,smoothstep(.015,.747,k));
      gl_FragColor=vec4(mix(tissue*fold,water,haze),alpha);
      return;
    }
    vec3 shadow=vec3(.141,.036,.048);
    vec3 rose=vec3(.64,.302,.246);
    vec3 rim=mix(rose,vec3(.704,.641,.576),shark*.612);
    float bright=.26+.56*smoothstep(.1,.88,s);
    vec3 gum=mix(shadow,rim,bright*(1.-smoothstep(.26,1.,k)));
    gum+=vec3(.16,.074,.049)*exp(-k*5.);
    gum+=ripple;
    float x=.5+sign(snout.x)*((hero>.5?.224:.236)+.068*k);
    float y=(hero>.5?.706:.734)-.126*cos(part.y*6.283185);
    vec3 cheek=texture2D(faceMap,vec2(x,1.-y)).rgb;
    float grey=dot(cheek,vec3(.299,.587,.114));
    if(hero>.5&&skin>.5){
      if(skin<1.5)cheek=vec3(.54,1.17,1.45)*grey;
      else if(skin<2.5)cheek=vec3(1.47,1.08,.54)*grey;
      else cheek=vec3(.83,.47,1.47)*grey;
    }
    gum=mix(gum,cheek*vec3(.614,.723,.821),smoothstep(.214,.68,k));
    gl_FragColor=vec4(mix(gum,water,haze),alpha);
    return;
  }
  if(part.x>4.5){
    float signedSide=part.y*2.-1.;
    float s=abs(signedSide),f=part.z;
    float t=part.w>0.?1.-f:f;
    float torus=.817+.171*sin(f*3.141593);
    vec3 lip;
    if(hero>.5){
      float along=part.w>0.?.656+.084*s*s:.705+.03*s*s;
      along+=t*(part.w>0.?-.06:.069);
      lip=texture2D(faceMap,vec2(.5+.208*signedSide,1.-along)).rgb;
      lip=mix(vec3(.363,.12,.119),lip,smoothstep(.0,.193,t));
      float grey=dot(lip,vec3(.299,.587,.114));
      float scale=smoothstep(.026,.45,lip.r-lip.b);
      if(skin>.5&&skin<1.5)lip=mix(lip,vec3(.09,.172,.187)+grey*vec3(.371,.882,1.11),scale);
      if(skin>1.5&&skin<2.5)lip=mix(lip,vec3(.81*lip.r+.3*grey,.79*lip.g+.27*lip.r,.322*grey),scale);
      if(skin>2.5)lip=mix(lip,vec3(.772*grey,.317*grey,1.31*grey+.125),scale);
    }else{
      if(snout.z<.489)discard;
      float along=part.w>0.?.642-.022*s*s:.891-.114*pow(s,2.8);
      along+=t*(part.w>0.?-.046:.025);
      lip=texture2D(faceMap,vec2(.5+.219*signedSide,1.-along)).rgb;
      lip=mix(vec3(.426,.218,.208),lip,smoothstep(.024,.56,t));
    }
    lip*=torus;
    lip+=vec3(.073,.089,.116)*exp(-pow(abs(t-.38)*9.,2.))*(1.-s*.49);
    gl_FragColor=vec4(mix(softRoll(lip),water,haze),alpha);
    return;
  }
  if(part.x>3.5){
    // The lateral enamel on the skin already supplies the silhouette. Reveal
    // the 3D inner row only when the camera can actually look into the mouth.
    if(snout.z<.581||(snout.z<.831&&snout.x*snout.y<-.001))discard;
    float light=dot(normalize(norm),normalize(vec3(.218,.65,1.)));
    float tip=smoothstep(.09,.55,part.y);
    vec3 enamel=mix(vec3(.345,.221,.21),vec3(.932,.87,.757),tip);
    enamel*=.76+.21*light;
    enamel+=.103*pow(max(0.,light),7.);
    gl_FragColor=vec4(mix(enamel,water,haze),alpha);
    return;
  }
  if(part.x>.5&&part.x<1.5){
    float r=part.z;
    float arches=cos(part.y*6.283185);
    float relief=pow(.5+.5*sin(112.*part.y+.9*sin(29.*part.y)),4.);
    float flesh=smoothstep(.23,1.,r);
    vec3 mouth=mix(vec3(.058,.012,.026),vec3(.58,.196,.162),flesh*flesh);
    mouth+=vec3(.109,.058,.054)*flesh*relief;
    mouth+=vec3(.17,.041,.018)*smoothstep(.04,.87,-arches)*flesh;
    mouth+=vec3(.17,.101,.088)*exp(-pow(abs(r-.941)*22.,2.));
    if(shark<.5&&hero<.5)mouth*=vec3(.697,.882,.919);
    if(hero>.5||shark>.5){
      float across=sin(part.y*6.283185)*r;
      vec2 inner=hero>.5?vec2(.5+.103*across,.68-.012*arches*r):vec2(.5+.187*across,.747-.064*arches*r);
      vec3 lining=texture2D(faceMap,vec2(inner.x,1.-inner.y)).rgb;
      mouth=mix(mouth,lining*(.64+.57*flesh),.65);
      if(hero>.5){
        float base=smoothstep(.45,.91,-arches)*smoothstep(.33,.84,r);
        float spread=abs(across);
        float roll=exp(-pow(abs(st.x-.056)*35.,2.)-3.16*spread*spread);
        float groove=smoothstep(.065,.31,spread);
        vec3 pad=mix(vec3(.189,.048,.069),vec3(.697,.337,.311),roll*(.704+.241*groove));
        pad+=vec3(.115,.088,.061)*relief*roll;
        float folds=sin(209.*spread+sin(41.*r));
        pad+=vec3(.09,.069,.077)*smoothstep(.4,.98,folds)*roll*groove;
        float wet=exp(-pow(abs(r-.89)*29.,2.))*(.27+.73*groove);
        pad+=vec3(.252,.227,.231)*wet*roll;
        mouth=mix(mouth,pad,.95*base);
      }
    }
    if(part.w>.5){
      mouth*=vec3(.63,.81,.87);
      mouth+=vec3(.092,.045,.042)*smoothstep(.62,.93,r);
    }
    gl_FragColor=vec4(mix(mouth,water,haze),alpha);
    return;
  }
  // The far silhouette of the photographed jaw must remain behind the
  // actual gum and teeth, including on the outward curve of a turning head.
  if(shark>.5&&part.x<.5&&snout.z>.477&&st.x<.196){
    float v=1.-st.y;
    float yaw=smoothstep(.46,.986,snout.z);
    float cut=.454+.061*yaw;
    if(snout.x*snout.y<-.0025&&v>cut&&v<.656+.027*(1.-yaw))discard;
    float mask=smoothstep(.625,.85,snout.z);
    float r=smoothstep(.118,.188,st.x);
    float along=st.x-.059;
    float upper=.503-.014*cos(37.*along)+.063*r;
    float lower=.687-.119*r;
    if(snout.z>.648&&abs(snout.x)<.079*mask&&v>upper-.015*mask&&v<lower+.026*mask)discard;
  }
  if(shark>.5&&part.x<.5&&snout.z>.662&&st.x<.174*smoothstep(.652,.803,snout.z)&&st.y<.349)discard;
  vec4 tex=texture2D(coat,st);
  // Opaque skin writes depth. Soft alpha on the grazing lip would let the
  // sea show through it while hiding the throat in the same draw call.
  if(tex.a<(st.x<.237?.45:.17)){
    float v=1.-st.y;
    float past=.402+.108*sqrt(clamp(st.x/.057,0.,1.));
    float roof=mix(past,.505,smoothstep(.67,.917,snout.z));
    if(shark<.5||part.x>.5||st.x>.082||snout.z<.66||v>roof)discard;
    float y=.153+1.594*(v-.221);
    tex.rgb=texture2D(faceMap,vec2(.5+snout.x*3.16,1.-y)).rgb;
    tex.a=1.;
  }
  float coverage=st.x<.237?1.:tex.a;
  vec3 n=normalize(norm);
  vec3 c=tex.rgb;
  if(shark>.5&&part.x<.5&&st.x>.361&&st.x<.552&&st.y<.461){
    float v=1.-st.y;
    float cut=smoothstep(.561,.629,v);
    float begin=.384+.182*(v-.61);
    float sel=smoothstep(begin-.012,begin+.016,st.x)*(1.-smoothstep(.51,.543,st.x));
    vec2 back=vec2(.52+(st.x-.437)*.61,st.y+.049);
    vec3 belly=texture2D(coat,back).rgb;
    c=mix(c,belly,cut*sel*.982);
  }
  // The swimmer's pectorals are autonomous meshes. Continue the body texture
  // across their old planar footprint, using scales just behind the socket.
  float layered=0.;
  if(hero>.5&&part.x<.5&&st.x>.281&&st.x<.481){
    float x=(st.x-.292)/.173;
    float u=clamp(x,0.,1.);
    float y=.403+.069*pow(u,2.67);
    float span=.121*pow(max(.0,sin(3.14159*pow(u*.964+.036,1.35))),.487);
    float edge=abs(st.y-y)-span;
    float underlay=(1.-smoothstep(.001,.017,edge))*smoothstep(.004,.129,x)*(1.-smoothstep(.992,1.035,x));
    vec2 flankUV=st+vec2(.191+.01*u,.011-.032*u);
    vec3 scales=texture2D(coat,flankUV).rgb;
    scales*=vec3(1.024,.974,.989);
    c=mix(c,scales,underlay*.987);
    float lift=clamp(pectoral.x,.125,1.2);
    vec2 occluder=vec2(.384-.075*(1.-cos(lift)),.389+.008*pectoral.y);
    vec2 q=(st-occluder)*vec2(10.46,7.44);
    q.y-=q.x*.193;
    layered=(1.-smoothstep(.427,1.245,length(q)))*(.42-lift*.215);
  }
  if(part.x<.5&&part.w>.156){
    float weight=smoothstep(-.008,.019,part.y)*smoothstep(.04,.21,part.z);
    float right=part.w;
    float edge=clamp(part.z,0.,1.);
    float sampleU=right+.017+(1.-edge)*.095;
    vec3 buried=texture2D(coat,vec2(sampleU,st.y+.012+.016*edge)).rgb;
    if(dot(buried,buried)>.0014)c=mix(c,buried*vec3(1.011,1.,.962),.86*weight);
    layered=weight*(.409-.201*min(1.1,pectoral.x));
  }
  if(fairy>.5&&part.x<.5&&st.x>.193&&st.x<.36){
    float k=clamp((st.x-.199)/.155,0.,1.);
    float wave=.443-.002*k;
    float height=.113*pow(max(0.,sin(3.14159*(.206+.794*k))),.63);
    float f=(1.-smoothstep(-.005,.016,abs(st.y-wave)-height))*smoothstep(.014,.22,k);
    vec3 base=texture2D(coat,st+vec2(.166,-.004+.017*k)).rgb;
    c=mix(c,base*vec3(1.07,.987,1.),f*.957);
    float close=clamp(pectoral.x,.125,1.2);
    vec2 pivot=vec2(.277-.054*(1.-cos(close)),.417-.031*pectoral.y);
    float shape=length((st-pivot)*vec2(13.66,8.87));
    layered=(1.-smoothstep(.51,1.221,shape))*(.551-close*.247);
  }
  if(hero>.5&&part.x>2.5){
    float u=clamp(part.y,.0,1.);
    float y=.405+.068*pow(u,2.73);
    vec2 feather=vec2(st.x-.0026*smoothstep(.77,.98,u),mix(st.y,y,.041));
    c=texture2D(coat,feather).rgb;
  }
  if(part.x>3.12&&part.x<3.5){
    float u=part.y;
    float edge=abs(part.z-.5)*2.;
    float charcoal=smoothstep(.77,.958,u);
    if(part.w<0.){
      vec2 uv=vec2(.273+u*.102+.013*part.z,.325+.022*u-.059*part.z);
      vec3 ventral=texture2D(coat,uv).rgb;
      vec3 velvet=texture2D(coat,vec2(.495+.164*u,.454-.094*part.z)).rgb;
      ventral*=vec3(.874,.966,.995)+.38*(velvet-.33);
      float edgePigment=.31*smoothstep(.37,.96,part.z)*smoothstep(.22,.69,u);
      c=mix(ventral,c,clamp(charcoal+edgePigment+.17,0.,1.));
    }
    c*=.79+.226*smoothstep(.0,.212,u);
    c+=vec3(.139,.171,.193)*pow(edge,14.)*(1.-.78*u);
  }
  // The two lateral projections become singular above the nose and below
  // the chin. The fixed forward camera supplies pores and scales across this
  // region. Registration is in rest coordinates, before the swimming rig.
  if((hero>.5||shark>.5)&&part.x<.5&&st.x<.31){
    float v=1.-st.y;
    float z=snout.x;
    vec2 front;
    float useFront=1.-smoothstep(.129,.286,st.x);
    float bridge=1.-smoothstep(.014,.051,abs(z));
    float top=1.-smoothstep(.317,.43,v);
    float bottom=smoothstep(.614,.703,v);
    float angle=smoothstep(.114,.82,snout.z);
    if(hero>.5){
      float x=z*3.618;
      float y=.161+1.538*(v-.192);
      y+=.555*max(0.,v-.442);
      y-=.805*max(0.,v-.558);
      y+=.37*x*x;
      front=vec2(.5+x,1.-y);
      float socket=smoothstep(.106,.166,abs(x))*smoothstep(.301,.381,y)*(1.-smoothstep(.516,.591,y));
      useFront*=1.-socket;
      useFront*=max(.21+.79*bridge,max(top,bottom)*.91);
      float lipSeam=smoothstep(.445,.56,v)*(1.-smoothstep(.563,.639,v));
      useFront*=1.-lipSeam;
      float chin=smoothstep(.55,.573,v)*(1.-smoothstep(.607,.665,v));
      front.y=mix(front.y,1.-(.722+1.8*(v-.57)),chin);
      useFront=max(useFront,chin*(1.-smoothstep(.119,.214,abs(x)))*angle);
    }else{
      float x=z*3.16;
      float y=.151+1.62*(v-.221)+.032*exp(-pow(abs(v-.4)*17.,2.));
      y-=.361*max(0.,v-.51);
      y+=.25*x*x;
      front=vec2(.5+x,1.-y);
      float socket=smoothstep(.142,.235,abs(x))*smoothstep(.33,.41,y)*(1.-smoothstep(.441,.51,y));
      useFront*=1.-socket;
      useFront*=max(.12+.88*bridge,max(top,bottom)*.91);
      useFront*=1.-smoothstep(.45,.51,v)*(1.-smoothstep(.67,.711,v));
    }
    useFront*=1.-smoothstep(.207,.295,abs(front.x-.5));
    useFront*=smoothstep(.004,.043,front.y)*smoothstep(.06,.184,1.-front.y);
    useFront*=1.-smoothstep(.0,.21,fin);
    useFront*=max(angle,bridge*.851);
    vec4 portrait=texture2D(faceMap,clamp(front,0.,1.));
    c=mix(c,portrait.rgb,useFront*portrait.a);
  }
  if(shark>.5&&part.x<.5&&snout.z>.72&&st.x<.238){
    float v=1.-st.y;
    float angle=smoothstep(.72,.956,snout.z);
    float jaw=smoothstep(.453,.505,v)*(1.-smoothstep(.676,.716,v));
    float near=1.-smoothstep(.178,.237,st.x);
    float across=.247+.078*smoothstep(.058,.224,st.x);
    float h=.623+(v-.456)*.837;
    vec3 cheek=texture2D(faceMap,vec2(.5+sign(snout.x)*across,1.-h)).rgb;
    c=mix(c,cheek,jaw*near*angle);
  }
  float l=dot(c,vec3(.299,.587,.114));
  if(part.x>1.5&&part.x<2.5){
    vec2 q=part.yz;
    float r=length(q);
    vec3 L=sunDirection();
    vec2 axes=vec2(textureSize(coat,0));
    float aperture=1.-smoothstep(.435,.92,r);
    vec2 incident=vec2(.34*L.x*snout.w-.218*snout.z,-L.y*.41);
    vec2 gaze=look*.158+vec2(.024*sin(clock*1.3),-.013*cos(clock*2.61));
    vec2 local=gaze*aperture;
    vec2 u=st-part.w*vec2(local.x,-local.y*axes.x/axes.y);
    vec3 iris=texture2D(coat,u).rgb;
    vec3 lensN=normalize(vec3(q.x*snout.w,-q.y,1.-min(1.,r*r))*.76+.24*n);
    vec3 bounce=reflect(-normalize(cameraPosition-world),lensN);
    vec3 view=texture2D(environment,.5+vec2(.36,.397)*bounce.xy,2.22).rgb;
    vec2 lamp=incident+gaze*.34+vec2(sin(clock*.473)*.049,.038*cos(clock*.74));
    float catchlight=exp(-114.*dot(q-lamp,q-lamp));
    float windowGlow=exp(-5.*pow(abs(q.y+.56),2.))*(1.-smoothstep(.53,.99,r));
    float Fresnel=.047+.296*pow(clamp(r,0.,1.),3.4);
    vec3 gloss=mix(iris,view,Fresnel);
    gloss*=.891+.117*smoothstep(.29,.88,r);
    gloss+=vec3(.27,.586,.724)*windowGlow*.138;
    gloss+=sunRGB()*(.68+.27*sunlight())*catchlight;
    gloss+=vec3(.776,.971,1.)*pow(max(0.,dot(lensN,normalize(vec3(.5,-.45,.675)))),79.)*.176;
    gl_FragColor=vec4(mix(softRoll(gloss),water,haze),alpha);
    return;
  }
  vec3 V=normalize(cameraPosition-world);
  float daylight=sunlight();
  vec2 exposure=waterColumn();
  if(apex.z>.0)exposure.y*=.43;
  float incidentLight=mix(1.,exposure.x,.52+.48*daylight);
  vec3 L=sunDirection();
  vec3 sky=sunRGB();
  float scatter=1.-daylight;
  vec2 p=projector(world);
  float ray=sunFlux(p);
  float dorsal=smoothstep(.41,.842,st.y);
  float flank=sin(31.*st.x+5.73*st.y+.4*sin(13.*st.y));
  float under=1.-smoothstep(.224,.494,st.y);
  float metallic=0.;
  vec3 emitted=vec3(0.);
  if(skin>.5){
    // The speckles and scale relief come from the same skin as the red morph.
    // The saddles, iridescent margins and light-organ masks live in UV space.
    float mask=smoothstep(-.033,.39,c.r-c.b);
    float jewel=smoothstep(-.05,.109,c.b-c.r)*smoothstep(.38,.73,c.b);
    jewel*=(1.-smoothstep(.53,.828,l))*(1.-smoothstep(.0,.21,fin))*(1.-smoothstep(.784,.91,st.x));
    if(part.x>2.5)jewel=0.;
    float spine=st.y-.472-.049*sin(4.62*st.x);
    float flankLine=exp(-pow(abs(spine)*42.,2.));
    float tips=smoothstep(.818,.954,st.x)+smoothstep(.24,.73,fin);
    float edgeTone=clamp(tips,0.,1.);
    float pattern=st.x+.015*sin(18.*st.y)+.009*sin(55.*st.y+15.*st.x);
    float saddle=sin(pattern*49.+.78*sin(13.*st.x)+.65*cos(8.*st.y)+1.04*flank);
    float bands=smoothstep(-.17,.8,saddle-.65*(l-.57))*
      smoothstep(.391,.657,st.y+.089*flank)*smoothstep(.13,.284,st.x);
    float sail=smoothstep(.535,.813,st.y)*fin;
    if(skin<1.5){
      vec3 steel=mix(vec3(.297,.921,1.157),vec3(.119,.452,.697),dorsal);
      vec3 scales=vec3(.037,.163,.213)+l*(steel+.18*under);
      scales+=vec3(.106,.107,.082)*smoothstep(.64,.89,l);
      float ventral=1.-smoothstep(.17,.477,st.y+.025*flank);
      scales=mix(scales,vec3(.267,.282,.304)+l*vec3(.824,.952,1.),ventral*.86);
      scales.b*=.921;
      scales*=1.-bands*vec3(.49,.29,.207);
      scales+=vec3(.083,.087,.049)*flankLine;
      scales=mix(scales,vec3(.25,.56,.69)*l,edgeTone*.57);
      scales+=vec3(.11,.15,.14)*sail;
      c=mix(c,scales,mask);
      c=mix(c,vec3(.76,.982,1.)*(.45+.84*l),jewel*.42);
      metallic=.41;
    }else if(skin<2.5){
      float tiger=smoothstep(.19,.81,sin(57.*st.x-5.48*st.y+.73*sin(21.*st.y)+.76*flank));
      float bronze=clamp(.17*dorsal+.68*bands+.31*tiger*fin,0.,.84);
      vec3 gold=vec3(.56*c.r+.725*l,.27*c.r+.756*c.g,.035+.274*l);
      gold+=vec3(.128,.16,.242)*under;
      gold=mix(gold,vec3(.367,.307,.221)+l*vec3(.86,.834,.754),under*.48);
      gold=mix(gold,vec3(.559,.153,.088)*(.48+l),bronze);
      gold=mix(gold,vec3(.902,.403,.09)*(.23+l),edgeTone*.67);
      c=mix(c,gold,mask);
      c=mix(c,vec3(.16,.282,.285)*(.52+l),jewel*.67);
      metallic=.79;
    }else{
      float aurora=.5+.5*sin(23.2*st.x+9.*st.y+2.49*flank);
      float stream=.5+.5*cos(69.*spine+4.*flank);
      float silk=pow(stream,6.)*smoothstep(.14,.78,st.x);
      vec3 scales=mix(vec3(.69,.186,1.275),vec3(.128,.59,1.04),aurora*.56+.39*dorsal);
      scales*=.862*l+.079;
      scales+=vec3(.092,.037,.15);
      scales+=vec3(.125,.27,.22)*under;
      scales+=vec3(.145,.02,.167)*saddle*.28;
      scales+=edgeTone*vec3(.227,.014,.216);
      scales+=vec3(.36,.27,.382)*silk*.57;
      c=mix(c,scales,mask);
      c=mix(c,vec3(.292,.782,.928)*(.73+l*.45),jewel*(.51+.31*dorsal));
      emitted=vec3(.28,.829,.891)*jewel*(.128+.147*dorsal)+
        vec3(.187,.092,.263)*silk*(.53+.17*sin(16.*st.x-clock*1.1));
      metallic=.29;
    }
  }
  // Local highlights read the relief of each scale, including the texture of
  // the actual fin rays. Damp this at a distance to avoid temporal sparkle.
  vec2 grad=clamp(vec2(dFdx(l),dFdy(l)),vec2(-.19),vec2(.19));
  vec3 N=normalize(n-vec3(grad,0.)*closeView*(1.27+.43*metallic));
  float face=clamp(dot(n,V),0.,1.);
  float edge=pow(1.-face,3.);
  float rim=pow(1.-face,2.);
  float diffuse=dot(n,L);
  float direct=smoothstep(-.54,.959,diffuse);
  vec3 H=normalize(L+V);
  float gloss=pow(max(0.,dot(N,H)),42.+metallic*27.);
  float fine=pow(max(0.,dot(N,H)),112.);
  float shine=pow(max(0.,dot(n,normalize(vec3(.26,.82,.35)))),8.);
  vec3 R=reflect(-V,N);
  vec3 env=texture2D(environment,vec2(.5+.412*R.x,.508+.409*R.y),2.86).rgb;
  float backing=smoothstep(-.712,.17,n.y);
  float luminous=(.56+.44*daylight)*(.47+hero*.53);
  vec3 ambient=vec3(.54,.661,.772)+vec3(.018,.026,.073)*scatter;
  vec3 sunlightTint=1.+(sky-vec3(.71,.962,1.))*.47;
  vec3 sunTerm=vec3(.463,.36,.234)*sunlightTint*(.691+.309*daylight);
  ambient+=vec3(-.044,-.031,-.012)*scatter;
  if(area==1.)ambient+=vec3(.008,.041,-.027);
  if(area==3.)ambient+=vec3(-.017,.007,.085)*(.41+.59*dorsal);
  if(area==4.)ambient+=vec3(.093,-.009,-.038)*under;
  if(area==5.)ambient+=vec3(-.056,.014,.047)*dorsal;
  c*=ambient+sunTerm*direct*incidentLight+vec3(.038,.013,.006)*hero;
  c*=1.-exposure.y*vec3(.122,.077,.058)*(.62+.38*dorsal);
  // Narrower silhouettes lose contrast quickly underwater. Counter a little
  // of that loss for the player's thumbnail while retaining ventral shading.
  c+=hero*(1.-closeView)*vec3(.031,.037,.043)*(.3+.68*l);
  c+=hero*(1.-closeView)*sky*(.083+.14*rim)*smoothstep(.58,.858,st.y);
  c*=1.-scatter*vec3(.132,.09,.012)*(1.-hero*.69);
  vec3 caustic=sky*ray*direct*(.207+.435*daylight);
  c+=caustic*(.07+.52*c)*(.71+hero*.23)*incidentLight;
  float spec=(.057+.066*metallic)*gloss+.087*fine+.064*shine;
  spec*=(1.+ray*daylight*1.54)*incidentLight*(1.+.411*nature.y);
  c+=mix(sky,vec3(1.,.83,.49),.69*metallic)*spec*(1.-fin*.5);
  c+=env*(.026+rim*.245+.038*metallic)*(.62+closeView*.38);
  c+=sky*(.044+.054*scatter)*dorsal*direct*incidentLight;
  c+=water*scatter*(.141+.089*rim)*(1.-fin);
  float bounce=1.-.77*closeView;
  c+=vec3(.24,.683,.84)*bounce*(.115*rim+.091*fin)*smoothstep(.34,.84,st.y)*luminous;
  c+=vec3(.284,.648,.821)*bounce*(.083*edge+.104*(1.-backing));
  if(closeView>.021){
    float trans=membrane();
    vec2 crest=swell(p);
    vec3 scatterLight=skinDetail(c,N,V,L,sky,env,crest,trans,incidentLight,coverage);
    c=mix(c,scatterLight,closeView);
  }
  if(area==4.){
    c+=vec3(.35,.092,.048)*(1.-backing)*.4;
    c+=reflectedFire(heat0,N)+reflectedFire(heat1,N);
  }
  c+=vec3(.84,.971,1.)*lens*max(0.,sin(clock*.94))*.091;
  c+=emitted;
  if(part.x>2.5){
    c*=.93+.09*part.y;
    c+=vec3(.22,.45,.56)*pow(part.y,4.)*.128;
    if(part.x>3.04&&part.x<3.12){
      float ribs=.5+.5*cos(76.14*part.z+3.734*part.y+sin(15.*part.z)+.411*clock);
      c*=.979+.069*ribs;
      c+=pow(part.y,3.21)*vec3(.054,.096,.118);
    }
    if(fairy>.5){
      float rail=sin(90.*part.z+2.81*part.y+2.04*cos(7.*part.z));
      c*=vec3(1.099,1.076,1.039)*(.958+.16*pow(max(.0,rail),1.74));
      c+=pow(part.y,3.8)*vec3(.162,.204,.201);
      coverage*=1.-.168*smoothstep(.46,.97,part.y);
    }
  }else if(fairy>.5||part.w>.156){
    c*=1.-layered;
  }else if(hero>.5){
    c*=1.-layered;
    if(closeView>.2){
      float lobe=exp(-pow(abs(st.x-.31-.061*(.678-st.y))*20.,2.)-pow(abs(st.y-.37-.056*pectoral.y)*12.,2.));
      c*=1.-.174*lobe*closeView*(1.-.59*pectoral.x);
      if(skin<.5){
        float peak=max(0.,c.r-.77);
        c.r-=peak*closeView*(.16+.19*dorsal);
      }
    }
  }
  if(apex.y>.0){
    // A trio of pale diagonal marks at the tail peduncle. They catch the
    // light together only while it is safe to bite the king shark.
    float caudal=st.x+.059*(st.y-.37)+.0041*sin(st.y*21.);
    float mask=smoothstep(.656,.762,st.x)*(1.-smoothstep(.902,.969,st.x));
    float scars=exp(-pow(abs(caudal-.775)*169.,1.54));
    scars+=exp(-pow(abs(caudal-.816)*137.,1.66));
    scars+=exp(-pow(abs(caudal-.85)*195.,1.71));
    float stripe=sin(22.*st.y+74.*st.x-.76*clock);
    float glitter=pow(max(.0,stripe),8.);
    float flare=mask*(.62+.24*glitter+.56*scars);
    vec3 amber=vec3(.73,.299,.058)*(.73+.29*c.r)+c*vec3(.21,.41,.237);
    amber+=vec3(.534,.365,.094)*flare;
    amber+=vec3(.375,.464,.262)*scars;
    c=mix(c,amber,apex.y*mask);
  }
  if(apex.z>.0){
    float nose=1.-smoothstep(.025,.29,st.x);
    float sheen=nose*(.49+.51*abs(n.y));
    c+=vec3(.186,.056,.014)*sheen*apex.z;
    c*=1.-apex.z*.117*(1.-nose);
  }
  // Slight, stable differences in chromatophore coverage. Preserve hue on
  // golden, healing and target fish, and leave the player's morph intact.
  c*=1.+.081*nature.y+vec3(.073,.014,-.047)*nature.x;
  if(nature.w>0.){
    vec2 lamp=(st-vec2(.038,.832))*vec2(1.,.549);
    float d=length(lamp);
    float shaft=1.-smoothstep(.027,.046,d);
    float core=exp(-d*d*1850.);
    float glimmer=exp(-d*10.7);
    vec3 glow=vec3(.991,.913,.616);
    c+=glow*glimmer*(.77-.42*shaft)*nature.w*max(.14,n.y+.35);
    vec3 tip=vec3(.94,.673,.274)*(.32+.52*nature.w)+vec3(.497,.606,.779)*core*nature.w;
    c=mix(c,tip,shaft*.814);
  }
  c=mix(c,water,haze);
  c=c*tint+vec3(.49,.7,.57)*flare*(1.-c*.66);
  if(shark>.5&&part.x<.5&&snout.z>.76&&st.x<.269){
    float covering=smoothstep(.76,.982,snout.z)*(1.-smoothstep(.17,.269,st.x));
    covering*=smoothstep(.399,.49,st.y)*(1.-smoothstep(.547,.621,st.y));
    c=mix(c,cheekbone(),covering);
  }
  gl_FragColor=vec4(softRoll(max(vec3(0.),c)),coverage*alpha);
}`,Qc=class{constructor(t,e){this.scene=t,this.maps=e,this.pool=[],this.geometry={},this.index=0,this.columnLens=new ee(0,0,1,0),this.columnShift=new tt,this.occluder=new ee(0,0,0,0),this.heat=[new ee,new ee]}setVents(t,e,i){for(let s=0;s<2;s++){let r=t[s];this.heat[s].set(r.x-e*.5,i*.5-r.y,r.z,r.w)}}begin(t,e,i,s,r=0){this.optics=i,this.environment=s,this.area=r,this.index=0,this.clock=t,this.water=e}end(){for(let t=this.index;t<this.pool.length;t++)this.pool[t].visible=!1}render(t,e,i,s,r={}){var w;let a=t.key,o=a==="sunfin",l=this.maps.get(a),c=a+(r.detail?"HD":""),h=l.image.height/l.image.width,u=(w=this.geometry)[c]??(w[c]=fb(a,h,!!r.detail)),d=this.pool[this.index++];if(!d){let T=new Jt({vertexShader:pb,fragmentShader:mb,side:Me,transparent:!0,depthWrite:!0,uniforms:{columnLens:{value:this.columnLens},columnShift:{value:this.columnShift},tideOccluder:{value:this.occluder},apex:{value:new N},heat0:{value:this.heat[0]},heat1:{value:this.heat[1]},look:{value:new tt},optics:{value:this.optics},environment:{value:this.environment},area:{value:0},closeView:{value:0},fairy:{value:0},nature:{value:new ee},faceMap:{value:null},coat:{value:l},swim:{value:new ee},hero:{value:0},breath:{value:0},shark:{value:0},skin:{value:0},alpha:{value:1},water:{value:new N},haze:{value:0},clock:{value:0},tint:{value:new N(1,1,1)},flare:{value:0}}});T.forceSinglePass=!0,d=new Kt(u,T),this.scene.add(d),this.pool.push(d)}d.geometry=u,d.visible=!0;let f=d.material.uniforms,v=Math.hypot(t.vx||0,t.vy||0),g=Om(r.individual,a,this.clock,t.phase,!!(t.gold||t.heal||t.supply)),p=gd(t.turn||0),m=Math.cos(p*Math.PI),x=(.042+Math.sin(t.phase)*.041+g.angle)*m+p*Math.PI;r.yaw!=null&&(x=r.yaw+g.angle*Math.cos(r.yaw));let _=t.dir===-1?1:-1,y=t.dir===-1?x:Math.PI-x;return d.rotation.set((r.roll??Math.cos(t.phase*.51)*.076)+g.roll,y,_*(t.pitch||0)*m,"ZXY"),d.scale.setScalar(s),d.position.set(e,i,r.z??0),d.renderOrder=r.order??3,f.faceMap.value=this.maps.get(a==="shark"?"shark-face":"muzzle"),f.coat.value=l,f.clock.value=this.clock,f.skin.value=r.skin||0,f.water.value.copy(this.water),f.look.value.set(r.eyes?.[0]??-.29,r.eyes?.[1]??-.03),f.optics.value=this.optics,f.environment.value=this.environment,f.area.value=this.area,f.fairy.value=a==="anthias"&&r.detail?1:0,f.closeView.value=r.detail?Math.max(r.inspect||0,F((s-104)/211)):0,f.haze.value=r.haze??.05,f.apex.value.set(r.shadow||0,r.weak||0,r.hunt||0),f.alpha.value=r.alpha??1,f.flare.value=r.flare||0,f.hero.value=o?1:0,f.shark.value=a==="shark"?1:0,f.breath.value=g.pulse,f.nature.value.set(g.warmth,g.reflectance,g.fin,g.lamp),r.tint?f.tint.value.set(...r.tint):f.tint.value.set(1,1,1),f.swim.value.set(t.phase,(r.motion??F(.39+v*.002,.33,1.39))*g.motion,r.bite??(t.bite>0?Math.min(1,t.bite/.07):o?-.28+.074*Math.sin(t.phase*.82):g.gape),Math.max(Math.sin(p*Math.PI),Math.abs(Math.sin(y))*.79)*.14),d}};function Bm(n){let r=[],a=[],o=[],l=[];for(let u=0;u<=55;u++){let d=F((u-25)/5),f=Math.min(u,55-u,25)/25,v=Math.PI*d,g=Math.sin(v);for(let p=0;p<=142;p++){let m=p/142,x=(m-.5)*Math.PI,_=Math.cos(29*x+.29*Math.sin(x*7)+.034*Math.sin(14*f+6*x)),y=Math.sin(x*31.17+f*14)*.0017+.0016*Math.cos(x*73.8)+.0012*Math.sin(198*f+37*x),T=(.529+Math.cos(x)*.446)*(1+.017*_*f*f+.008*Math.sin(5*x)+y)+g*.0155,C=.22*Math.max(0,Math.sin(Math.PI*f))**.77*Math.max(0,Math.cos(x))**.49,M=(_*(.021-.007*d)+.003*Math.sin(x*58))*f**.71,b=Math.min(1,f*13)*Math.min(1,Math.max(0,Math.cos(x))*9),E=.702*T*f*Math.sin(x),L=.83*T*f*Math.cos(x),I=.0138*(.89+.165*Math.sin(7*x+4.3*f)+.09*_),D=n*(C+b*I*(.93+Math.cos(v)))+b*(M+y*.45);if(r.push(E,D,L),a.push(m,f),l.push(d,n,g),u<55&&p<142){let U=u*143+p;n>0?o.push(U,U+143,U+1,U+1,U+143,U+143+1):o.push(U,U+1,U+143,U+1,U+143+1,U+143)}}}let h=new ge;return h.setAttribute("position",new Xt(r,3)),h.setAttribute("uv",new Xt(a,2)),h.setAttribute("layer",new Xt(l,3)),h.setIndex(o),h.computeVertexNormals(),h}var gb=`
  varying vec3 pShell;
  attribute vec3 layer;
  varying vec3 stratum;
  varying vec3 vN;
  varying vec3 vView;
  varying vec2 st;
  void main(){
    st=uv;
    stratum=layer;
    pShell=(modelMatrix*vec4(position,1.)).xyz;
    vN=normalize(normalMatrix*normal);
    vec4 viewPosition=modelViewMatrix*vec4(position,1.);
    vView=-viewPosition.xyz;
    gl_Position=projectionMatrix*viewPosition;
  }`,vb=`
  ${gn}
  varying vec3 stratum;
  varying vec3 vN;
  varying vec3 pShell;
  varying vec3 vView;
  varying vec2 st;
  uniform sampler2D reef,shell;
  uniform float rare,lit,clock;
  void main(){
    vec3 view=normalize(vView);
    float x=(st.x-.5)*3.1415927;
    float d=st.y;
    float inner=stratum.x;
    float rim=stratum.z;
    float wing=stratum.y;
    float ribs=29.*x+.29*sin(7.*x)+.047*sin(8.*d+x*3.);
    float ridge=.5+.5*cos(ribs);
    float vein=sin(x*12.+.94*sin(6.*d))*sin(ribs*.39);
    float r=d+.008*vein+.003*sin(31.*d+7.*x);
    // Albedo detail comes from the calcite and mother-of-pearl patches on
    // the same shell atlas. Only centre patches are sampled, away from alpha.
    vec2 calcite=vec2(.353+.223*(.5+.5*sin(5.1*x+1.2*r)),.842+.047*sin(r*7.2+2.*x));
    vec2 satin=vec2(.231+.081*sin(x*3.76+.78*r),.287+.052*cos(4.71*r+x));
    vec3 rock=texture2D(shell,calcite).rgb;
    vec3 petal=texture2D(shell,satin).rgb;
    vec3 surface=mix(rock,petal,inner);
    vec2 speckleUV=vec2(.42+.133*sin(x*8.17+1.48*r),.839+.055*cos(r*18.348+x*1.8));
    vec3 grit=texture2D(shell,speckleUV).rgb;
    float fleck=1.-smoothstep(.47,.774,dot(grit,vec3(.28,.48,.24)));
    float line=1.-smoothstep(.107,.677,fwidth(r)*11.);
    float tiny=sin(r*480.+.34*vein)+.36*cos(817.*r+.23*cos(x*45.));
    float rings=sin(r*61.)*.041+cos(r*208.)*.029+tiny*.025*line;
    float hair=dot(surface,vec3(.21,.715,.075))+.4*rings;
    vec3 n=normalize(vN-vec3(dFdx(hair),dFdy(hair),0.)*(1.04-.44*inner));
    vec3 L=sunDirection();
    float lambert=clamp(dot(n,L)*.534+.534,0.,1.);
    float back=max(0.,dot(-n,L));
    float facing=max(0.,dot(view,n));
    float edge=smoothstep(.77,.99,d);
    float fres=pow(1.-facing,3.);
    vec3 R=reflect(-view,n);
    float glint=pow(max(0.,dot(R,L)),62.);
    float stripe=.5+.5*sin(6.*x+.87*sin(x*13.)+.51*vein);
    vec3 env=texture2D(reef,.5+.38*R.xy,1.89).rgb;
    float beam=sunFlux(projector(pShell));
    vec3 ecru=mix(vec3(.337,.192,.152),vec3(.916,.822,.728),.14+.48*ridge+.177*stripe);
    ecru=mix(ecru,rock,.41)+rings+ridge*.059;
    ecru=mix(ecru,rock*vec3(.79,.57,.395),.32*edge);
    // Film interference drifts with the micro-normal. Higher bands collapse
    // at grazing angles to avoid noisy shimmer across the tiny in-game shells.
    float band=facing*8.39+2.37*ridge+1.43*stripe+r*6.8+.83*vein+hair*7.5;
    vec3 film=.5+.5*cos(vec3(0.,2.25,4.39)+band);
    vec3 nacre=petal*vec3(.78,.751,.702)+vec3(.145,.102,.092);
    nacre+=film*vec3(.127,.183,.184)*(.48+.48*ridge+.27*fres);
    nacre+=vec3(.082,.088,.083)*ridge+rings*.54;
    nacre=mix(nacre,vec3(.812,.752,.736),.125*rare);
    float glimmer=pow(.5+.5*cos(band*.74),7.);
    nacre+=film*glimmer*.174;
    vec3 c=mix(ecru,nacre,inner);
    c*=1.-(.32-.284*inner)*fleck;
    c+=mix(grit-.75,vec3(.0),inner)*.14;
    c*=vec3(.286,.321,.376)+vec3(.667,.626,.54)*lambert;
    c+=vec3(.396,.205,.115)*back*(.45+.45*edge);
    c+=sunRGB()*beam*(.177+.191*c)*lambert;
    c+=env*(.071+fres*.54)+glint*mix(.23,.66,inner);
    c+=mix(vec3(.98,.791,.601),vec3(.836,.799,.973),inner)*rim*(.205+.171*ridge);
    c+=vec3(.132,.166,.201)*fres;
    // A contact shadow inside the bottom valve anchors the loose pearl.
    vec2 q=(st-vec2(.5,.595))*vec2(4.77,2.86);
    float contactOcclusion=exp(-dot(q,q)*2.13)*inner*(1.-step(0.,wing));
    c*=1.-lit*contactOcclusion*.738;
    c*=.53+.47*smoothstep(.01,.38,d);
    c*=1.-inner*.187*(1.-edge);
    c*=1.-inner*max(.0,wing)*.153*exp(-dot(q,q)*1.64);
    c+=mix(vec3(.32,.116,.079),vec3(.147,.082,.238),rare)*inner*lit*(1.-d)*.28;
    c=mix(c,vec3(.012,.095,.168),.052+.517*(1.-lit));
    gl_FragColor=vec4(softRoll(max(c,0.)),1.);
  }`,xb=`
  ${gn}
  varying vec3 pShell;
  varying vec3 vN;
  varying vec3 vView;
  varying vec2 st;
  uniform sampler2D reef,shell;
  uniform float rare,lit,clock;
  void main(){
    vec3 n=normalize(vN),v=normalize(vView);
    vec2 p=vec2(.508,.348)+n.xy*vec2(.153,.159);
    vec3 glaze=texture2D(shell,p).rgb;
    float relief=dot(glaze,vec3(.302,.593,.105));
    n=normalize(n-vec3(dFdx(relief),dFdy(relief),0.)*.318);
    vec3 R=reflect(-v,n);
    vec2 uv=vec2(atan(R.x,R.z)*.159155+.5,.5+asin(clamp(R.y,-1.,1.))*.31831);
    vec3 scene=texture2D(reef,uv,1.).rgb;
    float fresnel=1.-max(0.,dot(n,v));
    float f=.56+.32*n.y+.11*pow(fresnel,1.5);
    float band=dot(n,vec3(.46,.68,.63));
    vec3 sheet=.5+.5*cos(vec3(0.,2.4,4.8)+band*4.+fresnel*6.2+clock*.42);
    vec3 ivory=mix(vec3(.55,.423,.448),vec3(.886,.855,.824),f)+.126*sheet;
    vec3 black=vec3(.016,.011,.053)+sheet*vec3(.146,.094,.234);
    black+=vec3(.047,.16,.189)*pow(1.-abs(band),5.);
    vec3 c=mix(ivory,black,rare);
    c*=.497+.492*f;
    c=mix(c,glaze*(.65+.41*f),.277*(1.-rare));
    c+=scene*(.173+.124*rare);
    float mantle=clamp(.64-.376*R.y,0.,1.);
    vec2 u=vec2(.46+.36*R.x,.813-mantle*.638);
    vec3 reflection=texture2D(shell,u,1.3).rgb;
    c+=reflection*vec3(.14,.086,.105)*smoothstep(.25,.98,mantle);
    float beam=sunFlux(projector(pShell));
    c+=sunRGB()*beam*max(.0,dot(n,sunDirection()))*.194;
    float group=sin(17.*n.y+14.*n.x+1.81*sin(17.*n.x))*cos(22.*n.x);
    c+=sheet*(glaze-.62)*.37*rare+vec3(.025)*group;
    c+=max(0.,-n.y)*vec3(.18,.122,.077);
    vec3 light=normalize(vec3(-.45+.09*sin(clock),.68,.71));
    float spot=max(0.,dot(n,light));
    float spec=.94*pow(spot,93.)+.12*pow(spot,8.);
    c+=vec3(.96,1.,1.)*spec;
    c+=mix(vec3(.98,.9,.84),vec3(.48,.95,1.),rare)*(.25+.42*rare)*pow(fresnel,2.);
    c*=.68+.32*smoothstep(-.97,-.37,n.y);
    gl_FragColor=vec4(softRoll(max(c,0.)),1.);
  }`;function Vm(n,t,e){let i=new Jt({uniforms:n,vertexShader:gb,fragmentShader:t,side:e,depthTest:!0,depthWrite:!0,transparent:!0});return i.forceSinglePass=!0,i}var th=class{constructor(t,e,i){this.optics=i,this.scene=t,this.maps=e,this.valves=[Bm(1),Bm(-1)],this.bead=new Ws(1,64,44),this.pool=[]}create(){let t=new Wn,e={shell:{value:this.maps.get("shell")},optics:{value:this.optics},area:{value:2},rare:{value:0},clock:{value:0},lit:{value:1},reef:{value:this.maps.get("wreck")}},i=Vm(e,vb,Xi),s=new Kt(this.valves[0],i),r=new Kt(this.valves[1],i),a=new Kt(this.bead,Vm(e,xb,Xi));return t.add(s,r,a),s.renderOrder=r.renderOrder=a.renderOrder=1,this.scene.add(t),{top:s,base:r,group:t,pearl:a,uniforms:e,lid:0,energy:0}}begin(){this.count=0}show(t,e,i,s,r,a,o){var M;let l=this.count++,c=(M=this.pool)[l]??(M[l]=this.create()),{group:h,top:u,base:d,pearl:f,uniforms:v}=c,g=!!t.rare,p=!!t.available,m=e.seed+"-"+t.id,x=!t.cool&&!t.spent&&t.tick>3.8&&t.tick<4.15&&(e.endless||e.special<3||g),_=p?1:x?F((4.15-t.tick)/.35):0,y=c.key!==m;c.key=m,c.lid=y?_:Ue(c.lid,_,_>c.lid?20:11,s),c.energy=y?Number(p):Ue(c.energy,Number(p),8,s);let w=-113,T=1-w/r,A=t.size||96,C=A/96;if(h.position.set((t.x-e.width/2)*T,(e.height/2-t.y-2)*T,w),h.scale.setScalar(A*T),h.visible=!0,h.rotation.set(.088+(t.lean||0),-.315+.098*l+(t.orbit||0)+(t.size?.135*Math.sin(.672*i):0),.037*Math.cos(l*2.14)),u.rotation.x=.186-c.lid*1.2+(t.size?.24*Math.pow((1+Math.cos(i*1.352))*.5,11):0),d.rotation.x=.186,u.position.z=d.position.z=-.392,f.visible=p||x,f.position.set(0,-.115+.045*c.lid+.006*Math.sin(i*2.52+l),.096),f.scale.setScalar((g?.185:.144)*F(c.lid*1.54)),v.rare.value=g?1:0,v.lit.value=.12+.88*c.energy,v.clock.value=i,p){let b=g?[.56,.37,1]:[1,.69,.285],E=t.x-3*C,L=t.y+8*C;if(o.draw(E,L,81*C,64*C,b,g?.65:.36),a.draw(E-6*C,L-9*C,12*C,14*C,[.93,1,.94],.35+.22*Math.sin(i*3.4+l),3,i*.36),g)for(let I=0;I<11;I++){let D=(i*.27+I*.778)%1;a.draw(E+Math.sin(I*5.73+i)*32*D*C,L-D*83*C,3.6*Math.sqrt(C),5.5*Math.sqrt(C),[.8,.73,1],.82*(1-D),3,i+I)}}}end(){for(let t=this.count;t<this.pool.length;t++)this.pool[t].group.visible=!1,this.pool[t].key=null}};function Gm(n=!1){let t=[],e=[],i=[];function s(o,l,c,h){let u=t.length/3;for(let d=0;d<=h;d++)for(let f=0;f<=c;f++){if(t.push(o,l,0),e.push(f/c,d/h),f===c||d===h)continue;let v=u+d*(c+1)+f;i.push(v,v+c+1,v+1,v+1,v+c+1,v+c+2)}}let r=n?18:38;for(let o=0;o<r;o++)s(1,o*ie/r,1,n?9:16);for(let o=0;o<4;o++)s(2,o*ie/4,n?4:9,n?34:87);s(0,0,n?52:98,n?16:34);let a=new ge;return a.setAttribute("position",new Xt(t,3)),a.setAttribute("uv",new Xt(e,2)),a.setIndex(i),a.boundingSphere=new Zn(new N(0,-.2,0),1.5),a}var yb=`
  uniform float swim;
  varying vec2 st;
  varying vec3 vPosition;
  varying vec3 bellNormal;
  varying vec3 local;
  varying float kind;
  varying float layer;
  varying vec2 projected;
  const float PI=3.14159265;

  float squeeze(float t){
    float beat=.5+.5*sin(t*3.12+.26*sin(t*3.12));
    return pow(beat,1.72);
  }
  vec3 bell(float a,float u){
    float contraction=squeeze(swim);
    float arc=u*1.771;
    float crest=pow(u,5.);
    float lobe=cos(a*18.);
    float r=(.47+.006*lobe*crest)*sin(arc)*(1.-.184*contraction*pow(u,1.64));
    float y=.318*cos(arc)-.111+(.059*contraction-.012*lobe)*crest;
    y+=.063*contraction*(1.-u);
    y+=.017*sin(4.*a+swim*1.6)*crest;
    return vec3(r*sin(a),y,r*cos(a));
  }
  void main(){
    st=uv;
    kind=position.x;
    float id=position.y,a=id,u=uv.y;
    float s=uv.x-.5;
    layer=id;
    vec3 p;
    if(kind<.5){
      p=bell(uv.x*PI*2.,u);
    }else if(kind<1.5){
      p=bell(id,1.);
      float q=sin(id*7.418)*.5+.5;
      float len=.227+.365*q+.093*cos(id*11.);
      p.y-=len*u*(1.+.1*sin(id+swim*2.6));
      p.xz*=1.+.117*u*sin(id*6.+swim*1.78)-u*.235;
      p.x+=s*.007+(.077*sin(swim*1.74+id*2.9-u*6.9)+.033*cos(id+u*12.))*u;
      p.z+=.09*cos(id*2.8+u*5.-swim*1.78)*u;
    }else{
      float beat=sin(swim*2.+id);
      float fold=sin(u*39.-swim*3.11+id*1.2);
      float curl=u*7.7-swim*1.73+id;
      float angle=id+u*1.92+.19*sin(swim)+sin(7.*u+id)*.23;
      float rad=.119+.037*sin(curl)+.026*sin(id-u*9.+swim);
      float width=.082+.053*sin(u*PI)+.021*fold;
      float narrowing=1.-smoothstep(.59,1.,u);
      width*=.24+.76*narrowing;
      float lobe=sin(u*63.+.66*fold+id+swim*1.27);
      float wave=(.45+.55*narrowing)*s*(.75*lobe+.29*sin(u*113.+id+swim));
      p.xz=(rad+wave*.034)*vec2(sin(angle),cos(angle));
      p.y=-.037-u*(.715+.086*sin(id+1.7)+.039*beat)+.015*wave;
      p.x+=.116*sin(u*6.8-swim*2.03+beat*.74)*u;
      p.z+=.063*cos(u*5.47+swim)*u;
      float twist=angle+u*7.2+.64*sin(11.2*u+swim+id);
      p.xz+=width*s*vec2(.71+.48*cos(twist),sin(twist));
      p.x+=.011*wave;
    }
    local=p;
    bellNormal=normalMatrix*vec3(p.x,(p.y+.112)*2.14,p.z);
    vec4 view=modelViewMatrix*vec4(p,1.);
    vPosition=view.xyz;
    gl_Position=projectionMatrix*view;
    projected=gl_Position.xy/gl_Position.w*.5+.5;
  }
`,bb=`
  varying vec2 st;
  varying vec3 vPosition;
  varying vec3 bellNormal;
  varying vec3 local;
  varying float kind;
  varying float layer;
  varying vec2 projected;
  uniform vec3 hue;
  uniform sampler2D ocean;
  uniform vec2 fit;
  uniform float rare,enabled,swim,hazard,signal;
  float gaussian(float x){return exp(-x*x);}
  void main(){
    float u=st.y;
    vec3 pearl=vec3(.85,.971,1.);
    vec3 pigment=hue;
    vec3 n=normalize(cross(dFdx(vPosition),dFdy(vPosition)));
    if(kind<.5){
      vec3 smoothN=normalize(bellNormal);
      if(dot(n,smoothN)<0.)smoothN=-smoothN;
      n=normalize(mix(n,smoothN,.79));
    }
    vec3 v=normalize(-vPosition);
    float fres=1.-abs(dot(v,n));
    float rim=pow(clamp(fres,0.,1.),1.77);
    float energy=.5+.5*sin(swim*3.1);
    float light=max(0.,dot(n,normalize(vec3(-.24,.85,.58))));
    vec3 c;
    float alpha;
    if(kind<.5){
      float a=6.283185*st.x;
      float ribs=pow(.5+.5*cos(18.*a+.36*sin(u*11.)),11.);
      float cap=1.-smoothstep(.53,.85,u);
      float lip=smoothstep(.934,1.,u);
      float fine=(.5+.5*cos(a*82.+2.8*sin(a*6.)+u*6.1))*smoothstep(.55,.96,u);
      vec2 here=abs(local.xz/.475);
      vec2 uvPetal=(here-vec2(.218,.231))*vec2(1.,.86);
      float petalRadius=.151+.013*sin(45.*uvPetal.y+2.*uvPetal.x+swim*.63);
      float petals=abs(length(uvPetal)-petalRadius);
      float flower=(1.-smoothstep(.003,.045,petals))*cap*smoothstep(.112,.31,length(here));
      float wave=pow(.5+.5*cos(18.*a-2.3*swim),3.);
      float filaments=pow(max(0.,cos(36.*a+1.18*sin(6.*a+10.*u))),11.);
      float branches=pow(max(0.,cos(72.*a+.71*sin(24.*a)+1.06*sin(19.*u))),9.);
      float veins=ribs*.21*smoothstep(.21,.9,u)+.072*fine;
      veins+=filaments*.104*smoothstep(.36,.58,u)+branches*.126*smoothstep(.61,.94,u);
      veins+=.032*sin(57.*u+a*12.+.8*sin(33.*a));
      float spec=pow(max(0.,dot(n,normalize(vec3(-.16,.714,.71)))),34.);
      float second=pow(max(0.,dot(n,normalize(vec3(.61,.35,.79)))),67.);
      vec2 pos=.5+(projected-.5)*fit*.958;
      // Opposing coloured rays along the bell edge suggest refraction
      // without resorting to a full-scene framebuffer copy.
      vec3 refr=texture2D(ocean,clamp(pos+n.xy*(.036+.057*rim),.01,.99),.7).rgb;
      c=mix(refr,hue,.41+.23*rim+.16*light);
      c+=pearl*(.33*rim+.41*lip+.32*flower+spec*.66+second*.33+.074*light);
      c+=pigment*(veins+.13*energy+.15*wave*lip+rare*.08);
      c+=vec3(.71,.51,.89)*flower*(.37+.17*rare);
      c+=signal*vec3(.99,.24,.26)*(.16+lip*.48);
      c+=hazard*vec3(.45,.46,.23)*wave*lip;
      alpha=.41+rim*.42+lip*.21+flower*.37+veins*.55+.046*energy+.13*spec;
    }else if(kind<1.5){
      float glow=pow(.5+.5*cos(layer*6.+swim*5.6-u*11.),7.);
      c=mix(hue,pearl,.33+.35*glow);
      c+=signal*vec3(.88,.3,.24)*glow;
      alpha=(.51+.32*glow)*pow(1.-u,1.34);
    }else{
      float vein=gaussian((st.x-.5)*11.);
      float edge=pow(abs(st.x*2.-1.),8.);
      float cells=.5+.5*sin(st.x*15.+u*129.+layer*2.3+sin(u*33.)*2.);
      cells*=.8+.2*cos(st.x*52.+u*44.+layer);
      float crinkle=.5+.5*sin(44.*u+.65*sin(51.*u)+layer-swim*2.7);
      c=mix(hue,pearl,.22+.19*vein+.24*edge+.19*light+.11*cells);
      c+=.092*crinkle+.07*rim;
      alpha=clamp(.21+.24*cells+.24*edge+.21*vein+.165*crinkle,.22,.88);
      alpha*=1.-smoothstep(.85,1.,u);
    }
    // The collected animal keeps moving and briefly goes translucent.
    gl_FragColor=vec4(c,clamp(alpha,0.,1.)*enabled);
  }
`,eh=class{constructor(t,e){this.scene=t,this.texture=e.get("bloom"),this.geometry=[Gm(!0),Gm()],this.pool=[]}create(){let t={swim:{value:0},hue:{value:new N},rare:{value:0},enabled:{value:1},hazard:{value:0},signal:{value:0},ocean:{value:this.texture},fit:{value:new tt(1,1)}},e=new Jt({uniforms:t,vertexShader:yb,fragmentShader:bb,side:Me,transparent:!0,depthWrite:!1,depthTest:!0});e.forceSinglePass=!0;let i=new Kt(this.geometry[1],e);return i.renderOrder=0,this.scene.add(i),{object:i,u:t}}begin(){this.index=0}show(t,e,i,s,r,a=1){var A;let o=this.index++,l=(A=this.pool)[o]??(A[o]=this.create()),{object:c,u:h}=l,u=!!t.sting,d=!!t.available,f=!!t.pulse,v=i+t.phase,g=t.size||(t.rare?107:98),p=g/(t.rare?107:98),m=-121+t.id%4*2.2,x=1-m/s;c.visible=!0,c.geometry=this.geometry[a<.65?0:1],c.scale.setScalar(g*x),c.position.set((t.x-e.width/2)*x,(e.height/2-t.y)*x,m),c.rotation.set(-.174+.13*Math.sin(v*.83)+(t.lean||0),.157*v+(t.orbit||0),.19*Math.cos(v*.78)+.14*Math.sin(t.phase)),h.swim.value=v;let _=u?[1,.139,.38]:t.rare?[.36,.747,1.06]:[.115,.822,1];h.hue.value.set(..._),h.rare.value=t.rare?1:0,h.enabled.value=u?.956:d?.97:f?.84:.42,h.hazard.value=u?1:0,h.signal.value=f?.48+.51*Math.sin(v*23):0;let y=e.width/e.height/(this.texture.image.width/this.texture.image.height);h.fit.value.set(Math.min(1,y),Math.min(1,1/y));let w=.84+.16*Math.sin(v*3.12);if(r.draw(t.x,t.y,g*1.08,g*.78,_,(d?.46:u?.42:.085)*w),u||!d)return;let T=t.rare?16:7;for(let C=0;C<T;C++){let M=(v*.36+C*.61)%1,b=t.x+Math.sin(6.1*M+C*2.11+t.phase)*(.2+.44*M)*g,E=t.y+(.17-M*.96)*g,L=(C%3?2.6:4.5)*(1-M*.6)*Math.sqrt(p);r.draw(b,E,L,L,[.59,.925,1],(1-M)*.79,0)}t.rare&&(r.draw(t.x,t.y,47*p,48*p,[.61,.397,1],.7),r.draw(t.x,t.y-2*p,13*p,14*p,[.87,.837,1],.79,3,v*.75))}end(){for(let t=this.index;t<this.pool.length;t++)this.pool[t].object.visible=!1}};function Pd(n){return new N(...n.slice(1).match(/../g).map(t=>parseInt(t,16)/255))}function Wm(n){let t=new Jt({depthWrite:!1,depthTest:!1,uniforms:{pass:{value:new ee},umbra:{value:new ee},boil0:{value:new ee},boil1:{value:new ee},view:{value:null},optics:{value:null},subject:{value:new ee},field:{value:new tt(1280,720)},ratio:{value:1},t:{value:0},parallax:{value:new tt},dim:{value:0},hot:{value:0},tide:{value:0},area:{value:0},lite:{value:0}},vertexShader:`
    varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}
  `,fragmentShader:`
    varying vec2 st;
    uniform sampler2D view;
    ${gn}
    uniform float ratio,t,dim,hot,tide,lite;
    uniform vec2 field;
    uniform vec4 subject,boil0,boil1,umbra,pass;
    vec2 hotWater(vec4 plume,vec2 w,vec2 smallWave){
      vec2 diff=vec2(w.x-plume.x,plume.y-w.y);
      float heat=(1.-smoothstep(14.,102.,abs(diff.x)))*plume.w;
      heat*=1.-smoothstep(plume.z,plume.z+64.,diff.y);
      heat*=smoothstep(-21.,0.,diff.y);
      float l=diff.y*.083-t*27.+diff.x*.04;
      float eddy=sin(l)+sin(1.52*l+diff.x*.099);
      return heat*(vec2(eddy*1.29,sin(.72*l)*2.34)+smallWave*15.)/field;
    }
    // Broad, site-specific depth transitions. Each plateau moves as a unit
    // so that thick branches, the wreck's bow and rock faces stay rigid.
    float bank(vec2 uv){
      float x=uv.x,h=1.-uv.y;
      float side=abs(x-.5);
      float bottom=smoothstep(.66,1.04,h);
      if(area==0.){
        float right=smoothstep(.34,.522,x+.536*h-.397);
        float left=smoothstep(.469,.593,.38*h-x+.267);
        return max(bottom,max(left,right));
      }
      if(area==1.)return max(bottom,smoothstep(.24,.473,side)+.28*bottom);
      if(area==2.){
        float bow=smoothstep(.537,.693,x+.14*h)*smoothstep(.06,.265,h);
        float shore=smoothstep(.53,.78,1.-x+h*.53-.43);
        return max(bottom,max(.558*bow,.91*shore));
      }
      if(area==3.){
        float cave=max(smoothstep(.38,.523,side),smoothstep(.73,.994,h+side*.496));
        return max(cave,1.-smoothstep(.28,.531,x+.68*h));
      }
      if(area==4.)return max(bottom,smoothstep(.234,.465,side)*smoothstep(.28,.7,h));
      return max(smoothstep(.28,.489,side),smoothstep(.741,.97,h)*smoothstep(.09,.38,side));
    }
    uniform vec2 parallax;
    void main(){
      vec2 c=st-.5;
      vec2 zoom=vec2(min(1.,ratio),min(1.,1./ratio));
      vec2 uv=.5+c*.958*zoom;
      float depth=clamp(bank(uv),0.,1.);
      uv+=parallax*zoom*(.164+.966*depth);
      float h=1.-uv.y;
      float light=sunlight();
      vec3 sun=sunRGB();
      float sourceX=area==1.?.193:area==2.?.138:area==0.?.681:area==3.?.573:.504;
      vec2 screen=(c+parallax)*field;
      float side=smoothstep(.203,.53,abs(uv.x-.5));
      float relief=max(smoothstep(.65,1.,h),depth);
      // A sloping floor and the vertical sides of the reef catch the same light
      // that falls across a fish. The lower edge is nearer the virtual lens.
      float z=-360.-430.*(1.-side)*(1.-smoothstep(.54,.996,h));
      vec2 p=projector(vec3(screen,z));
      vec2 drift=swell(p+vec2(.04*t,.013*t));
      float openSky=1.-smoothstep(.055,.217,h);
      float cutoff=smoothstep(.0,.053,h);
      float overhead=area==3.||area==5.?1.-smoothstep(.16,.286,abs(uv.x-sourceX)):1.-side*.85;
      uv+=drift*vec2(.014,.025)*openSky*overhead;
      uv+=drift*.0015*cutoff*(1.-.83*depth);
      // A small depth-of-field and chroma separation behind a passing fish
      // prevents red fins on the red fan from merging into the same silhouette.
      vec2 separation=(st-subject.xy)*field/max(96.,subject.z);
      float presence=exp(-dot(separation*vec2(1.82,3.61),separation*vec2(1.82,3.61)));
      float background=presence*(.19+.81*depth);
      // Keep the small training silhouettes legible against large red fans.
      if(subject.w<-.5)background=presence*1.24;
      if(area==4.){
        vec2 w=vec2(st.x,1.-st.y)*field;
        uv+=hotWater(boil0,w,drift)+hotWater(boil1,w,drift);
      }
      float blur=dim*(.26+.93*smoothstep(.17,.5,abs(c.x))+.79*smoothstep(.67,1.,h));
      blur+=background*(2.68-.81*dim)+.36*depth;
      vec3 base=texture2D(view,uv,blur).rgb;
      float luminance=dot(base,vec3(.263,.56,.177));
      float receiver=smoothstep(.048,.435,luminance);
      if(area==0.){
        float ridge=smoothstep(.12,.5,uv.x-.44);
        relief=max(relief,ridge*smoothstep(.06,.55,h));
      }
      // Integrate a few different widths of angular scattering. Bright bands
      // drift down the shaft from the wave field, anchored to the overhead sun.
      float a=(uv.x-sourceX)/(.267+h*1.16);
      float cone=exp(-2.61*pow(abs(a),1.37))*(1.-smoothstep(.21,.92,h));
      vec2 az=vec2(.297*a+.011*t+.28,.25+.018*t+.051*h);
      float fan=texture2D(optics,az,1.62).r;
      float fine=texture2D(optics,vec2(.82*a+.27,.436+.052*h+.009*t),1.94).r;
      float glint=sin(a*34.+t*.32)+.67*cos(a*91.+t*.56)+.43*sin(a*135.-t*.51);
      float ray=clamp(fan*.53+fine*.47+glint*.054+.06,0.,1.)*cone;
      float focus=sunFlux(p+drift*.029);
      float causticStrength=.67*relief*(.7+.3*receiver)+.26*openSky*overhead;
      base*=1.+(focus*causticStrength+.018*sin(t*.72+uv.y*6.))*light;
      base+=sun*max(0.,focus)*relief*receiver*light*.091;
      base+=sun*ray*(.15+.207*light)*(.74+.26*receiver);
      base+=vec3(.34,.9,1.)*openSky*overhead*max(0.,drift.y)*.29;
      // Sunlight disperses quickly here. Warm mineral light comes from below.
      if(area==4.){
        float glow=(.74+.17*sin(t*1.94+uv.x*42.)+.09*sin(2.6*t+uv.x*83.));
        float heat=smoothstep(.46,.94,h)*(.32+.45*side);
        base+=vec3(.218,.064,.014)*glow*heat*(.28+base.r*1.48);
      }else if(area==3.){
        float fluor=smoothstep(.23,.61,base.b-base.r);
        base+=vec3(.02,.115,.187)*fluor*relief*(.53+.47*cos(t*1.96+uv.x*52.+uv.y*14.));
      }
      if(pass.w>.001){
        // The animal interrupts the angular shaft beneath its disc. The
        // occlusion broadens and weakens with distance from the wing.
        float altitude=max(.0,pass.y-st.y);
        float dir=(pass.x-sourceX)/(1.242-pass.y);
        float slope=pass.x+altitude*dir;
        float radius=max(.024,.196*pass.z);
        float across=(st.x-slope)/(radius+altitude*.127);
        float shadow=exp(-across*across*1.972)*exp(-4.15*altitude);
        shadow*=smoothstep(-.032,.042,pass.y-st.y)*pass.w;
        base*=1.-shadow*(.154+ray*.321);
      }
      if(umbra.z>.001){
        float sx=umbra.x+.127*(h-.25);
        float dx=(st.x-sx)/max(.125,umbra.w);
        float dy=(st.y-umbra.y)*1.56;
        float shadow=exp(-2.74*dx*dx-2.3*dy*dy);
        float pass=umbra.z*(.14+.57*shadow+.29*smoothstep(.24,.65,length(c)));
        base*=vec3(1.)-pass*vec3(.87,.58,.45);
        base+=vec3(.025,.162,.24)*ray*umbra.z*(1.-shadow);
      }
      base=softRoll(base);
      float around=background*(.493+.17*dim);
      base=mix(base,vec3(.002,.112,.201)+base*vec3(.23,.36,.49),around);
      base+=presence*vec3(.0,.024,.038)*(1.-relief);
      float reef=clamp(relief,.0,1.);
      float v=smoothstep(.15,.72,length(c*vec2(.97,1.06)));
      base*=1.-v*(.16+.31*dim);
      float falloff=smoothstep(.17,.5,abs(c.x))*(1.-smoothstep(.15,.64,c.y));
      float veil=(.5+.5*reef)*dim+.23*falloff;
      base=mix(base,base*vec3(.46,.58,.69)+vec3(.0,.073,.117),veil);
      base=mix(base,vec3(.99,.29,.095),v*hot*.46);
      base+=vec3(.0,.18,.2)*tide*v;
      gl_FragColor=vec4(base,1.);
    }
  `}),e=new Kt(new We(2,2),t);return e.frustumCulled=!1,e.renderOrder=-100,n.add(e),t.uniforms}function $m(n,t){let i=ri(2121),s=[],r=[],a=new Jn;a.copy(new We(1,.31,6,2)),a.instanceCount=366;for(let c=0;c<366;c++){let h=Math.floor(c/61),u=i()*ie,d=Math.sqrt(i());s.push(Math.cos(u)*d,Math.sin(u)*d,h,i()*ie),r.push(i(),i(),i(),i())}a.setAttribute("offsets",new qi(new Float32Array(s),4)),a.setAttribute("seed",new qi(new Float32Array(r),4));let o=new Jt({transparent:!0,side:Me,depthWrite:!1,depthTest:!1,uniforms:{clock:{value:0},w:{value:1},h:{value:1},water:{value:new N},tex:{value:t},menu:{value:1},area:{value:0},anchor:{value:new tt}},vertexShader:`
      attribute vec4 offsets;
      attribute vec4 seed;
      uniform float clock,w,h,menu,area;
      uniform vec2 anchor;
      varying float shine;
      varying float alpha;
      varying vec2 st;
      void main(){
        float id=offsets.z;
        float dir=mod(id,2.)<.5?1.:-1.;
        float nearer=fract(id*.317+.864);
        float base=clock*(.012+.01*nearer);
        float t=base-offsets.x*.018-seed.w*.007;
        float phase=clock*(5.1+seed.y*3.35)+offsets.w;
        float x=fract(.072+id*.193+base)*1.62-.31;
        if(dir<0.)x=1.-x;
        float ox=offsets.x*(.128+.046*sin(21.*t+id));
        float heading=21.*t+id*1.87;
        float bend=13.*t+id*4.98;
        float lift=.078*sin(heading)+.029*cos(bend);
        float y=.194+id*.122+lift;
        y+=sin(27.*t+offsets.w)*.016+ox*(.083*sin(bend)+.39*cos(heading))*dir;
        y+=offsets.y*(.024+.052*abs(cos(16.6*t+id)));
        float follow=.37*sin(15.*t+id)+seed.z*.084-.042;
        float attitude=.34*cos(heading)*dir+follow*.257;
        vec2 pos=vec2(x+ox+.011*sin(phase*.121),y)+anchor*mix(.005,.019,nearer);
        float scale=6.7+seed.y*6.7+nearer*10.;
        scale*=.91+.15*menu;
        vec2 v=position.xy;
        v.x*=(-dir)*(.87+.123*cos(2.*phase+uv.x*3.)*uv.x*uv.x+.105*cos(heading));
        v.y+=v.x*attitude+.028*sin(phase-uv.x*7.)*uv.x;
        vec2 ndc=pos*2.-1.+2.*v*scale/vec2(w,h);
        gl_Position=vec4(ndc,.95,1.);
        st=uv;
        float angle=cos(seed.x*6.28+clock*1.35+ox*8.);
        float turn=.5+.5*cos(3.23*heading+offsets.y*1.4);
        shine=pow(max(0.,angle),7.)*turn*turn;
        float cover=1.-smoothstep(.258,.487,abs(pos.x-.5));
        cover*=smoothstep(.086,.35,pos.y)*(1.-smoothstep(.901,1.,pos.y));
        if(area==0.)cover*=1.-smoothstep(.53,.744,pos.x-.35*pos.y);
        alpha=(.24+seed.z*.41)*(.48+menu*.51)*cover;
        alpha*=area==4.?.49:1.;
      }
    `,fragmentShader:`
      varying vec2 st;
      varying float shine;varying float alpha;
      uniform vec3 water;uniform sampler2D tex;
      void main(){
        vec4 c=texture2D(tex,st);
        vec3 lit=mix(.39*water,c.rgb*vec3(.62,.91,1.12),.038+shine*.63);
        gl_FragColor=vec4(lit,alpha*c.a);
      }
    `});o.forceSinglePass=!0;let l=new Kt(a,o);return l.frustumCulled=!1,l.renderOrder=-70,n.add(l),o.uniforms}function Xm(n){let e=new ge,i=[],s=[],r=ri(18271);for(let l=0;l<2340;l++){let c=r()**1.48;i.push(r(),r(),c);let h=l%53===0?1:l%151===0?2:0;s.push(r()**1.72,r()*ie,h)}e.setAttribute("position",new Xt(i,3)),e.setAttribute("mote",new Xt(s,3));let a=new Jt({transparent:!0,blending:Zi,depthWrite:!1,depthTest:!1,uniforms:{clock:{value:0},factor:{value:1},cam:{value:new tt},strength:{value:1},hull:{value:new ee},pursuit:{value:new ee},current:{value:new N},optics:{value:null},area:{value:0},field:{value:new tt}},vertexShader:`
      ${kd}
      uniform float clock,factor,strength;
      uniform vec2 cam,field;
      uniform vec3 current;
      uniform vec4 hull,pursuit;
      attribute vec3 mote;
      varying float fade;
      varying float bubble;
      varying vec3 tint;
      varying vec3 focus;
      vec2 displaced(vec2 pos,vec4 src,float z){
        if(src.z<=0.)return vec2(0.);
        vec2 r=(pos*field-src.xy)/src.z;
        float d2=dot(r,r);
        if(d2>5.2)return vec2(0.);
        float d=sqrt(d2+.003);
        float layer=smoothstep(.24,.91,z);
        float shift=1.-smoothstep(.0,2.28,d);
        float eddy=.42*sin(d*8.-mote.y);
        vec2 twist=vec2(-r.y,r.x)*eddy;
        return (r+twist)*layer*src.w*shift*shift*src.z/field;
      }
      void main(){
        bubble=mote.z;
        float z=position.z;
        float time=clock*(.038+.065*z);
        float lift=bubble>.5?.242+z*.49:.033+.012*sin(mote.y);
        float x=position.x+time*.03+sin(time*1.67+mote.y)*.022+cam.x*z;
        float y=position.y+time*lift+sin(time*1.45+mote.y)*.014+cam.y*z;
        if(bubble>.5){
          x+=.007*sin(clock*(2.37+z)+mote.y)+.003*sin(clock*3.53+mote.y*1.58);
          y+=.0021*sin(clock*3.2+mote.y);
        }
        float advect=1.-smoothstep(.0,93.,abs(fract(y)*field.y-current.x));
        x+=current.y*advect*(.5+.45*z)/field.x;
        vec2 pos=fract(vec2(x,y));
        pos+=displaced(pos,hull,z)+displaced(pos,pursuit,z);
        float size=mote.x*(1.17+z*z*3.83);
        float distanceFromLens=smoothstep(.66,1.,z);
        float blur=distanceFromLens*.92+(1.-smoothstep(.06,.36,z))*.58;
        float litX=area==1.?.193:area==2.?.138:area==0.?.681:area==3.?.573:.504;
        float beam=exp(-3.14*pow(abs((pos.x-litX)/(.243+1.-pos.y)),1.37));
        float ca=textureLod(optics,vec2(.86*pos.x,.32*pos.y+z*.43),1.69).r;
        float light=beam*(.14+1.32*ca)*sunlight();
        if(area==3.)light+=.11+.096*cos(mote.y*2.4);
        fade=(.106+.306*z)*(.61+.39*sin(time*12.+mote.y))*strength;
        fade*=.59+light+.194*(1.-sunlight());
        fade*=1.-distanceFromLens*.48;
        fade*=mix(1.,.09,smoothstep(.95,1.,pos.y));
        fade+=step(.5,bubble)*(.13+light*.158);
        tint=mix(vec3(.52,.792,.964),sunRGB(),.631*beam);
        if(area==4.&&pos.y<.51)tint=mix(tint,vec3(1.,.52,.17),smoothstep(.0,.57,.57-pos.y));
        focus=vec3(blur,.5+.5*sin(mote.y*3.04+1.17*clock),z);
        gl_Position=vec4(pos*2.-1.,.5,1.);
        float diameter=1.+size*(1.+2.15*distanceFromLens);
        if(bubble>.5)diameter=4.+size*1.65+6.7*z;
        if(bubble>1.5){diameter=13.+size*2.46+z*19.;fade*=.33;}
        gl_PointSize=clamp(diameter*factor,.94,64.);
      }
    `,fragmentShader:`
      varying float fade;varying float bubble;
      varying vec3 focus; varying vec3 tint;
      void main(){
        vec2 q=gl_PointCoord*2.-1.;
        float d=dot(q,q);
        float a=(1.-smoothstep(.012,1.,d))*(1.-focus.x*.53);
        vec3 c=tint;
        if(bubble>.5){
          q.y*=1.037+.164*focus.y;
          q.x+=q.y*.13*(focus.y-.5);
          float r=length(q);
          float blur=bubble>1.5?.085:.031+.061*focus.x;
          float Fresnel=1.-smoothstep(.014,.167+blur,abs(r-.808));
          float arc=smoothstep(-.12,.74,q.y-.39*q.x);
          float top=smoothstep(.11,.86,.46*q.x-q.y);
          float glint=1.-smoothstep(.025,.181+blur,length(q-vec2(-.28,-.523)));
          float core=(1.-smoothstep(.412,.884,r))*.115;
          a=Fresnel*(.197+arc*.741+top*.309)+core+glint*1.29;
          a+=.408*(1.-smoothstep(.008,.074+blur,abs(r-.626)))*arc;
          c=mix(c,vec3(.96,1.,1.),.38+glint*.61);
        }
        gl_FragColor=vec4(c,a*fade);
      }
    `}),o=new Ca(e,a);return o.frustumCulled=!1,o.renderOrder=60,n.add(o),{uniforms:a.uniforms,geom:e}}var Hm=1e3,Kr=class{constructor(t){this.queue=[];let e=new Jn;e.copy(new We(2,2)),e.instanceCount=0;let i=r=>new qi(new Float32Array(Hm*r),r).setUsage(Zs);this.box=i(4),this.params=i(3),this.color=i(3),e.setAttribute("rect",this.box),e.setAttribute("params",this.params),e.setAttribute("shade",this.color);let s=new Jt({transparent:!0,side:si,depthTest:!1,depthWrite:!1,blending:Zi,uniforms:{size:{value:new tt}},vertexShader:`
      uniform vec2 size;
      attribute vec4 rect;
      attribute vec3 params;
      attribute vec3 shade;
      varying vec2 q;
      varying vec3 tint;
      varying vec2 fa;
      void main(){
        float a=params.x;
        vec2 b=position.xy*rect.zw;
        vec2 p=rect.xy+mat2(cos(a),sin(a),-sin(a),cos(a))*b;
        q=position.xy;tint=shade;fa=params.yz;
        gl_Position=vec4(p/size*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
      }
    `,fragmentShader:`
      varying vec2 q;varying vec3 tint;varying vec2 fa;
      void main(){
        float r=length(q);
        float c=0.;
        if(fa.y<.5){c=pow(max(0.,1.-r),2.5);}
        else if(fa.y<1.5){
          c=(1.-smoothstep(.005,.21,abs(r-.82)))*(.54+.34*q.y);
          c+=1.-smoothstep(.016,.241,length(q-vec2(-.37,-.49)));
          c+=.15*(1.-smoothstep(.55,.8,r));
        }else if(fa.y<2.5){
          c=(1.-smoothstep(.0,.042,abs(r-.94)))*.78+.16*pow(min(1.,r),6.)*(1.-smoothstep(.9,.98,r));
        }else if(fa.y<3.5){
          c=pow(max(0.,1.-abs(q.x)),7.)*pow(max(0.,1.-abs(q.y)),2.)+pow(max(0.,1.-abs(q.y)),8.)*max(0.,1.-abs(q.x));
        }else{
            c=(1.-smoothstep(.14,1.,r))*(.65+.35*cos(q.x*3.));
          }
          
gl_FragColor=vec4(tint,c*fa.x);
      }
    `});this.mesh=new Kt(e,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=42,t.add(this.mesh)}add(t,e,i,s,r,a,o,l=1,c={}){this.queue.length<700&&this.queue.push({x:t,y:e,vx:i,vy:s,r,duration:a,age:0,color:o,type:l,...c})}burst(t,e,i,s,r=1){for(let a=0;a<i;a++){let o=Math.random()*ie,l=(76+205*Math.random())*r,c=a%6;this.add(t,e,Math.cos(o)*l,Math.sin(o)*l,(c===0?16:c<=3?5:9)*(.47+Math.random()),.36+Math.random()*.6,s,c===0?3:c<=3?1:4,{angle:o,stretch:c>3?.24:1})}}ring(t,e,i,s,r=.52){this.add(t,e,0,0,i,r,s,2,{gain:.66}),this.add(t,e,0,0,i*1.07,r*.65,s,0,{gain:.34})}reset(t,e,i){this.c=0,this.mesh.material.uniforms.size.value.set(t,e);for(let s of this.queue){if(s.age+=i,s.age>=s.duration)continue;let r=s.age/s.duration,a=1-r,o=Math.exp(-i*(s.type===4?6:3.7));s.x+=s.vx*i,s.y+=(s.vy-(s.type===1?33:0))*i,s.vx*=o,s.vy*=o;let l=s.type===2?s.r*(1-a*a*.8):s.r*Math.sqrt(a);this.draw(s.x,s.y,l,l*(s.stretch??1),s.color,a*(s.gain??.94),s.type,s.angle??0)}this.queue=this.queue.filter(s=>s.age<s.duration)}draw(t,e,i,s,r,a=.6,o=0,l=0){this.c>=Hm||a<.002||(this.box.setXYZW(this.c,t,e,i,s),this.params.setXYZ(this.c,l,a,o),this.color.setXYZ(this.c,...r),this.c++)}finish(){this.mesh.geometry.instanceCount=this.c;for(let t of[this.box,this.params,this.color])t.needsUpdate=!0}};var ni=[.35,.94,1],tn=[1,.95,.78],Ei=[1,.6,.16],qm=[1,.29,.44],Ld=Qt.map(n=>Pd(n.water)),FS=ai.map(n=>Pd(n.color).toArray()),Dd=class{constructor(t,e){this.scene=t,this.images=e,this.pool=[],this.used=0,this.shape=new We(1,1,22,22)}show(t,e,i,s,r,a,o={}){let l=this.pool[this.used++];if(!l){let u=new Jt({transparent:!0,depthWrite:!1,uniforms:{surface:{value:null},t:{value:0},tint:{value:new N},op:{value:1},kind:{value:0},open:{value:0},blur:{value:0}},vertexShader:`
          uniform float kind,t,open;
          varying vec2 st;
          void main(){
            st=uv;
            vec3 p=position;
            if(kind==1.){
              float a=sin(t*4.4);
              p.x*=1.+.105*a;
              p.y*=1.-.062*a;
              p.z+=cos(p.x*3.141)*cos(p.y*3.141)*.19;
              p.x+=.055*max(0.,.34-p.y)*cos(t*3.+2.5*p.y);
            }else if(kind==2.){
              if(uv.y>.46)p.y-=.35*(1.-open)*(uv.y-.46)*1.62;
              p.z+=.17*(1.-length(p.xy)*1.67);
            }else{
              p.x+=uv.y*uv.y*.044*sin(t*1.13+uv.x*3.+uv.y*2.);
              p.z+=uv.y*.11*sin(t*.91+uv.x*6.);
            }
            gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
          }`,fragmentShader:`
          uniform sampler2D surface;
          uniform vec3 tint;
          uniform float op,blur;
          varying vec2 st;
          void main(){
            vec4 c=texture2D(surface,st,blur);
            gl_FragColor=vec4(c.rgb*tint,c.a*op);
          }`});l=new Kt(this.shape,u),this.scene.add(l),this.pool.push(l)}let c=l.material.uniforms,h=this.images.get(t);c.surface.value=h,c.t.value=r,c.op.value=o.alpha??1,c.tint.value.set(...o.tint||[1,1,1]),c.kind.value=t==="jelly"?1:t==="shell"?2:0,c.blur.value=o.blur||0,c.open.value=o.open||0,l.position.set(e,i,a),l.visible=!0,l.renderOrder=o.order??0,l.scale.set(s,s*h.image.height/h.image.width,s),l.rotation.z=o.rot||0}finish(){for(let t=this.used;t<this.pool.length;t++)this.pool[t].visible=!1;this.used=0}},ih=class{constructor(t,e){this.canvas=t,this.images=e;let i=new Tc({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"});this.renderer=i,i.setClearColor("#042742"),this.camera=new hi(27,1,10,12e3),this.scene=new cn,this.optics=new Jc,this.bg=Wm(this.scene),this.manta=new Zc(this.scene,this.optics.texture),this.bg.optics.value=this.optics.texture,this.flock=$m(this.scene,e.get("sprat")),this.shoal=new Qc(this.scene,e),this.shells=new th(this.scene,e,this.optics.texture),this.medusae=new eh(this.scene,e),this.kelp=new Yc(this.scene),this.vents=new Hc(this.scene,this.bg),this.flakes=Xm(this.scene),this.bits=new Kr(this.scene),this.auras=new Kr(this.scene),this.auras.mesh.renderOrder=-9,this.wakes=new Kr(this.scene),this.wakes.mesh.renderOrder=7,this.membrane=new qc(this.scene),this.swirls=[new lo(this.scene),new lo(this.scene)],this.lure=new N,this.course=new $c(this.scene),this.swirls[1].mesh.renderOrder=1.75,this.streakSeed=0,this.scenery=new Dd(this.scene,e),this.offset=new tt,this.shake=0,this.flash=0,this.time=0,this.ghost=[],this.wakeSeed=0,this.trail=[],this.amb=0}async prime(){let t=this.renderer.getContext();for(let s of[...new Set(Qt[0].food.concat(Qt[0].danger))])this.renderer.initTexture(this.images.get(s));if(t.isContextLost()||!t.fenceSync)return;let e=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!e)return;t.flush();let i=performance.now();try{for(;!t.isContextLost()&&performance.now()-i<2200&&t.clientWaitSync(e,0,0)===t.TIMEOUT_EXPIRED;)await new Promise(s=>setTimeout(s,12))}finally{t.deleteSync(e)}}reset(){this.shake=this.flash=this.amb=0,this.ghost=[],this.trail=[],this.bits.queue=[],this.wakes.queue=[],this.auras.queue=[],this.membrane.clear();for(let t of this.swirls)t.reset()}resize(t,e,i){this.canvasW=t,this.canvasH=e;let s=t/e;this.h=sm(t,e),this.w=this.h*s,this.d=this.h/(2*Math.tan(this.camera.fov*Math.PI/360)),this.camera.position.z=this.d,this.camera.aspect=s,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1),this.factor=e*i/this.h}fx(t,e,i){let s=this.wakes,r=e.player,{x:a,y:o}=t;if(t.type==="scoreTrial"||t.type==="ignite"||t.type==="cargo"){let l=t.type==="ignite"?[.756,.371,1]:t.by>1||t.rank?Ei:ni;s.ring(a,o,t.rank?184:88,l,.5),s.burst(a,o,t.rank?25:12,l,1.09),this.bits.burst(a,o,t.rank?21:7,tn,.99)}else if(t.type==="wave")this.reset(),s.ring(r.x,r.y,174,ni,.69),s.burst(r.x,r.y,21,tn,1.14);else if(t.type==="eat")this.ghost.push({...t,age:0,fromX:a,fromY:o}),this.bits.burst(a,o,t.big?8:t.gold?7:4,t.gold||t.special?Ei:ni,t.big?1:.62),s.ring(a,o,t.big?54:29,t.gold?Ei:ni,.34),t.big&&(this.shake=Math.max(this.shake,2));else if(t.type==="grow"||t.type==="counter"||t.type==="fever"){let l=t.type==="grow"?ni:Ei;s.burst(a,o,40,l,1.85),this.bits.burst(a,o,8,l,1.1),s.ring(a,o,220,l,.65),s.ring(a,o,140,tn,.44),this.shake=5}else if(t.type==="evade")s.burst(a,o,27,tn,1.3),s.ring(a,o,127,ni,.43),this.shake=3;else if(t.type==="crossing"){let l=[1,.51,.18];s.burst(a-t.dir*51,o,17,l,1.17),this.bits.burst(a-t.dir*49,o,12,tn,.9),s.ring(a-t.dir*46,o,97,l,.46)}else if(t.type==="awaken"){let l=t.key==="shell"?[.77,.51,1]:ni;s.ring(a,o,264,l,.86),s.burst(a,o,36,l,1.5)}else if(t.type==="special"){let l=t.rare?[.81,.65,1]:tn;s.burst(a,o,t.rare?42:26,l,1.36),s.ring(a,o,t.rare?175:97,l)}else if(t.type==="dash"){let l=r.visLen*.132;this.auras.add(a,o,-t.dx*64,-t.dy*64,46,.216,ni,2,{gain:.315,stretch:.77,angle:Math.atan2(t.dy,t.dx)+Math.PI*.5});for(let c=0;c<23;c++){let h=62+Math.random()*305,u=(Math.random()-.5)*2,d=u*133,f=9+Math.random()*r.visLen*.27,v=a-t.dx*f-u*l*t.dy,g=o-t.dy*f+u*l*t.dx;s.add(v,g,-h*t.dx-d*t.dy,-h*t.dy+d*t.dx,1.4+Math.random()**1.4*4.23,.247+Math.random()*.41,ni,1,{gain:.62})}}else if(t.type==="hit"){if(t.shield){this.membrane.strike(t,i.motion);let l=Math.atan2(t.sy-o,t.sx-a),c=r.visLen*.49,h=a+Math.cos(l)*c,u=o+Math.sin(l)*c;s.burst(h,u,16,ni,.87),this.bits.burst(h,u,5,[.32,.675,.78],.74)}else s.burst(a,o,29,qm),s.ring(a,o,151,qm);t.shield||(this.flash=1,this.shake=10)}else t.type==="vent"?(s.burst(a,o,14,Ei),this.shake=3.75):t.type==="end"&&t.won?(s.burst(r.x,r.y,74,Ei,2.4),s.ring(r.x,r.y,Math.max(235,r.len*.68),Ei,.87),this.bits.burst(r.x,r.y,9,tn,1.28),this.shake=Math.min(this.shake,3)):t.type==="lunge"&&s.burst(a,o,15,tn);i.motion||(this.shake=0)}drawFish(t,e,i={}){let s=this.w,r=this.h,a=i.z||0,o=1-a/this.d;return this.negative&&(i.flare=0,i.weak=0,i.detail=!0,i.inspect=F((e*this.factor-53)/463)),this.shoal.render(t,(t.x-s*.5)*o,(r*.5-t.y)*o,e*o,i)}home(t,e,i,s){let r=this.w,a=this.h,o=r/a<=1.00001,l=(e?.x??.5)-.5,c=(e?.y??.5)-.5,h=i.motion?1:.24,u=s?o?.5:.625:o?.53:.716,d=s?o?.32:.465:o?.28:.464,f=o?Math.min(r*.84,a*.62):Math.min(r*.51,a*.997),v=r*u+Math.sin(t*.57)*h*10+l*h*17,g=a*d+Math.sin(t*.82)*h*12+c*h*19,p=t*2.86,m={key:"sunfin",x:v,y:g,dir:-1,phase:p,pitch:.13+Math.sin(t*.57)*.046-c*.094*h},x=this.scenery;if(s||(Lm(t,r,a,this.offset,(_,y,w)=>this.drawFish(_,y,w)),this.bits.draw(v-30,g-36,f*.74,f*.57,ni,.112)),this.bg.subject.value.set(v/r,1-g/a,f,0),this.drawFish(m,f,{z:78,yaw:.227+Math.cos(t*.58)*.082+l*.114*h,roll:-.065+.069*Math.cos(t*.043+p*.3),motion:.89,eyes:[F(this.offset.x*1.76-.23,-.83,.67)+.127*Math.tanh(6*Math.sin(t*.976)),-this.offset.y*1.32-.052*Math.sin(t*2.1)],bite:-.339+.073*Math.sin(3.17*t)+.46*Math.pow((1+Math.cos(t*.794+2.74))*.5,26),detail:!0,haze:.017,skin:s?.skin??i.skin,order:10}),!s){let y=1-209/this.d;x.show("fan",(-r/2+30+l*13)*y,(-a/2+4)*y,Math.min(334,r*.23)*y,t,209,{tint:[.38,.41,.53],blur:2.5,rot:-.23,order:17}),x.show("fan",(r/2+l*31+27)*y,(-a/2-48)*y,Math.min(331,r*.247)*y,t+4,209,{tint:[.31,.45,.59],blur:2.16,rot:.38,order:17})}}drawHazards(t,e,i){let s=this.scenery,r=this.bits,a=this.w,o=this.h;if(t.current){let h=t.current.y,u=Math.abs(t.flow(h))/t.current.force;this.auras.draw(a*.5,h,a*.86,112,[.19,.827,.751],.073*u,4)}for(let h of t.hazards){let u=h.x-a/2,d=o/2-h.y;h.type==="jelly"?this.medusae.show(h,t,e,this.d,this.auras,this.factor):h.type==="shell"?this.shells.show(h,t,e,i,this.d,this.bits,this.auras):this.vents.show(h,t,e,i,this.d,this.wakes,this.auras,this.detail)}let l=66,c=42;t.level===1?(s.show("weed",-a/2,-o/2+c,274,e,l,{tint:[.4,.56,.59],blur:1.67,order:16}),s.show("weed",a/2+30,-o/2+c,285,e+5,l,{tint:[.32,.47,.58],blur:1.44,order:16})):(t.level===0||t.level===2)&&s.show("fan",-a/2,-o/2,193,e,l,{tint:[.65,.59,.63],blur:1.78,order:16})}outroPose(t,e){let i=t.player,s=t.outro||0,r=t.done.won,a=pt(i.visLen,i.len,1-Math.exp(-s*4.5)),o=F(s/(t.level===5?1.45:1.13)),l=o*o*(3-2*o),c=Math.min(this.w*.47,a*.57),h=F(i.x+i.dir*144,c,this.w-c),u=pt(h,this.w*.5,e.motion?.44:0),d=F(i.y,this.h*.445,this.h*.734),f=r?pt(i.x,u,l):i.x,v=r?pt(i.y,d,l):i.y+s*21,g=r?Math.min(this.w*.91,a*(1+l*.153)):a,p=Math.exp(-s*5);return{...i,x:f,y:v,turn:Math.max(0,i.turn-s*7),phase:i.phase+s*3.73,visLen:g,len:g,vx:i.vx*p,vy:i.vy*p,glow:i.glow*p,feed:i.feed*p,bite:Math.max(0,i.bite-s*.64),pitch:pt(i.pitch,r?-.079:.31,1-Math.exp(-s*3.68))}}play(t,e,i,s){let r=this.bits,a=t.outro||0,o=t.done?this.outroPose(t,s):t.player,l=t.done?.won?F(a/1.3):0;this.flakes.uniforms.hull.value.set(o.x,this.h-o.y,o.visLen*.442,s.motion?.21+.63*F(Math.hypot(o.vx,o.vy)/840):.12),this.bg.subject.value.set(o.x/this.w,1-o.y/this.h,o.visLen*1.27,1),this.drawHazards(t,e,i),t.trial&&!a&&!this.negative&&this.course.render(this,t,e),t.level===4&&this.shoal.setVents(this.vents.warp,this.w,this.h);for(let g of t.fish){let p=-48+g.id%11*2.56,m=a?{...g,x:g.x+g.vx*a*.4,y:g.y+g.vy*a*.4,phase:g.phase+a*2.1}:g,x=this.drawFish(m,g.len,{individual:g.id,detail:g.key==="shark",haze:.072+g.id%7*.008+l*.52,alpha:1-l*.67,order:2,z:p,flare:g.mode==="windup"?.11+Math.sin(g.wait*25)*.1:0,bite:g.mode==="charge"?.94:void 0,tint:g.gold?[1.31,1.05,.48]:void 0});if(!a){if(g.mode==="charge"&&i&&Math.random()<i*45&&r.add(g.x-g.dir*g.len*.34,g.y,0,0,4,.44,ni),!this.negative&&(g.supply||t.evo?.target===g||t.evo?.seek===g)){let _=g.supply?[.87,.48,1]:t.evo?.target===g?Ei:[.47,1,.77],y=.77+.23*Math.sin(e*6.93);this.auras.draw(g.x,g.y,g.len*1.42,g.len*.78,_,y*.58),this.wakes.draw(g.x-g.len*.316*g.dir,g.y-4,8,8,_,.91*y,3,e)}if(g.gold&&(r.draw(g.x,g.y,g.len*.88,g.len*.63,Ei,.42),r.draw(g.x-g.len*.21*g.dir,g.y-g.len*.11,14,16,tn,.8,3,e)),g.heal&&!this.negative&&r.draw(g.x,g.y,79,69,ni,.35),g.key==="angler"){let _=x.material.uniforms,y=_.swim.value,w=_.nature.value.w,T=this.lure.set(-.462-.019*y.z,.182+.013*y.z,Math.sin(g.phase-.26)*.018*y.y).multiplyScalar(x.scale.x).applyQuaternion(x.quaternion).add(x.position),A=1-T.z/this.d,C=this.w*.5+T.x/A,M=this.h*.5-T.y/A,b=g.len*(.218+.049*w),E=Math.min(1,.17+Math.abs(Math.cos(x.rotation.y)));r.draw(C,M,b,b,tn,.55*w*E),r.draw(C,M,b*.26,b*.26,Ei,.48*w*E,3,e*.43+g.id)}(g.key==="lantern"||g.key==="hatchet"||g.key==="viper")&&r.draw(g.x,g.y,55,20,ni,.22)}}let c=t.boss,h=c?.mode==="charge"?c:t.fish.find(g=>g.mode==="charge");this.swirls[0].update(a?null:o,i,this.w,this.h,o.dash>0,t.fever>0,s.motion?.93:.37),this.swirls[1].update(a?null:h,i,this.w,this.h,!0,!1,s.motion?.677:.27),c&&Im(this,c,e,i,s.motion);for(let g of this.ghost){g.age+=i;let p=F(g.age/(g.boss?.535:g.big?.225:.133)),m=ue(o,.35-p*.23);g.x=pt(g.fromX,m.x,Math.sqrt(p)),g.y=pt(g.fromY,m.y,Math.sqrt(p)),this.drawFish(g,g.len*(1-p*.91),{order:5,z:12,alpha:1-p*p,flare:p})}this.ghost=this.ghost.filter(g=>g.age<(g.boss?.535:g.big?.225:.133));let u=o.visLen,d=Math.hypot(o.vx,o.vy),f=d>80,v=ue(o,.4);if(!this.negative&&o.feed>.02&&this.wakes.draw(v.x,v.y,47,40,tn,o.feed*1.26),!this.negative&&!a&&o.immune>.01&&t.hits>0&&o.immune<2.1&&!o.shield&&this.wakes.draw(o.x,o.y,u*.65,u*.63,ni,.14+.072*Math.sin(e*16),2),this.negative||this.membrane.show(o,this,i,o.shield&&!a),t.fever&&!a&&this.wakes.draw(o.x,o.y,u,u*.61,Ei,.43),o.glow>0&&this.wakes.draw(o.x,o.y,u,u,ni,o.glow*.7),l>0&&(this.wakes.draw(o.x,o.y,u*1.22,u*.89,Ei,.44*l),i>0&&Math.random()<i*42)){let g=Math.random()*ie,p=u*(.37+Math.random()*.32);r.add(o.x+Math.cos(g)*p,o.y+Math.sin(g)*p*.63,Math.cos(g)*32,-56-Math.random()*60,4+Math.random()*12,.61,tn,3,{angle:g,gain:.72})}if(i>0){for(this.wakeSeed+=i*(f?22:2),o.dash>0&&(this.wakeSeed+=i*36);this.wakeSeed>=1;){this.wakeSeed--;let g=ue(o,-.39);this.wakes.add(g.x,g.y+(Math.random()-.5)*u*.14,-o.vx*.117+Math.random()*28-14,-o.vy*.14+Math.random()*42-21,(2.2+Math.random()*3)*(1+t.tier*.119),.32+Math.random()*.45,t.fever?Ei:ni,1,{gain:.72})}if(!a&&(o.dash>0||t.fever>0)){let g=Math.atan2(o.vy,o.vx),p=ue(o,-.36);for(this.streakSeed+=i*(o.dash>0?59:23);this.streakSeed>=1;){this.streakSeed--;let m=o.dash>0?1:.66;this.wakes.add(p.x+Math.random()*20-10,p.y+Math.random()*31-16,-o.vx*.39,-o.vy*.38,(54+Math.random()*25)*m,.28,t.fever?Ei:ni,4,{angle:g,stretch:.036,gain:.37})}}}this.drawFish(o,u*(1+o.feed*.14),{order:12,z:51,detail:!0,skin:s.skin,haze:0,flare:o.glow*.19+(!a&&o.immune>0&&o.immune<1.94?.105+.092*Math.sin(e*23):0),motion:.4+F(d*.0023,0,1.24)})}render(t,e,i,s,r=null,a=null){this.time+=t,this.amb+=t*(i.motion?1:.27);let o=this.time,l=this.amb,c=this.w,h=this.h,u=a??e?.level??r?.level??0,d=Qt[u],f=this.images.get(d.id),v=e?0:1;this.shake*=Math.exp(-t*9.6),this.flash*=Math.exp(-t*4);let g=Math.sin(o*104)*this.shake,p=Math.cos(o*130)*this.shake*.64;this.camera.position.set(g,p,this.d);let m=e?e.player.x/c:s?.x??.5,x=e?e.player.y/h:s?.y??.5;this.offset.x=Ue(this.offset.x,m-.5,3.1,t),this.offset.y=Ue(this.offset.y,.5-x,3.1,t);let _=this.bg,y=i.quality==="high"?2:i.quality==="low"||this.factor<.68?0:1;this.detail=y,this.membrane.mesh.visible=!1,this.foundry&&(this.foundry.mesh.visible=!1);for(let M of this.swirls)M.mesh.visible=!1;this.vents.begin(),this.course.hide(),u===4&&this.vents.prepare(),this.optics.update(this.renderer,l,y),_.lite.value=y===0?1:0,_.field.value.set(c,h),_.view.value=f,_.ratio.value=c/h/(f.image.width/f.image.height),_.t.value=l,_.parallax.value.copy(this.offset).multiplyScalar(i.motion?.028:0),_.parallax.value.x+=.002*Math.sin(l*.63)+g/c,_.parallax.value.y+=.002*Math.cos(l*.45)+p/h,_.dim.value=1-v,_.hot.value=this.negative?0:this.flash,_.area.value=u,_.tide.value=e?.fever?1:0;let w=this.flock;w.clock.value=l,w.area.value=u,w.anchor.value.copy(this.offset).multiplyScalar(i.motion?1:0),w.w.value=c,w.h.value=h,w.menu.value=v,w.water.value.copy(Ld[u]);let T=this.flakes.uniforms;T.hull.value.set(0,0,0,0),T.pursuit.value.set(0,0,0,0),_.umbra.value.set(0,0,0,0),T.clock.value=l,T.factor.value=this.factor,T.optics.value=this.optics.texture,T.area.value=u,T.field.value.set(c,h);let A=e?.current;T.current.value.set(A?h-A.y:-200,A?e.flow(A.y)*.51:0,0),T.strength.value=v?.96:.78,T.cam.value.copy(this.offset).multiplyScalar(i.motion?-.061:0),this.flakes.geom.setDrawRange(0,this.factor<.75?980:v?2340:1830),this.manta.update(this,l,u,e,r,Ld[u]),this.kelp.update(e,l,this.offset,this.optics.texture,i.motion),this.bits.reset(c,h,t),this.wakes.reset(c,h,t),this.auras.reset(c,h,t),this.shells.begin(),this.medusae.begin(),this.negative&&(this.wakes.c=0,this.bits.c=0),this.shoal.columnLens.set(1/(c*this.factor),1/(h*this.factor),_.ratio.value,u);let C=this.negative?.viewport;C?(this.shoal.columnLens.x=1/C.z,this.shoal.columnLens.y=1/C.w,this.shoal.columnShift.set(-C.x/C.z,-C.y/C.w)):this.shoal.columnShift.set(0,0),this.shoal.occluder=_.umbra.value,this.shoal.begin(o,Ld[u],this.optics.texture,f,u),e?this.play(e,o,t,i):r?.kind==="cabinet"?(this.foundry??(this.foundry=new jc(this.scene)),this.foundry.show(this,r,l,t,i.motion)):r?.kind?xm(this,r,l,t,i):this.home(l,s,i,r),this.shoal.end(),this.shells.end(),this.medusae.end(),this.vents.end(),this.bits.finish(),this.wakes.finish(),this.auras.finish(),this.scenery.finish(),this.vents.project(this.renderer,h,this.factor,y),this.negative&&this.renderer.setRenderTarget(this.negative),this.renderer.render(this.scene,this.camera)}};var nh=class{constructor(){this.fps=0,this.reset()}reset(){this.scale=1,this.stable=0,this.elapsed=0,this.count=0,this.debt=0,this.previousRaise=1/0}sample(t,e){if(t<=0||!Number.isFinite(t)||t>=.2||(this.count++,this.elapsed+=t,this.elapsed<2.6))return!1;let i=this.elapsed;this.fps=Math.round(this.count/i),this.elapsed=this.count=0;let s=this.scale;return e?(this.previousRaise+=i,this.debt=Math.max(0,this.debt-i),this.fps<45?(this.previousRaise<7.9&&(this.debt=37),this.scale=Math.max(.62,s-.14),this.stable=0):this.fps>=56&&s<1?(this.stable+=i,this.stable>=7.76&&this.debt===0&&(this.scale=Math.min(1,Math.round((s+.07)*100)/100),this.previousRaise=0,this.stable=0)):this.stable=0,this.scale!==s):!1}};function Ym(n,t,e,i){let s=Math.min(e/Math.max(n,t),Math.sqrt(i/(n*t)));return[Math.max(2,Math.round(n*s)),Math.max(2,Math.round(t*s))]}var sh=class{constructor(t=.5,e=.5){this.origin=[t,e],this.reset()}reset(){this.zoom=1,this.exposure=0,this.aperture=1,this.film=0,this.x=this.y=.5,[this.fx,this.fy]=this.origin,this.grid=!1,this.clean=!1}project(t,e){return[this.x+(t-.5)/this.zoom,this.y+(e-.5)/this.zoom]}focus(t,e){[this.fx,this.fy]=this.project(t,e)}subject(){return[.5+this.zoom*(this.fx-this.x),.5+this.zoom*(this.fy-this.y)]}pan(t,e){let i=.5/this.zoom;this.x=F(t,i,1-i),this.y=F(e,i,1-i)}scale(t,e=.5,i=.5){let[s,r]=this.project(e,i);this.zoom=F(t,1,3.5),this.pan(s-(e-.5)/this.zoom,r-(i-.5)/this.zoom)}reframe(t){let[e,i]=this.subject();this.scale(t,F(e),F(i))}};function _b(n,t,e,i=16384){let s=Math.max(1,Math.min(n.zoom*.858,i/Math.max(t,e))),r=Math.round(t*s),a=Math.round(e*s),o=F(Math.round(n.x*r-.5*t),0,r-t),l=F(Math.round((1-n.y)*a-.5*e),0,a-e);return{x:o,y:l,W:r,H:a,w:t,h:e}}function Jm(n,t){if(!n)return!1;let{x:e,y:i,W:s,H:r,w:a,h:o}=n,l=.5/t.zoom;return(t.x-l)*s>=e-.45&&(t.x+l)*s<=e+a+.45&&(1-t.y-l)*r>=i-.45&&(1-t.y+l)*r<=i+o+.45}function Mb(n,t,e){return t.zoom<1.29?!1:Jm(n,t)?Math.max(n.W,n.H)<e-1&&t.zoom>n.W/n.w*1.44:!0}function Zm(n,t){return new qe(n,t,{depthTexture:new kn(n,t,zi),depthBuffer:!0,generateMipmaps:!0,minFilter:ji})}var jm=`
  varying vec2 coords;
  void main(){
    coords=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }`,wb=`
  varying vec2 coords;
  uniform sampler2D film;
  uniform sampler2D range,referenceDepth;
  uniform vec4 crop;
  uniform vec3 windowUV;
  uniform vec2 focus;
  uniform vec2 pixel;
  uniform vec3 metric;
  uniform vec3 control;
  uniform float saving;
  float eyeDistance(float d){
    return metric.x*metric.y/(metric.y-d*(metric.y-metric.x));
  }
  float distanceTo(vec2 p){return eyeDistance(texture2D(range,p).x);}
  vec3 look(vec3 c,float tone){
    float grey=dot(c,vec3(.228,.686,.086));
    float highlight=smoothstep(.56,.97,grey);
    float shade=1.-smoothstep(.0,.52,grey);
    if(tone>.5&&tone<1.5){
      c=mix(vec3(grey),c,1.068);
      c*=vec3(1.194,1.053,.885);
      c+=vec3(.103,.053,.008)*grey+vec3(.079,.026,.0)*highlight;
      c+=vec3(.033,.019,.009)*shade;
    }else if(tone>1.5&&tone<2.5){
      c=mix(vec3(grey),c,1.19)*vec3(.874,1.057,1.109);
      c+=vec3(-.014,.037,.046)*(1.-highlight);
      c+=vec3(.076,.074,.119)*highlight;
      c=(c-.37)*1.137+.37;
    }else if(tone>2.5){
      float silver=clamp(grey+.167*c.r-.112*c.b,0.,1.);
      silver=.38*silver+.62*smoothstep(.028,.883,silver);
      c=mix(vec3(.017,.034,.05),vec3(1.037,1.018,.968),silver);
    }
    return c;
  }
  void main(){
    vec2 q=coords;
    if(saving>.5)q.y=1.-q.y; // WebGL readback rows run bottom to top
    vec2 uv=(windowUV.xy+(q-.5)/windowUV.z-crop.xy)*crop.zw;
    vec3 c=texture2D(film,uv).rgb;
    float f=eyeDistance(texture2D(referenceDepth,focus).x);
    float d=distanceTo(uv);
    float field=control.x;
    // Circle of confusion, relative to the selected plane. Keep the
    // foreground contour clean while the distant caustics become bokeh.
    float delta=max(0.,abs(1.-f/d)*metric.z-3.);
    float blur=smoothstep(0.,131.,delta)*.74+.26*smoothstep(11.,566.,delta);
    float radius=blur*field;
    if(radius>.06){
      vec3 sum=c*.235;
      float total=.235;
      vec2 axis=vec2(1.,0.);
      float lod=max(0.,log2(max(1.,radius))*.71-.56);
      for(int i=0;i<24;i++){
        float ring=sqrt((float(i)+.42)/24.);
        vec2 p=uv+axis*pixel*ring*radius;
        axis=mat2(-.7373689,.6754903,-.6754903,-.7373689)*axis;
        float fd=distanceTo(p);
        // Protect the focused plane, not every out-of-focus silhouette.
        float coc=abs(1.-f/fd)*metric.z;
        float protectedEdge=1.-smoothstep(2.,49.,min(coc,delta));
        float k=1.-.994*protectedEdge*smoothstep(.0,65.,abs(fd-d));
        vec3 v=texture2DLodEXT(film,p,lod).rgb;
        float light=dot(v,vec3(.243,.646,.111));
        k*=1.+1.74*smoothstep(.56,1.,light);
        sum+=v*k;
        total+=k;
      }
      c=mix(c,sum/total,smoothstep(.0,1.52,radius));
    }
    if(field>0.&&radius<1.5){
      vec3 blurred=texture2DLodEXT(film,uv,1.43).rgb;
      c+=.163*(c-blurred)*(1.-smoothstep(.12,1.5,radius));
    }
    c=look(c,control.z);
    if(control.z>1.5&&control.z<2.5){
      // A soft shoulder preserves blue gradients above the thermocline.
      c=min(c,vec3(.724))+vec3(.273)*(1.-exp(-max(c-.724,0.)/.294));
    }
    c=1.-pow(clamp(1.-c,0.,1.),vec3(exp2(.87*control.y)));
    float falloff=dot(q-.5,q-.5);
    c*=1.-falloff*falloff*(control.z>.5?.636:.217);
    float x=dot(gl_FragCoord.xy,vec2(.06711056,.00583715));
    c+=(fract(52.982*fract(x))-.5)*(control.z>2.5?.027:.005);
    gl_FragColor=vec4(c,1.);
  }`,Sb=`
  uniform sampler2D referenceDepth;
  uniform vec2 center,reach;
  uniform vec3 metric;
  varying vec2 coords;
  void main(){
    vec2 st=center+(coords-.5)*reach;
    float raw=texture2D(referenceDepth,st).x;
    float d=metric.x*metric.y/(metric.y-raw*(metric.y-metric.x));
    float ratio=d/metric.z;
    float hit=ratio>.39&&ratio<1.55&&st.x>0.&&st.y>0.&&st.x<1.&&st.y<1.?1.:0.;
    gl_FragColor=vec4(hit,0.,0.,1.);
  }`;function Tb(n){let t=(s,r)=>n[(s+r*41)*4]>0?1:0,e=401,i=null;for(let s=1;s<=39;s++)for(let r=1;r<=39;r++){if(!t(r,s))continue;let a=(r-20)**2+(s-20)**2;if(a>=e)continue;let o=0;for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++)o+=t(r+c,s+h);let l=a+(9-o)*13;l>=e||o<3||(i=[(r-20)/41,(s-20)/41],e=l)}return i}var rh=class{constructor(){this.scene=new cn,this.cam=new jn(-1,1,1,-1,0,2);let t=this.u={film:{value:null},range:{value:null},control:{value:new N},referenceDepth:{value:null},crop:{value:new ee},metric:{value:new N},pixel:{value:new tt},windowUV:{value:new N},focus:{value:new tt},saving:{value:0}},e=this.quad=new Kt(new We(2,2),new Jt({vertexShader:jm,fragmentShader:wb,depthTest:!1,depthWrite:!1,uniforms:t}));e.frustumCulled=!1,this.scene.add(e),this.mask=new Uint8Array(1681*4),this.probe=new qe(41,41,{depthBuffer:!1}),this.spot=new Jt({vertexShader:jm,fragmentShader:Sb,depthTest:!1,depthWrite:!1,uniforms:{metric:t.metric,referenceDepth:t.referenceDepth,center:{value:new tt},reach:{value:new tt}}})}expose(t,e,i){let{camera:s,renderer:r}=t;this.renderer=r;let a=t.canvasW,o=t.canvasH,l=Math.min(a,o)<620||navigator.deviceMemory<=4,c=r.capabilities.maxTextureSize,[h,u]=Ym(a,o,Math.min(c,l?2400:3840),l?363e4:834e4),[d,f]=Ym(a,o,Math.min(c,l?1920:2560),l?224e4:416e4);this.output=[d,f],clearTimeout(this.timer),this.rect=null,(this.frame?.width!==h||this.frame?.height!==u)&&(this.frame?.dispose(),this.fine?.dispose(),this.fine=null,this.frame=Zm(h,u));let v=r.getContext();this.maxSpan=Math.min(...v.getParameter(v.MAX_VIEWPORT_DIMS)),this.mobile=l,this.ocean=t,this.world=e,this.prefs=i,this.exposure(this.frame),this.u.referenceDepth.value=this.frame.depthTexture,this.u.metric.value.set(s.near,s.far,t.d)}exposure(t){let e=this.ocean,i=e.factor;try{e.factor=t.viewport.w/e.h,e.negative=t,e.render(0,this.world,{...this.prefs,quality:"high"})}finally{e.negative=null,e.factor=i,this.renderer.setRenderTarget(null)}}ready(t){return!Mb(this.rect,t,this.maxSpan)}autofocus(t,e){let i=this.renderer,s=this.spot.uniforms;s.center.value.set(t.fx,1-t.fy),s.reach.value.set(2*e/this.ocean.canvasW/t.zoom,2*e/this.ocean.canvasH/t.zoom);let r=this.quad.material;try{this.quad.material=this.spot,i.setRenderTarget(this.probe),i.render(this.scene,this.cam),i.readRenderTargetPixels(this.probe,0,0,41,41,this.mask);let a=Tb(this.mask);return a?(t.fx+=a[0]*s.reach.value.x,t.fy-=a[1]*s.reach.value.y,!0):!1}finally{this.quad.material=r,i.setRenderTarget(null)}}develop(t){if(clearTimeout(this.timer),this.ready(t))return;let e=this.frame.width,i=this.frame.height;this.fine||(this.fine=Zm(e,i));let s=_b(t,e,i,this.maxSpan);this.fine.viewport.set(-s.x,-s.y,s.W,s.H),this.exposure(this.fine),this.rect=s}draw(t){let e=this.u,i=this.renderer;clearTimeout(this.timer),this.ready(t)||(this.timer=setTimeout(()=>{this.develop(t),this.draw(t)},163));let r=t.zoom>=1.29&&Jm(this.rect,t)?this.fine:this.frame,{width:a,height:o}=r,l=r.viewport;e.film.value=r.texture,e.range.value=r.depthTexture,e.crop.value.set(-l.x/l.z,-l.y/l.w,l.z/a,l.w/o),e.pixel.value.set(1/a,1/o),e.windowUV.value.set(t.x,1-t.y,t.zoom),e.focus.value.set(t.fx,1-t.fy);let c=Math.min(l.z,l.w)/1080*Math.pow(t.zoom,-.695);e.control.value.set([0,3.69,7.62,13.6][t.aperture]*c,t.exposure,t.film),i.render(this.scene,this.cam)}async export(t){this.develop(t);let[e,i]=this.output,s=this.renderer,r=document.createElement("canvas");r.width=e,r.height=i;let a=r.getContext("2d",{alpha:!1}),o=new Uint8Array(e*i*4),l=new qe(e,i,{depthBuffer:!1});try{this.u.saving.value=1,s.setRenderTarget(l),this.draw(t),s.readRenderTargetPixels(l,0,0,e,i,o)}finally{s.setRenderTarget(null),this.u.saving.value=0,l.dispose()}return a.putImageData(new ImageData(new Uint8ClampedArray(o.buffer),e,i),0,0),new Promise((c,h)=>r.toBlob(u=>{r.width=1,r.height=1,u?c(u):h(new Error("Image encoding failed"))},"image/png"))}dispose(){clearTimeout(this.timer),this.fine?.dispose(),this.spot.dispose(),this.probe.dispose(),this.frame?.dispose(),this.quad.material.dispose(),this.quad.geometry.dispose(),this.frame=null}};var Ab={export:'<path d="M4 16v4h16v-4M12 3v12m-5-5.5 5 5.5 5-5.5"/>',import:'<path d="M4 16v4h16v-4M12 15V3m-5 5.5L12 3l5 5.5"/>',camera:'<path d="M3.7 6.7h3.4L9.3 4h5.4l2.2 2.7h3.4A1.7 1.7 0 0 1 22 8.4v10a1.7 1.7 0 0 1-1.7 1.7H3.7A1.7 1.7 0 0 1 2 18.4v-10a1.7 1.7 0 0 1 1.7-1.7Z"/><circle cx="12" cy="13" r="4.4"/><path d="M18.4 9.3h.1"/>',grid:'<rect x="2" y="3" width="20" height="18" rx="1"/><path d="M8.66 3v18M15.34 3v18M2 9h20M2 15h20" stroke-width="1.24"/>',frame:'<path d="M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5"/><circle cx="12" cy="12" r="3.2"/>',focus:'<circle cx="12" cy="12" r="10"/><path d="m9 7-4 11m7-15L5 18m2-11h13m-11 0 9 12m2-8L7 18m12-2h-13" stroke-width="1.1"/>',exposure:'<circle cx="12" cy="12" r="9.5"/><path d="M5.3 18.7 18.7 5.3A9.5 9.5 0 0 1 5.3 18.7Z" stroke="none" fill="currentColor"/>',hidden:'<path d="M5 5 19 19M9.8 5.6A13 13 0 0 1 22 12c-.9 1.9-1.98 3.16-3.51 4.31M15 18c-4.87 1.65-10.51-.62-13-6 1.01-2.18 2.35-3.97 4.51-5.16M10 10a3.02 3.02 0 0 0 4.17 4.23"/>',zoom:'<circle cx="10.3" cy="10.3" r="7.22"/><path d="M15.5 15.5 21 21M7 10.3h6.6M10.3 7v6.6"/>',minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14M12 5v14"/>',audio:'<path d="M3 9v6h4l5 4V5L7 9H3Z" fill="currentColor"/><path d="M16 8a5.5 5.5 0 0 1 0 8m3-11a9.6 9.6 0 0 1 0 14"/>',mute:'<path d="M3 9v6h4l5 4V5L7 9H3Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',gear:'<path d="m10 2-.45 2.1-1.9.96-2.23-.6-2.05 3.5 1.52 1.67v2.8l-1.52 1.68L5.42 18l2.23-.6 1.9 1L10 21h4l.54-2.54 1.9-1.04 2.12.52 2.16-3.68-1.55-1.83V9.8l1.56-1.84-2.15-3.52-2.12.62-1.9-.96L14 2Z" transform="translate(0 .5)"/><circle cx="12" cy="12" r="3.6"/>',expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',shrink:'<path d="M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5"/>',play:'<path d="M6 3.7c0-1 1.1-1.48 2-.93l13 8.18c.85.52.85 1.6 0 2.11L8 21.23c-.9.55-2 .07-2-.93Z" stroke="none" fill="currentColor"/>',pause:'<rect x="5" y="4" height="16" width="4.75" rx="1.2" fill="currentColor" stroke="none"/><rect x="14.25" y="4" height="16" width="4.75" rx="1.2" fill="currentColor" stroke="none"/>',map:'<path d="m2.6 6.1 6.5-2.6 6.2 2.6L21.4 4v14l-6.1 2.4-6.2-2.6L2.6 20Zm6.5-2.6v14.3m6.2-11.7v14.3"/>',repeat:'<path d="M12 12C9 8 8 6.9 6 6.9a5.1 5.1 0 0 0 0 10.2c2 0 3-1.1 6-5.1s4-5.1 6-5.1a5.1 5.1 0 0 1 0 10.2c-2 0-3-1.1-6-5.1Z"/>',book:'<path d="M12 6.1C8.6 4.4 5.6 4 2 4.8v14c3.8-.75 6.8-.26 10 1.22 3.2-1.48 6.2-1.97 10-1.22v-14c-3.6-.8-6.6-.4-10 1.3Zm0 0V20M5.3 9.1l3.55.42m-3.55 3 3.55.53m6.32-3.53 3.52-.42m-3.52 4 3.52-.54"/>',question:'<circle cx="12" cy="12" r="9.5"/><path d="M8.8 9.3a3.25 3.25 0 0 1 6.47.07c0 2.66-3.27 2.33-3.27 4.54m0 3.1V17"/>',fish:'<path d="M2 12c4-5 10-8.4 16-1.9l4-3.4-.8 5.3.8 5.3-4-3.35C12 20.5 6 17 2 12Zm16-1.9v3.85M8.5 7.8c2.15 2.13 2.3 6.08 0 8.4"/><circle cx="6" cy="11.6" r=".5"/><path d="m9 7 2.5-3 3 3.6"/>',wave:'<path d="M1 11c4.8 0 8.7-.25 11.6-3.2C16.9 3.3 22 3.65 22 9c-1.5-2.8-6.3-1.7-5 2.2 1 2.8 3.2 3.1 5 3.8M2 15c3.4 1 6.5-.1 9-1.9M2 19c5 1.5 6.6-.55 10-1 3.5-.45 6 2.55 10 1"/>',dash:'<path d="m3 5 8 7-8 7m10-14 8 7-8 7" stroke-width="3"/>',arrow:'<path d="m6.5 4.5 8 7.5-8 7.5"/>',back:'<path d="M21 12H3m8-8-8 8 8 8"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',star:'<path d="m12 1.7 3.35 6.5 7.1 1.3-5.1 5.1.9 7.21L12 18.46l-6.25 3.35.9-7.21-5.1-5.1 7.1-1.3Z" fill="currentColor" stroke-width=".75"/>',heart:'<path d="M12 21S1.75 14.85 1.75 8.65c0-5.24 6.27-7.73 10.25-2.9 3.98-4.83 10.25-2.34 10.25 2.9C22.25 14.85 12 21 12 21Z" fill="currentColor" stroke="none"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',restart:'<path d="M3.25 10A8.9 8.9 0 1 1 5 17M3 4v6h6"/>',check:'<path d="m3 12 5.4 5.4L21 5" stroke-width="2.6"/>',home:'<path d="m2 11 10-9 10 9m-3-2v12h-5v-7h-4v7H5V9"/>',mouse:'<rect x="5" y="2" rx="7" width="14" height="20"/><path d="M12 6v4"/>',move:'<path d="M5 2.5 21 13l-7.5.45-3.9 7.6Z"/>',alert:'<path d="M10.47 4.4a1.78 1.78 0 0 1 3.06 0L22 18.8c.62 1.1-.2 2.2-1.6 2.2H3.6c-1.4 0-2.22-1.1-1.6-2.2Z" fill="currentColor" stroke="none"/><path d="M12 9v5m0 3v.2" stroke="#320f15" stroke-width="2.5"/>',crest:'<path d="m2 5 10 5L22 5l-2 5-8 9-8-9Z" fill="currentColor" stroke-width=".7"/>',target:'<path d="m12 1 9 11-9 11L3 12Z"/><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/>',compass:'<circle cx="12" cy="12" r="9.5"/><path d="m17.2 6.7-3.16 7.22-7.2 3.28L10 10Z" fill="currentColor" stroke-width="1"/>',trial:'<path d="M9 2h6m-3 0v3m6.4 2 2-2M15.5 9.4 12 14"/><circle cx="12" cy="13.4" r="8.75"/><circle cx="12" cy="13.4" r=".93"/>',trophy:'<path d="M6.5 3h11v5c0 4.3-2.5 7.2-5.5 7.2S6.5 12 6.5 8ZM6 5H2c0 5 2 7 5 7m11-7h4c0 5-2 7-5 7m-5 3.5V20m-5 1h10"/>',time:'<circle cx="12" cy="12" r="9.6"/><path d="M12 6.5v6l3.9 2.6"/>',shield:'<path d="m12 2 8 3v6c0 5.3-3.5 8.31-8 11-4.5-2.69-8-5.7-8-11V5Z"/><path d="M12 7v9M8 11h8"/>',gamepad:'<path d="M8.1 5h7.8c3.5 0 4.8 1 5.7 6l.85 5.5c.5 3.6-2.6 4.2-4.6 2.1L15.2 16H8.8l-2.65 2.6c-2 2.1-5.1 1.5-4.6-2.1L2.4 11C3.3 6 4.6 5 8.1 5Z"/><path d="M5.5 10.5h5m-2.5-2.4v4.8m8-.9v.1m2-3v.1"/>'},Bt=(n,t="")=>`<svg aria-hidden="true" class="icon ${t}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">${Ab[n]||""}</svg>`,Ze=(n,t,e,i="round")=>`<button type="button" class="${i}" data-do="${n}" aria-label="${t}" title="${t}">${Bt(e)}</button>`,Xe=(n,t,e="play",i="")=>`<button class="gold ${i}" data-do="${n}"><span>${Bt(e)}${t}</span></button>`,Pe=(n,t,e,i="")=>`<button class="link ${i}" data-do="${n}">${Bt(e)}<span>${t}</span></button>`;var t0=["原色","日照","冷翠","银盐"],ta=[{icon:"zoom",label:"变焦",key:"zoom",min:1,max:3.5,step:.05,value:n=>n.toFixed(2).replace(/0$/,"")+"×"},{icon:"focus",label:"光圈",key:"aperture",min:0,max:3,step:1,value:n=>["f/16","f/5.6","f/2.8","f/1.8"][n]},{icon:"exposure",label:"曝光",key:"exposure",min:-1.5,max:1.5,step:.1,value:n=>(n>0?"+":"")+n.toFixed(1)}],Qr=n=>Math.round(n*1e3)/1e3,Km=(n,t)=>[(n.x+t.x)*.5,(n.y+t.y)*.5],Qm=(n,t)=>Math.max(2,Math.hypot(n.x-t.x,n.y-t.y)),Fd=(n,t,e)=>Ze("plate:"+n,t,e,"round");function Eb(n,t){let e=n.cfg.name;return`<section class="viewfinder" aria-label="水下相机">
    <div class="focus-sheet"></div>
    <div class="finder-lines" hidden></div>
    <div class="laser">${Bt("frame")}<i>AF</i></div>
    <header class="dive-header">
      <div class="exhibit-name">${Ze("close",t?"返回暂停菜单":"继续游戏","back")}<div>
        <h2>水下相机</h2>
        <small>${e}　<i></i>　${n.cfg.depth} M</small>
      </div></div>
      <nav>${Fd("grid","九宫格 (G)","grid")}${Fd("reset","重置镜头 (R)","restart")}${Fd("clean","隐藏界面 (H)","hidden")}</nav>
    </header>
    <footer class="film-console">
      <div class="film-rack" aria-label="色调">
        ${t0.map((i,s)=>`<button data-do="tone:${s}" title="${i}"><i></i><span>${i}</span></button>`).join("")}
      </div>
      <div class="shutter">
        <button type="button" data-do="plate:shoot" aria-label="保存照片 (Space)" title="保存本地 PNG (Space)">
          <i></i>
        </button>
        <b>保存照片</b>
      </div>
      <div class="dials">
        <div class="dial-select">
          ${ta.map(({icon:i,label:s},r)=>`<button data-do="dial:${r}" title="${s}">
             ${Bt(i)}<span>${s}</span><b></b>
          </button>`).join("")}
        </div>
        <div class="zoom-rule">${Ze("plate:minus","减小","minus","nudge")}
          <div class="scale-track"><input type="range" aria-label="变焦"></div>
          ${Ze("plate:plus","增大","plus","nudge")}
        </div>
      </div>
      <div class="framing-tip"></div><span class="developed" aria-live="polite" hidden></span>
    </footer>
    <i class="snap-light"></i>
  </section>`}var ah=class{constructor(t,e,i,s,r){this.onGenerate=r,this.old=e,this.world=t,this.lens=new rh;let a=ue({...t.player,len:t.player.visLen||t.player.len},.266);this.state=new sh(F(a.x/t.width),F((a.y-t.player.len*.051)/t.height)),this.locked=!0,this.toast=i,this.audio=s,this.edit=0,this.hands=new Map,this.busy=!1}mount(t,e,i,s,r){t.innerHTML=Eb(this.world,this.old),this.ocean=e,this.prefs=i,this.touch=r,this.pad=s;let a=o=>t.querySelector(o);this.root=a(".viewfinder"),this.ring=a(".laser"),this.tip=a(".framing-tip"),this.notice=a(".developed"),this.range=a(".scale-track input"),this.sheet=a(".focus-sheet"),this.rule=a(".finder-lines"),this.modes=[...t.querySelectorAll(".dial-select button")],this.tones=[...t.querySelectorAll(".film-rack button")],this.bar=a('[data-do="plate:grid"]'),this.button=a('[data-do="plate:shoot"]'),this.range.addEventListener("input",()=>this.value(+this.range.value)),this.sheet.addEventListener("wheel",o=>{o.preventDefault();let l=o.deltaMode===1?17:o.deltaMode===2?innerHeight:1;this.edit=0,this.state.scale(this.state.zoom*Math.exp(-F(o.deltaY*l,-262,262)*.00152),o.clientX/innerWidth,o.clientY/innerHeight),this.refresh()},{passive:!1}),this.sheet.addEventListener("pointerdown",o=>this.hand(o)),this.sheet.addEventListener("pointermove",o=>this.sweep(o));for(let o of["pointerup","pointercancel","lostpointercapture"])this.sheet.addEventListener(o,l=>this.lift(l));this.sheet.addEventListener("contextmenu",o=>o.preventDefault()),this.expose()}expose(){this.hands.clear(),this.root.classList.remove("framing"),this.dismiss(),this.lens.expose(this.ocean,this.world,this.prefs),this.focus(),this.refresh()}focus(){this.locked=this.lens.autofocus(this.state,this.touch?19.2:11.4),this.ring.classList.toggle("open-water",!this.locked),this.ring.lastElementChild.textContent=this.locked?"AF":"∞"}hand(t){if(t.button!==0||this.hands.size===2)return;this.sheet.setPointerCapture(t.pointerId);let e={x:t.clientX,y:t.clientY,ox:t.clientX,oy:t.clientY,move:!1};this.hands.set(t.pointerId,e);let[i,s]=this.hands.values();s&&(i.move=s.move=!0),this.root.classList.add("framing")}sweep(t){let e=this.hands.get(t.pointerId);if(!e)return;let i=this.state,s=[...this.hands.values()].find(a=>a!==e),r={x:t.clientX,y:t.clientY};if(s){let a=Qm(s,r)/Qm(s,e),[o,l]=Km(s,e),[c,h]=Km(s,r);i.scale(i.zoom*a,o/innerWidth,l/innerHeight),i.pan(i.x-(c-o)/innerWidth/i.zoom,i.y-(h-l)/innerHeight/i.zoom)}else{if(Math.hypot(t.clientX-e.ox,t.clientY-e.oy)<5&&!e.move)return;i.pan(i.x-(r.x-e.x)/innerWidth/i.zoom,i.y-(r.y-e.y)/innerHeight/i.zoom)}e.x=r.x,e.y=r.y,e.move=!0,this.refresh()}lift(t){let e=this.hands.get(t.pointerId);e&&(this.hands.delete(t.pointerId),this.hands.size||this.root.classList.remove("framing"),!e.move&&t.type==="pointerup"&&(this.state.clean?this.state.clean=!1:(this.state.focus(t.clientX/innerWidth,t.clientY/innerHeight),this.focus(),this.prefs.motion&&this.ring.animate([{scale:1.52,opacity:.31},{scale:.86,opacity:1},{scale:1}],{duration:247}),this.audio.bubble(834,1225,.052,.033)),this.refresh()))}dial(t){this.edit=t,this.refresh()}value(t){let e=ta[this.edit];t=Qr(F(t,e.min,e.max)),e.key==="zoom"?this.state.reframe(t):this.state[e.key]=t,this.refresh()}action(t,e){if(t==="tone"){this.state.film=+e,this.refresh();return}if(t==="dial"){this.dial(+e);return}if(t!=="plate")return;if(e==="shoot"){this.save();return}let i=this.state;if(e==="clean"&&(i.clean=!i.clean),e==="reset"&&(this.edit=0,i.reset(),this.focus()),e==="grid"&&(i.grid=!i.grid),e==="minus"||e==="plus"){let s=ta[this.edit];this.value(i[s.key]+(e==="plus"?1:-1)*(this.edit===0?.25:s.step));return}this.refresh()}keyboard(t){let e=t.code;if(t.target.matches("input")&&e.startsWith("Arrow")||!this.state.clean&&t.target.matches("button")&&["Enter","NumpadEnter"].includes(e))return;let i={KeyH:"clean",KeyG:"grid",KeyR:"reset",Space:"shoot",Enter:"shoot",NumpadEnter:"shoot",Equal:"plus",Minus:"minus",NumpadAdd:"plus",NumpadSubtract:"minus"};if(i[e]){t.preventDefault(),(!t.repeat||i[e]==="plus"||i[e]==="minus")&&this.action("plate",i[e]);return}if(e==="KeyL"&&this.dial((this.edit+1)%3),e==="KeyT"&&this.action("tone",(this.state.film+1)%4),e==="KeyQ"&&(this.state.focus(.5,.5),this.focus(),this.refresh()),e.startsWith("Arrow")||["KeyW","KeyA","KeyS","KeyD"].includes(e)){t.preventDefault();let s=e==="ArrowLeft"||e==="KeyA"?-1:e==="ArrowRight"||e==="KeyD"?1:0,r=e==="ArrowUp"||e==="KeyW"?-1:e==="ArrowDown"||e==="KeyS"?1:0;this.shift(s*.036,r*.036)}}shift(t,e){let i=this.state;i.pan(i.x+t/i.zoom,i.y+e/i.zoom),this.refresh()}refresh(){let t=this.state;this.root.classList.toggle("clean",t.clean),this.root.classList.toggle("zoomed",t.zoom>1.005),this.rule.hidden=!t.grid,this.bar.setAttribute("aria-pressed",String(t.grid));for(let[o,l]of this.tones.entries())l.setAttribute("aria-pressed",String(o===t.film));for(let[o,l]of this.modes.entries()){let c=ta[o];l.setAttribute("aria-pressed",String(o===this.edit)),l.lastElementChild.textContent=c.value(t[c.key])}let e=ta[this.edit],i=this.range;i.min=e.min,i.max=e.max,i.step=e.step,i.value=t[e.key],i.setAttribute("aria-label",e.label),i.setAttribute("aria-valuetext",e.value(t[e.key])),i.style.setProperty("--read",100*(t[e.key]-e.min)/(e.max-e.min)+"%");let[s,r]=t.subject();this.ring.hidden=s<0||r<0||s>1||r>1||!t.aperture,this.ring.style.left=s*100+"%",this.ring.style.top=r*100+"%";let a=this.pad?"右摇杆构图 · Y 对焦 · X 保存":this.touch?"轻点对焦 · 双指缩放":t.zoom>1.02?"点击对焦 · 拖动构图":"点击对焦 · 滚轮变焦";this.tip.textContent=a,this.button.title="保存 PNG　"+this.lens.output.join(" × ")+" (Space)",this.lens.draw(t)}dismiss(){clearTimeout(this.afterSave),this.notice.hidden=!0,this.root.classList.remove("proof")}feedback(t){this.dismiss(),this.notice.textContent=t,this.notice.hidden=!1,this.root.classList.add("proof"),this.afterSave=setTimeout(()=>this.dismiss(),2450)}async save(){if(this.busy)return;this.busy=!0;let t=this.button;t.setAttribute("aria-busy","true");let e=this.root.querySelector(".snap-light");this.prefs.motion&&e.animate([{opacity:0},{opacity:.47,offset:.11},{opacity:0}],{duration:341}),this.audio.sweep(1920,338,.096,.32),this.audio.cue("nip",.46,1.292),this.audio.cue("pop",.275,.773,0,.092);try{let[i,s]=this.lens.output,r=this.world.level,a=this.world.cfg.name,o=new Date().toISOString().replace(/[-:.TZ]/g,""),l=await this.lens.export(this.state),c=document.createElement("a");c.download="潮猎-"+a+"-"+o+".png",c.href=URL.createObjectURL(l),document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(c.href),3e4),this.onGenerate?.(r),this.lens.frame&&this.lens.output[0]===i&&this.lens.output[1]===s&&this.feedback("已生成照片　"+i+" × "+s)}catch{this.toast("照片导出失败，请重试")}finally{t.removeAttribute("aria-busy"),this.busy=!1}}info(){let t=this.state;return{zoom:Qr(t.zoom),locked:this.locked,focus:[Qr(t.fx),Qr(t.fy)],centre:[Qr(t.x),Qr(t.y)],fStop:ta[1].value(t.aperture),ev:t.exposure,stock:t0[t.film],grid:t.grid,clean:t.clean,output:this.lens.output}}dispose(){this.dismiss(),this.lens.dispose(),this.hands.clear()}};function i0(n,t){let e=n.career;e.dodge=Math.max(e.dodge,t.evades||0),e.plumes=Math.max(e.plumes,t.crossings||0),t.firstPearl&&t.level===2&&!t.trial&&!t.endless&&(e.first=!0)}function n0(n,t){if(!Number.isInteger(t)||t<0||t>=Qt.length)return!1;let e=n.career.photo;return n.career.photo|=1<<t,e!==n.career.photo}var e0=[["珊瑚新秀","FIRST LIGHT","通过第一片海域「珊瑚浅滩」。",1,"locate:0","珊瑚浅滩"],["银色风暴","SILVER STORM","保持连猎，在一局内连续捕食 40 次。",40,"locate:0","珊瑚浅滩"],["擦身而过","CLOSE CALL","在一局内用冲刺完成 2 次精准闪避。",2,"locate:1","翡翠海林"],["沧海遗珠","BLACK PEARL","在沉船湾首次开贝时取走黑珍珠。",1,"locate:2","沉船湾"],["踏火逐浪","THROUGH FIRE","在一局内穿越正在喷发的热泉 6 次。",6,"heatRace","穿泉取珠"],["白鲨克星","SHARK TAMER","战胜白鲨之王，决战阶段不掉心。",1,"locate:5","深蓝之眼"],["群星领航","CELESTIAL","集齐六片海域的 18 颗通关星。",18,"map","海域选择"],["海洋学家","NATURALIST","在鱼类图鉴中发现全部 21 种鱼。",Ye.length,"book","鱼类图鉴"],["夺金猎手","GOLD RUSH","在 4 项不同的潮汐试炼中获得金牌。",4,"trials","潮汐试炼"],["远洋旅者","OPEN OCEAN","在无尽模式中抵达第 6 波。",6,"endless","挑战无尽"],["海域留影","SIX EXPOSURES","用水下相机在六片海域各生成一张照片。",6,"map","海域选择"],["深海之冠","SOVEREIGN","集齐其余 11 枚勋章，获得深海之冠。",11,"nearest","下一枚勋章"]];function en(n){let t=n.career,e=[+n.medals[0][0],n.bestChain,t.dodge,+(t.first||n.medals[2][0]&&n.medals[2][2]),t.plumes,+(n.medals[5][0]&&n.medals[5][2]),vi(n),n.found.length,n.trials.filter(({best:l},c)=>Ai(c,l)===3).length,Math.max(0,...Object.values(n.voyages).map(l=>l.wave)),Qt.filter((l,c)=>t.photo&1<<c).length];e.push(e.filter((l,c)=>l>=e0[c][3]).length);let i=e0.map(([l,c,h,u,d,f],v)=>{let g=e[v],p=g>=u;return{id:v,title:l,en:c,goal:h,needed:u,action:d,location:f,best:g,earned:p,new:p&&!(t.seen&1<<v),worn:p&&t.pin===v}});if(!i[10].earned){let l=Qt.map((u,d)=>({name:u.name,i:d})).filter(u=>!(t.photo&1<<u.i)),c=l.find(u=>u.i<=xi(n)),h=i[10];c&&(h.location="去"+c.name,h.action="locate:"+c.i),l.length<=2?h.goal="尚未留影　"+l.map(u=>u.name).join("、"):t.photo?h.goal="每个海域各拍一张，海域图标记已拍地点。":h.goal="每个海域各拍一张，暂停后可打开相机。"}let s=i.filter(l=>l.earned).length,r=i.filter(l=>l.new),a=i.find(l=>l.worn),o=i.slice(0,-1).filter(l=>!l.earned).sort((l,c)=>c.best/c.needed-l.best/l.needed||l.id-c.id)[0]?.id??11;return{all:i,count:s,fresh:r,pinned:a,near:o,preferred:r.at(-1)?.id??a?.id??(s===12?11:s?o:0)}}function s0(n,t){return en(n).all[t]?.new?(n.career.seen|=1<<t,!0):!1}function r0(n,t){return!Number.isInteger(t)||!en(n).all[t]?.earned?!1:(n.career.pin=n.career.pin===t?-1:t,!0)}var a0=`<svg class="insignia-library" aria-hidden="true" width="0" height="0" style="position:absolute;pointer-events:none"><defs>
  <linearGradient id="ivory" x1=".1" y1="0" x2=".55" y2="1">
    <stop stop-color="#fffef1"/><stop offset=".29" stop-color="#fff0ad"/>
    <stop offset=".68" stop-color="#ffce6a"/><stop offset="1" stop-color="#e3863a"/>
  </linearGradient>
  <linearGradient id="brass" x1=".13" y1="0" x2=".66" y2="1">
    <stop stop-color="#fffbd8"/><stop offset=".28" stop-color="#ffdc92"/><stop offset=".49" stop-color="#d48c41"/>
    <stop offset=".64" stop-color="#fff1b8"/><stop offset=".91" stop-color="#ce7a30"/><stop offset="1" stop-color="#ffed9e"/>
  </linearGradient>
  <linearGradient id="ice" x1="0" y1="0" x2=".47" y2="1">
    <stop stop-color="#ffffff"/><stop offset=".43" stop-color="#c1fffe"/><stop offset="1" stop-color="#58dfde"/>
  </linearGradient>
  <radialGradient id="ruby" cx=".34" cy=".19" r=".88">
    <stop stop-color="#ffb5a0"/><stop offset=".41" stop-color="#ff7869"/>
    <stop offset=".78" stop-color="#f13743"/><stop offset="1" stop-color="#b01d36"/>
  </radialGradient>
  <radialGradient id="glass" cx=".35" cy=".23" r=".88">
    <stop stop-color="#e4ffff"/><stop offset=".24" stop-color="#8bfde6"/>
    <stop offset=".76" stop-color="#08b2cd"/><stop offset="1" stop-color="#085992"/>
  </radialGradient>
  <radialGradient id="relic" cx=".33" cy=".23" r=".88">
    <stop stop-color="#fff"/><stop offset=".28" stop-color="#edcdff"/>
    <stop offset=".76" stop-color="#9d69ef"/><stop offset="1" stop-color="#5444ad"/>
  </radialGradient>
  <path id="heart-shape" d="M16 29C13.4 27.6 2 20.5 2 11.45 2 3.17 10.9.64 16 6.87 21.1.64 30 3.17 30 11.45 30 20.5 18.6 27.6 16 29Z"/>
  <symbol viewBox="0 0 32 32" id="art-life">
    <use href="#heart-shape" fill="#5a1726" stroke="#561e2a" stroke-width="2.6"/>
    <use href="#heart-shape" fill="url(#ruby)" stroke="#ffd6b1" stroke-width="1.33"/>
    <path d="M4.4 10.8C5 4.6 12.2 4 14.6 8.31 9.24 6.08 6.45 13.5 5.15 13.25Q4.11 13.1 4.4 10.8Z" fill="white" opacity=".77"/>
    <ellipse cx="23.65" cy="7.25" rx="2.23" ry="1.06" fill="#ffebcd" transform="rotate(32 23 7)"/>
    <path d="M6 18Q11 25 16.2 26.7C19.7 24.7 24.6 20.06 26 17.9Q19.8 24.4 15.5 24.4 10.48 23.6 6 18" fill="#ff9969" opacity=".85"/>
  </symbol>
  <symbol viewBox="0 0 32 32" id="art-hollow">
    <use href="#heart-shape" fill="#01162dd6" stroke="#d3edf687" stroke-width="1.38"/>
    <path d="M5 10.7q1.77-6.9 9.2-2.82-6 .21-9.2 2.82" fill="#c8ffff45"/>
  </symbol>
  <symbol viewBox="0 0 32 32" id="art-aegis">
    <path d="M3.7 6.3 16 2l12.3 4.3-.48 10.11Q26.6 24.1 16 30.4 5.38 24.1 4.18 16.41Z" fill="#184468" stroke="#d8ffff" stroke-width="1.7"/>
    <path d="M6.7 8.23 16 4.95l9.3 3.28-.47 8.31Q24 22.13 16 27 8 22.13 7.17 16.54Z" fill="url(#glass)"/>
    <path fill="#184468" opacity=".54" d="M16 5.3l9 3.11-9 3.83V27Q24.3 20.83 24.5 16.46Z"/>
    <path fill="white" d="m16 6.82 1.11 5.79 5.17 2.1-5.17 1.24L16 23l-1.11-7.05-5.17-1.24 5.17-2.1Z"/>
  </symbol>
  <symbol viewBox="0 0 32 32" id="art-comet">
    <path fill="url(#ice)" d="M1.9 12.83c6.3 1.96 13.1-7.74 23.69-7.43l-3.8 3.97 6.6 1.01C20.49 9.87 16.1 20.2 6 22.5l5.77-5.87L4 18.36l3.89-4.21Z"/>
    <path fill="url(#ice)" d="M25.1 14.12c-2.3 6-11 11.65-21.88 11.5 5.06-1.03 9.63-3.13 13.06-6.81 2.25-2.07 5.89-4.37 8.82-4.69Z"/>
    <path d="m22.9 6.7 6.86 3.35-1.71 6.39" fill="none" stroke="#faffff" stroke-width="2.69" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
  <symbol viewBox="0 0 32 32" id="art-alert">
    <path d="M13.46 5.48q2.54-4.16 5.08 0l11.1 18.51q2 3.85-2.44 3.85H4.8q-4.44 0-2.44-3.85Z" stroke="#451e29" stroke-width="3.5"/>
    <path d="M13.46 5.48q2.54-4.16 5.08 0l11.1 18.51q2 3.85-2.44 3.85H4.8q-4.44 0-2.44-3.85Z" fill="url(#ruby)" stroke="#ffe3aa" stroke-width="1.37"/>
    <path fill="#461320" d="M13.1 10.44q2.9-1.46 5.8 0l-1.3 9h-3.2Z"/>
    <circle cx="16" cy="23.2" r="2.04" fill="#461320"/>
  </symbol>
  <symbol viewBox="0 0 32 32" id="art-school">
    <g stroke="#061e39" stroke-width="1.35" stroke-linejoin="round" fill="url(#ice)" paint-order="stroke">
      <path d="M4 8 9 9.5Q15 .2 23 4.7 19 13 10 12L6 16Q6.8 11 4 8Z"/>
      <path d="M1 18.6 6 20Q12 11 20 15 15 23 7 22.8L3 27Q4 22 1 18.6Z"/>
      <path d="M14 23.3 18 23Q21 14.1 31 13.8 29.8 22.6 20.4 25L17 31Q17.5 27 14 23.3Z"/>
    </g>
    <path fill="#e8fbff" d="M9 9.5Q15 .2 23 4.7 15 5.6 9 9.5ZM6 20Q12 11 20 15L6 20Zm12 3Q21 14.1 31 13.8 24 17.1 18 23Z"/>
    <path stroke="#0c3151" stroke-width="2" stroke-linecap="round" d="m18.82 6.13.01.02m-3.11 10.69.01.01m11.42.78.01.01"/>
  </symbol>
  <symbol viewBox="0 0 32 32" id="art-lancer">
    <path d="M2.6 21 11 18.7Q11.5 10 10.4 7L17 9Q22 3.8 30.5 3L28 11.9 23 10 26.1 15.1Q21.2 21.4 13.8 21.3L8.3 30.1 8.5 24Z" fill="url(#ivory)" stroke="#45220f" stroke-width="2.07" stroke-linejoin="round" paint-order="stroke"/>
    <path d="M11 18.7Q16 6 30.5 3 18 9.8 11 18.7" fill="#fff9e0"/>
    <path d="M12.1 21.5Q17 18.3 20.1 13.3L18.8 17l5.9-1q-4 6-12.6 5.5Z" fill="#f4893b"/>
    <circle cx="23.3" cy="7.46" r="1.63" fill="#5a2d05"/>
    <path d="m1.5 15.4 5.4-6.7M3 11l3-4M16 28.3l8.5-6.4M20 29.1l4.91-3.5" stroke="#ffd995" stroke-width="1.5" stroke-linecap="round"/>
  </symbol>
  <symbol viewBox="0 0 32 32" id="art-crest">
    <path d="M1.26 5.95Q9.17 7.4 16 11.2q6.83-3.8 14.74-5.25-8.88 8.52-14.74 20Q10.14 14.47 1.26 5.95Z" fill="url(#ivory)" stroke="#532f22" stroke-width="2.1" stroke-linejoin="round" paint-order="stroke"/>
    <path d="M3 7.35Q8.62 8.04 16 12.35q7.3-4.2 13-5Q21.45 11.6 16 17.3 10.46 11.6 3 7.35" fill="#ffffea"/>
    <path d="m16 17.3 12-9.11-8 8.11-4 8.67Z" fill="#e9a143"/>
  </symbol>
  <symbol viewBox="0 0 32 32" id="art-catch">
    <path d="M1.74 15.97 16 2.1l14.26 13.87L16 29.9Z" fill="#6e410dc9" stroke="#3c1b0c" stroke-width="3.44"/>
    <path d="M1.74 15.97 16 2.1l14.26 13.87L16 29.9Z" fill="none" stroke="url(#ivory)" stroke-width="2.7"/>
    <circle cx="16" cy="16" r="5.02" fill="url(#ivory)"/>
  </symbol>
  <symbol viewBox="0 0 32 32" id="art-flash">
    <path d="m16 1 4.64 9.09L30 8.04l-4.6 8.1 4.6 8-9.36-2.07L16 31l-4.64-8.93L2 24.14l4.6-8-4.6-8.1 9.36 2.05Z" fill="#603500" stroke="#3d2304" stroke-width="1.56"/>
    <path d="M16 1.7 19.7 11l8.1-1.7-5.8 6.84 5.8 6.63-8.1-1.7L16 30l-3.7-8.93-8.1 1.7 5.8-6.63L4.2 9.3l8.1 1.7Z" fill="url(#ivory)" stroke="#fff9cd" stroke-width="1.24"/>
    <path d="m16 8 3.1 7.95L16 24l-3.1-8.05Z" fill="#c46d21"/>
  </symbol>
  <symbol viewBox="0 0 32 32" id="art-pearl">
    <circle cx="16" cy="16" r="11" fill="url(#relic)" stroke="#fff8b3" stroke-width="1.9"/>
    <path fill="white" d="m10 2 1.31 7.12L18 11l-6.69 1.4L10 20l-1.35-7.6L1 11l7.65-1.88Z"/>
  </symbol>
  <symbol viewBox="0 0 32 32" id="art-surge">
    <path d="M2 22c8.32-2.49 7.37-13.64 15.76-16.04C22.2 4.63 29 6.9 29 13.5c-1.17-1.16-2.97-1.57-4.46-1.25-4.51.97-7.26 6.88-1.57 10l5.19 2.65c-12.97 3-17.8-1.11-26.16-2.9Z" stroke="#5e381e" stroke-width="1.52" fill="url(#ivory)"/>
    <path d="M2 21.6Q9.53 19 11.93 11.17C15.27 5.13 23.2 3.89 27 9.15c-5.78-2.84-9.02-1.13-11.73 2.88S9.44 20.11 2 21.6Z" fill="#fffde2"/>
    <path d="M6.2 23.17c3.75-.81 7.51-2.42 10.9-7.35-1.2 3.53-.33 6.1 3.39 8.52-4.59-.46-9.11-2-14.29-1.17Z" fill="#d66a30"/>
    <path d="M3 25.53q3.73-.91 11 .66-7.2-.26-11 1.88" fill="#ffe199"/>
    <circle cx="17.9" cy="3" r="1.15" fill="#fff2bc"/><circle cx="12.62" cy="4.08" r="1.36" fill="#ffd883"/>
  </symbol>
  <symbol viewBox="0 0 32 32" id="art-echo">
    <g stroke-width="3.6" stroke-linecap="round" fill="none" stroke="url(#relic)">
      <path d="M11.35 13.52a6 6 0 0 1 1.78-4.6l3.06-3.06a7.03 7.03 0 0 1 9.95 9.95l-3.06 3.06a6 6 0 0 1-4.6 1.78"/>
      <path d="M20.65 18.48a6 6 0 0 1-1.78 4.6l-3.06 3.06a7.03 7.03 0 0 1-9.95-9.95l3.06-3.06a6 6 0 0 1 4.6-1.78"/>
    </g>
    <path d="m11.01 20.99 9.98-9.98" fill="none" stroke="url(#ivory)" stroke-width="3.16" stroke-linecap="round"/>
    <path d="m5 1 .77 3.23L9 5l-3.23.77L5 9l-.77-3.23L1 5l3.23-.77ZM27 23l.77 3.23L31 27l-3.23.77L27 31l-.77-3.23L23 27l3.23-.77Z" fill="#fffaca"/>
  </symbol>
  <symbol viewBox="0 0 32 32" id="art-lotus">
    <path d="M7 5.2Q7 3 9.1 3h13.8Q25 3 25 5.2V8h2.9Q30 8 30 10V22q0 2-2.1 2H25v2.8q0 2.2-2.1 2.2H9.1Q7 29 7 26.8V24H4.1Q2 24 2 22V10q0-2 2.1-2H7Z" fill="#053c45" stroke="#c4ffe7"/>
    <path d="M12.58 5.82h6.84v6.74h6.9v6.89h-6.9v6.74h-6.84v-6.74h-6.9v-6.89h6.9Z" fill="#74ffd3"/>
  </symbol>
</defs></svg>`,le=(n,t="")=>'<svg aria-hidden="true" class="jewel '+t+'" viewBox="0 0 32 32"><use href="#art-'+n+'"/></svg>',Fe=`<svg class="horizon" viewBox="0 0 78 20" aria-hidden="true">
 <path d="M1 10.5Q33.5 10.3 52 8.24t22.4 2q-5.21-2.26-20 0Q34.47 11.92 1 10.5Z" fill="url(#ivory)"/>
 <path d="M22 12.4q24.7.61 34-2.3-4.36 2.7-13.21 2.74l8 2c-7.68-1.02-15.65-1.27-28.79-2.44" fill="#ffcb7c" opacity=".76"/>
 <path d="m67.4 10 4.3-4 4.3 4-4.3 4Z" fill="url(#ivory)"/>
</svg>`,vn=(n=!0,t="")=>`<svg aria-hidden="true" class="nacre-star ${t}${n?" lit":""}" viewBox="0 0 48 48">
 <path fill="${n?"url(#ivory)":"#073044"}" stroke="${n?"#ffebad":"#5591a2"}" d="m24 2 6.7 13.7 15.3 2.55-11.08 10.68L37.4 44 24 36.97 10.6 44l2.48-15.07L2 18.25l15.3-2.55Z" stroke-width="2.24" stroke-linejoin="round"/>
 ${n?`<path d="M24 2v23.3l-6.7-9.6ZM46 18.25 24 25.3l6.7-9.6ZM37.4 44 24 25.3l10.92 3.63ZM10.6 44 24 25.3v11.67ZM2 18.25l22 7.05-10.92 3.63Z" fill="#ff9e27" opacity=".75"/>
 <path d="M24 2v23.3l6.7-9.6ZM2 18.25l22 7.05-6.7-9.6Z" fill="#ffffdc"/>
 <path d="M17.55 16.9 24.1 4.49 30 16.81l12.66 1.83-12.93-.51L24 9.31 18.64 18l-13.41.73Z" fill="#fff6c1"/>`:""}
</svg>`,Cb=(n,t,e,i)=>{let s="",r="";for(let a=0;a<=t;a++){let o=(e+(i-e)*a/t)*Math.PI/180,l=a%5===0,c=l?4.4:a%2===0?2.68:1.9,h=d=>(50+d*Math.cos(o)).toFixed(2)+" "+(50+d*Math.sin(o)).toFixed(2),u="M"+h(n)+"L"+h(n-c);l?r+=u:s+=u}return'<path d="'+s+'" stroke="#a4e2de" opacity=".7" stroke-width=".89"/><path d="'+r+'" stroke="url(#ivory)" stroke-width="1.58"/>'},Nd=`<svg viewBox="0 0 100 100" aria-hidden="true" class="instrument">
 <g fill="none">
   <path stroke="url(#brass)" stroke-width="1.6" stroke-linecap="round" d="M55.46 2.31 A48 48 0 0 1 97.7 44.6 M97.7 55.4A48 48 0 0 1 55.4 97.7 M44.61 97.7A48 48 0 0 1 2.3 55.4 M2.3 44.6A48 48 0 0 1 44.61 2.31"/>
   ${Cb(45.5,60,0,360)}
   <circle cx="50" cy="50" r="38.6" stroke="#002c36" stroke-width="4"/>
   <circle class="charge" cx="50" cy="50" r="38.6" stroke="url(#ice)" pathLength="100" stroke-width="3.6" stroke-linecap="round" transform="rotate(-90 50 50)"/>
 </g>
 <path d="M45.27 3.08 50 0l4.73 3.08L50 9.48ZM96.8 46l2.95 4-2.95 4-3.31-4ZM3.2 46 .25 50l2.95 4 3.31-4ZM45.27 96.91 50 100l4.73-3.09L50 93.1Z" fill="url(#ivory)"/>
</svg>`,o0=`<svg viewBox="0 0 88 88" aria-hidden="true" class="gauge-frame">
 <circle cx="44" cy="44" r="39.9" stroke="#00263e" stroke-width="5" fill="#003353"/>
 <circle cx="44" cy="44" r="40.2" fill="none" stroke="url(#brass)" stroke-width="2.3"/>
 <circle cx="44" cy="44" r="35.61" fill="none" stroke="#84edef" stroke-opacity=".63" stroke-width=".65"/>
 <path d="M12.91 18.01Q25.33 2.09 44 2.18q19.67.23 31.78 16.83l-3.85-1.27Q60.17 4.71 44 5.16T15.83 17.44Zm1.08 54.18Q26.82 86.2 44 86.2t29.9-14.01q-13.66 10.96-29.9 10.96T13.99 72.19Z" fill="url(#brass)"/>
 <path d="m37.3 4.2 6.7-4 6.7 4-6.7 4Zm4 80.12 2.7-3.1 3.17 2.8L44 87.3Z" fill="url(#ivory)"/>
</svg>`,l0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="fish-crest">
  <path fill="url(#ivory)" d="M5.3 36.14C6.21 27.63 14.56 20.38 23.5 19c2-4.12 8.09-7.34 15.86-7.34-4.77 3.17-6.59 6.04-7.53 8 7.52.86 12.84 4.98 16.24 9.31 3.85-5.77 9.45-8.84 14.41-8.89-3.94 4.02-5.42 7.88-5.79 11.6.67 3.9 2.54 7.89 5.77 11.74-4.8-.32-10.7-3.87-14.29-9.01-4.73 4.97-10.68 8.45-19.58 9.5l-6.91 6.88.29-6.97c-5.89-.48-10.07-2.25-13.5-4.66 5.3 1.09 9.76-.29 12.45-2.22-5.62.52-10.78-.15-15.62-.8Z"/>
  <path d="M23 20c5.24 4.78 8.3 14.51-1.34 21.19M27.26 33c6.41-4.27 11.59-3.61 16.22-2.22-5.38-.28-9.27 4.6-13.81 5.99" fill="none" stroke="#0b5061" stroke-width="2.29" stroke-linecap="round"/>
  <circle cx="16.38" cy="29" r="3.16" fill="#064054"/><circle cx="15.26" cy="27.8" r=".84" fill="#fff8d5"/>
  <path fill="url(#ice)" d="M3 43.2q3.49 3.96 15.74 6.17L16 52q-10.4-1.88-13-8.8Zm23.5 9.66c11.5 6.9 26.49-3.83 33.67-7.31C44.03 49.31 36.33 54 30.51 50.26Z"/>
</svg>`,oh=`<svg viewBox="0 0 84 84" class="strike-clock" fill="none" aria-hidden="true">
  <circle cx="42" cy="42" r="33.25" stroke="#280f09" stroke-opacity=".71" stroke-width="5"/>
  <circle cx="42" cy="42" r="33.25" stroke="#fff3a4" stroke-width="3.56" stroke-linecap="round"
    transform="rotate(-90 42 42)" pathLength="100" stroke-dasharray="100" class="strike-left"/>
  <g fill="url(#ivory)" stroke="#723312" stroke-width=".88">
    <path d="M.6 36.4 14 42 .6 47.6ZM83.4 36.4 70 42l13.4 5.6ZM36.4.6 42 14 47.6.6ZM36.4 83.4 42 70l5.6 13.4Z"/>
  </g>
  <g stroke="#fff9d5" stroke-width="1.15" opacity=".91">
    <path d="M17 34a26 26 0 0 1 17-17M50 17a26 26 0 0 1 17 17M67 50a26 26 0 0 1-17 17M34 67a26 26 0 0 1-17-17"/>
  </g>
</svg>`,c0=`<svg class="banking" aria-hidden="true" viewBox="0 0 26 24">
  <path d="M2.5 4.5h11.8a7 7 0 1 1 0 14H5m4.5-5-5.5 5 5.5 4.5"
    fill="none" stroke="#ffcf82" stroke-linejoin="round" stroke-linecap="round" stroke-width="3"/>
</svg>`,Ud=`<svg class="pin-count" aria-hidden="true" viewBox="0 0 44 44" fill="none">
 <circle cx="22" cy="22" r="19.5" stroke="#410f0d8f" stroke-width="3.1"/>
 <circle cx="22" cy="22" r="19.5" transform="rotate(-90 22 22)" pathLength="100" stroke-dasharray="100" stroke="#fff7c1" stroke-width="2.25" stroke-linecap="round"/>
</svg>`;var h0=n=>`<img src="${rd(n)}" alt="" draggable="false">`;function u0(n){let{fresh:t,pinned:e}=en(n),i=e?h0(e.id):Bt("trophy"),s=pe(Math.max(...n.high,n.endless));return`<button class="record log-link ${t.length?"new-mark":""}" data-do="cabinet" title="荣誉册 (J)" aria-label="荣誉册，最高分 ${s}${t.length?"，新获 "+t.length+" 枚":""}">
    <i>${i}</i><span class="log-columns"><span>${e?.title||"荣誉册"}</span><span><small>最高分</small><b>${s}</b></span></span>${Bt("arrow")}
  </button>`}function d0(n,t){let e=en(n).all[t];return{kind:"cabinet",id:t,level:5,key:"die"+t,unlocked:e.earned,orbit:0,lean:0,yaw:0,roll:0,drag:null,inspect:0,total:0,slot:null}}var Rb=Array.from({length:72},(n,t)=>{let e=t*Math.PI/36,i=s=>(50+s*Math.sin(e)).toFixed(2)+" "+(50+s*Math.cos(e)).toFixed(2);return"M"+i(t%6===0?44.2:46.1)+"L"+i(47)}).join(""),kb=`<svg aria-hidden="true" class="ring-scale" viewBox="0 0 100 100">
  <g fill="none" stroke="currentColor"><circle r="48.6" cx="50" cy="50" stroke-width=".21"/>
  <circle r="50" cx="50" cy="50" stroke-width=".12"/>
  <path d="${Rb}" stroke-width=".33"/></g>
  <path fill="currentColor" d="M50 -.8 51.12 1.4 50 4.8 48.88 1.4ZM50 100.8 51.12 98.6 50 95.2 48.88 98.6ZM-.8 50 1.4 51.12 4.8 50 1.4 48.88ZM100.8 50 98.6 51.12 95.2 50 98.6 48.88Z"/>
</svg>`;function Ib(n,t){return`<button data-do="honor:${n.id}" aria-pressed="${n.id===t}" class="inlay ${n.earned?"unsealed":"sealed"} ${n.new?"new-mark":""}"
     aria-label="${n.title}，${n.worn?"已佩戴":n.earned?"已获得":"未获得"}">
    <i>${h0(n.id)}${n.earned?n.worn?Bt("check"):"":Bt("lock")}</i>
    <span>${n.title}</span>
  </button>`}function f0(n,t){let{all:e,count:i}=en(n),s=e[t],r=Math.max(...n.high,n.endless),a=Object.values(n.eaten).reduce((d,f)=>d+f,0),o=s.earned?s.worn?"取消佩戴":"佩戴勋章":s.location,l=s.earned?"pin:"+t:s.action,c=100*Math.min(1,s.best/s.needed),h=s.earned?s.worn?"已佩戴":"已获得":"未获得",u=[["最高分",r],["最长连猎",n.bestChain],["累计捕食",a]];return`<section class="panorama cabinet" aria-labelledby="cabinet-name">
    <header class="chart-head">
      ${Ze("close","返回主菜单","back","chart-back")}
      <div><h2 id="cabinet-name">荣誉册</h2><small>HONORS</small></div>
      <span class="keepsake">${Bt("trophy")}<b>${i}</b><small> / 12</small></span>
    </header>
    <div class="collection">
      <article class="mount ${s.earned?"owned":""}">
        <div class="tank" aria-label="拖动旋转${s.title}勋章">${kb}</div>
        <div class="dedication">
          <small class="die-number">${Fe}<strong>Nº ${ye(t+1)}</strong> ${s.en} ${Fe}</small>
          <h3>${s.title}</h3>
          <p>${s.goal}</p>
          <div class="runway">
            <span>${h}</span><div><i style="width:${c}%"></i></div>
            <b>${Math.min(s.needed,s.best)} <small>/ ${s.needed}</small></b>
          </div>
          <button class="engrave" data-do="${l}">${Bt(s.earned?"trophy":s.action==="nearest"?"star":"compass")}<span>${o}</span>${Bt("arrow")}</button>
        </div>
      </article>
      <div class="case-rack" aria-label="勋章">${e.map(d=>Ib(d,t)).join("")}</div>
    </div>
    <footer class="career-totals">${u.map(([d,f])=>`<span>${d}<b>${pe(f)}</b></span>`).join("")}</footer>
  </section>`}var zd=["sound","ambient","music","marks","motion","muted","mouse","quality","difficulty","skin","last"],p0=(n,t,e)=>n===e?t:n,Pb=999999999;function fo(n,t,e=null){var a;let i=Ms(n);if(!t)return i;let s=Ms(t),r=(o=0,l=0,c=0)=>e?Math.min(Pb,Math.max(o,l,l+o-c)):Math.max(o,l);if(e){for(let o of zd)i[o]=p0(i[o],s[o],e[o]);i.career.pin=p0(i.career.pin,s.career.pin,e.career.pin)}i.found=[...new Set([...i.found,...s.found])];for(let o of Ye){let l=r(i.eaten[o],s.eaten[o],e?.eaten[o]);l&&(i.eaten[o]=l)}for(let o of Qt.keys()){i.medals[o]=i.medals[o].map((h,u)=>h||s.medals[o][u]),i.high[o]=Math.max(i.high[o],s.high[o]);let l=s.fast[o];l&&(!i.fast[o]||l<i.fast[o])&&(i.fast[o]=l);let c=Rc(i.trials[o],s.trials[o]);i.trials[o].best=c.best,c.pace?i.trials[o].pace=c.pace.slice():delete i.trials[o].pace,i.trials[o].runs=r(i.trials[o].runs,s.trials[o].runs,e?.trials[o].runs)}for(let o of Object.keys(i.voyages))for(let l of["wave","high"])i.voyages[o][l]=Math.max(i.voyages[o][l],s.voyages[o][l]);for(let o of["endless","bestChain"])i[o]=Math.max(i[o],s[o]);for(let o of["dodge","plumes"])i.career[o]=Math.max(i.career[o],s.career[o]);return(a=i.career).first||(a.first=s.career.first),i.career.photo|=s.career.photo,i.career.seen|=s.career.seen,i.tutorial||(i.tutorial=s.tutorial),i}var lh=class{constructor(t,e=Lc,i=am){this.view=t,this.original=Ms(t),this.load=e,this.write=i,this.available=!0}sync(t=!0,e=!0,i=null){let s=this.view,r=JSON.stringify(this.original)!==JSON.stringify(s);if(t&&!r&&!i)return this.available;let a=this.load(),o=fo(s,a,this.original);if(i&&(o=fo(o,i)),t&&(this.available=this.write(o),!this.available))return i&&Object.assign(s,fo(s,i)),!1;if(!e){for(let l of zd)o[l]=s[l];o.career.pin=s.career.pin}return Object.assign(s,o),this.original=Ms(s),this.available}},Od=65536,m0="tidehunt.log";function g0(n,t=new Date){let e=Ms(n);for(let i of zd)delete e[i];return delete e.career.pin,JSON.stringify({format:m0,version:1,created:t.toISOString(),progress:e},null,2)}function v0(n){if(typeof n!="string"||n.length>Od)throw Error("size");let t=JSON.parse(n.replace(/^\uFEFF/,""));if(!t||t.format!==m0||t.version!==1)throw Error("format");let e=t.progress;if(!Array.isArray(e?.medals)||e.medals.length!==Qt.length||!e.medals.every(i=>Array.isArray(i)&&i.length===3&&i.every(s=>typeof s=="boolean"))||!Array.isArray(e.found)||!e.found.includes("sunfin")||!Array.isArray(e.trials)||e.trials.length!==Qt.length)throw Error("progress");return Ms(e)}function Bd(n){return{stars:vi(n),species:n.found.length,record:Math.max(...n.high,n.endless)}}var Lb=n=>ye(Ye.indexOf(n)+1),x0=n=>vn(!0)+"<b>"+vi(n)+"</b><small>/ 18</small>",Vi=(n,t,e,i)=>`<header class="chart-head">
  ${Ze("close","返回","back","chart-back")}
  <div><h2 id="${n}Heading">${e}</h2><small>${t}</small></div>
  <output class="keepsake">${i}</output>
</header>`,Gi=(n,t,e,i="")=>`<section class="panorama ${n}" role="dialog" aria-modal="true" aria-labelledby="${n}Heading" ${i}>${t}${e}</section>`,Db='<svg class="bearing" aria-hidden="true" viewBox="0 0 120 24"><path d="M1 12h91l5 4 4-4h14m-18-4 4 4-4 4-4-4Z" stroke="url(#ivory)" fill="none"/><path fill="url(#ivory)" d="M42 12q29 .2 49-1l3 1-3 1Z"/><circle cx="116" cy="12" r="1.9" fill="#fff2ba"/></svg>',po=n=>`<span class="ribbon">${Fe}<span>${n}</span>${Fe}</span>`,Vd=(n,t)=>`<div class="ocean-window">
  <div class="tank" aria-label="${n}，拖动查看不同角度" role="img"></div>
  ${t}
</div>`,Gd=n=>`<span class="constellation" aria-label="已得 ${n.filter(Boolean).length} 星">${n.map(t=>vn(t)).join("")}</span>`,rr=(n,t,e)=>`<div class="chart-label"><b>${n}</b>${Db}<span>${t}</span></div>
  <h3 class="calligraphy">${e}</h3>`,Fb=(n,t,e="")=>`<div class="quest ${t?"passed":""} ${e}">${vn(t)}<span>${n}</span></div>`;function Hd(n,t,e=720){let i=xi(n),s=Qt[t],r=t>i,a=n.medals[t],o=n.high[t]>0,l=["通过海域",Ji(kc(t,e))+" 内通关",s.secondary],c=Qt.map((h,u)=>`<button class="province ${u>i?"sealed":""} ${u===t?"chosen":""}"
     style="--view:url('${tr(h.id)}');--glint:${h.color}" data-do="stage:${u}" aria-pressed="${t===u}">
     <span class="inlet"></span><b>${ye(u+1)}</b>${u>i?Bt("lock"):n.career?.photo&1<<u?Bt("camera","captured"):""}
     <span class="province-name">${h.name}</span>${Gd(n.medals[u])}
   </button>`).join("");return Gi("voyage",Vi("voyage","EXPLORATION","海域选择",x0(n)),`<div class="voyage-main">
    <article class="voyage-info" aria-live="polite">
      ${rr(ye(t+1),s.en,s.name)}
      <p class="voyage-story">${s.info}</p>
      <div class="quest-list">${l.map((h,u)=>Fb(h,a[u])).join("")}</div>
      <div class="embark">
       ${r?Xe("stage:"+i,"返回当前海域","compass","port outlined"):Xe("go:"+t,"进入海域","play","port")}
       ${r?`<p class="needs">${Bt("lock")}<span>通过<wbr><nobr>「${Qt[t-1].name}」</nobr>解锁</span></p>`:o?`<div class="logbook"><span>${Bt("trophy")}${pe(n.high[t])}</span>${n.fast[t]?`<span>${Bt("time")}${Kn(n.fast[t])}</span>`:""}</div>`:""}
      </div>
    </article>
    ${Vd(ud[t],`<div class="species-tag">${po(ud[t])}<small>水深 <b>${s.depth}</b> m</small></div>`)}
  </div>
  <nav class="voyage-chart" aria-label="选择海域">${c}</nav>`,`style="--sea:${s.color}"`)}var y0=(n,t)=>`<button class="see-reef" data-do="locate:${n}">${Bt("compass")}<span>${t}</span>${Bt("arrow")}</button>`,b0='<span class="turn-hint"><svg viewBox="0 0 44 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M30.5 8.5c6.25 1.02 10.3 3.42 10.3 6.34 0 4-8.03 7.06-18.8 7.06S3.2 18.84 3.2 14.84 11.23 7.79 22 7.79M17.6 3.23 22 7.8l-5.1 4.35"/></svg>拖动观察</span>';function Wd(n,t){let e=n.found.includes(t),i=Re[t],s=t==="sunfin",r=n.found.length,a=t==="shark"&&e?5:dd(t),o=s?"全海域":Qt[a].name,l=1+Oi.findIndex(g=>g>=i.len),c=e?i.name:"未知鱼种",h=e?i.en:"Undiscovered",u=e?i.note:"它曾在「"+o+"」出没。游到这片海域，亲眼遇见它就能解锁这页记录。",f=(e?s?[`成长 ${Oi.length} 阶`,ai[n.skin].name+" · "+ai[n.skin].power]:[l?l+" 阶可捕食":"巨型天敌",t==="shark"?"击败首领 "+pe(n.eaten[t]||0)+" 次":"已捕获 "+pe(n.eaten[t]||0)+" 条"]:[]).map(g=>`<span>${g}</span>`).join("<i></i>"),v=Ye.map((g,p)=>{let m=n.found.includes(g),x=g===t,_=m?Re[g].name:"未发现";return`<button class="contact ${p?"":"alfa"} ${x?"pinned":""} ${m?"":"mystery"}"
    aria-label="${ye(p+1)}　${_}" title="${ye(p+1)}　${_}" data-do="specimen:${g}" aria-pressed="${x}">
    <img src="${ws(g)}" draggable="false" alt="">
    ${m?"":Bt("lock")}
    ${p===0?"<span>星斑鳃鲈</span><small>玩家鱼种</small>":""}
    </button>`}).join("");return Gi("archive",Vi("archive","MARINE LIFE","鱼类图鉴",Bt("fish")+"<b>"+r+"</b><small>/ "+Ye.length+"</small>"),`
    <div class="archive-body">
      <div class="portrait">
        ${Vd(c,b0)}
        <article aria-live="polite" class="caption">
          ${rr("Nº "+Lb(t),h,c)}
          <p>${u}</p>
          <div class="tags">${f}
            ${s?`<button data-do="skins" class="see-reef">${Bt("fish")}<span>我的鱼</span>${Bt("arrow")}</button>`:y0(a,o)}
          </div>
        </article>
      </div>
      <nav class="negatives" aria-label="选择鱼种">${v}</nav>
    </div>`)}var Nb=["surge","aegis","flash","echo"],Ub=n=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="scale-work">
 <defs>
  <pattern width="16" height="22" patternUnits="userSpaceOnUse" id="scales-${n}" patternTransform="rotate(52)">
   <path d="M0-4q.6 11 8 13.5Q15.4 7 16-4M-8 7q.6 11 8 13.5Q7.4 18 8 7M8 7q.6 11 8 13.5Q23.4 18 24 7"
      stroke="#00282e" stroke-opacity=".46" stroke-width="2.11" fill="none"/>
   <path d="M0-4q.6 9 8 11Q15.4 5 16-4M-8 7q.6 9 8 11Q7.4 16 8 7M8 7q.6 9 8 11Q23.4 16 24 7"
      stroke="#fff2b2" stroke-opacity=".73" stroke-width=".85" fill="none"/>
   <path d="M2 1q4 7 7 5M9.5 12q4 6 7 5M-6 12q4 6 7 5" stroke="white" stroke-opacity=".46" fill="none"/>
  </pattern>
 </defs>
 <circle cx="32" cy="32" r="32" fill="url(#scales-${n})"/>
</svg>`;function $d(n,t){let e=ai[t],i=vi(n),s=i>=e.stars,r=n.skin===t,a=ai.map((o,l)=>`<button style="--gem:${o.color}" data-do="skin:${l}" aria-pressed="${l===t}" class="pigment ${l===t?"picked":""}">
    <span class="nacre">${Ub(l)}${i<o.stars?Bt("lock"):l===n.skin?Bt("check"):""}</span>
    <span class="dye">${o.name}</span></button>`).join("");return Gi("plumage",Vi("plumage","APPEARANCE","我的鱼",x0(n)),`
   <div class="atelier">
     <article class="tailor" aria-live="polite">
       ${rr(ye(t+1),e.en,e.name)}
       <div class="ability">
         <div class="ability-medal">${le(Nb[t])}</div>
         <div><h4>${e.power}</h4><p>${e.desc}</p></div>
       </div>
       <div class="colourways">${a}</div>
       ${s?Xe(r?"close":"wear:"+t,r?"已装备":"装备外观","check","port"):`<div class="skin-lock">${Bt("lock")}<span>还需 <b>${e.stars-i}</b> 颗海星</span>${y0(xi(n),"选择海域")}</div>`}
     </article>
     ${Vd("星斑鳃鲈",b0)}
   </div>`,`style="--dye:${e.color}"`)}var _0=n=>{let t=Bd(n),e=n.trials.filter((i,s)=>Ai(s,i.best)===3).length;return[["通关星",t.stars,18],["发现鱼种",t.species,21],["试炼金牌",e,6],["勋章",en(n).count,12]]};function M0(n,t,e=!0){let i=t?fo(n,t):n,s=_0(n),r=_0(i).map(([h,u,d],f)=>{let v=s[f][1];return`<div class="folio-mark"><small>${h}</small><strong>${u}<span> / ${d}</span></strong>${v<u?"<i>+"+(u-v)+"</i>":""}</div>`}).join(""),a=Qt.map((h,u)=>{let d=i.medals[u][0],f=i.career.photo&1<<u,g=i.fast[u]&&(!n.fast[u]||n.fast[u]>i.fast[u])||i.high[u]>n.high[u]||i.trials[u].best>n.trials[u].best||f&&!(n.career.photo&1<<u)||i.medals[u].some((p,m)=>p&&!n.medals[u][m]);return`<li class="folio-sea ${d?"lit":""} ${g?"added":""}" style="--site:url('${tr(h.id)}')">
        <div><i>${ye(u+1)}</i>${f?Bt("camera"):""}</div>
        <img class="folio-species" alt="" draggable="false" src="${ws(hd[u])}">
        <b>${h.name}</b>${Gd(i.medals[u])}
      </li>`}).join(""),o=t?"合并会保留双方的收藏和最佳成绩。同一鱼种的捕获数取较大值。":"备份包含海域、图鉴、试炼、无尽纪录和勋章。照片文件与设备设置单独保留。",l=t?Pe("cancel-log","取消","back")+Xe("join-log","确认合并","check","passage"):Pe("import-log","导入备份","import")+Xe("export-log","导出备份","export","passage"),c=Vi("log","EXPEDITION LOG","航海档案",Bt(e?"book":"alert")+"<span>"+(e?"本地存档":"暂存于本页")+"</span>");return Gi("log",c,`<article class="charted-log" aria-live="polite">
    <div class="folio-caption">${po(t?"合并预览":"我的航程")}
      <span>最高分<b>${pe(Bd(i).record)}</b></span>
    </div>
    <ol class="folio-chart">${a}</ol>
    <section class="folio-sums">${r}</section>
    <div class="folio-notes">
      <p>${o}</p>
      <div>${l}</div>
    </div>
    <input type="file" hidden id="logfile" accept=".json,application/json">
  </article>`)}function w0(n){let t=new Date,e=[t.getFullYear(),ye(t.getMonth()+1),ye(t.getDate())].join("-"),i=URL.createObjectURL(new Blob([g0(n,t)],{type:"application/json"})),s=document.createElement("a");s.download="潮猎-航海档案-"+e+".json",s.href=i,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),7e3)}async function S0(n){if(!n||n.size>Od)throw Error("size");return v0(await n.text())}var xn=[{title:"游动捕食",short:"捕食",en:"First hunt",level:0,mark:["crest","catch"],shots:["游向比你小的鱼","张口捕食","成长后，捕获更大的猎物"],text:(n,t)=>[["crest","金色箭头标记你",t?"左摇杆控制方向，轻推可以微调位置。按菜单键暂停，按 B 返回。":n?"用一根手指滑动，拖得越远，游得越快。松开手指就会减速。":"移动鼠标控制游向。也可按住 WASD 或方向键，松开就会减速。"],["catch","从鱼嘴靠近","嘴边的小鱼会被自动吸入。吃满成长条，就能反过来捕食之前的天敌。"],["life","看清大小","比你大的鱼咬中你会扣一颗心。受到攻击后短暂无敌，趁机拉开距离。"]]},{title:"冲刺闪避",short:"闪避",en:"Perfect dodge",level:1,mark:["crest","alert"],shots:["红色三角标记天敌","切出红色冲锋路线","完美闪避　+500"],text:(n,t)=>[["comet","向游动方向冲刺",t?"按 A 或右扳机，向游动方向冲刺。等右下角的圆环转满后，可再次冲刺。":n?"先用左手推向目标，再用右手点冲刺键。也可以用第二根手指轻点水面。":"单击鼠标左键，或按空格冲刺。右下角的圆环转满后可再次冲刺。"],["alert","留意鱼嘴","红线是进攻路线。绕到天敌背后，或垂直冲出它的路径。"],["aegis","把握最后一刻","将被咬中时冲刺可触发完美闪避，获得 500 分、延续连猎，并加快冲刺恢复。"]]},{title:"连猎狂潮",short:"连猎",en:"Feeding frenzy",level:1,mark:["crest","flash","lotus"],shots:["连吃小鱼，积攒狂潮","金色星芒重置冲刺","狂潮爆发　得分翻倍"],text:()=>[["surge","连续捕食","在左上方连猎计时条耗尽前吃到下一条鱼。追着成群小鱼游，分数涨得更快。"],["flash","寻找特殊标记","吃到金色星芒标记的鱼，立刻重置冲刺。绿色十字恢复一颗心。"],["echo","蓄满狂潮","左下方狂潮条蓄满后，附近的小鱼会被吸向鱼嘴，捕食得分翻倍。"]]},{title:"海底秘宝",short:"秘宝",en:"Hidden treasures",level:3,mark:["crest","pearl","alert"],shots:["粉色伞盖会放电","转为蓝色时，靠近发光处","采集星辉，冲刺已恢复"],text:()=>[["pearl","沉船湾","收集三颗珍珠，长到三阶。金光出现后，赶在贝壳第一次合上前取走黑珍珠。"],["catch","荧潮幽谷","避开粉色水母，变蓝再采集。取得三次荧光并长到三阶后，再追两只星辉水母。"],["comet","熔火裂谷","等喷口完全喷发，从侧面冲刺穿过热泉。完整穿越能获得额外分数并延续连猎。"]]},{title:"白鲨决战",short:"决战",en:"Counterstrike",level:5,mark:["crest","alert","strike"],shots:["留在冲锋路线外","扑空后会露出尾部弱点","咬住金色弱点　反击"],text:()=>[["alert","诱导冲锋","长到四阶引出白鲨之王。等红色水道锁定后切出路线，让它扑空。"],["catch","反击鱼尾","金圈出现时，游向白鲨尾部的弱点。用嘴碰到金圈，成功反击会重置冲刺。"],["aegis","提防折返","白鲨只剩最后一格生命时会连续冲锋。等第二次扑空，再追上去完成第三次反击。"]]},{title:"无尽迁徙",short:"无尽",en:"Endless tides",level:2,mark:["crest","lotus"],shots:["优先追逐密集的鱼群","持续进食补充饱食度","游向下一片海域"],text:()=>[["life","不要饿着","饱食度会不断降低。优先吃成群的小鱼，饱食度耗尽会对你造成伤害。"],["surge","跨越浪潮","四阶后吃满迁徙条，或捕食 3 条大鱼后迁徙。每波恢复一颗心，补满饱食度。"],["crest","搭配进化","首波升三阶时开始进化。选满三项能力后，每过两波，可替换其中一项。"]]}];function Xd(n,t,e=!1){return xn[t].text(n,e).map(([i,s,r])=>`<div class="lesson-step">${le(i)}<div><h4>${s}</h4><p>${r}</p></div></div>`).join("")}function qd(n,t=0,e=!1){let i=xn[t],s=t===xn.length-1,r=xn.map(({short:c},h)=>`<button data-do="lesson:${h}" aria-pressed="${h===t}"><b>${ye(h+1)}</b>${c}</button>`).join(""),a=Xd(n,t,e),o=i.mark.map(c=>`<div class="lesson-pin ${c}">${c==="strike"?oh:le(c)}</div>`).join(""),l=Vi("lessons","HOW TO PLAY","玩法指南",Pe("close","知道了","check","dismiss"));return Gi("lessons",l,`
    <div class="lesson">
      <div class="lesson-copy">${rr(ye(t+1),i.en,i.title)}<div class="lesson-body">${a}</div></div>
      <div class="lesson-scene">
        <div class="tank" role="img" aria-label="${i.title}演示">
          <div class="lesson-path"></div>${o}
        </div>
        <div class="lesson-line">${i.shots[0]}</div>
      </div>
    </div>
    <div class="lesson-footer">
     <nav aria-label="选择章节" class="lesson-dock">${r}</nav>
     <div class="lesson-arrows">
        ${Ze("previous","上一节","arrow","round rewind")}
        ${Xe(s?"close":"following",s?"完成":"下一节",s?"check":"arrow","passage")}
     </div>
    </div>`)}function T0(n,t){return{kind:"guide",page:n,shots:xn[n].shots,level:xn[n].level,skin:t,shot:-1,time:0,slot:null,yaw:0,roll:0}}var zb={calm:[5,"天敌游速放慢，适合熟悉海域"],normal:[3,"标准追击速度，成长至三阶时回血"],wild:[2,"天敌追击更快，成长时不回血"]};function A0(n){let t=(Number(n.value)-Number(n.min))/(Number(n.max)-Number(n.min));n.style.setProperty("--filled",t*100+"%"),n.nextElementSibling.value=n.value+"%"}function E0(n,t){let e=Ic();for(let i of["music","sound","ambient","muted","quality","motion","mouse","marks"])n[i]=e[i];t||(n.difficulty=e.difficulty)}var ch=(n,t,e,i=0,s=100)=>{let r=Math.round(e);return`<label class="mix-row"><span>${t}</span>
   <input aria-label="${t}" id="${n}" type="range" min="${i}" max="${s}" value="${r}" data-opt="${n}" style="--filled:${(r-i)/(s-i)*100}%">
   <output for="${n}">${r}%</output></label>`},hh=(n,t,e="")=>`<h3 class="mix-label">${Bt(n)}${t}${e}<i></i></h3>`,Ob='<canvas aria-hidden="true" class="mix-vu" width="272" height="52"></canvas>';function Yd(n,t){let[e,i]=zb[n.difficulty],s=(l,c,h,u=!1)=>`<div class="switchboard" role="group" aria-label="${c}">${Object.entries(h).map(([d,f])=>`<button data-do="opt:${l}:${d}" ${u?"disabled":""} aria-pressed="${n[l]===d}">${f}</button>`).join("")}</div>`,r=(l,c)=>`<button role="switch" aria-checked="${n[l]}" data-do="toggle:${l}" class="toggle"><span>${c}</span><i></i></button>`,a=Pe("mute",n.muted?"开启声音":"全部静音",n.muted?"mute":"audio","speaker"),o=Vi("calibrate","SETTINGS","游戏设置",a);return Gi("calibrate",o,`
   <div class="mix-board">
     <div class="mix-bank">
      <div class="sound-desk">
       ${hh("audio","声音",Ob)}
       ${ch("music","背景音乐",n.music)}
       ${ch("ambient","海洋环境",n.ambient)}
       ${ch("sound","动作音效",n.sound)}
      </div>
      <div class="pilot-desk">${hh("mouse","控制")}${ch("mouse","跟随灵敏度",n.mouse*100,60,155)}</div>
     </div>
     <div class="mix-bank">
      <div class="sea-desk">
        ${hh(t?"lock":"compass","挑战难度",t?"<small>主菜单可调整</small>":"")}
        ${s("difficulty","挑战难度",{calm:"悠游",normal:"标准",wild:"狂海"},t)}
        <div class="grade-note"><span aria-label="${e} 颗心">${le("life").repeat(e)}</span><p>${i}</p></div>
      </div>
      <div class="lens-desk">
        ${hh("wave","画面品质")}
        ${s("quality","画面品质",{auto:"自动",high:"精细",low:"流畅"})}
        <div class="toggles">${r("motion","镜头动效")}${r("marks","危险标记")}</div>
      </div>
     </div>
   </div>
   <footer class="mix-finish">${Pe("defaults","恢复默认","restart")}<span>${t?Fe:Pe("log","航海档案","book","open-log")}</span>${Xe("close","完成","check","passage")}</footer>`)}var uh=class{mount(t,e){if(!t&&this.input&&this.input.disconnect(this.tap),!t){this.input=this.tap=this.ctx=null;return}if(!this.input&&e.out){let i=e.ctx.createAnalyser();i.fftSize=1024,i.smoothingTimeConstant=.78,this.data=new Uint8Array(i.frequencyBinCount),this.input=e.out,this.tap=i,this.input.connect(i)}this.ctx=t.getContext("2d"),this.render()}render(){let t=this.ctx;if(!t)return;this.tap?.getByteFrequencyData(this.data);let e=t.canvas.width,i=t.canvas.height;t.clearRect(0,0,e,i);for(let s=0;s<34;s++){let r=(this.tap?this.data[Math.floor(Math.pow(1.18,s))]:0)/255,a=3+r*r*(i-4);t.fillStyle=r>.72?"#ffdea1":"#8df1ef",t.globalAlpha=.39+r*.61,t.fillRect(s*8+2,(i-a)*.5,4,a)}}};var Bb=Array.from({length:36},(n,t)=>{let e=t%9===0?7:t%3===0?4:1.97;return`<path d="M0 -54v${e}" transform="rotate(${10*t})" stroke-width="${e>3?1.37:.86}" opacity="${e>3?.9:.62}"/>`}).join(""),Vb=Array.from({length:4},(n,t)=>`<g transform="rotate(${45+t*90})">
  <path d="M0 -49q2 4 4 6-2 1-4 5l-4-5Z" fill="url(#brass)" stroke="#523712" stroke-width=".4"/>
  <path d="M0 -49v6h-4Z" fill="#fff8d4"/></g>`).join(""),Gb=Array.from({length:14},(n,t)=>`<path d="M-7-32 0-23 7-32 0-35Z" transform="rotate(${t*360/14})" fill="none" stroke="currentColor" stroke-opacity=".23" stroke-width=".86"/>`).join("");function C0(n){let t=yi[n];return`<span class="talon" aria-hidden="true">
    <svg viewBox="-64 -64 128 128" fill="none" class="brace">
      <circle r="53" stroke="currentColor" stroke-width=".5" opacity=".38"/>
      <g stroke="url(#ivory)">${Bb}</g>
      <circle r="44" stroke="#000e1c" stroke-width="9"/>
      <circle r="44" stroke="url(#brass)" stroke-width="4.2"/>
      <circle r="45.5" stroke="url(#ivory)" stroke-width="1"/>
      <circle r="41.8" stroke="currentColor" stroke-width="1.1"/>
      <circle r="38" stroke="currentColor" stroke-width=".53" opacity=".87"/>
      ${Vb}${Gb}
      <path d="M-33 0a33 33 0 0 1 66 0" stroke="#fff5ca" opacity=".35" stroke-width=".86"/>
      <path d="M0-62 4-55 0-47-4-55Z" fill="url(#brass)" stroke="url(#ivory)" stroke-width=".86"/>
      <path d="M0 63 4 55 0 49-4 55Z" fill="url(#brass)" stroke="url(#ivory)" stroke-width=".86"/>
    </svg>${le(t.sig)}
  </span>`}function dh(n,t=!1){let e=n.evo;if(!e||!e.active.length)return"";if(t){let s=Object.values(e.hits).reduce((r,a)=>r+a,0);return`<button class="loadout log" data-do="traits">
     <span class="archive-marks">${e.active.map(r=>le(yi[r].sig)).join("")}</span>
     <span>进化记录</span><small>触发 <b>${pe(s)}</b> 次</small>${Bt("arrow")}
   </button>`}return`<div class="loadout">${e.active.map(s=>{let r=yi[s];return`<span style="--gem:${r.hue}" title="${r.intro}">${le(r.sig)}${r.name}</span>`}).join("")}</div>`}function R0(n,t){let e=n.evo,i=e.pending,s=i.keys.map((l,c)=>{let h=yi[l],u=yi[e.active[c]],d=i.replace?"替换 "+le(u.sig)+u.name:h.tag;return`<button class="mutation" style="--gem:${h.hue};--stagger:${c*.066}s" data-do="evolve:${c}">
      <span class="jewel-case">${C0(l)}<kbd>${c+1}</kbd></span>
      <span class="trait-body">
       <strong>${h.name}</strong>
       <span class="category">${Fe}<span>${d}</span>${Fe}</span>
       <span class="trait-text">${h.intro}</span>
       <small>${h.limit}</small>
      </span>
      ${Bt("arrow","choose-it")}
    </button>`}).join(""),r=e.active.length,a="第 "+n.wave+" 波　/　"+n.cfg.name,o=i.replace?"换掉一项能力，或保留现有搭配":"三选一　·　本局持续生效";return`<section class="evolution" aria-labelledby="trait-heading">
    <header class="timeout-bar">
      <div class="chapter-call">${le("surge")}<span>${a}</span></div>
      <nav>${t}</nav>
    </header>
    <div class="pick-trait">
      <div class="trait-title">
       <div class="honours">${Fe}<h2 id="trait-heading">${i.replace?"调整进化":"潮汐进化"}</h2>${Fe}</div>
       <p>${o}</p>
      </div>
      <div class="schools">${s}</div>
    </div>
    <footer class="trait-foot">
      <div class="collection"><small>已进化 <b>${r} / 3</b></small>${dh(n)}</div>
      ${i.replace?'<button data-do="evolve:3" class="link retain"><kbd>4</kbd>'+Bt("check")+"<span>保留搭配</span></button>":'<span class="hold-note">'+Bt("pause")+"选择时已暂停</span>"}
    </footer>
  </section>`}function k0(n,t){let e=n.evo,i=[...new Set([...e.active,...Object.keys(e.hits),...io])],s=Object.values(e.hits).reduce((f,v)=>f+v,0),r=yi[t],a=f=>e.has(f)?"已装备":Object.hasOwn(e.hits,f)?"已替换":"未选择",o=i.map(f=>{let v=yi[f],g=Object.hasOwn(e.hits,f);return`<button data-do="trait:${f}" aria-pressed="${f===t}" class="folio-item ${g?"":"untried"}" style="--gem:${v.hue}">
      ${le(v.sig)}<strong>${v.name}</strong>
      <small>${a(f)}</small>
      <b>${g?"× "+pe(e.hits[f]):"—"}</b>
    </button>`}).join(""),l=e.hits[t]||0,c=e.bonuses[t]||0,h={seek:"额外补给",school:"引来银鳀",mend:"恢复生命",frenzy:"延长狂潮"}[t]||"额外得分",u={seek:8*l+"%",school:5*l+" 条",mend:l+" 颗心",frenzy:(l*1.2).toFixed(1)+" 秒"}[t]||"+"+pe(c),d="<small>累计触发 </small><b>"+pe(s)+"</b><small> 次</small>";return Gi("lineage",Vi("lineage","EVOLUTION","进化记录",d),`
    <div class="trait-ledger">
      <article class="trait-detail" style="--gem:${r.hue}">
        ${C0(t)}
        <div class="trait-notes">
          <div class="trait-call"><h3>${r.name}</h3><span>${r.tag}　·　${a(t)}</span></div>
          <p>${r.intro}</p>
          <small>${r.limit}</small>
          <div class="trait-rank"><span>触发 <b>${pe(l)}</b> 次</span><span>${h} <b>${u}</b></span></div>
        </div>
      </article>
      <nav class="folio" aria-label="查看本局能力贡献">${o}</nav>
    </div>`)}var mo=[["#b7d6df","#628797","#29485d","#83a8be","#203c50","#324455"],["#ffe6bf","#f6b274","#944934","#ffd4a4","#73331e","#482925"],["#ffffff","#e4f7ff","#6488a3","#e4f8ff","#3a5365","#223849"],["#fffed4","#ffdf74","#b36516","#fff8ac","#985118","#543012"]],go=["#93afbc","#ffb277","#cbeeff","#ffd27d"],I0=n=>n.map((t,e)=>'<stop offset="'+[0,.21,.47,.64,.86,1][e]+'" stop-color="'+t+'"/>').join(""),Hb=(n,t)=>`
 <linearGradient id="disc${t}" x1=".28" y1="0" x2=".75" y2="1">${I0(n)}</linearGradient>
 <linearGradient id="rake${t}" x1=".94" y1=".27" x2=".02" y2=".82">${I0([n[2],n[3],n[1],n[0],n[2],n[3]])}</linearGradient>
 <radialGradient id="field${t}" cx=".38" cy=".17" r=".92">
   <stop stop-color="${n[1]}"/><stop offset=".58" stop-color="${n[2]}"/><stop offset="1" stop-color="${n[5]}"/>
 </radialGradient>`,Wb=['<path d="M-25-12-15-8Q-1-28 22-20 15-2-11-3L-22 7-19-4ZM25 10 16 7Q-3 23-23 19-12 2 11 2L21-6 19 4Z" fill-rule="evenodd"/>','<path d="M-17-12A20 20 0 1 1-19 10L-14 9A15 15 0 1 0-12-10ZM-26-4-1-6-4-14 14-1-4 13-1 5-26 4-17 0Z" fill-rule="evenodd"/>','<path d="M-3 18Q-34-6-19-13L-8 7Q-23-23-8-22L-2 4Q-10-25 0-25 11-24 2 4L8-22Q22-23 8 7L19-13Q34-6 3 18L10 21Q0 25-10 21Z"/><circle r="8.8" cy="9.1" stroke-width="2"/>','<path d="M-23 2Q-22-22 0-24 22-22 23 2Q15-3 10 3 3-3-2 3-9-4-13 2-18-2-23 2ZM-17 5Q-9 9-13 16L-10 23Q-18 19-17 5ZM-6 4Q1 6-4 15L0 25Q-11 18-6 4ZM3 4Q10 3 8 14L14 23Q3 21 3 4ZM14 4Q19 6 17 10L21 15Q14 15 14 4Z"/>','<path d="M-19 24Q-26 11-15 2L-16-18Q-6-4-12 7L-16 20ZM-6-22Q7-13 2-1L-7 11Q-12 1-7-6ZM11-20Q21-9 15 2L8 12Q4 1 12-8Z"/><circle cy="16" cx="7" r="9"/>','<path d="M-26-14-13-8-5-11Q-6-20-11-25 3-22 6-13Q20-14 28-4L14-3 20 2 6 3Q2 17-13 23L-7 5-14-1-26 8-22-3Z"/><path d="M-3 19Q13 9 26 13 15 13-1 24Z"/>'],$b=Array.from({length:84},(n,t)=>`<path d="M0-45v${t%7?2.2:3.1}" transform="rotate(${t*360/84})"/>`).join(""),Xb=Array.from({length:8},(n,t)=>`<path d="M-2.1 32.6Q-5 25-9.24 25.37-8 30.42-2 33.4ZM-3.2 33.4Q-8.83 38-11.26 35.43-6.32 31.75-3.2 33.4Z" transform="rotate(${t*12.6})"/>`).join(""),P0=`<path fill="none" stroke-width="1.4" d="M0 33Q-40 29.66-30.5-11.7"/>${Xb}`,qb=n=>`<g stroke-linejoin="round" stroke-width=".52">
 <g transform="translate(0 1.96)" fill="#321c19" stroke="#331e17">${n}</g>
 <g transform="translate(0 -.93)" fill="#fff8d3" stroke="#ffefc4">${n}</g>
 <g fill="inherit" stroke="inherit">${n}</g></g>`,Yb=n=>`<symbol id="coin${n}" viewBox="-52 -52 104 104">
 <circle r="49" cy="1.44" fill="${mo[n][5]}" stroke="#021d29" stroke-width="1.18"/>
 <circle r="48.5" fill="url(#disc${n})" stroke="url(#rake${n})" stroke-width="1.69"/>
 <circle r="45.8" fill="none" stroke="${mo[n][5]}" stroke-width="1.7"/>
 <g stroke-width="1.27" stroke="url(#rake${n})">${$b}</g>
 <circle r="41.2" fill="url(#field${n})" stroke="url(#rake${n})" stroke-width="2.17"/>
 <circle r="37.8" fill="none" stroke="${mo[n][5]}" stroke-width="1" opacity=".56"/>
 <g fill="url(#disc${n})" stroke="url(#rake${n})" stroke-linejoin="round" stroke-width=".35">
  <g>${P0}</g><g transform="scale(-1 1)">${P0}</g>
  <path d="M0 28.6 4 33.2 0 37-4 33.2ZM-9.4-33.24Q-3.12-32.9 0-37.86 3.12-32.9 9.4-33.24 2.12-30.64 0-26.4-2.12-30.64-9.4-33.24Z"/>
 </g>
</symbol>`,L0=`<svg aria-hidden="true" width="0" height="0" style="position:absolute"><defs>
${mo.map(Hb).join("")}${mo.map((n,t)=>Yb(t)).join("")}
${Wb.map((n,t)=>'<symbol viewBox="-52 -52 104 104" id="badge'+t+'">'+qb(n)+"</symbol>").join("")}
</defs></svg>`;function ar(n,t,e=""){return`<svg class="medal ${e} rank${t}" aria-hidden="true" viewBox="0 0 104 104">
    <use href="#coin${t}"/><use href="#badge${n}" fill="url(#rake${t})" stroke="url(#disc${t})"/>
    </svg>`}function Zd(n,t,e=Ai(n,t)){return`<div class="standards" aria-label="铜银金三档门槛">${Qi[n].threshold.map((s,r)=>`<div class="standard ${e===r+1?"best":""}" style="--alloy:${go[r+1]}">
      ${ar(n,r+1)}<span>${ts[r+1]} <strong>${s}</strong></span></div>`).join("")}</div>`}function D0(n,t){let e=Qi[t],i=Dn(n,t),s=er(n,t),r=Ai(t,i),a=Qi.filter((u,d)=>Ai(d,Dn(n,d))>0).length,o=Qi.map((u,d)=>{let f=Ai(d,Dn(n,d)),v=!er(n,d);return`<button class="province ${v?"sealed":""} ${t===d?"chosen":""}" data-do="track:${d}" aria-pressed="${t===d}"
     aria-label="${ye(d+1)+"　"+u.name+"　"+(v?"未解锁":ts[f])}" style="--view:url('${tr(Qt[d].id)}');--glint:${Qt[d].color}">
     <span class="inlet"></span><b>${ye(d+1)}</b>${v?Bt("lock"):f?ar(d,f):""}
     <span class="province-name">${u.name}</span>
     <span class="personal">${v?"待解锁":n.trials[d].runs?"最佳 "+Dn(n,d)+" "+u.unit:Ji(u.duration)}</span>
    </button>`}).join(""),l=`<div class="race-best">${n.trials[t].runs?ar(t,r):Bt("time")}
    <div>${n.trials[t].pace?"对照最佳":n.trials[t].runs?"个人最佳":"限时挑战"}<b>${n.trials[t].runs?pe(i)+" "+e.unit:Ji(e.duration)}</b></div>
   </div>`,c=s?Xe("race:"+t,"开始试炼","play","port")+l:Xe("track:"+Fc(n),"返回可玩试炼","compass","port outlined")+'<span class="needs">'+Bt("lock")+"前项获牌，或解锁本海域</span>",h=Bt("trophy")+"<b>"+a+"</b><small>/ 6</small>";return Gi("trials",Vi("trials","TIME TRIALS","潮汐试炼",h),`<div class="course-main">
      <article class="course-paper" aria-live="polite">
        ${rr(ye(t+1),e.en,e.name)}
        <div class="trial-meta">${Bt("time")}${e.duration} 秒 <i></i>${e.tier+1} 阶 <i></i> 统一属性</div>
        <p>${e.description}</p>
        ${Zd(t,i)}
        <div class="embark">${c}</div>
      </article>
      <div class="course-window">
        <div class="tank" role="img" aria-label="${e.name}"></div>
        <div class="species-tag">${po(Qt[t].name)}</div>
      </div>
    </div>
    <nav class="voyage-chart" aria-label="选择试炼">${o}</nav>`,`style="--sea:${Qt[t].color}"`)}var F0=(n,t)=>n.rank===3?"已达金牌":"距"+ts[n.rank+1]+"还差 "+(n.next-t)+" "+n.cfg.unit,Zb=n=>n.rank===3?"摘得金牌":n.rank===2?"摘得银牌":n.rank===1?"摘得铜牌":"试炼结束";function N0(n,t,e){let i=n.trial,s=i.points,r=i.cfg,a=i.rank,o=n.player.hp===0,l=Dn(t,n.level),h=a>0&&n.level<5&&e.better,u=h?Xe("race:"+(n.level+1),"下一试炼","arrow","passage"):Xe("retry","同场再试","restart","passage"),d=h?Pe("retry","同场再试","restart"):Pe("races","试炼列表","map"),f=["交替捕获 "+i.index+" 条目标鱼","累计冲刺 "+n.dashes+" 次","送回 "+i.collected+" 珠　满载 "+i.perfect+" 次","采集 "+i.collected+" 次　合拍 "+i.perfect+" 次","成功穿越 "+i.crossed+" 次","破标 "+i.buoys+" 次　咬尾 "+i.tail+" 次"][n.level],v=a?ar(n.level,a,"championship"):le("surge","championship"),g=["平均每组 "+(n.clock/Math.max(1,i.points)).toFixed(2)+" 秒","平均每环 "+(n.clock/Math.max(1,i.points)).toFixed(2)+" 秒",i.fails?"途中遗失 "+i.fails+" 颗":"珍珠零遗失","合拍率 "+Math.round(100*i.perfect/Math.max(1,i.collected))+"%","取珠率 "+Math.round(100*s/Math.max(1,i.crossed))+"%",s===18?"九轮全中":"距离全中还差 "+(18-s)+" 分"][n.level],p=a===3?g:F0(i,s);return`<section class="debrief ranking ${a?"triumph":"over"} ${t.motion&&!e.visible?"rise":""}" aria-labelledby="report-title" style="--alloy:${go[a]}">
    <div class="trophy-room">
      <div class="report-head">
        <div class="honours">${Fe}<b>${r.name}</b>${Fe}</div>
        <h2 id="report-title">${Zb(i)}</h2>
        <div class="tender">${v}</div>
      </div>
      <div role="img" aria-label="${r.name}" class="tank"></div>
    </div>
    <div class="report">
      <div class="ledger-score">
        <small>潮汐试炼　<i></i>　${o?"生命耗尽":i.complete?"九轮结束":"时间到"}　${Kn(n.clock)}</small>
        <div class="points"><strong>${pe(s)}<span> ${r.unit}</span></strong>
          ${e.record?'<span class="high-mark">'+Bt("trophy")+"新纪录</span>":'<span class="old-mark">最佳 <b>'+pe(l)+" "+r.unit+"</b></span>"}
        </div>
        <span class="bonus-note">${f}</span>
      </div>
      ${Zd(n.level,s,a)}
      <div class="last-lesson"><strong>${p}</strong><p>${r.tactic}</p></div>
      <div class="run-actions">
        ${u}
        <div class="detours">${d}${h?Pe("races","试炼列表","map"):Pe("home","主菜单","home")}</div>
      </div>
    </div>
  </section>`}function U0(n,t){let e=n.trial,i=n.level,s=Dn(t,i),r=e.cfg;return`<div class="resume-job">${le("catch")}<span>${e.goal(n)}</span></div>
    <p class="rest-rule">${r.description}</p>
    ${Zd(i,e.points)}
    <div class="personal-run">${t.trials[i].runs?"最佳 "+s+" "+r.unit:"首次挑战"}　·　${t.trials[i].pace?"计时旁对照同刻得分":F0(e,e.points)}</div>`}var fh=(n,t)=>`<div class="stat"><b>${t}</b><span>${n}</span></div>`,O0=(n,t=!1)=>`<div class="run-stats">
 ${fh("捕食",pe(n.meals))}${fh("最高连猎","×"+pe(n.bestCombo))}
 ${t?fh("完美闪避",pe(n.evades)):""}
 ${fh("用时",Kn(n.clock))}
</div>`,jb=Array.from({length:7},(n,t)=>`<g transform="rotate(${8.36*t} 12 22)">
  <path d="M12 112q-9.1-8.5-8.2-18.4Q10.92 98 12 112Z" fill="url(#ivory)"/>
  <path d="M12 112q-5.5 5.1-4.9 12 4.8-1.97 4.9-12Z" fill="url(#brass)"/>
  </g>`).join(""),z0=`<svg aria-hidden="true" viewBox="-92 49 112 80" class="laurel">
 <path fill="none" stroke="url(#brass)" stroke-width="1.72" d="M19 111a90 90 0 0 1-86-47"/>
 ${jb}
 <path d="M-65 67q-11-7-12-21 11.7 7.4 12 21Z" fill="url(#ivory)"/>
</svg>`;function B0(n){let t=n.level;if(n.endless)return["浪潮 "+ye(n.wave),"饱食度 "+Math.ceil(n.hunger)+"%"];let e=["最高 "+n.bestCombo+" 连","受伤 "+n.hits+" 次",(n.firstPearl?"已取":n.done||n.special>=4?"错过":"待取")+" · 受伤 "+n.hits+" 次","电伤 "+n.shocks+" 次","喷伤 "+n.scalds+" · 穿越 "+n.crossings,n.boss||n.done?.won?"受伤 "+n.bossHits+" 次":"尚未交战"];return[["达成 24 连猎","受伤至多 1 次","首开取珠，伤 ≤ 1","全程不被水母电伤","免喷伤或穿越 2 次","决战中不受伤"][t],e[t]]}var ea=(n,t,e="")=>`<div class="ledger-item ${e}">
  ${vn(e==="earned")}<span>${n}</span><b>${t}</b>
</div>`;function Jb(n){let t=n.done?.won,[e,i]=B0(n),s=l=>n.done?.medals[l]?"earned":n.done?"miss":"",r=n.limit+1e-7>=n.clock,a=t?"通过海域":"成长至 4 阶",o=t?"剩余 "+n.player.hp+" 颗心":1+n.tier+" 阶";return`<div class="ledger">
    ${ea(a,o,s(0))}
    ${ea(Ji(n.limit)+" 内通关",t?Kn(n.clock):r?"还剩 "+Kn(Math.max(0,n.limit-n.clock)):"已超时",r?s(1):"miss")}
    ${ea(e,i,s(2))}
  </div>`}function Kb(n){let t=n.lastCause;return{热泉喷发:["热泉灼伤","预警时先游到一侧，等热泉喷发再横向冲刺。"],水母放电:["水母放电","避开粉色伞盖。等它转蓝，再靠近中央的亮点。"],白鲨之王:["白鲨突袭","横向切出红色水道，等金色弱点出现再冲向鱼尾。"],饥饿:["饱食度耗尽","先追成群的小鱼，顺着队形游动，连续进食恢复饱食度。"]}[t]||["遭遇"+t,"避开鱼嘴，从侧后方绕过天敌。快被咬到时冲刺，可以完美闪避。"]}var Qb=n=>`<div class="ceremony" aria-label="本次获得 ${n.filter(Boolean).length} 颗海星">
  ${z0}${n.map((t,e)=>`<span style="--delay:${e*.146+.075}s" class="deco ${t?"won":""}">${vn(t)}</span>`).join("")}${z0}
</div>`,t_=(n,t)=>n?Xe(t?"endless":"next",t?"挑战无尽":"下一海域",t?"repeat":"play","passage"):Xe("retry","再来一次","restart","passage"),V0=n=>`<span class="honours">${Fe}<b>${n}</b>${Fe}</span>`;function jd(n,t,e){if(n.trial)return N0(n,t,e);let i=n.done.won,s=i&&n.level===Qt.length-1,r=s?"称霸深海":i?"海域征服":n.endless?"远航结束":"狩猎结束",[a,o]=Kb(n),l=n.score>=1e6?"long-total":n.score>=1e5?"medium-total":"",c=n.endless?t.voyages[n.difficulty].high:t.high[n.level],h=e.award,u=h?ai.findIndex(g=>g.name===h):null,d=typeof u=="number"&&t.skin===u,f=n.endless?"无尽模式　/　第 "+n.wave+" 波":ye(n.level+1)+"　/　"+n.cfg.name,v=s?`<p class="completed">${Bt("trophy")} 六片海域全部通关　${vn()}${vi(t)} / 18</p>`:"";return`<section class="debrief ${i?"triumph":"over"} ${s?"complete":""} ${t.motion&&!e.visible?"rise":""}" aria-labelledby="report-title">
   <div class="trophy-room">
     <div class="report-head">
       ${V0(f)}
       <h2 id="report-title">${r}</h2>
       ${i?Qb(n.done.medals):`<p class="lost-to">${le("alert")} ${a}</p>`}
     </div>
     <div class="tank" role="img" aria-label="${i?"星斑鳃鲈":a}"></div>
     ${v}
   </div>
   <div class="report">
    <div class="ledger-score">
      <small>${n.endless?"远航得分":"本局得分"} <i></i> ${Qa[t.difficulty]}</small>
      <div class="points ${l}"><strong>${pe(n.score)}</strong>${e.record?`<span class="high-mark">${Bt("trophy")}新纪录</span>`:`<span class="old-mark">最高分 <b>${pe(c)}</b></span>`}</div>
      ${i?`<span class="bonus-note">含剩余生命与时间奖励　<b>+${pe(bd(n))}</b></span>`:""}
    </div>
    ${O0(n,!0)}
    ${i?Jb(n):`<div class="last-lesson"><strong>${n.endless?n.cfg.name+"　·　第 "+n.wave+" 波":n.cfg.name+"　·　"+Ss[n.level]+" "+Math.min(n.special,fn[n.level])+" / "+fn[n.level]}</strong><p>${o}</p></div>`}
    ${n.endless?dh(n,!0):""}
    ${h?`<button class="treasure" data-do="skins" style="--reward:${ai[u].color}">${le(d?"aegis":"flash")}<span>${d?"已装备":"解锁外观"}「${h}」</span><small>${ai[u].power}</small>${Bt("arrow")}</button>`:""}
    <div class="run-actions">
       ${t_(i,s)}
       <div class="detours">${i?Pe("retry","再挑战","restart"):Pe("map","海域选择","map")}${Pe("home","主菜单","home")}</div>
    </div>
   </div>
 </section>`}function e_(n){let t=n.level;if(n.endless)return"";let[e,i]=B0(n),s=n.clock>n.limit+1e-7,r=(t===1||t===2)&&n.hits>1||t===2&&n.special>=4&&!n.firstPearl||t===3&&n.shocks||t===5&&n.bossHits,a=t===0&&n.bestCombo>=24||t===4&&n.crossings>=2,o=n.tier===3?"已达巅峰":"目前 "+(n.tier+1)+" 阶";return`<div class="ledger">
  ${ea("通过海域",o)}
  ${ea(Ji(n.limit)+" 内通关",s?"已超时":"还剩 "+Kn(n.limit-n.clock),s?"miss":"")}
  ${ea(e,i,r?"miss":a?"earned":"")}
 </div>`}function G0(n,t,e,i=!1){let s=n.trial?"试炼 "+ye(n.level+1)+"　/　"+n.trial.cfg.name:(n.endless?"浪潮 "+ye(n.wave):ye(n.level+1))+"　/　"+n.cfg.name,r=n.player,a=ai[n.skin],o=Array.from({length:n.maxHp},(u,d)=>le(d<r.hp?"life":"hollow")).join(""),l=i?"自动暂停":"已暂停",c=n.endless?n.tier===3?"填满迁徙条，或吃 3 条大鱼":n.wave===1&&!n.evo.first?"保持饱食度，升三阶开启进化":"保持饱食度，长大后继续迁徙":Oc(n),h=n.endless?`<div class="ration"><span>饱食度<b>${Math.ceil(n.hunger)}%</b></span>
   <span class="nutrition"><i style="width:${n.hunger}%"></i></span>
   <span class="best-run">${Qa[n.difficulty]}纪录 <b>${pe(Math.max(t.voyages[n.difficulty].high,n.score))}</b> · 第 ${Math.max(t.voyages[n.difficulty].wave,n.wave)} 波</span>
   </div>`:"";return`<section class="intermission" aria-label="游戏暂停">
   <header class="timeout-bar">
     <div class="pause-symbol">${Bt("pause")}PAUSED</div>
     <nav>${e}</nav>
   </header>
   <div class="breakdown">
    <div class="pause-commands">
      <div class="chapter-title">
        ${V0(s)}
        <h2>${l}</h2>
      </div>
      <div class="pause-menu">
        ${Xe("resume","继续游戏","play","passage")}
        ${Pe("retry","重新开始","restart")}
        ${Pe("home","返回主菜单","home")}
      </div>
    </div>
    <article class="dive-record">
      <div class="pause-title">
        <div class="pause-status"><span>${o}${r.shield?le("aegis"):""}</span>
        <span>${n.trial?"统一属性 · "+(n.tier+1)+" 阶":Qa[t.difficulty]+" · "+a.name}</span></div>
        <strong>${n.trial?pe(n.trial.points):pe(n.score)} <small>${n.trial?n.trial.cfg.unit:"得分"}</small></strong>
      </div>
      ${n.trial?U0(n,t):`${O0(n)}
      <div class="resume-job">${le(n.endless?"surge":"catch")}<span>${c}</span></div>
      ${e_(n)}
      ${h}
      ${n.endless?dh(n,!0):""}`}
    </article>
   </div>
  </section>`}var or=n=>Ze("mute",n.muted?"开启声音 (M)":"静音 (M)",n.muted?"mute":"audio"),ph=()=>Ze("screen",document.fullscreenElement?"退出全屏 (F)":"全屏 (F)",document.fullscreenElement?"shrink":"expand"),i_=n=>`<nav class="tools">${or(n)}${ph()}${Ze("settings","设置","gear")}</nav>`;function H0(n){let t=xi(n),e=n.medals[0][0],i=e&&!n.medals[5][0]?"继续狩猎":e?"再次狩猎":"开始狩猎";return`<section id="home">
    ${i_(n)}
    <div class="mainBlock">
      <h1><span>潮猎</span></h1>
      <div class="latin"><i></i>TIDEHUNT<i></i></div>
      <div class="startRow">${Xe("play",i,"play","start")}</div>
      <div class="choices">${Pe("map","海域<span>选择</span>","map")}<em></em>${Pe("trials","<span>潮汐</span>试炼","trial")}<em></em>${Pe("endless","无尽<span>模式</span>","repeat")}</div>
      ${e?`<div class="continue">${n.medals[5][0]?"六片海域全部通关":"第 "+ye(t+1)+" 海域　"+Qt[t].name}</div>`:""}
    </div>
    <nav class="bottomNav">
      ${Pe("book","鱼类图鉴","book")}
      ${Pe("skins","我的鱼","fish")}
      ${Pe("guide","玩法指南","question")}
    </nav>
    ${u0(n)}
  </section>`}var W0=(n,t)=>R0(n,or(t)+Ze("pause","暂停","pause"));function $0(n,t,e=!1){let i=Ze("camera","水下相机 (C)","camera","round photo-open")+or(t)+Ze("settings","游戏设置","gear")+Ze("guide","玩法指南","question")+ph();return G0(n,t,i,e)}var X0=[[0,-1,0],[.181,-1,.52],[-.19,-1,.72],[.305,-1,1.26],[-.323,-1,1.73],[.052,1,3.32],[.238,1,3.79],[-.237,1,4.19]];function Jd(n,t,e=0){let i=(n.visLen||n.len)*t,s=ue(n,.41);return{id:n.id,role:e,x:n.x*t,y:n.y*t,dx:(s.x-n.x)*t,dy:(s.y-n.y)*t,radius:i*(.04+Re[n.key].height*.424),w:i}}function s_(n,t,e,i,s){let r=Kc[n.key],a=(r.length>>1)-1,o=(.5-t)*a,l=Math.round(o),c=+(e===1),h=Math.max(1,Math.min(8,Math.ceil(a*(i+3)/Math.max(80,s)))),u=0;for(let d=l-h;d<=l+h;d++){let f=r[2*d+c]*.001;u=Math.max(u,(f-.5)*e)}return Math.max(.053,u*Um[n.key])}var Ts=(n,t,e,i=e,s=1)=>({x:n,y:t,rx:e,ry:i,role:s});function r_(n,t,e,i){let s=Math.abs(n-i.x)-i.rx-e,r=Math.abs(t-i.y)-i.ry-e,a=Math.max(s,r);return a>4?0:i.role*(6+Math.min(47,4-a)*1.6)}function a_(n,t,e,i){let s=n-i.x,r=t-i.y,a=F((s*i.dx+r*i.dy)/(i.dx*i.dx+i.dy*i.dy+1e-4),-1,1),o=s-i.dx*a,l=r-i.dy*a,c=i.radius*(1-.391*a*a)+e+4,h=o*o+l*l;return h>c*c?0:(3+(c-Math.sqrt(h))*1.62)*(i.role||1)}var mh=class{constructor(){this.last=new WeakMap,this.fish=[],this.avoid=[]}begin(t,e,i,s){this.w=t.width*e,this.h=t.height*e,this.scale=e,this.clock=t.clock,this.fish.length=0,this.avoid.length=0,this.fish.push(Jd(t.player,e,2.55)),t.boss&&this.fish.push(Jd(t.boss,e,1.54)),this.avoid.push(Ts(s.x,s.y,s.w*.55,s.h*.61,3.1));for(let r of t.fish)if(!(r.gone||r.x<-.55*r.len||r.x>t.width+r.len*.55)&&(this.fish.push(Jd(r,e)),r.mode==="windup")){let a=ue(r,.355),o=ro(r,t)*ao(r)*e*.5,l=r.aimX*o,c=r.aimY*o;this.fish.push({id:r.id,x:a.x*e+l,y:a.y*e+c,dx:l,dy:c,radius:so(r)*e*1.53,role:1.04})}for(let r of t.hazards)r.type==="jelly"?(this.avoid.push(Ts(r.x*e,(r.y+13)*e,44*e,57*e,2.32)),(r.available||r.sting)&&this.avoid.push(Ts(r.x*e,(r.y-41)*e-7,12,13,2.31))):r.type==="shell"?(this.avoid.push(Ts(r.x*e,r.y*e,49*e,36*e)),r.available&&this.avoid.push(Ts(r.x*e,(r.y-42)*e-7,12,13,1.91))):r.type==="vent"&&!r.erupt&&this.avoid.push(Ts(r.x*e,this.h*.5,38*e,this.h*.5,.41));for(let[r,a]of Object.entries(i.box))!a||i.nodes[r]?.hidden||this.avoid.push(Ts(a.x+(r==="mission"?i.offset:0),a.y,a.w*.5,a.h*.5,r==="notice"?.61:1.45))}position(t,e=!1){let i=this.scale,s=t.len*i,r=this.last.get(t),a=e?F(this.w*.0172,19,34)*.77:F(this.w*.0142,16,28)*.52,o=ue(t,1),l=(o.x-t.x)*i,c=(o.y-t.y)*i,h=null;for(let d=0;d<X0.length;d++){let[f,v,g]=X0[d],p=t.x*i+f*l,m=t.y*i+f*c,x=s_(t,f,v,a,s)*s,_=x+a+F(s*.019,2.5,9)+Math.abs(t.pitch)*s*.094,y=F(p,a+4,this.w-a-4),w=F(m+_*v,a+4,this.h-a-4),T=g+Math.abs(p-y)+Math.abs(w-m-_*v)*1.74;for(let A of this.avoid)T+=r_(y,w,a,A);for(let A of this.fish)t.id!==A.id&&(T+=a_(y,w,a,A));if(d===r?.at&&(T-=this.clock<r.until?6.4:1.53),!h||T<h.cost){let A=t.x*i+f*.835*l,C=t.y*i+f*.835*c+x*v*.82;h={at:d,x:y,y:w,cost:T,dx:A-y,dy:C-w,r:a}}if(!d&&T<=0&&(!r?.at||this.clock>=r.until))break}let u=h;return this.last.set(t,{at:u.at,until:u.at===r?.at?r.until:this.clock+.228}),this.avoid.push(Ts(u.x,u.y,a+2,a+2,2.96)),u}};function q0(n,t){t.at!==0&&Math.hypot(t.dx,t.dy)>t.r+3?(n.hasAttribute("data-led")||(n.dataset.led="true"),n.style.setProperty("--pin-axis",Math.atan2(t.dy,t.dx).toFixed(3)+"rad"),n.style.setProperty("--pin-span",Math.round(Math.hypot(t.dx,t.dy))+"px")):n.hasAttribute("data-led")&&delete n.dataset.led}var o_=(n,t,e=0)=>Math.abs(n.x-t.x)*2<n.w+t.w+e&&Math.abs(n.y-t.y)*2<n.h+t.h+e;function l_(n,t,e,i){let{w:s,h:r}=t,a=F(r*.056,16,48),o=n.h,l=n.w,c=l*.5+7,h=s-c,u=o*.5+a+6,d=r-o*.5-7,f=l*.5+12,v=o+6,g=n.gap,p=[[0,-g],[-f,-g-v*.6],[f,-g-v*.6],[0,-g-v*1.35],[-f*1.58,-g*.45],[f*1.58,-g*.45],[0,g+a],[-f,g+v*.74+a],[f,g+v*.74+a],[-f*2.18,-g-1.56*v],[f*2.18,-g-1.56*v],[-f*2.48,g*.72+a],[f*2.48,g*.72+a],[-f*3,-g],[f*3,-g],[0,g+v*2.16+a]],m=null,x=1/0;for(let _=0;_<p.length;_++){let[y,w]=p[_],T=F(n.x+y,c,h),A=F(n.y+w,u,d),C={x:T,y:A-a*.5,w:l,h:o+a},M=_*1.17+.08*Math.abs(T-n.x)+.086*Math.abs(A-n.y);for(let b of e)o_(C,b,5)&&(M+=b.weight??90);M<x&&(x=M,m={x:T,y:A,rise:a,w:l,h:o})}return!i&&x>=85?null:m}function c_(n,t){let e=0;for(let i of t){let s=Math.abs(n.x-i.x)-(n.w+i.w)*.5,r=Math.abs(n.y-i.y)-(n.h+i.h)*.5,a=Math.max(s,r);if(a>13)continue;let o=F((12-a)/15);e=Math.max(e,o*o*(3-2*o))}return 1-.953*e}function h_(n,t){let e=n<=t,i=t<540,s=e?Math.min(158,n*.44):Math.max(i?146:224,.221*n),r=e?131:i?92:Math.max(127,t*.167),a=e?n*.65:Math.max(230,n*.27),o=Math.max(64,t*.129),l=e?99:i?103:Math.max(128,n*.12),c=e?Math.min(n*.55,215):Math.max(209,.24*n),h=e?107:i?77:Math.max(90,.147*t);return[{x:s*.5,y:r*.5,w:s,h:r,weight:160},{x:n*.5,y:o*.5,w:a,h:o,weight:170},{x:n-l*.5,y:o*.5,w:l,h:o,weight:160},{x:c*.5,y:t-h*.5,w:c,h,weight:150},{x:n-l*.5,y:t-h*.5,w:l,h,weight:150}]}var Z0=(n,t)=>F((t-n.t)/n.life),Y0=(n,t)=>n.y-Z0(n,t)*n.rise,gh=class{constructor(t,e){this.el=t,this.active=[],this.options=e}clear(){this.active.length=0,this.el.replaceChildren()}push(t,e,i,s=null){let r=t.type==="heal"||t.heal,a=!e.endless&&t.special&&!t.boss||t.type==="special",o=t.type==="counter";if(o&&!t.hp)return;let l=!!(t.type==="scoreTrial"||t.type==="cargo"||t.type==="proc"||t.type==="supply"||a||t.gold||t.boss||o||r),c=t.boss?t.pts+1500:t.pts,h=innerWidth,u=innerHeight,d=h/e.width,f=t.x*d,v=t.y*d,g=e.clock;this.expire(g);let p=null,m=1/0;if(!l)for(let I of this.active){if(I.important||g-I.t>.49)continue;let D=Math.hypot(f-I.u,v-I.v);D<m&&(m=D,p=I)}let x=()=>{p.points+=c,p.el.textContent="+"+pe(p.points),p.life=Math.min(1.2,p.life+.12),this.pop(p.el)};if(p&&g-p.t<.2&&m<Math.max(63,d*129)){x();return}let _=t.id==="school"?"鱼群靠近":t.id==="frenzy"?"+1.2 秒":t.food&&!t.points?"饱食 +"+t.food+"%":"+"+t.points,y=t.type==="scoreTrial"?t.verb+" +"+t.by:t.type==="cargo"?"珍珠 "+t.n+" / 3":t.type==="supply"?"饱食 +"+t.food+"%":t.type==="proc"?yi[t.id].name+" "+_:r?"生命 +1":a?(t.item||Ss[e.level])+" +1":o?"反击 +1":"+"+pe(c||0),w=l?F(h*.0131,14,26):F(h*.0156,17,30),T=l?(y.length*.91+.25)*w:w*3.74,A={x:f,y:v,w:T,h:w+4,gap:Math.max(31,d*(e.player.len*.33+29))},C=s||h_(h,u),M=ue(e.player,.326),b=d*(e.player.dash?.142:.244);C.push({x:M.x*d+e.player.vx*b,y:M.y*d+e.player.vy*b,w:F(e.player.len*d*.45,41,177),h:Math.max(39,e.player.len*d*.34),weight:171}),C.push({x:e.player.x*d,y:e.player.y*d,w:e.player.len*d*.84,h:e.player.len*d*.48+9,weight:95}),i&&!s&&C.push({x:h*.5,y:u*(h>u?.22:.17),w:Math.min(h*.85,Math.max(h*.26,211)),h:56,weight:100});for(let I of this.active){let D=Y0(I,g),U=I.y-I.rise;C.push({x:I.x,y:(D+U)/2,w:I.w,h:I.h+D-U,weight:113})}let E=l_(A,{w:h,h:u},C,l);if(!E){p&&m<Math.max(159,d*283)&&x();return}let L=document.createElement("b");L.className=r?"recover":l?"bonus":"",L.textContent=y,t.type==="proc"&&(L.style.color=yi[t.id].hue),(t.type==="scoreTrial"||t.type==="cargo")&&(L.className="bonus"),t.type==="supply"&&(L.style.color="#eac4ff"),this.el.append(L),this.active.push({...E,t:g,u:f,v,points:c,el:L,important:l,life:l?1.18:.79}),this.pop(L)}pop(t){if(this.options.motion){if(t.getAnimations().forEach(e=>e.cancel()),!t.firstElementChild){let e=document.createElement("span");e.textContent=t.textContent,t.replaceChildren(e)}t.firstElementChild.animate([{transform:"scale(.79)"},{transform:"scale(1.11)",offset:.38},{transform:"scale(1)"}],{duration:149,easing:"ease-out"})}}expire(t){for(let e=this.active.length-1;e>=0;e--){let i=this.active[e];t-i.t>=i.life&&(i.el.remove(),this.active.splice(e,1))}}render(t,e){let i=t.clock+(t.outro||0);if(this.expire(i),!!this.active.length){if(e){let s=innerWidth/t.width,r=t.player;e.push({x:r.x*s,y:r.y*s,w:r.visLen*s*.54,h:r.visLen*s*.289});for(let a of t.fish){if(a.len<=r.len||a.gone)continue;let o=ue(a,.351),l=Math.max(18,a.len*s*.169);e.push({x:o.x*s,y:o.y*s,w:l,h:l})}}for(let s of this.active){let r=Z0(s,i),a=this.options.motion?Y0(s,i):s.y-s.rise*.25;s.el.style.transform="translate3d("+Math.round(s.x)+"px,"+Math.round(a)+"px,0) translate(-50%,-50%)";let o=e?c_({x:s.x,y:a,w:s.w,h:s.h},e):1;s.el.style.opacity=F((1-r)*2.45)*o}}}};var u_={score:".leftHUD",mission:".mission",tools:".tools",growth:".growth",genes:".genes",dash:".dashSlot",notice:".ann",tip:".tip"},vh=(n,t,e=8)=>Math.abs(n.x-t.x)*2<n.w+t.w+e*2&&Math.abs(n.y-t.y)*2<n.h+t.h+e*2,na=(n,t,e,i=e)=>({x:n,y:t,w:e,h:i}),ia=(n,t,e)=>na(n.x*t,n.y*t,e*2);function Kd(n,t){let e=F(innerWidth*.0192,18,42);return na(n.x*t,(n.y-n.visLen*(.29+.21*Math.abs(Math.sin(n.pitch))))*t-10,e,e*.78)}function j0(n,t,e,i,s,r,a){let o=Math.cos(s),l=Math.sin(s),c=n.player,h=Math.max(11,c.visLen*t*.21),u=[];for(let d of[-.294,.035,.323]){let f=ue(c,d),v=f.x*t-e,g=f.y*t-i,p=v*o+g*l,m=g*o-v*l;p<-h||p>r+h||Math.abs(m)>a*.5+h||u.push("radial-gradient(circle at "+Math.round(p)+"px "+Math.round(m+a*.5)+"px,transparent "+Math.round(h*.76)+"px,#000 "+Math.round(h*1.39)+"px)")}return u.join(",")}function J0(n,t,e,i){let s=t;for(let r of["growth","dash","tip"]){let a=i[r];if(!a||Math.abs(n-a.x)>a.w*.5+e+4)continue;let o=a.y-a.h*.5;s>=o-e-6&&(s=o-e-8)}return Math.max(e+5,s)}function d_(n,t,e,i=0){let s=t.mission,r=14;if(!s||!s.w||!t.score||!t.tools)return 0;let a=n*.5,o=t.score.x+t.score.w/2+r,l=t.tools.x-t.tools.w/2-r,c=u=>u-s.w*.5>=o&&u+s.w*.5<=l,h=[i,0,Math.min(n*.716,l-s.w*.5)-a,Math.max(n*.299,o+s.w*.5)-a];for(let u of h){let d=a+u;if((!u||c(d))&&!e.some(f=>vh(f,{...s,x:d},11)))return u}return null}var xh=class{constructor(t){this.el=t,this.box={},this.nodes={},this.now=0,this.recoverAt=0,this.offset=0,this.tipX=this.tipY=this.noticeY=0,this.invalid=!0,this.ro=new ResizeObserver(()=>{this.invalid=!0});for(let[e,i]of Object.entries(u_)){let s=this.nodes[e]=t.querySelector(i);this.ro.observe(s)}}dispose(){this.ro.disconnect()}measure(){if(!this.invalid||this.el.hidden)return;this.invalid=!1;for(let[o,l]of Object.entries(this.nodes)){let{width:c,height:h,left:u,top:d}=l.getBoundingClientRect();if(!c||!h){delete this.box[o];continue}this.box[o]=na(o==="mission"?innerWidth/2:u+c*.5,d+h*.5,c,h)}let{genes:t,growth:e}=this.box;if(t&&e){let o=Math.min(t.y-t.h/2,e.y-e.h/2),l=e.y+e.h/2,c=Math.min(e.x-e.w/2,t.x-t.w/2),h=Math.max(e.x+e.w/2,t.x+t.w/2);this.box.growth=na((c+h)/2,(o+l)/2,h-c,l-o),delete this.box.genes}let i=this.box.notice;if(i){if(i.y-=this.noticeY,this.noticeY=0,!this.el.dataset.ending){let o=0;for(let l of["tools","score","mission"]){let c=this.box[l];!c||Math.abs(c.x-i.x)>(i.w+c.w)*.5+3||(o=Math.max(o,c.y+(i.h+c.h)*.5+6))}this.noticeY=Math.max(0,o-i.y)}i.y+=this.noticeY,this.nodes.notice.style.translate="0 "+Math.ceil(this.noticeY)+"px"}let{tip:s,growth:r,dash:a}=this.box;if(s&&r&&a){s.x-=this.tipX,s.y-=this.tipY;let l=r.x+r.w*.5+10+s.w*.5,c=a.x-a.w*.5-10-s.w*.5,h=Math.min(r.y-r.h*.5,a.y-a.h*.5)-s.h*.5-10;this.tipX=this.tipY=0,s.y>h&&(l<=c?this.tipX=F(s.x,l,c)-s.x:this.tipY=h-s.y),s.x+=this.tipX,s.y+=this.tipY,this.nodes.tip.style.translate=this.tipX+"px "+this.tipY+"px"}}focus(t){let e=innerWidth/t.width,i=t.player,s=i.visLen*e,r=ue(i,.336),a=ia(r,e,Math.max(18,s*.13)),o=ia(i,e,Math.max(13,s*.119)),l={...a,x:a.x+F(i.vx*e*.116,-80,80),y:a.y+F(i.vy*e*.122,-72,72)},c=[a,o,l,Kd(i,e)];return t.boss?.mode==="weak"&&c.push(ia(ue(t.boss,-.315),e,Math.max(29,t.boss.len*e*.094))),c}zones(t){let e=[];for(let[i,s]of Object.entries(this.box))s&&(i==="notice"&&this.nodes.notice.hidden||e.push({...s,x:s.x+(i==="mission"?this.offset:0),w:s.w+15,h:s.h+14,weight:185}));return e.length?(e.push(...this.focus(t).map(i=>({...i,weight:99}))),e):null}place(t){this.measure();let e=this.box,i=this.nodes.mission;if(!e.mission||t.done)return;let s=this.focus(t),r=t.clock,a=l=>l&&s.some(c=>vh(l,c,11));a(e.mission)&&(this.recoverAt=r+.235);let o=r<this.recoverAt?d_(innerWidth,e,s,this.offset):0;i.classList.toggle("shelter",o===null),o!==this.offset&&(this.offset=o||0,i.style.setProperty("--dock",Math.round(this.offset)+"px"),i.classList.toggle("docked",!!this.offset));for(let l of["score","growth","tools","dash","tip"])a(e[l])&&(this[l+"Until"]=r+.181),this.nodes[l].classList.toggle("inWay",r<(this[l+"Until"]||0));if(!this.nodes.notice.hidden&&e.notice){let l=e.notice,c=a(l);if(!c){let h=innerWidth/t.width;for(let u of t.fish){if(u.len<=t.player.len)continue;let d=ia(ue(u,.35),h,Math.max(13,u.len*h*.085));if(vh(l,d,6)){c=!0;break}}}this.nodes.notice.classList.toggle("inWay",c)}}};function K0(n,t,e,i,s,r){let a=t/n.width,o=n.trial,l=r.map(h=>({...h,weight:1e6}));for(let h of Object.values(s))h&&l.push({...h,weight:1e6});o.target&&l.push({...ia(o.target,a,(o.target.r||42)*a+7),weight:28e3});for(let h of n.hazards)l.push({...ia(h,a,52*a),weight:8300});for(let h of n.fish){let u=o.marked.has(h.id);!u&&h.len<=n.player.len||l.push({...na(h.x*a,h.y*a-12,h.len*a+9,h.len*.48*a+34),weight:u?32e3:810})}let c;for(let h of[.263,.306,.351,.669,.733,.55,.414,.79])for(let u of[.5,.374,.626,.29,.71,.21,.79]){let d=na(t*u,e*h,i);if(d.x<i*.54||d.x>t-i*.54)continue;let f=Math.abs(.5-u)*310+Math.abs(.25-h)*288;for(let v of l)vh(v,d,6)&&(f+=v.weight);(!c||f<c.cost)&&(c={...d,cost:f})}return c}var f_=n=>document.getElementById(n),Ci=(n,t)=>{n.textContent!==t&&(n.textContent=t)};function vo(n,t){n.hidden===t&&(n.hidden=!t)}var p_=[["靠近小鱼自动捕食，避开红色标记","长到第 4 阶，反吃巨石斑"],["追逐随洋流而来的金色目标","顺流游动可以加速"],["在海床寻找贝壳","贝壳张开时，靠近收集珍珠"],["蓝色水母可以采集，粉色水母会放电","触碰蓝色伞盖，采集荧光"],["先在热泉同侧捕食，避开红色预警","长到第 4 阶，反吃旗鱼"],["吃小鱼长到第 4 阶","避开大白鲨，准备迎战首领"]],oi={bounty:le("catch")+Ud,seek:le("echo"),quarry:le("catch"),warn:le("alert"),attack:le("alert")+Ud,bank:le("alert")+c0,goal:le("catch"),gold:le("flash"),heal:le("lotus"),rare:le("pearl")},Qd=(n,t,e)=>{n.style.transform="translate3d("+Math.round(t)+"px,"+Math.round(e)+"px,0) translate(-50%,-50%)"},yh=class{constructor(t,e,i,s=!1){this.el=f_("hud"),this.el.removeAttribute("data-ending"),this.el.classList.toggle("contract",!!t.trial),this.prefs=e,this.touch=i,this.pad=s;let r=t.trial&&e.trials?.[t.level];this.record=r?.best||0,this.splits=r?.pace?.slice(),this.el.classList.toggle("reduced",!e.motion),this.el.innerHTML=`
      <div class="topShade"></div>
      <div class="tideEdge"></div>
      <div class="warnings"></div>
      <div class="markers"></div>
      <div class="floating"></div>
      <div class="swimmer">${le("crest")}</div>
      <div class="leftHUD">
        <div class="hp"></div>
        <div class="score"><b>0</b><span>${t.trial?t.trial.cfg.unit:"得分"}</span></div>
        <div class="streak" hidden><div><b></b><span>连猎</span><em></em></div><div class="chain-track"><i></i></div></div>
      </div>
      <div class="mission">
        <div class="mission-label">${Fe}<div class="region"></div>${Fe}</div>
        <div class="bossLife" hidden><i></i><i></i><i></i></div>
        <div class="objective"></div>
        <div class="hunger" ${t.endless?"":"hidden"}><i></i></div>
      </div>
      <nav class="tools" aria-label="实战控制">
        <div class="timepiece">
          <span class="elapsed">${Bt("time")}<time></time></span>
          ${this.record?'<small class="pace"><span></span><b></b></small>':t.endless||t.trial?"":"<small>"+vn(!0)+" <span>"+Ji(t.limit)+"</span></small>"}
        </div>
        <div class="shortcuts">${or(e)}${Ze("pause","暂停 (Esc)","pause")}</div>
      </nav>
      <div class="growth">
        <div class="genes" hidden></div>
        <div class="insignia">${o0}<div class="gauge">${l0}</div></div>
        <div class="energy">
          <div class="size"><b></b><span>成长</span><em></em></div>
          <div class="track"><i></i><div class="fins"></div></div>
          <div class="rage"><span>狂潮</span><div class="bars">${"<i></i>".repeat(10)}</div></div>
        </div>
      </div>
      <div class="tip" hidden></div>
      <div class="dashSlot">
        <button data-do="dash" aria-label="冲刺" class="boost">
          ${Nd}${le("comet")}<b></b>
        </button>
        <small>${i?"冲刺":s?"A · 冲刺":"空格 · 冲刺"}</small>
      </div>
      ${t.trial?'<div class="prestart">'+Nd+"<b></b></div>":""}
      <div class="ann" hidden></div>
      <div class="stick" hidden><i></i></div>
    `;let a=o=>this.el.querySelector(o);for(let[o,l]of Object.entries({hp:".hp",pts:".score b",watch:".timepiece time",chrono:".timepiece",mult:".streak em",crest:".insignia",edge:".tideEdge",mission:".mission",region:".region",goal:".objective",hunger:".hunger i",boss:".bossLife",streak:".streak",comb:".streak b",comboBar:".streak i",markers:".markers",floats:".floating",player:".swimmer",warnings:".warnings",tier:".size b",size:".size span",xp:".size em",track:".track i",rage:".rage",power:".rage span",dash:".boost",timer:".boost b",ann:".ann",tip:".tip",stick:".stick"}))this[o]=a(l);this.pace=a(".pace"),this.genes=a(".genes"),this.start=a(".prestart"),this.gauge=a(".gauge"),this.bars=Array.from(a(".bars").children),this.fill=a(".charge"),this.title="",this.annTime=0,this.pins=[],this.lines=[],this.space=new xh(this.el),this.board=new mh,this.popups=new gh(this.floats,e),this.until=0,this.last=0,this.priority=0,this.render(t)}dispose(){this.space.dispose(),this.popups.clear()}notify(t,e,i="",s="",r=1.43,a=1){if(this.until>t.clock+.33&&a<this.priority)return;this.ann.className="ann "+s;let o=s==="finisher"?'<div class="flourish">'+Fe+vn()+Fe+"</div>":"",c=["fire","up","hurt","relic","boss"].includes(s)?Fe+"<strong>"+e+"</strong>"+Fe:"<strong>"+e+"</strong>";this.ann.innerHTML="<div>"+o+'<div class="banner">'+c+"</div>"+(i?"<small>"+i+"</small>":"")+"</div>",this.annTime=t.clock,this.ann.hidden=!1,this.until=t.clock+r,this.priority=a,this.ann.getAnimations().forEach(h=>h.cancel()),this.prefs.motion&&this.ann.firstElementChild.animate([{opacity:0,scale:".83"},{opacity:1,scale:"1.08",offset:.15},{opacity:1,scale:"1",offset:.32},{opacity:1,scale:"1"}],{duration:490})}event(t,e){if(e.trial){if(t.type==="eat"&&!t.heal||t.type==="counter"||t.type==="boss"||t.type==="special")return;if(t.type==="crossing"){this.notify(e,"穿越成功","2.5 秒内取走紫珠","relic",.89,3);return}if(t.type==="cargo"||t.type==="scoreTrial"){t.type==="scoreTrial"&&this.ann.classList.contains("relic")&&(e.level===2||e.level===4)&&(this.until=e.clock),this.popups.push(t,e,this.until>e.clock,this.space.zones(e)),t.rank?this.notify(e,ts[t.rank]+"达成",t.rank===3?"继续刷新纪录":"继续冲击"+ts[t.rank+1],"up",1.1,5):t.type==="cargo"&&t.n===3&&this.notify(e,"珍珠满载","游到上方金环交货","relic",1.1,3);return}if(t.type==="drop"){this.lostCargo=t.count;return}if(t.type==="end"){this.el.dataset.ending=t.won?"victory":"defeat",this.notify(e,e.trial.complete?"九轮结束":e.player.hp?"时间到":"生命耗尽",e.trial.points+" "+e.trial.cfg.unit+"　·　"+ts[e.trial.rank],"up",1.4,10);return}if(t.type==="evade"){this.notify(e,"完美闪避","冲刺快速恢复","up",.89,3);return}if(t.type==="fever"){this.notify(e,"狂潮爆发","自动吸引附近猎物","fire",.96,1);return}}if(t.type==="special"&&t.rare&&this.ann.classList.contains("relic")){if(qr(e)==="done")this.until=e.clock;else if(e.level===3&&e.special===4&&this.until>e.clock){let i=this.ann.querySelector("small");i&&(i.textContent="还差一只，寻找另一只发光水母")}}if((t.type==="eat"||t.type==="special"||t.type==="counter"||t.type==="heal")&&this.popups.push(t,e,this.until>e.clock,this.space.zones(e)),t.type==="seed"&&e.ventCount<=2&&this.notify(e,"横向冲刺穿过热泉","顺路吃紫珠鱼，饱食度 +"+t.food+"%","relic",1.34,3),t.type==="supply"&&this.popups.push(t,e,this.until>e.clock,this.space.zones(e)),t.type==="proc"&&(t.id!=="mend"&&this.popups.push(t,e,this.until>e.clock,this.space.zones(e)),this.triggered??(this.triggered={}),this.triggered[t.id]=e.clock+.72),t.type==="adapt"&&t.id){let i=yi[t.id];this.notify(e,i.name+"　已激活",e.waveClock<.2?"第 "+e.wave+" 波　·　迁徙 +2,200":"继续捕食，长到 4 阶","up",1.52,5)}if(t.type==="grow"){if(this.prefs.motion&&this.crest.animate([{scale:1},{scale:1.22,offset:.37},{scale:1}],{duration:450,easing:"ease-out"}),e.boss)return;let i=wm(e,t.tier),s=t.tier===3,r=i.length&&!(e.endless&&s),a=s&&(e.level===0||e.level===4)?"现在可以反吃":"现在可以捕食",o=c=>'<span class="unlocked-prey"><img src="'+ws(c)+'" alt="">'+Re[c].name+"</span>",l=r?'<span class="can-eat"><span>'+a+"</span><span>可吃</span></span>"+i.map(o).join(""):e.endless&&s?"吃掉 3 条大型鱼，或吃满迁徙条":"继续捕食，完成海域目标";this.notify(e,"成长至 "+(t.tier+1)+" 阶",l,"up",1.74,3)}t.type==="hit"&&(this.prefs.motion&&this.hp.animate([{transform:"translateX(0)"},{transform:"translateX(-5px)"},{transform:"translateX(4px)"},{transform:"translateX(-1px)"},{transform:"translateX(0)"}],{duration:290}),this.notify(e,t.shield?"护盾抵挡":t.cause+"　−1",t.shield?"":this.lostCargo?"掉落 "+this.lostCargo+" 颗珍珠":"短暂无敌，冲刺已恢复",t.shield?"block":"hurt",1.07,6),this.lostCargo=0),t.type==="evade"&&this.notify(e,"完美闪避　+500","冲刺快速恢复","up",.91,4),t.type==="crossing"&&this.notify(e,"穿越热泉　+350","冲刺快速恢复","fire",.94,4),t.type==="returning"&&this.notify(e,"小心折返","再躲一次就能反击！","hurt",1.03,5),t.type==="fever"&&this.notify(e,"狂潮爆发","吸引猎物　·　双倍得分","fire",1.31,1),t.type==="awaken"&&this.notify(e,t.key==="shell"?"黑珍珠现身":"水母群苏醒",t.key==="shell"?"趁第一次开贝，拿下紫色黑珍珠":"趁伞盖变蓝，触碰两只不同的水母","relic",2.07,4),t.type==="special"&&t.bonus&&this.notify(e,"首开黑珍珠","抢先采集　+"+pe(t.bonus)+" 额外分","relic",1.48,4),t.type==="wave"&&(this.popups.clear(),this.notify(e,"第 "+t.wave+" 波",e.cfg.name+"　·　迁徙 +2,200"+(t.restored?"　·　生命 +1":""),"up",1.94,4)),t.type==="boss"&&this.notify(e,"白鲨之王","躲开冲锋，再咬它的尾部","boss",2.08,5),t.type==="counter"&&t.hp&&this.notify(e,"反击成功","还需 "+t.hp+" 次反击","fire",1.3,3),t.type==="end"&&(this.el.dataset.ending=t.won?"victory":"defeat"),t.type==="end"&&t.won&&this.notify(e,["反吃巨石斑","金鳍尽收","珍珠满载","点亮幽谷","猎获旗鱼","白鲨之王已击败"][e.level],e.cfg.name+"　·　狩猎成功","finisher",e.level===5?2.42:1.86,9)}mark(t,e,i,s,r=1){var l;let a=this.pinIndex++,o=(l=this.pins)[a]??(l[a]=document.createElement("div"));return o.parentNode||this.markers.append(o),o.className!==t&&(o.className=t,o.innerHTML=s),o.hidden=!1,o.hasAttribute("data-led")&&delete o.dataset.led,(r<1||o.hasCounter)&&(o.style.setProperty("--remain",((1-F(r))*100).toFixed(2)),o.hasCounter=r<1),Qd(o,e,i),o}line(t,e,i,s,r,a,o=0,l=0,c=!1){var v;let h=this.lineIndex++,u=(v=this.lines)[h]??(v[h]=document.createElement("div"));u.parentNode||(this.warnings.append(u),u.innerHTML="<i></i><span><b></b><em></em></span>");let d=a+(c?" exposed":""),f=j0(this.viewWorld,this.pixels,t,e,i,s,r);u.cutout!==f&&(u.cutout=f,u.lastElementChild.style.maskImage=f||"none"),u.className!==d&&(u.className=d),u.hidden=!1,u.style.cssText="width:"+Math.round(s)+"px;height:"+Math.round(r)+"px;--pad:"+o.toFixed(1)+"px;--edge:"+F(14/Math.max(.04,l),9,74).toFixed(1)+"px;--ready:"+F(l).toFixed(3)+";transform:translate3d("+Math.round(t)+"px,"+Math.round(e-r*.5)+"px,0) rotate("+i+"rad)"}threat(t,e,i){let s=!!t.boss,r=Math.atan2(t.aimY,t.aimX),a=ue(t,.355),o=t.mode==="charge",l=o?Math.max(0,t.wait-.026):ao(t)-.035,c=s?Math.abs((t.stop-a.x)/t.aimX)+t.len*.355:ro(t,e)*l;if(c<5)return;let h=wd(e.player,t),u=so(t),d=v=>{let g=v.x-a.x,p=v.y-a.y,m=g*t.aimX+p*t.aimY;return m>=-h&&m<c+h&&Math.abs(g*t.aimY-p*t.aimX)<h},f=d(e.player)||d(ue(e.player,.23));this.line(a.x*i,a.y*i,r,c*i,Math.max(7,u*2*i),(s?"aim lane":"aim")+(o?" passing":""),Math.max(1,(h-u)*i),o?1:1-t.wait/t.warningTime,f)}abilities(t){let e=t.evo;if(!e.active.length)return;this.revision!==e.draws&&(this.genes.hidden=!1,this.revision=e.draws,this.genes.innerHTML=e.active.map(s=>{let r=yi[s];return'<span aria-label="'+r.name+'" style="--gem:'+r.hue+'"><i>'+le(r.sig)+'<svg class="gene-gauge" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14.1" pathLength="100"/></svg></i><b></b></span>'}).join(""));let i=t.waveClock;for(let s=0;s<e.active.length;s++){let r=e.active[s],a=this.genes.children[s],o=r==="mend"?e.mended?"已用":e.mature>=6?"✓":e.mature+"/6":r==="school"&&i>=e.schoolReady?e.tiny+"/6":r==="counter"&&i<e.expiry?Math.ceil(e.expiry-i)+"s":r==="surge"&&i<e.double?"×1":"",l=r==="seek"?e.seek:r==="prize"?e.target:r==="mend"?e.mature>=6&&!e.mended:r==="surge"?e.charged||e.jet:r==="counter"?i<e.expiry:r==="frenzy"?e.nextFever||e.extended&&t.fever:r==="school"?i>=e.schoolReady:r==="stride"&&i>=e.lancer,c=r==="seek"?(e.seekReady-i)/12:r==="school"?(e.schoolReady-i)/14:r==="prize"&&!e.target?(e.bounty-i)/11:r==="counter"?(e.revenge-i)/6:r==="stride"?(e.lancer-i)/4:r==="surge"?(e.dashReady-i)/5:0,h=c>0?1-c:r==="mend"&&!e.mended?e.mature/6:r==="school"?e.tiny/6:r==="surge"&&!e.jet?e.wake:r==="prize"&&e.target?(e.targetUntil-i)/5:1,u=Math.round(100*F(h));u!==a.fillValue&&(a.fillValue=u,a.firstElementChild.lastElementChild.style.strokeDashoffset=100-u),a.classList.toggle("resting",c>0||r==="mend"&&e.mended),Ci(a.lastElementChild,o),a.classList.toggle("ready",!!l),a.classList.toggle("ignite",this.triggered?.[r]>t.clock)}this.dash.classList.toggle("loaded",e.charged)}render(t){let e=t.player,i=innerWidth,s=innerHeight,r=i/t.width;if(!this.el.isConnected||this.el.hidden)return;let a=t.boss?.mode,o=e.hp+e.shield*10;o!==this.lastHealth&&(this.hp.innerHTML=Array.from({length:t.maxHp},(b,E)=>le(E<e.hp?"life":"hollow")).join("")+(e.shield?le("aegis","protected"):""),this.hp.setAttribute("aria-label","生命 "+e.hp+" / "+t.maxHp+(e.shield?"，护盾已就绪":"")),this.el.classList.toggle("critical",e.hp===1&&!e.shield),this.lastHealth=o);let l=t.trial;if(l){let b=Math.ceil((t.ready||0)/.75-1e-7);if(vo(this.start,b>0),b>0){let E=F(t.ready/.75-b+1);Ci(this.start.lastElementChild,b+""),this.start.querySelector(".charge").style.strokeDashoffset=100-100*E,this.prefs.motion&&(this.start.lastElementChild.style.scale=(1+.17*E**7).toFixed(3))}this.rank!==l.rank&&(this.rank=l.rank,this.gauge.innerHTML=ar(t.level,l.rank,"floor-medal"),this.el.style.setProperty("--alloy",go[l.rank]))}if(Ci(this.pts,pe(l?l.points:t.score)),this.pace&&l){let b=this.splits?im(this.splits,t.clock):null;if(b!==this.previous||l.points!==this.paceScore){this.previous=b,this.paceScore=l.points;let[E,L,I]=nm(this.record,b,l.points);this.pace.dataset.lead=E,Ci(this.pace.firstElementChild,L),Ci(this.pace.lastElementChild,I>999?"999+":String(I)),this.pace.setAttribute("aria-label",(b!==null?"与个人最佳同一时刻比较，":"")+L+" "+I+" "+l.cfg.unit)}}this.watch&&(Ci(this.watch,Ji(l?Math.ceil(l.remaining(t)-1e-7):t.clock)),this.chrono.classList.toggle("urgent",!!l&&l.remaining(t)<10.01),this.chrono.classList.toggle("late",!t.endless&&t.clock>t.limit+1e-7),this.chrono.classList.toggle("close-run",!t.endless&&t.limit-t.clock<=8&&t.clock<=t.limit));let c=l?l.cfg.name:t.boss?"白鲨之王":t.cfg.name,h=l?"试炼":t.boss?"首领":t.endless?"第 "+t.wave+" 波":ye(t.level+1);this.title!==c+h&&(this.title=c+h,this.mission.classList.toggle("is-wave",t.endless),this.region.innerHTML="<b>"+h+"</b><span>"+c+"</span>",this.el.style.setProperty("--habitat",t.cfg.color));let u=l?l.goal(t):t.endless?"饱食度 "+Math.ceil(t.hunger)+"%":Oc(t);if(u!==this.job){this.job=u,this.goal.classList.toggle("dual",u.includes("　·　"));let b=u.replace(/(金色弱点|反吃巨石斑|黑珍珠|星辉|荧光|红色水道|两次|\d+\s*\/\s*\d+|[34] 阶|\d+%)/g,"<b>$1</b>");this.goal.innerHTML=b.split("　·　").map(E=>"<span>"+E+"</span>").join("<i>　·　</i>")}if(this.mission.classList.toggle("king",!!t.boss&&!l),this.mission.classList.toggle("target-lock",a==="charge"||a==="windup"),this.mission.classList.toggle("target-weak",a==="weak"),t.endless&&(this.hunger.style.width=t.hunger+"%",this.hunger.classList.toggle("urgent",t.hunger<25)),vo(this.boss,!!t.boss&&!l),t.boss)for(let b=0;b<3;b++)this.boss.children[b].classList.toggle("full",t.boss.hp>b);if(vo(this.streak,t.combo>=2),t.combo>=2){let b=Math.min(t.combo-1,9)*.22*(t.skin===3?1.25:1);t.combo!==this.lastChain&&(Ci(this.comb,"×"+t.combo),Ci(this.mult,l?"":"+"+Math.round(b*100)+"%"),this.streak.classList.toggle("fire",t.combo>=10),this.streak.classList.toggle("prime",t.combo>=25),this.lastChain=t.combo),this.streak.classList.toggle("draining",t.chain<.58),this.comboBar.style.transform="scaleX("+F(t.chain/(t.chainMax||no(t.skin)))+")"}let d=t.fever>0;this.rage.classList.toggle("full",d),Ci(this.power,d?l?"吸食":"狂潮 ×2":"狂潮");let f=d?t.fever/(t.evo?.feverLimit||(t.skin===0?5.5:3.5))*10:t.rush;for(let b=0;b<10;b++)this.bars[b].classList.toggle("on",f>b);Ci(this.tier,l?l.rank===3?"金牌达成":ts[l.rank+1]:t.tier+1+" 阶"),Ci(this.size,l?l.rank===3?"":"目标":t.tier===3?t.endless?"迁徙":"巅峰":"成长"),this.previousTier!==t.tier&&(this.el.dataset.tier=t.tier,this.previousTier=t.tier);let v=t.tier===3,g=l?l.progress:t.endless&&v?zc(t):t.progress;t.evo&&this.abilities(t),Ci(this.xp,l?l.rank===3?pe(l.points)+" "+l.cfg.unit:l.points+" / "+l.next:t.endless&&v?t.evo.trophies<3?"大鱼 "+t.evo.trophies+" / 3":"迁徙 "+Math.max(.1,5-(t.waveClock-t.evo.peak)).toFixed(1)+"s":v?"最大体型":t.growthXp+" / "+t.growthTarget),this.track.style.transform="scaleX("+F(g)+")";let p=F(e.boost/_d(t.skin));this.angle!==p&&(this.fill.style.strokeDashoffset=(p*100).toFixed(2),p===0&&this.angle>0&&this.prefs.motion&&this.dash.animate([{scale:1},{scale:1.083,offset:.4},{scale:1}],{duration:245}),this.angle=p),this.dash.classList.toggle("waiting",e.boost>.03),Ci(this.timer,e.boost>.03?Math.max(.1,e.boost).toFixed(1):"");let m=t.clock+(t.outro||0),x=m<this.until;vo(this.ann,x),this.mission.classList.toggle("introducing",x&&a==="approach"&&this.ann.classList.contains("boss")),x&&(this.ann.style.opacity=F((this.until-m)/.25));let _=t.level===0&&!t.endless&&!l,y=t.level===4&&t.hazards.some(b=>b.t<b.until-.22&&!b.rewarded)&&t.ventCount<=(t.crossings?1:2),w=l&&l.level===1&&l.index>=3&&l.index<7&&l.index%3===0&&!t.ready,T=!!l&&(t.level===4&&l.points>0&&l.points<=2&&t.clock-l.lastHit<2.46||t.level===3&&l.index<4&&!l.target.focus),A=t.waveClock<5.4&&!(l&&t.level===4&&t.ventCount),C=w||T||y||A||_&&t.waveClock<8&&!t.dashes;if(vo(this.tip,C&&!x),C){let b=w?l.target.dir<0?"换向了，先绕到亮环右边":"换向了，先绕到亮环左边":T?t.level===4?"取珠后先游离中线，躲开追兵":"先游到三角下方，准备下一拍":l?y?t.hazards[0].erupt?"横向冲刺，穿过热泉":"留在一侧，等热泉喷发":l.cfg.lesson:y?t.hazards[0].erupt?"横向冲刺穿过去，换边追鱼":"留在同侧，等热泉喷发再冲刺":t.endless?t.wave===1?"保持饱食度，升三阶选择能力":["追逐鱼群，保持饱食度","追上金色目标，恢复冲刺","开贝取珠也能补充饱食度","蓝色水母提供额外补给","喷发时，紫珠鱼提供额外补给","远离白鲨，追逐金枪鱼群"][t.level]:_?t.clock<3.25?(this.touch?"滑动屏幕游动":this.pad?"推动左摇杆游动":"移动鼠标或按方向键游动")+"，靠近小鱼自动捕食":(this.touch?"点右下角冲刺":this.pad?"按 A 或 RT 冲刺":"单击或按空格冲刺")+"，避开红色标记":p_[t.level][t.waveClock<2.7?0:1];Ci(this.tip,b)}if(this.pinIndex=0,this.lineIndex=0,this.viewWorld=t,this.pixels=r,this.space.place(t),!this.stick.hidden){let b=parseFloat(this.stick.style.left),E=parseFloat(this.stick.style.top),L=(D,U=87)=>Math.hypot(D.x*r-b,D.y*r-E)<U,I=L(e,88+e.len*r*.16)||t.hazards.some(D=>L(D))||l?.target&&L(l.target);this.stick.classList.toggle("transparent",!!I)}if(l&&t.ready&&(i!==this.startW||s!==this.startH)){this.startW=i,this.startH=s;let b=s<=475?F(s*.121,34,55):Math.round(F(Math.min(s*.139,i*.225),65,172));this.start.style.setProperty("--span",b+"px");let E=K0(t,i,s,b,this.space.box,this.space.focus(t));Qd(this.start,E.x,E.y)}let M=Kd(e,r);Qd(this.player,M.x,M.y),this.board.begin(t,r,this.space,M);for(let b of t.fish){let E=b.len>e.len,L=E&&this.prefs.marks,I=b.x*r,D=b.mode==="windup",U=b.mode==="charge";if((D||U)&&E&&this.threat(b,t,r),I<8||I>i-8||b.gone)continue;let B=t.evo?.target===b,G=t.evo?.seek===b,X=l?l.marked.has(b.id):t.endless&&t.tier===3&&!E&&b.len>=md;if(!D&&!L&&!b.heal&&(!b.gold||l)&&!b.supply&&!B&&!G&&!X&&(!b.mark||E||t.endless||l))continue;let at=this.board.position(b,D||U),{x:et,y:j}=at;if(D)this.mark("warn attack",et,j,oi.attack,b.wait/b.warningTime);else if(L)if(b.mark&&(b.edgeIn>.171||b.bankDelay>0)){let mt=b.bankDelay>0?-b.dir:b.dir;this.mark("warn bank "+(mt>0?"toRight":"toLeft"),et,j,oi.bank)}else this.mark("warn"+(U?" launch":""),et,j,oi.warn);else b.supply?this.mark("special rare",et,j,oi.rare):B?this.mark("prize-marker",et,j,oi.bounty,(t.evo.targetUntil-t.waveClock)/5):G?this.mark("seek-marker",et,j,oi.seek):X?this.mark("special prey",et,j,l?oi.goal:oi.quarry):b.heal?this.mark("healing",et,j,oi.heal):b.gold&&!l?this.mark("special goldFish",et,j,oi.gold):b.mark&&!E&&this.mark("special prey",et,j,oi.goal);q0(this.pins[this.pinIndex-1],at)}for(let b of t.hazards)if(b.type==="vent"){b.erupt||this.line(b.x*r,s,-Math.PI/2,s,76*r,"aim vent",(Yr(e)-38)*r,b.t/b.warn,Math.abs(b.x-e.x)<Yr(e));let E=J0(b.x*r,(b.y-61)*r,F(i*.0172,19,34)*.82,this.space.box);b.erupt?b.t<b.until-.22&&this.mark("warn launch thermal",b.x*r,E,oi.warn):this.mark("warn attack thermal",b.x*r,E,oi.attack,1-b.t/b.warn)}else if(b.available&&!(l&&b.type==="jelly")){let E=b.x*r,L=(b.y-42)*r-7;if(!this.stick.hidden&&b.type==="shell"){let I=E-parseFloat(this.stick.style.left),D=parseFloat(this.stick.style.top);Math.abs(I)<69&&Math.abs(L-D)<71&&(L=Math.min(L,D-68))}this.mark(b.rare?"special rare":"special",E,L,b.rare?oi.rare:oi.goal)}else b.sting&&this.mark("warn",b.x*r,(b.y-37)*r-6,oi.warn);if(t.boss){let b=t.boss;if((a==="windup"||a==="charge")&&this.threat(b,t,r),a==="windup"){let E=(b.dir>0?.125:.875)*i;this.mark("warn attack dangerKing",E,b.y*r+(E-b.x*r)*b.aimY/b.aimX,oi.attack,b.wait/b.warningTime)}else if(a==="weak"){let E=ue(b,-.315);this.mark("weak"+(b.wait<.82?" expiring":""),E.x*r,E.y*r,oh,b.wait/b.weakPeriod).style.setProperty("--ring",F(78*r,48,164).toFixed(1)+"px")}}for(let b=this.pinIndex;b<this.pins.length;b++)this.pins[b].hidden=!0;for(let b=this.lineIndex;b<this.lines.length;b++)this.lines[b].hidden=!0;this.popups.render(t,this.popups.active.length?this.space.zones(t):null)}};var Q0={gulp:[0,.338],nip:[.418,.34],snap:[.838,.50798],pop:[1.42598,.4],dash:[1.90598,1.18],glint:[3.16598,1.54],raise:[4.78598,3.31]};var bh=class{constructor(t){this.prefs=t,this.ctx=null,this.buffers={},this.loops={},this.loading={},this.wanted="harbor",this.paused=!1,this.rush=!1,this.world=!1,this.game=null,this.manual=!1,this.brass=!1,this.nextCheck=0,this.growthAt=-1,this.bossAt=-1,this.warnUntil=-1,this.specialAt=-1,this.ventAt=-1,this.lastBite=-1,this.lastWave=-1,this.off=!1,this.unavailable=!1,this.isReady=!1}get now(){return this.ctx?.currentTime||0}init(){if(this.ctx){this.ctx.state==="suspended"&&!this.off&&this.ctx.resume().catch(()=>{});return}try{let t=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),e=this.out=t.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=5,e.attack.value=.004,e.release.value=.22,e.knee.value=8,e.connect(t.destination),this.master=t.createGain(),this.master.connect(e),this.fx=t.createGain(),this.fx.connect(this.master),this.music=t.createGain(),this.music.connect(this.master),this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.Q.value=.45,this.space=t.createGain(),this.filter.connect(this.space).connect(this.music),this.ambient=t.createGain(),this.ambient.connect(this.master);let i=t.createBuffer(1,t.sampleRate*2,t.sampleRate),s=i.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.noise=i,this.update(!0),t.resume().catch(()=>{}),this.load("cues").then(r=>{r&&(this.isReady=!0,this.now<1.5&&this.cue("glint",.17,.96))}),this.load("ambient").then(r=>{r&&this.loop("ambient",1)}),this.song(this.wanted)}catch{this.unavailable=!0}}async load(t){return this.ctx?this.buffers[t]?!0:(this.loading[t]||(this.loading[t]=(async()=>{try{let e=to("sound/"+t+(t==="cues"?".wav":".mp3")),i=await(await fetch(e)).arrayBuffer();return this.buffers[t]=await this.ctx.decodeAudioData(i),this.limitTracks(),!0}catch(e){return this.unavailable=!0,console.warn("Sound could not load",t,e.message),!1}})()),this.loading[t]):!1}limitTracks(){for(let t of pm)!this.buffers[t]||t===this.wanted||this.loops[t]||(delete this.buffers[t],delete this.loading[t])}update(t=!1){if(!this.ctx||!this.master)return;let e=this.prefs,i=(s,r,a=.065)=>t?s.setValueAtTime(r,this.now):s.setTargetAtTime(r,this.now,a);i(this.master.gain,e.muted||this.off?0:.89,.026),i(this.fx.gain,e.sound/100*.97),i(this.ambient.gain,(e.ambient??e.sound)/100*.31),i(this.music.gain,e.music/100*(this.brass?.59:this.paused?.26:this.world?.69:.81),.18),i(this.filter.frequency,this.brass?7400:this.paused?730:this.rush?16500:this.world?12300:7200,.19)}phase(t,e=!1,i=!1){let s=um(t),r=!!t?.fever,a=s==="laurel",o=t!==this.game,l=o||this.paused!==e||i!==this.manual;this.manual=i,this.game=t,(this.world!==!!t||this.paused!==e||this.rush!==r||this.brass!==a)&&(this.world=!!t,this.paused=e,this.rush=r,this.brass=a,this.update()),this.wanted!==s?this.song(s):s==="apex"&&o&&this.loops.apex&&(this.fade("apex",.12),this.loop("apex",1)),s==="race"&&!e&&!i&&this.align(l)}get latency(){return this.ctx?F((this.ctx.outputLatency||0)+(this.ctx.baseLatency||0),0,.23):0}align(t){let e=this.loops.race,i=this.game,s=this.now;if(!i||i.done||!e||this.off||!t&&s<this.nextCheck)return;this.nextCheck=s+.4;let r=ad(i,this.latency),a=fm(s-e.start+e.offset,r);Math.abs(a)>(t?.04:.089)&&(this.fade("race",.031),this.loop("race",1,.041))}duck(t,e){if(!this.space)return;let i=this.now,s=this.space.gain;s.cancelScheduledValues(i),s.setTargetAtTime(t,i,.021),s.setTargetAtTime(1,i+e,.148)}visibility(t){this.off=t,this.ctx&&(this.update(),t?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))}async song(t){if(this.wanted=t,!(!this.ctx||!await this.load(t)||this.wanted!==t)){for(let e of Object.keys(this.loops))e!=="ambient"&&e!==t&&this.fade(e,t==="laurel"?.13:t==="apex"?.32:.264);this.loop(t,1,t==="laurel"?.19:t==="apex"?.12:.43),this.limitTracks()}}fade(t,e){let{player:i,gain:s}=this.loops[t],r=this.now;s.gain.setTargetAtTime(1e-4,r,e),i.stop(r+6*e),i.onended=()=>{i.disconnect(),s.disconnect()},delete this.loops[t]}loop(t,e,i=.55){if(this.loops[t]||!this.buffers[t])return;let s=this.ctx,r=s.createBufferSource(),a=s.createGain(),o=this.now,l=t==="race"&&this.game?ad(this.game,this.latency):0;r.buffer=this.buffers[t],r.loop=!0,r.loopStart=hm[t]||0,r.connect(a).connect(t==="ambient"?this.ambient:this.filter),a.gain.value=0,a.gain.setTargetAtTime(e,o,i),r.start(o,l),this.loops[t]={player:r,gain:a,start:o,offset:l}}sound(t,e,i,s,r=0,a=.005,o=.05){let l=this.ctx,c=this.now+r,h=l.createGain(),u=h.gain;if(u.setValueAtTime(1e-4,c),u.linearRampToValueAtTime(e,c+a),u.setValueAtTime(e,c+Math.max(a,i-o)),u.exponentialRampToValueAtTime(1e-4,c+i),t.connect(h),Math.abs(s)>.01&&l.createStereoPanner){let d=l.createStereoPanner();d.pan.value=F(s,-1,1),h.connect(d).connect(this.fx)}else h.connect(this.fx);return c}cue(t,e=1,i=1,s=0,r=0,a=5){if(!this.buffers.cues||this.prefs.muted||this.off)return;let o=this.ctx.createBufferSource();t==="dash"&&(this.now-this.lastWave<.25&&(e*=.36),this.lastWave=this.now);let[l,c]=Q0[t],h=Math.min(c,a);o.buffer=this.buffers.cues,o.playbackRate.value=i;let u=this.sound(o,e,h/i,s,r,.002,Math.min(.072,h/i*.38));o.start(u,l,h)}bubble(t,e,i,s,r=0,a=0){if(!this.ctx||this.off||this.prefs.muted)return;let o=this.ctx.createOscillator(),l=this.sound(o,s,i,r,a,.006,i*.86);o.frequency.setValueAtTime(t,l),o.frequency.exponentialRampToValueAtTime(e,l+i*.74),o.start(l),o.stop(l+i)}sweep(t,e,i,s,r=0){if(!this.ctx||!this.noise||this.prefs.muted||this.off)return;let a=this.ctx,o=a.createBufferSource(),l=a.createBiquadFilter();o.buffer=this.noise,l.type="bandpass",l.Q.value=1.21,l.frequency.setValueAtTime(t,this.now),l.frequency.exponentialRampToValueAtTime(e,this.now+i),o.connect(l);let c=this.sound(l,s,i,r,0,.024,i*.7);o.start(c,.18*Math.random(),i)}click(t=!1){this.cue(t?"pop":"nip",.43,t?.94:1.32),this.bubble(t?470:582,t?218:826,.084,.055)}trophies(t){t.forEach((e,i)=>{if(!e)return;let s=.172+i*.146;this.cue("glint",.144+i*.023,.924+.139*i,(i-1)*.33,s,.387),this.cue("pop",.151,1.27+i*.053,(i-1)*.33,s,.124)})}prepare(t){for(let e of t)e.type==="grow"&&(this.growthAt=this.now),e.type==="boss"&&(this.bossAt=this.now),e.type==="warn"&&(this.warnUntil=this.now+(e.kind==="boss"?.82:.54))}event(t,e){if(!this.ctx||this.off||this.prefs.muted)return;let i=((t.x??e.player.x)/e.width-.5)*1.14,s=this.now<this.warnUntil,r=this.now-this.bossAt<.27?.36:this.now-this.growthAt<.126?.46:1,a=(o=1)=>{o*=s?.51:e.trial?.765:1,this.now-this.lastWave<.62&&(o*=.53),this.sweep(1430,203,.49,.325*o,i),this.cue("dash",.42*o,1.085,i)};switch(t.type){case"eat":{let o=this.now-this.lastBite<.059,l=(t.big?.8:1)*(.95+Math.random()*.15);this.cue(t.big?"snap":["gulp","nip","pop"][t.combo%3],o?.29:.69,l,i),o||(this.bubble(t.big?212:310,t.big?59:94,.115,.16,i),this.bubble(419+Math.min(11,t.combo)*51,950+Math.min(11,t.combo)*83,.081,.053,i,.041),(t.heal||t.gold||t.special)&&this.cue("glint",.246,1.21,i,.031)),this.lastBite=this.now;break}case"starter":this.bubble(t.n?384:461,t.n?256:929,t.n?.11:.24,.127,0),t.n||this.cue("glint",.25,1.21);break;case"relay":this.bubble(436,772,.105,.084,i);break;case"cargo":this.cue("pop",.34,1.3+t.n*.09,i),this.cue("glint",.22,1.77,i);break;case"beat":this.bubble(283,527,.137,.112,i),this.bubble(482,782,.075,.052,i,.219);break;case"lastSeconds":this.cue("pop",.21,t.n===1?.62:.92,0);break;case"ignite":this.cue("glint",.33,1.34,i);break;case"scoreTrial":this.cue("glint",t.rank?.45:.23,t.by>1?.96:1.33,i),this.bubble(427,868,.19,.087,i),t.rank&&this.cue("raise",.37,.91+.089*t.rank,0);break;case"dash":a(1),this.bubble(266,76,.263,.16,i);break;case"evade":this.cue("glint",.38,1.47,i),this.sweep(1150,214,.38,.25,i);break;case"crossing":this.sweep(420,1910,.35,.16,i),this.cue("glint",.34,1.6,i);break;case"returning":this.bubble(234,65,.38,.18,i);break;case"warn":{let o=t.kind==="boss";this.duck(o?.54:.78,o?.52:.23),this.bubble(166,87,.286,.22,i),this.bubble(196,118,.21,.163,i,.26),o&&(this.bubble(128,66,.48,.204,i,.456),this.bubble(392,246,.117,.077,i,.542),this.sweep(110,538,.71,.28,i));break}case"lunge":this.sweep(204,950,.46,.375,i),this.cue("dash",.22,.76,i,0,.66);break;case"awaken":this.cue("glint",.42*r,.76,i),this.sweep(160,1350,1.01,.24*r,i);break;case"special":{let o=(this.now-this.specialAt<.52?.53:1)*(s?.76:1);this.specialAt=this.now,this.cue("glint",.42*o,1.14,i),this.cue("pop",.35*o,1.9,i);break}case"vent":{let o=this.now-this.ventAt<.15?.48:1;this.ventAt=this.now,this.sweep(98,615,1.41,.63*o,i),this.cue("dash",.36*o,.55,i);break}case"hit":this.duck(.64,.28),t.shield?this.cue("glint",.4,.68,i):(this.bubble(190,34,.48,.44),this.cue("snap",.93,.44,i),this.sweep(750,88,.54,.75));break;case"choose":this.sweep(2120,460,.63,.18),this.cue("glint",.231,.793);break;case"adapt":this.cue("raise",.32,1.213),this.bubble(560,1130,.25,.086);break;case"proc":this.cue("glint",.22,t.points?1.24:1.07,i);break;case"grow":case"wave":{let o=this.now-this.bossAt<.27?.62:1;this.cue("raise",.38*o,1+e.tier*.058),this.sweep(127,1630,.75,.31*o);break}case"fever":this.cue("glint",.425*r,.871),this.sweep(155,1430,.81,.267*r,i);break;case"boss":this.sweep(330,65,1.64,.88),this.bubble(97,37,1.39,.31);break;case"weak":this.cue("glint",.23,1.24,i);break;case"counter":this.duck(.72,.18),this.cue("snap",.79,.63,i),this.cue("raise",.24,1.3,i);break;case"end":t.won?(this.cue("raise",.58,.92,0,.33),this.cue("glint",.35,1.15,0,1.13)):(this.sweep(400,74,1.65,.61),this.cue("dash",.31,.48,0,.24));break}}};function tf(n,t,e=.16){let i=Math.hypot(n,t);if(!Number.isFinite(i)||i<=e)return{x:0,y:0};let s=F((i-e)/(.98-e)),r=s*(.71+.29*s)/i;return{x:n*r,y:t*r}}function t1(n){let t=n.axes,e=tf(t[0],t[1]),i=tf(t[2],t[3],.19),s=0;for(let d=0;d<Math.min(17,n.buttons.length);d++){let f=n.buttons[d];(f?.pressed||f?.value>.56)&&(s|=1<<d)}let r=d=>s>>d&1,a=r(15)-r(14),o=r(13)-r(12),l=a||o?tf(a,o):e,c=Math.abs(l.x)>Math.abs(l.y),u=Math.max(Math.abs(l.x),Math.abs(l.y))<.42?"":c?l.x<0?"left":"right":l.y<0?"up":"down";return{...l,look:i,mask:s,nav:u,active:!!(s||l.x||l.y||i.x||i.y)}}var _h=class{constructor(){this.index=null,this.sleep()}sleep(){this.mask=0,this.next=0,this.dir="",this.sample=null,this.blocked=this.index!==null}detach(){this.index=null,this.sleep()}read(t,e){let i=t[this.index];if(this.index!==null&&(!i||i.connected===!1))return this.detach(),{lost:!0};if(!i){for(let h of t)if(!(!h||h.connected===!1||h.mapping!=="standard")&&t1(h).active){i=h;break}}if(!i)return null;let s=t1(i);if(this.blocked)return s.active||(this.blocked=!1),null;this.index=i.index;let r=s.mask&~this.mask,a=h=>!!(r&1<<h),o=s.nav,l=!!o&&this.dir===o&&e>=this.next,c=o&&(o!==this.dir||l)?o:"";return c&&(this.next=e+(l?143:366)),this.dir=o,this.mask=s.mask,this.sample=s,{...s,move:c,repeat:l,pressed:a}}stopScroll(){this.next=1/0}},m_={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};function g_(n,t,e){let[i,s]=m_[e],r=n[t];if(!r)return 0;let a=1/0,o=t;for(let l=0;l<n.length;l++){if(t===l)continue;let c=n[l],h=c.x-r.x,u=c.y-r.y,d=h*i+u*s;if(d<3)continue;let f=Math.abs(h*s+u*i),v=f-(i?r.h+c.h:r.w+c.w)*.5,g=d-(i?r.w+c.w:r.h+c.h)*.5,p=Math.max(0,g)+d*.31+f*.47+Math.max(0,v)*1.35+(v>2?f>d*.7?136:49:0);p<a-3&&(a=p,o=l)}return o}var v_="button:enabled,input:enabled",e1=n=>[...n.querySelectorAll(v_)].filter(t=>t.getClientRects().length&&!t.closest("[hidden],[inert]")),x_=n=>n?.dataset.do||n?.id;function xo(n){return n?.focus({preventScroll:!0}),n}var i1=(n,t,e)=>{let i=t==="camera"?".shutter button":t==="settings"?"#music":t==="guide"?".passage":t==="cabinet"||t==="book"||t==="traits"?"[aria-pressed=true]":t==="map"||t==="skins"||t==="trials"?".port":e==="choice"?".mutation":".gold";return n.find(s=>s.matches(i))||n.find(s=>s.matches("[aria-pressed=true]"))||n[0]};function ef(n,t,e,i){let s=e1(n),r=i&&s.find(a=>x_(a)===i);return xo(r||i1(s,t,e))}function yo(n,t,e,i){let s=e1(n);if(!s.length)return;let r=document.activeElement;s.includes(r)||(r=xo(i1(s,e,i)));let a=s.indexOf(r);if(t==="confirm"){r.matches("button")&&r.click();return}if(t==="cycle"||t==="reverse")return xo(s[(a+s.length+(t==="cycle"?1:-1))%s.length]);if(r.matches("input[type=range]")&&(t==="left"||t==="right"))return t==="left"?r.stepDown(5):r.stepUp(5),r.dispatchEvent(new Event("input",{bubbles:!0})),r.dispatchEvent(new Event("change",{bubbles:!0})),r;if(t==="down"&&!e&&r.matches(".passage")&&(i==="pause"||i==="result")){let l=s[a+1];if(l)return xo(l)}let o=s.map(l=>{let c=l.getBoundingClientRect();return{x:c.x+c.width*.5,y:c.y+c.height*.5,w:c.width,h:c.height}});return xo(s[g_(o,a,t)])}var Ri=n=>document.getElementById(n),rt=Lc(),nn=new lh(rt),_e=new bh(rt),o1=new uh;document.getElementById("game").insertAdjacentHTML("afterbegin",a0+L0);var Mn=Ri("sea"),cr=Ri("hud"),bi=Ri("layer"),pi=Ri("modal"),Th=new _h,Fn=matchMedia("(pointer:coarse)").matches,ti=!1,Ah=0,Eh=0;function ra(n,t=!1){n===Fn&&ti===t||(Fn=n,t!==ti&&(ti=t,document.body.classList.toggle("gamepad",ti),t?(sn(),yt!=="play"&&yt!=="settle"&&ef(Q?pi:bi,Q,yt)):(Ah=Eh=0,document.activeElement?.blur?.())),ze&&(ze.touch=Fn,ze.pad=ti,cr.querySelector(".dashSlot small").textContent=Fn?"冲刺":ti?"A · 冲刺":"空格 · 冲刺"),ve&&(ve.touch=Fn,ve.pad=ti,ve.refresh()),Q==="guide"&&(pi.querySelector(".lesson-body").innerHTML=Xd(Fn,rs,ti)))}var y_=new URLSearchParams(location.search),ve=null,is=0,bn=null,yt="loading",Q="",ht=null,es=null,be,ze,_i=0,ss="sunfin",Sn=rt.skin,Vt=null,rs=0,rf="seek",Ch=[],n1=new ResizeObserver(n=>{let t=n.at(-1)?.target;!Vt||!t?.isConnected||(Nc(Vt,t),Cs&&as(0))}),Es=0,Mh=0,Cs=!1,wh=0,ns=null,bo={x:.5,y:.5},As={x:0,y:0},Hi=null,Nn=!1,Rh=!1,yn=new Set,aa=new nh,nf=!1,Un=n=>{yt=n,document.body.classList.toggle("swimming",yt==="play")},s1=0;function wn(n){Ri("toast").innerText=n,Ri("toast").classList.add("on"),clearTimeout(s1),s1=setTimeout(()=>Ri("toast").classList.remove("on"),2600)}function _n(n=null){return!nn.sync(!0,!ht,n)&&!nf&&(nf=!0,wn("浏览器未允许本地存档，本次记录暂存于当前页面。")),nn.available&&(nf=!1),nn.available}function _o(){if(yt!=="menu"||Q||!nn.available)return;let n=JSON.stringify(rt),t=rt.quality;nn.sync(!1,!0),n!==JSON.stringify(rt)&&(t!==rt.quality&&(aa.reset(),Rs()),_e.update(),Ee())}function b_(){let n=Math.min(devicePixelRatio,1.6),t=rt.quality==="high",e=rt.quality==="low",i=t?43e5:e?98e4:235e4;return Math.max(.48,Math.min(t?Math.min(devicePixelRatio,2):e?.84:n,Math.sqrt(i/(innerWidth*innerHeight)))*(t||e?1:aa.scale))}function Rs(){if(!be||innerWidth<1||innerHeight<1)return;let n=be.w,t=be.h;if(be.resize(innerWidth,innerHeight,b_()),ht&&((ht.width!==be.w||ht.height!==be.h)&&(ht.resize(be.w,be.h),ns&&(ns.x*=be.w/n,ns.y*=be.h/t),lf(),be.reset(),ze.popups.clear(),ze.space.invalid=!0),ze.render(ht)),ve){ve.expose();return}Q==="map"&&t!==be.h?Ee():Vt&&Nc(Vt,(Q?pi:bi).querySelector(".tank")),as(0)}function lf(){Hi=null,As.x=As.y=0,ze&&(ze.stick.hidden=!0)}function sn(){yn.clear(),ns=null,Nn=!1,Ah=Eh=0,lf(),ht&&(ht.dashBuffer=0)}function Ee(){let n=ti&&(document.activeElement?.dataset?.do||document.activeElement?.id),t=["skins","book","map","guide","trials","cabinet"].includes(Q),e=yt==="result"&&!t&&Q!=="traits",i=Vt?.kind!==(e?"result":Q),s=Vt&&!t&&!e;n1.disconnect(),Vt=Q==="cabinet"?d0(rt,is):Q==="guide"?T0(rs,rt.skin):t?fd(Q,_i,ss,Sn,rt):e?vm(ht,rt):null;let r=e&&ht.done.won&&!es.visible&&rt.motion;if(r){let o=be.outroPose(ht,rt);Vt.origin={dir:o.dir,x:o.x/ht.width,y:o.y/ht.height,length:o.visLen/ht.width,pitch:o.pitch,phase:o.phase}}else(t||s||e)&&be.reset();if(t||Q==="settings"||Q==="log"||Q==="traits"||Q&&yt==="pause"?bi.innerHTML="":yt==="menu"?bi.innerHTML=H0(rt):yt==="choice"?bi.innerHTML=W0(ht,rt):yt==="pause"?bi.innerHTML=$0(ht,rt,Rh):yt==="result"?(bi.innerHTML=jd(ht,rt,es),!es.visible&&ht.done.won&&_e.trophies(ht.trial?[!0,!1,!1]:ht.done.medals),es.visible=!0):bi.innerHTML="",pi.innerHTML=Q==="settings"?Yd(rt,yt==="pause"):Q==="log"?M0(rt,bn,nn.available):Q==="cabinet"?f0(rt,is):Q==="trials"?D0(rt,_i):Q==="map"?Hd(rt,_i,be.h):Q==="book"?Wd(rt,ss):Q==="skins"?$d(rt,Sn):Q==="traits"?k0(ht,rf):Q==="guide"?qd(Fn,rs,ti):"",ve&&ve.mount(pi,be,rt,ti,Fn),o1.mount(Q==="settings"?pi.querySelector(".mix-vu"):null,_e),bi.inert=!!Q,document.body.classList.toggle("steady",!rt.motion),cr.classList.toggle("reduced",!rt.motion),cr.inert=yt!=="play"||!!Q,cr.hidden=!ht||t||["choice","result","pause"].includes(yt),Vt){let o=(e?bi:pi).querySelector(".tank");o&&(n1.observe(o),Nc(Vt,o)),i&&rt.motion&&pi.firstElementChild?.animate([{opacity:.77},{opacity:1}],{duration:210}),rt.motion&&!r&&Mn.animate([{opacity:.71},{opacity:1}],{duration:246,easing:"ease-out"})}s&&yt!=="menu"&&as(0);let a=yt==="menu"?null:ht;_e.phase(a,["choice","result","pause"].includes(yt),Cs),(Q||yt!=="play")&&document.activeElement?.blur?.(),yt==="play"?ze?.render(ht):ti&&yt!=="settle"&&(ef(Q?pi:bi,Q,yt,Q==="cabinet"?"honor:"+is:n),Th.stopScroll())}function __(){if(!ht||Q||!["play","pause"].includes(yt))return;let n=yt==="pause";n||(sn(),Un("pause"),ks()),ve=new ah(ht,n,wn,_e,t=>{n0(rt,t)&&_n()}),Q="camera",Ee()}function r1(){if(Q==="log"&&bn){bn=null,Ee();return}if(ve){let t=ve.old;ve.dispose(),ve=null,Q="",t?Ee():l1(),as(0);return}let n=Ch.pop();Q=n?.screen||"",n&&(_i=n.selected,ss=n.specimen,Sn=n.skin),Ee(),Q||_o()}function af(n){if(!Number.isInteger(n)||n<0||n>=12)return;is=n,s0(rt,is)&&(_n(),_e.cue("glint",.257,.913+.024*n)),Ee()}function lr(n="",t=void 0){if(Q&&Q!==n&&Ch.push({screen:Q,selected:_i,specimen:ss,skin:Sn}),Q=n,n==="cabinet"){af(en(rt).preferred);return}n==="map"&&(_i=t??xi(rt)),n==="trials"&&(_i=t??Fc(rt)),n==="skins"&&(Sn=yt==="result"&&es?.award?Math.max(0,ai.findIndex(e=>e.name===es.award)):rt.skin),n==="book"&&(ss="sunfin"),n==="guide"&&(rs=yt!=="pause"?0:ht.endless?5:ht.boss?4:[0,2,3,3,3,4][ht.level]),Ee()}function ks(){if(!ht)return;let n=ht.banked??(ht.banked={});for(let t of ht.seen)rt.found.includes(t)||rt.found.push(t);for(let[t,e]of Object.entries(ht.caught)){let i=Math.max(0,e-(n[t]||0));i&&(rt.eaten[t]=(rt.eaten[t]||0)+i),n[t]=e}rt.bestChain=Math.max(rt.bestChain,ht.bestCombo),i0(rt,ht),ht.endless&&rm(rt,ht),_n()}function M_(){sn(),ks(),ze?.dispose(),Ch.length=0,Q="",ht=null,ze=null,cr.innerHTML="",cr.removeAttribute("data-ending"),be.reset(),Un("menu"),Ee(),_o(),as(0)}function sa(n=0,t=!1,e=!1){if(e?!er(rt,n):n>xi(rt)&&!t)return;sn(),ks(),Ch.length=0,Q="",es=null,wh=0,Mh=0,Rh=!1,be.reset();let i=Number(y_.get("seed"))||Math.random()*4294967296;ht=new Bc({level:n,seed:i>>>0,endless:t,trial:e,skin:rt.skin,difficulty:rt.difficulty,width:be.w,height:be.h}),e?ht.ready=2.25:t?ht.openingHigh=rt.voyages[rt.difficulty].high:rt.last=n,ze?.dispose(),ze=new yh(ht,rt,Fn,ti),Un("play"),Ee(),cf(),rt.motion&&Mn.animate([{opacity:.66},{opacity:1}],{duration:280}),Es=performance.now(),_e.init(),as(0)}function Mo(n=!1){yt!=="play"&&yt!=="choice"||n&&yt==="choice"||(sn(),Un("pause"),Rh=n,ks(),Ee())}function l1(){yt==="pause"&&(sn(),Q="",Un(ht.evo?.pending?"choice":"play"),Rh=!1,Es=performance.now(),Ee())}function w_(){let n=ht,t=n.level,e=n.score,i=vi(rt),s=e>(n.endless?n.openingHigh:rt.high[t]);!n.trial&&n.done.won&&(rt.medals[t]=rt.medals[t].map((r,a)=>r||n.done.medals[a]),rt.fast[t]=Math.min(rt.fast[t]||1/0,n.clock)),!n.trial&&!n.endless&&(rt.high[t]=Math.max(e,rt.high[t])),ks(),es=n.trial?mm(rt,n.trial):{record:s&&e>0,award:ai.find(r=>r.stars>i&&r.stars<=vi(rt))?.name},n.trial&&_n(),Un("settle"),_e.phase(n,!1,Cs),n.outro=0,wh=n.done.won?n.level===5?2.07:1.46:.69,sn()}function S_(){sa(ht.endless?0:ht.level,ht.endless,!!ht.trial)}function c1(){return ht.trial?ht.done.won&&es?.better&&ht.level<5?"race:"+(ht.level+1):"retry":ht.done.won?ht.level===5?"endless":"next":"retry"}async function h1(){try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():document.documentElement.webkitRequestFullscreen?document.documentElement.webkitRequestFullscreen():wn("此浏览器不支持全屏，可用横屏游玩")}catch{wn("浏览器未允许全屏，仍可在窗口中游玩。")}}function Sh(){document.querySelectorAll("[data-do=mute]").forEach(n=>{n.classList.contains("round")?n.outerHTML=or(rt):n.innerHTML=Bt(rt.muted?"mute":"audio")+"<span>"+(rt.muted?"开启声音":"全部静音")+"</span>"}),document.querySelectorAll("[data-do=screen]").forEach(n=>n.outerHTML=ph())}function cf(){let n=ht.pop();if(n.length){_e.prepare(n);for(let t of n)T_(t)}}function T_(n){ze.event(n,ht),be.fx(n,ht,rt),_e.event(n,ht),n.type==="choose"&&(sn(),Un("choice"),Ee(),ks()),n.type==="end"&&w_()}function de(n){if(!be||yt==="loading")return;let[t,e,i]=n.split(":");if(ve&&!["close","mute"].includes(t)){(t==="tone"||t==="dial"||t==="plate"&&e!=="shoot")&&_e.click(),ve.action(t,e);return}switch(t!=="dash"&&t!=="mute"&&_e.click(["close","home"].includes(t)),t){case"play":sa(rt.medals[5][0]?0:xi(rt));break;case"endless":sa(0,!0);break;case"go":sa(+e);break;case"race":sa(+e,!1,!0);break;case"races":lr("trials",ht.level);break;case"track":_i=+e,Ee();break;case"retry":S_();break;case"next":sa(ht.level+1);break;case"home":M_();break;case"camera":__();break;case"pause":Mo();break;case"resume":l1();break;case"evolve":yt==="choice"&&ht.evo?.choose(ht,+e)&&(sn(),Un("play"),Ee(),Es=performance.now(),cf(),as(0));break;case"dash":yt==="play"&&(Nn=!0);break;case"screen":h1();break;case"mute":rt.muted=!rt.muted,_e.update(),_n(),Sh(),rt.muted||_e.click();break;case"log":if(yt!=="menu"||Q!=="settings")return;bn=null,nn.available&&nn.sync(!1,!0),lr("log");break;case"export-log":if(Q!=="log"||bn)return;nn.available&&nn.sync(!1,!0);try{w0(rt),wn("已生成航海档案，请保留下载的 JSON 文件。")}catch{wn("导出失败，请检查浏览器的下载权限。")}break;case"import-log":Q==="log"&&!bn&&Ri("logfile").click();break;case"cancel-log":bn=null,Ee();break;case"join-log":if(Q==="log"&&bn){let s=_n(bn);bn=null,Ee(),_e.cue("glint",.28,1.09),wn(s?"已合并存档　本机设置保持不变":"合并仅在本页有效，请导出备份。")}break;case"defaults":E0(rt,yt==="pause"),aa.reset(),_e.update(),_n(),Rs(),Ee(),Sh();break;case"opt":case"toggle":if(e==="difficulty"&&yt==="pause")return;rt[e]=t==="toggle"?!rt[e]:i,e==="quality"&&(aa.reset(),Rs()),_n(),Ee();break;case"locate":lr("map",+e);break;case"cabinet":yt==="menu"&&lr("cabinet");break;case"heatRace":lr("trials",4);break;case"honor":Q==="cabinet"&&af(+e);break;case"nearest":Q==="cabinet"&&af(en(rt).near);break;case"pin":Q==="cabinet"&&r0(rt,+e)&&(_n(),_e.cue("raise",.28,1.04),Ee());break;case"stage":_i=+e,Ee();break;case"lesson":case"following":case"previous":rs=t==="lesson"?+e:(rs+(t==="previous"?-1:1)+xn.length)%xn.length,Ee();break;case"traits":ht?.evo?.active.length&&(rf=ht.evo.active[0],lr(t));break;case"trait":Q==="traits"&&io.includes(e)&&(rf=e,Ee());break;case"specimen":ss=e,Ee();break;case"skin":Sn=+e,Ee();break;case"wear":ai[+e].stars<=vi(rt)&&(rt.skin=Sn=+e,_n(),_e.cue("glint",.25),r1());break;case"close":r1();break;case"trials":case"map":case"settings":case"book":case"guide":case"skins":lr(t);break}Cs&&as(0)}document.addEventListener("input",n=>{let t=n.target,e=t.dataset.opt;e&&(rt[e]=Number(t.value)/(e==="mouse"?100:1),A0(t),rt.muted&&e!=="mouse"&&+t.value>0&&(rt.muted=!1,Sh()),_n(),_e.update())});document.addEventListener("change",async n=>{n.target.dataset.opt==="sound"&&_e.cue("glint",.23);let t=n.target;if(t.id!=="logfile"||Q!=="log"||!t.files?.length)return;let e=t.files[0];t.value="";try{let i=await S0(e);if(!t.isConnected||Q!=="log")return;nn.available&&nn.sync(!1,!0),bn=i,Ee()}catch{t.isConnected&&wn("无法读取这份档案，请选择从《潮猎》导出的 JSON 文件。")}});document.addEventListener("click",n=>{let t=n.target.closest("[data-do]");t&&!(t.dataset.do==="dash"&&n.detail>0)&&(de(t.dataset.do),n.detail>0&&t.blur()),n.target.classList.contains("veil")&&Q&&de("close")});var sf=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];addEventListener("keydown",n=>{if(yt==="loading"||n.ctrlKey||n.metaKey||n.altKey)return;_e.init();let t=n.code;if(t==="KeyJ"&&!n.repeat&&yt==="menu"&&(!Q||Q==="cabinet")){n.preventDefault(),de(Q?"close":"cabinet");return}if(t==="KeyC"&&!n.repeat&&(!Q||ve)&&ht&&["pause","play"].includes(yt)){n.preventDefault(),de(ve?"close":"camera");return}if(ve&&!["Escape","KeyP","KeyF","KeyM"].includes(t)){ve.keyboard(n);return}if((sf.includes(t)||t==="Enter"||t==="Space"||t==="Tab")&&ra(!1),(t==="Space"||sf.includes(t))&&!Q&&yt==="play"&&n.preventDefault(),n.repeat)return;if(t==="KeyF"){h1();return}if(t==="KeyM"){de("mute");return}if(t==="Escape"||t==="KeyP"){Q?de("close"):yt==="play"||yt==="choice"?de("pause"):yt==="pause"&&de("resume");return}if(yt==="choice"&&!Q){if(/^(Digit|Numpad)[1-3]$/.test(t)){n.preventDefault(),de("evolve:"+(+t.at(-1)-1));return}if(t==="Digit4"||t==="Numpad4"){n.preventDefault(),de("evolve:3");return}}if(n.target.matches("button,input")&&["Space","Enter","NumpadEnter"].includes(t))return;let e={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"}[t];if(e&&!n.target.matches("input")&&(Q==="settings"||Q==="log"||Q==="traits"||!Q&&["pause","choice","menu","result"].includes(yt))){n.preventDefault(),yo(Q?pi:bi,e,Q,yt);return}if(Q){if(Q==="cabinet"){let i={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1,ArrowUp:-4,KeyW:-4,ArrowDown:4,KeyS:4}[t];i&&(n.preventDefault(),de("honor:"+F(is+i,0,11))),(t==="Enter"||t==="Space")&&(n.preventDefault(),pi.querySelector(".engrave").click());return}if(Q==="guide"){(t==="ArrowRight"||t==="KeyD")&&de("following"),(t==="ArrowLeft"||t==="KeyA")&&de("previous"),t==="Enter"&&de(rs===xn.length-1?"close":"following");return}if(["map","trials","skins","book"].includes(Q)){let i=t==="ArrowLeft"||t==="KeyA"?-1:t==="ArrowRight"||t==="KeyD"?1:0,s=t==="ArrowUp"||t==="KeyW"?-1:t==="ArrowDown"||t==="KeyS"?1:0,r=(Q==="map"||Q==="trials")&&matchMedia("(max-aspect-ratio:10999/10000)").matches?3:Q==="book"?5:0,a=i||s*r;a?(n.preventDefault(),Q==="trials"&&de("track:"+F(_i+a,0,5)),Q==="map"&&de("stage:"+F(_i+a,0,5)),Q==="book"&&de("specimen:"+Ye[F(Ye.indexOf(ss)+a,0,Ye.length-1)]),Q==="skins"&&de("skin:"+F(Sn+a,0,3))):t==="Enter"&&(Q==="trials"&&de("race:"+_i),Q==="map"&&de("go:"+_i),Q==="skins"&&de("wear:"+Sn))}return}if(t==="Enter"||t==="NumpadEnter"){n.preventDefault(),yt==="menu"?de("play"):yt==="pause"?de("resume"):yt==="result"&&de(c1());return}t==="KeyR"&&(yt==="pause"||yt==="result")&&de("retry"),yt==="play"&&(sf.includes(t)&&(yn.add(t),ns=null),(t==="Space"||t==="ShiftLeft"||t==="ShiftRight")&&(Nn=!0))});addEventListener("keyup",n=>yn.delete(n.code));function of(n,t){return bo.x=n/innerWidth,bo.y=t/innerHeight,{x:bo.x*be.w,y:bo.y*be.h}}function u1(n){if(!Hi||n.pointerId!==Hi.id)return;let t=n.clientX-Hi.x,e=n.clientY-Hi.y,i=Math.hypot(t,e);i>65&&(Hi.x=n.clientX-t*65/i,Hi.y=n.clientY-e*65/i);let s=Math.max(33,i);As.x=t/s,As.y=e/s,ze.stick.style.left=Hi.x+"px",ze.stick.style.top=Hi.y+"px",ze.stick.firstElementChild.style.transform="translate("+As.x*33+"px,"+As.y*33+"px)"}addEventListener("pointermove",n=>{if(!be)return;if(ti&&n.pointerType==="mouse"&&(n.movementX||n.movementY)&&ra(!1),Vt){let e=Vt.drag;if(e&&e.id===n.pointerId){let i=(n.clientX-e.x)/Math.max(174,innerWidth*Vt.slot.w),s=(n.clientY-e.y)/Math.max(136,innerHeight*Vt.slot.h),r=Vt.key==="shark"||Vt.key==="sunfin"||Vt.key==="shell"?1.22:.81;Vt.orbit=F(e.orbit+i*3.61,-r,r),Vt.lean=F(e.lean-s*1.75,-.386,.386)}else n.pointerType!=="touch"&&of(n.clientX,n.clientY);return}if(n.pointerType==="touch"){yt==="play"&&u1(n);return}if(n.target!==Mn||Q||Hi)return;let t=of(n.clientX,n.clientY);yt==="play"&&(n.pointerType==="mouse"&&ra(!1),ns=t)});addEventListener("pointerdown",n=>{if(be){if(_e.init(),(n.pointerType==="touch"||n.pointerType==="mouse")&&ra(n.pointerType==="touch"),Q==="guide"&&n.target.closest(".lesson")&&n.button===0){Vt.swipe={id:n.pointerId,x:n.clientX,y:n.clientY},pi.setPointerCapture(n.pointerId);return}if(Vt&&Vt.kind!=="guide"&&n.target.closest(".tank")&&!Vt.drag&&n.button===0){let t=n.target.closest(".tank");Vt.drag={id:n.pointerId,x:n.clientX,y:n.clientY,orbit:Vt.orbit,lean:Vt.lean},t.setPointerCapture(n.pointerId);return}if(!(yt!=="play"||Q)){if(n.target.closest("[data-do=dash]")){n.preventDefault(),Nn=!0;return}if(n.target===Mn)if(n.pointerType==="touch"){if(Hi){Nn=!0;return}Mn.setPointerCapture(n.pointerId),ns=null,Hi={x:n.clientX,y:n.clientY,id:n.pointerId},ze.stick.hidden=!1,u1(n)}else n.button===0&&(ns=of(n.clientX,n.clientY),Nn=!0)}}});for(let n of["pointerup","pointercancel","lostpointercapture"])addEventListener(n,t=>{if(Vt?.swipe?.id===t.pointerId){let e=t.clientX-Vt.swipe.x,i=t.clientY-Vt.swipe.y;Vt.swipe=null,t.type==="pointerup"&&Math.abs(e)>Math.max(52,Math.abs(i)*1.37)&&de(e<0?"following":"previous")}Vt?.drag?.id===t.pointerId&&(Vt.drag=null,Vt.inspect=1.62),Hi?.id===t.pointerId&&lf()});Mn.addEventListener("contextmenu",n=>n.preventDefault());addEventListener("blur",()=>{Th.sleep(),sn(),Mo(!0)});document.addEventListener("visibilitychange",()=>{document.hidden?(Th.sleep(),sn(),Mo(!0)):_o(),_e.visibility(document.hidden),Es=performance.now()});document.addEventListener("fullscreenchange",()=>{Rs(),Sh()});addEventListener("resize",Rs);addEventListener("pagehide",()=>{ht&&ks()});addEventListener("pageshow",_o);addEventListener("storage",n=>{n.key===Pc&&_o()});var a1=typeof navigator.getGamepads=="function";function A_(n,t){if(!a1||!document.hasFocus())return;let e;try{e=navigator.getGamepads()}catch{a1=!1;return}let i=Th.read(e,n);if(i?.lost){ti&&(sn(),ra(!1),Mo(!0),wn("手柄已断开，可用键盘或鼠标继续"));return}if(!i||!i.active&&!ti)return;ti||(ra(!1,!0),_e.init(),_e.ctx?.state==="suspended"&&wn("如需声音，按任意键或轻点屏幕")),Ah=i.x,Eh=i.y;let s=i.pressed(1),r=i.pressed(9);if(s||r){Q?de("close"):yt==="play"||yt==="choice"?de("pause"):yt==="pause"?de("resume"):yt==="menu"&&r?de("play"):yt==="result"&&de(s?"home":c1());return}if(yt==="play"){if(i.pressed(2)){de("camera");return}(i.pressed(0)||i.pressed(5)||i.pressed(7))&&(Nn=!0);return}if(yt==="settle")return;if(Vt&&Vt.kind!=="guide"&&(i.look.x||i.look.y)){let l=Vt.key==="shark"||Vt.key==="sunfin"||Vt.key==="shell"?1.22:.81;Vt.orbit=F(Vt.orbit+i.look.x*t*2.52,-l,l),Vt.lean=F(Vt.lean-i.look.y*t*1.43,-.386,.386),Vt.inspect=1.62}if(ve){if(i.pressed(2)){ve.save();return}if(i.pressed(3)){ve.state.focus(.5,.5),ve.focus(),ve.refresh();return}if(ve.state.clean&&i.pressed(0)){ve.action("plate","clean");return}if((i.look.x||i.look.y)&&ve.shift(i.look.x*t*.52,i.look.y*t*.52),i.pressed(4)||i.pressed(5)){ve.edit=0,ve.action("plate",i.pressed(4)?"minus":"plus");return}}let a=i.pressed(4)?-1:i.pressed(5)?1:0;if(a){Q==="cabinet"?de("honor:"+F(is+a,0,11)):Q==="guide"?de(a<0?"previous":"following"):Q==="traits"?yo(pi,a>0?"cycle":"reverse",Q,yt):Q==="map"||Q==="trials"?de((Q==="map"?"stage:":"track:")+F(_i+a,0,5)):Q==="skins"?de("skin:"+F(Sn+a,0,3)):Q==="book"?de("specimen:"+Ye[F(Ye.indexOf(ss)+a,0,Ye.length-1)]):yo(Q?pi:bi,a>0?"cycle":"reverse",Q,yt);return}if(!Q&&(yt==="menu"||yt==="pause")&&i.pressed(3)){de("guide");return}let o=i.pressed(0)?"confirm":i.move;o&&(yo(Q?pi:bi,o,Q,yt),!i.repeat&&o!=="confirm"&&_e.click(!0))}function E_(n){if(yt==="settle"){ht.outro+=n,wh-=n,wh<=0&&(Un("result"),Ee());return}if(yt!=="play")return;if(ht.ready>0){let i=Math.ceil(ht.ready/.75-1e-7);ht.ready=Math.max(0,ht.ready-n),ht.ready<1e-7&&(ht.ready=0),Math.ceil(ht.ready/.75-1e-7)!==i&&_e.event({type:"starter",n:i-1},ht),Nn=!1;return}let t=Number(yn.has("ArrowRight")||yn.has("KeyD"))-Number(yn.has("ArrowLeft")||yn.has("KeyA")),e=Number(yn.has("ArrowDown")||yn.has("KeyS"))-Number(yn.has("ArrowUp")||yn.has("KeyW"));ht.step(n,{boost:Nn,x:t||Ah||As.x,y:e||Eh||As.y,pointer:t||e||ti?null:ns,sensitivity:rt.mouse}),Nn=!1,cf(),yt==="play"&&ht.clock>=(ht.nextSave??9)&&(ht.nextSave=ht.clock+9,ks())}function as(n){if(!be)return;if(ve){ve.lens.draw(ve.state);return}let t=["choice","pause","result"].includes(yt);ht&&yt!=="result"&&ze.render(ht),ht&&yt==="play"&&_e.phase(ht,!1,Cs),be.render(t&&!Vt?0:n,Vt?null:ht,rt,bo,Vt)}function d1(n){for(Mh+=n;Mh>=Vc-1e-9;)E_(Vc),Mh-=Vc;as(Math.min(.1,n))}function f1(n){let t=Math.max(0,(n-Es)/1e3);Es=n,!document.hidden&&yt!=="loading"&&A_(n,Math.min(.065,t)),Q==="settings"&&!document.hidden&&o1.render(),!Cs&&!document.hidden&&((!["pause","result","choice"].includes(yt)||Vt)&&d1(Math.min(.1,t)),yt==="play"&&aa.sample(t,rt.quality==="auto")&&Rs()),requestAnimationFrame(f1)}function C_(){let n=Math.round,t=l=>Number((l??0).toFixed(2)),e={mode:yt,camera:ve?.info(),screen:Q||void 0,muted:rt.muted,soundState:_e.ctx?.state||"locked",audioReady:_e.isReady,layers:Object.keys(_e.loops),audioFailed:_e.unavailable,quality:rt.quality,fps:aa.fps,frame:be?[Mn.width,Mn.height]:null,input:ti?"gamepad":Fn?"touch":"mouse/keyboard",focus:document.activeElement?.dataset?.do||void 0,controls:"Standard gamepad stick + A/RT dash, Start pause, B back. Mouse move or WASD/arrows, click/Space dash, Esc pause/back, C photo, M sound, F fullscreen, J honors from main menu. Touch drag + dash button.",skin:rt.skin,difficulty:rt.difficulty,unlocked:xi(rt)+1,stars:vi(rt),best:Math.max(...rt.high,rt.endless),found:rt.found,trials:rt.trials.map(({best:l,runs:c})=>({best:l,runs:c})),voyages:rt.voyages,buttons:[...(Q?pi:yt==="play"?cr:bi).querySelectorAll("button")].map(l=>l.dataset.do)};if(Q==="cabinet"){let l=en(rt);e.honors={earned:l.all.filter(c=>c.earned).map(c=>c.title),worn:l.pinned?.title,display:l.all[is],photos:rt.career.photo}}if(Vt&&Q&&(e.selected=Q==="cabinet"?is:Q==="guide"?rs+1:Q==="map"||Q==="trials"?_i+1:Q==="book"?ss:Sn,Q==="guide"&&(e.lesson={title:xn[rs].title,cue:Vt.overlay?.caption.textContent}),e.display={area:Qt[Vt.level].name,visible:!Vt.hidden,angle:t(Vt.yaw),tilt:t(Vt.roll)}),!ht)return JSON.stringify(e);let i=ht,s=i.player,r=i.boss,a=l=>({x:n(l.x),y:n(l.y)}),o=l=>({...a(l),id:l.id,key:l.key,dir:l.dir,vx:n(l.vx),vy:n(l.vy),length:n(l.len),mode:l.mode,edible:l.len<=s.len,special:l.mark||l.gold||l.heal||void 0,gold:l.gold||void 0,heal:l.heal||void 0,supply:l.supply||void 0,attackIn:l.mode==="windup"?t(l.wait):void 0,aim:l.mode==="windup"?[t(l.aimX),t(l.aimY)]:void 0});return JSON.stringify({...e,level:i.level+1,area:i.cfg.name,ready:t(i.ready),trial:i.trial?.state(i),pace:ze.pace?{record:ze.record,then:ze.previous,lead:ze.pace.dataset.lead}:void 0,rule:i.trial?i.trial.cfg.description:i.endless?"Feed to survive advancing waves":i.cfg.info,progress:[i.special,fn[i.level]],objective:ze.goal.textContent,endless:i.endless,wave:i.wave,hunger:i.endless?t(i.hunger):void 0,evolution:i.evo?{active:i.evo.active,offer:i.evo.pending,triggers:i.evo.hits,score:i.evo.bonuses,charged:i.evo.charged,prize:i.evo.target?.id,seek:i.evo.seek?.id,large:i.evo.trophies}:void 0,score:i.trial?i.trial.points:i.score,meals:i.meals,perfectDodges:i.evades,ventCrossings:i.crossings,scalds:i.scalds,shocks:i.shocks,firstPearl:i.firstPearl,combo:i.combo,bestCombo:i.bestCombo,comboSec:t(i.chain),rush:t(i.rush),feverSec:t(i.fever),time:t(i.clock),trialSec:i.endless?null:i.limit,units:"world units, top-left origin, +x right, +y down. Scale x/width and y/height to viewport.",width:n(i.width),height:n(i.height),player:{...a(s),mouth:a(ue(s)),vx:n(s.vx),vy:n(s.vy),dir:s.dir,hp:s.hp,maxHp:i.maxHp,shield:s.shield,length:s.len,tier:i.tier+1,xp:i.xp,next:i.cfg.goals[i.tier]??null,growth:i.trial?void 0:[i.growthXp,i.growthTarget],immune:t(s.immune),dash:t(s.dash),cooldown:t(s.boost)},fish:i.fish.filter(l=>l.x>=-l.len*.4&&l.x<=i.width+l.len*.4).map(o),hazards:i.hazards.map(l=>({...a(l),kind:l.type,collectible:l.available,stings:!!l.sting,rare:!!l.rare,spent:!!l.spent,changesIn:t(l.tick),eruptsIn:l.type==="vent"?t(l.warn-l.t):void 0})),current:i.current?{y:n(i.current.y),vx:n(i.flow(i.current.y)),next:t(i.current.timer)}:void 0,boss:r?{...o(r),hp:r.hp,remaining:t(r.wait),weakSpot:r.mode==="weak"?a(ue(r,-.315)):null}:void 0,damage:i.lastCause,result:i.done,seed:i.seed})}window.render_game_to_text=C_;async function R_(){try{let n=await om(t=>Ri("loading").querySelector("i").style.width=82*t+"%");Ri("loading").querySelector("span").textContent="折射阳光",be=new ih(Mn,n),Mn.addEventListener("webglcontextlost",t=>{t.preventDefault(),Mo(!0),wn("图形设备已暂停，正在恢复画面…")}),Mn.addEventListener("webglcontextrestored",()=>{be.optics.last=-1,Rs(),Ee()}),matchMedia("(prefers-reduced-motion: reduce)").matches&&(rt.motion=!1),Rs(),Ri("loading").querySelector("i").style.width="94%",await be.prime(),Ri("loading").querySelector("i").style.width="100%",Un("menu"),Ee(),window.advanceTime=t=>{Cs=!0,!(!Number.isFinite(t)||t<0)&&d1(Math.min(t/1e3,300))},window.resumeRealtime=()=>{Cs=!1,Es=performance.now()},Ri("loading").hidden=!0,Es=performance.now(),requestAnimationFrame(f1)}catch(n){Ri("loading").querySelector("span").textContent="海域载入失败。请在支持 WebGL 2 的 Chrome 或 Edge 中开启图形加速并重新打开。",console.error(n)}}R_();})();
