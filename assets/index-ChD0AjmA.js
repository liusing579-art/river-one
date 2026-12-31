(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const Io="180",Gd=0,ac=1,Wd=2,Hl=1,Vl=2,In=3,On=0,zt=1,_n=2,Qn=0,qi=1,oc=2,cc=3,lc=4,Xd=5,gi=100,$d=101,qd=102,Yd=103,jd=104,Kd=200,Zd=201,Jd=202,Qd=203,Pa=204,Da=205,eu=206,tu=207,nu=208,iu=209,ru=210,su=211,au=212,ou=213,cu=214,Na=0,Ua=1,Fa=2,Ki=3,Oa=4,ka=5,Ba=6,za=7,Gl=0,lu=1,du=2,ei=0,uu=1,hu=2,fu=3,pu=4,mu=5,gu=6,_u=7,dc="attached",xu="detached",Wl=300,Zi=301,Ji=302,Ha=303,Va=304,Fs=306,Qi=1e3,Jn=1001,Is=1002,Ut=1003,Xl=1004,Tr=1005,Nt=1006,Es=1007,Dn=1008,vn=1009,$l=1010,ql=1011,Lr=1012,Lo=1013,vi=1014,cn=1015,Hr=1016,Po=1017,Do=1018,Pr=1020,Yl=35902,jl=35899,Kl=1021,Zl=1022,Qt=1023,Dr=1026,Nr=1027,No=1028,Uo=1029,Jl=1030,Fo=1031,Oo=1033,Ts=33776,ws=33777,As=33778,Rs=33779,Ga=35840,Wa=35841,Xa=35842,$a=35843,qa=36196,Ya=37492,ja=37496,Ka=37808,Za=37809,Ja=37810,Qa=37811,eo=37812,to=37813,no=37814,io=37815,ro=37816,so=37817,ao=37818,oo=37819,co=37820,lo=37821,uo=36492,ho=36494,fo=36495,po=36283,mo=36284,go=36285,_o=36286,Ql=2200,vu=2201,yu=2202,Ur=2300,Fr=2301,Vs=2302,Wi=2400,Xi=2401,Ls=2402,ko=2500,bu=2501,Mu=0,ed=1,xo=2,Su=3200,Eu=3201,td=0,Tu=1,Kn="",Et="srgb",Ot="srgb-linear",Ps="linear",lt="srgb",Si=7680,uc=519,wu=512,Au=513,Ru=514,nd=515,Cu=516,Iu=517,Lu=518,Pu=519,vo=35044,hc="300 es",xn=2e3,Ds=2001;class bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fc=1234567;const Ar=Math.PI/180,er=180/Math.PI;function ln(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(At[r&255]+At[r>>8&255]+At[r>>16&255]+At[r>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[t&63|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[n&255]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]).toLowerCase()}function je(r,e,t){return Math.max(e,Math.min(t,r))}function Bo(r,e){return(r%e+e)%e}function Du(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Nu(r,e,t){return r!==e?(t-r)/(e-r):0}function Rr(r,e,t){return(1-t)*r+t*e}function Uu(r,e,t,n){return Rr(r,e,1-Math.exp(-t*n))}function Fu(r,e=1){return e-Math.abs(Bo(r,e*2)-e)}function Ou(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function ku(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Bu(r,e){return r+Math.floor(Math.random()*(e-r+1))}function zu(r,e){return r+Math.random()*(e-r)}function Hu(r){return r*(.5-Math.random())}function Vu(r){r!==void 0&&(fc=r);let e=fc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gu(r){return r*Ar}function Wu(r){return r*er}function Xu(r){return(r&r-1)===0&&r!==0}function $u(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function qu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Yu(r,e,t,n,i){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),d=a((e+n)/2),u=s((e-n)/2),h=a((e-n)/2),m=s((n-e)/2),_=a((n-e)/2);switch(i){case"XYX":r.set(o*d,l*u,l*h,o*c);break;case"YZY":r.set(l*h,o*d,l*u,o*c);break;case"ZXZ":r.set(l*u,l*h,o*d,o*c);break;case"XZX":r.set(o*d,l*_,l*m,o*c);break;case"YXY":r.set(l*m,o*d,l*_,o*c);break;case"ZYZ":r.set(l*_,l*m,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function an(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ot(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const ti={DEG2RAD:Ar,RAD2DEG:er,generateUUID:ln,clamp:je,euclideanModulo:Bo,mapLinear:Du,inverseLerp:Nu,lerp:Rr,damp:Uu,pingpong:Fu,smoothstep:Ou,smootherstep:ku,randInt:Bu,randFloat:zu,randFloatSpread:Hu,seededRandom:Vu,degToRad:Gu,radToDeg:Wu,isPowerOfTwo:Xu,ceilPowerOfTwo:$u,floorPowerOfTwo:qu,setQuaternionFromProperEuler:Yu,normalize:ot,denormalize:an};class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class en{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],d=n[i+2],u=n[i+3];const h=s[a+0],m=s[a+1],_=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=m,e[t+2]=_,e[t+3]=x;return}if(u!==x||l!==h||c!==m||d!==_){let g=1-o;const f=l*h+c*m+d*_+u*x,w=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){const v=Math.sqrt(T),M=Math.atan2(v,f*w);g=Math.sin(g*M)/v,o=Math.sin(o*M)/v}const p=o*w;if(l=l*g+h*p,c=c*g+m*p,d=d*g+_*p,u=u*g+x*p,g===1-o){const v=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=v,c*=v,d*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],u=s[a],h=s[a+1],m=s[a+2],_=s[a+3];return e[t]=o*_+d*u+l*m-c*h,e[t+1]=l*_+d*h+c*u-o*m,e[t+2]=c*_+d*m+o*h-l*u,e[t+3]=d*_-o*u-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),u=o(s/2),h=l(n/2),m=l(i/2),_=l(s/2);switch(a){case"XYZ":this._x=h*d*u+c*m*_,this._y=c*m*u-h*d*_,this._z=c*d*_+h*m*u,this._w=c*d*u-h*m*_;break;case"YXZ":this._x=h*d*u+c*m*_,this._y=c*m*u-h*d*_,this._z=c*d*_-h*m*u,this._w=c*d*u+h*m*_;break;case"ZXY":this._x=h*d*u-c*m*_,this._y=c*m*u+h*d*_,this._z=c*d*_+h*m*u,this._w=c*d*u-h*m*_;break;case"ZYX":this._x=h*d*u-c*m*_,this._y=c*m*u+h*d*_,this._z=c*d*_-h*m*u,this._w=c*d*u+h*m*_;break;case"YZX":this._x=h*d*u+c*m*_,this._y=c*m*u+h*d*_,this._z=c*d*_-h*m*u,this._w=c*d*u-h*m*_;break;case"XZY":this._x=h*d*u-c*m*_,this._y=c*m*u-h*d*_,this._z=c*d*_+h*m*u,this._w=c*d*u+h*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+o+u;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(d-l)*m,this._y=(s-c)*m,this._z=(a-i)*m}else if(n>o&&n>u){const m=2*Math.sqrt(1+n-o-u);this._w=(d-l)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(s+c)/m}else if(o>u){const m=2*Math.sqrt(1+o-n-u);this._w=(s-c)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(l+d)/m}else{const m=2*Math.sqrt(1+u-n-o);this._w=(a-i)/m,this._x=(s+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+i*c-s*l,this._y=i*d+a*l+s*o-n*c,this._z=s*d+a*c+n*l-i*o,this._w=a*d-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=a*u+this._w*h,this._x=n*u+this._x*h,this._y=i*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),d=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*d,this.y=n+l*d+o*c-s*u,this.z=i+l*u+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gs.copy(this).projectOnVector(e),this.sub(Gs)}reflect(e){return this.sub(Gs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gs=new F,pc=new en;class Ge{constructor(e,t,n,i,s,a,o,l,c){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],m=n[5],_=n[8],x=i[0],g=i[3],f=i[6],w=i[1],T=i[4],p=i[7],v=i[2],M=i[5],R=i[8];return s[0]=a*x+o*w+l*v,s[3]=a*g+o*T+l*M,s[6]=a*f+o*p+l*R,s[1]=c*x+d*w+u*v,s[4]=c*g+d*T+u*M,s[7]=c*f+d*p+u*R,s[2]=h*x+m*w+_*v,s[5]=h*g+m*T+_*M,s[8]=h*f+m*p+_*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*s*d+n*o*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*s,m=c*s-a*l,_=t*u+n*h+i*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=u*x,e[1]=(i*c-d*n)*x,e[2]=(o*n-i*a)*x,e[3]=h*x,e[4]=(d*t-i*l)*x,e[5]=(i*s-o*t)*x,e[6]=m*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ws.makeScale(e,t)),this}rotate(e){return this.premultiply(Ws.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ws.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ws=new Ge;function id(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Or(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ju(){const r=Or("canvas");return r.style.display="block",r}const mc={};function kr(r){r in mc||(mc[r]=!0,console.warn(r))}function Ku(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const gc=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zu(){const r={enabled:!0,workingColorSpace:Ot,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===lt&&(i.r=Fn(i.r),i.g=Fn(i.g),i.b=Fn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?Ps:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ot]:{primaries:e,whitePoint:n,transfer:Ps,toXYZ:gc,fromXYZ:_c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:gc,fromXYZ:_c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),r}const et=Zu();function Fn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Yi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Ei;class Ju{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ei===void 0&&(Ei=Or("canvas")),Ei.width=e.width,Ei.height=e.height;const i=Ei.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ei}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Or("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Fn(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fn(t[n]/255)*255):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qu=0;class zo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Xs(i[a].image)):s.push(Xs(i[a]))}else s=Xs(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Xs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ju.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let eh=0;const $s=new F;class vt extends bi{constructor(e=vt.DEFAULT_IMAGE,t=vt.DEFAULT_MAPPING,n=Jn,i=Jn,s=Nt,a=Dn,o=Qt,l=vn,c=vt.DEFAULT_ANISOTROPY,d=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=ln(),this.name="",this.source=new zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($s).x}get height(){return this.source.getSize($s).y}get depth(){return this.source.getSize($s).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Is:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Is:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vt.DEFAULT_IMAGE=null;vt.DEFAULT_MAPPING=Wl;vt.DEFAULT_ANISOTROPY=1;class it{constructor(e=0,t=0,n=0,i=1){it.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],m=l[5],_=l[9],x=l[2],g=l[6],f=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,p=(m+1)/2,v=(f+1)/2,M=(d+h)/4,R=(u+x)/4,P=(_+g)/4;return T>p&&T>v?T<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(T),i=M/n,s=R/n):p>v?p<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(p),n=M/i,s=P/i):v<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(v),n=R/s,i=P/s),this.set(n,i,s,t),this}let w=Math.sqrt((g-_)*(g-_)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(w)<.001&&(w=1),this.x=(g-_)/w,this.y=(u-x)/w,this.z=(h-d)/w,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class th extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);const i={width:e,height:t,depth:n.depth},s=new vt(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new zo(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends th{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class rd extends vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nh extends vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kn{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,tn):tn.fromBufferAttribute(s,a),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(e.matrixWorld),this.union(Yr)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),jr.subVectors(this.max,ur),Ti.subVectors(e.a,ur),wi.subVectors(e.b,ur),Ai.subVectors(e.c,ur),Bn.subVectors(wi,Ti),zn.subVectors(Ai,wi),si.subVectors(Ti,Ai);let t=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-si.z,si.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,si.z,0,-si.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-si.y,si.x,0];return!qs(t,Ti,wi,Ai,jr)||(t=[1,0,0,0,1,0,0,0,1],!qs(t,Ti,wi,Ai,jr))?!1:(Kr.crossVectors(Bn,zn),t=[Kr.x,Kr.y,Kr.z],qs(t,Ti,wi,Ai,jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Sn=[new F,new F,new F,new F,new F,new F,new F,new F],tn=new F,Yr=new kn,Ti=new F,wi=new F,Ai=new F,Bn=new F,zn=new F,si=new F,ur=new F,jr=new F,Kr=new F,ai=new F;function qs(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ai.fromArray(r,s);const o=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),l=e.dot(ai),c=t.dot(ai),d=n.dot(ai);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const ih=new kn,hr=new F,Ys=new F;class yn{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ih.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);const t=hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(hr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ys.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(Ys)),this.expandByPoint(hr.copy(e.center).sub(Ys))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const En=new F,js=new F,Zr=new F,Hn=new F,Ks=new F,Jr=new F,Zs=new F;class Vr{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){js.copy(e).add(t).multiplyScalar(.5),Zr.copy(t).sub(e).normalize(),Hn.copy(this.origin).sub(js);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Zr),o=Hn.dot(this.direction),l=-Hn.dot(Zr),c=Hn.lengthSq(),d=Math.abs(1-a*a);let u,h,m,_;if(d>0)if(u=a*l-o,h=a*o-l,_=s*d,u>=0)if(h>=-_)if(h<=_){const x=1/d;u*=x,h*=x,m=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=s,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+c;else h<=-_?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+h*(h+2*l)+c):h<=_?(u=0,h=Math.min(Math.max(-s,-l),s),m=h*(h+2*l)+c):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+h*(h+2*l)+c);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(js).addScaledVector(Zr,h),m}intersectSphere(e,t){En.subVectors(e.center,this.origin);const n=En.dot(this.direction),i=En.dot(En)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),d>=0?(s=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,n,i,s){Ks.subVectors(t,e),Jr.subVectors(n,e),Zs.crossVectors(Ks,Jr);let a=this.direction.dot(Zs),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hn.subVectors(this.origin,e);const l=o*this.direction.dot(Jr.crossVectors(Hn,Jr));if(l<0)return null;const c=o*this.direction.dot(Ks.cross(Hn));if(c<0||l+c>a)return null;const d=-o*Hn.dot(Zs);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(e,t,n,i,s,a,o,l,c,d,u,h,m,_,x,g){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,d,u,h,m,_,x,g)}set(e,t,n,i,s,a,o,l,c,d,u,h,m,_,x,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=u,f[14]=h,f[3]=m,f[7]=_,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ri.setFromMatrixColumn(e,0).length(),s=1/Ri.setFromMatrixColumn(e,1).length(),a=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const h=a*d,m=a*u,_=o*d,x=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=m+_*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=_+m*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*d,m=l*u,_=c*d,x=c*u;t[0]=h+x*o,t[4]=_*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=m*o-_,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*d,m=l*u,_=c*d,x=c*u;t[0]=h-x*o,t[4]=-a*u,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*d,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*d,m=a*u,_=o*d,x=o*u;t[0]=l*d,t[4]=_*c-m,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=m*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,m=a*c,_=o*l,x=o*c;t[0]=l*d,t[4]=x-h*u,t[8]=_*u+m,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=m*u+_,t[10]=h-x*u}else if(e.order==="XZY"){const h=a*l,m=a*c,_=o*l,x=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+x,t[5]=a*d,t[9]=m*u-_,t[2]=_*u-m,t[6]=o*d,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rh,e,sh)}lookAt(e,t,n){const i=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Vn.crossVectors(n,Gt),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Vn.crossVectors(n,Gt)),Vn.normalize(),Qr.crossVectors(Gt,Vn),i[0]=Vn.x,i[4]=Qr.x,i[8]=Gt.x,i[1]=Vn.y,i[5]=Qr.y,i[9]=Gt.y,i[2]=Vn.z,i[6]=Qr.z,i[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],m=n[13],_=n[2],x=n[6],g=n[10],f=n[14],w=n[3],T=n[7],p=n[11],v=n[15],M=i[0],R=i[4],P=i[8],E=i[12],b=i[1],A=i[5],O=i[9],H=i[13],$=i[2],Y=i[6],G=i[10],J=i[14],V=i[3],ce=i[7],de=i[11],ge=i[15];return s[0]=a*M+o*b+l*$+c*V,s[4]=a*R+o*A+l*Y+c*ce,s[8]=a*P+o*O+l*G+c*de,s[12]=a*E+o*H+l*J+c*ge,s[1]=d*M+u*b+h*$+m*V,s[5]=d*R+u*A+h*Y+m*ce,s[9]=d*P+u*O+h*G+m*de,s[13]=d*E+u*H+h*J+m*ge,s[2]=_*M+x*b+g*$+f*V,s[6]=_*R+x*A+g*Y+f*ce,s[10]=_*P+x*O+g*G+f*de,s[14]=_*E+x*H+g*J+f*ge,s[3]=w*M+T*b+p*$+v*V,s[7]=w*R+T*A+p*Y+v*ce,s[11]=w*P+T*O+p*G+v*de,s[15]=w*E+T*H+p*J+v*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],m=e[14],_=e[3],x=e[7],g=e[11],f=e[15];return _*(+s*l*u-i*c*u-s*o*h+n*c*h+i*o*m-n*l*m)+x*(+t*l*m-t*c*h+s*a*h-i*a*m+i*c*d-s*l*d)+g*(+t*c*u-t*o*m-s*a*u+n*a*m+s*o*d-n*c*d)+f*(-i*o*d-t*l*u+t*o*h+i*a*u-n*a*h+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],m=e[11],_=e[12],x=e[13],g=e[14],f=e[15],w=u*g*c-x*h*c+x*l*m-o*g*m-u*l*f+o*h*f,T=_*h*c-d*g*c-_*l*m+a*g*m+d*l*f-a*h*f,p=d*x*c-_*u*c+_*o*m-a*x*m-d*o*f+a*u*f,v=_*u*l-d*x*l-_*o*h+a*x*h+d*o*g-a*u*g,M=t*w+n*T+i*p+s*v;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/M;return e[0]=w*R,e[1]=(x*h*s-u*g*s-x*i*m+n*g*m+u*i*f-n*h*f)*R,e[2]=(o*g*s-x*l*s+x*i*c-n*g*c-o*i*f+n*l*f)*R,e[3]=(u*l*s-o*h*s-u*i*c+n*h*c+o*i*m-n*l*m)*R,e[4]=T*R,e[5]=(d*g*s-_*h*s+_*i*m-t*g*m-d*i*f+t*h*f)*R,e[6]=(_*l*s-a*g*s-_*i*c+t*g*c+a*i*f-t*l*f)*R,e[7]=(a*h*s-d*l*s+d*i*c-t*h*c-a*i*m+t*l*m)*R,e[8]=p*R,e[9]=(_*u*s-d*x*s-_*n*m+t*x*m+d*n*f-t*u*f)*R,e[10]=(a*x*s-_*o*s+_*n*c-t*x*c-a*n*f+t*o*f)*R,e[11]=(d*o*s-a*u*s-d*n*c+t*u*c+a*n*m-t*o*m)*R,e[12]=v*R,e[13]=(d*x*i-_*u*i+_*n*h-t*x*h-d*n*g+t*u*g)*R,e[14]=(_*o*i-a*x*i-_*n*l+t*x*l+a*n*g-t*o*g)*R,e[15]=(a*u*i-d*o*i+d*n*l-t*u*l-a*n*h+t*o*h)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*a,0,c*l-i*o,d*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,d=a+a,u=o+o,h=s*c,m=s*d,_=s*u,x=a*d,g=a*u,f=o*u,w=l*c,T=l*d,p=l*u,v=n.x,M=n.y,R=n.z;return i[0]=(1-(x+f))*v,i[1]=(m+p)*v,i[2]=(_-T)*v,i[3]=0,i[4]=(m-p)*M,i[5]=(1-(h+f))*M,i[6]=(g+w)*M,i[7]=0,i[8]=(_+T)*R,i[9]=(g-w)*R,i[10]=(1-(h+x))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Ri.set(i[0],i[1],i[2]).length();const a=Ri.set(i[4],i[5],i[6]).length(),o=Ri.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],nn.copy(this);const c=1/s,d=1/a,u=1/o;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=d,nn.elements[5]*=d,nn.elements[6]*=d,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,t.setFromRotationMatrix(nn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=xn,l=!1){const c=this.elements,d=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),m=(n+i)/(n-i);let _,x;if(l)_=s/(a-s),x=a*s/(a-s);else if(o===xn)_=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Ds)_=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=xn,l=!1){const c=this.elements,d=2/(t-e),u=2/(n-i),h=-(t+e)/(t-e),m=-(n+i)/(n-i);let _,x;if(l)_=1/(a-s),x=a/(a-s);else if(o===xn)_=-2/(a-s),x=-(a+s)/(a-s);else if(o===Ds)_=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ri=new F,nn=new We,rh=new F(0,0,0),sh=new F(1,1,1),Vn=new F,Qr=new F,Gt=new F,xc=new We,vc=new en;class Xt{constructor(e=0,t=0,n=0,i=Xt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],d=i[9],u=i[2],h=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vc.setFromEuler(this),this.setFromQuaternion(vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xt.DEFAULT_ORDER="XYZ";class Ho{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ah=0;const yc=new F,Ci=new en,Tn=new We,es=new F,fr=new F,oh=new F,ch=new en,bc=new F(1,0,0),Mc=new F(0,1,0),Sc=new F(0,0,1),Ec={type:"added"},lh={type:"removed"},Ii={type:"childadded",child:null},Js={type:"childremoved",child:null};class pt extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pt.DEFAULT_UP.clone();const e=new F,t=new Xt,n=new en,i=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new Ge}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(bc,e)}rotateY(e){return this.rotateOnAxis(Mc,e)}rotateZ(e){return this.rotateOnAxis(Sc,e)}translateOnAxis(e,t){return yc.copy(e).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bc,e)}translateY(e){return this.translateOnAxis(Mc,e)}translateZ(e){return this.translateOnAxis(Sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?es.copy(e):es.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(fr,es,this.up):Tn.lookAt(es,fr,this.up),this.quaternion.setFromRotationMatrix(Tn),i&&(Tn.extractRotation(i.matrixWorld),Ci.setFromRotationMatrix(Tn),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ec),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lh),Js.child=e,this.dispatchEvent(Js),Js.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ec),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,oh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,ch,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}pt.DEFAULT_UP=new F(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new F,wn=new F,Qs=new F,An=new F,Li=new F,Pi=new F,Tc=new F,ea=new F,ta=new F,na=new F,ia=new it,ra=new it,sa=new it;class on{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),rn.subVectors(e,t),i.cross(rn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){rn.subVectors(i,t),wn.subVectors(n,t),Qs.subVectors(e,t);const a=rn.dot(rn),o=rn.dot(wn),l=rn.dot(Qs),c=wn.dot(wn),d=wn.dot(Qs),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const h=1/u,m=(c*l-o*d)*h,_=(a*d-o*l)*h;return s.set(1-m-_,_,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return ia.setScalar(0),ra.setScalar(0),sa.setScalar(0),ia.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,n),sa.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ia,s.x),a.addScaledVector(ra,s.y),a.addScaledVector(sa,s.z),a}static isFrontFacing(e,t,n,i){return rn.subVectors(n,t),wn.subVectors(e,t),rn.cross(wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),rn.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return on.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return on.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return on.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return on.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return on.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;Li.subVectors(i,n),Pi.subVectors(s,n),ea.subVectors(e,n);const l=Li.dot(ea),c=Pi.dot(ea);if(l<=0&&c<=0)return t.copy(n);ta.subVectors(e,i);const d=Li.dot(ta),u=Pi.dot(ta);if(d>=0&&u<=d)return t.copy(i);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(Li,a);na.subVectors(e,s);const m=Li.dot(na),_=Pi.dot(na);if(_>=0&&m<=_)return t.copy(s);const x=m*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Pi,o);const g=d*_-m*u;if(g<=0&&u-d>=0&&m-_>=0)return Tc.subVectors(s,i),o=(u-d)/(u-d+(m-_)),t.copy(i).addScaledVector(Tc,o);const f=1/(g+x+h);return a=x*f,o=h*f,t.copy(n).addScaledVector(Li,a).addScaledVector(Pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},ts={h:0,s:0,l:0};function aa(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class He{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=Bo(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=aa(a,s,e+1/3),this.g=aa(a,s,e),this.b=aa(a,s,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,t=Et){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){const n=sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return et.workingToColorSpace(Rt.copy(this),e),Math.round(je(Rt.r*255,0,255))*65536+Math.round(je(Rt.g*255,0,255))*256+Math.round(je(Rt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Rt.copy(this),t);const n=Rt.r,i=Rt.g,s=Rt.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Et){et.workingToColorSpace(Rt.copy(this),e);const t=Rt.r,n=Rt.g,i=Rt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(ts);const n=Rr(Gn.h,ts.h,t),i=Rr(Gn.s,ts.s,t),s=Rr(Gn.l,ts.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rt=new He;He.NAMES=sd;let dh=0;class dn extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=ln(),this.name="",this.type="Material",this.blending=qi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=Da,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pa&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class xi extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yt=new F,ns=new Ze;let uh=0;class Ft{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vo,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.applyMatrix3(e),this.setXY(t,ns.x,ns.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=an(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=an(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=an(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=an(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=an(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vo&&(e.usage=this.usage),e}}class Vo extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ad extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Bt extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}}let hh=0;const Yt=new We,oa=new pt,Di=new F,Wt=new kn,pr=new kn,St=new F;class hn extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(id(e)?ad:Vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yt.makeRotationFromQuaternion(e),this.applyMatrix4(Yt),this}rotateX(e){return Yt.makeRotationX(e),this.applyMatrix4(Yt),this}rotateY(e){return Yt.makeRotationY(e),this.applyMatrix4(Yt),this}rotateZ(e){return Yt.makeRotationZ(e),this.applyMatrix4(Yt),this}translate(e,t,n){return Yt.makeTranslation(e,t,n),this.applyMatrix4(Yt),this}scale(e,t,n){return Yt.makeScale(e,t,n),this.applyMatrix4(Yt),this}lookAt(e){return oa.lookAt(e),oa.updateMatrix(),this.applyMatrix4(oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Wt.setFromBufferAttribute(s),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Wt.min,pr.min),Wt.expandByPoint(St),St.addVectors(Wt.max,pr.max),Wt.expandByPoint(St)):(Wt.expandByPoint(pr.min),Wt.expandByPoint(pr.max))}Wt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)St.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(St));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)St.fromBufferAttribute(o,c),l&&(Di.fromBufferAttribute(e,c),St.add(Di)),i=Math.max(i,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new F,l[P]=new F;const c=new F,d=new F,u=new F,h=new Ze,m=new Ze,_=new Ze,x=new F,g=new F;function f(P,E,b){c.fromBufferAttribute(n,P),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),h.fromBufferAttribute(s,P),m.fromBufferAttribute(s,E),_.fromBufferAttribute(s,b),d.sub(c),u.sub(c),m.sub(h),_.sub(h);const A=1/(m.x*_.y-_.x*m.y);isFinite(A)&&(x.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(A),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(A),o[P].add(x),o[E].add(x),o[b].add(x),l[P].add(g),l[E].add(g),l[b].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,E=w.length;P<E;++P){const b=w[P],A=b.start,O=b.count;for(let H=A,$=A+O;H<$;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const T=new F,p=new F,v=new F,M=new F;function R(P){v.fromBufferAttribute(i,P),M.copy(v);const E=o[P];T.copy(E),T.sub(v.multiplyScalar(v.dot(E))).normalize(),p.crossVectors(M,E);const A=p.dot(l[P])<0?-1:1;a.setXYZW(P,T.x,T.y,T.z,A)}for(let P=0,E=w.length;P<E;++P){const b=w[P],A=b.start,O=b.count;for(let H=A,$=A+O;H<$;H+=3)R(e.getX(H+0)),R(e.getX(H+1)),R(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);const i=new F,s=new F,a=new F,o=new F,l=new F,c=new F,d=new F,u=new F;if(e)for(let h=0,m=e.count;h<m;h+=3){const _=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),d.subVectors(a,s),u.subVectors(i,s),d.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,s),u.subVectors(i,s),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let m=0,_=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*d;for(let f=0;f<d;f++)h[_++]=c[m++]}return new Ft(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],m=e(h,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const m=c[u];d.push(m.toJSON(e.data))}d.length>0&&(i[l]=d,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(t))}const s=e.morphAttributes;for(const c in s){const d=[],u=s[c];for(let h=0,m=u.length;h<m;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wc=new We,oi=new Vr,is=new yn,Ac=new F,rs=new F,ss=new F,as=new F,ca=new F,os=new F,Rc=new F,cs=new F;class wt extends pt{constructor(e=new hn,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){os.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],u=s[l];d!==0&&(ca.fromBufferAttribute(u,e),a?os.addScaledVector(ca,d):os.addScaledVector(ca.sub(t),d))}t.add(os)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere),is.applyMatrix4(s),oi.copy(e.ray).recast(e.near),!(is.containsPoint(oi.origin)===!1&&(oi.intersectSphere(is,Ac)===null||oi.origin.distanceToSquared(Ac)>(e.far-e.near)**2))&&(wc.copy(s).invert(),oi.copy(e.ray).applyMatrix4(wc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,oi)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,h=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){const g=h[_],f=a[g.materialIndex],w=Math.max(g.start,m.start),T=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let p=w,v=T;p<v;p+=3){const M=o.getX(p),R=o.getX(p+1),P=o.getX(p+2);i=ls(this,f,e,n,c,d,u,M,R,P),i&&(i.faceIndex=Math.floor(p/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const _=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let g=_,f=x;g<f;g+=3){const w=o.getX(g),T=o.getX(g+1),p=o.getX(g+2);i=ls(this,a,e,n,c,d,u,w,T,p),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){const g=h[_],f=a[g.materialIndex],w=Math.max(g.start,m.start),T=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let p=w,v=T;p<v;p+=3){const M=p,R=p+1,P=p+2;i=ls(this,f,e,n,c,d,u,M,R,P),i&&(i.faceIndex=Math.floor(p/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=_,f=x;g<f;g+=3){const w=g,T=g+1,p=g+2;i=ls(this,a,e,n,c,d,u,w,T,p),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function fh(r,e,t,n,i,s,a,o){let l;if(e.side===zt?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===On,o),l===null)return null;cs.copy(o),cs.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(cs);return c<t.near||c>t.far?null:{distance:c,point:cs.clone(),object:r}}function ls(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,rs),r.getVertexPosition(l,ss),r.getVertexPosition(c,as);const d=fh(r,e,t,n,rs,ss,as,Rc);if(d){const u=new F;on.getBarycoord(Rc,rs,ss,as,u),i&&(d.uv=on.getInterpolatedAttribute(i,o,l,c,u,new Ze)),s&&(d.uv1=on.getInterpolatedAttribute(s,o,l,c,u,new Ze)),a&&(d.normal=on.getInterpolatedAttribute(a,o,l,c,u,new F),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new F,materialIndex:0};on.getNormal(rs,ss,as,h.normal),d.face=h,d.barycoord=u}return d}class Gr extends hn{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],u=[];let h=0,m=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,i,a,2),_("x","z","y",1,-1,e,n,-t,i,a,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(u,2));function _(x,g,f,w,T,p,v,M,R,P,E){const b=p/R,A=v/P,O=p/2,H=v/2,$=M/2,Y=R+1,G=P+1;let J=0,V=0;const ce=new F;for(let de=0;de<G;de++){const ge=de*A-H;for(let q=0;q<Y;q++){const Ae=q*b-O;ce[x]=Ae*w,ce[g]=ge*T,ce[f]=$,c.push(ce.x,ce.y,ce.z),ce[x]=0,ce[g]=0,ce[f]=M>0?1:-1,d.push(ce.x,ce.y,ce.z),u.push(q/R),u.push(1-de/P),J+=1}}for(let de=0;de<P;de++)for(let ge=0;ge<R;ge++){const q=h+ge+Y*de,Ae=h+ge+Y*(de+1),Ne=h+(ge+1)+Y*(de+1),Le=h+(ge+1)+Y*de;l.push(q,Ae,Le),l.push(Ae,Ne,Le),V+=6}o.addGroup(m,V,E),m+=V,h+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function tr(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Lt(r){const e={};for(let t=0;t<r.length;t++){const n=tr(r[t]);for(const i in n)e[i]=n[i]}return e}function ph(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function od(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const mh={clone:tr,merge:Lt};var gh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_h=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gh,this.fragmentShader=_h,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=ph(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class cd extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new F,Cc=new Ze,Ic=new Ze;class Dt extends cd{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z)}getViewSize(e,t){return this.getViewBounds(e,Cc,Ic),t.subVectors(Ic,Cc)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ni=-90,Ui=1;class xh extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Dt(Ni,Ui,e,t);i.layers=this.layers,this.add(i);const s=new Dt(Ni,Ui,e,t);s.layers=this.layers,this.add(s);const a=new Dt(Ni,Ui,e,t);a.layers=this.layers,this.add(a);const o=new Dt(Ni,Ui,e,t);o.layers=this.layers,this.add(o);const l=new Dt(Ni,Ui,e,t);l.layers=this.layers,this.add(l);const c=new Dt(Ni,Ui,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(u,h,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class ld extends vt{constructor(e=[],t=Zi,n,i,s,a,o,l,c,d){super(e,t,n,i,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vh extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ld(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gr(5,5,5),s=new un({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Qn});s.uniforms.tEquirect.value=t;const a=new wt(i,s),o=t.minFilter;return t.minFilter===Dn&&(t.minFilter=Nt),new xh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}class Nn extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yh={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),f=this._getHandJoint(c,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),m=.02,_=.005;c.inputState.pinching&&h>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yh)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class dd extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xt,this.environmentIntensity=1,this.environmentRotation=new Xt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class bh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vo,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const It=new F;class Go{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=an(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=an(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=an(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=an(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=an(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Go(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Lc=new F,Pc=new it,Dc=new it,Mh=new F,Nc=new We,ds=new F,da=new yn,Uc=new We,ua=new Vr;class Sh extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dc,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ds),this.boundingBox.expandByPoint(ds)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ds),this.boundingSphere.expandByPoint(ds)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(i),e.ray.intersectsSphere(da)!==!1&&(Uc.copy(i).invert(),ua.copy(e.ray).applyMatrix4(Uc),!(this.boundingBox!==null&&ua.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ua)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Pc.fromBufferAttribute(i.attributes.skinIndex,e),Dc.fromBufferAttribute(i.attributes.skinWeight,e),Lc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=Dc.getComponent(s);if(a!==0){const o=Pc.getComponent(s);Nc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Mh.copy(Lc).applyMatrix4(Nc),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class ud extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class hd extends vt{constructor(e=null,t=1,n=1,i,s,a,o,l,c=Ut,d=Ut,u,h){super(null,a,o,l,c,d,i,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Fc=new We,Eh=new We;class Wo{constructor(e=[],t=[]){this.uuid=ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:Eh;Fc.multiplyMatrices(o,t[s]),Fc.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Wo(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new hd(t,e,e,Qt,cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new ud),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class yo extends Ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fi=new We,Oc=new We,us=[],kc=new kn,Th=new We,mr=new wt,gr=new yn;class wh extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Th)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fi),kc.copy(e.boundingBox).applyMatrix4(Fi),this.boundingBox.union(kc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fi),gr.copy(e.boundingSphere).applyMatrix4(Fi),this.boundingSphere.union(gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),e.ray.intersectsSphere(gr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Fi),Oc.multiplyMatrices(n,Fi),mr.matrixWorld=Oc,mr.raycast(e,us);for(let a=0,o=us.length;a<o;a++){const l=us[a];l.instanceId=s,l.object=this,t.push(l)}us.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new hd(new Float32Array(i*this.count),i,this.count,No,cn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ha=new F,Ah=new F,Rh=new Ge;class jn{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ha.subVectors(n,t).cross(Ah.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ha),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Rh.getNormalMatrix(e),i=this.coplanarPoint(ha).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new yn,Ch=new Ze(.5,.5),hs=new F;class Xo{constructor(e=new jn,t=new jn,n=new jn,i=new jn,s=new jn,a=new jn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],d=s[4],u=s[5],h=s[6],m=s[7],_=s[8],x=s[9],g=s[10],f=s[11],w=s[12],T=s[13],p=s[14],v=s[15];if(i[0].setComponents(c-a,m-d,f-_,v-w).normalize(),i[1].setComponents(c+a,m+d,f+_,v+w).normalize(),i[2].setComponents(c+o,m+u,f+x,v+T).normalize(),i[3].setComponents(c-o,m-u,f-x,v-T).normalize(),n)i[4].setComponents(l,h,g,p).normalize(),i[5].setComponents(c-l,m-h,f-g,v-p).normalize();else if(i[4].setComponents(c-l,m-h,f-g,v-p).normalize(),t===xn)i[5].setComponents(c+l,m+h,f+g,v+p).normalize();else if(t===Ds)i[5].setComponents(l,h,g,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);const t=Ch.distanceTo(e.center);return ci.radius=.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(hs.x=i.normal.x>0?e.max.x:e.min.x,hs.y=i.normal.y>0?e.max.y:e.min.y,hs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(hs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fd extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ns=new F,Us=new F,Bc=new We,_r=new Vr,fs=new yn,fa=new F,zc=new F;class $o extends pt{constructor(e=new hn,t=new fd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Ns.fromBufferAttribute(t,i-1),Us.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ns.distanceTo(Us);e.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(i),fs.radius+=s,e.ray.intersectsSphere(fs)===!1)return;Bc.copy(i).invert(),_r.copy(e.ray).applyMatrix4(Bc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){const m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let x=m,g=_-1;x<g;x+=c){const f=d.getX(x),w=d.getX(x+1),T=ps(this,e,_r,l,f,w,x);T&&t.push(T)}if(this.isLineLoop){const x=d.getX(_-1),g=d.getX(m),f=ps(this,e,_r,l,x,g,_-1);f&&t.push(f)}}else{const m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let x=m,g=_-1;x<g;x+=c){const f=ps(this,e,_r,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){const x=ps(this,e,_r,l,_-1,m,_-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ps(r,e,t,n,i,s,a){const o=r.geometry.attributes.position;if(Ns.fromBufferAttribute(o,i),Us.fromBufferAttribute(o,s),t.distanceSqToSegment(Ns,Us,fa,zc)>n)return;fa.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(fa);if(!(c<e.near||c>e.far))return{distance:c,point:zc.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Hc=new F,Vc=new F;class Ih extends $o{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Hc.fromBufferAttribute(t,i),Vc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Hc.distanceTo(Vc);e.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Lh extends $o{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class pd extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Gc=new We,bo=new Vr,ms=new yn,gs=new F;class Ph extends pt{constructor(e=new hn,t=new pd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(i),ms.radius+=s,e.ray.intersectsSphere(ms)===!1)return;Gc.copy(i).invert(),bo.copy(e.ray).applyMatrix4(Gc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=h,x=m;_<x;_++){const g=c.getX(_);gs.fromBufferAttribute(u,g),Wc(gs,g,l,i,e,t,this)}}else{const h=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=h,x=m;_<x;_++)gs.fromBufferAttribute(u,_),Wc(gs,_,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Wc(r,e,t,n,i,s,a){const o=bo.distanceSqToPoint(r);if(o<t){const l=new F;bo.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Dh extends vt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class md extends vt{constructor(e,t,n=vi,i,s,a,o=Ut,l=Ut,c,d=Dr,u=1){if(d!==Dr&&d!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,i,s,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class gd extends vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ni extends hn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,u=e/o,h=t/l,m=[],_=[],x=[],g=[];for(let f=0;f<d;f++){const w=f*h-a;for(let T=0;T<c;T++){const p=T*u-s;_.push(p,-w,0),x.push(0,0,1),g.push(T/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){const T=w+c*f,p=w+c*(f+1),v=w+1+c*(f+1),M=w+1+c*f;m.push(T,p,M),m.push(p,v,M)}this.setIndex(m),this.setAttribute("position",new Bt(_,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.width,e.height,e.widthSegments,e.heightSegments)}}class Nh extends dn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new He(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class qo extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=td,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bn extends qo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Uh extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fh extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function _s(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Oh(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function kh(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Xc(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function _d(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}class Wr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){const o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Bh extends Wr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wi,endingEnd:Wi}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xi:s=e,o=2*t-n;break;case Ls:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xi:a=e,l=2*n-t;break;case Ls:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*d,this._offsetNext=a*d}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,m=this._weightNext,_=(n-t)/(i-t),x=_*_,g=x*_,f=-h*g+2*h*x-h*_,w=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*_+1,T=(-1-m)*g+(1.5+m)*x+.5*_,p=m*g-m*x;for(let v=0;v!==o;++v)s[v]=f*a[d+v]+w*a[c+v]+T*a[l+v]+p*a[u+v];return s}}class xd extends Wr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(i-t),u=1-d;for(let h=0;h!==o;++h)s[h]=a[c+h]*u+a[l+h]*d;return s}}class zh extends Wr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class fn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_s(t,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_s(e.times,Array),values:_s(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case Fr:t=this.InterpolantFactoryMethodLinear;break;case Vs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Fr;case this.InterpolantFactoryMethodSmooth:return Vs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Oh(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Vs,s=e.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(i)l=!0;else{const u=o*n,h=u-n,m=u+n;for(let _=0;_!==n;++_){const x=t[u+_];if(x!==t[h+_]||x!==t[m+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,h=a*n;for(let m=0;m!==n;++m)t[h+m]=t[u+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Fr;class ar extends fn{constructor(e,t,n){super(e,t,n)}}ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Ur;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;class vd extends fn{constructor(e,t,n,i){super(e,t,n,i)}}vd.prototype.ValueTypeName="color";class nr extends fn{constructor(e,t,n,i){super(e,t,n,i)}}nr.prototype.ValueTypeName="number";class Hh extends Wr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let d=c+o;c!==d;c+=4)en.slerpFlat(s,0,a,c-o,a,c,l);return s}}class ir extends fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Hh(this.times,this.values,this.getValueSize(),e)}}ir.prototype.ValueTypeName="quaternion";ir.prototype.InterpolantFactoryMethodSmooth=void 0;class or extends fn{constructor(e,t,n){super(e,t,n)}}or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Ur;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;class rr extends fn{constructor(e,t,n,i){super(e,t,n,i)}}rr.prototype.ValueTypeName="vector";class Br{constructor(e="",t=-1,n=[],i=ko){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ln(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Gh(n[a]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(fn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const d=kh(l);l=Xc(l,1,d),c=Xc(c,1,d),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new nr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],d=c.name.match(s);if(d&&d.length>1){const u=d[1];let h=i[u];h||(i[u]=h=[]),h.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,h,m,_,x){if(m.length!==0){const g=[],f=[];_d(m,g,f,_),g.length!==0&&x.push(new u(h,g,f))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const h=c[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const m={};let _;for(_=0;_<h.length;_++)if(h[_].morphTargets)for(let x=0;x<h[_].morphTargets.length;x++)m[h[_].morphTargets[x]]=-1;for(const x in m){const g=[],f=[];for(let w=0;w!==h[_].morphTargets.length;++w){const T=h[_];g.push(T.time),f.push(T.morphTarget===x?1:0)}i.push(new nr(".morphTargetInfluence["+x+"]",g,f))}l=m.length*a}else{const m=".bones["+t[u].name+"]";n(rr,m+".position",h,"pos",i),n(ir,m+".quaternion",h,"rot",i),n(rr,m+".scale",h,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Vh(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return nr;case"vector":case"vector2":case"vector3":case"vector4":return rr;case"color":return vd;case"quaternion":return ir;case"bool":case"boolean":return ar;case"string":return or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Gh(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Vh(r.type);if(r.times===void 0){const t=[],n=[];_d(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const Un={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Wh{constructor(e,t,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){o++,s===!1&&i.onStart!==void 0&&i.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,i.onProgress!==void 0&&i.onProgress(d,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){const m=c[u],_=c[u+1];if(m.global&&(m.lastIndex=0),m.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Xh=new Wh;class cr{constructor(e){this.manager=e!==void 0?e:Xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}cr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Rn={};class $h extends Error{constructor(e,t){super(e),this.response=t}}class yd extends cr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Un.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Rn[e]!==void 0){Rn[e].push({onLoad:t,onProgress:n,onError:i});return}Rn[e]=[],Rn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=Rn[e],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),m=h?parseInt(h):0,_=m!==0;let x=0;const g=new ReadableStream({start(f){w();function w(){u.read().then(({done:T,value:p})=>{if(T)f.close();else{x+=p.byteLength;const v=new ProgressEvent("progress",{lengthComputable:_,loaded:x,total:m});for(let M=0,R=d.length;M<R;M++){const P=d[M];P.onProgress&&P.onProgress(v)}f.enqueue(p),w()}},T=>{f.error(T)})}}});return new Response(g)}else throw new $h(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(h);return c.arrayBuffer().then(_=>m.decode(_))}}}).then(c=>{Un.add(`file:${e}`,c);const d=Rn[e];delete Rn[e];for(let u=0,h=d.length;u<h;u++){const m=d[u];m.onLoad&&m.onLoad(c)}}).catch(c=>{const d=Rn[e];if(d===void 0)throw this.manager.itemError(e),c;delete Rn[e];for(let u=0,h=d.length;u<h;u++){const m=d[u];m.onError&&m.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Oi=new WeakMap;class qh extends cr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Un.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Oi.get(a);u===void 0&&(u=[],Oi.set(a,u)),u.push({onLoad:t,onError:i})}return a}const o=Or("img");function l(){d(),t&&t(this);const u=Oi.get(this)||[];for(let h=0;h<u.length;h++){const m=u[h];m.onLoad&&m.onLoad(this)}Oi.delete(this),s.manager.itemEnd(e)}function c(u){d(),i&&i(u),Un.remove(`image:${e}`);const h=Oi.get(this)||[];for(let m=0;m<h.length;m++){const _=h[m];_.onError&&_.onError(u)}Oi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Un.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Yh extends cr{constructor(e){super(e)}load(e,t,n,i){const s=new vt,a=new qh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Xr extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class jh extends Xr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const pa=new We,$c=new F,qc=new F;class Yo{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xo,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;$c.setFromMatrixPosition(e.matrixWorld),t.position.copy($c),qc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qc),t.updateMatrixWorld(),pa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Kh extends Yo{constructor(){super(new Dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=er*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Zh extends Xr{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Kh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Yc=new We,xr=new F,ma=new F;class Jh extends Yo{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),xr.setFromMatrixPosition(e.matrixWorld),n.position.copy(xr),ma.copy(n.position),ma.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ma),n.updateMatrixWorld(),i.makeTranslation(-xr.x,-xr.y,-xr.z),Yc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc,n.coordinateSystem,n.reversedDepth)}}class Qh extends Xr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Os extends cd{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ef extends Yo{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mo extends Xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new ef}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class tf extends Xr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Cr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const ga=new WeakMap;class nf extends cr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Un.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(ga.has(a)===!0)i&&i(ga.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Un.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ga.set(l,c),Un.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Un.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class rf extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class sf{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,a;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){en.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const a=this._workIndex*s;en.multiplyQuaternionsFlat(e,a,e,t,e,n),en.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){const a=1-i;for(let o=0;o!==s;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){const o=t+a;e[o]=e[o]+e[n+a]*i}}}const jo="\\[\\]\\.:\\/",af=new RegExp("["+jo+"]","g"),Ko="[^"+jo+"]",of="[^"+jo.replace("\\.","")+"]",cf=/((?:WC+[\/:])*)/.source.replace("WC",Ko),lf=/(WCOD+)?/.source.replace("WCOD",of),df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ko),uf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ko),hf=new RegExp("^"+cf+lf+df+uf+"$"),ff=["material","materials","bones","map"];class pf{constructor(e,t,n){const i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class st{constructor(e,t,n){this.path=t,this.parsedPath=n||st.parseTrackName(t),this.node=st.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new st.Composite(e,t,n):new st(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(af,"")}static parseTrackName(e){const t=hf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);ff.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=st.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}st.Composite=pf;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class mf{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,a=s.length,o=new Array(a),l={endingStart:Wi,endingEnd:Wi};for(let c=0;c!==a;++c){const d=s[c].createInterpolant(null);o[c]=d,d.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=vu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case bu:for(let d=0,u=l.length;d!==u;++d)l[d].evaluate(a),c[d].accumulateAdditive(o);break;case ko:default:for(let d=0,u=l.length;d!==u;++d)l[d].evaluate(a),c[d].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const a=n===yu;if(e===0)return s===-1?i:a&&(s&1)===1?t-i:i;if(n===Ql){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){const o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Xi,i.endingEnd=Xi):(e?i.endingStart=this.zeroSlopeAtStart?Xi:Wi:i.endingStart=Ls,t?i.endingEnd=this.zeroSlopeAtEnd?Xi:Wi:i.endingEnd=Ls)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}}const gf=new Float32Array(1);class bd extends bi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let d=c[l];d===void 0&&(d={},c[l]=d);for(let u=0;u!==s;++u){const h=i[u],m=h.name;let _=d[m];if(_!==void 0)++_.referenceCount,a[u]=_;else{if(_=a[u],_!==void 0){_._cacheIndex===null&&(++_.referenceCount,this._addInactiveBinding(_,l,m));continue}const x=t&&t._propertyBindings[u].binding.parsedPath;_=new sf(st.create(n,m,x),h.ValueTypeName,h.getValueSize()),++_.referenceCount,this._addInactiveBinding(_,l,m),a[u]=_}o[u].resultBuffer=_.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],d=e._byClipCacheIndex;c._byClipCacheIndex=d,l[d]=c,l.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,h=(e._localRoot||this._root).uuid;delete u[h],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new xd(new Float32Array(2),new Float32Array(2),1,gf),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let a=typeof e=="string"?Br.findByName(i,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=ko),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const d=new mf(this,a,t,n);return this._bindAction(d,c),this._addInactiveAction(d,o,s),d}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?Br.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const d=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=d,t[d]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const a in s){const o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const jc=new We;class _f{constructor(e,t,n=0,i=1/0){this.ray=new Vr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jc),this}intersectObject(e,t=!0,n=[]){return So(e,this,n,t),n.sort(Kc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)So(e[i],this,n,t);return n.sort(Kc),n}}function Kc(r,e){return r.distance-e.distance}function So(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)So(s[a],e,t,!0)}}function Zc(r,e,t,n){const i=xf(n);switch(t){case Kl:return r*e;case No:return r*e/i.components*i.byteLength;case Uo:return r*e/i.components*i.byteLength;case Jl:return r*e*2/i.components*i.byteLength;case Fo:return r*e*2/i.components*i.byteLength;case Zl:return r*e*3/i.components*i.byteLength;case Qt:return r*e*4/i.components*i.byteLength;case Oo:return r*e*4/i.components*i.byteLength;case Ts:case ws:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case As:case Rs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Wa:case $a:return Math.max(r,16)*Math.max(e,8)/4;case Ga:case Xa:return Math.max(r,8)*Math.max(e,8)/2;case qa:case Ya:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ja:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case eo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case to:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case no:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case io:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ro:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case so:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ao:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case oo:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case co:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case lo:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case uo:case ho:case fo:return Math.ceil(r/4)*Math.ceil(e/4)*16;case po:case mo:return Math.ceil(r/4)*Math.ceil(e/4)*8;case go:case _o:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xf(r){switch(r){case vn:case $l:return{byteLength:1,components:1};case Lr:case ql:case Hr:return{byteLength:2,components:1};case Po:case Do:return{byteLength:2,components:4};case vi:case Lo:case cn:return{byteLength:4,components:1};case Yl:case jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Io}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Io);function Md(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function vf(r){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,u=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,d),o.onUploadCallback();let m;if(c instanceof Float32Array)m=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=r.HALF_FLOAT:m=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=r.SHORT;else if(c instanceof Uint32Array)m=r.UNSIGNED_INT;else if(c instanceof Int32Array)m=r.INT;else if(c instanceof Int8Array)m=r.BYTE;else if(c instanceof Uint8Array)m=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const d=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,d);else{u.sort((m,_)=>m.start-_.start);let h=0;for(let m=1;m<u.length;m++){const _=u[h],x=u[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++h,u[h]=x)}u.length=h+1;for(let m=0,_=u.length;m<_;m++){const x=u[m];r.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bf=`#ifdef USE_ALPHAHASH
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
#endif`,Mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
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
#endif`,Lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Df=`#ifdef USE_IRIDESCENCE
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
#endif`,Nf=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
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
	
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,up=`uniform bool receiveShadow;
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
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,xp=`struct PhysicalMaterial {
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
}`,vp=`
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cp=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vp=`#ifdef USE_NORMALMAP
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
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rm=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`uniform float scale;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define MATCAP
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
}`,km=`#define MATCAP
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
}`,Bm=`#define NORMAL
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
}`,zm=`#define NORMAL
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
}`,Hm=`#define PHONG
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
}`,Vm=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define TOON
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
}`,$m=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Km=`uniform vec3 color;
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
}`,Zm=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:yf,alphahash_pars_fragment:bf,alphamap_fragment:Mf,alphamap_pars_fragment:Sf,alphatest_fragment:Ef,alphatest_pars_fragment:Tf,aomap_fragment:wf,aomap_pars_fragment:Af,batching_pars_vertex:Rf,batching_vertex:Cf,begin_vertex:If,beginnormal_vertex:Lf,bsdfs:Pf,iridescence_fragment:Df,bumpmap_pars_fragment:Nf,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Ff,clipping_planes_pars_vertex:Of,clipping_planes_vertex:kf,color_fragment:Bf,color_pars_fragment:zf,color_pars_vertex:Hf,color_vertex:Vf,common:Gf,cube_uv_reflection_fragment:Wf,defaultnormal_vertex:Xf,displacementmap_pars_vertex:$f,displacementmap_vertex:qf,emissivemap_fragment:Yf,emissivemap_pars_fragment:jf,colorspace_fragment:Kf,colorspace_pars_fragment:Zf,envmap_fragment:Jf,envmap_common_pars_fragment:Qf,envmap_pars_fragment:ep,envmap_pars_vertex:tp,envmap_physical_pars_fragment:hp,envmap_vertex:np,fog_vertex:ip,fog_pars_vertex:rp,fog_fragment:sp,fog_pars_fragment:ap,gradientmap_pars_fragment:op,lightmap_pars_fragment:cp,lights_lambert_fragment:lp,lights_lambert_pars_fragment:dp,lights_pars_begin:up,lights_toon_fragment:fp,lights_toon_pars_fragment:pp,lights_phong_fragment:mp,lights_phong_pars_fragment:gp,lights_physical_fragment:_p,lights_physical_pars_fragment:xp,lights_fragment_begin:vp,lights_fragment_maps:yp,lights_fragment_end:bp,logdepthbuf_fragment:Mp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:Tp,map_fragment:wp,map_pars_fragment:Ap,map_particle_fragment:Rp,map_particle_pars_fragment:Cp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Lp,morphinstance_vertex:Pp,morphcolor_vertex:Dp,morphnormal_vertex:Np,morphtarget_pars_vertex:Up,morphtarget_vertex:Fp,normal_fragment_begin:Op,normal_fragment_maps:kp,normal_pars_fragment:Bp,normal_pars_vertex:zp,normal_vertex:Hp,normalmap_pars_fragment:Vp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:Xp,iridescence_pars_fragment:$p,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:jp,project_vertex:Kp,dithering_fragment:Zp,dithering_pars_fragment:Jp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:rm,skinbase_vertex:sm,skinning_pars_vertex:am,skinning_vertex:om,skinnormal_vertex:cm,specularmap_fragment:lm,specularmap_pars_fragment:dm,tonemapping_fragment:um,tonemapping_pars_fragment:hm,transmission_fragment:fm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:gm,uv_vertex:_m,worldpos_vertex:xm,background_vert:vm,background_frag:ym,backgroundCube_vert:bm,backgroundCube_frag:Mm,cube_vert:Sm,cube_frag:Em,depth_vert:Tm,depth_frag:wm,distanceRGBA_vert:Am,distanceRGBA_frag:Rm,equirect_vert:Cm,equirect_frag:Im,linedashed_vert:Lm,linedashed_frag:Pm,meshbasic_vert:Dm,meshbasic_frag:Nm,meshlambert_vert:Um,meshlambert_frag:Fm,meshmatcap_vert:Om,meshmatcap_frag:km,meshnormal_vert:Bm,meshnormal_frag:zm,meshphong_vert:Hm,meshphong_frag:Vm,meshphysical_vert:Gm,meshphysical_frag:Wm,meshtoon_vert:Xm,meshtoon_frag:$m,points_vert:qm,points_frag:Ym,shadow_vert:jm,shadow_frag:Km,sprite_vert:Zm,sprite_frag:Jm},xe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},gn={basic:{uniforms:Lt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Lt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new He(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Lt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Lt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Lt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new He(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Lt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Lt([xe.points,xe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Lt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Lt([xe.common,xe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Lt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Lt([xe.sprite,xe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Lt([xe.common,xe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Lt([xe.lights,xe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};gn.physical={uniforms:Lt([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const xs={r:0,b:0,g:0},li=new Xt,Qm=new We;function eg(r,e,t,n,i,s,a){const o=new He(0);let l=s===!0?0:1,c,d,u=null,h=0,m=null;function _(T){let p=T.isScene===!0?T.background:null;return p&&p.isTexture&&(p=(T.backgroundBlurriness>0?t:e).get(p)),p}function x(T){let p=!1;const v=_(T);v===null?f(o,l):v&&v.isColor&&(f(v,1),p=!0);const M=r.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||p)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(T,p){const v=_(p);v&&(v.isCubeTexture||v.mapping===Fs)?(d===void 0&&(d=new wt(new Gr(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:tr(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(M,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),li.copy(p.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(li)),d.material.toneMapped=et.getTransfer(v.colorSpace)!==lt,(u!==v||h!==v.version||m!==r.toneMapping)&&(d.material.needsUpdate=!0,u=v,h=v.version,m=r.toneMapping),d.layers.enableAll(),T.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new wt(new ni(2,2),new un({name:"BackgroundMaterial",uniforms:tr(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=et.getTransfer(v.colorSpace)!==lt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||m!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,m=r.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,p){T.getRGB(xs,od(r)),n.buffers.color.setClear(xs.r,xs.g,xs.b,p,a)}function w(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,p=1){o.set(T),l=p,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(o,l)},render:x,addToRenderList:g,dispose:w}}function tg(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null);let s=i,a=!1;function o(b,A,O,H,$){let Y=!1;const G=u(H,O,A);s!==G&&(s=G,c(s.object)),Y=m(b,H,O,$),Y&&_(b,H,O,$),$!==null&&e.update($,r.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,p(b,A,O,H),$!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return r.createVertexArray()}function c(b){return r.bindVertexArray(b)}function d(b){return r.deleteVertexArray(b)}function u(b,A,O){const H=O.wireframe===!0;let $=n[b.id];$===void 0&&($={},n[b.id]=$);let Y=$[A.id];Y===void 0&&(Y={},$[A.id]=Y);let G=Y[H];return G===void 0&&(G=h(l()),Y[H]=G),G}function h(b){const A=[],O=[],H=[];for(let $=0;$<t;$++)A[$]=0,O[$]=0,H[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:O,attributeDivisors:H,object:b,attributes:{},index:null}}function m(b,A,O,H){const $=s.attributes,Y=A.attributes;let G=0;const J=O.getAttributes();for(const V in J)if(J[V].location>=0){const de=$[V];let ge=Y[V];if(ge===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ge=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ge=b.instanceColor)),de===void 0||de.attribute!==ge||ge&&de.data!==ge.data)return!0;G++}return s.attributesNum!==G||s.index!==H}function _(b,A,O,H){const $={},Y=A.attributes;let G=0;const J=O.getAttributes();for(const V in J)if(J[V].location>=0){let de=Y[V];de===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(de=b.instanceColor));const ge={};ge.attribute=de,de&&de.data&&(ge.data=de.data),$[V]=ge,G++}s.attributes=$,s.attributesNum=G,s.index=H}function x(){const b=s.newAttributes;for(let A=0,O=b.length;A<O;A++)b[A]=0}function g(b){f(b,0)}function f(b,A){const O=s.newAttributes,H=s.enabledAttributes,$=s.attributeDivisors;O[b]=1,H[b]===0&&(r.enableVertexAttribArray(b),H[b]=1),$[b]!==A&&(r.vertexAttribDivisor(b,A),$[b]=A)}function w(){const b=s.newAttributes,A=s.enabledAttributes;for(let O=0,H=A.length;O<H;O++)A[O]!==b[O]&&(r.disableVertexAttribArray(O),A[O]=0)}function T(b,A,O,H,$,Y,G){G===!0?r.vertexAttribIPointer(b,A,O,$,Y):r.vertexAttribPointer(b,A,O,H,$,Y)}function p(b,A,O,H){x();const $=H.attributes,Y=O.getAttributes(),G=A.defaultAttributeValues;for(const J in Y){const V=Y[J];if(V.location>=0){let ce=$[J];if(ce===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor)),ce!==void 0){const de=ce.normalized,ge=ce.itemSize,q=e.get(ce);if(q===void 0)continue;const Ae=q.buffer,Ne=q.type,Le=q.bytesPerElement,L=Ne===r.INT||Ne===r.UNSIGNED_INT||ce.gpuType===Lo;if(ce.isInterleavedBufferAttribute){const D=ce.data,U=D.stride,ne=ce.offset;if(D.isInstancedInterleavedBuffer){for(let Z=0;Z<V.locationSize;Z++)f(V.location+Z,D.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let Z=0;Z<V.locationSize;Z++)g(V.location+Z);r.bindBuffer(r.ARRAY_BUFFER,Ae);for(let Z=0;Z<V.locationSize;Z++)T(V.location+Z,ge/V.locationSize,Ne,de,U*Le,(ne+ge/V.locationSize*Z)*Le,L)}else{if(ce.isInstancedBufferAttribute){for(let D=0;D<V.locationSize;D++)f(V.location+D,ce.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let D=0;D<V.locationSize;D++)g(V.location+D);r.bindBuffer(r.ARRAY_BUFFER,Ae);for(let D=0;D<V.locationSize;D++)T(V.location+D,ge/V.locationSize,Ne,de,ge*Le,ge/V.locationSize*D*Le,L)}}else if(G!==void 0){const de=G[J];if(de!==void 0)switch(de.length){case 2:r.vertexAttrib2fv(V.location,de);break;case 3:r.vertexAttrib3fv(V.location,de);break;case 4:r.vertexAttrib4fv(V.location,de);break;default:r.vertexAttrib1fv(V.location,de)}}}}w()}function v(){P();for(const b in n){const A=n[b];for(const O in A){const H=A[O];for(const $ in H)d(H[$].object),delete H[$];delete A[O]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;const A=n[b.id];for(const O in A){const H=A[O];for(const $ in H)d(H[$].object),delete H[$];delete A[O]}delete n[b.id]}function R(b){for(const A in n){const O=n[A];if(O[b.id]===void 0)continue;const H=O[b.id];for(const $ in H)d(H[$].object),delete H[$];delete O[b.id]}}function P(){E(),a=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function ng(r,e,t){let n;function i(c){n=c}function s(c,d){r.drawArrays(n,c,d),t.update(d,n,1)}function a(c,d,u){u!==0&&(r.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function o(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=d[_];t.update(m,n,1)}function l(c,d,u,h){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)a(c[_],d[_],h[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,u);let _=0;for(let x=0;x<u;x++)_+=d[x]*h[x];t.update(_,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ig(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==Qt&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const P=R===Hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==vn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==cn&&!P)}function l(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),p=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),v=_>0,M=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:p,vertexTextures:v,maxSamples:M}}function rg(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new jn,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const m=u.length!==0||h||n!==0||i;return i=h,n=u.length,m},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,m){const _=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,f=r.get(u);if(!i||_===null||_.length===0||s&&!g)s?d(null):c();else{const w=s?0:n,T=w*4;let p=f.clippingState||null;l.value=p,p=d(_,h,T,m);for(let v=0;v!==T;++v)p[v]=t[v];f.clippingState=p,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,m,_){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,_!==!0||g===null){const f=m+x*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<f)&&(g=new Float32Array(f));for(let T=0,p=m;T!==x;++T,p+=4)a.copy(u[T]).applyMatrix4(w,o),a.normal.toArray(g,p),g[p+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function sg(r){let e=new WeakMap;function t(a,o){return o===Ha?a.mapping=Zi:o===Va&&(a.mapping=Ji),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ha||o===Va)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new vh(l.height);return c.fromEquirectangularTexture(r,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const $i=4,Jc=[.125,.215,.35,.446,.526,.582],_i=20,_a=new Os,Qc=new He;let xa=null,va=0,ya=0,ba=!1;const pi=(1+Math.sqrt(5))/2,ki=1/pi,el=[new F(-pi,ki,0),new F(pi,ki,0),new F(-ki,0,pi),new F(ki,0,pi),new F(0,pi,-ki),new F(0,pi,ki),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],ag=new F;class tl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=ag}=s;xa=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xa,va,ya),this._renderer.xr.enabled=ba,e.scissorTest=!1,vs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zi||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xa=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:Hr,format:Qt,colorSpace:Ot,depthBuffer:!1},i=nl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nl(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=og(s)),this._blurMaterial=cg(s,e,t)}return i}_compileMaterial(e){const t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,_a)}_sceneToCubeUV(e,t,n,i,s){const l=new Dt(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,m=u.toneMapping;u.getClearColor(Qc),u.toneMapping=ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const x=new xi({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),g=new wt(new Gr,x);let f=!1;const w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,f=!0):(x.color.copy(Qc),f=!0);for(let T=0;T<6;T++){const p=T%3;p===0?(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[T],s.y,s.z)):p===1?(l.up.set(0,0,c[T]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[T],s.z)):(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[T]));const v=this._cubeSize;vs(i,p*v,T>2?v:0,v,v),u.setRenderTarget(i),f&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=m,u.autoClear=h,e.background=w}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Zi||e.mapping===Ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=rl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=il());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new wt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;vs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,_a)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=el[(i-s-1)%el.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new wt(this._lodPlanes[i],c),h=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*_i-1),x=s/_,g=isFinite(s)?1+Math.floor(d*x):_i;g>_i&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${_i}`);const f=[];let w=0;for(let R=0;R<_i;++R){const P=R/x,E=Math.exp(-P*P/2);f.push(E),R===0?w+=E:R<g&&(w+=2*E)}for(let R=0;R<f.length;R++)f[R]=f[R]/w;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:T}=this;h.dTheta.value=_,h.mipInt.value=T-n;const p=this._sizeLods[i],v=3*p*(i>T-$i?i-T+$i:0),M=4*(this._cubeSize-p);vs(t,v,M,3*p,2*p),l.setRenderTarget(t),l.render(u,_a)}}function og(r){const e=[],t=[],n=[];let i=r;const s=r-$i+1+Jc.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>r-$i?l=Jc[a-r+$i-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],m=6,_=6,x=3,g=2,f=1,w=new Float32Array(x*_*m),T=new Float32Array(g*_*m),p=new Float32Array(f*_*m);for(let M=0;M<m;M++){const R=M%3*2/3-1,P=M>2?0:-1,E=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];w.set(E,x*_*M),T.set(h,g*_*M);const b=[M,M,M,M,M,M];p.set(b,f*_*M)}const v=new hn;v.setAttribute("position",new Ft(w,x)),v.setAttribute("uv",new Ft(T,g)),v.setAttribute("faceIndex",new Ft(p,f)),e.push(v),i>$i&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nl(r,e,t){const n=new yi(r,e,t);return n.texture.mapping=Fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vs(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function cg(r,e,t){const n=new Float32Array(_i),i=new F(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function il(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function rl(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Zo(){return`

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
	`}function lg(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ha||l===Va,d=l===Zi||l===Ji;if(c||d){let u=e.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new tl(r)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const m=o.image;return c&&m&&m.height>0||d&&m&&i(m)?(t===null&&(t=new tl(r)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function dg(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&kr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ug(r,e,t,n){const i={},s=new WeakMap;function a(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",a),delete i[h.id];const m=s.get(h);m&&(e.remove(m),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,t.memory.geometries++),h}function l(u){const h=u.attributes;for(const m in h)e.update(h[m],r.ARRAY_BUFFER)}function c(u){const h=[],m=u.index,_=u.attributes.position;let x=0;if(m!==null){const w=m.array;x=m.version;for(let T=0,p=w.length;T<p;T+=3){const v=w[T+0],M=w[T+1],R=w[T+2];h.push(v,M,M,R,R,v)}}else if(_!==void 0){const w=_.array;x=_.version;for(let T=0,p=w.length/3-1;T<p;T+=3){const v=T+0,M=T+1,R=T+2;h.push(v,M,M,R,R,v)}}else return;const g=new(id(h)?ad:Vo)(h,1);g.version=x;const f=s.get(u);f&&e.remove(f),s.set(u,g)}function d(u){const h=s.get(u);if(h){const m=u.index;m!==null&&h.version<m.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function hg(r,e,t){let n;function i(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,m){r.drawElements(n,m,s,h*a),t.update(m,n,1)}function c(h,m,_){_!==0&&(r.drawElementsInstanced(n,m,s,h*a,_),t.update(m,n,_))}function d(h,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,h,0,_);let g=0;for(let f=0;f<_;f++)g+=m[f];t.update(g,n,1)}function u(h,m,_,x){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<h.length;f++)c(h[f]/a,m[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,s,h,0,x,0,_);let f=0;for(let w=0;w<_;w++)f+=m[w]*x[w];t.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function fg(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function pg(r,e,t){const n=new WeakMap,i=new it;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==u){let E=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let T=0;m===!0&&(T=1),_===!0&&(T=2),x===!0&&(T=3);let p=o.attributes.position.count*T,v=1;p>e.maxTextureSize&&(v=Math.ceil(p/e.maxTextureSize),p=e.maxTextureSize);const M=new Float32Array(p*v*4*u),R=new rd(M,p,v,u);R.type=cn,R.needsUpdate=!0;const P=T*4;for(let b=0;b<u;b++){const A=g[b],O=f[b],H=w[b],$=p*v*4*b;for(let Y=0;Y<A.count;Y++){const G=Y*P;m===!0&&(i.fromBufferAttribute(A,Y),M[$+G+0]=i.x,M[$+G+1]=i.y,M[$+G+2]=i.z,M[$+G+3]=0),_===!0&&(i.fromBufferAttribute(O,Y),M[$+G+4]=i.x,M[$+G+5]=i.y,M[$+G+6]=i.z,M[$+G+7]=0),x===!0&&(i.fromBufferAttribute(H,Y),M[$+G+8]=i.x,M[$+G+9]=i.y,M[$+G+10]=i.z,M[$+G+11]=H.itemSize===4?i.w:1)}}h={count:u,texture:R,size:new Ze(p,v)},n.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function mg(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,d=l.geometry,u=e.get(l,d);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const Sd=new vt,sl=new md(1,1),Ed=new rd,Td=new nh,wd=new ld,al=[],ol=[],cl=new Float32Array(16),ll=new Float32Array(9),dl=new Float32Array(4);function lr(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=al[i];if(s===void 0&&(s=new Float32Array(i),al[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function bt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Mt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ks(r,e){let t=ol[e];t===void 0&&(t=new Int32Array(e),ol[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function gg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function _g(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;r.uniform2fv(this.addr,e),Mt(t,e)}}function xg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;r.uniform3fv(this.addr,e),Mt(t,e)}}function vg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;r.uniform4fv(this.addr,e),Mt(t,e)}}function yg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(bt(t,n))return;dl.set(n),r.uniformMatrix2fv(this.addr,!1,dl),Mt(t,n)}}function bg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(bt(t,n))return;ll.set(n),r.uniformMatrix3fv(this.addr,!1,ll),Mt(t,n)}}function Mg(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(bt(t,n))return;cl.set(n),r.uniformMatrix4fv(this.addr,!1,cl),Mt(t,n)}}function Sg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Eg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;r.uniform2iv(this.addr,e),Mt(t,e)}}function Tg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;r.uniform3iv(this.addr,e),Mt(t,e)}}function wg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;r.uniform4iv(this.addr,e),Mt(t,e)}}function Ag(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Rg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;r.uniform2uiv(this.addr,e),Mt(t,e)}}function Cg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;r.uniform3uiv(this.addr,e),Mt(t,e)}}function Ig(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;r.uniform4uiv(this.addr,e),Mt(t,e)}}function Lg(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(sl.compareFunction=nd,s=sl):s=Sd,t.setTexture2D(e||s,i)}function Pg(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Td,i)}function Dg(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||wd,i)}function Ng(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ed,i)}function Ug(r){switch(r){case 5126:return gg;case 35664:return _g;case 35665:return xg;case 35666:return vg;case 35674:return yg;case 35675:return bg;case 35676:return Mg;case 5124:case 35670:return Sg;case 35667:case 35671:return Eg;case 35668:case 35672:return Tg;case 35669:case 35673:return wg;case 5125:return Ag;case 36294:return Rg;case 36295:return Cg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}function Fg(r,e){r.uniform1fv(this.addr,e)}function Og(r,e){const t=lr(e,this.size,2);r.uniform2fv(this.addr,t)}function kg(r,e){const t=lr(e,this.size,3);r.uniform3fv(this.addr,t)}function Bg(r,e){const t=lr(e,this.size,4);r.uniform4fv(this.addr,t)}function zg(r,e){const t=lr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Hg(r,e){const t=lr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Vg(r,e){const t=lr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Gg(r,e){r.uniform1iv(this.addr,e)}function Wg(r,e){r.uniform2iv(this.addr,e)}function Xg(r,e){r.uniform3iv(this.addr,e)}function $g(r,e){r.uniform4iv(this.addr,e)}function qg(r,e){r.uniform1uiv(this.addr,e)}function Yg(r,e){r.uniform2uiv(this.addr,e)}function jg(r,e){r.uniform3uiv(this.addr,e)}function Kg(r,e){r.uniform4uiv(this.addr,e)}function Zg(r,e,t){const n=this.cache,i=e.length,s=ks(t,i);bt(n,s)||(r.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Sd,s[a])}function Jg(r,e,t){const n=this.cache,i=e.length,s=ks(t,i);bt(n,s)||(r.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Td,s[a])}function Qg(r,e,t){const n=this.cache,i=e.length,s=ks(t,i);bt(n,s)||(r.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||wd,s[a])}function e0(r,e,t){const n=this.cache,i=e.length,s=ks(t,i);bt(n,s)||(r.uniform1iv(this.addr,s),Mt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Ed,s[a])}function t0(r){switch(r){case 5126:return Fg;case 35664:return Og;case 35665:return kg;case 35666:return Bg;case 35674:return zg;case 35675:return Hg;case 35676:return Vg;case 5124:case 35670:return Gg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return $g;case 5125:return qg;case 36294:return Yg;case 36295:return jg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return e0}}class n0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ug(t.type)}}class i0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t0(t.type)}}class r0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const Ma=/(\w+)(\])?(\[|\.)?/g;function ul(r,e){r.seq.push(e),r.map[e.id]=e}function s0(r,e,t){const n=r.name,i=n.length;for(Ma.lastIndex=0;;){const s=Ma.exec(n),a=Ma.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ul(t,c===void 0?new n0(o,r,e):new i0(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new r0(o),ul(t,u)),t=u}}}class Cs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);s0(s,a,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function hl(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const a0=37297;let o0=0;function c0(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const fl=new Ge;function l0(r){et._getMatrix(fl,et.workingColorSpace,r);const e=`mat3( ${fl.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(r)){case Ps:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function pl(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+c0(r.getShaderSource(e),o)}else return s}function d0(r,e){const t=l0(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function u0(r,e){let t;switch(e){case uu:t="Linear";break;case hu:t="Reinhard";break;case fu:t="Cineon";break;case pu:t="ACESFilmic";break;case gu:t="AgX";break;case _u:t="Neutral";break;case mu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ys=new F;function h0(){et.getLuminanceCoefficients(ys);const r=ys.x.toFixed(4),e=ys.y.toFixed(4),t=ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function p0(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m0(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function wr(r){return r!==""}function ml(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gl(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eo(r){return r.replace(g0,x0)}const _0=new Map;function x0(r,e){let t=qe[e];if(t===void 0){const n=_0.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Eo(t)}const v0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _l(r){return r.replace(v0,y0)}function y0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function xl(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function b0(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Hl?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Vl?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===In&&(e="SHADOWMAP_TYPE_VSM"),e}function M0(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Zi:case Ji:e="ENVMAP_TYPE_CUBE";break;case Fs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function S0(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ji:e="ENVMAP_MODE_REFRACTION";break}return e}function E0(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Gl:e="ENVMAP_BLENDING_MULTIPLY";break;case lu:e="ENVMAP_BLENDING_MIX";break;case du:e="ENVMAP_BLENDING_ADD";break}return e}function T0(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function w0(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=b0(t),c=M0(t),d=S0(t),u=E0(t),h=T0(t),m=f0(t),_=p0(s),x=i.createProgram();let g,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(wr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(wr).join(`
`),f.length>0&&(f+=`
`)):(g=[xl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),f=[xl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?qe.tonemapping_pars_fragment:"",t.toneMapping!==ei?u0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,d0("linearToOutputTexel",t.outputColorSpace),h0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),a=Eo(a),a=ml(a,t),a=gl(a,t),o=Eo(o),o=ml(o,t),o=gl(o,t),a=_l(a),o=_l(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const T=w+g+a,p=w+f+o,v=hl(i,i.VERTEX_SHADER,T),M=hl(i,i.FRAGMENT_SHADER,p);i.attachShader(x,v),i.attachShader(x,M),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(A){if(r.debug.checkShaderErrors){const O=i.getProgramInfoLog(x)||"",H=i.getShaderInfoLog(v)||"",$=i.getShaderInfoLog(M)||"",Y=O.trim(),G=H.trim(),J=$.trim();let V=!0,ce=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,v,M);else{const de=pl(i,v,"vertex"),ge=pl(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+Y+`
`+de+`
`+ge)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(G===""||J==="")&&(ce=!1);ce&&(A.diagnostics={runnable:V,programLog:Y,vertexShader:{log:G,prefix:g},fragmentShader:{log:J,prefix:f}})}i.deleteShader(v),i.deleteShader(M),P=new Cs(i,x),E=m0(i,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,a0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=M,this}let A0=0;class R0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new C0(e),t.set(e,n)),n}}class C0{constructor(e){this.id=A0++,this.code=e,this.usedTimes=0}}function I0(r,e,t,n,i,s,a){const o=new Ho,l=new R0,c=new Set,d=[],u=i.logarithmicDepthBuffer,h=i.vertexTextures;let m=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,b,A,O,H){const $=O.fog,Y=H.geometry,G=E.isMeshStandardMaterial?O.environment:null,J=(E.isMeshStandardMaterial?t:e).get(E.envMap||G),V=J&&J.mapping===Fs?J.image.height:null,ce=_[E.type];E.precision!==null&&(m=i.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const de=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ge=de!==void 0?de.length:0;let q=0;Y.morphAttributes.position!==void 0&&(q=1),Y.morphAttributes.normal!==void 0&&(q=2),Y.morphAttributes.color!==void 0&&(q=3);let Ae,Ne,Le,L;if(ce){const rt=gn[ce];Ae=rt.vertexShader,Ne=rt.fragmentShader}else Ae=E.vertexShader,Ne=E.fragmentShader,l.update(E),Le=l.getVertexShaderID(E),L=l.getFragmentShaderID(E);const D=r.getRenderTarget(),U=r.state.buffers.depth.getReversed(),ne=H.isInstancedMesh===!0,Z=H.isBatchedMesh===!0,ue=!!E.map,Fe=!!E.matcap,I=!!J,Oe=!!E.aoMap,se=!!E.lightMap,be=!!E.bumpMap,he=!!E.normalMap,Ye=!!E.displacementMap,pe=!!E.emissiveMap,Pe=!!E.metalnessMap,Xe=!!E.roughnessMap,tt=E.anisotropy>0,C=E.clearcoat>0,y=E.dispersion>0,z=E.iridescence>0,K=E.sheen>0,ee=E.transmission>0,j=tt&&!!E.anisotropyMap,Te=C&&!!E.clearcoatMap,ae=C&&!!E.clearcoatNormalMap,Re=C&&!!E.clearcoatRoughnessMap,we=z&&!!E.iridescenceMap,te=z&&!!E.iridescenceThicknessMap,_e=K&&!!E.sheenColorMap,oe=K&&!!E.sheenRoughnessMap,ve=!!E.specularMap,fe=!!E.specularColorMap,ze=!!E.specularIntensityMap,N=ee&&!!E.transmissionMap,le=ee&&!!E.thicknessMap,me=!!E.gradientMap,Ee=!!E.alphaMap,ie=E.alphaTest>0,Q=!!E.alphaHash,Ie=!!E.extensions;let Ve=ei;E.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ve=r.toneMapping);const ut={shaderID:ce,shaderType:E.type,shaderName:E.name,vertexShader:Ae,fragmentShader:Ne,defines:E.defines,customVertexShaderID:Le,customFragmentShaderID:L,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:Z,batchingColor:Z&&H._colorsTexture!==null,instancing:ne,instancingColor:ne&&H.instanceColor!==null,instancingMorph:ne&&H.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:D===null?r.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ot,alphaToCoverage:!!E.alphaToCoverage,map:ue,matcap:Fe,envMap:I,envMapMode:I&&J.mapping,envMapCubeUVHeight:V,aoMap:Oe,lightMap:se,bumpMap:be,normalMap:he,displacementMap:h&&Ye,emissiveMap:pe,normalMapObjectSpace:he&&E.normalMapType===Tu,normalMapTangentSpace:he&&E.normalMapType===td,metalnessMap:Pe,roughnessMap:Xe,anisotropy:tt,anisotropyMap:j,clearcoat:C,clearcoatMap:Te,clearcoatNormalMap:ae,clearcoatRoughnessMap:Re,dispersion:y,iridescence:z,iridescenceMap:we,iridescenceThicknessMap:te,sheen:K,sheenColorMap:_e,sheenRoughnessMap:oe,specularMap:ve,specularColorMap:fe,specularIntensityMap:ze,transmission:ee,transmissionMap:N,thicknessMap:le,gradientMap:me,opaque:E.transparent===!1&&E.blending===qi&&E.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ie,alphaHash:Q,combine:E.combine,mapUv:ue&&x(E.map.channel),aoMapUv:Oe&&x(E.aoMap.channel),lightMapUv:se&&x(E.lightMap.channel),bumpMapUv:be&&x(E.bumpMap.channel),normalMapUv:he&&x(E.normalMap.channel),displacementMapUv:Ye&&x(E.displacementMap.channel),emissiveMapUv:pe&&x(E.emissiveMap.channel),metalnessMapUv:Pe&&x(E.metalnessMap.channel),roughnessMapUv:Xe&&x(E.roughnessMap.channel),anisotropyMapUv:j&&x(E.anisotropyMap.channel),clearcoatMapUv:Te&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:oe&&x(E.sheenRoughnessMap.channel),specularMapUv:ve&&x(E.specularMap.channel),specularColorMapUv:fe&&x(E.specularColorMap.channel),specularIntensityMapUv:ze&&x(E.specularIntensityMap.channel),transmissionMapUv:N&&x(E.transmissionMap.channel),thicknessMapUv:le&&x(E.thicknessMap.channel),alphaMapUv:Ee&&x(E.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(he||tt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(ue||Ee),fog:!!$,useFog:E.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:U,skinning:H.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:q,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ve,decodeVideoTexture:ue&&E.map.isVideoTexture===!0&&et.getTransfer(E.map.colorSpace)===lt,decodeVideoTextureEmissive:pe&&E.emissiveMap.isVideoTexture===!0&&et.getTransfer(E.emissiveMap.colorSpace)===lt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===_n,flipSided:E.side===zt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ie&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&E.extensions.multiDraw===!0||Z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function f(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const A in E.defines)b.push(A),b.push(E.defines[A]);return E.isRawShaderMaterial===!1&&(w(b,E),T(b,E),b.push(r.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function w(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function T(E,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),E.push(o.mask)}function p(E){const b=_[E.type];let A;if(b){const O=gn[b];A=mh.clone(O.uniforms)}else A=E.uniforms;return A}function v(E,b){let A;for(let O=0,H=d.length;O<H;O++){const $=d[O];if($.cacheKey===b){A=$,++A.usedTimes;break}}return A===void 0&&(A=new w0(r,b,E,s),d.push(A)),A}function M(E){if(--E.usedTimes===0){const b=d.indexOf(E);d[b]=d[d.length-1],d.pop(),E.destroy()}}function R(E){l.remove(E)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:p,acquireProgram:v,releaseProgram:M,releaseShaderCache:R,programs:d,dispose:P}}function L0(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function P0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function vl(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function yl(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(u,h,m,_,x,g){let f=r[e];return f===void 0?(f={id:u.id,object:u,geometry:h,material:m,groupOrder:_,renderOrder:u.renderOrder,z:x,group:g},r[e]=f):(f.id=u.id,f.object=u,f.geometry=h,f.material=m,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=x,f.group=g),e++,f}function o(u,h,m,_,x,g){const f=a(u,h,m,_,x,g);m.transmission>0?n.push(f):m.transparent===!0?i.push(f):t.push(f)}function l(u,h,m,_,x,g){const f=a(u,h,m,_,x,g);m.transmission>0?n.unshift(f):m.transparent===!0?i.unshift(f):t.unshift(f)}function c(u,h){t.length>1&&t.sort(u||P0),n.length>1&&n.sort(h||vl),i.length>1&&i.sort(h||vl)}function d(){for(let u=e,h=r.length;u<h;u++){const m=r[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:d,sort:c}}function D0(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new yl,r.set(n,[a])):i>=s.length?(a=new yl,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function N0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new He};break;case"SpotLight":t={position:new F,direction:new F,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new F,halfWidth:new F,halfHeight:new F};break}return r[e.id]=t,t}}}function U0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let F0=0;function O0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function k0(r){const e=new N0,t=U0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const i=new F,s=new We,a=new We;function o(c){let d=0,u=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,_=0,x=0,g=0,f=0,w=0,T=0,p=0,v=0,M=0,R=0;c.sort(O0);for(let E=0,b=c.length;E<b;E++){const A=c[E],O=A.color,H=A.intensity,$=A.distance,Y=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)d+=O.r*H,u+=O.g*H,h+=O.b*H;else if(A.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(A.sh.coefficients[G],H);R++}else if(A.isDirectionalLight){const G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const J=A.shadow,V=t.get(A);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=A.shadow.matrix,w++}n.directional[m]=G,m++}else if(A.isSpotLight){const G=e.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(O).multiplyScalar(H),G.distance=$,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[x]=G;const J=A.shadow;if(A.map&&(n.spotLightMap[v]=A.map,v++,J.updateMatrices(A),A.castShadow&&M++),n.spotLightMatrix[x]=J.matrix,A.castShadow){const V=t.get(A);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=Y,p++}x++}else if(A.isRectAreaLight){const G=e.get(A);G.color.copy(O).multiplyScalar(H),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=G,g++}else if(A.isPointLight){const G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){const J=A.shadow,V=t.get(A);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[_]=V,n.pointShadowMap[_]=Y,n.pointShadowMatrix[_]=A.shadow.matrix,T++}n.point[_]=G,_++}else if(A.isHemisphereLight){const G=e.get(A);G.skyColor.copy(A.color).multiplyScalar(H),G.groundColor.copy(A.groundColor).multiplyScalar(H),n.hemi[f]=G,f++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const P=n.hash;(P.directionalLength!==m||P.pointLength!==_||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==f||P.numDirectionalShadows!==w||P.numPointShadows!==T||P.numSpotShadows!==p||P.numSpotMaps!==v||P.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=p,n.spotShadowMap.length=p,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=p+v-M,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=R,P.directionalLength=m,P.pointLength=_,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=f,P.numDirectionalShadows=w,P.numPointShadows=T,P.numSpotShadows=p,P.numSpotMaps=v,P.numLightProbes=R,n.version=F0++)}function l(c,d){let u=0,h=0,m=0,_=0,x=0;const g=d.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){const T=c[f];if(T.isDirectionalLight){const p=n.directional[u];p.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),p.direction.sub(i),p.direction.transformDirection(g),u++}else if(T.isSpotLight){const p=n.spot[m];p.position.setFromMatrixPosition(T.matrixWorld),p.position.applyMatrix4(g),p.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),p.direction.sub(i),p.direction.transformDirection(g),m++}else if(T.isRectAreaLight){const p=n.rectArea[_];p.position.setFromMatrixPosition(T.matrixWorld),p.position.applyMatrix4(g),a.identity(),s.copy(T.matrixWorld),s.premultiply(g),a.extractRotation(s),p.halfWidth.set(T.width*.5,0,0),p.halfHeight.set(0,T.height*.5,0),p.halfWidth.applyMatrix4(a),p.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){const p=n.point[h];p.position.setFromMatrixPosition(T.matrixWorld),p.position.applyMatrix4(g),h++}else if(T.isHemisphereLight){const p=n.hemi[x];p.direction.setFromMatrixPosition(T.matrixWorld),p.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function bl(r){const e=new k0(r),t=[],n=[];function i(d){c.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function B0(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new bl(r),e.set(i,[o])):s>=a.length?(o=new bl(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H0=`uniform sampler2D shadow_pass;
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
}`;function V0(r,e,t){let n=new Xo;const i=new Ze,s=new Ze,a=new it,o=new Uh({depthPacking:Eu}),l=new Fh,c={},d=t.maxTextureSize,u={[On]:zt,[zt]:On,[_n]:_n},h=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:z0,fragmentShader:H0}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const _=new hn;_.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new wt(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hl;let f=this.type;this.render=function(M,R,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;const E=r.getRenderTarget(),b=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),O=r.state;O.setBlending(Qn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const H=f!==In&&this.type===In,$=f===In&&this.type!==In;for(let Y=0,G=M.length;Y<G;Y++){const J=M[Y],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const ce=V.getFrameExtents();if(i.multiply(ce),s.copy(V.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(s.x=Math.floor(d/ce.x),i.x=s.x*ce.x,V.mapSize.x=s.x),i.y>d&&(s.y=Math.floor(d/ce.y),i.y=s.y*ce.y,V.mapSize.y=s.y)),V.map===null||H===!0||$===!0){const ge=this.type!==In?{minFilter:Ut,magFilter:Ut}:{};V.map!==null&&V.map.dispose(),V.map=new yi(i.x,i.y,ge),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const de=V.getViewportCount();for(let ge=0;ge<de;ge++){const q=V.getViewport(ge);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),O.viewport(a),V.updateMatrices(J,ge),n=V.getFrustum(),p(R,P,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===In&&w(V,P),V.needsUpdate=!1}f=this.type,g.needsUpdate=!1,r.setRenderTarget(E,b,A)};function w(M,R){const P=e.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new yi(i.x,i.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(R,null,P,h,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(R,null,P,m,x,null)}function T(M,R,P,E){let b=null;const A=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)b=A;else if(b=P.isPointLight===!0?l:o,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const O=b.uuid,H=R.uuid;let $=c[O];$===void 0&&($={},c[O]=$);let Y=$[H];Y===void 0&&(Y=b.clone(),$[H]=Y,R.addEventListener("dispose",v)),b=Y}if(b.visible=R.visible,b.wireframe=R.wireframe,E===In?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=r.properties.get(b);O.light=P}return b}function p(M,R,P,E,b){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===In)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);const H=e.update(M),$=M.material;if(Array.isArray($)){const Y=H.groups;for(let G=0,J=Y.length;G<J;G++){const V=Y[G],ce=$[V.materialIndex];if(ce&&ce.visible){const de=T(M,ce,E,b);M.onBeforeShadow(r,M,R,P,H,de,V),r.renderBufferDirect(P,null,H,de,M,V),M.onAfterShadow(r,M,R,P,H,de,V)}}}else if($.visible){const Y=T(M,$,E,b);M.onBeforeShadow(r,M,R,P,H,Y,null),r.renderBufferDirect(P,null,H,Y,M,null),M.onAfterShadow(r,M,R,P,H,Y,null)}}const O=M.children;for(let H=0,$=O.length;H<$;H++)p(O[H],R,P,E,b)}function v(M){M.target.removeEventListener("dispose",v);for(const P in c){const E=c[P],b=M.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}const G0={[Na]:Ua,[Fa]:Ba,[Oa]:za,[Ki]:ka,[Ua]:Na,[Ba]:Fa,[za]:Oa,[ka]:Ki};function W0(r,e){function t(){let N=!1;const le=new it;let me=null;const Ee=new it(0,0,0,0);return{setMask:function(ie){me!==ie&&!N&&(r.colorMask(ie,ie,ie,ie),me=ie)},setLocked:function(ie){N=ie},setClear:function(ie,Q,Ie,Ve,ut){ut===!0&&(ie*=Ve,Q*=Ve,Ie*=Ve),le.set(ie,Q,Ie,Ve),Ee.equals(le)===!1&&(r.clearColor(ie,Q,Ie,Ve),Ee.copy(le))},reset:function(){N=!1,me=null,Ee.set(-1,0,0,0)}}}function n(){let N=!1,le=!1,me=null,Ee=null,ie=null;return{setReversed:function(Q){if(le!==Q){const Ie=e.get("EXT_clip_control");Q?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),le=Q;const Ve=ie;ie=null,this.setClear(Ve)}},getReversed:function(){return le},setTest:function(Q){Q?D(r.DEPTH_TEST):U(r.DEPTH_TEST)},setMask:function(Q){me!==Q&&!N&&(r.depthMask(Q),me=Q)},setFunc:function(Q){if(le&&(Q=G0[Q]),Ee!==Q){switch(Q){case Na:r.depthFunc(r.NEVER);break;case Ua:r.depthFunc(r.ALWAYS);break;case Fa:r.depthFunc(r.LESS);break;case Ki:r.depthFunc(r.LEQUAL);break;case Oa:r.depthFunc(r.EQUAL);break;case ka:r.depthFunc(r.GEQUAL);break;case Ba:r.depthFunc(r.GREATER);break;case za:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ee=Q}},setLocked:function(Q){N=Q},setClear:function(Q){ie!==Q&&(le&&(Q=1-Q),r.clearDepth(Q),ie=Q)},reset:function(){N=!1,me=null,Ee=null,ie=null,le=!1}}}function i(){let N=!1,le=null,me=null,Ee=null,ie=null,Q=null,Ie=null,Ve=null,ut=null;return{setTest:function(rt){N||(rt?D(r.STENCIL_TEST):U(r.STENCIL_TEST))},setMask:function(rt){le!==rt&&!N&&(r.stencilMask(rt),le=rt)},setFunc:function(rt,Mn,pn){(me!==rt||Ee!==Mn||ie!==pn)&&(r.stencilFunc(rt,Mn,pn),me=rt,Ee=Mn,ie=pn)},setOp:function(rt,Mn,pn){(Q!==rt||Ie!==Mn||Ve!==pn)&&(r.stencilOp(rt,Mn,pn),Q=rt,Ie=Mn,Ve=pn)},setLocked:function(rt){N=rt},setClear:function(rt){ut!==rt&&(r.clearStencil(rt),ut=rt)},reset:function(){N=!1,le=null,me=null,Ee=null,ie=null,Q=null,Ie=null,Ve=null,ut=null}}}const s=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let d={},u={},h=new WeakMap,m=[],_=null,x=!1,g=null,f=null,w=null,T=null,p=null,v=null,M=null,R=new He(0,0,0),P=0,E=!1,b=null,A=null,O=null,H=null,$=null;const Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=J>=2);let ce=null,de={};const ge=r.getParameter(r.SCISSOR_BOX),q=r.getParameter(r.VIEWPORT),Ae=new it().fromArray(ge),Ne=new it().fromArray(q);function Le(N,le,me,Ee){const ie=new Uint8Array(4),Q=r.createTexture();r.bindTexture(N,Q),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ie=0;Ie<me;Ie++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(le,0,r.RGBA,1,1,Ee,0,r.RGBA,r.UNSIGNED_BYTE,ie):r.texImage2D(le+Ie,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ie);return Q}const L={};L[r.TEXTURE_2D]=Le(r.TEXTURE_2D,r.TEXTURE_2D,1),L[r.TEXTURE_CUBE_MAP]=Le(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[r.TEXTURE_2D_ARRAY]=Le(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),L[r.TEXTURE_3D]=Le(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),D(r.DEPTH_TEST),a.setFunc(Ki),be(!1),he(ac),D(r.CULL_FACE),Oe(Qn);function D(N){d[N]!==!0&&(r.enable(N),d[N]=!0)}function U(N){d[N]!==!1&&(r.disable(N),d[N]=!1)}function ne(N,le){return u[N]!==le?(r.bindFramebuffer(N,le),u[N]=le,N===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=le),N===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=le),!0):!1}function Z(N,le){let me=m,Ee=!1;if(N){me=h.get(le),me===void 0&&(me=[],h.set(le,me));const ie=N.textures;if(me.length!==ie.length||me[0]!==r.COLOR_ATTACHMENT0){for(let Q=0,Ie=ie.length;Q<Ie;Q++)me[Q]=r.COLOR_ATTACHMENT0+Q;me.length=ie.length,Ee=!0}}else me[0]!==r.BACK&&(me[0]=r.BACK,Ee=!0);Ee&&r.drawBuffers(me)}function ue(N){return _!==N?(r.useProgram(N),_=N,!0):!1}const Fe={[gi]:r.FUNC_ADD,[$d]:r.FUNC_SUBTRACT,[qd]:r.FUNC_REVERSE_SUBTRACT};Fe[Yd]=r.MIN,Fe[jd]=r.MAX;const I={[Kd]:r.ZERO,[Zd]:r.ONE,[Jd]:r.SRC_COLOR,[Pa]:r.SRC_ALPHA,[ru]:r.SRC_ALPHA_SATURATE,[nu]:r.DST_COLOR,[eu]:r.DST_ALPHA,[Qd]:r.ONE_MINUS_SRC_COLOR,[Da]:r.ONE_MINUS_SRC_ALPHA,[iu]:r.ONE_MINUS_DST_COLOR,[tu]:r.ONE_MINUS_DST_ALPHA,[su]:r.CONSTANT_COLOR,[au]:r.ONE_MINUS_CONSTANT_COLOR,[ou]:r.CONSTANT_ALPHA,[cu]:r.ONE_MINUS_CONSTANT_ALPHA};function Oe(N,le,me,Ee,ie,Q,Ie,Ve,ut,rt){if(N===Qn){x===!0&&(U(r.BLEND),x=!1);return}if(x===!1&&(D(r.BLEND),x=!0),N!==Xd){if(N!==g||rt!==E){if((f!==gi||p!==gi)&&(r.blendEquation(r.FUNC_ADD),f=gi,p=gi),rt)switch(N){case qi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case oc:r.blendFunc(r.ONE,r.ONE);break;case cc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case lc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case qi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case oc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case cc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,T=null,v=null,M=null,R.set(0,0,0),P=0,g=N,E=rt}return}ie=ie||le,Q=Q||me,Ie=Ie||Ee,(le!==f||ie!==p)&&(r.blendEquationSeparate(Fe[le],Fe[ie]),f=le,p=ie),(me!==w||Ee!==T||Q!==v||Ie!==M)&&(r.blendFuncSeparate(I[me],I[Ee],I[Q],I[Ie]),w=me,T=Ee,v=Q,M=Ie),(Ve.equals(R)===!1||ut!==P)&&(r.blendColor(Ve.r,Ve.g,Ve.b,ut),R.copy(Ve),P=ut),g=N,E=!1}function se(N,le){N.side===_n?U(r.CULL_FACE):D(r.CULL_FACE);let me=N.side===zt;le&&(me=!me),be(me),N.blending===qi&&N.transparent===!1?Oe(Qn):Oe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const Ee=N.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),pe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?D(r.SAMPLE_ALPHA_TO_COVERAGE):U(r.SAMPLE_ALPHA_TO_COVERAGE)}function be(N){b!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),b=N)}function he(N){N!==Gd?(D(r.CULL_FACE),N!==A&&(N===ac?r.cullFace(r.BACK):N===Wd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):U(r.CULL_FACE),A=N}function Ye(N){N!==O&&(G&&r.lineWidth(N),O=N)}function pe(N,le,me){N?(D(r.POLYGON_OFFSET_FILL),(H!==le||$!==me)&&(r.polygonOffset(le,me),H=le,$=me)):U(r.POLYGON_OFFSET_FILL)}function Pe(N){N?D(r.SCISSOR_TEST):U(r.SCISSOR_TEST)}function Xe(N){N===void 0&&(N=r.TEXTURE0+Y-1),ce!==N&&(r.activeTexture(N),ce=N)}function tt(N,le,me){me===void 0&&(ce===null?me=r.TEXTURE0+Y-1:me=ce);let Ee=de[me];Ee===void 0&&(Ee={type:void 0,texture:void 0},de[me]=Ee),(Ee.type!==N||Ee.texture!==le)&&(ce!==me&&(r.activeTexture(me),ce=me),r.bindTexture(N,le||L[N]),Ee.type=N,Ee.texture=le)}function C(){const N=de[ce];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function y(){try{r.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{r.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{r.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{r.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{r.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{r.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{r.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{r.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{r.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{r.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(N){Ae.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),Ae.copy(N))}function oe(N){Ne.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),Ne.copy(N))}function ve(N,le){let me=c.get(le);me===void 0&&(me=new WeakMap,c.set(le,me));let Ee=me.get(N);Ee===void 0&&(Ee=r.getUniformBlockIndex(le,N.name),me.set(N,Ee))}function fe(N,le){const Ee=c.get(le).get(N);l.get(le)!==Ee&&(r.uniformBlockBinding(le,Ee,N.__bindingPointIndex),l.set(le,Ee))}function ze(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),d={},ce=null,de={},u={},h=new WeakMap,m=[],_=null,x=!1,g=null,f=null,w=null,T=null,p=null,v=null,M=null,R=new He(0,0,0),P=0,E=!1,b=null,A=null,O=null,H=null,$=null,Ae.set(0,0,r.canvas.width,r.canvas.height),Ne.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:D,disable:U,bindFramebuffer:ne,drawBuffers:Z,useProgram:ue,setBlending:Oe,setMaterial:se,setFlipSided:be,setCullFace:he,setLineWidth:Ye,setPolygonOffset:pe,setScissorTest:Pe,activeTexture:Xe,bindTexture:tt,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:z,texImage2D:we,texImage3D:te,updateUBOMapping:ve,uniformBlockBinding:fe,texStorage2D:ae,texStorage3D:Re,texSubImage2D:K,texSubImage3D:ee,compressedTexSubImage2D:j,compressedTexSubImage3D:Te,scissor:_e,viewport:oe,reset:ze}}function X0(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,d=new WeakMap;let u;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,y){return m?new OffscreenCanvas(C,y):Or("canvas")}function x(C,y,z){let K=1;const ee=tt(C);if((ee.width>z||ee.height>z)&&(K=z/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const j=Math.floor(K*ee.width),Te=Math.floor(K*ee.height);u===void 0&&(u=_(j,Te));const ae=y?_(j,Te):u;return ae.width=j,ae.height=Te,ae.getContext("2d").drawImage(C,0,0,j,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+j+"x"+Te+")."),ae}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function g(C){return C.generateMipmaps}function f(C){r.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(C,y,z,K,ee=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=y;if(y===r.RED&&(z===r.FLOAT&&(j=r.R32F),z===r.HALF_FLOAT&&(j=r.R16F),z===r.UNSIGNED_BYTE&&(j=r.R8)),y===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.R8UI),z===r.UNSIGNED_SHORT&&(j=r.R16UI),z===r.UNSIGNED_INT&&(j=r.R32UI),z===r.BYTE&&(j=r.R8I),z===r.SHORT&&(j=r.R16I),z===r.INT&&(j=r.R32I)),y===r.RG&&(z===r.FLOAT&&(j=r.RG32F),z===r.HALF_FLOAT&&(j=r.RG16F),z===r.UNSIGNED_BYTE&&(j=r.RG8)),y===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RG8UI),z===r.UNSIGNED_SHORT&&(j=r.RG16UI),z===r.UNSIGNED_INT&&(j=r.RG32UI),z===r.BYTE&&(j=r.RG8I),z===r.SHORT&&(j=r.RG16I),z===r.INT&&(j=r.RG32I)),y===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RGB8UI),z===r.UNSIGNED_SHORT&&(j=r.RGB16UI),z===r.UNSIGNED_INT&&(j=r.RGB32UI),z===r.BYTE&&(j=r.RGB8I),z===r.SHORT&&(j=r.RGB16I),z===r.INT&&(j=r.RGB32I)),y===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),z===r.UNSIGNED_INT&&(j=r.RGBA32UI),z===r.BYTE&&(j=r.RGBA8I),z===r.SHORT&&(j=r.RGBA16I),z===r.INT&&(j=r.RGBA32I)),y===r.RGB&&(z===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),z===r.UNSIGNED_INT_10F_11F_11F_REV&&(j=r.R11F_G11F_B10F)),y===r.RGBA){const Te=ee?Ps:et.getTransfer(K);z===r.FLOAT&&(j=r.RGBA32F),z===r.HALF_FLOAT&&(j=r.RGBA16F),z===r.UNSIGNED_BYTE&&(j=Te===lt?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function p(C,y){let z;return C?y===null||y===vi||y===Pr?z=r.DEPTH24_STENCIL8:y===cn?z=r.DEPTH32F_STENCIL8:y===Lr&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===vi||y===Pr?z=r.DEPTH_COMPONENT24:y===cn?z=r.DEPTH_COMPONENT32F:y===Lr&&(z=r.DEPTH_COMPONENT16),z}function v(C,y){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ut&&C.minFilter!==Nt?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function M(C){const y=C.target;y.removeEventListener("dispose",M),P(y),y.isVideoTexture&&d.delete(y)}function R(C){const y=C.target;y.removeEventListener("dispose",R),b(y)}function P(C){const y=n.get(C);if(y.__webglInit===void 0)return;const z=C.source,K=h.get(z);if(K){const ee=K[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(C),Object.keys(K).length===0&&h.delete(z)}n.remove(C)}function E(C){const y=n.get(C);r.deleteTexture(y.__webglTexture);const z=C.source,K=h.get(z);delete K[y.__cacheKey],a.memory.textures--}function b(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let ee=0;ee<y.__webglFramebuffer[K].length;ee++)r.deleteFramebuffer(y.__webglFramebuffer[K][ee]);else r.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)r.deleteFramebuffer(y.__webglFramebuffer[K]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const z=C.textures;for(let K=0,ee=z.length;K<ee;K++){const j=n.get(z[K]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(z[K])}n.remove(C)}let A=0;function O(){A=0}function H(){const C=A;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),A+=1,C}function $(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function Y(C,y){const z=n.get(C);if(C.isVideoTexture&&Pe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(z,C,y);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+y)}function G(C,y){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){L(z,C,y);return}t.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+y)}function J(C,y){const z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){L(z,C,y);return}t.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+y)}function V(C,y){const z=n.get(C);if(C.version>0&&z.__version!==C.version){D(z,C,y);return}t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+y)}const ce={[Qi]:r.REPEAT,[Jn]:r.CLAMP_TO_EDGE,[Is]:r.MIRRORED_REPEAT},de={[Ut]:r.NEAREST,[Xl]:r.NEAREST_MIPMAP_NEAREST,[Tr]:r.NEAREST_MIPMAP_LINEAR,[Nt]:r.LINEAR,[Es]:r.LINEAR_MIPMAP_NEAREST,[Dn]:r.LINEAR_MIPMAP_LINEAR},ge={[wu]:r.NEVER,[Pu]:r.ALWAYS,[Au]:r.LESS,[nd]:r.LEQUAL,[Ru]:r.EQUAL,[Lu]:r.GEQUAL,[Cu]:r.GREATER,[Iu]:r.NOTEQUAL};function q(C,y){if(y.type===cn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Nt||y.magFilter===Es||y.magFilter===Tr||y.magFilter===Dn||y.minFilter===Nt||y.minFilter===Es||y.minFilter===Tr||y.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,ce[y.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,ce[y.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,ce[y.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,de[y.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,de[y.minFilter]),y.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,ge[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ut||y.minFilter!==Tr&&y.minFilter!==Dn||y.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ae(C,y){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",M));const K=y.source;let ee=h.get(K);ee===void 0&&(ee={},h.set(K,ee));const j=$(y);if(j!==C.__cacheKey){ee[j]===void 0&&(ee[j]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ee[j].usedTimes++;const Te=ee[C.__cacheKey];Te!==void 0&&(ee[C.__cacheKey].usedTimes--,Te.usedTimes===0&&E(y)),C.__cacheKey=j,C.__webglTexture=ee[j].texture}return z}function Ne(C,y,z){return Math.floor(Math.floor(C/z)/y)}function Le(C,y,z,K){const j=C.updateRanges;if(j.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,z,K,y.data);else{j.sort((te,_e)=>te.start-_e.start);let Te=0;for(let te=1;te<j.length;te++){const _e=j[Te],oe=j[te],ve=_e.start+_e.count,fe=Ne(oe.start,y.width,4),ze=Ne(_e.start,y.width,4);oe.start<=ve+1&&fe===ze&&Ne(oe.start+oe.count-1,y.width,4)===fe?_e.count=Math.max(_e.count,oe.start+oe.count-_e.start):(++Te,j[Te]=oe)}j.length=Te+1;const ae=r.getParameter(r.UNPACK_ROW_LENGTH),Re=r.getParameter(r.UNPACK_SKIP_PIXELS),we=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let te=0,_e=j.length;te<_e;te++){const oe=j[te],ve=Math.floor(oe.start/4),fe=Math.ceil(oe.count/4),ze=ve%y.width,N=Math.floor(ve/y.width),le=fe,me=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,ze),r.pixelStorei(r.UNPACK_SKIP_ROWS,N),t.texSubImage2D(r.TEXTURE_2D,0,ze,N,le,me,z,K,y.data)}C.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ae),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Re),r.pixelStorei(r.UNPACK_SKIP_ROWS,we)}}function L(C,y,z){let K=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=r.TEXTURE_3D);const ee=Ae(C,y),j=y.source;t.bindTexture(K,C.__webglTexture,r.TEXTURE0+z);const Te=n.get(j);if(j.version!==Te.__version||ee===!0){t.activeTexture(r.TEXTURE0+z);const ae=et.getPrimaries(et.workingColorSpace),Re=y.colorSpace===Kn?null:et.getPrimaries(y.colorSpace),we=y.colorSpace===Kn||ae===Re?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let te=x(y.image,!1,i.maxTextureSize);te=Xe(y,te);const _e=s.convert(y.format,y.colorSpace),oe=s.convert(y.type);let ve=T(y.internalFormat,_e,oe,y.colorSpace,y.isVideoTexture);q(K,y);let fe;const ze=y.mipmaps,N=y.isVideoTexture!==!0,le=Te.__version===void 0||ee===!0,me=j.dataReady,Ee=v(y,te);if(y.isDepthTexture)ve=p(y.format===Nr,y.type),le&&(N?t.texStorage2D(r.TEXTURE_2D,1,ve,te.width,te.height):t.texImage2D(r.TEXTURE_2D,0,ve,te.width,te.height,0,_e,oe,null));else if(y.isDataTexture)if(ze.length>0){N&&le&&t.texStorage2D(r.TEXTURE_2D,Ee,ve,ze[0].width,ze[0].height);for(let ie=0,Q=ze.length;ie<Q;ie++)fe=ze[ie],N?me&&t.texSubImage2D(r.TEXTURE_2D,ie,0,0,fe.width,fe.height,_e,oe,fe.data):t.texImage2D(r.TEXTURE_2D,ie,ve,fe.width,fe.height,0,_e,oe,fe.data);y.generateMipmaps=!1}else N?(le&&t.texStorage2D(r.TEXTURE_2D,Ee,ve,te.width,te.height),me&&Le(y,te,_e,oe)):t.texImage2D(r.TEXTURE_2D,0,ve,te.width,te.height,0,_e,oe,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){N&&le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ee,ve,ze[0].width,ze[0].height,te.depth);for(let ie=0,Q=ze.length;ie<Q;ie++)if(fe=ze[ie],y.format!==Qt)if(_e!==null)if(N){if(me)if(y.layerUpdates.size>0){const Ie=Zc(fe.width,fe.height,y.format,y.type);for(const Ve of y.layerUpdates){const ut=fe.data.subarray(Ve*Ie/fe.data.BYTES_PER_ELEMENT,(Ve+1)*Ie/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ie,0,0,Ve,fe.width,fe.height,1,_e,ut)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ie,0,0,0,fe.width,fe.height,te.depth,_e,fe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ie,ve,fe.width,fe.height,te.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?me&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ie,0,0,0,fe.width,fe.height,te.depth,_e,oe,fe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ie,ve,fe.width,fe.height,te.depth,0,_e,oe,fe.data)}else{N&&le&&t.texStorage2D(r.TEXTURE_2D,Ee,ve,ze[0].width,ze[0].height);for(let ie=0,Q=ze.length;ie<Q;ie++)fe=ze[ie],y.format!==Qt?_e!==null?N?me&&t.compressedTexSubImage2D(r.TEXTURE_2D,ie,0,0,fe.width,fe.height,_e,fe.data):t.compressedTexImage2D(r.TEXTURE_2D,ie,ve,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?me&&t.texSubImage2D(r.TEXTURE_2D,ie,0,0,fe.width,fe.height,_e,oe,fe.data):t.texImage2D(r.TEXTURE_2D,ie,ve,fe.width,fe.height,0,_e,oe,fe.data)}else if(y.isDataArrayTexture)if(N){if(le&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ee,ve,te.width,te.height,te.depth),me)if(y.layerUpdates.size>0){const ie=Zc(te.width,te.height,y.format,y.type);for(const Q of y.layerUpdates){const Ie=te.data.subarray(Q*ie/te.data.BYTES_PER_ELEMENT,(Q+1)*ie/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,te.width,te.height,1,_e,oe,Ie)}y.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,_e,oe,te.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ve,te.width,te.height,te.depth,0,_e,oe,te.data);else if(y.isData3DTexture)N?(le&&t.texStorage3D(r.TEXTURE_3D,Ee,ve,te.width,te.height,te.depth),me&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,_e,oe,te.data)):t.texImage3D(r.TEXTURE_3D,0,ve,te.width,te.height,te.depth,0,_e,oe,te.data);else if(y.isFramebufferTexture){if(le)if(N)t.texStorage2D(r.TEXTURE_2D,Ee,ve,te.width,te.height);else{let ie=te.width,Q=te.height;for(let Ie=0;Ie<Ee;Ie++)t.texImage2D(r.TEXTURE_2D,Ie,ve,ie,Q,0,_e,oe,null),ie>>=1,Q>>=1}}else if(ze.length>0){if(N&&le){const ie=tt(ze[0]);t.texStorage2D(r.TEXTURE_2D,Ee,ve,ie.width,ie.height)}for(let ie=0,Q=ze.length;ie<Q;ie++)fe=ze[ie],N?me&&t.texSubImage2D(r.TEXTURE_2D,ie,0,0,_e,oe,fe):t.texImage2D(r.TEXTURE_2D,ie,ve,_e,oe,fe);y.generateMipmaps=!1}else if(N){if(le){const ie=tt(te);t.texStorage2D(r.TEXTURE_2D,Ee,ve,ie.width,ie.height)}me&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,_e,oe,te)}else t.texImage2D(r.TEXTURE_2D,0,ve,_e,oe,te);g(y)&&f(K),Te.__version=j.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function D(C,y,z){if(y.image.length!==6)return;const K=Ae(C,y),ee=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+z);const j=n.get(ee);if(ee.version!==j.__version||K===!0){t.activeTexture(r.TEXTURE0+z);const Te=et.getPrimaries(et.workingColorSpace),ae=y.colorSpace===Kn?null:et.getPrimaries(y.colorSpace),Re=y.colorSpace===Kn||Te===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const we=y.isCompressedTexture||y.image[0].isCompressedTexture,te=y.image[0]&&y.image[0].isDataTexture,_e=[];for(let Q=0;Q<6;Q++)!we&&!te?_e[Q]=x(y.image[Q],!0,i.maxCubemapSize):_e[Q]=te?y.image[Q].image:y.image[Q],_e[Q]=Xe(y,_e[Q]);const oe=_e[0],ve=s.convert(y.format,y.colorSpace),fe=s.convert(y.type),ze=T(y.internalFormat,ve,fe,y.colorSpace),N=y.isVideoTexture!==!0,le=j.__version===void 0||K===!0,me=ee.dataReady;let Ee=v(y,oe);q(r.TEXTURE_CUBE_MAP,y);let ie;if(we){N&&le&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ee,ze,oe.width,oe.height);for(let Q=0;Q<6;Q++){ie=_e[Q].mipmaps;for(let Ie=0;Ie<ie.length;Ie++){const Ve=ie[Ie];y.format!==Qt?ve!==null?N?me&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie,0,0,Ve.width,Ve.height,ve,Ve.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie,ze,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie,0,0,Ve.width,Ve.height,ve,fe,Ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie,ze,Ve.width,Ve.height,0,ve,fe,Ve.data)}}}else{if(ie=y.mipmaps,N&&le){ie.length>0&&Ee++;const Q=tt(_e[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ee,ze,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(te){N?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_e[Q].width,_e[Q].height,ve,fe,_e[Q].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ze,_e[Q].width,_e[Q].height,0,ve,fe,_e[Q].data);for(let Ie=0;Ie<ie.length;Ie++){const ut=ie[Ie].image[Q].image;N?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie+1,0,0,ut.width,ut.height,ve,fe,ut.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie+1,ze,ut.width,ut.height,0,ve,fe,ut.data)}}else{N?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ve,fe,_e[Q]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ze,ve,fe,_e[Q]);for(let Ie=0;Ie<ie.length;Ie++){const Ve=ie[Ie];N?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie+1,0,0,ve,fe,Ve.image[Q]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ie+1,ze,ve,fe,Ve.image[Q])}}}g(y)&&f(r.TEXTURE_CUBE_MAP),j.__version=ee.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function U(C,y,z,K,ee,j){const Te=s.convert(z.format,z.colorSpace),ae=s.convert(z.type),Re=T(z.internalFormat,Te,ae,z.colorSpace),we=n.get(y),te=n.get(z);if(te.__renderTarget=y,!we.__hasExternalTextures){const _e=Math.max(1,y.width>>j),oe=Math.max(1,y.height>>j);ee===r.TEXTURE_3D||ee===r.TEXTURE_2D_ARRAY?t.texImage3D(ee,j,Re,_e,oe,y.depth,0,Te,ae,null):t.texImage2D(ee,j,Re,_e,oe,0,Te,ae,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),pe(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,ee,te.__webglTexture,0,Ye(y)):(ee===r.TEXTURE_2D||ee>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,ee,te.__webglTexture,j),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ne(C,y,z){if(r.bindRenderbuffer(r.RENDERBUFFER,C),y.depthBuffer){const K=y.depthTexture,ee=K&&K.isDepthTexture?K.type:null,j=p(y.stencilBuffer,ee),Te=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ae=Ye(y);pe(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ae,j,y.width,y.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,j,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,j,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Te,r.RENDERBUFFER,C)}else{const K=y.textures;for(let ee=0;ee<K.length;ee++){const j=K[ee],Te=s.convert(j.format,j.colorSpace),ae=s.convert(j.type),Re=T(j.internalFormat,Te,ae,j.colorSpace),we=Ye(y);z&&pe(y)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,we,Re,y.width,y.height):pe(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,we,Re,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,Re,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Z(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Y(y.depthTexture,0);const ee=K.__webglTexture,j=Ye(y);if(y.depthTexture.format===Dr)pe(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0);else if(y.depthTexture.format===Nr)pe(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ue(C){const y=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){const ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=K}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const K=C.texture.mipmaps;K&&K.length>0?Z(y.__webglFramebuffer[0],C):Z(y.__webglFramebuffer,C)}else if(z){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=r.createRenderbuffer(),ne(y.__webglDepthbuffer[K],C,!1);else{const ee=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,j)}}else{const K=C.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),ne(y.__webglDepthbuffer,C,!1);else{const ee=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,j)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Fe(C,y,z){const K=n.get(C);y!==void 0&&U(K.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&ue(C)}function I(C){const y=C.texture,z=n.get(C),K=n.get(y);C.addEventListener("dispose",R);const ee=C.textures,j=C.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=y.version,a.memory.textures++),j){z.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[ae]=[];for(let Re=0;Re<y.mipmaps.length;Re++)z.__webglFramebuffer[ae][Re]=r.createFramebuffer()}else z.__webglFramebuffer[ae]=r.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let ae=0;ae<y.mipmaps.length;ae++)z.__webglFramebuffer[ae]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(Te)for(let ae=0,Re=ee.length;ae<Re;ae++){const we=n.get(ee[ae]);we.__webglTexture===void 0&&(we.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&pe(C)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ae=0;ae<ee.length;ae++){const Re=ee[ae];z.__webglColorRenderbuffer[ae]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[ae]);const we=s.convert(Re.format,Re.colorSpace),te=s.convert(Re.type),_e=T(Re.internalFormat,we,te,Re.colorSpace,C.isXRRenderTarget===!0),oe=Ye(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,oe,_e,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ae,r.RENDERBUFFER,z.__webglColorRenderbuffer[ae])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),ne(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){t.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),q(r.TEXTURE_CUBE_MAP,y);for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0)for(let Re=0;Re<y.mipmaps.length;Re++)U(z.__webglFramebuffer[ae][Re],C,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Re);else U(z.__webglFramebuffer[ae],C,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(y)&&f(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ae=0,Re=ee.length;ae<Re;ae++){const we=ee[ae],te=n.get(we);let _e=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_e=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(_e,te.__webglTexture),q(_e,we),U(z.__webglFramebuffer,C,we,r.COLOR_ATTACHMENT0+ae,_e,0),g(we)&&f(_e)}t.unbindTexture()}else{let ae=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ae,K.__webglTexture),q(ae,y),y.mipmaps&&y.mipmaps.length>0)for(let Re=0;Re<y.mipmaps.length;Re++)U(z.__webglFramebuffer[Re],C,y,r.COLOR_ATTACHMENT0,ae,Re);else U(z.__webglFramebuffer,C,y,r.COLOR_ATTACHMENT0,ae,0);g(y)&&f(ae),t.unbindTexture()}C.depthBuffer&&ue(C)}function Oe(C){const y=C.textures;for(let z=0,K=y.length;z<K;z++){const ee=y[z];if(g(ee)){const j=w(C),Te=n.get(ee).__webglTexture;t.bindTexture(j,Te),f(j),t.unbindTexture()}}}const se=[],be=[];function he(C){if(C.samples>0){if(pe(C)===!1){const y=C.textures,z=C.width,K=C.height;let ee=r.COLOR_BUFFER_BIT;const j=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Te=n.get(C),ae=y.length>1;if(ae)for(let we=0;we<y.length;we++)t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const Re=C.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<y.length;we++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=r.STENCIL_BUFFER_BIT)),ae){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);const te=n.get(y[we]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,te,0)}r.blitFramebuffer(0,0,z,K,0,0,z,K,ee,r.NEAREST),l===!0&&(se.length=0,be.length=0,se.push(r.COLOR_ATTACHMENT0+we),C.depthBuffer&&C.resolveDepthBuffer===!1&&(se.push(j),be.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,be)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ae)for(let we=0;we<y.length;we++){t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);const te=n.get(y[we]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.TEXTURE_2D,te,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function Ye(C){return Math.min(i.maxSamples,C.samples)}function pe(C){const y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pe(C){const y=a.render.frame;d.get(C)!==y&&(d.set(C,y),C.update())}function Xe(C,y){const z=C.colorSpace,K=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Ot&&z!==Kn&&(et.getTransfer(z)===lt?(K!==Qt||ee!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}function tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Fe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=U,this.useMultisampledRTT=pe}function $0(r,e){function t(n,i=Kn){let s;const a=et.getTransfer(i);if(n===vn)return r.UNSIGNED_BYTE;if(n===Po)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return r.BYTE;if(n===ql)return r.SHORT;if(n===Lr)return r.UNSIGNED_SHORT;if(n===Lo)return r.INT;if(n===vi)return r.UNSIGNED_INT;if(n===cn)return r.FLOAT;if(n===Hr)return r.HALF_FLOAT;if(n===Kl)return r.ALPHA;if(n===Zl)return r.RGB;if(n===Qt)return r.RGBA;if(n===Dr)return r.DEPTH_COMPONENT;if(n===Nr)return r.DEPTH_STENCIL;if(n===No)return r.RED;if(n===Uo)return r.RED_INTEGER;if(n===Jl)return r.RG;if(n===Fo)return r.RG_INTEGER;if(n===Oo)return r.RGBA_INTEGER;if(n===Ts||n===ws||n===As||n===Rs)if(a===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ts)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===As)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ts)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ws)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===As)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Wa||n===Xa||n===$a)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ga)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===ja)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===qa||n===Ya)return a===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ja)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ka||n===Za||n===Ja||n===Qa||n===eo||n===to||n===no||n===io||n===ro||n===so||n===ao||n===oo||n===co||n===lo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ka)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eo)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===to)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===no)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===io)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ro)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===so)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ao)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oo)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===co)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uo||n===ho||n===fo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===uo)return a===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===po||n===mo||n===go||n===_o)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===po)return s.COMPRESSED_RED_RGTC1_EXT;if(n===mo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===go)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y0=`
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

}`;class j0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new gd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new un({vertexShader:q0,fragmentShader:Y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class K0 extends bi{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,m=null,_=null;const x=typeof XRWebGLBinding<"u",g=new j0,f={},w=t.getContextAttributes();let T=null,p=null;const v=[],M=[],R=new Ze;let P=null;const E=new Dt;E.viewport=new it;const b=new Dt;b.viewport=new it;const A=[E,b],O=new rf;let H=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let D=v[L];return D===void 0&&(D=new la,v[L]=D),D.getTargetRaySpace()},this.getControllerGrip=function(L){let D=v[L];return D===void 0&&(D=new la,v[L]=D),D.getGripSpace()},this.getHand=function(L){let D=v[L];return D===void 0&&(D=new la,v[L]=D),D.getHandSpace()};function Y(L){const D=M.indexOf(L.inputSource);if(D===-1)return;const U=v[D];U!==void 0&&(U.update(L.inputSource,L.frame,c||a),U.dispatchEvent({type:L.type,data:L.inputSource}))}function G(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",J);for(let L=0;L<v.length;L++){const D=M[L];D!==null&&(M[L]=null,v[L].disconnect(D))}H=null,$=null,g.reset();for(const L in f)delete f[L];e.setRenderTarget(T),m=null,h=null,u=null,i=null,p=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){s=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(L){if(i=L,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",G),i.addEventListener("inputsourceschange",J),w.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let U=null,ne=null,Z=null;w.depth&&(Z=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,U=w.stencil?Nr:Dr,ne=w.stencil?Pr:vi);const ue={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(ue),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),p=new yi(h.textureWidth,h.textureHeight,{format:Qt,type:vn,depthTexture:new md(h.textureWidth,h.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const U={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(i,t,U),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),p=new yi(m.framebufferWidth,m.framebufferHeight,{format:Qt,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Le.setContext(i),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(L){for(let D=0;D<L.removed.length;D++){const U=L.removed[D],ne=M.indexOf(U);ne>=0&&(M[ne]=null,v[ne].disconnect(U))}for(let D=0;D<L.added.length;D++){const U=L.added[D];let ne=M.indexOf(U);if(ne===-1){for(let ue=0;ue<v.length;ue++)if(ue>=M.length){M.push(U),ne=ue;break}else if(M[ue]===null){M[ue]=U,ne=ue;break}if(ne===-1)break}const Z=v[ne];Z&&Z.connect(U)}}const V=new F,ce=new F;function de(L,D,U){V.setFromMatrixPosition(D.matrixWorld),ce.setFromMatrixPosition(U.matrixWorld);const ne=V.distanceTo(ce),Z=D.projectionMatrix.elements,ue=U.projectionMatrix.elements,Fe=Z[14]/(Z[10]-1),I=Z[14]/(Z[10]+1),Oe=(Z[9]+1)/Z[5],se=(Z[9]-1)/Z[5],be=(Z[8]-1)/Z[0],he=(ue[8]+1)/ue[0],Ye=Fe*be,pe=Fe*he,Pe=ne/(-be+he),Xe=Pe*-be;if(D.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Xe),L.translateZ(Pe),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),Z[10]===-1)L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{const tt=Fe+Pe,C=I+Pe,y=Ye-Xe,z=pe+(ne-Xe),K=Oe*I/C*tt,ee=se*I/C*tt;L.projectionMatrix.makePerspective(y,z,K,ee,tt,C),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function ge(L,D){D===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(D.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(i===null)return;let D=L.near,U=L.far;g.texture!==null&&(g.depthNear>0&&(D=g.depthNear),g.depthFar>0&&(U=g.depthFar)),O.near=b.near=E.near=D,O.far=b.far=E.far=U,(H!==O.near||$!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,$=O.far),O.layers.mask=L.layers.mask|6,E.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;const ne=L.parent,Z=O.cameras;ge(O,ne);for(let ue=0;ue<Z.length;ue++)ge(Z[ue],ne);Z.length===2?de(O,E,b):O.projectionMatrix.copy(E.projectionMatrix),q(L,O,ne)};function q(L,D,U){U===null?L.matrix.copy(D.matrixWorld):(L.matrix.copy(U.matrixWorld),L.matrix.invert(),L.matrix.multiply(D.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=er*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(L){l=L,h!==null&&(h.fixedFoveation=L),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=L)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(L){return f[L]};let Ae=null;function Ne(L,D){if(d=D.getViewerPose(c||a),_=D,d!==null){const U=d.views;m!==null&&(e.setRenderTargetFramebuffer(p,m.framebuffer),e.setRenderTarget(p));let ne=!1;U.length!==O.cameras.length&&(O.cameras.length=0,ne=!0);for(let I=0;I<U.length;I++){const Oe=U[I];let se=null;if(m!==null)se=m.getViewport(Oe);else{const he=u.getViewSubImage(h,Oe);se=he.viewport,I===0&&(e.setRenderTargetTextures(p,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(p))}let be=A[I];be===void 0&&(be=new Dt,be.layers.enable(I),be.viewport=new it,A[I]=be),be.matrix.fromArray(Oe.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Oe.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(se.x,se.y,se.width,se.height),I===0&&(O.matrix.copy(be.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ne===!0&&O.cameras.push(be)}const Z=i.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const I=u.getDepthInformation(U[0]);I&&I.isValid&&I.texture&&g.init(I,i.renderState)}if(Z&&Z.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<U.length;I++){const Oe=U[I].camera;if(Oe){let se=f[Oe];se||(se=new gd,f[Oe]=se);const be=u.getCameraImage(Oe);se.sourceTexture=be}}}}for(let U=0;U<v.length;U++){const ne=M[U],Z=v[U];ne!==null&&Z!==void 0&&Z.update(ne,D,c||a)}Ae&&Ae(L,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),_=null}const Le=new Md;Le.setAnimationLoop(Ne),this.setAnimationLoop=function(L){Ae=L},this.dispose=function(){}}}const di=new Xt,Z0=new We;function J0(r,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,od(r)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,w,T,p){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),u(g,f)):f.isMeshPhongMaterial?(s(g,f),d(g,f)):f.isMeshStandardMaterial?(s(g,f),h(g,f),f.isMeshPhysicalMaterial&&m(g,f,p)):f.isMeshMatcapMaterial?(s(g,f),_(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),x(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,w,T):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===zt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===zt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const w=e.get(f),T=w.envMap,p=w.envMapRotation;T&&(g.envMap.value=T,di.copy(p),di.x*=-1,di.y*=-1,di.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),g.envMapRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(di)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,w,T){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*w,g.scale.value=T*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function h(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,w){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){const w=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Q0(r,e,t,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,T){const p=T.program;n.uniformBlockBinding(w,p)}function c(w,T){let p=i[w.id];p===void 0&&(_(w),p=d(w),i[w.id]=p,w.addEventListener("dispose",g));const v=T.program;n.updateUBOMapping(w,v);const M=e.render.frame;s[w.id]!==M&&(h(w),s[w.id]=M)}function d(w){const T=u();w.__bindingPointIndex=T;const p=r.createBuffer(),v=w.__size,M=w.usage;return r.bindBuffer(r.UNIFORM_BUFFER,p),r.bufferData(r.UNIFORM_BUFFER,v,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,T,p),p}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const T=i[w.id],p=w.uniforms,v=w.__cache;r.bindBuffer(r.UNIFORM_BUFFER,T);for(let M=0,R=p.length;M<R;M++){const P=Array.isArray(p[M])?p[M]:[p[M]];for(let E=0,b=P.length;E<b;E++){const A=P[E];if(m(A,M,E,v)===!0){const O=A.__offset,H=Array.isArray(A.value)?A.value:[A.value];let $=0;for(let Y=0;Y<H.length;Y++){const G=H[Y],J=x(G);typeof G=="number"||typeof G=="boolean"?(A.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,O+$,A.__data)):G.isMatrix3?(A.__data[0]=G.elements[0],A.__data[1]=G.elements[1],A.__data[2]=G.elements[2],A.__data[3]=0,A.__data[4]=G.elements[3],A.__data[5]=G.elements[4],A.__data[6]=G.elements[5],A.__data[7]=0,A.__data[8]=G.elements[6],A.__data[9]=G.elements[7],A.__data[10]=G.elements[8],A.__data[11]=0):(G.toArray(A.__data,$),$+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,A.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function m(w,T,p,v){const M=w.value,R=T+"_"+p;if(v[R]===void 0)return typeof M=="number"||typeof M=="boolean"?v[R]=M:v[R]=M.clone(),!0;{const P=v[R];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return v[R]=M,!0}else if(P.equals(M)===!1)return P.copy(M),!0}return!1}function _(w){const T=w.uniforms;let p=0;const v=16;for(let R=0,P=T.length;R<P;R++){const E=Array.isArray(T[R])?T[R]:[T[R]];for(let b=0,A=E.length;b<A;b++){const O=E[b],H=Array.isArray(O.value)?O.value:[O.value];for(let $=0,Y=H.length;$<Y;$++){const G=H[$],J=x(G),V=p%v,ce=V%J.boundary,de=V+ce;p+=ce,de!==0&&v-de<J.storage&&(p+=v-de),O.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=p,p+=J.storage}}}const M=p%v;return M>0&&(p+=v-M),w.__size=p,w.__cache={},this}function x(w){const T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function g(w){const T=w.target;T.removeEventListener("dispose",g);const p=a.indexOf(T.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[T.id]),delete i[T.id],delete s[T.id]}function f(){for(const w in i)r.deleteBuffer(i[w]);a=[],i={},s={}}return{bind:l,update:c,dispose:f}}class e_{constructor(e={}){const{canvas:t=ju(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,f=null;const w=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const p=this;let v=!1;this._outputColorSpace=Et;let M=0,R=0,P=null,E=-1,b=null;const A=new it,O=new it;let H=null;const $=new He(0);let Y=0,G=t.width,J=t.height,V=1,ce=null,de=null;const ge=new it(0,0,G,J),q=new it(0,0,G,J);let Ae=!1;const Ne=new Xo;let Le=!1,L=!1;const D=new We,U=new F,ne=new it,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function Fe(){return P===null?V:1}let I=n;function Oe(S,k){return t.getContext(S,k)}try{const S={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Io}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",ie,!1),I===null){const k="webgl2";if(I=Oe(k,S),I===null)throw Oe(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let se,be,he,Ye,pe,Pe,Xe,tt,C,y,z,K,ee,j,Te,ae,Re,we,te,_e,oe,ve,fe,ze;function N(){se=new dg(I),se.init(),ve=new $0(I,se),be=new ig(I,se,e,ve),he=new W0(I,se),be.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),Ye=new fg(I),pe=new L0,Pe=new X0(I,se,he,pe,be,ve,Ye),Xe=new sg(p),tt=new lg(p),C=new vf(I),fe=new tg(I,C),y=new ug(I,C,Ye,fe),z=new mg(I,y,C,Ye),te=new pg(I,be,Pe),ae=new rg(pe),K=new I0(p,Xe,tt,se,be,fe,ae),ee=new J0(p,pe),j=new D0,Te=new B0(se),we=new eg(p,Xe,tt,he,z,m,l),Re=new V0(p,z,be),ze=new Q0(I,Ye,be,he),_e=new ng(I,se,Ye),oe=new hg(I,se,Ye),Ye.programs=K.programs,p.capabilities=be,p.extensions=se,p.properties=pe,p.renderLists=j,p.shadowMap=Re,p.state=he,p.info=Ye}N();const le=new K0(p,I);this.xr=le,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const S=se.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=se.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(G,J,!1))},this.getSize=function(S){return S.set(G,J)},this.setSize=function(S,k,W=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,J=k,t.width=Math.floor(S*V),t.height=Math.floor(k*V),W===!0&&(t.style.width=S+"px",t.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(G*V,J*V).floor()},this.setDrawingBufferSize=function(S,k,W){G=S,J=k,V=W,t.width=Math.floor(S*W),t.height=Math.floor(k*W),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(A)},this.getViewport=function(S){return S.copy(ge)},this.setViewport=function(S,k,W,X){S.isVector4?ge.set(S.x,S.y,S.z,S.w):ge.set(S,k,W,X),he.viewport(A.copy(ge).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(q)},this.setScissor=function(S,k,W,X){S.isVector4?q.set(S.x,S.y,S.z,S.w):q.set(S,k,W,X),he.scissor(O.copy(q).multiplyScalar(V).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(S){he.setScissorTest(Ae=S)},this.setOpaqueSort=function(S){ce=S},this.setTransparentSort=function(S){de=S},this.getClearColor=function(S){return S.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,W=!0){let X=0;if(S){let B=!1;if(P!==null){const re=P.texture.format;B=re===Oo||re===Fo||re===Uo}if(B){const re=P.texture.type,ye=re===vn||re===vi||re===Lr||re===Pr||re===Po||re===Do,Ce=we.getClearColor(),Se=we.getClearAlpha(),ke=Ce.r,Be=Ce.g,De=Ce.b;ye?(_[0]=ke,_[1]=Be,_[2]=De,_[3]=Se,I.clearBufferuiv(I.COLOR,0,_)):(x[0]=ke,x[1]=Be,x[2]=De,x[3]=Se,I.clearBufferiv(I.COLOR,0,x))}else X|=I.COLOR_BUFFER_BIT}k&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),we.dispose(),j.dispose(),Te.dispose(),pe.dispose(),Xe.dispose(),tt.dispose(),z.dispose(),fe.dispose(),ze.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",pn),le.removeEventListener("sessionend",ec),ii.stop()};function me(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;const S=Ye.autoReset,k=Re.enabled,W=Re.autoUpdate,X=Re.needsUpdate,B=Re.type;N(),Ye.autoReset=S,Re.enabled=k,Re.autoUpdate=W,Re.needsUpdate=X,Re.type=B}function ie(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Q(S){const k=S.target;k.removeEventListener("dispose",Q),Ie(k)}function Ie(S){Ve(S),pe.remove(S)}function Ve(S){const k=pe.get(S).programs;k!==void 0&&(k.forEach(function(W){K.releaseProgram(W)}),S.isShaderMaterial&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,W,X,B,re){k===null&&(k=Z);const ye=B.isMesh&&B.matrixWorld.determinant()<0,Ce=Od(S,k,W,X,B);he.setMaterial(X,ye);let Se=W.index,ke=1;if(X.wireframe===!0){if(Se=y.getWireframeAttribute(W),Se===void 0)return;ke=2}const Be=W.drawRange,De=W.attributes.position;let Je=Be.start*ke,ct=(Be.start+Be.count)*ke;re!==null&&(Je=Math.max(Je,re.start*ke),ct=Math.min(ct,(re.start+re.count)*ke)),Se!==null?(Je=Math.max(Je,0),ct=Math.min(ct,Se.count)):De!=null&&(Je=Math.max(Je,0),ct=Math.min(ct,De.count));const _t=ct-Je;if(_t<0||_t===1/0)return;fe.setup(B,X,Ce,W,Se);let ft,dt=_e;if(Se!==null&&(ft=C.get(Se),dt=oe,dt.setIndex(ft)),B.isMesh)X.wireframe===!0?(he.setLineWidth(X.wireframeLinewidth*Fe()),dt.setMode(I.LINES)):dt.setMode(I.TRIANGLES);else if(B.isLine){let Ue=X.linewidth;Ue===void 0&&(Ue=1),he.setLineWidth(Ue*Fe()),B.isLineSegments?dt.setMode(I.LINES):B.isLineLoop?dt.setMode(I.LINE_LOOP):dt.setMode(I.LINE_STRIP)}else B.isPoints?dt.setMode(I.POINTS):B.isSprite&&dt.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))dt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ue=B._multiDrawStarts,mt=B._multiDrawCounts,nt=B._multiDrawCount,Ht=Se?C.get(Se).bytesPerElement:1,Mi=pe.get(X).currentProgram.getUniforms();for(let Vt=0;Vt<nt;Vt++)Mi.setValue(I,"_gl_DrawID",Vt),dt.render(Ue[Vt]/Ht,mt[Vt])}else if(B.isInstancedMesh)dt.renderInstances(Je,_t,B.count);else if(W.isInstancedBufferGeometry){const Ue=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,mt=Math.min(W.instanceCount,Ue);dt.renderInstances(Je,_t,mt)}else dt.render(Je,_t)};function ut(S,k,W){S.transparent===!0&&S.side===_n&&S.forceSinglePass===!1?(S.side=zt,S.needsUpdate=!0,qr(S,k,W),S.side=On,S.needsUpdate=!0,qr(S,k,W),S.side=_n):qr(S,k,W)}this.compile=function(S,k,W=null){W===null&&(W=S),f=Te.get(W),f.init(k),T.push(f),W.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),S!==W&&S.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const X=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const re=B.material;if(re)if(Array.isArray(re))for(let ye=0;ye<re.length;ye++){const Ce=re[ye];ut(Ce,W,B),X.add(Ce)}else ut(re,W,B),X.add(re)}),f=T.pop(),X},this.compileAsync=function(S,k,W=null){const X=this.compile(S,k,W);return new Promise(B=>{function re(){if(X.forEach(function(ye){pe.get(ye).currentProgram.isReady()&&X.delete(ye)}),X.size===0){B(S);return}setTimeout(re,10)}se.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let rt=null;function Mn(S){rt&&rt(S)}function pn(){ii.stop()}function ec(){ii.start()}const ii=new Md;ii.setAnimationLoop(Mn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(S){rt=S,le.setAnimationLoop(S),S===null?ii.stop():ii.start()},le.addEventListener("sessionstart",pn),le.addEventListener("sessionend",ec),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(k),k=le.getCamera()),S.isScene===!0&&S.onBeforeRender(p,S,k,P),f=Te.get(S,T.length),f.init(k),T.push(f),D.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Ne.setFromProjectionMatrix(D,xn,k.reversedDepth),L=this.localClippingEnabled,Le=ae.init(this.clippingPlanes,L),g=j.get(S,w.length),g.init(),w.push(g),le.enabled===!0&&le.isPresenting===!0){const re=p.xr.getDepthSensingMesh();re!==null&&zs(re,k,-1/0,p.sortObjects)}zs(S,k,0,p.sortObjects),g.finish(),p.sortObjects===!0&&g.sort(ce,de),ue=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ue&&we.addToRenderList(g,S),this.info.render.frame++,Le===!0&&ae.beginShadows();const W=f.state.shadowsArray;Re.render(W,S,k),Le===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,B=g.transmissive;if(f.setupLights(),k.isArrayCamera){const re=k.cameras;if(B.length>0)for(let ye=0,Ce=re.length;ye<Ce;ye++){const Se=re[ye];nc(X,B,S,Se)}ue&&we.render(S);for(let ye=0,Ce=re.length;ye<Ce;ye++){const Se=re[ye];tc(g,S,Se,Se.viewport)}}else B.length>0&&nc(X,B,S,k),ue&&we.render(S),tc(g,S,k);P!==null&&R===0&&(Pe.updateMultisampleRenderTarget(P),Pe.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(p,S,k),fe.resetDefaultState(),E=-1,b=null,T.pop(),T.length>0?(f=T[T.length-1],Le===!0&&ae.setGlobalState(p.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function zs(S,k,W,X){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Ne.intersectsSprite(S)){X&&ne.setFromMatrixPosition(S.matrixWorld).applyMatrix4(D);const ye=z.update(S),Ce=S.material;Ce.visible&&g.push(S,ye,Ce,W,ne.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Ne.intersectsObject(S))){const ye=z.update(S),Ce=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ne.copy(S.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),ne.copy(ye.boundingSphere.center)),ne.applyMatrix4(S.matrixWorld).applyMatrix4(D)),Array.isArray(Ce)){const Se=ye.groups;for(let ke=0,Be=Se.length;ke<Be;ke++){const De=Se[ke],Je=Ce[De.materialIndex];Je&&Je.visible&&g.push(S,ye,Je,W,ne.z,De)}}else Ce.visible&&g.push(S,ye,Ce,W,ne.z,null)}}const re=S.children;for(let ye=0,Ce=re.length;ye<Ce;ye++)zs(re[ye],k,W,X)}function tc(S,k,W,X){const B=S.opaque,re=S.transmissive,ye=S.transparent;f.setupLightsView(W),Le===!0&&ae.setGlobalState(p.clippingPlanes,W),X&&he.viewport(A.copy(X)),B.length>0&&$r(B,k,W),re.length>0&&$r(re,k,W),ye.length>0&&$r(ye,k,W),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function nc(S,k,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new yi(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Hr:vn,minFilter:Dn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const re=f.state.transmissionRenderTarget[X.id],ye=X.viewport||A;re.setSize(ye.z*p.transmissionResolutionScale,ye.w*p.transmissionResolutionScale);const Ce=p.getRenderTarget(),Se=p.getActiveCubeFace(),ke=p.getActiveMipmapLevel();p.setRenderTarget(re),p.getClearColor($),Y=p.getClearAlpha(),Y<1&&p.setClearColor(16777215,.5),p.clear(),ue&&we.render(W);const Be=p.toneMapping;p.toneMapping=ei;const De=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),Le===!0&&ae.setGlobalState(p.clippingPlanes,X),$r(S,W,X),Pe.updateMultisampleRenderTarget(re),Pe.updateRenderTargetMipmap(re),se.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ct=0,_t=k.length;ct<_t;ct++){const ft=k[ct],dt=ft.object,Ue=ft.geometry,mt=ft.material,nt=ft.group;if(mt.side===_n&&dt.layers.test(X.layers)){const Ht=mt.side;mt.side=zt,mt.needsUpdate=!0,ic(dt,W,X,Ue,mt,nt),mt.side=Ht,mt.needsUpdate=!0,Je=!0}}Je===!0&&(Pe.updateMultisampleRenderTarget(re),Pe.updateRenderTargetMipmap(re))}p.setRenderTarget(Ce,Se,ke),p.setClearColor($,Y),De!==void 0&&(X.viewport=De),p.toneMapping=Be}function $r(S,k,W){const X=k.isScene===!0?k.overrideMaterial:null;for(let B=0,re=S.length;B<re;B++){const ye=S[B],Ce=ye.object,Se=ye.geometry,ke=ye.group;let Be=ye.material;Be.allowOverride===!0&&X!==null&&(Be=X),Ce.layers.test(W.layers)&&ic(Ce,k,W,Se,Be,ke)}}function ic(S,k,W,X,B,re){S.onBeforeRender(p,k,W,X,B,re),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(p,k,W,X,S,re),B.transparent===!0&&B.side===_n&&B.forceSinglePass===!1?(B.side=zt,B.needsUpdate=!0,p.renderBufferDirect(W,k,X,B,S,re),B.side=On,B.needsUpdate=!0,p.renderBufferDirect(W,k,X,B,S,re),B.side=_n):p.renderBufferDirect(W,k,X,B,S,re),S.onAfterRender(p,k,W,X,B,re)}function qr(S,k,W){k.isScene!==!0&&(k=Z);const X=pe.get(S),B=f.state.lights,re=f.state.shadowsArray,ye=B.state.version,Ce=K.getParameters(S,B.state,re,k,W),Se=K.getProgramCacheKey(Ce);let ke=X.programs;X.environment=S.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(S.isMeshStandardMaterial?tt:Xe).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,ke===void 0&&(S.addEventListener("dispose",Q),ke=new Map,X.programs=ke);let Be=ke.get(Se);if(Be!==void 0){if(X.currentProgram===Be&&X.lightsStateVersion===ye)return sc(S,Ce),Be}else Ce.uniforms=K.getUniforms(S),S.onBeforeCompile(Ce,p),Be=K.acquireProgram(Ce,Se),ke.set(Se,Be),X.uniforms=Ce.uniforms;const De=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(De.clippingPlanes=ae.uniform),sc(S,Ce),X.needsLights=Bd(S),X.lightsStateVersion=ye,X.needsLights&&(De.ambientLightColor.value=B.state.ambient,De.lightProbe.value=B.state.probe,De.directionalLights.value=B.state.directional,De.directionalLightShadows.value=B.state.directionalShadow,De.spotLights.value=B.state.spot,De.spotLightShadows.value=B.state.spotShadow,De.rectAreaLights.value=B.state.rectArea,De.ltc_1.value=B.state.rectAreaLTC1,De.ltc_2.value=B.state.rectAreaLTC2,De.pointLights.value=B.state.point,De.pointLightShadows.value=B.state.pointShadow,De.hemisphereLights.value=B.state.hemi,De.directionalShadowMap.value=B.state.directionalShadowMap,De.directionalShadowMatrix.value=B.state.directionalShadowMatrix,De.spotShadowMap.value=B.state.spotShadowMap,De.spotLightMatrix.value=B.state.spotLightMatrix,De.spotLightMap.value=B.state.spotLightMap,De.pointShadowMap.value=B.state.pointShadowMap,De.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Be,X.uniformsList=null,Be}function rc(S){if(S.uniformsList===null){const k=S.currentProgram.getUniforms();S.uniformsList=Cs.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function sc(S,k){const W=pe.get(S);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function Od(S,k,W,X,B){k.isScene!==!0&&(k=Z),Pe.resetTextureUnits();const re=k.fog,ye=X.isMeshStandardMaterial?k.environment:null,Ce=P===null?p.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ot,Se=(X.isMeshStandardMaterial?tt:Xe).get(X.envMap||ye),ke=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Be=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),De=!!W.morphAttributes.position,Je=!!W.morphAttributes.normal,ct=!!W.morphAttributes.color;let _t=ei;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(_t=p.toneMapping);const ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,dt=ft!==void 0?ft.length:0,Ue=pe.get(X),mt=f.state.lights;if(Le===!0&&(L===!0||S!==b)){const Ct=S===b&&X.id===E;ae.setState(X,S,Ct)}let nt=!1;X.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==mt.state.version||Ue.outputColorSpace!==Ce||B.isBatchedMesh&&Ue.batching===!1||!B.isBatchedMesh&&Ue.batching===!0||B.isBatchedMesh&&Ue.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ue.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ue.instancing===!1||!B.isInstancedMesh&&Ue.instancing===!0||B.isSkinnedMesh&&Ue.skinning===!1||!B.isSkinnedMesh&&Ue.skinning===!0||B.isInstancedMesh&&Ue.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ue.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ue.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ue.instancingMorph===!1&&B.morphTexture!==null||Ue.envMap!==Se||X.fog===!0&&Ue.fog!==re||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ae.numPlanes||Ue.numIntersection!==ae.numIntersection)||Ue.vertexAlphas!==ke||Ue.vertexTangents!==Be||Ue.morphTargets!==De||Ue.morphNormals!==Je||Ue.morphColors!==ct||Ue.toneMapping!==_t||Ue.morphTargetsCount!==dt)&&(nt=!0):(nt=!0,Ue.__version=X.version);let Ht=Ue.currentProgram;nt===!0&&(Ht=qr(X,k,B));let Mi=!1,Vt=!1,dr=!1;const gt=Ht.getUniforms(),$t=Ue.uniforms;if(he.useProgram(Ht.program)&&(Mi=!0,Vt=!0,dr=!0),X.id!==E&&(E=X.id,Vt=!0),Mi||b!==S){he.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),gt.setValue(I,"projectionMatrix",S.projectionMatrix),gt.setValue(I,"viewMatrix",S.matrixWorldInverse);const kt=gt.map.cameraPosition;kt!==void 0&&kt.setValue(I,U.setFromMatrixPosition(S.matrixWorld)),be.logarithmicDepthBuffer&&gt.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&gt.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Vt=!0,dr=!0)}if(B.isSkinnedMesh){gt.setOptional(I,B,"bindMatrix"),gt.setOptional(I,B,"bindMatrixInverse");const Ct=B.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),gt.setValue(I,"boneTexture",Ct.boneTexture,Pe))}B.isBatchedMesh&&(gt.setOptional(I,B,"batchingTexture"),gt.setValue(I,"batchingTexture",B._matricesTexture,Pe),gt.setOptional(I,B,"batchingIdTexture"),gt.setValue(I,"batchingIdTexture",B._indirectTexture,Pe),gt.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&gt.setValue(I,"batchingColorTexture",B._colorsTexture,Pe));const qt=W.morphAttributes;if((qt.position!==void 0||qt.normal!==void 0||qt.color!==void 0)&&te.update(B,W,Ht),(Vt||Ue.receiveShadow!==B.receiveShadow)&&(Ue.receiveShadow=B.receiveShadow,gt.setValue(I,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&($t.envMap.value=Se,$t.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&($t.envMapIntensity.value=k.environmentIntensity),Vt&&(gt.setValue(I,"toneMappingExposure",p.toneMappingExposure),Ue.needsLights&&kd($t,dr),re&&X.fog===!0&&ee.refreshFogUniforms($t,re),ee.refreshMaterialUniforms($t,X,V,J,f.state.transmissionRenderTarget[S.id]),Cs.upload(I,rc(Ue),$t,Pe)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Cs.upload(I,rc(Ue),$t,Pe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&gt.setValue(I,"center",B.center),gt.setValue(I,"modelViewMatrix",B.modelViewMatrix),gt.setValue(I,"normalMatrix",B.normalMatrix),gt.setValue(I,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ct=X.uniformsGroups;for(let kt=0,Hs=Ct.length;kt<Hs;kt++){const ri=Ct[kt];ze.update(ri,Ht),ze.bind(ri,Ht)}}return Ht}function kd(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function Bd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,k,W){const X=pe.get(S);X.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),pe.get(S.texture).__webglTexture=k,pe.get(S.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){const W=pe.get(S);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};const zd=I.createFramebuffer();this.setRenderTarget=function(S,k=0,W=0){P=S,M=k,R=W;let X=!0,B=null,re=!1,ye=!1;if(S){const Se=pe.get(S);if(Se.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Se.__webglFramebuffer===void 0)Pe.setupRenderTarget(S);else if(Se.__hasExternalTextures)Pe.rebindTextures(S,pe.get(S.texture).__webglTexture,pe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const De=S.depthTexture;if(Se.__boundDepthTexture!==De){if(De!==null&&pe.has(De)&&(S.width!==De.image.width||S.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(S)}}const ke=S.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ye=!0);const Be=pe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Be[k])?B=Be[k][W]:B=Be[k],re=!0):S.samples>0&&Pe.useMultisampledRTT(S)===!1?B=pe.get(S).__webglMultisampledFramebuffer:Array.isArray(Be)?B=Be[W]:B=Be,A.copy(S.viewport),O.copy(S.scissor),H=S.scissorTest}else A.copy(ge).multiplyScalar(V).floor(),O.copy(q).multiplyScalar(V).floor(),H=Ae;if(W!==0&&(B=zd),he.bindFramebuffer(I.FRAMEBUFFER,B)&&X&&he.drawBuffers(S,B),he.viewport(A),he.scissor(O),he.setScissorTest(H),re){const Se=pe.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Se.__webglTexture,W)}else if(ye){const Se=k;for(let ke=0;ke<S.textures.length;ke++){const Be=pe.get(S.textures[ke]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ke,Be.__webglTexture,W,Se)}}else if(S!==null&&W!==0){const Se=pe.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Se.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(S,k,W,X,B,re,ye,Ce=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ye!==void 0&&(Se=Se[ye]),Se){he.bindFramebuffer(I.FRAMEBUFFER,Se);try{const ke=S.textures[Ce],Be=ke.format,De=ke.type;if(!be.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-X&&W>=0&&W<=S.height-B&&(S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ce),I.readPixels(k,W,X,B,ve.convert(Be),ve.convert(De),re))}finally{const ke=P!==null?pe.get(P).__webglFramebuffer:null;he.bindFramebuffer(I.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(S,k,W,X,B,re,ye,Ce=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ye!==void 0&&(Se=Se[ye]),Se)if(k>=0&&k<=S.width-X&&W>=0&&W<=S.height-B){he.bindFramebuffer(I.FRAMEBUFFER,Se);const ke=S.textures[Ce],Be=ke.format,De=ke.type;if(!be.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.bufferData(I.PIXEL_PACK_BUFFER,re.byteLength,I.STREAM_READ),S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ce),I.readPixels(k,W,X,B,ve.convert(Be),ve.convert(De),0);const ct=P!==null?pe.get(P).__webglFramebuffer:null;he.bindFramebuffer(I.FRAMEBUFFER,ct);const _t=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ku(I,_t,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,re),I.deleteBuffer(Je),I.deleteSync(_t),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,W=0){const X=Math.pow(2,-W),B=Math.floor(S.image.width*X),re=Math.floor(S.image.height*X),ye=k!==null?k.x:0,Ce=k!==null?k.y:0;Pe.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,ye,Ce,B,re),he.unbindTexture()};const Hd=I.createFramebuffer(),Vd=I.createFramebuffer();this.copyTextureToTexture=function(S,k,W=null,X=null,B=0,re=null){re===null&&(B!==0?(kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=B,B=0):re=0);let ye,Ce,Se,ke,Be,De,Je,ct,_t;const ft=S.isCompressedTexture?S.mipmaps[re]:S.image;if(W!==null)ye=W.max.x-W.min.x,Ce=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,ke=W.min.x,Be=W.min.y,De=W.isBox3?W.min.z:0;else{const qt=Math.pow(2,-B);ye=Math.floor(ft.width*qt),Ce=Math.floor(ft.height*qt),S.isDataArrayTexture?Se=ft.depth:S.isData3DTexture?Se=Math.floor(ft.depth*qt):Se=1,ke=0,Be=0,De=0}X!==null?(Je=X.x,ct=X.y,_t=X.z):(Je=0,ct=0,_t=0);const dt=ve.convert(k.format),Ue=ve.convert(k.type);let mt;k.isData3DTexture?(Pe.setTexture3D(k,0),mt=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Pe.setTexture2DArray(k,0),mt=I.TEXTURE_2D_ARRAY):(Pe.setTexture2D(k,0),mt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);const nt=I.getParameter(I.UNPACK_ROW_LENGTH),Ht=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Mi=I.getParameter(I.UNPACK_SKIP_PIXELS),Vt=I.getParameter(I.UNPACK_SKIP_ROWS),dr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ft.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ft.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ke),I.pixelStorei(I.UNPACK_SKIP_ROWS,Be),I.pixelStorei(I.UNPACK_SKIP_IMAGES,De);const gt=S.isDataArrayTexture||S.isData3DTexture,$t=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){const qt=pe.get(S),Ct=pe.get(k),kt=pe.get(qt.__renderTarget),Hs=pe.get(Ct.__renderTarget);he.bindFramebuffer(I.READ_FRAMEBUFFER,kt.__webglFramebuffer),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,Hs.__webglFramebuffer);for(let ri=0;ri<Se;ri++)gt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pe.get(S).__webglTexture,B,De+ri),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pe.get(k).__webglTexture,re,_t+ri)),I.blitFramebuffer(ke,Be,ye,Ce,Je,ct,ye,Ce,I.DEPTH_BUFFER_BIT,I.NEAREST);he.bindFramebuffer(I.READ_FRAMEBUFFER,null),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||pe.has(S)){const qt=pe.get(S),Ct=pe.get(k);he.bindFramebuffer(I.READ_FRAMEBUFFER,Hd),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,Vd);for(let kt=0;kt<Se;kt++)gt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,qt.__webglTexture,B,De+kt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qt.__webglTexture,B),$t?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.__webglTexture,re,_t+kt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ct.__webglTexture,re),B!==0?I.blitFramebuffer(ke,Be,ye,Ce,Je,ct,ye,Ce,I.COLOR_BUFFER_BIT,I.NEAREST):$t?I.copyTexSubImage3D(mt,re,Je,ct,_t+kt,ke,Be,ye,Ce):I.copyTexSubImage2D(mt,re,Je,ct,ke,Be,ye,Ce);he.bindFramebuffer(I.READ_FRAMEBUFFER,null),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else $t?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(mt,re,Je,ct,_t,ye,Ce,Se,dt,Ue,ft.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(mt,re,Je,ct,_t,ye,Ce,Se,dt,ft.data):I.texSubImage3D(mt,re,Je,ct,_t,ye,Ce,Se,dt,Ue,ft):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,re,Je,ct,ye,Ce,dt,Ue,ft.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,re,Je,ct,ft.width,ft.height,dt,ft.data):I.texSubImage2D(I.TEXTURE_2D,re,Je,ct,ye,Ce,dt,Ue,ft);I.pixelStorei(I.UNPACK_ROW_LENGTH,nt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ht),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Mi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Vt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,dr),re===0&&k.generateMipmaps&&I.generateMipmap(mt),he.unbindTexture()},this.initRenderTarget=function(S){pe.get(S).__webglFramebuffer===void 0&&Pe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Pe.setTextureCube(S,0):S.isData3DTexture?Pe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Pe.setTexture2DArray(S,0):Pe.setTexture2D(S,0),he.unbindTexture()},this.resetState=function(){M=0,R=0,P=null,he.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}function Ml(r,e){if(e===Mu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===xo||e===ed){let t=r.getIndex();if(t===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===xo)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class Ad extends cr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new s_(t)}),this.register(function(t){return new a_(t)}),this.register(function(t){return new m_(t)}),this.register(function(t){return new g_(t)}),this.register(function(t){return new __(t)}),this.register(function(t){return new c_(t)}),this.register(function(t){return new l_(t)}),this.register(function(t){return new d_(t)}),this.register(function(t){return new u_(t)}),this.register(function(t){return new r_(t)}),this.register(function(t){return new h_(t)}),this.register(function(t){return new o_(t)}),this.register(function(t){return new p_(t)}),this.register(function(t){return new f_(t)}),this.register(function(t){return new n_(t)}),this.register(function(t){return new x_(t)}),this.register(function(t){return new v_(t)})}load(e,t,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Cr.extractUrlBase(e);a=Cr.resolveURL(c,this.path)}else a=Cr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new yd(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(d){t(d),s.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Rd){try{a[Ke.KHR_BINARY_GLTF]=new y_(e)}catch(u){i&&i(u);return}s=JSON.parse(a[Ke.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new D_(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const u=this.pluginCallbacks[d](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let d=0;d<s.extensionsUsed.length;++d){const u=s.extensionsUsed[d],h=s.extensionsRequired||[];switch(u){case Ke.KHR_MATERIALS_UNLIT:a[u]=new i_;break;case Ke.KHR_DRACO_MESH_COMPRESSION:a[u]=new b_(s,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:a[u]=new M_;break;case Ke.KHR_MESH_QUANTIZATION:a[u]=new S_;break;default:h.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function t_(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class n_{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const d=new He(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],Ot);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Mo(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Qh(d),c.distance=u;break;case"spot":c=new Zh(d),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),mn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class i_{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return xi}extendParams(e,t,n){const i=[];e.color=new He(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ot),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Et))}return Promise.all(i)}}class r_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class s_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ze(o,o)}return Promise.all(s)}}class a_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class o_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class c_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ot)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Et)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class l_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class d_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(o[0],o[1],o[2],Ot),Promise.all(s)}}class u_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class h_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(o[0],o[1],o[2],Ot),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Et)),Promise.all(s)}}class f_{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class p_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class m_{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class g_{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class __{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class x_{constructor(e){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,d=i.count,u=i.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,u,h,i.mode,i.filter).then(function(m){return m.buffer}):a.ready.then(function(){const m=new ArrayBuffer(d*u);return a.decodeGltfBuffer(new Uint8Array(m),d,u,h,i.mode,i.filter),m})})}else return null}}class v_{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Jt.TRIANGLES&&c.mode!==Jt.TRIANGLE_STRIP&&c.mode!==Jt.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(d=>(l[c]=d,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const d=c.pop(),u=d.isGroup?d.children:[d],h=c[0].count,m=[];for(const _ of u){const x=new We,g=new F,f=new en,w=new F(1,1,1),T=new wh(_.geometry,_.material,h);for(let p=0;p<h;p++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,p),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,p),l.SCALE&&w.fromBufferAttribute(l.SCALE,p),T.setMatrixAt(p,x.compose(g,f,w));for(const p in l)if(p==="_COLOR_0"){const v=l[p];T.instanceColor=new yo(v.array,v.itemSize,v.normalized)}else p!=="TRANSLATION"&&p!=="ROTATION"&&p!=="SCALE"&&_.geometry.setAttribute(p,l[p]);pt.prototype.copy.call(T,_),this.parser.assignFinalMaterial(T),m.push(T)}return d.isGroup?(d.clear(),d.add(...m),d):m[0]}))}}const Rd="glTF",vr=12,Sl={JSON:1313821514,BIN:5130562};class y_{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,vr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-vr,s=new DataView(e,vr);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===Sl.JSON){const c=new Uint8Array(e,vr+a,o);this.content=n.decode(c)}else if(l===Sl.BIN){const c=vr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class b_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const d in a){const u=To[d]||d.toLowerCase();o[u]=a[d]}for(const d in e.attributes){const u=To[d]||d.toLowerCase();if(a[d]!==void 0){const h=n.accessors[e.attributes[d]],m=ji[h.componentType];c[u]=m.name,l[u]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(d){return new Promise(function(u,h){i.decodeDracoFile(d,function(m){for(const _ in m.attributes){const x=m.attributes[_],g=l[_];g!==void 0&&(x.normalized=g)}u(m)},o,c,Ot,h)})})}}class M_{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class S_{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}}class Cd extends Wr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,d=i-t,u=(n-t)/d,h=u*u,m=h*u,_=e*c,x=_-c,g=-2*m+3*h,f=m-h,w=1-g,T=f-h+u;for(let p=0;p!==o;p++){const v=a[x+p+o],M=a[x+p+l]*d,R=a[_+p+o],P=a[_+p]*d;s[p]=w*v+T*M+g*R+f*P}return s}}const E_=new en;class T_ extends Cd{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return E_.fromArray(s).normalize().toArray(s),s}}const Jt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ji={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},El={9728:Ut,9729:Nt,9984:Xl,9985:Es,9986:Tr,9987:Dn},Tl={33071:Jn,33648:Is,10497:Qi},Sa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},To={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},w_={CUBICSPLINE:void 0,LINEAR:Fr,STEP:Ur},Ea={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function A_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new qo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:On})),r.DefaultMaterial}function ui(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function R_(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,d=e.length;c<d;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let c=0,d=e.length;c<d;c++){const u=e[c];if(n){const h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(h)}if(i){const h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(h)}if(s){const h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const d=c[0],u=c[1],h=c[2];return n&&(r.morphAttributes.position=d),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=h),r.morphTargetsRelative=!0,r})}function C_(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function I_(r){let e;const t=r.extensions&&r.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ta(t.attributes):e=r.indices+":"+Ta(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Ta(r.targets[n]);return e}function Ta(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function wo(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function L_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const P_=new We;class D_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new t_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Yh(this.options.manager):this.textureLoader=new nf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ui(s,o,i),mn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,d]of a.children.entries())s(d,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(Cr.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Sa[i.type],o=ji[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Ft(c,a,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=Sa[i.type],c=ji[i.componentType],d=c.BYTES_PER_ELEMENT,u=d*l,h=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0;let x,g;if(m&&m!==u){const f=Math.floor(h/m),w="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count;let T=t.cache.get(w);T||(x=new c(o,f*m,i.count*m/d),T=new bh(x,m/d),t.cache.add(w,T)),g=new Go(T,l,h%m/d,_)}else o===null?x=new c(i.count*l):x=new c(o,h,i.count*l),g=new Ft(x,l,_);if(i.sparse!==void 0){const f=Sa.SCALAR,w=ji[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,p=i.sparse.values.byteOffset||0,v=new w(a[1],T,i.sparse.count*f),M=new c(a[2],p,i.sparse.count*l);o!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,P=v.length;R<P;R++){const E=v[R];if(g.setX(E,M[R*l]),l>=2&&g.setY(E,M[R*l+1]),l>=3&&g.setZ(E,M[R*l+2]),l>=4&&g.setW(E,M[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=_}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const h=(s.samplers||{})[a.sampler]||{};return d.magFilter=El[h.magFilter]||Nt,d.minFilter=El[h.minFilter]||Dn,d.wrapS=Tl[h.wrapS]||Qi,d.wrapT=Tl[h.wrapT]||Qi,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Ut&&d.minFilter!==Nt,i.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const h=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(h),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(l).then(function(u){return new Promise(function(h,m){let _=h;t.isImageBitmapLoader===!0&&(_=function(x){const g=new vt(x);g.needsUpdate=!0,h(g)}),t.load(Cr.resolveURL(u,s.path),_,void 0,m)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),mn(u,a),u.userData.mimeType=a.mimeType||L_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Ke.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new pd,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new fd,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return qo}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let a;const o={},l=s.extensions||{},c=[];if(l[Ke.KHR_MATERIALS_UNLIT]){const u=i[Ke.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new He(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const h=u.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Ot),o.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Et)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=_n);const d=s.alphaMode||Ea.OPAQUE;if(d===Ea.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===Ea.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==xi&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ze(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==xi&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==xi){const u=s.emissiveFactor;o.emissive=new He().setRGB(u[0],u[1],u[2],Ot)}return s.emissiveTexture!==void 0&&a!==xi&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Et)),Promise.all(c).then(function(){const u=new a(o);return s.name&&(u.name=s.name),mn(u,s),t.associations.set(u,{materials:e}),s.extensions&&ui(i,u,s),u})}createUniqueName(e){const t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return wl(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],d=I_(c),u=i[d];if(u)a.push(u.promise);else{let h;c.extensions&&c.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=wl(new hn,c,t),i[d]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const d=a[l].material===void 0?A_(this.cache):this.getDependency("material",a[l].material);o.push(d)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),d=l[l.length-1],u=[];for(let m=0,_=d.length;m<_;m++){const x=d[m],g=a[m];let f;const w=c[m];if(g.mode===Jt.TRIANGLES||g.mode===Jt.TRIANGLE_STRIP||g.mode===Jt.TRIANGLE_FAN||g.mode===void 0)f=s.isSkinnedMesh===!0?new Sh(x,w):new wt(x,w),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),g.mode===Jt.TRIANGLE_STRIP?f.geometry=Ml(f.geometry,ed):g.mode===Jt.TRIANGLE_FAN&&(f.geometry=Ml(f.geometry,xo));else if(g.mode===Jt.LINES)f=new Ih(x,w);else if(g.mode===Jt.LINE_STRIP)f=new $o(x,w);else if(g.mode===Jt.LINE_LOOP)f=new Lh(x,w);else if(g.mode===Jt.POINTS)f=new Ph(x,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(f.geometry.morphAttributes).length>0&&C_(f,s),f.name=t.createUniqueName(s.name||"mesh_"+e),mn(f,s),g.extensions&&ui(i,f,g),t.assignFinalMaterial(f),u.push(f)}for(let m=0,_=u.length;m<_;m++)t.associations.set(u[m],{meshes:e,primitives:m});if(u.length===1)return s.extensions&&ui(i,u[0],s),u[0];const h=new Nn;s.extensions&&ui(i,h,s),t.associations.set(h,{meshes:e});for(let m=0,_=u.length;m<_;m++)h.add(u[m]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Dt(ti.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Os(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],l=[];for(let c=0,d=a.length;c<d;c++){const u=a[c];if(u){o.push(u);const h=new We;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Wo(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],d=[];for(let u=0,h=i.channels.length;u<h;u++){const m=i.channels[u],_=i.samplers[m.sampler],x=m.target,g=x.node,f=i.parameters!==void 0?i.parameters[_.input]:_.input,w=i.parameters!==void 0?i.parameters[_.output]:_.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",w)),c.push(_),d.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(u){const h=u[0],m=u[1],_=u[2],x=u[3],g=u[4],f=[];for(let T=0,p=h.length;T<p;T++){const v=h[T],M=m[T],R=_[T],P=x[T],E=g[T];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const b=n._createAnimationTracks(v,M,R,P,E);if(b)for(let A=0;A<b.length;A++)f.push(b[A])}const w=new Br(s,void 0,f);return mn(w,i),w})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,d=o.length;c<d;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const d=c[0],u=c[1],h=c[2];h!==null&&d.traverse(function(m){m.isSkinnedMesh&&m.bind(h,P_)});for(let m=0,_=u.length;m<_;m++)d.add(u[m]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let d;if(s.isBone===!0?d=new ud:c.length>1?d=new Nn:c.length===1?d=c[0]:d=new pt,d!==c[0])for(let u=0,h=c.length;u<h;u++)d.add(c[u]);if(s.name&&(d.userData.name=s.name,d.name=a),mn(d,s),s.extensions&&ui(n,d,s),s.matrix!==void 0){const u=new We;u.fromArray(s.matrix),d.applyMatrix4(u)}else s.translation!==void 0&&d.position.fromArray(s.translation),s.rotation!==void 0&&d.quaternion.fromArray(s.rotation),s.scale!==void 0&&d.scale.fromArray(s.scale);if(!i.associations.has(d))i.associations.set(d,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const u=i.associations.get(d);i.associations.set(d,{...u})}return i.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new Nn;n.name&&(s.name=i.createUniqueName(n.name)),mn(s,n),n.extensions&&ui(t,s,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let d=0,u=l.length;d<u;d++)s.add(l[d]);const c=d=>{const u=new Map;for(const[h,m]of i.associations)(h instanceof dn||h instanceof vt)&&u.set(h,m);return d.traverse(h=>{const m=i.associations.get(h);m!=null&&u.set(h,m)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const a=[],o=e.name?e.name:e.uuid,l=[];Xn[s.path]===Xn.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(o);let c;switch(Xn[s.path]){case Xn.weights:c=nr;break;case Xn.rotation:c=ir;break;case Xn.translation:case Xn.scale:c=rr;break;default:switch(n.itemSize){case 1:c=nr;break;case 2:case 3:default:c=rr;break}break}const d=i.interpolation!==void 0?w_[i.interpolation]:Fr,u=this._getArrayFromAccessor(n);for(let h=0,m=l.length;h<m;h++){const _=new c(l[h]+"."+Xn[s.path],t.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=wo(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ir?T_:Cd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function N_(r,e,t){const n=e.attributes,i=new kn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){const d=wo(ji[o.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new F,l=new F;for(let c=0,d=s.length;c<d;c++){const u=s[c];if(u.POSITION!==void 0){const h=t.json.accessors[u.POSITION],m=h.min,_=h.max;if(m!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(m[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(m[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(m[2]),Math.abs(_[2]))),h.normalized){const x=wo(ji[h.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new yn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function wl(r,e,t){const n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in n){const o=To[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){const a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return et.workingColorSpace!==Ot&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),mn(r,e),N_(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?R_(r,e.targets,t):r})}const wa=(r,e,t,n)=>r*n-e*t,Jo=Math.hypot;function sr(r,[e,t]){let n=!1;for(let i=0,s=r.length-1;i<r.length;s=i++){const[a,o]=r[s],[l,c]=r[i];o>t!=c>t&&e<(l-a)*(t-o)/(c-o)+a&&(n=!n)}return n}function Id(r,e,t,n){const[i,s]=e,a=[];for(let l=0;l<r.length;l++){const[c,d]=r[l],[u,h]=r[(l+1)%r.length],m=u-c,_=h-d,x=wa(t,n,m,_);if(Math.abs(x)<1e-11)continue;const g=wa(c-i,d-s,m,_)/x,f=wa(c-i,d-s,t,n)/x;g>=0&&g<=1&&f>=-1e-9&&f<=1+1e-9&&a.push({t:g,u:m,v:_})}a.sort((l,c)=>l.t-c.t);const o=l=>[i+t*l,s+n*l];for(let l=0;l<a.length;l++){const{t:c,u:d,v:u}=a[l],h=a[l+1]?.t??1;if(h-c>1e-10&&!sr(r,o((c+h)*.5)))return{point:o(Math.max(0,c-1e-4/Jo(t,n))),t:c,u:d,v:u}}return{point:sr(r,o(1))?o(1):e,t:1}}function Al(r,e,t,n){for(let i=0;i<4;i++){const s=Id(r,e,t,n);if(e=s.point,s.t===1)break;const{u:a,v:o,t:l}=s,c=(1-l)*(t*a+n*o)/(a*a+o*o);if(t=a*c,n=o*c,Jo(t,n)<1e-4)break}return e}function Rl(r,{imageSize:[e,t],walkable:n}){const i=new _f,s=new jn(new F(0,1,0),0);function a({fov:x,horizon:g,height:f}){r.aspect=e/t,r.fov=x,r.position.set(0,f,0),r.rotation.x=-Math.atan((1-2*g/t)*Math.tan(ti.degToRad(x*.5))),r.updateProjectionMatrix(),r.updateMatrixWorld(!0)}function o([x,g]){return i.setFromCamera({x:2*x/e-1,y:1-2*g/t},r),i.ray.intersectPlane(s,new F)}function l(x){const g=x.clone().project(r);return[(g.x+1)*e*.5,(1-g.y)*t*.5]}function c(x,g,f,w){const[T,p]=x,v=o(x),M=o([T+g,p+f]).sub(v).normalize(),[R,P]=l(v.clone().addScaledVector(M,w));let E=Al(n,x,R-T,P-p);const b=o(E).sub(v);if(b.length()>w+1e-5){const[A,O]=l(b.setLength(w).add(v));E=Al(n,x,A-T,O-p)}return E}const d=([x,g])=>{for(const f of[2,.5,.02])for(let w=0;w<32;w++){const T=w*Math.PI/16,p=[x+f*Math.cos(T),g+f*Math.sin(T)];if(sr(n,p))return p}},u=n.map(d).filter(Boolean),h=(x,g)=>Id(n,x,g[0]-x[0],g[1]-x[1]).t===1;function m(x){if(sr(n,x))return x;let g=24,f;return n.forEach(([w,T],p)=>{const[v,M]=n[(p+1)%n.length],R=v-w,P=M-T,E=ti.clamp(((x[0]-w)*R+(x[1]-T)*P)/(R*R+P*P),0,1),b=[w+E*R,T+E*P],A=Jo(b[0]-x[0],b[1]-x[1]);A<g&&(g=A,f=d(b))}),f}function _(x,g){const f=m(g);if(!f)return[];if(h(x,f))return[f];const w=[x,f,...u],T=w.map(o),p=w.map(()=>1/0),v=[],M=new Set;for(p[0]=0;;){let P=-1;for(let E=0;E<w.length;E++)!M.has(E)&&p[E]<(p[P]??1/0)&&(P=E);if(P<0)return[];if(P===1)break;M.add(P),w.forEach((E,b)=>{if(M.has(b))return;const A=p[P]+T[P].distanceTo(T[b]);A<p[b]&&h(w[P],E)&&(p[b]=A,v[b]=P)})}const R=[];for(let P=1;P;P=v[P])R.unshift(w[P]);return R}return{calibrate:a,ground:o,pixel:l,advance:c,route:_}}const Qo=[["scale","人物缩放",1,.65,1.24,.01],["speed","移动 m/s",1.68,.4,3,.02],["rate","步频倍率",1,.5,1.6,.01],["turn","转向 rad/s",8.5,2,16,.1],["armSwing","摆臂倍率",1,.6,1.3,.05],["fov","垂直视角 °",38,26,60,.5],["height","机位高度 m",1.78,1.4,3.2,.01],["horizon","地平线 px",282,190,340,1],["ambient","环境光",.87,0,3,.01],["sun","方向光",3.05,0,6,.05],["shadow","投影浓度",.46,0,.9,.01],["bounds","碰撞边界",!1],["motion","局部环境",!0]],Ao="mangzhong.field.v1",Ld=Object.fromEntries(Qo.map(([r,,e])=>[r,e])),ht={...Ld};try{const r=JSON.parse(localStorage.getItem(Ao));for(const[e,,t,n,i]of Qo)typeof r?.[e]==typeof t&&(n===void 0||r[e]>=n&&r[e]<=i)&&(ht[e]=r[e])}catch{}function U_(r,e,t){const n=c=>document.querySelector(c),i=n("aside"),s=n("#bounds"),a=n("circle");s.setAttribute("viewBox","0 0 "+r.imageSize.join(" ")),n("polygon").setAttribute("points",r.walkable.join(" "));const o=Qo.map(([c,d,u,h,m,_])=>{const x=document.createElement("label"),g=document.createElement("input"),f=document.createElement("span");x.append(d,g,f),n("section").append(x),g.id="param-"+c;const w=typeof u=="boolean";w?g.type="checkbox":Object.assign(g,{type:"range",min:h,max:m,step:_});function T(){w?g.checked=ht[c]:f.textContent=g.value=ht[c]}return g.oninput=()=>{ht[c]=w?g.checked:g.valueAsNumber,T(),l()},T(),T});function l(){s.toggleAttribute("hidden",!ht.bounds),e()}return n("#save").onclick=()=>{try{localStorage.setItem(Ao,JSON.stringify(ht)),n("#save").textContent="已保存"}catch{n("#save").textContent="保存失败"}setTimeout(()=>n("#save").textContent="保存参数",1200)},n("#reset").onclick=()=>{Object.assign(ht,Ld),o.forEach(c=>c());try{localStorage.removeItem(Ao)}catch{}l()},n("#home").onclick=t,l(),{toggle(){i.hidden=!i.hidden,i.hidden&&document.activeElement.blur()},report([c,d],u,h){ht.bounds&&(a.setAttribute("cx",c),a.setAttribute("cy",d)),i.hidden||(n("output").textContent="脚底  "+c.toFixed(1)+" , "+d.toFixed(1)+" px     "+h+` FPS
地面  `+u.x.toFixed(2)+" , "+u.z.toFixed(2)+" m")}}}const{sin:Kt,cos:Bi,PI:Cl,abs:Yn,pow:F_}=Math,{clamp:$n,lerp:bs,smoothstep:Qe}=ti,Il=(r,e)=>Math.sign(r)*F_(Yn(r),e),at=(r,e)=>Math.exp(-(r*r)/(e*e)),Ll=r=>13+(1667-r)*.581;function O_(r,e){const t=r.name,n=t.endsWith("L")?1:-1,i=[],s=[],a=[],o=[],l=[],c=[],d=[],u=[],h=Object.fromEntries(r.skeleton.bones.map((p,v)=>[p.name,v])),m=p=>h[p+t.at(-1)];function _(p,v,{count:M=20,steps:R=2,shape:P=1}={}){const E=i.length/3,b=(p.length-1)*R;for(let A=0;A<=b;A++){const O=Math.min(p.length-2,Math.floor(A/R)),H=A/R-O,$=p[O].map((ge,q)=>ti.lerp(ge,p[O+1][q],H)),[Y,G,J,V,ce]=$;for(const ge of[1,-1])for(let q=0;q<=M;q++){const Ae=q*Cl/M,Ne=Il(Bi(Ae),P),Le=ge*Il(Kt(Ae),P),L={x:G+V*Ne,y:Y,z:J+ce*Le,u:Ne,v:Le,front:ge>0,angle:Ae*ge,shade:1,skin:[0],s:0,t:Ll(Y)};v(L,$);const[D,U=0,ne=0]=L.skin;o.push(D,U,0,0),a.push(1-ne,ne,0,0),i.push(L.x*.001,L.y*.001,L.z*.001),s.push(L.s/1536,L.t/1024),u.push((L.sideS??L.s)/1536,(L.sideT??L.t)/1024,L.mix??0),l.push(L.shade,L.shade,L.shade);const Z=i.length/3-1,ue=Z-2*(M+1);A&&q&&(ge>0?c.push(ue-1,ue,Z,ue-1,Z,Z-1):c.push(ue-1,Z,ue,ue-1,Z-1,Z))}const de=E+A*(M+1)*2;d.push([de,de+M+1],[de+M,de+M*2+1])}}if(t.startsWith("Sleeve")&&_([[1394,153,0,7,11,240,250],[1378,160,0,40,48,222,252],[1347,172,0,56,65,214,247],[1290,186,0,59,68,201,237],[1180,216,0,52,55,185,232],[1154,222,-3,55,59,182,226],[1133,225,-4,51,53,179,222],[1115,230,-5,55,55,174,220],[1086,238,-3,53,54,167,210],[1066,242,0,54,52,163,204],[985,261,0,46,49,152,188],[948,271,0,49,45,146,179],[923,275,0,40,39,143,172],[918,276,0,43,41,141,172],[887,283,0,41,38,141,164],[883,283,0,39,35,142,164],[882,283,0,6,6,147,153]],(v,[M,R,P,E,b,A,O])=>{const H=1-Qe(M,1040,1200),$=v.u,Y=(at(M-1110,70)+at(M-973,43))*Kt(M*.144+v.v*2.3+$)*2.8;v.x=v.x*n+v.u*Y,v.z+=v.v*Y,v.y+=Qe(1040-M,0,92)*$*8;const G=(A+O)/2-(O-A)*$*.5;if(v.s=v.front?n>0?626-G:G:n>0?909+G:1536-G,v.t=Math.min(464,Math.max(183,v.t)),v.t<207){const J=226-(v.t-183)*.67;v.front?v.s=n<0?Math.max(J,v.s):Math.min(625-J,v.s):v.s=n<0?Math.min(1533-J,v.s):Math.max(912+J,v.s)}if(v.t>=195){const J=[[195,218,250,362,410,1127,1170,1278,1320],[260,198,235,390,428,1106,1156,1290,1339],[310,182,230,398,440,1093,1143,1310,1354],[340,176,218,402,445,1090,1134,1317,1364],[380,161,205,416,459,1076,1119,1335,1375],[420,149,185,436,473,1061,1099,1353,1389],[464,139,165,453,480,1055,1082,1373,1398]],V=J.findIndex(Ae=>Ae[0]>=v.t),ce=J[V],de=J[Math.max(0,V-1)],ge=v.front?n<0?1:3:n>0?5:7,q=(v.t-de[0])/(ce[0]-de[0]||1);v.s=$n(v.s,bs(de[ge],ce[ge],q),bs(de[ge+1],ce[ge+1],q))}v.skin=[m("Arm"),m("Forearm"),H],v.shade=.88+.12*Qe($,-.9,-.1)}),t==="Jacket"){_([[1452,0,0,65,64],[1449,0,0,69,69],[1414,0,0,78,76],[1403,0,0,85,79],[1386,0,0,140,95],[1368,0,0,172,105],[1340,0,0,178,111],[1300,0,3,172,119],[1250,0,9,164,129],[1208,0,7,157,121],[1150,0,0,147,112],[1101,0,0,143,106],[1086,0,0,147,111],[1072,0,0,144,105],[1059,0,0,148,108],[1002,0,0,168,123],[931,0,0,182,135],[919,0,0,185,136],[901,0,0,185,136],[900,0,0,1,1]],p=>{const v=at(p.y-1110,104)*Kt(p.y*.092+p.u*3.5)*3.8+Kt(p.angle*14+.02*p.y)*1.6;if(p.x+=v*p.u,p.z+=v*p.v,p.skin=[h.Hips,h.Spine,Qe(p.y,918,1170)],p.s=p.front?315+p.x*.546:1224-p.x*.543,p.sideS=353+18*p.v,p.t=Math.min(457,p.t),p.y>=1400&&p.front&&(p.t=Math.max(161,p.t+14)),p.y>=1400&&!p.front&&(p.t=Math.max(160,p.t)),p.t<193){const M=38+Qe(p.t,165,193)*52,R=p.front?315:1224;p.s=R+$n(p.s-R,-M,M)}if(p.t>275){const M=$n(63+.52*(p.t-338),64,94),R=p.front?315:1224,P=bs(84,M,Qe(p.t,275,318));p.s=R+$n(p.s-R,-P,P),p.front&&p.s<285&&(p.mix=Qe(p.t,380,406)*Qe(285-p.s,0,14),p.sideS=351+p.v*24),!p.front&&p.s>1278&&p.t>385&&(p.mix=Qe(p.t,385,407)*Qe(p.s,1278,1290))}if(Yn(p.u)>.74){const M=Qe(Yn(p.u),.74,.94)*Qe(p.t,281,314);p.mix=Math.max(p.mix??0,M)}p.shade=1-.18*at(p.y-1080,8)-.16*at(p.y-1400,10)-.13*at(p.y-920,5),p.front&&(p.shade-=.25*at(p.x+142,69)*at(p.y-963,78)),p.front||(p.shade-=.34*at(p.x,53)*at(p.y-1380,121))},{count:32,shape:.87}),_([[1454,0,0,65,64],[1451,0,0,70,68],[1446,0,0,70,68],[1444,0,0,68,66]],p=>{p.skin=[h.Spine],p.s=1223+p.u*29,p.t=157+p.v*4,p.shade=.8,p.y-=p.front?8*p.v:0},{count:26,steps:1});for(const p of[-1,1])_([[1100,146,7,6,37],[1097,146,7,10,39],[1075,146,7,10,39],[1072,146,7,5,36]],v=>{v.x*=p,v.skin=[h.Hips,h.Spine,Qe(v.y,918,1170)],v.s=719+v.v*9,v.t=343+(1100-v.y)*.52,v.shade=.64},{count:10,shape:.45,steps:1})}if(t.startsWith("Trousers")&&(_([[959,81,0,70,73,328,394],[902,82,-3,90,101,327,405],[860,84,-5,93,113,327,409],[805,87,-3,91,114,328,410],[712,90,1,90,107,331,412],[689,91,1,90,106,332,412],[624,93,1,84,97,338,409],[567,95,4,76,81,341,404],[517,97,8,70,78,346,400],[494,98,9,74,82,348,403],[470,99,10,72,78,349,404],[439,100,5,76,79,350,405],[416,101,2,73,75,351,406],[358,104,-3,76,79,351,410],[273,108,-2,69,74,355,410],[209,111,-1,68,71,357,409],[173,113,0,72,75,358,408],[156,114,-3,76,73,359,409],[132,115,-1,69,70,361,410],[113,116,0,66,67,365,406],[112,116,0,5,6,372,379]],(p,[v,M,R,P,E,b,A])=>{const O=p.u,$=(3*at(v-464,65)+3.8*at(v-165,66)+1.25)*(Kt(v*.11+p.u*3.1+n)*.76+Bi(p.angle*9+v*.017)*.5);p.x=p.x*n+p.u*$,p.z+=p.v*$;const Y=(b+A)*.5+O*(A-b)*.5;if(p.s=p.front?n>0?Y:627-Y:n>0?1536-Y:910+Y,p.t=Math.max(464,Math.min(p.t,911)),n<0&&p.t<560){const G=1-Qe(p.t,514,555);p.s=bs(p.s,p.front?286-15*O:1262+20*O,G)}p.shade=(.76+.24*Qe(O,-1,-.29))*(1-.28*at(v-902,35)),p.skin=v>775?[h.Hips,m("Thigh"),1-Qe(v,775,917)]:[m("Thigh"),m("Shin"),1-Qe(v,392,546)]},{shape:.91}),_([[711,174,1,5,60],[701,177,1,10,66],[663,175,1,9,65],[657,174,1,6,62],[650,171,1,8,62],[541,164,1,8,58],[533,161,1,4,55]],p=>{p.x*=n,p.skin=[m("Thigh")],p.s=768-p.v*31,p.t=555+(711-p.y)*.49,p.shade=.82},{shape:.4,count:10})),t.startsWith("Boot")&&_([[150,117,0,51,57],[110,117,1,54,63],[90,117,8,55,79],[72,117,35,57,112],[62,117,47,58,119],[47,117,57,59,128],[34,117,57,60,130],[31,117,57,61,131],[16,117,57,61,131],[7,117,57,59,129],[5,117,57,54,121],[5,117,57,1,1]],p=>{p.skin=[m("Foot")],p.x*=n,p.s=p.front?(n>0?389:232)+p.u*24:(n>0?1144:1303)-p.u*24,p.t=Math.min(978,Ll(p.y)),p.sideS=765-p.z*.466,p.sideT=$n(978-p.y*.51,929,977),p.mix=Qe(Yn(p.u),.38,.85),p.y+=Qe(p.z,125,190)*11+Qe(-p.z,50,75)*4,p.y<32&&(p.shade=.78)},{shape:.8,steps:1}),t.startsWith("Palm")){const p=v=>{v.skin=[m("Hand")],v.x*=n,v.s=146+5*v.u,v.t=489+6*v.v;const M=Qe(820-v.y,0,88);v.x-=n*(.22*Math.max(0,817-v.y)+4*M),v.z+=M*6,v.shade=.94+.11*v.v-.17*at(v.y-884,16)-.08*at(v.y-785,5)};_([[912,281,0,22,25],[875,285,0,23,28],[844,289,2,20,36],[814,290,3,17,37],[804,290,4,11,32]],p,{count:10});for(let v=0;v<4;v++){const M=[750,735,739,750][v],R=-23+v*17;_([[822,291,R,10,9],[801,290,R,9.7,8.1],[777,287,R+1,8.8,7.8],[M+9,280,R+3,7.1,6.7],[M+3,277,R+4,6.2,5.6],[M,275,R+4,2,2]],p,{count:6,steps:1})}_([[858,282,21,11,9],[836,279,36,12,12],[812,276,44,10,10],[790,273,46,9,9],[783,271,45,6,5],[782,271,45,1,1]],p,{count:7})}if(t==="Satchel"&&(_([[999,0,0,68,28,412],[987,0,0,79,41,419],[955,0,0,82,46,438],[925,0,0,81,46,454],[918,0,0,82,44,458],[908,0,0,81,42,463],[822,0,0,78,41,508],[807,0,0,70,36,515],[802,0,0,52,29,518],[801,0,0,1,1,519]],(p,v)=>{const M=p.x,R=p.z;p.x=-161+M*.88-R*.475+(p.y-900)*.09,p.z=125+M*.475+R*.88,p.skin=[h.Hips],p.s=212+p.u*(p.y<824?22:29),p.t=v[5],p.mix=Qe(Yn(p.u),.88,.995),p.sideS=220+p.v*16,p.sideT=420+(998-p.y)*.36,p.shade=(p.front?1.03:.75)-.23*at(p.y-913,6)-.12*at(p.y-986,12)},{shape:.39}),_([[1048,-95,-99,20,5],[1029,-113,-98,20,7],[1007,-139,-88,19,9],[982,-168,-66,17,15],[966,-185,-34,10,24],[964,-193,8,9,27],[967,-202,52,9,26],[955,-211,93,11,17]],p=>{p.skin=[h.Hips,h.Spine,Qe(p.y,918,1170)],p.y+=p.v*16,p.s=327+p.u*5,p.t=260+p.v*3,p.shade=.86},{shape:.57,count:10})),t==="Head_1"){_([[1678,0,0,1,1,13],[1670,0,0,36,45,17],[1652,0,-1,61,72,26],[1620,0,-5,81,98,44],[1583,0,-4,85,104,65],[1557,0,-4,82,101,80],[1542,0,-2,79,99,88],[1525,0,4,76,94,98],[1517,0,10,74,86,103],[1506,0,15,70,80,110],[1494,0,22,64,74,116],[1485,0,28,58,64,121],[1478,0,35,51,56,125],[1465,0,49,38,45,132],[1457,0,61,25,28,136],[1453,0,67,2,2,138]],(p,v)=>{if(p.skin=[h.Head],p.front){const b=p.y,A=p.x;p.z+=at(A,12)*(at(b-1521,8)*17+at(b-1536,18)*8)+(5*at(b-1498,4)+4*at(b-1490,4))*at(A,20)-5*at(Yn(A)-28,18)*at(b-1555,11)+3*at(Yn(A)-37,16)*at(b-1523,16),p.s=313+A*.575}else p.s=1223-p.x*.546;p.t=v[5];const M=Yn(p.u),R=6+38*Qe(p.t,11,54)-21*Qe(p.t,91,123),P=p.front?313:1223;p.s=$n(p.s,P-R,P+R);const E=711+25*(1-Qe(p.t,24,57));p.sideS=$n(758-p.z*.55,E+3*Qe(p.t,94,135),791),p.sideT=$n(p.t,24,131),p.mix=Qe(M,.64,.92)*Qe(p.t,40,61),p.shade=1.02-.22*at(p.y-1452,14)},{count:36,steps:3}),_([[1503,0,8,52,48],[1460,0,5,49,48],[1426,0,5,48,51],[1390,0,3,59,56]],p=>{p.skin=[h.Head,h.Spine,1-Qe(p.y,1400,1480)],p.s=315+p.u*14,p.t=142+p.v*4,p.shade=.8});for(const p of[-1,1]){_([[1550,77,3,3,4],[1544,78,4,9,15],[1523,77,5,8,13],[1511,75,8,3,7]],v=>{v.x*=p,v.s=760-7*v.v,v.t=81+(1550-v.y)*.55,v.skin=[h.Head],v.shade=.84},{count:8});for(const v of[0,1])_([[1622,51,68,8,7],[1592,66,61,10,9],[1564,72,50,7,6],[1539,76,42,4,4],[1512,80,35,2.8,3],[1491,78,43,1.7,2],[1477,73,48,.4,.4]],M=>{M.x=(M.x*.954+v*3)*p,M.z-=v*10+6,M.y+=v*10,M.x+=p*(M.u*2+2)*Qe(1580-M.y,0,60),M.s=1208+M.u*6,M.t=48+M.v*8,M.shade=.71+.2*M.v,M.skin=[h.Head]},{count:6})}}if(t==="Ponytail"){_([[1557,0,-83,11,13],[1543,0,-101,23,22],[1528,0,-115,16,17],[1516,0,-124,21,20],[1504,0,-132,32,27],[1467,2,-151,43,36],[1410,3,-162,45,35],[1362,5,-160,38,30],[1310,2,-151,26,20],[1283,-5,-143,12,11],[1263,-11,-134,2,3]],p=>{const v=p.y;p.x+=Kt(p.angle*8+.029*v)*2,p.z+=Kt(p.angle*12-.016*v)*2,p.t=84+(1557-v)*.536,p.s=1224-p.x*.46,p.skin=[h.Head],p.shade=1+.18*Bi(p.angle*11+.02*v)+.08*Kt(29*p.angle+.037*v)},{count:24,steps:4}),_([[1544,0,-105,22,20],[1540,0,-109,26,23],[1527,0,-114,24,23],[1524,0,-115,19,19]],p=>{p.skin=[h.Head],p.s=1225+p.u*6,p.t=97+p.v*5,p.shade=.55},{count:16});for(const p of[-1,1])_([[1477,24,-147,8,16],[1424,38,-170,10,18],[1377,41,-172,8,16],[1325,30,-171,6,12],[1295,26,-172,4,6],[1279,19,-164,.6,1]],v=>{v.x*=p,v.y+=p*6,v.s=1225+v.u*9,v.t=134+(1477-v.y)*.35,v.skin=[h.Head],v.shade=.84+.21*v.v},{count:7})}if(t==="Ponytail")for(let p=0;p<9;p++){const v=p*2*Cl/9;_([[1509,0,-128,5,6],[1464,0,-153,8,7],[1412,0,-164,9,8],[1368,0,-165,7,6],[1309,0,-151,3,3],[1251+11*(p*3%5),0,-134,.35,.35]],M=>{const R=Qe(1509-M.y,0,210),P=24+16*at(M.y-1410,74)-16*R,E=v+.27*Kt(M.y*.027+p);M.x+=P*Bi(E)-7*R,M.z+=.8*P*Kt(E)+R*6*Kt(p),M.s=1224+M.u*6+9*Bi(v),M.t=119+(1509-M.y)*.43,M.shade=.85+.19*M.v+.09*Bi(p),M.skin=[h.Head]},{count:6,steps:3})}if(!i.length)throw Error("Unexpected dispatcher part "+t);const x=new hn;x.setAttribute("position",new Bt(i,3)),x.setAttribute("skinIndex",new Vo(o,4)),x.setAttribute("skinWeight",new Bt(a,4)),x.setAttribute("uv",new Bt(s,2)),x.setAttribute("profile",new Bt(u,3)),x.setAttribute("color",new Bt(l,3)),x.setIndex(c),x.computeVertexNormals();const g=x.attributes.normal,f=new F,w=new F;for(const[p,v]of d)f.fromBufferAttribute(g,p).add(w.fromBufferAttribute(g,v)).normalize(),g.setXYZ(p,f.x,f.y,f.z),g.setXYZ(v,f.x,f.y,f.z);r.geometry=x,r.material=e.clone();const T=r.material;T.vertexColors=!0,T.map.anisotropy=8,T.roughness=.78,/^(Head_1|Jacket|Boot|Satchel|Sleeve|Trousers|Ponytail)/.test(t)&&(T.onBeforeCompile=p=>{p.vertexShader=`attribute vec3 profile; varying vec3 alt;
`+p.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
alt=profile;`),p.fragmentShader=`varying vec3 alt;
`+p.fragmentShader.replace("#include <map_fragment>",`
          vec4 cloth=texture2D(map,vMapUv);
          // Retain the fine weave and facial detail in the nearest mip levels.
          vec2 dp=vec2(1.15/1536.,1.15/1024.);
          vec3 soft=(texture2D(map,vMapUv+vec2(dp.x,0.)).rgb+
                     texture2D(map,vMapUv-vec2(dp.x,0.)).rgb+
                     texture2D(map,vMapUv+vec2(0.,dp.y)).rgb+
                     texture2D(map,vMapUv-vec2(0.,dp.y)).rgb)*.25;
          cloth.rgb+=.48*clamp(cloth.rgb-soft,-cloth.rgb*.45,cloth.rgb*.45);
          diffuseColor *= mix(cloth,texture2D(map,alt.xy),alt.z);
        `)}),/Sleeve|Jacket/.test(t)&&(T.color.setRGB(.83,1.055,1.2),T.roughness=.91),t.startsWith("Trousers")&&T.color.setRGB(1,1.08,1.24),t==="Head_1"&&(T.roughness=.7,T.color.setRGB(1.06,1.04,1.03)),t==="Ponytail"&&(T.roughness=.51,T.color.setRGB(.87,.91,.96)),t==="Satchel"&&T.color.setRGB(1.12,1.08,.94),r.castShadow=!0,r.frustumCulled=!1}function k_(r){const e=r.getObjectByName("Jacket").material,t={};r.traverse(c=>{c.isSkinnedMesh&&(O_(c,e),t[c.name]=c)});const n=t.Ponytail.geometry.attributes.position,i=n.array.slice(),s=t.Satchel.geometry.attributes.position,a=s.array.slice(),o=t.Jacket.geometry.attributes.position,l=[];for(let c=0;c<o.count;c++){const d=o.getX(c),u=o.getY(c),h=o.getZ(c);u<1.04&&l.push({i:c,x:d,y:u,z:h,free:Qe(1.04-u,0,.14),fold:Kt(d*73+h*31),side:Math.tanh(16*d),front:Math.tanh(20*h)})}return(c,d,u,h,m)=>{for(const{i:_,x,y:g,z:f,free:w,fold:T,side:p,front:v}of l){const M=Math.max(0,-m*p*v);o.setXYZ(_,x,g+w*(.006*M+.002*T*c),f+v*w*(.012*M+.003*T*m+.002*c))}o.needsUpdate=!0;for(let _=0;_<n.count;_++){const x=i[_*3+1],g=Qe(1.53-x,0,.285);n.setXYZ(_,i[_*3]+d*g*g,x+.009*g*c+.5*d*d*g,i[_*3+2]-(.014*(c+1)+h)*g*g)}n.needsUpdate=!0;for(let _=0;_<s.count;_++){const x=a[_*3+1],g=Qe(1-x,0,.21);s.setXYZ(_,a[_*3]-.008*u*g,x+.006*c*g,a[_*3+2]+.019*u*g)}s.needsUpdate=!0}}const B_=2*Math.PI,Pl=1.3,{sin:xt,cos:Ln,abs:zi,min:hi,max:Gi,sqrt:Pd}=Math,{smoothstep:jt,damp:qn,lerp:Aa,clamp:Pn}=ti,sn=(...r)=>new F(...r),Zt=()=>new en,Ms=sn(1,0,0),mi=sn(0,1,0),Ra=sn(0,0,1),Cn=(r,e)=>Zt().setFromAxisAngle(r,e),Dl=r=>r-Math.floor(r),Nl=r=>Math.atan2(xt(r),Ln(r));function z_(r){const e=new un({transparent:!0,depthWrite:!1,uniforms:{strength:{value:1}},vertexShader:"varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float strength; void main(){float a=max(0.,1.-dot(p,p));gl_FragColor=vec4(.105,.06,.055,strength*a*a);}"}),t=new wt(new ni(.38,.57).rotateX(-Math.PI/2),e);return t.renderOrder=2,r.add(t),t}function H_(r,e){const{upper:t,lower:n,foot:i,ankle:s,thighOrigin:a,footQ:o}=r,l=n.position.length(),c=i.position.length(),d=s.clone().sub(a),u=d.length();d.normalize();const h=Pn((l*l-c*c+u*u)/(2*u),0,l),m=sn(r.sign*.09,0,1);m.addScaledVector(d,-m.dot(d)).normalize();const _=d.multiplyScalar(h).addScaledVector(m,Pd(Gi(0,l*l-h*h))).add(a),x=(w,T)=>Zt().setFromUnitVectors(mi.clone().applyQuaternion(w),T.normalize()).multiply(w),g=x(r.bindThigh,_.clone().sub(a)),f=x(r.bindShin,s.clone().sub(_));t.quaternion.copy(e.quaternion).invert().multiply(g),n.quaternion.copy(g).invert().multiply(f),i.quaternion.copy(f).invert().multiply(o).multiply(r.bindFoot)}function V_(r,e){const t=new Nn,n=r.scene,i={},s={},a=k_(n);t.add(n),e.add(t),n.traverse(q=>{q.isBone&&(i[q.name]=q,s[q.name]=q.quaternion.clone())});const o=i.Hips,l=i.Spine,c=i.Head;t.updateMatrixWorld(!0);const d=["R","L"].map((q,Ae)=>{const Ne=n.getObjectByName("Boot"+q),Le=i["Foot"+q],L=i["Thigh"+q],D=i["Shin"+q],U=Le.getWorldPosition(sn()),ne=Ne.geometry.attributes.position,Z=[];for(let Oe=0;Oe<ne.count;Oe++){const se=sn().fromBufferAttribute(ne,Oe);se.y<.055&&Z.push(se.sub(U))}const ue=i["Arm"+q],Fe=i["Forearm"+q],I=i["Hand"+q];return{side:q,sign:Ae?1:-1,boot:Ne,foot:Le,upper:L,lower:D,sole:Z,ankle:U,blob:z_(e),arm:ue,fore:Fe,hand:I,bindArm:ue.getWorldQuaternion(Zt()),bindFore:Fe.getWorldQuaternion(Zt()),bindHand:I.getWorldQuaternion(Zt()),shoulder:ue.position.clone(),bindThigh:L.getWorldQuaternion(Zt()),bindShin:D.getWorldQuaternion(Zt()),bindFoot:Le.getWorldQuaternion(Zt()),footQ:Zt(),thighOrigin:sn(),lock:null}}),u=d.map(q=>q.boot),h=Br.findByName(r.animations,"Walk").clone(),m=hi(...h.tracks.map(q=>q.times[0]));h.tracks.forEach(q=>q.shift(-m)),h.resetDuration();const _=new bd(n),x=_.clipAction(h);x.play();for(const q of d)q.armTrack=h.tracks.find(Ae=>Ae.name==="Arm"+q.side+".quaternion").createInterpolant();let g=0,f=0,w=0,T=null,p=.22,v=0,M=0,R=0,P=0,E=0,b=0,A=1,O=1,H=0,$=0,Y=0,G=0,J=0;function V(){T=null,M=R=P=E=b=v=0,J=Y=G=$=H=0,p=.22,A=1;for(const q of d)q.lock=q.planted=q.stop=q.base=null}function ce(q,Ae,Ne,Le,L,D){const{sign:U,ankle:ne,sole:Z}=q,ue=Pn((Ae-.58)/.42,0,1),Fe=jt(ue,0,1),I=xt(Math.PI*(ue+.052*xt(Math.PI*ue)))**2,Oe=Pn(Pl/L,.75,1.36),se=A<1&&q.stop,be=Pn((A-(q.sign===O?0:.46))/.54,0,1),he=se?jt(be,0,1):0,Ye=v*(1-.88*D),pe=-.205*(1-jt(Ae,0,.105)+jt(Ae,.87,.987)),Pe=.67*jt(Ae,.365,.64)*(1-jt(Ae,.64,.897)),Xe=se?q.stop.pitch*(1-he):(pe+Pe)*Ye;q.pitch=Xe;const tt=Oe*(.232-Ae+Fe),C=U*Aa(.094,.052,Ye)+U*(.012+.019*D)*I*v,y=sn(C,0,Aa(-U*.044,tt,Ye));se&&y.copy(q.stop.world).sub(t.position).applyAxisAngle(mi,-Le).divideScalar(Ne).lerp(sn(U*.094,0,-U*.044),he);const z=y.clone().multiplyScalar(Ne).applyAxisAngle(mi,Le).add(t.position);let K=0;if(Ae>=.58||v===0||se)q.lock=null;else{q.lock||(q.starting=v<.5&&!!q.planted,q.lock=(q.starting?q.planted:z).clone(),q.yaw=Le);const te=(q.starting?1:jt(v,.32,.87))*(1-jt(Ae,.41,.58)),_e=Aa(.082,.052,D)*Ne,oe=q.lock.clone().sub(z);oe.length()>_e&&q.lock.copy(z).add(oe.setLength(_e)),K=Pn(Nl(q.yaw-Le),-.56,.56)*te,y.lerp(q.lock.clone().sub(t.position).applyAxisAngle(mi,-Le).divideScalar(Ne),te)}q.base=y.clone(),q.planted=y.clone().multiplyScalar(Ne).applyAxisAngle(mi,Le).add(t.position);const ee=U*(.115-.065*v)+K+.24*M*I;q.footQ.copy(Cn(mi,ee)).multiply(Cn(Ms,Xe));const j=Ln(Xe),Te=xt(Xe);let ae=1;for(const te of Z)ae=hi(ae,j*te.y-Te*te.z);const we=(Xe>0?.166:-.056)*(1-j)+.099*Te;q.clearance=(.056-.011*D)*I*v,se&&(q.clearance=q.stop.clearance*(1-he)+q.stop.lift*xt(Math.PI*be)**2),ne.set(y.x+xt(ee)*we,-ae+q.clearance,y.z+Ln(ee)*we),q.thighOrigin.copy(q.upper.position).applyQuaternion(o.quaternion).add(o.position)}function de(q,Ae,Ne,Le){const{arm:L,fore:D,hand:U,side:ne,sign:Z,armTrack:ue,bindArm:Fe,bindFore:I,bindHand:Oe}=q,se=Zt().fromArray(ue.evaluate(x.time)).multiply(s[L.name].clone().invert()),be=2*Math.atan2(se.x*Math.sign(se.w),zi(se.w)),he=Z*Ln(Ae-.21),Ye=Z*Ln(Ae-.52),pe=Z*xt(Ae-.25),Pe=xt(w*1.53+Z*.69)*(1-v),Xe=Ne*(ne==="R"?.95:1),tt=.087+(.57*be-.151*he+.014*xt(2*Ae-.6)+.032)*Xe+.03*M*Z+.009*Pe,C=.22+(.126+.09*Ye+.043*pe+.022*xt(2*Ae-.9))*Xe+.07*zi(M),z=-.061+(ne==="R"?.103+(.06+.021*v)*jt(.02-tt,-.19,.12):0)+.036*zi(M)+.014*Xe*(1-he);L.position.copy(q.shoulder),L.position.y+=.004*he*Xe+.002*Le,L.position.z+=.01*he*Xe;const K=Cn(Ra,Z*z).multiply(Cn(Ms,tt)).multiply(Fe),ee=Cn(Ra,Z*(z-.055-.055*Gi(0,Ye)*Xe)).multiply(Cn(Ms,tt-C)).multiply(I),j=Cn(Ra,Z*(z-.084)).multiply(Cn(Ms,tt-.57*C-.084*pe*Xe)).multiply(Cn(mi,Z*(.2+.085*Ye*Xe))).multiply(Oe);L.quaternion.copy(K),D.quaternion.copy(K).invert().multiply(ee),U.quaternion.copy(ee).invert().multiply(j)}function ge(q,Ae,Ne,Le,L=0){const{scale:D,rate:U,shadow:ne}=Le;t.scale.setScalar(D),t.rotation.y=Ne,w+=q,g+=Ae;const Z=T===null?0:Nl(Ne-T);T=Ne;const ue=q?Ae/(D*q):0,Fe=q?Z/q:0,I=jt(zi(Fe),.65,5.8);M=qn(M,Pn(Fe/6,-1,1),12,q),Y=qn(Y,I,I>Y?18:11,q),R=qn(R,Pn(L*.72+M*.25,-.76,.76),16,q);const Oe=q?Pn((ue-$)/q,-6,6):0;G=qn(G,Oe/6,9,q),$=ue;const se=Gi(jt(ue,.008,.53),I),be=se<.67&&se<v-.09;if(se>.04&&(!be&&A===1||se>v||se>.67)){A=1;for(const oe of d)oe.stop=null}else if(v>.08&&A===1&&d[0].base&&(be||se<.04)){A=0,O=p>.5?-1:1;for(const oe of d){const ve=hi(.052,oe.base.distanceTo(sn(oe.sign*.094,0,-oe.sign*.044))*.27);oe.stop={world:oe.planted.clone(),clearance:oe.clearance,pitch:oe.pitch,lift:ve}}}A=hi(1,A+q/.43),v=qn(v,se,se>v?13:10,q),v<.001&&(v=0);const he=Ae*U/(Pl*D),Ye=Gi(0,zi(Z)/Math.PI*1.18-he)*I;f+=he,p=Dl(p+he+Ye),v===0&&(p=.22),x.setEffectiveWeight(v),x.time=p*h.duration,_.update(0);const pe=p*B_,Pe=xt(w*1.82)*(1-v),Xe=Ln(pe-.13),tt=xt(pe-.08),C=-Ln(pe*2-.4),y=v*(1-.64*Y),z=.128*Xe*y-.075*M;o.position.set(-.034*tt*v+(.016+.003*xt(w*.93))*(1-v),.786-.02*v+.018*C*y-.011*Y,.008*xt(2*pe-.62)*y),o.quaternion.setFromEuler(new Xt(.018*v,z,-.052*tt*v+.041*(1-v),"YXZ"));for(const oe of d)ce(oe,Dl(p+(oe.sign>0?.5:0)),D,Ne,U,Y);let K=0;for(const oe of d){const ve=oe.thighOrigin.clone().sub(oe.ankle),fe=oe.lower.position.length()+oe.foot.position.length()-.003,ze=ve.y-Pd(Gi(0,fe*fe-ve.x*ve.x-ve.z*ve.z));K=Gi(K,ze>.014?ze:Math.max(0,ze+.014)**2/.056)}o.position.y-=K;for(const oe of d)oe.thighOrigin.y-=K,H_(oe,o);const ee=-.127*Ln(pe-.38)*y+.38*R-.046*(1-v),j=(.064+.011*xt(pe*2-.6))*y+.012*Pe+.048*G,Te=Zt().setFromEuler(new Xt(j,ee,.042*xt(pe-.27)*v-.075*M-.017*(1-v),"YXZ"));l.quaternion.copy(o.quaternion).invert().multiply(Te),l.position.y=.15996+.003*Pe,c.quaternion.copy(Te).invert().multiply(Zt().setFromEuler(new Xt(.011*xt(pe*2-.4)*v+.007*Pe,R-.025*Xe*v-.1*(1-v)+.035*xt(w*.93),-.026*M,"YXZ")));const ae=Pn(ue/1.68,0,1.1)*(1-.75*Y);J=qn(J,ae,ae>J?10:8,q);const Re=J*(Le.armSwing??1)*jt(v,0,.25);for(const oe of d)de(oe,pe,Re,Pe);const we=-.032*xt(pe-.83)*v-.071*M+.004*Pe;for(let oe=0;oe<3;oe++)E+=((we-P)*112-14*E)*q/3,P+=E*q/3;H=qn(H,.017*y+.027*G+.013*zi(M),8,q),b=qn(b,xt(pe-.52)*v+M*.6-G*.48,11,q),a(v*xt(2*pe-1.4),P,b,H,y*Ln(pe-.35)),n.position.y=0,t.updateMatrixWorld(!0);let te=1/0;const _e=sn();for(const oe of d){let ve=1/0;for(let fe=0;fe<oe.boot.geometry.attributes.position.count;fe++)oe.boot.getVertexPosition(fe,_e).applyMatrix4(oe.boot.matrixWorld),ve=hi(ve,_e.y);oe.y=ve,te=hi(te,ve)}n.position.y=-te/D;for(const{blob:oe,foot:ve,y:fe}of d)oe.position.setFromMatrixPosition(ve.matrixWorld),oe.position.y=.001,oe.rotation.y=Ne,oe.scale.setScalar(D),oe.translateZ(.055*D),oe.material.uniforms.strength.value=hi(1,ne*1.7)*Math.exp(-17*(fe-te)/D);t.updateMatrixWorld(!0)}return{root:t,rig:n,boots:u,animate:ge,reset:V,stats:()=>({travel:g,cycles:f,weight:v,phase:p,turn:M,look:R})}}function G_(r,e,t,n,i){const s=new Set,a=["KeyW","ArrowUp","KeyS","ArrowDown","KeyA","ArrowLeft","KeyD","ArrowRight"],o=r.firstElementChild,l=r.parentElement;let c=null,d=0,u=0;window.addEventListener("keydown",f=>{i()&&(a.includes(f.code)&&!f.ctrlKey&&!f.metaKey&&!f.altKey&&!f.target.matches("input")&&(f.preventDefault(),n(),s.add(f.code)),f.code==="F2"&&(f.preventDefault(),f.repeat||e()),f.code==="Escape"&&n())}),window.addEventListener("keyup",f=>s.delete(f.code)),l.addEventListener("pointerdown",f=>{if(!i()||f.pointerType!=="mouse"||f.button!==0||f.target!==l||c!==null)return;const w=l.getBoundingClientRect();t((f.clientX-w.left)/w.width,(f.clientY-w.top)/w.height)});function h(f){if(f.pointerId!==c)return;const w=r.getBoundingClientRect(),T=w.width*.31,p=f.clientX-w.left-w.width/2,v=f.clientY-w.top-w.height/2,M=Math.hypot(p,v),R=Math.max(M,T);d=M>T*.08?p/R:0,u=M>T*.08?v/R:0,o.style.transform="translate("+d*T+"px,"+u*T+"px)"}function m(){d=u=0,c=null,o.style.transition="transform .13s ease-out",o.style.transform="none"}r.onpointerdown=f=>{!i()||c!==null||(n(),c=f.pointerId,r.setPointerCapture(c),o.style.transition="none",h(f))},r.onpointermove=h,r.onpointercancel=r.onlostpointercapture=r.onpointerup=f=>{c===f.pointerId&&m()};const _=()=>{s.clear(),n(),m()};window.addEventListener("blur",_),document.addEventListener("visibilitychange",_);const x=f=>Number(s.has(a[f])||s.has(a[f+1])),g=()=>{const f=d+x(6)-x(4),w=u+x(2)-x(0),T=Math.max(1,Math.hypot(f,w));return[f/T,w/T]};return g.clear=_,g}const W_=[1672,941],X_="左上原点，像素，右下为正，按脚底中心判定。原图与标注等比同步缩放。",$_=[[510,885],[567,747],[592,623],[580,500],[546,452],[495,431],[184,407],[182,397],[492,417],[610,435],[720,469],[782,514],[820,572],[855,617],[912,570],[1015,520],[1198,484],[1320,458],[1410,445],[1325,473],[1214,511],[1128,555],[1057,638],[1055,700],[1160,885]],q_="blocked",Y_=[707,823],j_={feet:[1300,475],optional:!0,clickRectXYWH:[1240,253,120,242],requiresProximity:!1},K_=[[298,290,118,157],[1090,581,435,337],[306,659,223,265]],Z_="紫框仅供检查遮挡，不能直接作为透明遮罩。农户热区按最终立绘调整。",Dd={imageSize:W_,coordinates:X_,walkable:$_,outside:q_,spawn:Y_,farmer:j_,occluderReviewXYWH:K_,notes:Z_};function J_(r,e,t){return .62*Math.sin(e*.006+t*.004-r*.64)+.38*Math.sin(e*.013-t*.005-r*1.07)}const Q_=[[12,774],[55,700],[124,643],[226,597],[263,573],[284,500],[450,500],[483,477],[497,480],[485,565],[433,611],[387,640],[376,688],[328,720],[294,774],[215,783],[120,812],[65,778]],ex=[[[680,359],[951,343],[1240,346],[1493,340],[1508,393],[1389,419],[1170,447],[1047,450],[933,420],[779,405]],[[1254,601],[1341,523],[1443,477],[1544,435],[1672,423],[1672,932],[1540,858],[1450,811],[1330,722]],[[401,52],[505,6],[825,0],[973,0],[929,49],[764,44],[685,120],[571,108],[529,186],[448,137]]];function Ul(r,e,t=!1){const n=document.createElement("canvas");n.width=r,n.height=e;const i=n.getContext("2d");i.fillStyle="black",i.fillRect(0,0,r,e);function s(o,l){i.beginPath();for(const c of o)i.lineTo(...c);i.closePath(),i.fillStyle=l,i.fill()}if(t)i.scale(r/694,e/390),i.filter="blur(5px)",s([[0,130],[61,136],[113,145],[82,163],[55,209],[52,243],[29,299],[0,309]],"lime"),s([[248,135],[448,136],[449,149],[390,166],[353,194],[339,181],[310,167]],"lime"),s([[510,155],[546,155],[559,172],[551,196],[497,210]],"lime"),i.filter="blur(10px)",s([[354,199],[389,177],[449,155],[402,177],[372,207],[364,250],[389,302],[344,293],[358,251]],"blue");else{i.filter="blur(6px)",s(Q_,"red");for(const o of ex)s(o,"lime");i.save(),i.beginPath(),i.rect(0,473,r,e-473),i.clip(),i.filter="blur(17px)",s(Dd.walkable,"blue"),i.restore()}const a=new Dh(n);return a.generateMipmaps=!1,a.minFilter=Nt,a}function tx(r,e){const n=["293 335 414 336 415 425 391 425 391 353 318 353 320 423 295 423","351 333 353 318 350 310 349 300 366 300 365 313 363 320 366 333","354 350 362 350 364 397 369 406 350 406 354 396","318 405 391 407 391 435 318 435","333 296 337 292 351 290 374 291 385 294 386 298 378 302 360 303 342 302 333 299 334 297 340 298 355 300 374 299 382 296 369 293 345 293 336 296","1270 530 1310 492 1318 492 1309 474 1335 493 1354 477 1360 465 1362 478 1387 458 1389 444 1396 467 1423 447 1444 440 1432 415 1453 434 1493 431 1493 612 1270 612"].map(i=>{const s=e.cloneNode();s.removeAttribute("id");const a=i.split(" ").map(Number),o=[];for(let l=0;l<a.length;l+=2)o.push(a[l]*100/1672+"% "+a[l+1]*100/941+"%");return s.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;clip-path:polygon("+o.join(",")+")",r.insertBefore(s,r.querySelector("#bounds")),s});return([i,s])=>n.forEach((a,o)=>{a.hidden=o===5?i<1190||s>540:i>530||s>452})}function nx(r,e,t){const n=new dd,i=new Os(-1,1,1,-1,0,1),s=e.naturalWidth,a=e.naturalHeight,o=new vt(e);o.minFilter=Nt,o.generateMipmaps=!1,o.needsUpdate=!0;const l=tx(r,e),c={value:0},d={art:o,areas:Ul(s,a)};let u;const h=new un({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{art:{value:o},areas:{value:d.areas},clock:c,portrait:{value:!1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      uniform sampler2D art,areas;
      uniform float clock;
      uniform bool portrait;
      varying vec2 v;
      float hash(vec2 p){
        p=fract(p*vec2(.1031,.11369));
        p+=dot(p,p.yx+19.19);
        return fract(p.x*p.y);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                   mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
      }
      void main(){
        vec3 mask=texture2D(areas,v).rgb;
        float a=portrait?1.:max(max(mask.r,mask.g),mask.b);
        if(a<.015)discard;
        vec2 size=vec2(1672.,941.);
        vec2 p=v*size;
        float t=clock;
        float ripple=sin(.26*p.y+.047*p.x-2.5*t+sin(.052*p.x+t));
        float wave=sin(.093*p.y+.023*p.x-1.31*t);
        float gust=.62*sin(.006*p.x+.004*(941.-p.y)-.64*t)
                  +.38*sin(.013*p.x-.005*(941.-p.y)-1.07*t);
        // Increasing phase moves toward smaller screen y (the horizon).
        float depth=clamp(1.-v.y-.32,0.,.68);
        float phase=10.*log(1.+depth*5.)+t*2.12+.003*p.x+.38*sin(p.x*.021+t*.34);
        float crest=sin(phase)*(.71+.29*sin(.82*t+.007*p.x));
        float bend=(.32*gust+crest+.12*sin(phase*2.+p.x*.15))
                  *mix(.75,4.1,smoothstep(.0,.5,depth));
        vec2 drift=mask.r*vec2(ripple*.85+wave*.68,wave*.63+ripple*.48)
                  +mask.g*vec2(bend,-abs(bend)*.43);
        vec3 col=texture2D(art,v+drift/size).rgb;
        if(mask.b>.015){
          // Screen-space grain shrinks with distance. Keep the painted color
          // as a base, mixing dry fines and darker compacted ground over it.
          float scale=mix(.46,1.35,smoothstep(.07,.49,v.y));
          float patches=.65*noise(p*.032)+.35*noise(p*.081);
          float edge=1.-smoothstep(.48,.96,mask.b+(patches-.5)*.52);
          float grain=noise(p*scale)-.5;
          vec3 soil=col*mix(vec3(.93,.93,.91),vec3(1.055,1.04,1.02),patches);
          vec2 cell=p*vec2(.124,.19)*scale;
          vec2 local=fract(cell)-.5;
          float radius=hash(floor(cell));
          float stone=smoothstep(.76,.98,radius)*(1.-smoothstep(.18,.36,length(local)));
          soil=mix(soil+grain*.026,soil*.79+vec3(.092,.095,.10)+local.y*.18,stone*.68);
          float grass=edge*smoothstep(.28,.68,patches+grain*.19);
          soil*=mix(vec3(1.),vec3(.83,.98,.76),grass);
          col=mix(col,soil,smoothstep(.02,.54,mask.b)*.8);
        }
        col*=1.+gust*(mask.g*.012+mask.b*.016)+mask.g*crest*.034;
        float light=smoothstep(.6,.93,col.r)*max(0.,ripple*wave);
        gl_FragColor=vec4(col+mask.r*light*vec3(.12,.105,.08),a);
      }`});return n.add(new wt(new ni(2,2),h)),t.autoClear=!1,(m,_,x,g=!0,f=null)=>{if(l(g&&!f?_:[800,800]),t.clear(),x&&g){if(f&&!u){const T=new vt(f);T.needsUpdate=!0,u={art:T,areas:Ul(s,a,!0)}}const w=f?u:d;h.uniforms.art.value=w.art,h.uniforms.areas.value=w.areas,h.uniforms.portrait.value=!!f,c.value=m,t.render(n,i)}}}const Nd=["pool","plain","reservoir"],Ca={title:"第一篇 · 分水有度",knowledge:["分配水资源时，应当统筹考虑平原和丘陵地区的用水需求。","丘陵灌区主要在夏季、秋季提前蓄水。"],basis:["《四川省都江堰水利工程管理条例》","第三十一条第一款、第三款。"]},ix={3:["秋收有余","平原用水3滴，水库蓄水2滴。","今年的秋收收益增加，冬季可维修2项工程。"],2:["蓄水备春","平原用水2滴，水库蓄水3滴。","为来年春灌储备了更多水，冬季可维修1项工程。"]};function Ro(r){return Array.isArray(r)&&r.length===5&&r.every((e,t)=>e?.id===t+1&&Nd.includes(e.location))}function Bs(r){if(!Ro(r))throw Error("水滴数据异常");const e=s=>r.filter(a=>a.location===s).length,t=e("plain"),n=e("reservoir"),i=e("pool");return{totalWater:5,plainWater:t,reservoirWater:n,remainingWater:i,canConfirm:i===0&&t>=2&&n>=2&&t+n===5}}function zr(r){const e=Ro(r?.drops)?r.drops.map(({id:s,location:a})=>({id:s,location:a})):Array.from({length:5},(s,a)=>({id:a+1,location:"pool"})),t=Bs(e),n=r?.confirmed===!0&&t.canConfirm,i=n?["book","complete"].includes(r.phase)?r.phase:"result":"draft";return{autumn:{drops:e,...t,confirmed:n,phase:i,repairSlots:n?t.plainWater===3?2:1:0,storedWater:n?t.reservoirWater:0,history:!n&&Array.isArray(r?.history)?r.history.filter(Ro):[]},lawBook:{unlockedChapters:n?[1]:[]}}}function rx(r,e,t){return r.confirmed||!Nd.includes(t)||!r.drops.some(n=>n.id===e&&n.location!==t)?!1:(r.history.push(r.drops),r.drops=r.drops.map(n=>n.id===e?{id:e,location:t}:n),Object.assign(r,Bs(r.drops)),!0)}function sx(r){return r.confirmed||!r.history.length?!1:(r.drops=r.history.pop(),Object.assign(r,Bs(r.drops)),!0)}function ax(r){const e=r.autumn;return e.confirmed||!Bs(e.drops).canConfirm?!1:(Object.assign(r,zr({drops:e.drops,confirmed:!0})),!0)}const ox=""+new URL("book-B8nKnog-.png",import.meta.url).href,cx=""+new URL("canal-C4Z1cNbv.webp",import.meta.url).href,lx=""+new URL("dam-C5C7mWw9.webp",import.meta.url).href,dx=""+new URL("damage-Ck0Hkz_1.webp",import.meta.url).href,ux=""+new URL("drop-BjAmPU8P.png",import.meta.url).href,hx=""+new URL("factory-BGidP-uR.webp",import.meta.url).href,fx=""+new URL("forecast-zjlT-73L.webp",import.meta.url).href,px=""+new URL("mud-EfL1cfEs.webp",import.meta.url).href,mx=""+new URL("pipe-CFjCs4n_.webp",import.meta.url).href,gx=""+new URL("song-bold-PB1db_L2.woff",import.meta.url).href,_x=""+new URL("song-kH2ynuR_.woff",import.meta.url).href,xx=""+new URL("title-DrtHOF0h.webp",import.meta.url).href,vx=""+new URL("winter-CkfX_ZWT.webp",import.meta.url).href,yx=`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">
<meta name="theme-color" content="#071d18">
<title>芒种之前 · 第二幕 冬修之议</title>
<link rel="stylesheet" href="style.css">
<link rel="preload" href="art/winter.webp" as="image">
</head>
<body>
<main id="stage" aria-label="芒种之前，第二幕冬修之议">
  <div id="scene"></div>
  <div id="overlay" hidden></div>
  <div id="toast" role="status" aria-live="polite"></div>
</main>
<script src="rules.js"><\/script>
<script src="game.js"><\/script>
</body>
</html>
`,bx=`@font-face{font-family:Shu;src:url(art/song.woff) format("woff");font-weight:400;font-display:swap}
@font-face{font-family:Shu;src:url(art/song-bold.woff) format("woff");font-weight:700;font-display:swap}
:root{--ink:#12392e;--gold:#f6e1a7;--paper:#fff7dc;--edge:#bca273;--shadow:0 2px 3px #011b17,0 1px 9px #051b14}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;touch-action:manipulation}
html,body{height:100%;width:100%;margin:0;background:#081613;color:var(--paper);overflow:hidden}
body,button{font:400 24px/1.48 Shu,"STSong","Songti SC","SimSun","Noto Serif CJK SC",serif;letter-spacing:1.1px}
button{color:inherit;background:none;border:0;padding:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:12px;white-space:nowrap;text-shadow:inherit}
button:disabled{cursor:default}
button:focus-visible,[tabindex]:focus-visible{outline:3px solid #ffe6a7;outline-offset:5px;border-radius:3px}
[hidden]{display:none!important}
img,svg{display:block;-webkit-user-drag:none;pointer-events:none}svg{flex-shrink:0}
p,h1,h2,h3{margin:0}p{line-height:1.6}
#stage{position:absolute;width:1280px;height:720px;overflow:hidden;isolation:isolate;transform-origin:top left;background:#102d25}
#scene,#overlay,.screen,.dim,.bg,.field,.gradient,.sky{position:absolute;inset:0}
.screen,.dim{animation:appear .38s both}
.bg{background-size:100% 100%;background-position:center;pointer-events:none}
.winter{background-image:url(art/winter.webp)}
.gradient{pointer-events:none;background:radial-gradient(ellipse 610px 225px at 1% 5%,rgba(4,37,34,.99) 0%,rgba(6,43,36,.7) 40%,transparent 94%),radial-gradient(ellipse 430px 180px at 96% 0%,#051f1d99,transparent 90%),linear-gradient(transparent 64%,#052d2418 73%,rgba(3,34,27,.94) 100%)}
.sky{pointer-events:none;overflow:hidden}
.flake{position:absolute;top:-20px;background:white;border-radius:100%;box-shadow:0 0 4px #fff8;animation:snowfall linear infinite}
@keyframes snowfall{to{transform:translate(var(--swing),1550px)}}
@keyframes appear{from{opacity:0}to{opacity:1}}
@keyframes pop{0%{transform:translateY(12px);opacity:0}100%{transform:none;opacity:1}}
@keyframes bob{50%{transform:translateY(-7px)}}
@keyframes pulse{50%{filter:drop-shadow(0 0 12px #fff5b8)}}
@keyframes stamp{0%{transform:rotate(-16deg) scale(2.6);opacity:0}75%{transform:rotate(-11deg) scale(.88);opacity:1}100%{transform:rotate(-11deg) scale(1)}}
@keyframes travel{to{stroke-dashoffset:-44}}
@keyframes leak{0%{transform:translateY(0);opacity:1}100%{transform:translateY(45px);opacity:0}}
@keyframes run{to{transform:translate(-10px,55px);opacity:0}}
@keyframes sheen{0%{opacity:0}32%{opacity:.82}100%{opacity:0;transform:translateY(32px) scaleX(1.6)}}
@keyframes wrong{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.wrong{animation:wrong .15s 2}
.hud{position:absolute;top:21px;left:27px;text-shadow:var(--shadow);pointer-events:none}
.hud h1{display:flex;gap:14px;align-items:center;height:58px;font-size:25px;font-weight:400}
.title{width:238px;height:79px;object-fit:contain;filter:drop-shadow(0 2px 2px #00201b);margin-left:-8px}
.hud p{font-size:26px;line-height:1.55}
.hud small,.hud .brief{font-size:21px;color:var(--gold);pointer-events:auto;letter-spacing:1.15px;display:flex;align-items:center;gap:10px}
.hud .brief:hover{text-decoration:underline;text-underline-offset:6px}
.nav{position:absolute;right:42px;top:20px;display:flex;gap:13px;align-items:center}
.btn{position:relative;isolation:isolate;font-size:26px;letter-spacing:2px;min-height:65px;min-width:159px;padding:9px 24px;transition:filter .16s,transform .16s;filter:drop-shadow(0 3px 5px #001f1b4a);text-shadow:0 1px 3px #0b2118}
.btn:before,.btn:after{content:"";position:absolute;inset:0;z-index:-2;border-radius:7px;background:linear-gradient(180deg,#194536f2,#0a3029eb);border:1.5px solid #a8ae80}
.btn:after{inset:5px;border:1px solid #d7be733f;background:none;border-radius:3px;z-index:-1}
.btn svg{color:var(--gold)}
.btn.icon,.btn.round{width:65px;min-width:65px;padding:0}
.btn.round:before,.btn.round:after{border-radius:50%}
.btn.primary:before,.btn.primary:after{clip-path:polygon(9px 0,calc(100% - 9px) 0,100% 10px,100% calc(100% - 10px),calc(100% - 9px) 100%,9px 100%,0 calc(100% - 10px),0 10px);border-radius:0;border:0;background:linear-gradient(130deg,#ffeead,#a78547,#f8e8a1,#ab8b4d)}
.btn.primary:after{inset:2px;background:linear-gradient(#2c5b43,#0b352b);box-shadow:inset 0 0 0 4px #173f30,inset 0 0 0 5px #d7bd774a}
.btn.cream{color:#203927;text-shadow:none;font-weight:700}
.btn.cream:before{background:linear-gradient(120deg,#fff9db,#f2e3bc);border:1px solid #edd798}
.btn.cream:after{border-color:#ae9159}
.btn:disabled{filter:grayscale(1) brightness(.76)}
.btn:not(:disabled):active,.marker:active,.plainLink:active{transform:scale(.965)}
@media(hover:hover){.btn:not(:disabled):hover{filter:brightness(1.18) drop-shadow(0 0 5px #ffe38566)}.marker:hover .portrait{transform:translateY(-6px) scale(1.06);box-shadow:0 0 26px #ffdf8a}.plainLink:hover{color:#fdd283}}
.marker{position:absolute;top:31.5%;left:var(--x);width:300px;margin-left:-150px;flex-flow:column;gap:0;isolation:isolate;text-shadow:var(--shadow)}
.marker:before{content:"";position:absolute;inset:59px -56px -55px;z-index:-1;background:radial-gradient(ellipse closest-side,#042519ee 5%,#05251de0 33%,#062a20a6 61%,transparent 100%)}
.portrait{width:112px;height:112px;border-radius:50%;border:3px solid #f9edc8;background:#3e5d46 center/cover no-repeat;box-shadow:0 0 0 2px #665539cc,0 3px 14px #0618149e,inset 0 0 14px #3f301c91;transition:.23s}
.plate{display:grid;place-items:center;position:relative;isolation:isolate;color:#202a1c;text-shadow:none;padding:0 27px;height:47px;min-width:188px;filter:drop-shadow(0 2px 3px #1a1c12a1);font-size:25px;font-weight:bold;letter-spacing:1.8px}
.plate svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.marker .plate{margin-top:-22px}
.marker strong{color:#ffe6a9;font-size:25px;line-height:1.5;margin-top:5px;letter-spacing:1px}
.marker small{font-size:21px;color:#fffbe6}
.marker.done .portrait{filter:brightness(.75)}
.ticked{position:absolute;color:var(--paper);top:50px;left:167px;border-radius:50%;background:#19593e;border:2px solid var(--gold);padding:6px}
.marker.done strong{color:#bdfbd5}
.marker.closed .portrait{filter:grayscale(.8)}
.left,.right{position:absolute;bottom:42px}
.left{left:42px}.right{right:49px}
.footnote,.drops{position:absolute;left:50%;transform:translateX(-50%);display:flex;align-items:center;justify-content:center;gap:14px;white-space:nowrap;text-shadow:var(--shadow)}
.footnote{bottom:12px;font-size:21px;letter-spacing:2px}
.drops{bottom:48px;gap:25px}
.gem{filter:drop-shadow(0 0 10px #62fce199);width:56px;animation:bob 3.5s infinite ease-in-out}
.gem img{width:100%;clip-path:polygon(49% 1%,59% 19%,76% 38%,91% 56%,94% 69%,92% 79%,85% 88%,74% 94%,61% 98%,42% 98%,28% 95%,16% 89%,8% 80%,5% 69%,8% 58%,16% 46%,31% 30%,42% 17%)}
.gem:nth-child(2){animation-delay:-1.2s}.gem:nth-child(3){animation-delay:-2.5s}
.local .hud h1{height:48px;font-size:24px;letter-spacing:2px;color:var(--gold)}
.local .title{width:188px;height:63px}
.local .hud p{font-size:22px;color:var(--paper);margin-top:6px}
.local .nav{right:30px}
.local .btn{font-size:22px}
.local .gradient{background:radial-gradient(ellipse 625px 180px at 5% 0%,#032822fa,#07271fd1 40%,transparent 90%),linear-gradient(transparent 74%,#011e19e0)}
.field{background:#163f35;overflow:hidden}
.field img.full,.field canvas{width:100%;height:100%;position:absolute;inset:0;object-fit:fill}
#mud{cursor:crosshair;touch-action:none}
.ripple{position:absolute;border-radius:100%;border:3px solid #f8fffdd4;box-shadow:0 0 8px #b2edea66;width:65px;height:11px;pointer-events:none;opacity:0;animation:sheen 1.9s infinite}
.workhud{position:absolute;bottom:15px;left:0;right:0;display:flex;gap:12px;flex-direction:column;align-items:center;pointer-events:none;font-size:25px;text-shadow:var(--shadow)}
.meter{display:flex;align-items:center;gap:16px;color:var(--gold);font-size:21px;line-height:1.25}
.track{border-radius:5px;border:1px solid #f4e2abbd;background:#0a2b2570;height:10px;width:193px;overflow:hidden}
.track i{height:100%;display:block;background:linear-gradient(to right,#3ac9b1,#c8ffe3);transition:width .2s}
.drag{cursor:grab;touch-action:none;position:relative;z-index:1}
.drag.chosen,.dropTarget.aim{filter:drop-shadow(0 0 10px #fcde6f) brightness(1.12)}
.drag.dragging{cursor:grabbing;z-index:12;pointer-events:none}
.drag.dragging .gem{animation:none}
.drag.dragging .rock{transform:scale(1.09)}
.drag.chosen:after{content:"";position:absolute;bottom:-8px;width:50%;height:3px;background:var(--gold);border-radius:9px}

/* 塘堰与管网 */
.leakArt{position:absolute;inset:0;background:url(art/damage.webp) center/100% 100%;pointer-events:none;transition:opacity .42s;clip-path:inset(48% var(--r) 0 var(--l))}
.leakArt.fixed,.gap.fixed{opacity:0;pointer-events:none}
.gap{position:absolute;border:3px dashed #fff0a7;border-radius:9px;box-shadow:0 0 12px #ffbc4466,inset 0 0 17px #e2ae4c66;transition:opacity .23s}
.gap:after{content:"";position:absolute;inset:-18px}
.gap b,.rock b{display:grid;place-items:center;font-size:22px;font-weight:700;width:38px;height:38px;line-height:1;border-radius:50%;color:#fff3c9;background:#0a352de6;box-shadow:0 0 0 1.5px #e5d391}
.spray{position:absolute;width:4px;height:15px;opacity:.6;pointer-events:none;background:linear-gradient(transparent,#fff);animation:run .6s ease-in infinite}
.quarry{position:absolute;bottom:53px;display:flex;left:50%;transform:translateX(-50%);gap:40px;align-items:center}
.quarry button{width:163px;height:76px;filter:drop-shadow(0 4px 5px #031911ba)}
.rock{display:grid;place-items:center;width:100%;height:100%;background:url(art/dam.webp) center 70%/690% auto;border:2px solid #e5d6ac;border-radius:13px 9px 14px 12px;box-shadow:inset 0 6px 7px #fff9da91,inset 0 -8px 5px #342f26b0}
.rock.r1{background-position:50% 59%;width:177px;height:85px}
.rock.r2{background-position:82% 70%;border-radius:8px 17px 11px 6px}
.dam .workhud{bottom:9px}.dam .meter{display:none}
.dam .gradient{background:radial-gradient(ellipse 625px 180px at 5% 0%,#032822fa,#07271fd1 40%,transparent 95%),linear-gradient(transparent 65%,#011e19dd)}
.plumbing{position:absolute;top:21%;left:32.35%;width:35.3%;height:60%;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);box-shadow:0 4px 14px #0007;background:#0b302e80}
.tube{position:relative;border:1px solid #d9c79655;box-shadow:inset 0 0 18px #001c1e6e;outline-offset:-4px!important}
.tube svg{height:100%;width:100%;position:absolute;inset:0;overflow:visible;transition:transform .28s cubic-bezier(.2,.8,.3,1.25);filter:drop-shadow(2px 4px 3px #00171587)}
.tube:hover,.tube:focus-visible{background:#f8df8e29}
.wet{opacity:0;transition:opacity .3s}.flow .wet{opacity:1}
.flow .stream{animation:travel 1s linear infinite}
.inlet,.outlet{width:8.1%;position:absolute;top:26.7%;background:linear-gradient(#585740,#ada986 10%,#e7d6ab 22%,#928364 45%,#70634a 75%,#473a29 95%);border-radius:3px;box-shadow:0 3px 6px #0008;height:8.5%;pointer-events:none}
.inlet{right:67.65%}.outlet{left:67.65%}
.inlet:before,.outlet:before{content:"";position:absolute;left:0;right:0;top:30%;height:38%;background:#06221f;box-shadow:0 0 5px #fff5}
.inlet:before,.win .outlet:before{background:#57e9de;box-shadow:0 0 14px #50fcff}
.inlet span,.outlet span{position:absolute;top:-40px;font-size:21px;color:#fffce9;left:0;right:0;text-align:center;text-shadow:var(--shadow);white-space:nowrap}
.bead{background:#74fcff;box-shadow:0 0 9px #fff;width:10px;height:15px;position:absolute;border-radius:70% 50% 70% 50%;animation:leak .88s infinite ease-in}
.plumbing.win{box-shadow:0 0 24px #83ffdfc7}
.pipe .workhud{bottom:11px}.pipe .gradient{background:radial-gradient(ellipse 625px 180px at 5% 0%,#032822fa,#07271fd1 40%,transparent 90%),linear-gradient(transparent 70%,#011e19fa)}
/* 对白、法典及菜单 */
.speechShade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(transparent 43%,#031e1738 53%,#031c16b8 71%,#041a13fa 100%)}
.speech{position:absolute;left:40px;bottom:34px;right:42px;text-shadow:var(--shadow)}
.speech .plate{width:max-content;min-width:133px;font-size:23px;letter-spacing:1px;height:43px;padding:0 23px}
.speech p{font-size:26px;letter-spacing:1.35px;line-height:1.6;margin:9px 0 6px}
.aside{font-size:21px;color:var(--gold);position:relative;padding-left:21px;line-height:1.65;max-width:910px}
.aside:before{content:"";position:absolute;left:0;width:3px;height:30px;background:#ecd696;top:4px}
.dialogue .right{right:39px;bottom:31px;font-size:22px}
#overlay{z-index:20}
.dim{display:grid;place-items:center;background:radial-gradient(ellipse at center,#082b20ed 8%,#052c22e3 46%,#051f1d9c 99%);backdrop-filter:blur(7px);color:var(--paper);animation-duration:.23s}
.dim .nav,.dialogue .nav{right:30px;top:24px}
.bookview .nav button:before,.bookview .nav button:after{display:none}
.folio{display:flex;gap:52px;width:1048px;align-items:center}
.binding{width:272px;border-radius:6px;box-shadow:5px 7px 12px #0006}
.folio article{flex:1;position:relative;animation:pop .48s both}
.eyebrow{font-size:21px;letter-spacing:2.2px;color:var(--paper)}
h2{font-size:41px;letter-spacing:4px;color:#fff0bc;font-weight:bold}
.folio h2{font-size:38px;margin:6px 0 10px;border-bottom:1px solid #e8d7a45e;padding-bottom:8px;letter-spacing:3px}
.folio p{font-size:21px;line-height:1.55;letter-spacing:1px}
.folio .citation,.folio .history{color:#f7e8be;font-size:19px;margin:10px 0 14px}
.folio .history{margin:0 0 6px;color:#f4d7a0}
.tabs{display:flex;gap:16px;margin-top:22px}
.tabs button{min-width:55px;width:55px;min-height:51px;font-size:21px}
.tabs .locked{opacity:.5}
.seal{display:grid;place-items:center;position:absolute;right:15px;top:4px;padding:4px 6px;font-size:29px;color:#ec9570;border:3px solid currentColor;box-shadow:inset 0 0 0 2px #132919,inset 0 0 0 3px currentColor;letter-spacing:3px;font-weight:bold;border-radius:6px;animation:stamp .4s .3s both}
.midstack{display:flex;flex-direction:column;align-items:center;gap:24px;max-width:1050px;text-align:center;animation:pop .4s both}
.midstack .title{width:290px;height:96px}
.midstack small{color:var(--gold);font-size:20px}
.menuGrid{display:grid;grid-template-columns:repeat(2,214px);gap:18px;margin-bottom:8px}
.menuGrid .btn{font-size:23px}
.configrow{display:flex;gap:20px;justify-content:center}
.configrow button{font-size:22px}
.setup .configrow:nth-child(3) button{padding:16px 36px}
.register{width:670px;border-block:1px solid #ecdcab77;padding:12px 8px}
.register>div{display:grid;grid-template-columns:1fr 1.4fr 1fr;padding:8px;align-items:center;font-size:23px}
.register em{font-style:normal;color:#f6d79e}
#toast{position:absolute;left:50%;top:20%;font-size:23px;min-width:max-content;pointer-events:none;opacity:0;transform:translate(-50%,-10px);transition:.19s;color:#fff6d5;padding:11px 30px;background:linear-gradient(90deg,#0c312985,#092c23f5 20%,#092c23f5 80%,#0c312985);border-block:1px solid #efd6969c;z-index:31}
#toast.visible{opacity:1;transform:translate(-50%,0)}
.dim.receipt{display:block;background:linear-gradient(transparent 20%,#02221a4a 40%,#042019ed 82%,#031b16 100%);backdrop-filter:none}
.receipt .speech{bottom:43px;max-width:946px}
.receipt h2{font-size:37px;letter-spacing:2px}.receipt h2 small{font-size:25px;margin-left:23px;color:var(--gold)}
.receipt .aside{font-size:22px}
.mail .envelope{width:151px;filter:drop-shadow(1px 5px 9px #08291f8a);animation:bob 2.8s infinite}
.mail .plate{margin-top:0}
.order .gradient{background:linear-gradient(transparent 52%,#03261d24 66%,#05221cfa),radial-gradient(ellipse 630px 225px at 0% 0%,#06241dfc 7%,#03241dba 49%,transparent)}
.order .marker{top:28%}
.parcel{display:flex;align-items:flex-end;position:absolute;left:50%;transform:translateX(-50%);bottom:60px;gap:55px}
.parcel .drag{flex-direction:column;gap:9px;text-shadow:var(--shadow);font-size:23px;min-width:132px}
.parcel .gem{width:74px}
.paper{position:relative;background:linear-gradient(135deg,#fffcd8,#e9d5a0);width:85px;height:103px;border:2px solid #ab8952;border-radius:4px;transform:rotate(6deg);box-shadow:-4px 4px 0 #f9ecc2,0 4px 11px #0008;display:grid;place-items:center}
.paper:before{content:"";inset:17px 12px 23px;position:absolute;background:repeating-linear-gradient(#8b724c 0px,#8b724c 2px,transparent 2px,transparent 11px)}
.paper:after{content:"";position:absolute;border:3px double #af482c;bottom:9px;right:12px;width:19px;height:19px;border-radius:50%;background:#eebfa1}
.plainLink{font-size:21px;text-decoration:underline;text-underline-offset:6px;text-shadow:var(--shadow);padding:12px}
.order .left{bottom:32px}
.order .factoryFace{background-image:url(art/factory.webp);background-size:365%;background-position:21% 21%}
.order .hallFace{background:linear-gradient(#487360,#16362a);display:grid;place-items:center;color:var(--gold);padding-bottom:9px}
.process{gap:12px}
.process .paper{margin-bottom:12px}
.step{font-size:23px;display:flex;gap:14px;align-items:center;opacity:.42;transition:.36s}
.step.active{color:#ffe29e;opacity:1}
.step i{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;border:1px solid var(--gold);font-size:20px;font-style:normal}
.process .seal{position:static;font-size:25px}
.process .btn{margin-top:6px}
.summary h2{font-size:48px;letter-spacing:7px}
.summary{gap:16px}.summary p{font-size:24px}
.summary .configrow{margin-top:7px}
.summary .btn{font-size:22px}
.summary .plainLink{margin-top:-7px}


/* 竖屏保持场景的操作区域完整，独立排布任务与工具。 */
.vertical .bg{background-size:cover}
.vertical .map .winter,.vertical .order .winter{background-size:205% 100%;background-position:48% center}
.vertical .map .gradient,.vertical .order .gradient{background:linear-gradient(#04251eec,transparent 26%,transparent 64%,#011e19f5)}
.vertical .nav{right:24px;top:32px}
.vertical .hud{top:34px;left:28px}
.vertical .hud h1{margin-bottom:26px}
.vertical .hud p{font-size:31px}
.vertical .hud .brief,.vertical .hud small{font-size:27px}
.vertical .map .marker{--x:50%!important}
.vertical .map .marker:not(.mail){width:330px;margin-left:-165px}
.vertical .map .marker[data-do="work-dam"]{top:42%;left:24%}
.vertical .map .marker[data-do="work-canal"]{top:21%;left:53%}
.vertical .map .marker[data-do="work-pipe"]{top:53%;left:76%}
.vertical .marker small{font-size:25px}
.vertical .marker strong{font-size:28px}
.vertical .plate{font-size:28px;height:53px}
.vertical .portrait{height:128px;width:128px}
.vertical .map .drops{bottom:160px}
.vertical .map .footnote{bottom:109px;font-size:26px}
.vertical .map .left,.vertical .map .right{bottom:23px}
.vertical .field{inset:auto;top:48%;left:50%;width:1280px;height:720px;transform:translate(-50%,-50%) scale(.5625,.85);box-shadow:0 0 64px #021a14}
.vertical .field .bg{background-size:100% 100%}
.vertical .pipe .field{transform:translate(-50%,-50%) scale(.99)}
.vertical .local{background:linear-gradient(150deg,#123e32,#021d18)}
.vertical .local .hud h1{margin-bottom:40px}
.vertical .local .hud p{font-size:28px}
.vertical .local .workhud{font-size:28px;bottom:6%;text-align:center;padding:0 36px;gap:18px}
.vertical .meter{font-size:26px}
.vertical .quarry{bottom:16%}
.vertical .dialogue .bg{background-size:auto 69%;background-repeat:no-repeat;background-position:46% top}
.vertical .dialogue{background:#041a13}
.vertical .speechShade{background:linear-gradient(transparent 37%,#041a13 69%)}
.vertical .speech{bottom:13%;right:40px}
.vertical .speech p{font-size:30px;margin:14px 0}
.vertical .aside{font-size:26px}
.vertical .receipt h2 small{display:block;margin:0}
.vertical .receipt{background:linear-gradient(transparent 12%,#06271ce6 61%,#041e18 100%)}
.vertical .folio{flex-direction:column;gap:33px;width:610px}
.vertical .binding{width:210px}
.vertical .folio article{width:100%}
.vertical .folio p,.vertical .folio .citation,.vertical .folio .history{font-size:25px}
.vertical .tabs button{width:75px;height:67px}
.vertical .midstack{max-width:663px;gap:32px}
.vertical .midstack p{font-size:27px}
.vertical .midstack small{font-size:25px}
.vertical .configrow{flex-wrap:wrap}
.vertical .setup .configrow:nth-child(3) button{padding:14px 21px}
.vertical .midstack .btn{font-size:26px}
.vertical .order .marker{top:33%}
.vertical .parcel{bottom:25%}
.vertical .order .footnote{bottom:17%;font-size:26px}
.vertical .order .right,.vertical .order .left{bottom:54px}
.vertical .order .plainLink{font-size:25px}
.vertical #toast{min-width:auto;width:87%;text-align:center;font-size:27px;top:22%}
.vertical .mail{top:36%}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}.flake{display:none}}


.gauge{position:absolute;right:8%;height:18%;bottom:46.75%;width:19px;border:2px solid #e5dfbe;border-radius:3px;background:#123c34e6;box-shadow:0 0 0 1px #342b1d,3px 4px 4px #0526188a;overflow:hidden;pointer-events:none}
.gauge span{display:block;position:absolute;inset:auto 0 0;height:15%;transition:height .78s ease-out;background:linear-gradient(to right,#219b95,#71f8e6,#289eac);border-top:3px solid #fff}
.gauge:after{content:"";position:absolute;inset:5px 6px 0 0;background:repeating-linear-gradient(to bottom,#fff7db 0 2px,transparent 2px 10px)}
.rock{background-size:790% auto;background-position:43% 73.6%}
.rock.r1{background-position:50% 60%;background-size:730% auto}
.rock.r2{background-position:62% 73.6%;background-size:815% auto}
.gap.dropTarget.aim{box-shadow:0 0 22px #ffe79c,inset 0 0 22px #ffdc79}
.vertical .dialogue .bg{background-size:160% auto;background-position:38% top}
.vertical .dialogue{background:linear-gradient(#102d25,#041a13)}
.vertical .speechShade{background:linear-gradient(transparent 390px,#041a13 645px)}
.vertical .dialogue .speech{bottom:auto;top:46%}
.vertical .dialogue .aside{margin-top:32px}
.vertical .map .marker:before{inset:60px -27px -55px}
.vertical .map .marker[data-do="work-canal"]{top:23%}
.vertical .map .marker[data-do="work-dam"]{top:45%}
.vertical .map .marker[data-do="work-pipe"]{top:55%}

.vertical .gap b{transform:scaleX(1.5);font-size:29px;width:44px;height:44px}
.vertical .dam .workhud{bottom:5%}
.vertical .rock b{font-size:26px}
.vertical .btn{min-height:72px}
.vertical .btn.round,.vertical .btn.icon{width:72px}
.vertical .dialogue .right{bottom:7%}
.vertical .dialogue .speech{top:44%}
.vertical .order .left{max-width:280px;left:20px}
.vertical .dialogue .factory{background-position:47% top}
.vertical .dialogue .speech p{letter-spacing:1px}
@media (max-aspect-ratio:1/2){.vertical .map .winter,.vertical .order .winter{background-size:248% 100%;background-position:48% center}}
`,Mx=`/* 芒种之前 • 第二幕规则。所有水量的单位均为滴。 */
(function (root) {
  const forecasts = {
    silt: {title:'渠道淤积', water:7, capacity:1, detail:'水源充足，主渠却被泥沙堵住了。', tip:'水库里的水能先用，剩下的得走主渠。先看看渠里的泥有多深。'},
    drought: {title:'春旱', water:6, capacity:3, detail:'春雨来得少，能调来的新水也少了。', tip:'修好漏水的管网，或是把塘里的水留住，都能帮农户渡过春旱。'},
    normal: {title:'平水', water:7, capacity:3, detail:'岷江来水正常，渠道基本畅通。', tip:'趁着来水平稳，把漏水的地方修一修，春耕时就能多留些水。'}
  };
  const works = {
    dam: {title:'修复塘堰',place:'丘陵塘堰',issue:'堤岸缺口漏水',gain:'丘陵蓄水＋1滴',description:'将石块拖到编号相同的缺口，堵住漏水处',result:'缺口补好了，塘里的水留住了。',law:'丘陵灌区主要在夏、秋两季引水蓄水，能减轻来年春灌的供水压力。'},
    canal: {title:'疏通渠道',place:'主渠道',issue:'渠底泥沙淤积',gain:'输水上限＋2滴',description:'在淤泥上来回滑动，让渠水重新流通',result:'泥沙清走了，水又能流到下游了。',law:'请由专业人员维护水利设施。任何人都不能擅自操作水利工程设备。'},
    pipe: {title:'修复管网',place:'供水管网',issue:'管道连接错位',gain:'可用新水＋1滴',description:'点击管件旋转 90°，接通左上进水口和右上出水口',result:'管件接好了，水不再从接头漏出。',law:'公共供水企业和自建用水管网的单位都要维护管网，采取措施减少漏损。'}
  };
  const law='《四川省都江堰水利工程管理条例》';
  const chapters=[
    {title:'第一篇 · 分水有度',note:'分配水资源时，应当统筹考虑平原和丘陵地区的用水需求。丘陵灌区主要在夏季、秋季提前蓄水。',ref:law+'第三十一条第一款、第三款。'},
    {title:'第二篇 · 节水有方',note:'取水、输水、用水，每一步都要节水。把渠道疏通，把漏水的管道修好，有限的水才能送到更远的田里。',ref:'《节约用水条例》第三十条。\\n'+law+'第二十五条、第三十一条。'},
    {title:'第三篇 · 用水有据',note:'企业应按批准的计划用水。确需超计划用水，要先申请、获批后才能用水。缴纳加价水费不能代替审批。',ref:law+'第三十二条第三款、第三十九条第一款。'},
    {title:'第四篇 · 调水有序',note:'春季按调度指令完成首次灌溉后解锁。'},
    {title:'第五篇 · 违法有责',note:'春季处理农户紧急求水事件后解锁。'}
  ];
  function start(reservoir=2,forecast='silt') {
    reservoir=Number(reservoir)===3?3:2;
    return {schema:2,plain:5-reservoir,reservoir,quota:4-reservoir,forecast:Object.hasOwn(forecasts,forecast)?forecast:'silt',repairs:[],chapter:1,stage:'map',order:'none',triedDirect:false,firstAction:null,placed:[],turns:[1,3,1,1,2,0,2,1,3],strokes:[]};
  }
  function calculate(s) {
    const f=forecasts[s.forecast], has=k=>Number(s.repairs.includes(k));
    const pond=has('dam'),water=f.water+has('pipe'),capacity=f.capacity+2*has('canal');
    const hillNeed=5-s.reservoir-pond, basicNeed=4+hillNeed;
    const feasible=water>=basicNeed && capacity>=hillNeed;
    return {pond,water,capacity,hillNeed,basicNeed,feasible,spare:feasible?water-basicNeed:0};
  }
  function spring(s) {
    return {version:1,autumn:{plain:s.plain,reservoir:s.reservoir},winter:{forecast:s.forecast,quota:s.quota,repairs:[...s.repairs]},spring:calculate(s),order:{status:s.order,firstAction:s.firstAction,triedDirect:s.triedDirect,corrected:s.triedDirect&&s.order!=='none'},codex:s.chapter};
  }
  root.WinterRules={forecasts,works,chapters,start,calculate,spring};
})(typeof window==='undefined'?globalThis:window);
`,Sx=`(() => {
'use strict';
const $=id=>document.getElementById(id), q=(sel,ctx=document)=>ctx.querySelector(sel);
const scene=$('scene'),stage=$('stage'),overlay=$('overlay'),R=window.WinterRules,{works,forecasts,chapters}=R;
const KEY='mangzhong.winter.v2',RESULT='mangzhong.spring.input.v1';
const params=new URLSearchParams(location.search);
const campaign=window.frameElement?.campaign;
const asset=name=>campaign?campaign.asset(name):'art/'+name;
let storage=true;
function get(key){try{return localStorage.getItem(key)}catch{storage=false;return null}}
function set(key,value){try{localStorage.setItem(key,value)}catch{storage=false}}
function remove(key){try{localStorage.removeItem(key)}catch{storage=false}}
function initial(){
  if(campaign){
    const previous=campaign.resume;
    if(previous?.schema===2)return previous;
    remove(RESULT);
    const fresh=R.start(campaign.reservoir);
    if(previous?.confirmed&&previous.legacy.length===fresh.quota){
      fresh.repairs=previous.legacy;
      fresh.chapter=2;
      fresh.stage='law2';
    }
    return fresh;
  }
  let s=null;
  try{s=JSON.parse(get(KEY))}catch{}
  if(params.get('fresh')==='1'){try{history.replaceState(null,'',location.pathname)}catch{}}
  const r=Number(params.get('reservoir')),weather=params.get('weather'),valid=r===2||r===3;
  if (s?.schema===2&&Array.isArray(s.repairs)&&Object.hasOwn(forecasts,s.forecast)&&(!valid||s.reservoir===r)&&(!Object.hasOwn(forecasts,weather)||s.forecast===weather)&&params.get('fresh')!=='1')return s;
  remove(RESULT);
  return R.start(valid?r:2,weather);
}
let state=initial(),audioOn=get('mz.sound')!=='off',fx,noticeTimer,scale=1,portrait=false,locks=false,focusBefore,modalClose,menuScenario;
let token=0,drag=null,job=null;
const fcast=()=>forecasts[state.forecast],left=()=>state.quota-state.repairs.length;
const save=()=>campaign?campaign.sync(state):set(KEY,JSON.stringify(state));
const randWeather=()=>Object.keys(forecasts)[Math.floor(Math.random()*3)];
function fit(){
  const w=innerWidth,h=innerHeight;portrait=h>w*1.12;
  const width=portrait?720:1280,height=portrait?Math.max(1090,Math.min(1560,Math.floor(720*h/w))):720;
  scale=Math.min(w/width,h/height);
  Object.assign(stage.style,{width:width+'px',height:height+'px',left:(w-width*scale)/2+'px',top:(h-height*scale)/2+'px',transform:\`scale(\${scale})\`});
  stage.classList.toggle('vertical',portrait);
}
addEventListener('resize',fit);fit();
function later(ms,fn){const t=token;setTimeout(()=>{if(t===token)fn()},ms)}
function tone(kind='tap'){
  if(!audioOn)return;
  try{
    fx=fx||new (window.AudioContext||window.webkitAudioContext)();
    if(fx.state==='suspended')fx.resume();
    const pitch={tap:[470,280,.065,.056],pipe:[510,105,.12,.08],done:[635,1230,.36,.075],stone:[136,49,.25,.18],drop:[340,870,.18,.08],stamp:[156,43,.21,.15],bad:[191,118,.18,.1]}[kind];
    const [a,b,d,v]=pitch,o=fx.createOscillator(),g=fx.createGain(),t=fx.currentTime;
    o.type=['pipe','stone','stamp'].includes(kind)?'triangle':'sine';o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(g).connect(fx.destination);o.start(t);o.stop(t+d+.02);
  }catch{}
}
function toast(txt,ms=2400){
  clearTimeout(noticeTimer);$('toast').textContent=txt;$('toast').classList.toggle('visible',!!txt);
  noticeTimer=setTimeout(()=>$('toast').classList.remove('visible'),ms);
}
const icons={
 book:'<path d="M2 4Q9 1 16 5Q23 1 30 4V27Q23 24 16 28Q9 24 2 27Z M16 5V28M6 10Q10 9 13 11M6 15Q10 14 13 16M19 11Q22 9 26 10M19 16Q22 14 26 15"/>',
 menu:'<path d="M3 7h26M3 16h26M3 25h26"/>',x:'<path d="M7 7L25 25M25 7L7 25"/>',
 back:'<path d="M12 4 2 14l10 10M3 14h15q11 0 11 9 0 6-8 6"/>',
 check:'<path d="m5 17 7 7L28 7" stroke-width="3"/>',
 help:'<path d="M9 10a7 7 0 1 1 11 5q-4 2-4 6M16 26v1" stroke-width="2.7"/>',
 scroll:'<path d="M8 3h17q5 0 5 6h-7M23 25V8q0-5 3-5M8 3Q4 3 4 7v19M3 24h15q0 5 4 5H7q-4 0-4-5ZM22 29q2 0 1-5M9 10h9M9 15h9M9 20h6"/>',
 water:'<path d="M2 15q4-4 9 0t10 0 9 0M2 21q4-4 9 0t10 0 9 0M2 27q4-4 9 0t10 0 9 0M6 10a7 7 0 0 1 14 0M24 7h5M13 1V0"/>',
 factory:'<path d="M2 29V14l11-7v7l10-7v7h6v15zM25 13V3h3v10M7 21h3m4 0h3m4 0h3"/>',
 hall:'<path d="m1 10 15-8 15 8zM5 13v12M12 13v12M20 13v12M27 13v12M3 26h26M1 30h30"/>'};
const icon=(name,size=30)=>\`<svg width="\${size}" height="\${size}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">\${icons[name]}</svg>\`;
const btn=(id,label,cls='',pic='',attr='')=>\`<button type="button" class="btn \${cls}" data-do="\${id}" \${attr}>\${pic?icon(pic):''}\${label}</button>\`;
const closeBtn=(act='close')=>btn(act,'','round','x','aria-label="关闭"');
const plate=t=>\`<span class="plate"><svg viewBox="0 0 190 46" preserveAspectRatio="none" aria-hidden="true"><path fill="#f8f0d8" stroke="#927e51" stroke-width="2.5" d="M14 2H176Q176 12 188 13V33Q176 34 176 44H14Q14 34 2 33V13Q14 12 14 2Z"/><path stroke="#a4946a" fill="none" d="M17 5H173Q173 14 185 16V30Q173 32 173 41H17Q17 32 5 30V16Q17 14 17 5Z"/></svg>\${t}</span>\`;
const title=(where='')=>\`<h1><img class="title" src="\${asset('title.webp')}" alt="冬修之议">\${where?' · '+where:''}</h1>\`;
const bg=name=>\`<div class="bg \${name}" style="background-image:url(\${asset(name+'.webp')})"></div>\`;
const gem=()=>'<span class="gem"><img src="'+asset('drop.png')+'" alt=""></span>';
const nav=()=>\`<div class="nav">\${btn('book','治水法典','','book')}\${btn('menu','','icon','menu','aria-label="游戏菜单"')}</div>\`;
function flakes(num=38){
  let f='';for(let i=0;i<num;i++){let w=1+Math.random()*4;f+=\`<i class="flake" style="left:\${Math.random()*100}%;width:\${w}px;height:\${w}px;opacity:\${Math.random()*.45+.23};--swing:\${Math.random()*200-140}px;animation-duration:\${14+Math.random()*11}s;animation-delay:-\${Math.random()*23}s"></i>\`}
  return \`<div class="sky" aria-hidden="true">\${f}</div>\`;
}
function hide(){
  overlay.hidden=true;overlay.innerHTML='';scene.inert=false;modalClose=null;
  if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true});focusBefore=null;
}
function modal(html,exit=hide,extra=''){
  if(overlay.hidden)focusBefore=document.activeElement;
  overlay.hidden=false;scene.inert=true;modalClose=exit;
  overlay.innerHTML=\`<div role="dialog" aria-modal="true" class="dim \${extra}">\${html}</div>\`;
  (q('[autofocus]',overlay)||q('button',overlay))?.focus({preventScroll:true});
}
function screen(html,cls=''){
  hide();toast('');token++;job=null;locks=false;drag=null;
  scene.innerHTML=\`<section class="screen \${cls}">\${html}</section>\`;
}
function route(page){state.stage=page;save();render()}
function render(){
  if(state.stage==='end')return ending();
  if(state.stage==='order')return order();
  if(state.stage==='talk')return dialogue('factory');
  if(state.stage==='process')return processOrder();
  if(state.stage==='law2'||state.stage==='law3'){
    map();return codex(state.stage==='law2'?1:2,true);
  }
  map();
}
const pics={dam:'background-image:url('+asset('damage.webp')+');background-size:315%;background-position:50% 72%',canal:'background-image:url('+asset('mud.webp')+');background-size:320%;background-position:50% 51%',pipe:'background-image:url('+asset('pipe.webp')+');background-size:630%;background-position:14% 46%'};
function map(){
  const mail=state.stage==='mail',n=left();
  const headline=mail?'查看农机配件厂的来信':n?\`请选择\${n}项工程，组织专业队维修\`:'本季冬修任务已完成';
  const markers=Object.keys(works).map((k,i)=>{
    const w=works[k],done=state.repairs.includes(k);
    return \`<button class="marker \${done?'done':!n?'closed':''}" data-do="work-\${k}" style="--x:\${[19,50,81][i]}%">
    <span class="portrait" style="\${pics[k]}"></span>\${done?'<span class="ticked">'+icon('check',24)+'</span>':''}
    \${plate(w.title)}<strong>\${done?'已修复':!n?'本季未修':w.issue}</strong><small>\${w.gain}</small></button>\`;
  }).join('');
  screen(\`\${bg('winter')}\${flakes(60)}<div class="gradient"></div>
    <header class="hud">\${title()}<p>\${headline}</p><button class="brief" data-do="forecast">春季水情预报 · \${fcast().title}</button></header>\${nav()}
    \${mail?\`<button class="marker mail" data-do="mail" style="--x:73%">\${envelope()}\${plate('农机配件厂')}<strong>紧急订单</strong><small>点击信封，查看来信</small></button>\`:markers}
    \${btn('forecast','水情预报','left','water')}<div class="drops" aria-hidden="true">\${gem().repeat(state.reservoir)}</div>
    <div class="footnote">水库已蓄\${state.reservoir}滴　·　冬修进度 \${state.repairs.length}/\${state.quota}</div>
    \${mail?btn('mail','查看来信','right primary'):btn('log','冬修记录','right','scroll')}\`,'map');
}
function envelope(){
  return \`<svg class="envelope" viewBox="0 0 140 120"><rect x="7" y="15" width="126" height="90" rx="5" fill="#f8ebba" stroke="#af9052" stroke-width="3"/><path d="m8 103 62-53 62 53M9 20 70 70 131 20" stroke="#ae8952" fill="#fff6ce" stroke-width="3"/><circle cx="70" cy="65" r="19" fill="#ac3f25" stroke="#e4b06a" stroke-width="3"/><path d="M59 62q5-6 11 0t11 0M59 69q5-6 11 0t11 0" stroke="#f6d191" stroke-width="2" fill="none"/></svg>\`;
}
function dialogue(type){
  const g=type==='forecast',w=fcast(),info=R.calculate(state);
  screen(\`\${bg(type)}<div class="speechShade"></div><div class="nav">\${closeBtn(g?'map':'leaveTalk')}</div>
  <div class="speech">\${plate(g?'维修队长':'工厂负责人')}
  <p id="line">\${g?\`调度员，春季预报出来了。\${w.detail}\`:'春耕快到了，我们想再赶一批农机配件，还缺一滴水。水费可以加倍交！'}</p>
  <div class="aside">\${g?\`\${w.title} · 预计新水\${info.water}滴，主渠可送\${info.capacity}滴。<br>\${w.tip}\`:'这笔追加订单已超出工厂获批的年度用水计划。<br>多交水费，就能直接多用水吗？'}</div>
  </div>\${btn(g?'map':'handle',g?'返回灌区':'处理订单','right cream')}\`,'dialogue');
}
function codex(index=state.chapter-1,unlock=false){
  const c=chapters[index],locked=index>=state.chapter;
  const blurb=[\`秋季，你给平原分了\${state.plain}滴水，给水库留下了\${state.reservoir}滴。\`,\`你组织专业队完成了\${state.repairs.map(k=>works[k].title).join('、')}。\`,state.order==='pending'?'工厂的申请已报送，开春再看审批结果。':'工厂放弃了追加订单，仍按原计划用水。'][index];
  const bookmark=unlock?btn('unlock','继续','primary','','autofocus'):\`<div class="tabs">\${['一','二','三','四','五'].map((t,i)=>btn('chapter-'+i,t,'icon '+(index===i?'primary':'')+(i>=state.chapter?' locked':''),'',\`aria-label="第\${t}篇" aria-pressed="\${index===i}"\`)).join('')}</div>\`;
  modal(\`<div class="nav">\${closeBtn()}</div><div class="folio"><img src="\${asset('book.png')}" alt="治水法典" class="binding"><article>
    <div class="eyebrow">治水法典　\${state.chapter} / 5 \${locked?' · 尚未解锁':''}</div>
    <h2>\${c.title}</h2>\${unlock?'<div class="seal">已阅</div>':''}
    \${!locked?\`<p class="history">\${blurb}</p>\`:''}
    <p>\${c.note}</p>\${c.ref?\`<p class="citation">法律依据<br>\${c.ref.replaceAll('\\n','<br>')}</p>\`:''}\${bookmark}</article></div>\`,unlock?afterLaw:hide,'bookview');
  if(unlock)later(370,()=>tone('stamp'));
}
function afterLaw(){if(state.stage==='law2')route('mail');else if(state.stage==='law3')route('end');else hide()}
const returnButton=()=>campaign?btn('autumn','返回秋季结算'):'';
function menu(){
  modal(\`<div class="nav">\${closeBtn()}</div><div class="midstack"><div class="eyebrow">芒种之前　·　第二幕</div>\${title()}<div class="menuGrid">
    \${btn('close','继续游戏','primary') }\${btn('log','冬修记录')}\${btn('sound',audioOn?'音效　开':'音效　关')}
    \${btn('fullscreen',document.fullscreenElement?'退出全屏':'全屏游戏')}\${btn('config','重玩冬修')}\${returnButton()}\${btn('book','治水法典')}
    </div><small>\${storage?'已在此设备自动保存进度':'本次进度仅在当前页面有效'}</small></div>\`);
}
function configure(){
  menuScenario={r:state.reservoir,f:'random'};
  modal(\`<div class="nav">\${closeBtn()}</div><div class="midstack setup"><h2>重玩冬修之议</h2><p>\${campaign?'沿用第一幕分水结果':'选择第一幕的分水结果'}</p>
    <div class="configrow">\${(campaign?[campaign.reservoir]:[2,3]).map(r=>btn('r-'+r,\`平原\${5-r}滴 · 水库\${r}滴<br>冬修\${4-r}项\`,state.reservoir===r?'primary':'')).join('')}</div>
    <p>春季水情预报</p><div class="configrow">\${['random',...Object.keys(forecasts)].map(f=>btn('f-'+f,f==='random'?'随机':forecasts[f].title,f==='random'?'primary':'')).join('')}</div>
    <small>重新开始将替换本幕进度</small><div class="configrow">\${btn('close','取消')}\${btn('start','重新开始','cream')}</div></div>\`);
}
function log(){
  const calc=R.calculate(state);
  const advice=calc.hillNeed>calc.capacity?\`丘陵还要过渠\${calc.hillNeed}滴，主渠只能送\${calc.capacity}滴。\`:calc.water<calc.basicNeed?\`基本供水还差\${calc.basicNeed-calc.water}滴新水。\`:\`预计能满足基本用水，还余\${calc.spare}滴新水。\`;
  modal(\`<div class="nav">\${closeBtn()}</div><div class="midstack log"><h2>冬修记录</h2>
    <p>平原用水\${state.plain}滴　·　水库蓄水\${state.reservoir}滴　·　冬修\${state.repairs.length}/\${state.quota}项</p>
    <div class="register">\${Object.keys(works).map(k=>\`<div><b>\${works[k].title}</b><span>\${works[k].gain}</span><em>\${state.repairs.includes(k)?'已完成':left()?'待安排':'未维修'}</em></div>\`).join('')}</div>
    <p>\${fcast().title}　·　春季新水\${calc.water}滴　·　主渠上限\${calc.capacity}滴</p>
    <small>\${advice}</small>\${btn('close','返回','primary')}</div>\`);
}


/* 选择工程，进入局部操作场景。 */
function work(id) {
  if(state.repairs.includes(id))return toast(works[id].title+'已完成，'+works[id].gain);
  if(!left())return toast('本季维修名额已经用完');
  const w=works[id];
  screen(\`<div id="field" class="field">\${bg(id)}</div><div class="gradient"></div>
    <header class="hud">\${title(w.place)}<p>\${w.title} · \${w.gain}</p></header>
    <div class="nav">\${btn('help','','round','help','aria-label="操作提示"')}\${btn('map','返回灌区','','back')}</div>
    <div class="workhud"><div class="meter"><span id="reading"></span><div class="track"><i id="bar"></i></div></div><span id="how">\${w.description}</span></div>\`,'local '+id);
  job=id;
  ({dam:damGame,canal:canalGame,pipe:pipeGame})[id]();
}
function updateMeter(label,frac){$('reading').textContent=label;$('bar').style.width=frac*100+'%'}
function finish(){
  if(locks||!job||state.repairs.includes(job)||!left())return;
  locks=true;state.repairs.push(job);save();tone('done');
  q('.workhud').hidden=true;q('.local .nav').hidden=true;
  const w=works[job];
  later(job==='dam'?1050:740,()=>{
    modal(\`<div class="speech"><h2>\${w.title}完成<small>\${w.gain}</small></h2><p>\${w.result}</p><div class="aside">\${w.law}</div></div>
    \${btn('receipt',left()?'返回灌区':'完成冬修','right cream')}\`,receipt,'receipt');
  });
}
function receipt(){if(left())route('map');else{state.chapter=2;route('law2')}}
function hint(){
  const tips={
    dam:'把编号相同的石块和缺口配对，也可以依次点选。',
    pipe:'从进水口顺着亮起的水流，把断开的两端接上。',
    canal:'按住鼠标或手指横扫泥沙，从上往下多划几次。'
  };
  if(job==='pipe'){
    const n=pipePath().find(i=>!aligned(i));
    if(n!==undefined){
      const b=$('tube'+n);b.animate([{background:'#f6d57000'},{background:'#f6d570bc'},{background:'#f6d57000'}],{duration:900,iterations:3});
    }
  }
  toast(tips[job],3700);
}
function ripples(count,x0,x1,y0,y1) {
  return Array.from({length:count},()=>\`<span class="ripple" style="left:\${x0+Math.random()*(x1-x0)}%;top:\${y0+Math.random()*(y1-y0)}%;animation-delay:-\${Math.random()*1.9}s"></span>\`).join('');
}
/* 清淤。记录归一化笔迹，返回工程后恢复笔迹。 */
function canalGame() {
  const field=$('field');
  field.insertAdjacentHTML('beforeend',ripples(14,36,61,49,87)+'<canvas width="1280" height="720" id="mud" aria-label="滑动清淤，也可聚焦后按住空格清淤" tabindex="0"></canvas>');
  const canvas=$('mud'),ctx=canvas.getContext('2d');
  const cover=new Image();let ready=false,drawing=false,last,prevAudio=0;
  const points=[];
  for(let y=367;y<634;y+=12){
    const half=179+(y-363)*1.68;
    for(let x=640-half;x<=640+half;x+=12)points.push({x,y,dirty:true});
  }
  const measure=()=>{
    const ratio=1-points.filter(p=>p.dirty).length/points.length;
    const value=Math.min(100,Math.floor(100*ratio/.87));
    updateMeter('清淤进度 '+value+'%',value/100);
    if(value>=100&&!locks){
      canvas.style.transition='opacity .56s';canvas.style.opacity=0;state.strokes=[];finish();
    }
  };
  const erase=(x,y)=>{
    const r=64;
    let g=ctx.createRadialGradient(x,y,37,x,y,r);
    g.addColorStop(0,'#000');g.addColorStop(1,'transparent');
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
    for(const p of points)if(p.dirty&&(p.x-x)**2+(p.y-y)**2<55**2)p.dirty=false;
  };
  function pen(x,y){
    if(!ready||locks)return;
    const a=last||[x,y],d=Math.hypot(x-a[0],y-a[1]),steps=Math.ceil(d/13)||1;
    for(let i=1;i<=steps;i++){
      const px=Math.round(a[0]+(x-a[0])*i/steps),py=Math.round(a[1]+(y-a[1])*i/steps);
      if(py<299||py>701||Math.abs(px-640)>300+Math.max(0,py-350)*1.8)continue;
      if(state.strokes.length<10000)state.strokes.push([px,py]);erase(px,py);
    }
    last=[x,y];measure();
    if(performance.now()-prevAudio>340&&y>325){tone('drop');prevAudio=performance.now()}
  }
  cover.onload=()=>{
    if(!canvas.isConnected)return;
    ctx.drawImage(cover,0,0,1280,720);
    ctx.globalCompositeOperation='destination-in';
    const grad=ctx.createLinearGradient(0,335,0,656);grad.addColorStop(0,'transparent');grad.addColorStop(.09,'black');grad.addColorStop(.91,'black');grad.addColorStop(1,'transparent');
    ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(434,329);ctx.lineTo(845,329);ctx.lineTo(1342,654);ctx.lineTo(-55,654);ctx.closePath();ctx.fill();
    ctx.globalCompositeOperation='destination-out';
    for(const [x,y] of state.strokes)erase(x,y);
    ready=true;measure();
  };
  cover.src=asset('mud.webp');
  function move(e){
    if(drawing!==e.pointerId)return;
    const b=canvas.getBoundingClientRect();
    pen((e.clientX-b.left)*1280/b.width,(e.clientY-b.top)*720/b.height);
  }
  canvas.onpointerdown=e=>{if(drawing!==false||locks)return;canvas.setPointerCapture(e.pointerId);drawing=e.pointerId;last=null;move(e)};
  canvas.onpointermove=move;
  canvas.onlostpointercapture=()=>{drawing=false;last=null;save()};
  canvas.onkeydown=e=>{
    if(![' ','Enter'].includes(e.key))return;
    e.preventDefault();const t=points.find(p=>p.dirty);
    if(t){last=null;pen(t.x,t.y);save()}
  };
  updateMeter('清淤进度 0%',0);
}
/* 管道拼图。以北、东、南、西的四位掩码计算连通性。 */
const pipePath=()=>[0,1,4,3,6,7,8,5,2];
const bases=[10,12,6,6,9,5,3,10,9];
const mask=i=>{const t=state.turns[i]%4,v=bases[i];return ((v<<t)|(v>>(4-t)))&15};
const aligned=i=>mask(i)===bases[i];
function flowPath(){
  let incoming=8,i=0;const seen=[];
  while(i>=0&&i<9&&seen.indexOf(i)===-1){
    const m=mask(i);
    if(!(m&incoming))break;
    seen.push(i);let out=m^incoming;
    if(i===2&&out===2)return {seen,ok:true};
    if((i%3===0&&out===8)||(i%3===2&&out===2))break;
    i+=({1:-3,2:1,4:3,8:-1})[out];incoming=({1:4,2:8,4:1,8:2})[out];
  }
  return {seen,ok:false};
}
function metal(i){
  const ends={1:[50,0],2:[100,50],4:[50,100],8:[0,50]},a=Object.keys(ends).filter(n=>bases[i]&n);
  const [x,y]=ends[a[0]],[u,v]=ends[a[1]];
  const path=\`M\${x} \${y} L\${x*.56+22} \${y*.56+22} Q50 50 \${u*.56+22} \${v*.56+22} L\${u} \${v}\`;
  const collar=n=>\`<g transform="rotate(\${({1:0,2:90,4:180,8:270})[n]} 50 50)"><rect x="24" y="1" width="52" height="12" rx="2" fill="url(#iron\${i})" stroke="#594e35" stroke-width="1.5"/><path d="M26 4h48" stroke="#ffedbe" opacity=".58"/></g>\`;
  return \`<svg viewBox="0 0 100 100" preserveAspectRatio="none">
    <defs><linearGradient id="iron\${i}"><stop stop-color="#655438"/><stop offset=".17" stop-color="#cfb885"/><stop offset=".32" stop-color="#ffebbf"/><stop offset=".63" stop-color="#b49760"/><stop offset="1" stop-color="#63543b"/></linearGradient></defs>
    <g fill="none" stroke-linejoin="round"><path d="\${path}" stroke="#382d1e" stroke-width="46"/><path d="\${path}" stroke="#7e6b49" stroke-width="43"/><path d="\${path}" stroke="#ddc28d" stroke-width="37"/><path d="\${path}" stroke="#f5e6c4" stroke-width="30"/><path d="\${path}" stroke="#86704c" stroke-width="24"/>
    \${collar(a[0])}\${collar(a[1])}
    <path d="\${path}" stroke="#1a3734" stroke-width="19"/><path d="\${path}" stroke="#0d2722" stroke-width="14"/>
    <g class="wet"><path d="\${path}" stroke="#21cfc2" stroke-width="18"/><path d="\${path}" stroke="#7cfff1" stroke-width="11"/><path class="stream" d="\${path}" stroke="#f0fff8" stroke-width="4" stroke-linecap="round" stroke-dasharray="13 31"/></g></g>
  </svg>\`;
}
function pipeGame(){
  $('field').insertAdjacentHTML('beforeend',\`<div class="plumbing">\${bases.map((m,i)=>\`<button class="tube" data-do="rotate-\${i}" id="tube\${i}" aria-label="第\${Math.floor(i/3)+1}行，第\${i%3+1}列，旋转管件">\${metal(i)}</button>\`).join('')}</div><div class="inlet"><span>进水</span></div><div class="outlet"><span>出水</span></div>\`);
  updatePipes();
}
function updatePipes(){
  const {seen,ok}=flowPath();
  bases.forEach((v,i)=>{
    const b=$('tube'+i);
    b.classList.toggle('flow',seen.includes(i));
    if(seen.includes(i)){
      const j=seen.indexOf(i),incoming=j===0?8:({'-3':1,1:2,3:4,'-1':8})[seen[j-1]-i];
      const first=[1,2,4,8].findIndex(d=>d&bases[i]);
      q('.stream',b).style.animationDirection=(1<<((first+state.turns[i])%4))===incoming?'normal':'reverse';
    }
    q('svg',b).style.transform=\`rotate(\${state.turns[i]*90}deg)\`;
    b.title='管口朝向'+['上','右','下','左'].filter((s,j)=>mask(i)&(1<<j)).join('、');
    b.setAttribute('aria-description',b.title);
  });
  q('.bead')?.remove();
  updateMeter(ok?'管网已接通':seen.length===9?'请将末端接到出水口':'接通进度 '+seen.length*10+'%',ok?1:seen.length/10);
  if(ok){
    $('field').classList.add('win');q('.plumbing').classList.add('win');finish();
  }else{
    const tail=seen.at(-1);
    let pos='right:0;bottom:2px',el=q('.inlet');
    if(tail!==undefined){
      const back=seen.length===1?8:({'-3':1,1:2,3:4,'-1':8})[seen.at(-2)-tail],out=mask(tail)^back;
      pos=({1:'left:46%;top:0',2:'right:0;top:49%',4:'left:46%;bottom:0',8:'left:0;top:49%'})[out];el=$('tube'+tail);
    }
    el.insertAdjacentHTML('beforeend',\`<i class="bead" style="\${pos}"></i>\`);
  }
}
/* 石块和工厂物件支持拖动或先点物件、再点目标。 */
function enableDragging(callback){
  const items=[...scene.querySelectorAll('[data-piece]')],targets=[...scene.querySelectorAll('[data-zone]')];
  let chosen=null;
  const select=b=>{chosen=b;items.forEach(a=>a.classList.toggle('chosen',a===b))};
  function place(b,target){
    select(null);
    if(!target){toast(job==='dam'?'把石块移到漏水的缺口处':'把物件移到地图上的地点');return}
    callback(b.dataset.piece,target.dataset.zone,b,target);
  }
  function near(x,y){
    let min=Infinity,ans;
    targets.forEach(a=>{
      if(a.disabled)return;
      const r=a.getBoundingClientRect(),dx=Math.abs(x-r.left-r.width/2),dy=Math.abs(y-r.top-r.height/2);
      const d=Math.hypot(dx,dy);
      if(d<min&&dx<r.width*.6+22*scale&&dy<r.height*.6+38*scale){min=d;ans=a}
    });return ans;
  }
  for(const a of targets)a.onclick=()=>{if(!locks&&overlay.hidden){if(chosen)place(chosen,a);else toast(job==='dam'?'先选一块石头，再点相同编号的缺口':'先选水滴或文件，再选地点')}};
  for(const b of items){
    b.onpointerdown=e=>{
      if(locks||drag||e.button!==0)return;
      e.preventDefault();select(b);b.setPointerCapture(e.pointerId);
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};
    };
    b.onpointermove=e=>{
      if(e.pointerId!==drag?.id)return;
      const x=e.clientX-drag.x,y=e.clientY-drag.y;
      if(Math.hypot(x,y)>4)drag.moved=true;
      if(!drag.moved)return;
      b.classList.add('dragging');b.style.transform=\`translate(\${x/scale}px,\${y/scale}px)\`;
      const z=near(e.clientX,e.clientY);targets.forEach(a=>a.classList.toggle('aim',a===z));
    };
    b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
      if(e.pointerId!==drag?.id)return;
      const moved=drag.moved;drag=null;b.classList.remove('dragging');b.style.transform='';
      targets.forEach(a=>a.classList.remove('aim'));
      if(e.type==='pointerup'&&moved)place(b,near(e.clientX,e.clientY));
    };
    b.onclick=e=>{if(e.detail===0&&!locks)select(b)};
  }
}
function damGame(){
  const gaps=[[17,65.2,13.5,10.6],[40.6,53.2,18.6,11.9],[71.8,65.2,14.2,10.6]],names=['一','二','三'];
  $('field').insertAdjacentHTML('beforeend',gaps.map(([x,y,w,h],i)=>
    \`<div class="leakArt" id="leak\${i}" style="--l:\${[0,36,65][i]}%;--r:\${[64,35,0][i]}%">\${Array.from({length:8},(_,j)=>\`<i class="spray" style="left:\${x+w/2-3+Math.random()*6}%;top:\${y+h-3+Math.random()*12}%;animation-delay:\${-j/9}s"></i>\`).join('')}</div>
     <button data-zone="\${i}" id="gap\${i}" class="gap dropTarget" style="left:\${x}%;top:\${y}%;width:\${w}%;height:\${h}%" aria-label="缺口\${names[i]}"><b>\${names[i]}</b></button>\`).join('')+ripples(6,34,67,39,46));
  scene.querySelector('.screen').insertAdjacentHTML('beforeend',\`<div class="quarry">\${[2,0,1].map(i=>\`<button class="drag" id="rock\${i}" data-piece="\${i}" aria-label="石块\${names[i]}"><span class="rock r\${i}"><b>\${names[i]}</b></span></button>\`).join('')}</div>\`);
  function fill(i){
    $('leak'+i).classList.add('fixed');$('gap'+i).classList.add('fixed');$('gap'+i).disabled=true;
    $('rock'+i).disabled=true;$('rock'+i).style.visibility='hidden';
  }
  $('field').insertAdjacentHTML('beforeend','<div class="gauge" aria-label="塘堰水位"><span></span></div>');
  const level=()=>{q('.gauge span').style.height=(15+26*state.placed.length)+'%'};
  state.placed.forEach(fill);level();
  enableDragging((item,t,b,target)=>{
    if(item!==t){tone('bad');target.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:190,iterations:2});toast('石块尺寸不合，试试编号相同的缺口。');return}
    if(state.placed.includes(t))return;
    tone('stone');state.placed.push(t);fill(t);level();save();
    $('how').textContent=\`已填补 \${state.placed.length}/3 处缺口 · 拖动其余石块继续填补\`;
    if(state.placed.length===3){$('field').insertAdjacentHTML('beforeend',ripples(16,15,83,41,48));finish()}
  });
}


function order(){
  screen(\`\${bg('winter')}\${flakes(40)}<div class="gradient"></div><div class="hud">\${title()}<p>工厂的紧急订单</p><small>追加用水 1 滴 · 已超年度计划</small></div>\${nav()}
    <button class="marker dropTarget" style="--x:25%" data-zone="plant"><span class="portrait factoryFace"></span>\${plate('农机配件厂')}<strong>追加订单</strong><small>需要额外用水 1 滴</small></button>
    <button class="marker dropTarget" style="--x:75%" data-zone="desk"><span class="portrait hallFace">\${icon('hall',57)}</span>\${plate('办事窗口')}<strong>用水申请</strong><small>受理超计划用水申请</small></button>
    <div class="parcel"><button class="drag" data-piece="water">\${gem()}额外用水</button>
    <button class="drag" data-piece="paper"><span class="paper"></span>申请文件</button></div>
    <button class="plainLink left" data-do="skip">放弃追加订单</button>
    \${btn('talk','再听一次','right')}<div class="footnote">将水滴或申请文件拖到对应地点</div>\`,'order');
  enableDragging((item,t)=>{
    if(item==='water'&&t==='plant'){
      state.firstAction??='direct';state.triedDirect=true;save();tone('bad');
      const image=q('.parcel .gem'),d=q('.factoryFace').getBoundingClientRect(),base=image.getBoundingClientRect();
      image.animate([{transform:'translate('+((d.left-base.left)/scale)+'px,'+((d.top-base.top)/scale)+'px)'},{transform:'translateY(0)'}],{duration:470,easing:'ease-out'});
      modal(\`<div class="midstack"><h2>多交水费，就能直接多用水吗？</h2><p>水滴已退回。超计划用水要先申请，获批后才能用水。<br>交了加价水费，也不能省去审批这一步。</p>\${btn('close','重新处理','primary')}</div>\`);
    }else if(item==='paper'&&t==='desk'){state.firstAction??='apply';route('process')}
    else toast(item==='water'?'办事窗口只受理申请文件。':'请把工厂的申请文件交到办事窗口。');
  });
}
function processOrder(){
  if(!q('.order',scene))order();
  const steps=['工厂提出额外用水需求','取得有管辖权的市、县水行政主管部门同意','向省都江堰水利工程管理单位提出申请','报省人民政府水行政主管部门审批'];
  modal(\`<div class="midstack process"><span class="paper"></span><h2>超计划用水申请</h2>
    \${steps.map((s,i)=>\`<div class="step" id="s\${i}"><i>\${i+1}</i>\${s}</div>\`).join('')}
    <div style="height:64px;display:flex;align-items:center;gap:30px"><div class="seal" id="sent" hidden>已报送</div><small id="status">材料流转中…</small></div>
    \${btn('nextOrder','继续','primary','','disabled id="orderEnd"')}</div>\`,()=>{if(!$('orderEnd')?.disabled)finishOrder('pending')});
  steps.forEach((v,i)=>later(160+i*920,()=>{$('s'+i).classList.add('active');tone('tap')}));
  later(3800,()=>{
    tone('stamp');$('sent').hidden=false;$('status').textContent='等待审批，开春查看模拟结果。';
    $('orderEnd').disabled=false;$('orderEnd').focus({preventScroll:true});
  });
}
function finishOrder(status){
  if(state.stage!=='process'&&state.stage!=='order')return;
  if(status==='declined')state.firstAction??='decline';
  state.order=status;state.chapter=3;route('law3');
}
function ending(){
  const data=R.spring(state),c=data.spring;campaign?.complete(data);set(RESULT,JSON.stringify(data));
  screen(bg('winter')+flakes(25));
  const risk=c.hillNeed>c.capacity?\`主渠运力不足，丘陵还有\${c.hillNeed-c.capacity}滴水送不到。\`:c.basicNeed>c.water?\`基本供水还差\${c.basicNeed-c.water}滴新水。\`:c.spare?'满足基本需求后，预计还余'+c.spare+'滴新水。':'预计刚好能满足春季基本用水。';
  modal(\`<div class="midstack summary"><div class="eyebrow">芒种之前 · 第二幕</div><h2>冬季维修完成</h2>
    <p>\${state.repairs.map(k=>works[k].title).join('　·　')}</p>
    <p>水库蓄水 \${state.reservoir} 滴　　塘堰蓄水 \${c.pond} 滴<br>可用新水 \${c.water} 滴　　主渠上限 \${c.capacity} 滴</p>
    <p>工厂订单 · \${state.order==='pending'?'已报送，等待春季审批结果':'已放弃追加订单'}<br>治水法典 · 3 / 5</p>
    <small>\${risk}</small><div class="configrow">\${btn('endBook','治水法典')}\${btn('export','保存春灌记录','primary')}\${btn('endConfig','再试一次')}\${returnButton()}</div>
    <div class="eyebrow">下一幕 · 春水告急</div></div>\`,()=>{});
  window.dispatchEvent(new CustomEvent('mangzhong:winter-complete',{detail:data}));
}
function exportRecord(){
  const blob=new Blob([JSON.stringify(R.spring(state),null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='芒种之前-春灌记录.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
function newGame(){
  const {r,f}=menuScenario;
  remove(RESULT);state=R.start(r,f==='random'?randWeather():f);
  try{history.replaceState(null,'',location.pathname)}catch{}
  route('map');
}
function act(cmd,button){
  if(cmd==='close'){modalClose?.();return}
  if(cmd.startsWith('work-'))return work(cmd.slice(5));
  if(cmd.startsWith('rotate-')){
    if(locks||job!=='pipe')return;
    const i=Number(cmd.slice(7));state.turns[i]++;tone('pipe');updatePipes();save();return;
  }
  if(cmd.startsWith('chapter-')){codex(+cmd.slice(8));if(state.stage==='end')modalClose=ending;return}
  if(cmd.startsWith('r-')||cmd.startsWith('f-')){
    const [k,v]=cmd.split('-');menuScenario[k]=k==='r'?+v:v;
    for(const el of button.parentElement.children)el.classList.toggle('primary',el===button);return;
  }
  const actions={
    autumn:()=>campaign?.back(),
    forecast:()=>dialogue('forecast'),map:render,book:()=>codex(),log,menu,help:hint,config:configure,start:newGame,
    sound:()=>{audioOn=!audioOn;set('mz.sound',audioOn?'on':'off');menu()},
    fullscreen:async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();menu()}catch{toast('当前窗口不支持全屏，请使用浏览器全屏功能。')}},
    receipt,unlock:afterLaw,mail:()=>route('talk'),leaveTalk:()=>route('mail'),handle:()=>route('order'),talk:()=>route('talk'),
    skip:()=>modal(\`<div class="midstack"><h2>放弃追加订单？</h2><p>工厂仍会按原计划生产，本次不再申请额外用水。</p><div class="configrow">\${btn('close','返回办理')}\${btn('decline','放弃追加','primary')}</div></div>\`),
    decline:()=>finishOrder('declined'),nextOrder:()=>finishOrder('pending'),export:exportRecord,
    endBook:()=>{codex();modalClose=ending},endConfig:()=>{configure();modalClose=ending}
  };
  actions[cmd]?.();
}
stage.addEventListener('click',e=>{
  const b=e.target.closest('button[data-do]');if(!b||b.disabled||(locks&&overlay.hidden))return;
  if(!b.dataset.do.startsWith('rotate-'))tone();
  act(b.dataset.do,b);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(!overlay.hidden)modalClose?.();
    else if(locks)return;
    else if(job||q('.dialogue',scene)){if(state.stage==='talk')route('mail');else render()}
    else menu();
  }
  if(e.key==='Tab'&&!overlay.hidden){
    const a=[...overlay.querySelectorAll('button:not(:disabled)')].filter(n=>n.offsetWidth);
    if(!a.length){e.preventDefault();return}
    if((e.shiftKey&&document.activeElement===a[0])||(!e.shiftKey&&document.activeElement===a.at(-1))){
      e.preventDefault();(e.shiftKey?a.at(-1):a[0]).focus();
    }
  }
});
window.addEventListener('pagehide',save);
if(!left()&&state.stage==='map'){state.stage='law2';state.chapter=2}
save();render();
for(const key of ['damage','mud','pipe','canal','dam','forecast','factory']){const image=new Image();image.src=asset(key+'.webp')}
})();
`,Ex=`Files: *
Copyright: 2010-2012, Google Corporation
License: SIL-1.1
License: SIL-1.1
 -----------------------------------------------------------
 SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
 -----------------------------------------------------------
 .
 PREAMBLE
 .
 The goals of the Open Font License (OFL) are to stimulate worldwide
 development of collaborative font projects, to support the font
 creation efforts of academic and linguistic communities, and to provide
 a free and open framework in which fonts may be shared and improved in
 partnership with others.
 .
 The OFL allows the licensed fonts to be used, studied, modified and
 redistributed freely as long as they are not sold by themselves. The
 fonts, including any derivative works, can be bundled, embedded,
 redistributed and/or sold with any software provided that any reserved
 names are not used by derivative works. The fonts and derivatives,
 however, cannot be released under any other type of license. The
 requirement for fonts to remain under this license does not apply to
 any document created using the fonts or their derivatives.
 .
 DEFINITIONS
 .
 "Font Software" refers to the set of files released by the Copyright
 Holder(s) under this license and clearly marked as such. This may
 include source files, build scripts and documentation.
 .
 "Reserved Font Name" refers to any names specified as such after the
 copyright statement(s).
 .
 "Original Version" refers to the collection of Font Software components
 as distributed by the Copyright Holder(s).
 .
 "Modified Version" refers to any derivative made by adding to,
 deleting, or substituting -- in part or in whole -- any of the
 components of the Original Version, by changing formats or by porting
 the Font Software to a new environment.
 .
 "Author" refers to any designer, engineer, programmer, technical writer
 or other person who contributed to the Font Software.
 .
 PERMISSION & CONDITIONS
 .
 Permission is hereby granted, free of charge, to any person obtaining a
 copy of the Font Software, to use, study, copy, merge, embed, modify,
 redistribute, and sell modified and unmodified copies of the Font
 Software, subject to the following conditions:
 .
 1) Neither the Font Software nor any of its individual components, in
 Original or Modified Versions, may be sold by itself.
 .
 2) Original or Modified Versions of the Font Software may be bundled,
 redistributed and/or sold with any software, provided that each copy
 contains the above copyright notice and this license. These can be
 included either as stand-alone text files, human-readable headers or
 in the appropriate machine-readable metadata fields within text or
 binary files as long as those fields can be easily viewed by the user.
 .
 3) No Modified Version of the Font Software may use the Reserved Font
 Name(s) unless explicit written permission is granted by the
 corresponding Copyright Holder. This restriction only applies to the
 primary font name as presented to the users.
 .
 4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
 Software shall not be used to promote, endorse or advertise any
 Modified Version, except to acknowledge the contribution(s) of the
 Copyright Holder(s) and the Author(s) or with their explicit written
 permission.
 .
 5) The Font Software, modified or unmodified, in part or in whole, must
 be distributed entirely under this license, and must not be distributed
 under any other license. The requirement for fonts to remain under this
 license does not apply to any document created using the Font Software.
 .
 TERMINATION
 .
 This license becomes null and void if any of the above conditions are
 not met.
 .
 DISCLAIMER
 .
 THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
 MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
 OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
 COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
 DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
 OTHER DEALINGS IN THE FONT SOFTWARE.
`,Tx=Object.assign({"../winter/art/book.png":ox,"../winter/art/canal.webp":cx,"../winter/art/dam.webp":lx,"../winter/art/damage.webp":dx,"../winter/art/drop.png":ux,"../winter/art/factory.webp":hx,"../winter/art/forecast.webp":fx,"../winter/art/mud.webp":px,"../winter/art/pipe.webp":mx,"../winter/art/song-bold.woff":gx,"../winter/art/song.woff":_x,"../winter/art/title.webp":xx,"../winter/art/winter.webp":vx});function Fl(r){const e=Tx["../winter/art/"+r];if(!e)throw Error("缺少冬修素材 "+r);return new URL(e,document.baseURI).href}function wx(r,e){if(!e.confirmed)return null;if(r?.schema===2&&r.reservoir===e.storedWater&&r.quota===e.repairSlots&&Array.isArray(r.repairs)&&r.repairs.length<=r.quota&&new Set(r.repairs).size===r.repairs.length&&r.repairs.every(i=>["dam","canal","pipe"].includes(i)))return r;const t={pond:"dam",channel:"canal",pipes:"pipe"};if(!Array.isArray(r?.selection))return null;const n=r.selection.map(i=>t[i]).filter(Boolean);return n.length>e.repairSlots||new Set(n).size!==n.length?null:{legacy:n,confirmed:r.confirmed===!0}}function Ax(r,e,t,n){const i=document.createElement("iframe");i.title="第二幕 · 冬修之议",i.allowFullscreen=!0,i.campaign={asset:Fl,reservoir:e.autumn.storedWater,resume:structuredClone(e.winter),back:()=>n("autumnSettlement"),sync(a){!i.isConnected||e.currentScene!=="winter"||(e.winter=structuredClone(a),e.lawBook.unlockedChapters=[1,2,3].slice(0,a.chapter),t())},complete(a){i.isConnected&&window.dispatchEvent(new CustomEvent("mangzhong:winter-complete",{detail:structuredClone(a)}))}};const s=bx.replace(/url\(art\/([\w.-]+)\)/g,(a,o)=>'url("'+Fl(o)+'")');i.srcdoc=yx.replace(/<link rel="preload".*?>/,"").replace('<link rel="stylesheet" href="style.css">',()=>"<style>"+s+"</style>").replace('<script src="rules.js"><\/script>',()=>"<script>"+Mx+"<\/script>").replace('<script src="game.js"><\/script>',()=>"<script>"+Sx+"<\/script><!--"+Ex+"-->"),r.hidden=!1,r.replaceChildren(i)}const Rx=[1672,941],Cx="左上原点，按人物脚底中心判定，和背景同步缩放。",Ix=[[621,890],[820,700],[1e3,555],[1130,484],[1240,440],[1280,440],[1230,499],[1224,554],[1310,666],[1490,890]],Lx=[927,824],Px={feet:[1145,545],optional:!0,requiresProximity:!1,model:"Grandma.glb",dialogueImage:"ReservoirDialogue.webp",lines:["你瞧，水库里的水还不多呢。","我们离水源远，现在多存一点，明年插秧就不用那么着急了。"],button:"返回灌区 · 开始分水"},yr={imageSize:Rx,coordinates:Cx,walkable:Ix,spawn:Lx,farmer:Px},Dx=""+new URL("field-QrGuZ9_J.webp",import.meta.url).href,Nx=""+new URL("Reservoir-greu3ETZ.webp",import.meta.url).href,Ux=""+new URL("Farmer-4XXy3WXv.glb",import.meta.url).href,Fx=""+new URL("Dialogue-BL1JumVf.webp",import.meta.url).href,Ox=""+new URL("Grandma-jp6_BwjL.glb",import.meta.url).href,kx=""+new URL("ReservoirDialogue-fdcCSdYQ.webp",import.meta.url).href,Ol={"Grandma.glb":Ox,"ReservoirDialogue.webp":kx},Tt={plain:{field:Dd,location:"平原灌区",name:"平原农户",background:Dx,model:Ux,portrait:Fx,lines:["调度员，你来啦！你看，今年的稻子长得多好。","趁着还有水，再浇一次，今年就能多收些粮食！"],needs:["平原农田 · 至少需要2滴水","额外用水可增加秋收收益"],button:"前往丘陵灌区",next:"reservoir",voice:[null,null],ambient:null},reservoir:{field:yr,location:"黑龙滩水库",name:"丘陵农户",background:Nx,model:Ol[yr.farmer.model],portrait:Ol[yr.farmer.dialogueImage],lines:yr.farmer.lines,needs:["黑龙滩水库 · 至少需要2滴水","额外蓄水可增加来年春灌储备"],button:yr.farmer.button,next:"allocation",voice:[null,null],ambient:null}},kl={button:null,transition:null},Ia=new Map;function Hi(r,e){if(Ia.get(r)?.pause(),Ia.delete(r),!!e)try{const t=new Audio(e);t.loop=r==="ambient",Ia.set(r,t),t.play().catch(()=>{})}catch{}}const Ud="mangzhong.visits.v1";function Fd(){return{...zr(),currentScene:"plain",gameMode:"exploration",plainVisited:!0,reservoirVisited:!1,plainDialogueCompleted:!1,reservoirDialogueCompleted:!1,currentDialogueIndex:0,playerPositions:{},winter:null}}const Me=Fd();try{const r=JSON.parse(localStorage.getItem(Ud));if(r&&["plain","reservoir","allocation","autumnSettlement","winter"].includes(r.currentScene)){Object.assign(Me,zr(r.autumn)),Me.winter=wx(r.winter,Me.autumn),Me.winter?.chapter&&(Me.lawBook.unlockedChapters=[1,2,3].slice(0,Me.winter.chapter));for(const e of Object.keys(Me))typeof Me[e]=="boolean"&&(Me[e]=r[e]===!0);Me.currentScene=!Me.autumn.confirmed&&["winter","autumnSettlement"].includes(r.currentScene)?"allocation":r.currentScene,Me.playerPositions=r.playerPositions||{}}}catch{}function Zn(){try{localStorage.setItem(Ud,JSON.stringify(Me)),Me.winter?.stage!=="end"&&localStorage.removeItem("mangzhong.spring.input.v1")}catch{}}const Bx=""+new URL("bronze-C6suoHFX.webp",import.meta.url).href;class zx extends HTMLElement{static observedAttributes=["label","state"];connectedCallback(){this.shadowRoot||(this.attachShadow({mode:"open"}).innerHTML=`<style>
 :host{display:inline-grid;vertical-align:middle;--ink:#202a24}
 button{all:unset;min-width:0;cursor:pointer;display:grid;place-items:center;min-height:var(--hit,52px);min-width:var(--hit,52px);touch-action:manipulation;-webkit-tap-highlight-color:transparent}
 button:focus-visible{outline:2px solid #dfab50;outline-offset:2px}
 div{position:relative;display:grid;place-items:center;box-sizing:border-box;min-width:var(--width,0px);height:max(var(--height,35px),calc(var(--size,18px) + 9px));padding:0 calc(var(--pad,22px) - var(--trim,0px));filter:drop-shadow(0px 1.5px 1.6px rgb(14 34 26 / var(--shade,.38)));transition:transform .16s,filter .18s}
 div>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;opacity:var(--alpha,1)}
 span{position:relative;white-space:pre;font:var(--weight,400) var(--size,18px)/1 var(--face,Kai);letter-spacing:var(--space,.6px);display:flex;align-items:center;color:var(--ink);-webkit-text-stroke:var(--bold,.65px);transform:translate(calc(var(--space,.6px) / -2),0px)}
 .rim{stroke-opacity:.87;stroke:var(--edge,#504731);stroke-width:var(--line,1px)}
 .light{opacity:var(--shine,.43)}
 button:enabled:hover div,:host([state=hover]) div{transform:translateY(-2px);--edge:#966627;--shine:1}
 button:enabled:active div,:host([state=pressed]) div{transform:translateY(1px) scale(.98);filter:brightness(.92)}
 :host([state=quest]) .rim{stroke-opacity:.87;stroke:#a77527}
 :host([state=quest]) div>svg{animation:pulse 3.6s ease-in-out infinite;filter:drop-shadow(0 0 2px #ffce68)}
 @keyframes pulse{50%{filter:drop-shadow(0 0 5px #ffd876)}}
 :host([state=done]) div{--edge:#385c46;--ink:#234b39}
 :host([state=done]) div:after{content:'';position:absolute;right:8px;width:7px;height:4px;border:solid #477359;border-width:0 0 2px 2px;transform:rotate(-45deg)}
 button:disabled{cursor:default;filter:grayscale(.85);opacity:.68}
 @media(prefers-reduced-motion:reduce){:host([state=quest]) div>svg{animation:none}div{transition:none}}
 </style><button type="button" part="button"><div><svg aria-hidden="true"><defs>
 <linearGradient id="wash" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".26"/><stop offset=".47" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#766d49" stop-opacity=".09"/></linearGradient>
 <linearGradient id="metal" x2=".15" y2="1"><stop stop-color="#ad9969"/><stop offset=".21" stop-color="#756341"/><stop offset=".64" stop-color="#626447"/><stop offset="1" stop-color="#534933"/></linearGradient><filter id="grain"><feTurbulence baseFrequency=".56" numOctaves="3" stitchTiles="stitch"/><feComposite in2="SourceGraphic" operator="in"/></filter>
 </defs><path fill="#30382c" transform="translate(0 1)" opacity=".48"/><path class="rim" fill="var(--paper,#f0e8d4)"/><path fill="url(#wash)"/><clipPath id="cut"><path/></clipPath><g clip-path="url(#cut)"><svg width="100%" height="100%" viewBox="120 179 1920 365" preserveAspectRatio="none" opacity=".54"><image href="${Bx}" width="2172" height="724"/></svg></g><path fill="none" stroke="url(#metal)" stroke-width="1.25"/><path filter="url(#grain)" opacity=".075"/><path class="light" fill="none" stroke="#ffedb7" stroke-width=".7"/><path fill="none" stroke="#877049" stroke-width=".6"/></svg><span><slot></slot><b style="font:inherit"></b></span></div></button>`,this.observer=new ResizeObserver(()=>this.draw()),this.observer.observe(this.shadowRoot.querySelector("div")),this.attributeChangedCallback())}attributeChangedCallback(){if(!this.shadowRoot)return;this.shadowRoot.querySelector("span b").textContent=this.getAttribute("label")||this.textContent.trim();let e=this.shadowRoot.querySelector("span b").textContent.length;this.style.setProperty("--trim",(e===2?5:e===3?3:0)+"px"),this.shadowRoot.querySelector("button").disabled=this.getAttribute("state")==="locked"}draw(){let e=this.shadowRoot.querySelector("div"),t=e.offsetWidth,n=e.offsetHeight;function i(s){let a=s+9-s*.38,o=s+8-s*.38,l=t-s,c=n-s;return`M${a} ${s} H${t-a} Q${l-6.8} ${o-1} ${l} ${o} V${n-o} Q${l-6.8} ${n-o+1} ${t-a} ${c} H${a} Q${s+6.8} ${n-o+1} ${s} ${n-o} V${o} Q${s+6.8} ${o-1} ${a} ${s}Z`}e.querySelectorAll("path").forEach((s,a)=>s.setAttribute("d",i([1,1,1.6,2,1.65,2,2.28,3.75][a])))}}customElements.define("water-plate",zx);const Ss=new Map;async function Bl(r){const e=new Image;return e.src=r,await e.decode(),e}function Ir(r){if(!Ss.has(r)){const e=Tt[r],t=Promise.all([Bl(e.background),Bl(e.portrait),new Ad().loadAsync(e.model)]).then(([n,i,s])=>{if(n.naturalWidth!==e.field.imageSize[0]||n.naturalHeight!==e.field.imageSize[1])throw Error("背景与坐标不匹配");return{background:n,portrait:i,npc:new Hx(s,e.field.farmer.feet,r)}}).catch(n=>{throw Ss.delete(r),n});Ss.set(r,t)}return Ss.get(r)}class Hx{constructor(e,t,n){this.id=n,this.feet=t,this.group=new Nn,this.body=e.scene,this.group.add(this.body),this.body.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.frustumCulled=!1)}),this.mixer=new bd(this.body);const i=a=>{const o=Br.findByName(e.animations,a).clone(),l=Math.min(...o.tracks.map(c=>c.times[0]));return o.tracks.forEach(c=>c.shift(-l)),o.resetDuration(),this.mixer.clipAction(o)};this.idle=i("Idle"),this.wave=i("Wave").setLoop(Ql,1),this.wave.clampWhenFinished=!0,this.height=n==="plain"?1.72:1.58,this.facing=n==="plain"?-.62:-.46,this.waves=0;const s=new wt(new ni(.88,.59).rotateX(-Math.PI/2),new un({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){float a=max(0.,1.-dot(p,p));gl_FragColor=vec4(.11,.07,.045,a*a*.61);}"}));s.position.set(.055,.002,.03),s.renderOrder=2,this.group.add(s),this.reset()}reset(){this.near=!1,this.waving=!1,this.wave.stop(),this.idle.reset().play(),this.body.rotation.y=this.facing}place(e){const t=e.ground(this.feet);this.group.position.copy(t);const n=e.pixel(t.clone().add(new F(0,this.height,0))),i=document.querySelector("#villager");i.style.left=this.feet[0]/Tt[this.id].field.imageSize[0]*100+"%",i.style.top=n[1]/Tt[this.id].field.imageSize[1]*100+"%",i.style.height=(this.feet[1]-n[1])/Tt[this.id].field.imageSize[1]*100+"%",this.label=""}update(e,t){const n=t.clone().sub(this.group.position),i=n.length();!this.near&&i<2.65?(this.near=!0,this.waving||(this.wave.reset().play().crossFadeFrom(this.idle,.24,!1),this.waving=!0,this.waves++)):this.near&&i>3.65&&(this.near=!1),this.waving&&this.wave.time>=this.wave.getClip().duration-.32&&(this.idle.reset().play().crossFadeFrom(this.wave,.3,!1),this.waving=!1);const a=(this.near&&i>.35?Math.atan2(n.x,n.z):this.facing)-this.body.rotation.y;this.body.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-e*4)),this.mixer.update(e);const o=this.near?matchMedia("(any-pointer:coarse)").matches?"交谈":"[E] 交谈":Tt[this.id].name;this.label!==o&&(this.label=o,document.querySelector("#npcTag").setAttribute("label",o),document.querySelector("#villager").classList.toggle("near",this.near))}}const Vx=""+new URL("High-BfJQ_syC.webp",import.meta.url).href,Gx=""+new URL("Irrigated-DadgCHnY.webp",import.meta.url).href,Wx=[[0,165,0,151],[51,160,55,146],[102,149,75,137],[53,125,58,118],[17,103,15,96],[42,102,45,95],[115,94,110,90],[206,90,210,85],[185,104,191,100],[269,114,254,109],[291,130,297,118],[326,147,332,134],[356,161,369,151],[322,182,367,173],[355,192,365,190],[317,216,321,211],[308,237,320,231],[275,255,322,244],[325,274,350,263],[286,295,286,295],[211,327,259,309],[252,346,263,332],[311,370,343,354],[262,414,279,410],[223,450,224,450],[128,450,100,450],[126,413,88,406],[106,393,92,377],[180,358,116,345],[122,332,110,330],[88,314,88,314],[0,329,0,329],[0,263,0,240],[58,257,51,235],[114,239,81,224],[80,223,78,217],[0,185,0,185]],Xx=[[[43,113,49,111],[82,119,82,111],[125,114,113,108],[96,96,96,96],[62,98,62,98]],[[106,127,121,120],[149,132,149,123],[204,132,205,122],[276,129,260,119],[247,99,247,99],[184,91,184,91],[130,103,130,103]],[[211,165,236,152],[250,171,257,158],[286,174,287,159],[352,162,330,151],[315,132,315,132],[273,126,273,126],[241,143,241,143]]];function La(r){const e=new Path2D;for(const t of[Wx,...Xx])t.forEach(([n,i,s,a],o)=>e[o?"lineTo":"moveTo"](n+(s-n)*r,i+(a-i)*r)),e.closePath();return e}const Vi=new Path2D("M451 163 L490 145 527 136 588 124 608 108 700 110 683 130 649 135 637 154 663 167 716 182 735 195 800 205 800 336 738 333 710 356 690 385 581 384 554 359 592 327 569 301 543 280 495 267 461 217 484 207 476 187 452 181Z"),$x=new Path2D("M445 202 L474 198 495 210 512 235 475 228Z"),zl=[["M570 381 C557 358 653 343 682 316 Q711 292 687 287",26,0,.95],["M687 287 Q735 290 746 266 C767 248 780 246 748 227 Q728 217 761 199",16,.7,1.85],["M699 290 Q607 275 490 263",7,.83,1.56],["M567 311 L583 277",6,1.17,1.64],["M590 221 C622 204 513 204 598 188 S577 175 588 164 Q597 158 557 150 T548 136",10,1,2],["M587 164 Q537 163 466 143",3,1.4,2],["M548 136 Q585 134 606 124",3,1.55,2]].map(([r,e,t,n])=>{const i=document.createElementNS("http://www.w3.org/2000/svg","path");return i.setAttribute("d",r),{shape:new Path2D(r),length:i.getTotalLength(),width:e,start:t,end:n}}),br=r=>Math.max(0,Math.min(1,r));function qx(r,e){const t=r.querySelector("canvas").getContext("2d"),n=document.createElement("canvas");n.width=1600,n.height=900;const i=n.getContext("2d"),s=[Vx,Gx].map(p=>{const v=new Image;return v.src=p,v}),a=Promise.all(s.map(p=>p.decode())).then(()=>!0,()=>!1);let o,l=!1,c=0,d="",u=[0,0],h=[0,0],m=[0,0],_=0;const x={reservoir:La(1),plain:Vi};function g(p,v){if(t.isPointInPath(x.reservoir,p,v,"evenodd"))return"reservoir";if(t.isPointInPath(Vi,p,v)||t.isPointInPath($x,p,v))return"plain"}function f(p,v){i.globalCompositeOperation="source-in",i.globalAlpha=v,i.drawImage(p,0,0,800,450),i.globalAlpha=1,i.globalCompositeOperation="source-over",t.drawImage(n,0,0,800,450),i.clearRect(0,0,800,450)}function w(p){if(!l)return;t.setTransform(2,0,0,2,0,0),t.clearRect(0,0,800,450),i.setTransform(2,0,0,2,0,0);const[v,M]=u;if(v>0&&s[0].naturalWidth&&(i.filter="blur(3px)",i.fill(La(v/3),"evenodd"),i.filter="none",f(s[0],br(v*2))),M>0&&s[1].naturalWidth){i.save(),i.clip(Vi),i.lineCap="round",i.filter="blur(2px)";for(const R of zl){const{shape:P,width:E,length:b,start:A,end:O}=R,H=br((M-A)/(O-A));H&&(i.lineWidth=E,i.setLineDash([b*H,2e3]),i.stroke(P))}if(M>2&&(i.globalAlpha=br(M-2)*.92,i.filter="blur(12px)",i.fill(Vi)),i.restore(),f(s[1],br(M*4)),p-_<1100&&!e()){t.save(),t.clip(Vi),t.strokeStyle="rgba(228,255,255,.6)",t.lineWidth=1,t.setLineDash([5,17]),t.lineDashOffset=-(p-_)*.09;for(const R of zl)M>=R.end&&t.stroke(R.shape);t.restore()}}if(x[d]){t.save(),t.filter="blur(9px)",t.fillStyle="rgba(255,241,182,.14)",t.strokeStyle="rgba(255,243,189,.42)";const R=d==="reservoir"?La(v/3):Vi;t.lineWidth=3,t.fill(R,"evenodd"),t.stroke(R),t.restore()}t.resetTransform()}function T(p){const v=e()?1:br((p-_)/900);u=h.map((M,R)=>m[R]+(M-m[R])*v*v*(3-2*v)),v===1&&(u=[...h]),(p-c>=30||v===1)&&(w(p),c=p),l&&!e()&&p-_<1110&&(o=requestAnimationFrame(T))}return{zone:g,show(){l=!0,a.then(()=>w(performance.now()))},hide(){l=!1,cancelAnimationFrame(o)},highlight(p){p!==d&&(d=p,w(performance.now()))},update(p,v=!1){cancelAnimationFrame(o),h=[Math.min(3,p.reservoirWater),Math.min(3,p.plainWater)],m=v?h:[...u],_=performance.now()-(v?1200:0),T(performance.now())}}}const Yx=""+new URL("Drop-N1S3GyR6.webp",import.meta.url).href;function jx(r,e){const t=document.querySelector("#allocation"),n=L=>t.querySelector(L),i=qx(t,e),s=n("#allocationOptions"),a=n("#bookView"),o=n("#result"),l=n("#settlement"),c=n("#demand"),d=n("#warning"),u=n("#goal"),h={pool:n("#pool"),reservoir:n("#reservoir .assigned"),plain:n("#plain .assigned")},m=Array.from({length:5},(L,D)=>{const U=document.createElement("button");U.className="drop",U.dataset.id=D+1,U.setAttribute("aria-label","第"+(D+1)+"滴水");const ne=new Image;return ne.src=Yx,ne.alt="",ne.draggable=!1,U.append(ne),U});let _=null,x=null,g,f=!1,w,T="",p=!1,v=!1,M=null;const R=()=>p&&Me.currentScene==="allocation"&&Me.gameMode==="allocation"&&s.hidden&&a.hidden&&l.hidden,P=()=>R()&&!Me.autumn.confirmed,E=(L,D,U=300)=>{e()||L.animate(D,{duration:U,easing:"cubic-bezier(.2,.68,.25,1)"})};function b(L){_?.classList.remove("selected"),_=L,_?.classList.add("selected")}function A(L){for(const D of t.querySelectorAll("[data-area]"))D.classList.toggle("highlight",D.dataset.area===L);i.highlight(L)}function O(L,D){if(e())return;const U=document.createElement("div");U.className="ripple",U.style.left=L/8+"%",U.style.top=D/4.5+"%",t.append(U),setTimeout(()=>U.remove(),900)}function H(L=!1,D){const U=Me.autumn,ne=m.map(I=>I.getBoundingClientRect()),Z=U.plainWater===2&&U.reservoirWater===2&&U.remainingWater===1;t.classList.toggle("last",Z),t.classList.toggle("eligible",U.canConfirm),t.classList.toggle("frozen",U.confirmed);const ue=Z?"最后一滴水，你想留给谁？":U.canConfirm?"两地用水需求已满足":"将5滴秋水分配给平原农田和水库";u.textContent!==ue&&(u.textContent=ue,L||E(u,[{opacity:.1},{opacity:1}])),n("#plain .count").textContent="已分"+U.plainWater+"滴",n("#reservoir .count").textContent="已蓄"+U.reservoirWater+"滴",n("#undoWater").disabled=!U.history.length||U.confirmed,n("#confirmWater").disabled=!U.canConfirm||U.confirmed,n("#redo").hidden=U.confirmed,n("#dragHint").textContent=U.remainingWater?"拖动水滴，分配秋水":"拖动水滴，可重新分配";const Fe=U.plainWater>3?"reservoir":U.reservoirWater>3?"plain":"";n("#plain").classList.toggle("short",Fe==="plain"),n("#reservoir").classList.toggle("short",Fe==="reservoir"),(T!==Fe||L)&&(clearTimeout(w),d.hidden=!Fe,d.textContent=Fe==="reservoir"?`“我们明年春天的水还没有着落呢！”
丘陵地区蓄水不足`:"平原农田的基本用水需求尚未满足",Fe==="reservoir"&&(w=setTimeout(()=>d.textContent="丘陵地区蓄水不足",3600)),T=Fe);for(const{id:I,location:Oe}of U.drops){const se=m[I-1];se.getAnimations().forEach(be=>be.cancel()),se.disabled=U.confirmed,h[Oe].append(se)}!L&&!U.confirmed&&m.forEach((I,Oe)=>{const se=D?.el===I?D.rect:ne[Oe],be=I.getBoundingClientRect(),he=se.x+se.width/2-be.x-be.width/2,Ye=se.y+se.height/2-be.y-be.height/2;be.width&&se.width&&(he||Ye||se.width!==be.width)&&E(I,[{transform:"translate("+he+"px,"+Ye+"px) scale("+se.width/be.width+")"},{transform:"none"}],310)}),i.update(U,L)}function $(L,D){P()&&(c.hidden=!0,b(null),L()&&Zn(),H(!1,D))}function Y(L,D){const U=t.getBoundingClientRect();return[(L-U.left)/U.width*800,(D-U.top)/U.height*450]}function G(L,D){const[U,ne]=Y(L,D);if(U<0||U>800||ne<0||ne>450)return;const Z=document.elementFromPoint(L,D);if(!Z||!t.contains(Z)||Z.closest("#autumnTools,#confirmWater,#undoWater"))return;const ue=Z.closest("[data-area]");return ue?ue.dataset.area:ne>357&&U>163&&U<637?"pool":i.zone(U,ne)}function J(L,D,U,ne,Z){const ue=Number(L.dataset.id);D&&D!=="pool"&&D!==Me.autumn.drops[ue-1].location&&O(...Y(U,ne)),$(()=>rx(Me.autumn,ue,D),Z?{el:L,rect:Z}:null)}function V(){if(M=null,x){const{el:L,copy:D,id:U}=x;x=null,D?.remove(),L.classList.remove("ghost"),t.hasPointerCapture(U)&&t.releasePointerCapture(U)}A(""),b(null)}function ce(L){const D=x;if(!D||L.pointerId!==D.id||!D.copy&&Math.hypot(D.x-L.clientX,D.y-L.clientY)<5)return;D.copy||(D.copy=D.el.cloneNode(!0),D.copy.removeAttribute("data-id"),D.copy.className="drop moving",D.copy.tabIndex=-1,D.copy.setAttribute("aria-hidden","true"),t.append(D.copy),D.el.classList.add("ghost"));const U=t.getBoundingClientRect();D.copy.style.left=L.clientX-U.left+"px",D.copy.style.top=L.clientY-U.top-(L.pointerType==="touch"?26:0)+"px",A(G(L.clientX,L.clientY))}t.addEventListener("pointerdown",L=>{if(!p||x||L.button!==0||!L.isPrimary)return;v=!1;const D=L.target.closest("[data-id]");if(L.pointerType==="touch"&&!D&&(M={id:L.pointerId,x:L.clientX,y:L.clientY,target:L.target}),!!P()&&!L.target.closest("#autumnTools,#confirmWater,#undoWater"))if(D){v=!0,L.preventDefault(),c.hidden=!0;const U=_===D;b(D),x={id:L.pointerId,x:L.clientX,y:L.clientY,el:D,wasSelected:U},t.setPointerCapture(L.pointerId)}else _&&(M=null,v=!0,L.preventDefault(),t.setPointerCapture(L.pointerId),J(_,G(L.clientX,L.clientY),L.clientX,L.clientY))}),t.addEventListener("pointermove",ce),t.addEventListener("touchend",L=>{L.cancelable&&L.preventDefault()},{passive:!1}),t.addEventListener("pointerup",L=>{if(M?.id===L.pointerId){const Fe=M;if(M=null,Math.hypot(L.clientX-Fe.x,L.clientY-Fe.y)<12){const I=Fe.target.closest("button");I?I.click():Fe.target.dispatchEvent(new MouseEvent("click",{bubbles:!0,clientX:L.clientX,clientY:L.clientY,detail:1}))}return}if(!x||x.id!==L.pointerId)return;ce(L);const{el:D,copy:U,wasSelected:ne}=x,Z=U?.getBoundingClientRect(),ue=G(L.clientX,L.clientY);V(),U?J(D,ue,L.clientX,L.clientY,Z):ne||b(D)});for(const L of["pointercancel","lostpointercapture"])t.addEventListener(L,D=>{(x?.id===D.pointerId||M?.id===D.pointerId)&&V()});for(const L of["resize","blur"])window.addEventListener(L,()=>{p&&V()});document.addEventListener("visibilitychange",()=>{p&&document.hidden&&V()});function de(L,D){const U=Me.autumn,ne=D?"黑龙滩水库":Tt[L].name,Z=D?"丘陵地区离水源较远，提前蓄水可以减轻来年春灌的供水压力。":"“"+Tt[L].lines[1]+"”",ue=L==="plain"?"平原用水："+U.plainWater+"滴":"当前蓄水："+U.reservoirWater+"滴";c.innerHTML="<strong>"+ne+"</strong><br>"+Z+(D?"":"<div>"+ue+"<br>基本需求：2滴</div>"),c.hidden=!1}t.addEventListener("click",L=>{if(!P()||x||_||v||L.target===t&&L.detail===0||L.target.closest("[data-id],#autumnTools, #undoWater, #confirmWater"))return;const D=L.target.closest(".district");L.target.closest(".face")?de(D.id,!1):D?.id==="reservoir"||i.zone(...Y(L.clientX,L.clientY))==="reservoir"?de("reservoir",!0):c.hidden=!0}),n("#undoWater").onclick=()=>{V(),$(()=>sx(Me.autumn))},n("#autumnMenu").onclick=()=>{V(),s.hidden=!1,c.hidden=!0},n("#backBoard").onclick=()=>s.hidden=!0,n("#redo").onclick=()=>{s.hidden=!0,$(()=>(Object.assign(Me,zr()),!0))},n("#startOver").onclick=()=>r("plain",!0),n("#again").onclick=()=>{!p||Me.gameMode!=="allocation"||(Object.assign(Me,zr()),Me.winter=null,r("allocation"))};function ge(L=!1){clearTimeout(g),V(),c.hidden=!0,f=L;const D=Me.lawBook.unlockedChapters.includes(1);n("#bookProgress").textContent="治水法典　"+Me.lawBook.unlockedChapters.length+"/5",n("#lawTitle").textContent=D?Ca.title:"未收录",n("#knowledge").textContent=D?Ca.knowledge.join(`
`):"",n("#lawBasis").textContent=D?`法律依据
`+Ca.basis.join(`
`):"",n("#bookNext").textContent=L?"继续":"关闭",L&&(Me.autumn.phase="book",Zn()),o.hidden=!0,a.classList.toggle("unlock",L),a.hidden=!1}function q(){a.hidden||(a.hidden=!0,f&&(f=!1,Me.autumn.phase="complete",Zn(),r("autumnSettlement")))}function Ae(){const[L,...D]=ix[Me.autumn.plainWater];n(".resultTitle").textContent=L,n(".summary").textContent=D.join(`
`),o.hidden=!1,g=setTimeout(()=>ge(!0),2600)}n("#confirmWater").onclick=()=>{!P()||x||!ax(Me)||(Zn(),V(),c.hidden=!0,H(!0),Ae())},n("#readLaw").onclick=()=>ge(!0),n("#codex").onclick=()=>{o.hidden?ge():ge(!0)},n("#reviewLaw").onclick=()=>ge(),n("#bookNext").onclick=n(".closeBook").onclick=q,document.addEventListener("keydown",L=>{!p||L.key!=="Escape"||(a.hidden?(V(),s.hidden=!0,c.hidden=!0):q())});const Ne=n("#winterScene");n("#continueWinter").onclick=()=>r("winter");function Le(){const L=Me.autumn;n("#continueWinter").textContent=Me.winter?"继续第二幕 · 冬修之议":"进入第二幕 · 冬修之议",n("#figures").textContent="平原用水："+L.plainWater+`滴
水库蓄水：`+L.reservoirWater+`滴
冬修名额：`+L.repairSlots+`项
治水法典：`+Me.lawBook.unlockedChapters.length+"/5",l.hidden=!1}return{pause(){V(),clearTimeout(g),clearTimeout(w),p=!1,i.hide()},display(L){if(Ne.replaceChildren(),p=["allocation","winter","autumnSettlement"].includes(L),t.hidden=!p,!p)return;if(a.hidden=o.hidden=s.hidden=l.hidden=c.hidden=Ne.hidden=!0,L==="winter"){Ax(Ne,Me,Zn,r);return}i.show(),H(!0);const D=Me.autumn;L!=="allocation"||D.phase==="complete"?Le():D.phase==="result"?Ae():D.phase==="book"&&ge(!0)}}}const $e=r=>document.querySelector(r),Kx=r=>new Promise(e=>setTimeout(e,r)),Co=()=>$e("#reduce").checked||matchMedia("(prefers-reduced-motion:reduce)").matches,Mr=r=>Kx(Co()?65:r);function Zx(r){const e=$e("#stage"),t=$e("#curtain"),n=$e("#dialogue"),i=$e("#next"),s=$e("#options"),a=$e("#villager");let o,l,c=!1,d=!1,u=!1,h=!1;const m=()=>Tt[Me.currentScene],_=jx(b,Co);function x(A){Me.gameMode=e.dataset.mode=A,r.stop(),$e("aside").hidden=!0}function g(){h&&m()&&(Me.playerPositions[Me.currentScene]=r.position()),Zn()}function f(){return!u&&Me.gameMode==="exploration"&&s.hidden}function w(){Hi("button",kl.button)}function T(){e.classList.toggle("reduced",$e("#reduce").checked);try{localStorage.setItem("mangzhong.reduce",String($e("#reduce").checked))}catch{}}try{$e("#reduce").checked=localStorage.getItem("mangzhong.reduce")==="true"}catch{}T(),$e("#reduce").onchange=T,$e("#openSettings").onclick=()=>{f()&&(r.stop(),s.hidden=!1)},$e("#resume").onclick=()=>s.hidden=!0;function p(){clearInterval(o),c=!1;const A=m(),O=Me.currentDialogueIndex;$e("#line").textContent=A.lines[O];const H=O===A.lines.length-1;n.classList.toggle("final",H),$e("#needs").hidden=!H,i.textContent=H?A.button:"继续",H&&($e("#needs strong").textContent=A.needs[0],$e("#needs span").textContent=A.needs[1],Me[Me.currentScene+"DialogueCompleted"]=!0,Zn())}function v(){clearInterval(o);const A=m(),O=Me.currentDialogueIndex;Hi("voice",A.voice[O]),i.textContent="继续",$e("#line").textContent="",c=!0;let H=0;if(Co())return p();o=setInterval(()=>{$e("#line").textContent=A.lines[O].slice(0,++H),H>=A.lines[O].length&&p()},56)}function M(){f()&&(g(),x("dialogue"),Me.currentDialogueIndex=0,$e("#speaker").setAttribute("label",m().name),$e("#needs").hidden=!0,n.hidden=!1,n.className="",n.offsetWidth,n.classList.add("show"),l=setTimeout(()=>n.classList.add("opaque"),510),document.activeElement.blur(),v())}async function R(){d||u||Me.gameMode!=="dialogue"||(d=!0,clearInterval(o),Hi("voice"),clearTimeout(l),n.classList.remove("show","opaque"),await Mr(490),n.hidden=!0,Me.currentDialogueIndex=0,x("exploration"),d=!1)}function P(A){if(!(d||u||Me.gameMode!=="dialogue")){if(c)return p();Me.currentDialogueIndex<m().lines.length-1?(Me.currentDialogueIndex++,v()):A&&b(m().next)}}n.onclick=A=>{if(A.target.closest("#closeTalk"))return R();P(!!A.target.closest("#next"))},a.onclick=M,window.addEventListener("keydown",A=>{A.repeat||A.altKey||A.ctrlKey||A.metaKey||(Me.gameMode==="dialogue"?(A.code==="Escape"&&R(),(A.code==="Space"||A.key==="Enter")&&(A.preventDefault(),A.target.closest("#closeTalk")?R():P(!0))):A.code==="KeyE"&&r.near()&&f()?M():A.code==="Escape"&&(s.hidden=!0))}),e.addEventListener("click",w,!0);function E(A,O){O&&(r.activate(A,O,Me.playerPositions[A]),Me[A+"Visited"]=!0,$e("#location").textContent=Tt[A].location,$e("#npcHit").setAttribute("aria-label","与"+Tt[A].name+"交谈"),$e("#portrait").src=O.portrait.src,$e("#portrait").original=O.portrait),Me.currentScene=A,_.display(A),Me.currentDialogueIndex=0,Hi("ambient",Tt[A]?.ambient),h=!0,Zn()}async function b(A,O=!1){if(u||d||!["plain","reservoir","allocation","autumnSettlement","winter"].includes(A)||["autumnSettlement","winter"].includes(A)&&!Me.autumn.confirmed)return;u=!0,_.pause(),g(),O&&Object.assign(Me,Fd()),clearInterval(o),clearTimeout(l),Hi("voice"),Hi("transition",kl.transition),s.hidden=!0,x("transition");const H=Tt[A],$=()=>H?Ir(A).catch(()=>null):Promise.resolve(null),Y=$();n.hidden||(n.classList.add("depart"),await Mr(190)),$e("#curtain b").textContent=A==="winter"?"冬修之议":A==="reservoir"?"丘陵灌区":A==="plain"?"平原灌区":"",$e("#curtain span").textContent=A==="reservoir"?"黑龙滩水库":"",t.hidden=!1,t.offsetWidth,t.classList.add("show"),await Mr(490),n.hidden=!0,n.className="";const G=setTimeout(()=>$e("#curtain span").textContent="正在载入场景…",250);let J=await Y;for(clearTimeout(G);H&&!J;)$e("#curtain span").textContent="场景载入失败，请重试",$e("#retry").hidden=!1,await new Promise(V=>$e("#retry").onclick=V),$e("#retry").hidden=!0,$e("#curtain span").textContent="正在载入场景…",J=await $();E(A,J),$e("#curtain span").textContent=A==="reservoir"?"黑龙滩水库":"",await Mr(240),t.classList.remove("show"),await Mr(490),t.hidden=!0,u=!1,x(H?"exploration":"allocation"),g(),window.dispatchEvent(new CustomEvent("mangzhong:scene",{detail:structuredClone(Me)}))}return $e("#toPlain").onclick=()=>b("plain"),$e("#toLake").onclick=()=>b("reservoir"),$e("#leave").onclick=()=>b("allocation"),$e("#restart").onclick=$e("#newGame").onclick=()=>b("plain",!0),window.addEventListener("pagehide",g),document.addEventListener("visibilitychange",()=>{document.hidden&&g()}),{available:f,remember:g,async init(){const A=Me.currentScene;E(A,Tt[A]?await Ir(A):null),x(Tt[A]?"exploration":"allocation"),window.enterScene=H=>b(H),window.getVisitState=()=>structuredClone(Me);const O=()=>Ir("reservoir").catch(()=>{});"requestIdleCallback"in window?requestIdleCallback(O,{timeout:1500}):setTimeout(O,600)}}}const Pt=r=>document.querySelector(r),Sr=Pt("#plate"),fi=Pt("#stage");function Er(r){const e=Pt("progress");e.value=Math.max(e.value,Math.round(r)),Pt("#loading span").textContent="正在载入 · "+e.value+"%"}async function Jx(){Er(5);const r=new e_({canvas:Pt("#world"),alpha:!0,antialias:!0,powerPreference:"high-performance"}),e=new dd,t=new Dt(38,16/9,.05,150),n=matchMedia("(any-pointer:coarse)").matches;r.shadowMap.enabled=!0,r.shadowMap.type=Vl;function i(){const{width:U,height:ne}=fi.getBoundingClientRect();r.setPixelRatio(Math.min(devicePixelRatio,n?1.6:2,(n?1536:2304)/U)),r.setSize(U,ne,!1)}new ResizeObserver(i).observe(fi),i();const s=new URL(""+new URL("Dispatcher-CVcZF_dP.glb",import.meta.url).href,import.meta.url).href;let a=Tt.plain.field,o,l="plain";Sr.src=Tt.plain.background;const[c]=await Promise.all([new Ad().loadAsync(s,U=>Er(10+50*(U.total?U.loaded/U.total:.4))),Sr.decode(),document.fonts.load("30px Brush").catch(()=>{}),Ir("plain")]);if(Sr.naturalWidth!==a.imageSize[0]||Sr.naturalHeight!==a.imageSize[1])throw Error("原画与坐标尺寸不一致");Er(75);let d=Rl(t,a);const u=V_(c,e),h=new tf(16774893),m=new jh(14938367,15586749,1.98),_=new Mo(16769719,1.38);_.position.set(-5,2,-1);const x=new Mo(16769452);x.castShadow=!0,x.shadow.mapSize.setScalar(n?512:1024),Object.assign(x.shadow.camera,{left:-2.4,right:2.4,top:2.4,bottom:-2.4,near:.1,far:16}),x.shadow.camera.updateProjectionMatrix(),x.shadow.bias=-45e-5,x.shadow.normalBias=.004;const g=new wt(new ni(6,6),new Nh({color:2432299,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.receiveShadow=!0,g.renderOrder=1,e.add(h,m,_,x,x.target,g);const f=nx(fi,(await Ir("plain")).background,r);let w=[...a.spawn],T=Math.PI,p=new Ze,v=0,M=0,R=[],P=0;const E=document.createElement("div");E.id="destination",E.hidden=!0,fi.insertBefore(E,Pt("aside"));function b(){R=[],P=0,E.hidden=!0}function A(U,ne){const[Z,ue]=a.imageSize,Fe=d.route(w,[U*Z,ne*ue]);if(!Fe.length)return;R=Fe,p.set(0,0);const[I,Oe]=R.at(-1);E.style.left=I/Z*100+"%",E.style.top=Oe/ue*100+"%",E.hidden=!1}const O=(U,ne=Math.PI)=>{if(b(),!sr(a.walkable,U))throw Error("位置越界");w=[...U],T=ne,p.set(0,0),u.reset(),M=0};function H(){const U=l==="reservoir";d.calibrate(U?{fov:ht.fov+4,height:ht.height+.28,horizon:ht.horizon-30}:ht),h.intensity=ht.ambient*(U?1.13:1),x.intensity=ht.sun*(U?.85:1),x.color.setHex(U?16772307:16769452),g.material.opacity=ht.shadow*(U?.78:1),o?.place(d)}const $=U_(a,H,()=>O(a.spawn)),Y=G_(Pt("#stick"),$.toggle,A,b,()=>de?.available()),G=new Ze,J=new F(-4.6,5.4,-3.55);let V=0,ce=0;const de=Zx({stop(){Y.clear(),p.set(0,0),M=0},position:()=>[...w],near:()=>o?.near,activate(U,ne,Z){o&&e.remove(o.group),l=U,o=ne.npc,o.reset(),e.add(o.group),a=Tt[U].field,Sr.src=ne.background.src,d=Rl(t,a),Pt("#bounds polygon").setAttribute("points",a.walkable.join(" ")),U==="reservoir"?J.set(-5.3,5.9,-1.8):J.set(-4.6,5.4,-3.55),H(),O(Array.isArray(Z)&&Z.length===2&&Z.every(Number.isFinite)&&sr(a.walkable,Z)?Z:a.spawn),ge(0,[0,0]),q()}});function ge(U,ne){V+=U,G.set(...ne),p.lerp(G,1-Math.exp(-U*(G.lengthSq()?11:14))),p.length()<.008&&p.set(0,0);const Z=d.ground(w);if(Me.gameMode==="dialogue"&&o){const Oe=o.group.position.clone().sub(Z),se=Math.atan2(Oe.x,Oe.z)-T;T+=Math.atan2(Math.sin(se),Math.cos(se))*(1-Math.exp(-U*9))}const ue=p.length();let Fe=0;if(R.length||ue>0){const Oe=R[0]??d.advance(w,p.x/ue,p.y/ue,ht.speed*ue*U),se=d.ground(Oe).sub(Z);if(R.length&&se.lengthSq()<=1e-11&&(R.shift(),R.length||b()),se.lengthSq()>1e-11){const be=Math.atan2(se.x,se.z)-T;let he=Math.atan2(Math.sin(be),Math.cos(be));Math.abs(he)>3.04&&Math.abs(M)>.5&&(he=Math.sign(M)*Math.abs(he));const Ye=ht.turn*Math.tanh(he*9/ht.turn);M=ti.damp(M,Ye,18,U);const pe=ti.clamp(M*U,-Math.abs(he),Math.abs(he));T+=pe,Fe=he-pe;const Pe=Math.max(0,Math.cos(Fe))**2;if(R.length){const Xe=se.length(),tt=R.length===1?Math.sqrt(10*Xe):ht.speed;P=Math.min(ht.speed,P+U*5.6,tt);const C=P*Pe*U;C>=Xe?(w=R.shift(),R.length||(b(),M=0)):C>0&&(w=d.pixel(Z.clone().addScaledVector(se,C/Xe)))}else w=Pe>.999?Oe:d.advance(w,p.x/ue,p.y/ue,ht.speed*ue*U*Pe)}}else M=0;const I=d.ground(w);u.root.position.copy(I),u.animate(U,Z.distanceTo(I),T,ht,Fe),g.position.copy(I),x.position.copy(I).add(J),x.target.position.copy(I),o?.update(U,I),V>ce&&Me.gameMode==="exploration"&&(de.remember(),ce=V+1),$.report(w,I,v)}function q(){const U=ht.motion&&!fi.classList.contains("reduced")&&!Ae.matches,ne=l==="reservoir",Z=U?J_(V,...w):0;x.intensity=ht.sun*(ne?.85:1)*(1+Z*.042),g.material.opacity=ht.shadow*(ne?.78:1)*(1+Z*.068),f(V,w,U,!ne),r.render(e,t)}const Ae=matchMedia("(prefers-reduced-motion:reduce)");await de.init(),Er(90),await r.compileAsync(e,t),q(),Er(100),Pt("#loading").hidden=!0;let Ne=performance.now(),Le=Ne,L=0;function D(U){const ne=Math.min(.085,Math.max(0,(U-Ne)/1e3));Ne=U;const Z=Pt("#dialogue").classList.contains("opaque"),ue=Pt("#portrait"),Fe=Z&&l==="plain"&&Me.gameMode==="dialogue"&&ht.motion&&!fi.classList.contains("reduced")&&!Ae.matches&&ue.complete&&ue.naturalWidth>0;if(fi.classList.toggle("riceView",Fe),Fe){V+=ne,f(V,w,!0,!0,ue.original);return}if(Me.gameMode==="allocation"||Me.gameMode==="transition"||!Pt("#options").hidden||Z)return;++L&&U-Le>=500&&(v=Math.round(L*1e3/(U-Le)),L=0,Le=U);const I=Y(),Oe=Math.max(1,Math.ceil(ne*60-.05));for(let se=0;se<Oe;se++)ge(ne/Oe,I);q()}r.setAnimationLoop(D)}Jx().catch(r=>{console.error(r),Pt("#loading span").textContent="载入失败，请检查 WebGL 2 和本地资源 · "+r.message,Pt("#reload").hidden=!1,Pt("#reload").onclick=()=>location.reload()});
