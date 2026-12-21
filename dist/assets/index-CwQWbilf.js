(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const aa="180",Ui={ROTATE:0,DOLLY:1,PAN:2},Di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kc=0,Ia=1,jc=2,Yl=1,Jc=2,bn=3,zn=0,qt=1,Lt=2,On=0,Fi=1,Ua=2,Fa=3,Na=4,Qc=5,Kn=100,eh=101,th=102,nh=103,ih=104,sh=200,rh=201,oh=202,ah=203,po=204,mo=205,lh=206,ch=207,hh=208,uh=209,dh=210,fh=211,ph=212,mh=213,gh=214,go=0,_o=1,vo=2,Oi=3,xo=4,Mo=5,yo=6,So=7,Zl=0,_h=1,vh=2,Bn=0,xh=1,Mh=2,yh=3,Kl=4,Sh=5,bh=6,Eh=7,jl=300,Bi=301,zi=302,bo=303,Eo=304,_r=306,To=1e3,Qn=1001,wo=1002,an=1003,Th=1004,bs=1005,dn=1006,wr=1007,ei=1008,pn=1009,Jl=1010,Ql=1011,hs=1012,la=1013,ni=1014,En=1015,vs=1016,ca=1017,ha=1018,us=1020,ec=35902,tc=35899,nc=1021,ic=1022,on=1023,ds=1026,fs=1027,sc=1028,ua=1029,rc=1030,da=1031,fa=1033,nr=33776,ir=33777,sr=33778,rr=33779,Ao=35840,Ro=35841,Co=35842,Po=35843,Do=36196,Lo=37492,Io=37496,Uo=37808,Fo=37809,No=37810,Oo=37811,Bo=37812,zo=37813,ko=37814,Vo=37815,Ho=37816,Go=37817,Wo=37818,Xo=37819,qo=37820,$o=37821,Yo=36492,Zo=36494,Ko=36495,jo=36283,Jo=36284,Qo=36285,ea=36286,wh=3200,Ah=3201,oc=0,Rh=1,Fn="",Xt="srgb",ki="srgb-linear",lr="linear",at="srgb",fi=7680,Oa=519,Ch=512,Ph=513,Dh=514,ac=515,Lh=516,Ih=517,Uh=518,Fh=519,ta=35044,Ba="300 es",fn=2e3,cr=2001;class ai{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],os=Math.PI/180,na=180/Math.PI;function Tn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Nh(i,e){return(i%e+e)%e}function Ar(i,e,t){return(1-t)*i+t*e}function un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Oh={DEG2RAD:os};class ie{constructor(e=0,t=0){ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ii{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],p=n[s+2],f=n[s+3];const u=r[o+0],g=r[o+1],_=r[o+2],m=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=p,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=g,e[t+2]=_,e[t+3]=m;return}if(f!==m||l!==u||c!==g||p!==_){let d=1-a;const h=l*u+c*g+p*_+f*m,v=h>=0?1:-1,x=1-h*h;if(x>Number.EPSILON){const T=Math.sqrt(x),b=Math.atan2(T,h*v);d=Math.sin(d*b)/T,a=Math.sin(a*b)/T}const M=a*v;if(l=l*d+u*M,c=c*d+g*M,p=p*d+_*M,f=f*d+m*M,d===1-a){const T=1/Math.sqrt(l*l+c*c+p*p+f*f);l*=T,c*=T,p*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=p,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],p=n[s+3],f=r[o],u=r[o+1],g=r[o+2],_=r[o+3];return e[t]=a*_+p*f+l*g-c*u,e[t+1]=l*_+p*u+c*f-a*g,e[t+2]=c*_+p*g+a*u-l*f,e[t+3]=p*_-a*f-l*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),p=a(s/2),f=a(r/2),u=l(n/2),g=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=u*p*f+c*g*_,this._y=c*g*f-u*p*_,this._z=c*p*_+u*g*f,this._w=c*p*f-u*g*_;break;case"YXZ":this._x=u*p*f+c*g*_,this._y=c*g*f-u*p*_,this._z=c*p*_-u*g*f,this._w=c*p*f+u*g*_;break;case"ZXY":this._x=u*p*f-c*g*_,this._y=c*g*f+u*p*_,this._z=c*p*_+u*g*f,this._w=c*p*f-u*g*_;break;case"ZYX":this._x=u*p*f-c*g*_,this._y=c*g*f+u*p*_,this._z=c*p*_-u*g*f,this._w=c*p*f+u*g*_;break;case"YZX":this._x=u*p*f+c*g*_,this._y=c*g*f+u*p*_,this._z=c*p*_-u*g*f,this._w=c*p*f-u*g*_;break;case"XZY":this._x=u*p*f-c*g*_,this._y=c*g*f-u*p*_,this._z=c*p*_+u*g*f,this._w=c*p*f+u*g*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],p=t[6],f=t[10],u=n+a+f;if(u>0){const g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(p-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>f){const g=2*Math.sqrt(1+n-a-f);this._w=(p-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>f){const g=2*Math.sqrt(1+a-n-f);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+p)/g}else{const g=2*Math.sqrt(1+f-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,p=t._w;return this._x=n*p+o*a+s*c-r*l,this._y=s*p+o*l+r*a-n*c,this._z=r*p+o*c+n*l-s*a,this._w=o*p-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const g=1-t;return this._w=g*o+t*this._w,this._x=g*n+t*this._x,this._y=g*s+t*this._y,this._z=g*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),p=Math.atan2(c,a),f=Math.sin((1-t)*p)/c,u=Math.sin(t*p)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(za.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(za.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),p=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*p,this.y=n+l*p+a*c-r*f,this.z=s+l*f+r*p-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rr.copy(this).projectOnVector(e),this.sub(Rr)}reflect(e){return this.sub(Rr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rr=new P,za=new ii;class We{constructor(e,t,n,s,r,o,a,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const p=this.elements;return p[0]=e,p[1]=s,p[2]=a,p[3]=t,p[4]=r,p[5]=l,p[6]=n,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],p=n[4],f=n[7],u=n[2],g=n[5],_=n[8],m=s[0],d=s[3],h=s[6],v=s[1],x=s[4],M=s[7],T=s[2],b=s[5],A=s[8];return r[0]=o*m+a*v+l*T,r[3]=o*d+a*x+l*b,r[6]=o*h+a*M+l*A,r[1]=c*m+p*v+f*T,r[4]=c*d+p*x+f*b,r[7]=c*h+p*M+f*A,r[2]=u*m+g*v+_*T,r[5]=u*d+g*x+_*b,r[8]=u*h+g*M+_*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],p=e[8];return t*o*p-t*a*c-n*r*p+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],p=e[8],f=p*o-a*c,u=a*l-p*r,g=c*r-o*l,_=t*f+n*u+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/_;return e[0]=f*m,e[1]=(s*c-p*n)*m,e[2]=(a*n-s*o)*m,e[3]=u*m,e[4]=(p*t-s*l)*m,e[5]=(s*r-a*t)*m,e[6]=g*m,e[7]=(n*l-c*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Cr.makeScale(e,t)),this}rotate(e){return this.premultiply(Cr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cr=new We;function lc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bh(){const i=hr("canvas");return i.style.display="block",i}const ka={};function ps(i){i in ka||(ka[i]=!0,console.warn(i))}function zh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Va=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ha=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kh(){const i={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(s.r=wn(s.r),s.g=wn(s.g),s.b=wn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ki]:{primaries:e,whitePoint:n,transfer:lr,toXYZ:Va,fromXYZ:Ha,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:Va,fromXYZ:Ha,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}const nt=kh();function wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let pi;class Vh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pi===void 0&&(pi=hr("canvas")),pi.width=e.width,pi.height=e.height;const s=pi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=pi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wn(t[n]/255)*255):t[n]=wn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Hh=0;class pa{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pr(s[o].image)):r.push(Pr(s[o]))}else r=Pr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Pr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gh=0;const Dr=new P;class kt extends ai{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=Qn,s=Qn,r=dn,o=ei,a=on,l=pn,c=kt.DEFAULT_ANISOTROPY,p=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=Tn(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dr).x}get height(){return this.source.getSize(Dr).y}get depth(){return this.source.getSize(Dr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case To:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case To:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=jl;kt.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,n=0,s=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],p=l[4],f=l[8],u=l[1],g=l[5],_=l[9],m=l[2],d=l[6],h=l[10];if(Math.abs(p-u)<.01&&Math.abs(f-m)<.01&&Math.abs(_-d)<.01){if(Math.abs(p+u)<.1&&Math.abs(f+m)<.1&&Math.abs(_+d)<.1&&Math.abs(c+g+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,M=(g+1)/2,T=(h+1)/2,b=(p+u)/4,A=(f+m)/4,w=(_+d)/4;return x>M&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=A/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((d-_)*(d-_)+(f-m)*(f-m)+(u-p)*(u-p));return Math.abs(v)<.001&&(v=1),this.x=(d-_)/v,this.y=(f-m)/v,this.z=(u-p)/v,this.w=Math.acos((c+g+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wh extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new kt(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new pa(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class si extends Wh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class cc extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xh extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xs{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,nn):nn.fromBufferAttribute(r,o),nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Es.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Es.copy(n.boundingBox)),Es.applyMatrix4(e.matrixWorld),this.union(Es)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yi),Ts.subVectors(this.max,Yi),mi.subVectors(e.a,Yi),gi.subVectors(e.b,Yi),_i.subVectors(e.c,Yi),Rn.subVectors(gi,mi),Cn.subVectors(_i,gi),Gn.subVectors(mi,_i);let t=[0,-Rn.z,Rn.y,0,-Cn.z,Cn.y,0,-Gn.z,Gn.y,Rn.z,0,-Rn.x,Cn.z,0,-Cn.x,Gn.z,0,-Gn.x,-Rn.y,Rn.x,0,-Cn.y,Cn.x,0,-Gn.y,Gn.x,0];return!Lr(t,mi,gi,_i,Ts)||(t=[1,0,0,0,1,0,0,0,1],!Lr(t,mi,gi,_i,Ts))?!1:(ws.crossVectors(Rn,Cn),t=[ws.x,ws.y,ws.z],Lr(t,mi,gi,_i,Ts))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vn=[new P,new P,new P,new P,new P,new P,new P,new P],nn=new P,Es=new xs,mi=new P,gi=new P,_i=new P,Rn=new P,Cn=new P,Gn=new P,Yi=new P,Ts=new P,ws=new P,Wn=new P;function Lr(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wn.fromArray(i,r);const a=s.x*Math.abs(Wn.x)+s.y*Math.abs(Wn.y)+s.z*Math.abs(Wn.z),l=e.dot(Wn),c=t.dot(Wn),p=n.dot(Wn);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>a)return!1}return!0}const qh=new xs,Zi=new P,Ir=new P;class vr{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):qh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zi.subVectors(e,this.center);const t=Zi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ir.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zi.copy(e.center).add(Ir)),this.expandByPoint(Zi.copy(e.center).sub(Ir))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const xn=new P,Ur=new P,As=new P,Pn=new P,Fr=new P,Rs=new P,Nr=new P;class ma{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ur.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),Pn.copy(this.origin).sub(Ur);const r=e.distanceTo(t)*.5,o=-this.direction.dot(As),a=Pn.dot(this.direction),l=-Pn.dot(As),c=Pn.lengthSq(),p=Math.abs(1-o*o);let f,u,g,_;if(p>0)if(f=o*l-a,u=o*a-l,_=r*p,f>=0)if(u>=-_)if(u<=_){const m=1/p;f*=m,u*=m,g=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),g=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),g=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),g=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ur).addScaledVector(As,u),g}intersectSphere(e,t){xn.subVectors(e.center,this.origin);const n=xn.dot(this.direction),s=xn.dot(xn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,p=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),p>=0?(r=(e.min.y-u.y)*p,o=(e.max.y-u.y)*p):(r=(e.max.y-u.y)*p,o=(e.min.y-u.y)*p),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,n,s,r){Fr.subVectors(t,e),Rs.subVectors(n,e),Nr.crossVectors(Fr,Rs);let o=this.direction.dot(Nr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pn.subVectors(this.origin,e);const l=a*this.direction.dot(Rs.crossVectors(Pn,Rs));if(l<0)return null;const c=a*this.direction.dot(Fr.cross(Pn));if(c<0||l+c>o)return null;const p=-a*Pn.dot(Nr);return p<0?null:this.at(p/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,t,n,s,r,o,a,l,c,p,f,u,g,_,m,d){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,p,f,u,g,_,m,d)}set(e,t,n,s,r,o,a,l,c,p,f,u,g,_,m,d){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=p,h[10]=f,h[14]=u,h[3]=g,h[7]=_,h[11]=m,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/vi.setFromMatrixColumn(e,0).length(),r=1/vi.setFromMatrixColumn(e,1).length(),o=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),p=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=o*p,g=o*f,_=a*p,m=a*f;t[0]=l*p,t[4]=-l*f,t[8]=c,t[1]=g+_*c,t[5]=u-m*c,t[9]=-a*l,t[2]=m-u*c,t[6]=_+g*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*p,g=l*f,_=c*p,m=c*f;t[0]=u+m*a,t[4]=_*a-g,t[8]=o*c,t[1]=o*f,t[5]=o*p,t[9]=-a,t[2]=g*a-_,t[6]=m+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*p,g=l*f,_=c*p,m=c*f;t[0]=u-m*a,t[4]=-o*f,t[8]=_+g*a,t[1]=g+_*a,t[5]=o*p,t[9]=m-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*p,g=o*f,_=a*p,m=a*f;t[0]=l*p,t[4]=_*c-g,t[8]=u*c+m,t[1]=l*f,t[5]=m*c+u,t[9]=g*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,g=o*c,_=a*l,m=a*c;t[0]=l*p,t[4]=m-u*f,t[8]=_*f+g,t[1]=f,t[5]=o*p,t[9]=-a*p,t[2]=-c*p,t[6]=g*f+_,t[10]=u-m*f}else if(e.order==="XZY"){const u=o*l,g=o*c,_=a*l,m=a*c;t[0]=l*p,t[4]=-f,t[8]=c*p,t[1]=u*f+m,t[5]=o*p,t[9]=g*f-_,t[2]=_*f-g,t[6]=a*p,t[10]=m*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($h,e,Yh)}lookAt(e,t,n){const s=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Dn.crossVectors(n,Zt),Dn.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Dn.crossVectors(n,Zt)),Dn.normalize(),Cs.crossVectors(Zt,Dn),s[0]=Dn.x,s[4]=Cs.x,s[8]=Zt.x,s[1]=Dn.y,s[5]=Cs.y,s[9]=Zt.y,s[2]=Dn.z,s[6]=Cs.z,s[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],p=n[1],f=n[5],u=n[9],g=n[13],_=n[2],m=n[6],d=n[10],h=n[14],v=n[3],x=n[7],M=n[11],T=n[15],b=s[0],A=s[4],w=s[8],S=s[12],y=s[1],D=s[5],F=s[9],I=s[13],k=s[2],z=s[6],W=s[10],$=s[14],G=s[3],ce=s[7],pe=s[11],Se=s[15];return r[0]=o*b+a*y+l*k+c*G,r[4]=o*A+a*D+l*z+c*ce,r[8]=o*w+a*F+l*W+c*pe,r[12]=o*S+a*I+l*$+c*Se,r[1]=p*b+f*y+u*k+g*G,r[5]=p*A+f*D+u*z+g*ce,r[9]=p*w+f*F+u*W+g*pe,r[13]=p*S+f*I+u*$+g*Se,r[2]=_*b+m*y+d*k+h*G,r[6]=_*A+m*D+d*z+h*ce,r[10]=_*w+m*F+d*W+h*pe,r[14]=_*S+m*I+d*$+h*Se,r[3]=v*b+x*y+M*k+T*G,r[7]=v*A+x*D+M*z+T*ce,r[11]=v*w+x*F+M*W+T*pe,r[15]=v*S+x*I+M*$+T*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],p=e[2],f=e[6],u=e[10],g=e[14],_=e[3],m=e[7],d=e[11],h=e[15];return _*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*g-n*l*g)+m*(+t*l*g-t*c*u+r*o*u-s*o*g+s*c*p-r*l*p)+d*(+t*c*f-t*a*g-r*o*f+n*o*g+r*a*p-n*c*p)+h*(-s*a*p-t*l*f+t*a*u+s*o*f-n*o*u+n*l*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],p=e[8],f=e[9],u=e[10],g=e[11],_=e[12],m=e[13],d=e[14],h=e[15],v=f*d*c-m*u*c+m*l*g-a*d*g-f*l*h+a*u*h,x=_*u*c-p*d*c-_*l*g+o*d*g+p*l*h-o*u*h,M=p*m*c-_*f*c+_*a*g-o*m*g-p*a*h+o*f*h,T=_*f*l-p*m*l-_*a*u+o*m*u+p*a*d-o*f*d,b=t*v+n*x+s*M+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return e[0]=v*A,e[1]=(m*u*r-f*d*r-m*s*g+n*d*g+f*s*h-n*u*h)*A,e[2]=(a*d*r-m*l*r+m*s*c-n*d*c-a*s*h+n*l*h)*A,e[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*g-n*l*g)*A,e[4]=x*A,e[5]=(p*d*r-_*u*r+_*s*g-t*d*g-p*s*h+t*u*h)*A,e[6]=(_*l*r-o*d*r-_*s*c+t*d*c+o*s*h-t*l*h)*A,e[7]=(o*u*r-p*l*r+p*s*c-t*u*c-o*s*g+t*l*g)*A,e[8]=M*A,e[9]=(_*f*r-p*m*r-_*n*g+t*m*g+p*n*h-t*f*h)*A,e[10]=(o*m*r-_*a*r+_*n*c-t*m*c-o*n*h+t*a*h)*A,e[11]=(p*a*r-o*f*r-p*n*c+t*f*c+o*n*g-t*a*g)*A,e[12]=T*A,e[13]=(p*m*s-_*f*s+_*n*u-t*m*u-p*n*d+t*f*d)*A,e[14]=(_*a*s-o*m*s-_*n*l+t*m*l+o*n*d-t*a*d)*A,e[15]=(o*f*s-p*a*s+p*n*l-t*f*l-o*n*u+t*a*u)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,p=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,p*a+n,p*l-s*o,0,c*l-s*a,p*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,p=o+o,f=a+a,u=r*c,g=r*p,_=r*f,m=o*p,d=o*f,h=a*f,v=l*c,x=l*p,M=l*f,T=n.x,b=n.y,A=n.z;return s[0]=(1-(m+h))*T,s[1]=(g+M)*T,s[2]=(_-x)*T,s[3]=0,s[4]=(g-M)*b,s[5]=(1-(u+h))*b,s[6]=(d+v)*b,s[7]=0,s[8]=(_+x)*A,s[9]=(d-v)*A,s[10]=(1-(u+m))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=vi.set(s[0],s[1],s[2]).length();const o=vi.set(s[4],s[5],s[6]).length(),a=vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],sn.copy(this);const c=1/r,p=1/o,f=1/a;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=p,sn.elements[5]*=p,sn.elements[6]*=p,sn.elements[8]*=f,sn.elements[9]*=f,sn.elements[10]*=f,t.setFromRotationMatrix(sn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=fn,l=!1){const c=this.elements,p=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),g=(n+s)/(n-s);let _,m;if(l)_=r/(o-r),m=o*r/(o-r);else if(a===fn)_=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===cr)_=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=fn,l=!1){const c=this.elements,p=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),g=-(n+s)/(n-s);let _,m;if(l)_=1/(o-r),m=o/(o-r);else if(a===fn)_=-2/(o-r),m=-(o+r)/(o-r);else if(a===cr)_=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const vi=new P,sn=new vt,$h=new P(0,0,0),Yh=new P(1,1,1),Dn=new P,Cs=new P,Zt=new P,Ga=new vt,Wa=new ii;class mn{constructor(e=0,t=0,n=0,s=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],p=s[9],f=s[2],u=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ga.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ga,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wa.setFromEuler(this),this.setFromQuaternion(Wa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class hc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zh=0;const Xa=new P,xi=new ii,Mn=new vt,Ps=new P,Ki=new P,Kh=new P,jh=new ii,qa=new P(1,0,0),$a=new P(0,1,0),Ya=new P(0,0,1),Za={type:"added"},Jh={type:"removed"},Mi={type:"childadded",child:null},Or={type:"childremoved",child:null};class At extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new P,t=new mn,n=new ii,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new We}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xi.setFromAxisAngle(e,t),this.quaternion.multiply(xi),this}rotateOnWorldAxis(e,t){return xi.setFromAxisAngle(e,t),this.quaternion.premultiply(xi),this}rotateX(e){return this.rotateOnAxis(qa,e)}rotateY(e){return this.rotateOnAxis($a,e)}rotateZ(e){return this.rotateOnAxis(Ya,e)}translateOnAxis(e,t){return Xa.copy(e).applyQuaternion(this.quaternion),this.position.add(Xa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qa,e)}translateY(e){return this.translateOnAxis($a,e)}translateZ(e){return this.translateOnAxis(Ya,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ps.copy(e):Ps.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(Ki,Ps,this.up):Mn.lookAt(Ps,Ki,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),xi.setFromRotationMatrix(Mn),this.quaternion.premultiply(xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Za),Mi.child=e,this.dispatchEvent(Mi),Mi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jh),Or.child=e,this.dispatchEvent(Or),Or.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Za),Mi.child=e,this.dispatchEvent(Mi),Mi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,e,Kh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,jh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),p=o(e.images),f=o(e.shapes),u=o(e.skeletons),g=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const l=[];for(const c in a){const p=a[c];delete p.metadata,l.push(p)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}At.DEFAULT_UP=new P(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new P,yn=new P,Br=new P,Sn=new P,yi=new P,Si=new P,Ka=new P,zr=new P,kr=new P,Vr=new P,Hr=new bt,Gr=new bt,Wr=new bt;class jt{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),rn.subVectors(e,t),s.cross(rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){rn.subVectors(s,t),yn.subVectors(n,t),Br.subVectors(e,t);const o=rn.dot(rn),a=rn.dot(yn),l=rn.dot(Br),c=yn.dot(yn),p=yn.dot(Br),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,g=(c*l-a*p)*u,_=(o*p-a*l)*u;return r.set(1-g-_,_,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(o,Sn.y),l.addScaledVector(a,Sn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hr.setScalar(0),Gr.setScalar(0),Wr.setScalar(0),Hr.fromBufferAttribute(e,t),Gr.fromBufferAttribute(e,n),Wr.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hr,r.x),o.addScaledVector(Gr,r.y),o.addScaledVector(Wr,r.z),o}static isFrontFacing(e,t,n,s){return rn.subVectors(n,t),yn.subVectors(e,t),rn.cross(yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),rn.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return jt.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return jt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;yi.subVectors(s,n),Si.subVectors(r,n),zr.subVectors(e,n);const l=yi.dot(zr),c=Si.dot(zr);if(l<=0&&c<=0)return t.copy(n);kr.subVectors(e,s);const p=yi.dot(kr),f=Si.dot(kr);if(p>=0&&f<=p)return t.copy(s);const u=l*f-p*c;if(u<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(yi,o);Vr.subVectors(e,r);const g=yi.dot(Vr),_=Si.dot(Vr);if(_>=0&&g<=_)return t.copy(r);const m=g*c-l*_;if(m<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Si,a);const d=p*_-g*f;if(d<=0&&f-p>=0&&g-_>=0)return Ka.subVectors(r,s),a=(f-p)/(f-p+(g-_)),t.copy(s).addScaledVector(Ka,a);const h=1/(d+m+u);return o=m*h,a=u*h,t.copy(n).addScaledVector(yi,o).addScaledVector(Si,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function Xr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Nh(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xr(o,r,e+1/3),this.g=Xr(o,r,e),this.b=Xr(o,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const n=uc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return nt.workingToColorSpace(Ut.copy(this),e),Math.round($e(Ut.r*255,0,255))*65536+Math.round($e(Ut.g*255,0,255))*256+Math.round($e(Ut.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Ut.copy(this),t);const n=Ut.r,s=Ut.g,r=Ut.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const p=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=p<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=p,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Xt){nt.workingToColorSpace(Ut.copy(this),e);const t=Ut.r,n=Ut.g,s=Ut.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(Ds);const n=Ar(Ln.h,Ds.h,t),s=Ar(Ln.s,Ds.s,t),r=Ar(Ln.l,Ds.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new Xe;Xe.NAMES=uc;let Qh=0;class li extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=Fi,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=po,this.blendDst=mo,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==po&&(n.blendSrc=this.blendSrc),this.blendDst!==mo&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ht extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new P,Ls=new ie;let eu=0;class ln{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ta,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ls.fromBufferAttribute(this,t),Ls.applyMatrix3(e),this.setXY(t,Ls.x,Ls.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=un(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=un(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=un(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ta&&(e.usage=this.usage),e}}class dc extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class fc extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class mt extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}}let tu=0;const en=new vt,qr=new At,bi=new P,Kt=new xs,ji=new xs,Pt=new P;class it extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lc(e)?fc:dc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,n){return en.makeTranslation(e,t,n),this.applyMatrix4(en),this}scale(e,t,n){return en.makeScale(e,t,n),this.applyMatrix4(en),this}lookAt(e){return qr.lookAt(e),qr.updateMatrix(),this.applyMatrix4(qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ji.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(Kt.min,ji.min),Kt.expandByPoint(Pt),Pt.addVectors(Kt.max,ji.max),Kt.expandByPoint(Pt)):(Kt.expandByPoint(ji.min),Kt.expandByPoint(ji.max))}Kt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)Pt.fromBufferAttribute(a,c),l&&(bi.fromBufferAttribute(e,c),Pt.add(bi)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new P,l[w]=new P;const c=new P,p=new P,f=new P,u=new ie,g=new ie,_=new ie,m=new P,d=new P;function h(w,S,y){c.fromBufferAttribute(n,w),p.fromBufferAttribute(n,S),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),_.fromBufferAttribute(r,y),p.sub(c),f.sub(c),g.sub(u),_.sub(u);const D=1/(g.x*_.y-_.x*g.y);isFinite(D)&&(m.copy(p).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(D),d.copy(f).multiplyScalar(g.x).addScaledVector(p,-_.x).multiplyScalar(D),a[w].add(m),a[S].add(m),a[y].add(m),l[w].add(d),l[S].add(d),l[y].add(d))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let w=0,S=v.length;w<S;++w){const y=v[w],D=y.start,F=y.count;for(let I=D,k=D+F;I<k;I+=3)h(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const x=new P,M=new P,T=new P,b=new P;function A(w){T.fromBufferAttribute(s,w),b.copy(T);const S=a[w];x.copy(S),x.sub(T.multiplyScalar(T.dot(S))).normalize(),M.crossVectors(b,S);const D=M.dot(l[w])<0?-1:1;o.setXYZW(w,x.x,x.y,x.z,D)}for(let w=0,S=v.length;w<S;++w){const y=v[w],D=y.start,F=y.count;for(let I=D,k=D+F;I<k;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);const s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,p=new P,f=new P;if(e)for(let u=0,g=e.count;u<g;u+=3){const _=e.getX(u+0),m=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,d),p.subVectors(o,r),f.subVectors(s,r),p.cross(f),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,d),a.add(p),l.add(p),c.add(p),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,g=t.count;u<g;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),p.subVectors(o,r),f.subVectors(s,r),p.cross(f),n.setXYZ(u+0,p.x,p.y,p.z),n.setXYZ(u+1,p.x,p.y,p.z),n.setXYZ(u+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(a,l){const c=a.array,p=a.itemSize,f=a.normalized,u=new c.constructor(l.length*p);let g=0,_=0;for(let m=0,d=l.length;m<d;m++){a.isInterleavedBufferAttribute?g=l[m]*a.data.stride+a.offset:g=l[m]*p;for(let h=0;h<p;h++)u[_++]=c[g++]}return new ln(u,p,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new it,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let p=0,f=c.length;p<f;p++){const u=c[p],g=e(u,n);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],p=[];for(let f=0,u=c.length;f<u;f++){const g=c[f];p.push(g.toJSON(e.data))}p.length>0&&(s[l]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const p=s[c];this.setAttribute(c,p.clone(t))}const r=e.morphAttributes;for(const c in r){const p=[],f=r[c];for(let u=0,g=f.length;u<g;u++)p.push(f[u].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,p=o.length;c<p;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ja=new vt,Xn=new ma,Is=new vr,Ja=new P,Us=new P,Fs=new P,Ns=new P,$r=new P,Os=new P,Qa=new P,Bs=new P;class ne extends At{constructor(e=new it,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Os.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const p=a[l],f=r[l];p!==0&&($r.fromBufferAttribute(f,e),o?Os.addScaledVector($r,p):Os.addScaledVector($r.sub(t),p))}t.add(Os)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere),Is.applyMatrix4(r),Xn.copy(e.ray).recast(e.near),!(Is.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(Is,Ja)===null||Xn.origin.distanceToSquared(Ja)>(e.far-e.near)**2))&&(ja.copy(r).invert(),Xn.copy(e.ray).applyMatrix4(ja),!(n.boundingBox!==null&&Xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xn)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,f=r.attributes.normal,u=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,m=u.length;_<m;_++){const d=u[_],h=o[d.materialIndex],v=Math.max(d.start,g.start),x=Math.min(a.count,Math.min(d.start+d.count,g.start+g.count));for(let M=v,T=x;M<T;M+=3){const b=a.getX(M),A=a.getX(M+1),w=a.getX(M+2);s=zs(this,h,e,n,c,p,f,b,A,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const _=Math.max(0,g.start),m=Math.min(a.count,g.start+g.count);for(let d=_,h=m;d<h;d+=3){const v=a.getX(d),x=a.getX(d+1),M=a.getX(d+2);s=zs(this,o,e,n,c,p,f,v,x,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,m=u.length;_<m;_++){const d=u[_],h=o[d.materialIndex],v=Math.max(d.start,g.start),x=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let M=v,T=x;M<T;M+=3){const b=M,A=M+1,w=M+2;s=zs(this,h,e,n,c,p,f,b,A,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const _=Math.max(0,g.start),m=Math.min(l.count,g.start+g.count);for(let d=_,h=m;d<h;d+=3){const v=d,x=d+1,M=d+2;s=zs(this,o,e,n,c,p,f,v,x,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}}function nu(i,e,t,n,s,r,o,a){let l;if(e.side===qt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===zn,a),l===null)return null;Bs.copy(a),Bs.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Bs);return c<t.near||c>t.far?null:{distance:c,point:Bs.clone(),object:i}}function zs(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Us),i.getVertexPosition(l,Fs),i.getVertexPosition(c,Ns);const p=nu(i,e,t,n,Us,Fs,Ns,Qa);if(p){const f=new P;jt.getBarycoord(Qa,Us,Fs,Ns,f),s&&(p.uv=jt.getInterpolatedAttribute(s,a,l,c,f,new ie)),r&&(p.uv1=jt.getInterpolatedAttribute(r,a,l,c,f,new ie)),o&&(p.normal=jt.getInterpolatedAttribute(o,a,l,c,f,new P),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new P,materialIndex:0};jt.getNormal(Us,Fs,Ns,u.normal),p.face=u,p.barycoord=f}return p}class Ze extends it{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],p=[],f=[];let u=0,g=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(p,3)),this.setAttribute("uv",new mt(f,2));function _(m,d,h,v,x,M,T,b,A,w,S){const y=M/A,D=T/w,F=M/2,I=T/2,k=b/2,z=A+1,W=w+1;let $=0,G=0;const ce=new P;for(let pe=0;pe<W;pe++){const Se=pe*D-I;for(let He=0;He<z;He++){const Je=He*y-F;ce[m]=Je*v,ce[d]=Se*x,ce[h]=k,c.push(ce.x,ce.y,ce.z),ce[m]=0,ce[d]=0,ce[h]=b>0?1:-1,p.push(ce.x,ce.y,ce.z),f.push(He/A),f.push(1-pe/w),$+=1}}for(let pe=0;pe<w;pe++)for(let Se=0;Se<A;Se++){const He=u+Se+z*pe,Je=u+Se+z*(pe+1),rt=u+(Se+1)+z*(pe+1),Qe=u+(Se+1)+z*pe;l.push(He,Je,Qe),l.push(Je,rt,Qe),G+=6}a.addGroup(g,G,S),g+=G,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ze(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Bt(i){const e={};for(let t=0;t<i.length;t++){const n=Vi(i[t]);for(const s in n)e[s]=n[s]}return e}function iu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const su={clone:Vi,merge:Bt};var ru=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ru,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=iu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class mc extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const In=new P,el=new ie,tl=new ie;class tn extends mc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan(os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(In.x,In.y).multiplyScalar(-e/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-e/In.z)}getViewSize(e,t){return this.getViewBounds(e,el,tl),t.subVectors(tl,el)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(os*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ei=-90,Ti=1;class au extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(Ei,Ti,e,t);s.layers=this.layers,this.add(s);const r=new tn(Ei,Ti,e,t);r.layers=this.layers,this.add(r);const o=new tn(Ei,Ti,e,t);o.layers=this.layers,this.add(o);const a=new tn(Ei,Ti,e,t);a.layers=this.layers,this.add(a);const l=new tn(Ei,Ti,e,t);l.layers=this.layers,this.add(l);const c=new tn(Ei,Ti,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,p]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,s),e.render(t,p),e.setRenderTarget(f,u,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class gc extends kt{constructor(e=[],t=Bi,n,s,r,o,a,l,c,p){super(e,t,n,s,r,o,a,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lu extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:On});r.uniforms.tEquirect.value=t;const o=new ne(s,r),a=t.minFilter;return t.minFilter===ei&&(t.minFilter=dn),new au(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class ht extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cu={type:"move"};class Yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const m of e.hand.values()){const d=t.getJointPose(m,n),h=this._getHandJoint(c,m);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}const p=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=p.position.distanceTo(f.position),g=.02,_=.005;c.inputState.pinching&&u>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cu)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class _c extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class hu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ta,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ot=new P;class ur{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ur(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class vc extends li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let wi;const Ji=new P,Ai=new P,Ri=new P,Ci=new ie,Qi=new ie,xc=new vt,ks=new P,es=new P,Vs=new P,nl=new ie,Zr=new ie,il=new ie;class uu extends At{constructor(e=new vc){if(super(),this.isSprite=!0,this.type="Sprite",wi===void 0){wi=new it;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hu(t,5);wi.setIndex([0,1,2,0,2,3]),wi.setAttribute("position",new ur(n,3,0,!1)),wi.setAttribute("uv",new ur(n,2,3,!1))}this.geometry=wi,this.material=e,this.center=new ie(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ai.setFromMatrixScale(this.matrixWorld),xc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ri.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ai.multiplyScalar(-Ri.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Hs(ks.set(-.5,-.5,0),Ri,o,Ai,s,r),Hs(es.set(.5,-.5,0),Ri,o,Ai,s,r),Hs(Vs.set(.5,.5,0),Ri,o,Ai,s,r),nl.set(0,0),Zr.set(1,0),il.set(1,1);let a=e.ray.intersectTriangle(ks,es,Vs,!1,Ji);if(a===null&&(Hs(es.set(-.5,.5,0),Ri,o,Ai,s,r),Zr.set(0,1),a=e.ray.intersectTriangle(ks,Vs,es,!1,Ji),a===null))return;const l=e.ray.origin.distanceTo(Ji);l<e.near||l>e.far||t.push({distance:l,point:Ji.clone(),uv:jt.getInterpolation(Ji,ks,es,Vs,nl,Zr,il,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Hs(i,e,t,n,s,r){Ci.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Qi.x=r*Ci.x-s*Ci.y,Qi.y=s*Ci.x+r*Ci.y):Qi.copy(Ci),i.copy(e),i.x+=Qi.x,i.y+=Qi.y,i.applyMatrix4(xc)}const Kr=new P,du=new P,fu=new We;class Un{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Kr.subVectors(n,t).cross(du.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Kr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||fu.getNormalMatrix(e),s=this.coplanarPoint(Kr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qn=new vr,pu=new ie(.5,.5),Gs=new P;class ga{constructor(e=new Un,t=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],p=r[4],f=r[5],u=r[6],g=r[7],_=r[8],m=r[9],d=r[10],h=r[11],v=r[12],x=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,g-p,h-_,T-v).normalize(),s[1].setComponents(c+o,g+p,h+_,T+v).normalize(),s[2].setComponents(c+a,g+f,h+m,T+x).normalize(),s[3].setComponents(c-a,g-f,h-m,T-x).normalize(),n)s[4].setComponents(l,u,d,M).normalize(),s[5].setComponents(c-l,g-u,h-d,T-M).normalize();else if(s[4].setComponents(c-l,g-u,h-d,T-M).normalize(),t===fn)s[5].setComponents(c+l,g+u,h+d,T+M).normalize();else if(t===cr)s[5].setComponents(l,u,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(e){qn.center.set(0,0,0);const t=pu.distanceTo(e.center);return qn.radius=.7071067811865476+t,qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Gs.x=s.normal.x>0?e.max.x:e.min.x,Gs.y=s.normal.y>0?e.max.y:e.min.y,Gs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wt extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const dr=new P,fr=new P,sl=new vt,ts=new ma,Ws=new vr,jr=new P,rl=new P;class Ft extends At{constructor(e=new it,t=new wt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)dr.fromBufferAttribute(t,s-1),fr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=dr.distanceTo(fr);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(s),Ws.radius+=r,e.ray.intersectsSphere(Ws)===!1)return;sl.copy(s).invert(),ts.copy(e.ray).applyMatrix4(sl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,p=n.index,u=n.attributes.position;if(p!==null){const g=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let m=g,d=_-1;m<d;m+=c){const h=p.getX(m),v=p.getX(m+1),x=Xs(this,e,ts,l,h,v,m);x&&t.push(x)}if(this.isLineLoop){const m=p.getX(_-1),d=p.getX(g),h=Xs(this,e,ts,l,m,d,_-1);h&&t.push(h)}}else{const g=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let m=g,d=_-1;m<d;m+=c){const h=Xs(this,e,ts,l,m,m+1,m);h&&t.push(h)}if(this.isLineLoop){const m=Xs(this,e,ts,l,_-1,g,_-1);m&&t.push(m)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xs(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(dr.fromBufferAttribute(a,s),fr.fromBufferAttribute(a,r),t.distanceSqToSegment(dr,fr,jr,rl)>n)return;jr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(jr);if(!(c<e.near||c>e.far))return{distance:c,point:rl.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const ol=new P,al=new P;class _a extends Ft{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ol.fromBufferAttribute(t,s),al.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ol.distanceTo(al);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mu extends kt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mc extends kt{constructor(e,t,n=ni,s,r,o,a=an,l=an,c,p=ds,f=1){if(p!==ds&&p!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,r,o,a,l,p,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class yc extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class gt extends it{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const p=[],f=[],u=[],g=[];let _=0;const m=[],d=n/2;let h=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(p),this.setAttribute("position",new mt(f,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(g,2));function v(){const M=new P,T=new P;let b=0;const A=(t-e)/n;for(let w=0;w<=r;w++){const S=[],y=w/r,D=y*(t-e)+e;for(let F=0;F<=s;F++){const I=F/s,k=I*l+a,z=Math.sin(k),W=Math.cos(k);T.x=D*z,T.y=-y*n+d,T.z=D*W,f.push(T.x,T.y,T.z),M.set(z,A,W).normalize(),u.push(M.x,M.y,M.z),g.push(I,1-y),S.push(_++)}m.push(S)}for(let w=0;w<s;w++)for(let S=0;S<r;S++){const y=m[S][w],D=m[S+1][w],F=m[S+1][w+1],I=m[S][w+1];(e>0||S!==0)&&(p.push(y,D,I),b+=3),(t>0||S!==r-1)&&(p.push(D,F,I),b+=3)}c.addGroup(h,b,0),h+=b}function x(M){const T=_,b=new ie,A=new P;let w=0;const S=M===!0?e:t,y=M===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,d*y,0),u.push(0,y,0),g.push(.5,.5),_++;const D=_;for(let F=0;F<=s;F++){const k=F/s*l+a,z=Math.cos(k),W=Math.sin(k);A.x=S*W,A.y=d*y,A.z=S*z,f.push(A.x,A.y,A.z),u.push(0,y,0),b.x=z*.5+.5,b.y=W*.5*y+.5,g.push(b.x,b.y),_++}for(let F=0;F<s;F++){const I=T+F,k=D+F;M===!0?p.push(k,k+1,I):p.push(k+1,k,I),w+=3}c.addGroup(h,w,M===!0?1:2),h+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ci extends gt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ci(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const qs=new P,$s=new P,Jr=new P,Ys=new jt;class Sc extends it{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(os*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],p=["a","b","c"],f=new Array(3),u={},g=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:m,b:d,c:h}=Ys;if(m.fromBufferAttribute(a,c[0]),d.fromBufferAttribute(a,c[1]),h.fromBufferAttribute(a,c[2]),Ys.getNormal(Jr),f[0]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[1]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,f[2]=`${Math.round(h.x*s)},${Math.round(h.y*s)},${Math.round(h.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){const x=(v+1)%3,M=f[v],T=f[x],b=Ys[p[v]],A=Ys[p[x]],w=`${M}_${T}`,S=`${T}_${M}`;S in u&&u[S]?(Jr.dot(u[S].normal)<=r&&(g.push(b.x,b.y,b.z),g.push(A.x,A.y,A.z)),u[S]=null):w in u||(u[w]={index0:c[v],index1:c[x],normal:Jr.clone()})}}for(const _ in u)if(u[_]){const{index0:m,index1:d}=u[_];qs.fromBufferAttribute(a,m),$s.fromBufferAttribute(a,d),g.push(qs.x,qs.y,qs.z),g.push($s.x,$s.y,$s.z)}this.setAttribute("position",new mt(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const p=n[s],u=n[s+1]-p,g=(o-p)/u;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ie:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new P,s=[],r=[],o=[],a=new P,l=new vt;for(let g=0;g<=e;g++){const _=g/e;s[g]=this.getTangentAt(_,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const p=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);p<=c&&(c=p,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos($e(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,_))}o[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos($e(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(g=-g);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],g*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class va extends gn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ie){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const p=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,g=c-this.aY;l=u*p-g*f+this.aX,c=u*f+g*p+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class gu extends va{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function xa(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,p,f){let u=(o-r)/c-(a-r)/(c+p)+(a-o)/p,g=(a-o)/p-(l-o)/(p+f)+(l-a)/f;u*=p,g*=p,s(o,a,u,g)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Zs=new P,Qr=new xa,eo=new xa,to=new xa;class xr extends gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,p;this.closed||a>0?c=s[(a-1)%r]:(Zs.subVectors(s[0],s[1]).add(s[0]),c=Zs);const f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?p=s[(a+2)%r]:(Zs.subVectors(s[r-1],s[r-2]).add(s[r-1]),p=Zs),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),g),m=Math.pow(f.distanceToSquared(u),g),d=Math.pow(u.distanceToSquared(p),g);m<1e-4&&(m=1),_<1e-4&&(_=m),d<1e-4&&(d=m),Qr.initNonuniformCatmullRom(c.x,f.x,u.x,p.x,_,m,d),eo.initNonuniformCatmullRom(c.y,f.y,u.y,p.y,_,m,d),to.initNonuniformCatmullRom(c.z,f.z,u.z,p.z,_,m,d)}else this.curveType==="catmullrom"&&(Qr.initCatmullRom(c.x,f.x,u.x,p.x,this.tension),eo.initCatmullRom(c.y,f.y,u.y,p.y,this.tension),to.initCatmullRom(c.z,f.z,u.z,p.z,this.tension));return n.set(Qr.calc(l),eo.calc(l),to.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ll(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function _u(i,e){const t=1-i;return t*t*e}function vu(i,e){return 2*(1-i)*i*e}function xu(i,e){return i*i*e}function as(i,e,t,n){return _u(i,e)+vu(i,t)+xu(i,n)}function Mu(i,e){const t=1-i;return t*t*t*e}function yu(i,e){const t=1-i;return 3*t*t*i*e}function Su(i,e){return 3*(1-i)*i*i*e}function bu(i,e){return i*i*i*e}function ls(i,e,t,n,s){return Mu(i,e)+yu(i,t)+Su(i,n)+bu(i,s)}class bc extends gn{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ls(e,s.x,r.x,o.x,a.x),ls(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Eu extends gn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ls(e,s.x,r.x,o.x,a.x),ls(e,s.y,r.y,o.y,a.y),ls(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ec extends gn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tu extends gn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tc extends gn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(as(e,s.x,r.x,o.x),as(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wc extends gn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(as(e,s.x,r.x,o.x),as(e,s.y,r.y,o.y),as(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ac extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],p=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(ll(a,l.x,c.x,p.x,f.x),ll(a,l.y,c.y,p.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ie().fromArray(s))}return this}}var pr=Object.freeze({__proto__:null,ArcCurve:gu,CatmullRomCurve3:xr,CubicBezierCurve:bc,CubicBezierCurve3:Eu,EllipseCurve:va,LineCurve:Ec,LineCurve3:Tu,QuadraticBezierCurve:Tc,QuadraticBezierCurve3:wc,SplineCurve:Ac});class wu extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const p=l[c];n&&n.equals(p)||(t.push(p),n=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new pr[s.type]().fromJSON(s))}return this}}class cl extends wu{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Ec(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Tc(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new bc(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Ac(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+c,t+p,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new va(e,t,n,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const p=c.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Rc extends cl{constructor(e){super(e),this.uuid=Tn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new cl().fromJSON(s))}return this}}function Au(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Cc(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Lu(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let p=-1/0,f=-1/0;for(let u=t;u<s;u+=t){const g=i[u],_=i[u+1];g<a&&(a=g),_<l&&(l=_),g>p&&(p=g),_>f&&(f=_)}c=Math.max(p-a,f-l),c=c!==0?32767/c:0}return ms(r,o,t,a,l,c,0),o}function Cc(i,e,t,n,s){let r;if(s===Gu(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=hl(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=hl(o/n|0,i[o],i[o+1],r);return r&&Hi(r,r.next)&&(_s(r),r=r.next),r}function ri(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Hi(t,t.next)||yt(t.prev,t,t.next)===0)){if(_s(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ms(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Ou(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Cu(i,n,s,r):Ru(i)){e.push(l.i,i.i,c.i),_s(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Pu(ri(i),e),ms(i,e,t,n,s,r,2)):o===2&&Du(i,e,t,n,s,r):ms(ri(i),e,t,n,s,r,1);break}}}function Ru(i){const e=i.prev,t=i,n=i.next;if(yt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,p=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),g=Math.max(a,l,c);let _=n.next;for(;_!==e;){if(_.x>=p&&_.x<=u&&_.y>=f&&_.y<=g&&ns(s,a,r,l,o,c,_.x,_.y)&&yt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Cu(i,e,t,n){const s=i.prev,r=i,o=i.next;if(yt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,p=s.y,f=r.y,u=o.y,g=Math.min(a,l,c),_=Math.min(p,f,u),m=Math.max(a,l,c),d=Math.max(p,f,u),h=ia(g,_,e,t,n),v=ia(m,d,e,t,n);let x=i.prevZ,M=i.nextZ;for(;x&&x.z>=h&&M&&M.z<=v;){if(x.x>=g&&x.x<=m&&x.y>=_&&x.y<=d&&x!==s&&x!==o&&ns(a,p,l,f,c,u,x.x,x.y)&&yt(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=g&&M.x<=m&&M.y>=_&&M.y<=d&&M!==s&&M!==o&&ns(a,p,l,f,c,u,M.x,M.y)&&yt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=h;){if(x.x>=g&&x.x<=m&&x.y>=_&&x.y<=d&&x!==s&&x!==o&&ns(a,p,l,f,c,u,x.x,x.y)&&yt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=v;){if(M.x>=g&&M.x<=m&&M.y>=_&&M.y<=d&&M!==s&&M!==o&&ns(a,p,l,f,c,u,M.x,M.y)&&yt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Pu(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Hi(n,s)&&Dc(n,t,t.next,s)&&gs(n,s)&&gs(s,n)&&(e.push(n.i,t.i,s.i),_s(t),_s(t.next),t=i=s),t=t.next}while(t!==i);return ri(t)}function Du(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ku(o,a)){let l=Lc(o,a);o=ri(o,o.next),l=ri(l,l.next),ms(o,e,t,n,s,r,0),ms(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Lu(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Cc(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(zu(c))}s.sort(Iu);for(let r=0;r<s.length;r++)t=Uu(s[r],t);return t}function Iu(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Uu(i,e){const t=Fu(i,e);if(!t)return e;const n=Lc(t,i);return ri(n,n.next),ri(t,t.next)}function Fu(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Hi(i,t))return t;do{if(Hi(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let p=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pc(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const f=Math.abs(s-t.y)/(n-t.x);gs(t,i)&&(f<p||f===p&&(t.x>o.x||t.x===o.x&&Nu(o,t)))&&(o=t,p=f)}t=t.next}while(t!==a);return o}function Nu(i,e){return yt(i.prev,i,e.prev)<0&&yt(e.next,i,i.next)<0}function Ou(i,e,t,n){let s=i;do s.z===0&&(s.z=ia(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bu(s)}function Bu(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ia(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function zu(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pc(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ns(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Pc(i,e,t,n,s,r,o,a)}function ku(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Vu(i,e)&&(gs(i,e)&&gs(e,i)&&Hu(i,e)&&(yt(i.prev,i,e.prev)||yt(i,e.prev,e))||Hi(i,e)&&yt(i.prev,i,i.next)>0&&yt(e.prev,e,e.next)>0)}function yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Hi(i,e){return i.x===e.x&&i.y===e.y}function Dc(i,e,t,n){const s=js(yt(i,e,t)),r=js(yt(i,e,n)),o=js(yt(t,n,i)),a=js(yt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ks(i,t,e)||r===0&&Ks(i,n,e)||o===0&&Ks(t,i,n)||a===0&&Ks(t,e,n))}function Ks(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function js(i){return i>0?1:i<0?-1:0}function Vu(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Dc(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function gs(i,e){return yt(i.prev,i,i.next)<0?yt(i,e,i.next)>=0&&yt(i,i.prev,e)>=0:yt(i,e,i.prev)<0||yt(i,i.next,e)<0}function Hu(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Lc(i,e){const t=sa(i.i,i.x,i.y),n=sa(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hl(i,e,t,n){const s=sa(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _s(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sa(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gu(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Wu{static triangulate(e,t,n=2){return Au(e,t,n)}}class Li{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Li.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];ul(e),dl(n,e);let o=e.length;t.forEach(ul);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,dl(n,t[l]);const a=Wu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function ul(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function dl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ma extends it{constructor(e=new Rc([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:g-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Xu;let x,M=!1,T,b,A,w;h&&(x=h.getSpacedPoints(p),M=!0,u=!1,T=h.computeFrenetFrames(p,!1),b=new P,A=new P,w=new P),u||(d=0,g=0,_=0,m=0);const S=a.extractPoints(c);let y=S.shape;const D=S.holes;if(!Li.isClockWise(y)){y=y.reverse();for(let ee=0,j=D.length;ee<j;ee++){const K=D[ee];Li.isClockWise(K)&&(D[ee]=K.reverse())}}function I(ee){const K=10000000000000001e-36;let Z=ee[0];for(let ue=1;ue<=ee.length;ue++){const se=ue%ee.length,de=ee[se],ke=de.x-Z.x,ze=de.y-Z.y,C=ke*ke+ze*ze,E=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(Z.x),Math.abs(Z.y)),B=K*E*E;if(C<=B){ee.splice(se,1),ue--;continue}Z=de}}I(y),D.forEach(I);const k=D.length,z=y;for(let ee=0;ee<k;ee++){const j=D[ee];y=y.concat(j)}function W(ee,j,K){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(j,K)}const $=y.length;function G(ee,j,K){let Z,ue,se;const de=ee.x-j.x,ke=ee.y-j.y,ze=K.x-ee.x,C=K.y-ee.y,E=de*de+ke*ke,B=de*C-ke*ze;if(Math.abs(B)>Number.EPSILON){const X=Math.sqrt(E),Q=Math.sqrt(ze*ze+C*C),q=j.x-ke/X,Ce=j.y+de/X,he=K.x-C/Q,we=K.y+ze/Q,Ae=((he-q)*C-(we-Ce)*ze)/(de*C-ke*ze);Z=q+de*Ae-ee.x,ue=Ce+ke*Ae-ee.y;const re=Z*Z+ue*ue;if(re<=2)return new ie(Z,ue);se=Math.sqrt(re/2)}else{let X=!1;de>Number.EPSILON?ze>Number.EPSILON&&(X=!0):de<-Number.EPSILON?ze<-Number.EPSILON&&(X=!0):Math.sign(ke)===Math.sign(C)&&(X=!0),X?(Z=-ke,ue=de,se=Math.sqrt(E)):(Z=de,ue=ke,se=Math.sqrt(E/2))}return new ie(Z/se,ue/se)}const ce=[];for(let ee=0,j=z.length,K=j-1,Z=ee+1;ee<j;ee++,K++,Z++)K===j&&(K=0),Z===j&&(Z=0),ce[ee]=G(z[ee],z[K],z[Z]);const pe=[];let Se,He=ce.concat();for(let ee=0,j=k;ee<j;ee++){const K=D[ee];Se=[];for(let Z=0,ue=K.length,se=ue-1,de=Z+1;Z<ue;Z++,se++,de++)se===ue&&(se=0),de===ue&&(de=0),Se[Z]=G(K[Z],K[se],K[de]);pe.push(Se),He=He.concat(Se)}let Je;if(d===0)Je=Li.triangulateShape(z,D);else{const ee=[],j=[];for(let K=0;K<d;K++){const Z=K/d,ue=g*Math.cos(Z*Math.PI/2),se=_*Math.sin(Z*Math.PI/2)+m;for(let de=0,ke=z.length;de<ke;de++){const ze=W(z[de],ce[de],se);Le(ze.x,ze.y,-ue),Z===0&&ee.push(ze)}for(let de=0,ke=k;de<ke;de++){const ze=D[de];Se=pe[de];const C=[];for(let E=0,B=ze.length;E<B;E++){const X=W(ze[E],Se[E],se);Le(X.x,X.y,-ue),Z===0&&C.push(X)}Z===0&&j.push(C)}}Je=Li.triangulateShape(ee,j)}const rt=Je.length,Qe=_+m;for(let ee=0;ee<$;ee++){const j=u?W(y[ee],He[ee],Qe):y[ee];M?(A.copy(T.normals[0]).multiplyScalar(j.x),b.copy(T.binormals[0]).multiplyScalar(j.y),w.copy(x[0]).add(A).add(b),Le(w.x,w.y,w.z)):Le(j.x,j.y,0)}for(let ee=1;ee<=p;ee++)for(let j=0;j<$;j++){const K=u?W(y[j],He[j],Qe):y[j];M?(A.copy(T.normals[ee]).multiplyScalar(K.x),b.copy(T.binormals[ee]).multiplyScalar(K.y),w.copy(x[ee]).add(A).add(b),Le(w.x,w.y,w.z)):Le(K.x,K.y,f/p*ee)}for(let ee=d-1;ee>=0;ee--){const j=ee/d,K=g*Math.cos(j*Math.PI/2),Z=_*Math.sin(j*Math.PI/2)+m;for(let ue=0,se=z.length;ue<se;ue++){const de=W(z[ue],ce[ue],Z);Le(de.x,de.y,f+K)}for(let ue=0,se=D.length;ue<se;ue++){const de=D[ue];Se=pe[ue];for(let ke=0,ze=de.length;ke<ze;ke++){const C=W(de[ke],Se[ke],Z);M?Le(C.x,C.y+x[p-1].y,x[p-1].x+K):Le(C.x,C.y,f+K)}}}Y(),te();function Y(){const ee=s.length/3;if(u){let j=0,K=$*j;for(let Z=0;Z<rt;Z++){const ue=Je[Z];Te(ue[2]+K,ue[1]+K,ue[0]+K)}j=p+d*2,K=$*j;for(let Z=0;Z<rt;Z++){const ue=Je[Z];Te(ue[0]+K,ue[1]+K,ue[2]+K)}}else{for(let j=0;j<rt;j++){const K=Je[j];Te(K[2],K[1],K[0])}for(let j=0;j<rt;j++){const K=Je[j];Te(K[0]+$*p,K[1]+$*p,K[2]+$*p)}}n.addGroup(ee,s.length/3-ee,0)}function te(){const ee=s.length/3;let j=0;ye(z,j),j+=z.length;for(let K=0,Z=D.length;K<Z;K++){const ue=D[K];ye(ue,j),j+=ue.length}n.addGroup(ee,s.length/3-ee,1)}function ye(ee,j){let K=ee.length;for(;--K>=0;){const Z=K;let ue=K-1;ue<0&&(ue=ee.length-1);for(let se=0,de=p+d*2;se<de;se++){const ke=$*se,ze=$*(se+1),C=j+Z+ke,E=j+ue+ke,B=j+ue+ze,X=j+Z+ze;Ke(C,E,B,X)}}}function Le(ee,j,K){l.push(ee),l.push(j),l.push(K)}function Te(ee,j,K){dt(ee),dt(j),dt(K);const Z=s.length/3,ue=v.generateTopUV(n,s,Z-3,Z-2,Z-1);L(ue[0]),L(ue[1]),L(ue[2])}function Ke(ee,j,K,Z){dt(ee),dt(j),dt(Z),dt(j),dt(K),dt(Z);const ue=s.length/3,se=v.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);L(se[0]),L(se[1]),L(se[3]),L(se[1]),L(se[2]),L(se[3])}function dt(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function L(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qu(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pr[s.type]().fromJSON(s)),new Ma(n,e.options)}}const Xu={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],p=e[s*3+1];return[new ie(r,o),new ie(a,l),new ie(c,p)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],p=e[n*3+1],f=e[n*3+2],u=e[s*3],g=e[s*3+1],_=e[s*3+2],m=e[r*3],d=e[r*3+1],h=e[r*3+2];return Math.abs(a-p)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-f),new ie(u,1-_),new ie(m,1-h)]:[new ie(a,1-l),new ie(p,1-f),new ie(g,1-_),new ie(d,1-h)]}};function qu(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class An extends it{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,p=l+1,f=e/a,u=t/l,g=[],_=[],m=[],d=[];for(let h=0;h<p;h++){const v=h*u-o;for(let x=0;x<c;x++){const M=x*f-r;_.push(M,-v,0),m.push(0,0,1),d.push(x/a),d.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<a;v++){const x=v+c*h,M=v+c*(h+1),T=v+1+c*(h+1),b=v+1+c*h;g.push(x,M,b),g.push(M,T,b)}this.setIndex(g),this.setAttribute("position",new mt(_,3)),this.setAttribute("normal",new mt(m,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.widthSegments,e.heightSegments)}}class Dt extends it{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const p=[],f=new P,u=new P,g=[],_=[],m=[],d=[];for(let h=0;h<=n;h++){const v=[],x=h/n;let M=0;h===0&&o===0?M=.5/t:h===n&&l===Math.PI&&(M=-.5/t);for(let T=0;T<=t;T++){const b=T/t;f.x=-e*Math.cos(s+b*r)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(s+b*r)*Math.sin(o+x*a),_.push(f.x,f.y,f.z),u.copy(f).normalize(),m.push(u.x,u.y,u.z),d.push(b+M,1-x),v.push(c++)}p.push(v)}for(let h=0;h<n;h++)for(let v=0;v<t;v++){const x=p[h][v+1],M=p[h][v],T=p[h+1][v],b=p[h+1][v+1];(h!==0||o>0)&&g.push(x,M,b),(h!==n-1||l<Math.PI)&&g.push(M,T,b)}this.setIndex(g),this.setAttribute("position",new mt(_,3)),this.setAttribute("normal",new mt(m,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hi extends it{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],p=new P,f=new P,u=new P;for(let g=0;g<=n;g++)for(let _=0;_<=s;_++){const m=_/s*r,d=g/n*Math.PI*2;f.x=(e+t*Math.cos(d))*Math.cos(m),f.y=(e+t*Math.cos(d))*Math.sin(m),f.z=t*Math.sin(d),a.push(f.x,f.y,f.z),p.x=e*Math.cos(m),p.y=e*Math.sin(m),u.subVectors(f,p).normalize(),l.push(u.x,u.y,u.z),c.push(_/s),c.push(g/n)}for(let g=1;g<=n;g++)for(let _=1;_<=s;_++){const m=(s+1)*g+_-1,d=(s+1)*(g-1)+_-1,h=(s+1)*(g-1)+_,v=(s+1)*g+_;o.push(m,d,v),o.push(d,h,v)}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ms extends it{constructor(e=new wc(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,l=new P,c=new ie;let p=new P;const f=[],u=[],g=[],_=[];m(),this.setIndex(_),this.setAttribute("position",new mt(f,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(g,2));function m(){for(let x=0;x<t;x++)d(x);d(r===!1?t:0),v(),h()}function d(x){p=e.getPointAt(x/t,p);const M=o.normals[x],T=o.binormals[x];for(let b=0;b<=s;b++){const A=b/s*Math.PI*2,w=Math.sin(A),S=-Math.cos(A);l.x=S*M.x+w*T.x,l.y=S*M.y+w*T.y,l.z=S*M.z+w*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=p.x+n*l.x,a.y=p.y+n*l.y,a.z=p.z+n*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let x=1;x<=t;x++)for(let M=1;M<=s;M++){const T=(s+1)*(x-1)+(M-1),b=(s+1)*x+(M-1),A=(s+1)*x+M,w=(s+1)*(x-1)+M;_.push(T,b,w),_.push(b,A,w)}}function v(){for(let x=0;x<=t;x++)for(let M=0;M<=s;M++)c.x=x/t,c.y=M/s,g.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ms(new pr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Me extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ui extends Me{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class $u extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Yu extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ic extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Zu extends Ic{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const no=new vt,fl=new P,pl=new P;class Ku{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ga,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;fl.setFromMatrixPosition(e.matrixWorld),t.position.copy(fl),pl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pl),t.updateMatrixWorld(),no.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(no,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(no)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Uc extends mc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=p*this.view.offsetY,l=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ju extends Ku{constructor(){super(new Uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ml extends Ic{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new ju}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ju extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class gl{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Qu extends _a{constructor(e=10,t=10,n=4473924,s=8947848){n=new Xe(n),s=new Xe(s);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let u=0,g=0,_=-a;u<=t;u++,_+=o){l.push(-a,0,_,a,0,_),l.push(_,0,-a,_,0,a);const m=u===r?n:s;m.toArray(c,g),g+=3,m.toArray(c,g),g+=3,m.toArray(c,g),g+=3,m.toArray(c,g),g+=3}const p=new it;p.setAttribute("position",new mt(l,3)),p.setAttribute("color",new mt(c,3));const f=new wt({vertexColors:!0,toneMapped:!1});super(p,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class ed extends ai{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function _l(i,e,t,n){const s=td(n);switch(t){case nc:return i*e;case sc:return i*e/s.components*s.byteLength;case ua:return i*e/s.components*s.byteLength;case rc:return i*e*2/s.components*s.byteLength;case da:return i*e*2/s.components*s.byteLength;case ic:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case fa:return i*e*4/s.components*s.byteLength;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:case Po:return Math.max(i,16)*Math.max(e,8)/4;case Ao:case Co:return Math.max(i,8)*Math.max(e,8)/2;case Do:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yo:case Zo:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jo:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qo:case ea:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function td(i){switch(i){case pn:case Jl:return{byteLength:1,components:1};case hs:case Ql:case vs:return{byteLength:2,components:1};case ca:case ha:return{byteLength:2,components:4};case ni:case la:case En:return{byteLength:4,components:1};case ec:case tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:aa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=aa);function Fc(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function nd(i){const e=new WeakMap;function t(a,l){const c=a.array,p=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,p),a.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const p=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,p);else{f.sort((g,_)=>g.start-_.start);let u=0;for(let g=1;g<f.length;g++){const _=f[u],m=f[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++u,f[u]=m)}f.length=u+1;for(let g=0,_=f.length;g<_;g++){const m=f[g];i.bufferSubData(c,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const p=e.get(a);(!p||p.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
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
#endif`,rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cd=`#ifdef USE_AOMAP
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
#endif`,hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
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
#endif`,dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gd=`#ifdef USE_IRIDESCENCE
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
#endif`,_d=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wd=`#define PI 3.141592653589793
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
} // validated`,Ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rd=`vec3 transformedNormal = objectNormal;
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
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Id="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ud=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yd=`uniform bool receiveShadow;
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
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ef=`PhysicalMaterial material;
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
#endif`,tf=`struct PhysicalMaterial {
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
}`,nf=`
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ff=`#if defined( USE_POINTS_UV )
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
#endif`,pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_f=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xf=`#ifdef USE_MORPHTARGETS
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
#endif`,Mf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wf=`#ifdef USE_NORMALMAP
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
#endif`,Af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Df=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,If=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ff=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hf=`float getShadowMask() {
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
}`,Gf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,Xf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,$f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jf=`#ifdef USE_TRANSMISSION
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
#endif`,Jf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sp=`uniform sampler2D t2D;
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`#include <common>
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
}`,hp=`#if DEPTH_PACKING == 3200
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
}`,up=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`uniform float scale;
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
}`,gp=`uniform vec3 diffuse;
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
}`,_p=`#include <common>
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
}`,vp=`uniform vec3 diffuse;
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
}`,xp=`#define LAMBERT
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
}`,Mp=`#define LAMBERT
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
}`,yp=`#define MATCAP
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
}`,Sp=`#define MATCAP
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
}`,bp=`#define NORMAL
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
}`,Ep=`#define NORMAL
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
}`,Tp=`#define PHONG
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
}`,wp=`#define PHONG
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
}`,Ap=`#define STANDARD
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
}`,Rp=`#define STANDARD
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
}`,Cp=`#define TOON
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
}`,Pp=`#define TOON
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
}`,Dp=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Up=`uniform vec3 color;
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
}`,Fp=`uniform float rotation;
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
}`,Np=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:id,alphahash_pars_fragment:sd,alphamap_fragment:rd,alphamap_pars_fragment:od,alphatest_fragment:ad,alphatest_pars_fragment:ld,aomap_fragment:cd,aomap_pars_fragment:hd,batching_pars_vertex:ud,batching_vertex:dd,begin_vertex:fd,beginnormal_vertex:pd,bsdfs:md,iridescence_fragment:gd,bumpmap_pars_fragment:_d,clipping_planes_fragment:vd,clipping_planes_pars_fragment:xd,clipping_planes_pars_vertex:Md,clipping_planes_vertex:yd,color_fragment:Sd,color_pars_fragment:bd,color_pars_vertex:Ed,color_vertex:Td,common:wd,cube_uv_reflection_fragment:Ad,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Cd,displacementmap_vertex:Pd,emissivemap_fragment:Dd,emissivemap_pars_fragment:Ld,colorspace_fragment:Id,colorspace_pars_fragment:Ud,envmap_fragment:Fd,envmap_common_pars_fragment:Nd,envmap_pars_fragment:Od,envmap_pars_vertex:Bd,envmap_physical_pars_fragment:Zd,envmap_vertex:zd,fog_vertex:kd,fog_pars_vertex:Vd,fog_fragment:Hd,fog_pars_fragment:Gd,gradientmap_pars_fragment:Wd,lightmap_pars_fragment:Xd,lights_lambert_fragment:qd,lights_lambert_pars_fragment:$d,lights_pars_begin:Yd,lights_toon_fragment:Kd,lights_toon_pars_fragment:jd,lights_phong_fragment:Jd,lights_phong_pars_fragment:Qd,lights_physical_fragment:ef,lights_physical_pars_fragment:tf,lights_fragment_begin:nf,lights_fragment_maps:sf,lights_fragment_end:rf,logdepthbuf_fragment:of,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:lf,logdepthbuf_vertex:cf,map_fragment:hf,map_pars_fragment:uf,map_particle_fragment:df,map_particle_pars_fragment:ff,metalnessmap_fragment:pf,metalnessmap_pars_fragment:mf,morphinstance_vertex:gf,morphcolor_vertex:_f,morphnormal_vertex:vf,morphtarget_pars_vertex:xf,morphtarget_vertex:Mf,normal_fragment_begin:yf,normal_fragment_maps:Sf,normal_pars_fragment:bf,normal_pars_vertex:Ef,normal_vertex:Tf,normalmap_pars_fragment:wf,clearcoat_normal_fragment_begin:Af,clearcoat_normal_fragment_maps:Rf,clearcoat_pars_fragment:Cf,iridescence_pars_fragment:Pf,opaque_fragment:Df,packing:Lf,premultiplied_alpha_fragment:If,project_vertex:Uf,dithering_fragment:Ff,dithering_pars_fragment:Nf,roughnessmap_fragment:Of,roughnessmap_pars_fragment:Bf,shadowmap_pars_fragment:zf,shadowmap_pars_vertex:kf,shadowmap_vertex:Vf,shadowmask_pars_fragment:Hf,skinbase_vertex:Gf,skinning_pars_vertex:Wf,skinning_vertex:Xf,skinnormal_vertex:qf,specularmap_fragment:$f,specularmap_pars_fragment:Yf,tonemapping_fragment:Zf,tonemapping_pars_fragment:Kf,transmission_fragment:jf,transmission_pars_fragment:Jf,uv_pars_fragment:Qf,uv_pars_vertex:ep,uv_vertex:tp,worldpos_vertex:np,background_vert:ip,background_frag:sp,backgroundCube_vert:rp,backgroundCube_frag:op,cube_vert:ap,cube_frag:lp,depth_vert:cp,depth_frag:hp,distanceRGBA_vert:up,distanceRGBA_frag:dp,equirect_vert:fp,equirect_frag:pp,linedashed_vert:mp,linedashed_frag:gp,meshbasic_vert:_p,meshbasic_frag:vp,meshlambert_vert:xp,meshlambert_frag:Mp,meshmatcap_vert:yp,meshmatcap_frag:Sp,meshnormal_vert:bp,meshnormal_frag:Ep,meshphong_vert:Tp,meshphong_frag:wp,meshphysical_vert:Ap,meshphysical_frag:Rp,meshtoon_vert:Cp,meshtoon_frag:Pp,points_vert:Dp,points_frag:Lp,shadow_vert:Ip,shadow_frag:Up,sprite_vert:Fp,sprite_frag:Np},me={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},hn={basic:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Xe(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Bt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Bt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Xe(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Bt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Bt([me.points,me.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Bt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Bt([me.common,me.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Bt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Bt([me.sprite,me.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Bt([me.common,me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Bt([me.lights,me.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};hn.physical={uniforms:Bt([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Js={r:0,b:0,g:0},$n=new mn,Op=new vt;function Bp(i,e,t,n,s,r,o){const a=new Xe(0);let l=r===!0?0:1,c,p,f=null,u=0,g=null;function _(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?t:e).get(M)),M}function m(x){let M=!1;const T=_(x);T===null?h(a,l):T&&T.isColor&&(h(T,1),M=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(x,M){const T=_(M);T&&(T.isCubeTexture||T.mapping===_r)?(p===void 0&&(p=new ne(new Ze(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Vi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(b,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),$n.copy(M.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),p.material.uniforms.envMap.value=T,p.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Op.makeRotationFromEuler($n)),p.material.toneMapped=nt.getTransfer(T.colorSpace)!==at,(f!==T||u!==T.version||g!==i.toneMapping)&&(p.material.needsUpdate=!0,f=T,u=T.version,g=i.toneMapping),p.layers.enableAll(),x.unshift(p,p.geometry,p.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ne(new An(2,2),new kn({name:"BackgroundMaterial",uniforms:Vi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=nt.getTransfer(T.colorSpace)!==at,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||u!==T.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,f=T,u=T.version,g=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function h(x,M){x.getRGB(Js,pc(i)),n.buffers.color.setClear(Js.r,Js.g,Js.b,M,o)}function v(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,h(a,l)},render:m,addToRenderList:d,dispose:v}}function zp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(y,D,F,I,k){let z=!1;const W=f(I,F,D);r!==W&&(r=W,c(r.object)),z=g(y,I,F,k),z&&_(y,I,F,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(y,D,F,I),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function p(y){return i.deleteVertexArray(y)}function f(y,D,F){const I=F.wireframe===!0;let k=n[y.id];k===void 0&&(k={},n[y.id]=k);let z=k[D.id];z===void 0&&(z={},k[D.id]=z);let W=z[I];return W===void 0&&(W=u(l()),z[I]=W),W}function u(y){const D=[],F=[],I=[];for(let k=0;k<t;k++)D[k]=0,F[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:I,object:y,attributes:{},index:null}}function g(y,D,F,I){const k=r.attributes,z=D.attributes;let W=0;const $=F.getAttributes();for(const G in $)if($[G].location>=0){const pe=k[G];let Se=z[G];if(Se===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(Se=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(Se=y.instanceColor)),pe===void 0||pe.attribute!==Se||Se&&pe.data!==Se.data)return!0;W++}return r.attributesNum!==W||r.index!==I}function _(y,D,F,I){const k={},z=D.attributes;let W=0;const $=F.getAttributes();for(const G in $)if($[G].location>=0){let pe=z[G];pe===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(pe=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(pe=y.instanceColor));const Se={};Se.attribute=pe,pe&&pe.data&&(Se.data=pe.data),k[G]=Se,W++}r.attributes=k,r.attributesNum=W,r.index=I}function m(){const y=r.newAttributes;for(let D=0,F=y.length;D<F;D++)y[D]=0}function d(y){h(y,0)}function h(y,D){const F=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;F[y]=1,I[y]===0&&(i.enableVertexAttribArray(y),I[y]=1),k[y]!==D&&(i.vertexAttribDivisor(y,D),k[y]=D)}function v(){const y=r.newAttributes,D=r.enabledAttributes;for(let F=0,I=D.length;F<I;F++)D[F]!==y[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function x(y,D,F,I,k,z,W){W===!0?i.vertexAttribIPointer(y,D,F,k,z):i.vertexAttribPointer(y,D,F,I,k,z)}function M(y,D,F,I){m();const k=I.attributes,z=F.getAttributes(),W=D.defaultAttributeValues;for(const $ in z){const G=z[$];if(G.location>=0){let ce=k[$];if(ce===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(ce=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(ce=y.instanceColor)),ce!==void 0){const pe=ce.normalized,Se=ce.itemSize,He=e.get(ce);if(He===void 0)continue;const Je=He.buffer,rt=He.type,Qe=He.bytesPerElement,Y=rt===i.INT||rt===i.UNSIGNED_INT||ce.gpuType===la;if(ce.isInterleavedBufferAttribute){const te=ce.data,ye=te.stride,Le=ce.offset;if(te.isInstancedInterleavedBuffer){for(let Te=0;Te<G.locationSize;Te++)h(G.location+Te,te.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Te=0;Te<G.locationSize;Te++)d(G.location+Te);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let Te=0;Te<G.locationSize;Te++)x(G.location+Te,Se/G.locationSize,rt,pe,ye*Qe,(Le+Se/G.locationSize*Te)*Qe,Y)}else{if(ce.isInstancedBufferAttribute){for(let te=0;te<G.locationSize;te++)h(G.location+te,ce.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let te=0;te<G.locationSize;te++)d(G.location+te);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let te=0;te<G.locationSize;te++)x(G.location+te,Se/G.locationSize,rt,pe,Se*Qe,Se/G.locationSize*te*Qe,Y)}}else if(W!==void 0){const pe=W[$];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(G.location,pe);break;case 3:i.vertexAttrib3fv(G.location,pe);break;case 4:i.vertexAttrib4fv(G.location,pe);break;default:i.vertexAttrib1fv(G.location,pe)}}}}v()}function T(){w();for(const y in n){const D=n[y];for(const F in D){const I=D[F];for(const k in I)p(I[k].object),delete I[k];delete D[F]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const D=n[y.id];for(const F in D){const I=D[F];for(const k in I)p(I[k].object),delete I[k];delete D[F]}delete n[y.id]}function A(y){for(const D in n){const F=n[D];if(F[y.id]===void 0)continue;const I=F[y.id];for(const k in I)p(I[k].object),delete I[k];delete F[y.id]}}function w(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:m,enableAttribute:d,disableUnusedAttributes:v}}function kp(i,e,t){let n;function s(c){n=c}function r(c,p){i.drawArrays(n,c,p),t.update(p,n,1)}function o(c,p,f){f!==0&&(i.drawArraysInstanced(n,c,p,f),t.update(p,n,f))}function a(c,p,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,p,0,f);let g=0;for(let _=0;_<f;_++)g+=p[_];t.update(g,n,1)}function l(c,p,f,u){if(f===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<c.length;_++)o(c[_],p[_],u[_]);else{g.multiDrawArraysInstancedWEBGL(n,c,0,p,0,u,0,f);let _=0;for(let m=0;m<f;m++)_+=p[m]*u[m];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Vp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==on&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const w=A===vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==En&&!w)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const p=l(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:_,maxTextureSize:m,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:T,maxSamples:b}}function Hp(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Un,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const g=f.length!==0||u||n!==0||s;return s=u,n=f.length,g},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=p(f,u,0)},this.setState=function(f,u,g){const _=f.clippingPlanes,m=f.clipIntersection,d=f.clipShadows,h=i.get(f);if(!s||_===null||_.length===0||r&&!d)r?p(null):c();else{const v=r?0:n,x=v*4;let M=h.clippingState||null;l.value=M,M=p(_,u,x,g);for(let T=0;T!==x;++T)M[T]=t[T];h.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(f,u,g,_){const m=f!==null?f.length:0;let d=null;if(m!==0){if(d=l.value,_!==!0||d===null){const h=g+m*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<h)&&(d=new Float32Array(h));for(let x=0,M=g;x!==m;++x,M+=4)o.copy(f[x]).applyMatrix4(v,a),o.normal.toArray(d,M),d[M+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,d}}function Gp(i){let e=new WeakMap;function t(o,a){return a===bo?o.mapping=Bi:a===Eo&&(o.mapping=zi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===bo||a===Eo)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new lu(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ii=4,vl=[.125,.215,.35,.446,.526,.582],jn=20,io=new Uc,xl=new Xe;let so=null,ro=0,oo=0,ao=!1;const Zn=(1+Math.sqrt(5))/2,Pi=1/Zn,Ml=[new P(-Zn,Pi,0),new P(Zn,Pi,0),new P(-Pi,0,Zn),new P(Pi,0,Zn),new P(0,Zn,-Pi),new P(0,Zn,Pi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Wp=new P;class ra{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=Wp}=r;so=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(so,ro,oo),this._renderer.xr.enabled=ao,e.scissorTest=!1,Qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bi||e.mapping===zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),so=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:vs,format:on,colorSpace:ki,depthBuffer:!1},s=yl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xp(r)),this._blurMaterial=qp(r,e,t)}return s}_compileMaterial(e){const t=new ne(this._lodPlanes[0],e);this._renderer.compile(t,io)}_sceneToCubeUV(e,t,n,s,r){const l=new tn(90,1,t,n),c=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,g=f.toneMapping;f.getClearColor(xl),f.toneMapping=Bn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const m=new Ht({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),d=new ne(new Ze,m);let h=!1;const v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,h=!0):(m.color.copy(xl),h=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+p[x],r.y,r.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+p[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+p[x]));const T=this._cubeSize;Qs(s,M*T,x>2?T:0,T,T),f.setRenderTarget(s),h&&f.render(d,l),f.render(e,l)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=g,f.autoClear=u,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Bi||e.mapping===zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Qs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,io)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ml[(s-r-1)%Ml.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,f=new ne(this._lodPlanes[s],c),u=c.uniforms,g=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*jn-1),m=r/_,d=isFinite(r)?1+Math.floor(p*m):jn;d>jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${jn}`);const h=[];let v=0;for(let A=0;A<jn;++A){const w=A/m,S=Math.exp(-w*w/2);h.push(S),A===0?v+=S:A<d&&(v+=2*S)}for(let A=0;A<h.length;A++)h[A]=h[A]/v;u.envMap.value=e.texture,u.samples.value=d,u.weights.value=h,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=_,u.mipInt.value=x-n;const M=this._sizeLods[s],T=3*M*(s>x-Ii?s-x+Ii:0),b=4*(this._cubeSize-M);Qs(t,T,b,3*M,2*M),l.setRenderTarget(t),l.render(f,io)}}function Xp(i){const e=[],t=[],n=[];let s=i;const r=i-Ii+1+vl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ii?l=vl[o-i+Ii-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),p=-c,f=1+c,u=[p,p,f,p,f,f,p,p,f,f,p,f],g=6,_=6,m=3,d=2,h=1,v=new Float32Array(m*_*g),x=new Float32Array(d*_*g),M=new Float32Array(h*_*g);for(let b=0;b<g;b++){const A=b%3*2/3-1,w=b>2?0:-1,S=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];v.set(S,m*_*b),x.set(u,d*_*b);const y=[b,b,b,b,b,b];M.set(y,h*_*b)}const T=new it;T.setAttribute("position",new ln(v,m)),T.setAttribute("uv",new ln(x,d)),T.setAttribute("faceIndex",new ln(M,h)),e.push(T),s>Ii&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yl(i,e,t){const n=new si(i,e,t);return n.texture.mapping=_r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function qp(i,e,t){const n=new Float32Array(jn),s=new P(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ya(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function Sl(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ya(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function bl(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function ya(){return`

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
	`}function $p(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===bo||l===Eo,p=l===Bi||l===zi;if(c||p){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new ra(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const g=a.image;return c&&g&&g.height>0||p&&g&&s(g)?(t===null&&(t=new ra(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let p=0;p<c;p++)a[p]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Yp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zp(i,e,t,n){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",o),delete s[u.id];const g=r.get(u);g&&(e.remove(g),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const g in u)e.update(u[g],i.ARRAY_BUFFER)}function c(f){const u=[],g=f.index,_=f.attributes.position;let m=0;if(g!==null){const v=g.array;m=g.version;for(let x=0,M=v.length;x<M;x+=3){const T=v[x+0],b=v[x+1],A=v[x+2];u.push(T,b,b,A,A,T)}}else if(_!==void 0){const v=_.array;m=_.version;for(let x=0,M=v.length/3-1;x<M;x+=3){const T=x+0,b=x+1,A=x+2;u.push(T,b,b,A,A,T)}}else return;const d=new(lc(u)?fc:dc)(u,1);d.version=m;const h=r.get(f);h&&e.remove(h),r.set(f,d)}function p(f){const u=r.get(f);if(u){const g=f.index;g!==null&&u.version<g.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:p}}function Kp(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,g){i.drawElements(n,g,r,u*o),t.update(g,n,1)}function c(u,g,_){_!==0&&(i.drawElementsInstanced(n,g,r,u*o,_),t.update(g,n,_))}function p(u,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,u,0,_);let d=0;for(let h=0;h<_;h++)d+=g[h];t.update(d,n,1)}function f(u,g,_,m){if(_===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<u.length;h++)c(u[h]/o,g[h],m[h]);else{d.multiDrawElementsInstancedWEBGL(n,g,0,r,u,0,m,0,_);let h=0;for(let v=0;v<_;v++)h+=g[v]*m[v];t.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=f}function jp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Jp(i,e,t){const n=new WeakMap,s=new bt;function r(o,a,l){const c=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=p!==void 0?p.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let y=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var g=y;u!==void 0&&u.texture.dispose();const _=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;_===!0&&(M=1),m===!0&&(M=2),d===!0&&(M=3);let T=a.attributes.position.count*M,b=1;T>e.maxTextureSize&&(b=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const A=new Float32Array(T*b*4*f),w=new cc(A,T,b,f);w.type=En,w.needsUpdate=!0;const S=M*4;for(let D=0;D<f;D++){const F=h[D],I=v[D],k=x[D],z=T*b*4*D;for(let W=0;W<F.count;W++){const $=W*S;_===!0&&(s.fromBufferAttribute(F,W),A[z+$+0]=s.x,A[z+$+1]=s.y,A[z+$+2]=s.z,A[z+$+3]=0),m===!0&&(s.fromBufferAttribute(I,W),A[z+$+4]=s.x,A[z+$+5]=s.y,A[z+$+6]=s.z,A[z+$+7]=0),d===!0&&(s.fromBufferAttribute(k,W),A[z+$+8]=s.x,A[z+$+9]=s.y,A[z+$+10]=s.z,A[z+$+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new ie(T,b)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let _=0;for(let d=0;d<c.length;d++)_+=c[d];const m=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Qp(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,p=l.geometry,f=e.get(l,p);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Nc=new kt,El=new Mc(1,1),Oc=new cc,Bc=new Xh,zc=new gc,Tl=[],wl=[],Al=new Float32Array(16),Rl=new Float32Array(9),Cl=new Float32Array(4);function qi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Tl[s];if(r===void 0&&(r=new Float32Array(s),Tl[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mr(i,e){let t=wl[e];t===void 0&&(t=new Int32Array(e),wl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function em(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function nm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function sm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Cl.set(n),i.uniformMatrix2fv(this.addr,!1,Cl),Ct(t,n)}}function rm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Rl.set(n),i.uniformMatrix3fv(this.addr,!1,Rl),Ct(t,n)}}function om(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Al.set(n),i.uniformMatrix4fv(this.addr,!1,Al),Ct(t,n)}}function am(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function um(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function mm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(El.compareFunction=ac,r=El):r=Nc,t.setTexture2D(e||r,s)}function gm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bc,s)}function _m(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||zc,s)}function vm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Oc,s)}function xm(i){switch(i){case 5126:return em;case 35664:return tm;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return rm;case 35676:return om;case 5124:case 35670:return am;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return dm;case 36295:return fm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return vm}}function Mm(i,e){i.uniform1fv(this.addr,e)}function ym(i,e){const t=qi(e,this.size,2);i.uniform2fv(this.addr,t)}function Sm(i,e){const t=qi(e,this.size,3);i.uniform3fv(this.addr,t)}function bm(i,e){const t=qi(e,this.size,4);i.uniform4fv(this.addr,t)}function Em(i,e){const t=qi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tm(i,e){const t=qi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wm(i,e){const t=qi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Am(i,e){i.uniform1iv(this.addr,e)}function Rm(i,e){i.uniform2iv(this.addr,e)}function Cm(i,e){i.uniform3iv(this.addr,e)}function Pm(i,e){i.uniform4iv(this.addr,e)}function Dm(i,e){i.uniform1uiv(this.addr,e)}function Lm(i,e){i.uniform2uiv(this.addr,e)}function Im(i,e){i.uniform3uiv(this.addr,e)}function Um(i,e){i.uniform4uiv(this.addr,e)}function Fm(i,e,t){const n=this.cache,s=e.length,r=Mr(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Nc,r[o])}function Nm(i,e,t){const n=this.cache,s=e.length,r=Mr(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bc,r[o])}function Om(i,e,t){const n=this.cache,s=e.length,r=Mr(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||zc,r[o])}function Bm(i,e,t){const n=this.cache,s=e.length,r=Mr(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Oc,r[o])}function zm(i){switch(i){case 5126:return Mm;case 35664:return ym;case 35665:return Sm;case 35666:return bm;case 35674:return Em;case 35675:return Tm;case 35676:return wm;case 5124:case 35670:return Am;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Pm;case 5125:return Dm;case 36294:return Lm;case 36295:return Im;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Bm}}class km{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xm(t.type)}}class Vm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zm(t.type)}}class Hm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const lo=/(\w+)(\])?(\[|\.)?/g;function Pl(i,e){i.seq.push(e),i.map[e.id]=e}function Gm(i,e,t){const n=i.name,s=n.length;for(lo.lastIndex=0;;){const r=lo.exec(n),o=lo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pl(t,c===void 0?new km(a,i,e):new Vm(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Hm(a),Pl(t,f)),t=f}}}class or{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Gm(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Dl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Wm=37297;let Xm=0;function qm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Ll=new We;function $m(i){nt._getMatrix(Ll,nt.workingColorSpace,i);const e=`mat3( ${Ll.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case lr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Il(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+qm(i.getShaderSource(e),a)}else return r}function Ym(i,e){const t=$m(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zm(i,e){let t;switch(e){case xh:t="Linear";break;case Mh:t="Reinhard";break;case yh:t="Cineon";break;case Kl:t="ACESFilmic";break;case bh:t="AgX";break;case Eh:t="Neutral";break;case Sh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const er=new P;function Km(){nt.getLuminanceCoefficients(er);const i=er.x.toFixed(4),e=er.y.toFixed(4),t=er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(is).join(`
`)}function Jm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function is(i){return i!==""}function Ul(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function oa(i){return i.replace(e0,n0)}const t0=new Map;function n0(i,e){let t=qe[e];if(t===void 0){const n=t0.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oa(t)}const i0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nl(i){return i.replace(i0,s0)}function s0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ol(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function r0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bn&&(e="SHADOWMAP_TYPE_VSM"),e}function o0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bi:case zi:e="ENVMAP_TYPE_CUBE";break;case _r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===zi&&(e="ENVMAP_MODE_REFRACTION"),e}function l0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zl:e="ENVMAP_BLENDING_MULTIPLY";break;case _h:e="ENVMAP_BLENDING_MIX";break;case vh:e="ENVMAP_BLENDING_ADD";break}return e}function c0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function h0(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=r0(t),c=o0(t),p=a0(t),f=l0(t),u=c0(t),g=jm(t),_=Jm(r),m=s.createProgram();let d,h,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(is).join(`
`),d.length>0&&(d+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(is).join(`
`),h.length>0&&(h+=`
`)):(d=[Ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(is).join(`
`),h=[Ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Bn?Zm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Ym("linearToOutputTexel",t.outputColorSpace),Km(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(is).join(`
`)),o=oa(o),o=Ul(o,t),o=Fl(o,t),a=oa(a),a=Ul(a,t),a=Fl(a,t),o=Nl(o),a=Nl(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,h=["#define varying in",t.glslVersion===Ba?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ba?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const x=v+d+o,M=v+h+a,T=Dl(s,s.VERTEX_SHADER,x),b=Dl(s,s.FRAGMENT_SHADER,M);s.attachShader(m,T),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(D){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(T)||"",k=s.getShaderInfoLog(b)||"",z=F.trim(),W=I.trim(),$=k.trim();let G=!0,ce=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,T,b);else{const pe=Il(s,T,"vertex"),Se=Il(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+pe+`
`+Se)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(W===""||$==="")&&(ce=!1);ce&&(D.diagnostics={runnable:G,programLog:z,vertexShader:{log:W,prefix:d},fragmentShader:{log:$,prefix:h}})}s.deleteShader(T),s.deleteShader(b),w=new or(s,m),S=Qm(s,m)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(m,Wm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xm++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=b,this}let u0=0;class d0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new f0(e),t.set(e,n)),n}}class f0{constructor(e){this.id=u0++,this.code=e,this.usedTimes=0}}function p0(i,e,t,n,s,r,o){const a=new hc,l=new d0,c=new Set,p=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let g=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return c.add(S),S===0?"uv":`uv${S}`}function d(S,y,D,F,I){const k=F.fog,z=I.geometry,W=S.isMeshStandardMaterial?F.environment:null,$=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),G=$&&$.mapping===_r?$.image.height:null,ce=_[S.type];S.precision!==null&&(g=s.getMaxPrecision(S.precision),g!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",g,"instead."));const pe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Se=pe!==void 0?pe.length:0;let He=0;z.morphAttributes.position!==void 0&&(He=1),z.morphAttributes.normal!==void 0&&(He=2),z.morphAttributes.color!==void 0&&(He=3);let Je,rt,Qe,Y;if(ce){const st=hn[ce];Je=st.vertexShader,rt=st.fragmentShader}else Je=S.vertexShader,rt=S.fragmentShader,l.update(S),Qe=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);const te=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),Le=I.isInstancedMesh===!0,Te=I.isBatchedMesh===!0,Ke=!!S.map,dt=!!S.matcap,L=!!$,ee=!!S.aoMap,j=!!S.lightMap,K=!!S.bumpMap,Z=!!S.normalMap,ue=!!S.displacementMap,se=!!S.emissiveMap,de=!!S.metalnessMap,ke=!!S.roughnessMap,ze=S.anisotropy>0,C=S.clearcoat>0,E=S.dispersion>0,B=S.iridescence>0,X=S.sheen>0,Q=S.transmission>0,q=ze&&!!S.anisotropyMap,Ce=C&&!!S.clearcoatMap,he=C&&!!S.clearcoatNormalMap,we=C&&!!S.clearcoatRoughnessMap,Ae=B&&!!S.iridescenceMap,re=B&&!!S.iridescenceThicknessMap,ve=X&&!!S.sheenColorMap,Ne=X&&!!S.sheenRoughnessMap,Pe=!!S.specularMap,ge=!!S.specularColorMap,Ge=!!S.specularIntensityMap,U=Q&&!!S.transmissionMap,le=Q&&!!S.thicknessMap,fe=!!S.gradientMap,be=!!S.alphaMap,oe=S.alphaTest>0,J=!!S.alphaHash,Re=!!S.extensions;let Ve=Bn;S.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ve=i.toneMapping);const ft={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:Je,fragmentShader:rt,defines:S.defines,customVertexShaderID:Qe,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:g,batching:Te,batchingColor:Te&&I._colorsTexture!==null,instancing:Le,instancingColor:Le&&I.instanceColor!==null,instancingMorph:Le&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ki,alphaToCoverage:!!S.alphaToCoverage,map:Ke,matcap:dt,envMap:L,envMapMode:L&&$.mapping,envMapCubeUVHeight:G,aoMap:ee,lightMap:j,bumpMap:K,normalMap:Z,displacementMap:u&&ue,emissiveMap:se,normalMapObjectSpace:Z&&S.normalMapType===Rh,normalMapTangentSpace:Z&&S.normalMapType===oc,metalnessMap:de,roughnessMap:ke,anisotropy:ze,anisotropyMap:q,clearcoat:C,clearcoatMap:Ce,clearcoatNormalMap:he,clearcoatRoughnessMap:we,dispersion:E,iridescence:B,iridescenceMap:Ae,iridescenceThicknessMap:re,sheen:X,sheenColorMap:ve,sheenRoughnessMap:Ne,specularMap:Pe,specularColorMap:ge,specularIntensityMap:Ge,transmission:Q,transmissionMap:U,thicknessMap:le,gradientMap:fe,opaque:S.transparent===!1&&S.blending===Fi&&S.alphaToCoverage===!1,alphaMap:be,alphaTest:oe,alphaHash:J,combine:S.combine,mapUv:Ke&&m(S.map.channel),aoMapUv:ee&&m(S.aoMap.channel),lightMapUv:j&&m(S.lightMap.channel),bumpMapUv:K&&m(S.bumpMap.channel),normalMapUv:Z&&m(S.normalMap.channel),displacementMapUv:ue&&m(S.displacementMap.channel),emissiveMapUv:se&&m(S.emissiveMap.channel),metalnessMapUv:de&&m(S.metalnessMap.channel),roughnessMapUv:ke&&m(S.roughnessMap.channel),anisotropyMapUv:q&&m(S.anisotropyMap.channel),clearcoatMapUv:Ce&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:he&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:re&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&m(S.sheenRoughnessMap.channel),specularMapUv:Pe&&m(S.specularMap.channel),specularColorMapUv:ge&&m(S.specularColorMap.channel),specularIntensityMapUv:Ge&&m(S.specularIntensityMap.channel),transmissionMapUv:U&&m(S.transmissionMap.channel),thicknessMapUv:le&&m(S.thicknessMap.channel),alphaMapUv:be&&m(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Z||ze),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(Ke||be),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:I.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:He,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Ke&&S.map.isVideoTexture===!0&&nt.getTransfer(S.map.colorSpace)===at,decodeVideoTextureEmissive:se&&S.emissiveMap.isVideoTexture===!0&&nt.getTransfer(S.emissiveMap.colorSpace)===at,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Lt,flipSided:S.side===qt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Re&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&S.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function h(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)y.push(D),y.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(v(y,S),x(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function v(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function x(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){const y=_[S.type];let D;if(y){const F=hn[y];D=su.clone(F.uniforms)}else D=S.uniforms;return D}function T(S,y){let D;for(let F=0,I=p.length;F<I;F++){const k=p[F];if(k.cacheKey===y){D=k,++D.usedTimes;break}}return D===void 0&&(D=new h0(i,y,S,r),p.push(D)),D}function b(S){if(--S.usedTimes===0){const y=p.indexOf(S);p[y]=p[p.length-1],p.pop(),S.destroy()}}function A(S){l.remove(S)}function w(){l.dispose()}return{getParameters:d,getProgramCacheKey:h,getUniforms:M,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:p,dispose:w}}function m0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function g0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Bl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,u,g,_,m,d){let h=i[e];return h===void 0?(h={id:f.id,object:f,geometry:u,material:g,groupOrder:_,renderOrder:f.renderOrder,z:m,group:d},i[e]=h):(h.id=f.id,h.object=f,h.geometry=u,h.material=g,h.groupOrder=_,h.renderOrder=f.renderOrder,h.z=m,h.group=d),e++,h}function a(f,u,g,_,m,d){const h=o(f,u,g,_,m,d);g.transmission>0?n.push(h):g.transparent===!0?s.push(h):t.push(h)}function l(f,u,g,_,m,d){const h=o(f,u,g,_,m,d);g.transmission>0?n.unshift(h):g.transparent===!0?s.unshift(h):t.unshift(h)}function c(f,u){t.length>1&&t.sort(f||g0),n.length>1&&n.sort(u||Bl),s.length>1&&s.sort(u||Bl)}function p(){for(let f=e,u=i.length;f<u;f++){const g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:p,sort:c}}function _0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new zl,i.set(n,[o])):s>=r.length?(o=new zl,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function v0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Xe};break;case"SpotLight":t={position:new P,direction:new P,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function x0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let M0=0;function y0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function S0(i){const e=new v0,t=x0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const s=new P,r=new vt,o=new vt;function a(c){let p=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let g=0,_=0,m=0,d=0,h=0,v=0,x=0,M=0,T=0,b=0,A=0;c.sort(y0);for(let S=0,y=c.length;S<y;S++){const D=c[S],F=D.color,I=D.intensity,k=D.distance,z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)p+=F.r*I,f+=F.g*I,u+=F.b*I;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],I);A++}else if(D.isDirectionalLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const $=D.shadow,G=t.get(D);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=D.shadow.matrix,v++}n.directional[g]=W,g++}else if(D.isSpotLight){const W=e.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(F).multiplyScalar(I),W.distance=k,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[m]=W;const $=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,$.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[m]=$.matrix,D.castShadow){const G=t.get(D);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[m]=G,n.spotShadowMap[m]=z,M++}m++}else if(D.isRectAreaLight){const W=e.get(D);W.color.copy(F).multiplyScalar(I),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[d]=W,d++}else if(D.isPointLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const $=D.shadow,G=t.get(D);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[_]=G,n.pointShadowMap[_]=z,n.pointShadowMatrix[_]=D.shadow.matrix,x++}n.point[_]=W,_++}else if(D.isHemisphereLight){const W=e.get(D);W.skyColor.copy(D.color).multiplyScalar(I),W.groundColor.copy(D.groundColor).multiplyScalar(I),n.hemi[h]=W,h++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=f,n.ambient[2]=u;const w=n.hash;(w.directionalLength!==g||w.pointLength!==_||w.spotLength!==m||w.rectAreaLength!==d||w.hemiLength!==h||w.numDirectionalShadows!==v||w.numPointShadows!==x||w.numSpotShadows!==M||w.numSpotMaps!==T||w.numLightProbes!==A)&&(n.directional.length=g,n.spot.length=m,n.rectArea.length=d,n.point.length=_,n.hemi.length=h,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,w.directionalLength=g,w.pointLength=_,w.spotLength=m,w.rectAreaLength=d,w.hemiLength=h,w.numDirectionalShadows=v,w.numPointShadows=x,w.numSpotShadows=M,w.numSpotMaps=T,w.numLightProbes=A,n.version=M0++)}function l(c,p){let f=0,u=0,g=0,_=0,m=0;const d=p.matrixWorldInverse;for(let h=0,v=c.length;h<v;h++){const x=c[h];if(x.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),f++}else if(x.isSpotLight){const M=n.spot[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),g++}else if(x.isRectAreaLight){const M=n.rectArea[_];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),o.identity(),r.copy(x.matrixWorld),r.premultiply(d),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),u++}else if(x.isHemisphereLight){const M=n.hemi[m];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:n}}function kl(i){const e=new S0(i),t=[],n=[];function s(p){c.camera=p,t.length=0,n.length=0}function r(p){t.push(p)}function o(p){n.push(p)}function a(){e.setup(t)}function l(p){e.setupView(t,p)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function b0(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new kl(i),e.set(s,[a])):r>=o.length?(a=new kl(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const E0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T0=`uniform sampler2D shadow_pass;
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
}`;function w0(i,e,t){let n=new ga;const s=new ie,r=new ie,o=new bt,a=new $u({depthPacking:Ah}),l=new Yu,c={},p=t.maxTextureSize,f={[zn]:qt,[qt]:zn,[Lt]:Lt},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:E0,fragmentShader:T0}),g=u.clone();g.defines.HORIZONTAL_PASS=1;const _=new it;_.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new ne(_,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let h=this.type;this.render=function(b,A,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(On),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const I=h!==bn&&this.type===bn,k=h===bn&&this.type!==bn;for(let z=0,W=b.length;z<W;z++){const $=b[z],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ce=G.getFrameExtents();if(s.multiply(ce),r.copy(G.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/ce.x),s.x=r.x*ce.x,G.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/ce.y),s.y=r.y*ce.y,G.mapSize.y=r.y)),G.map===null||I===!0||k===!0){const Se=this.type!==bn?{minFilter:an,magFilter:an}:{};G.map!==null&&G.map.dispose(),G.map=new si(s.x,s.y,Se),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const pe=G.getViewportCount();for(let Se=0;Se<pe;Se++){const He=G.getViewport(Se);o.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),F.viewport(o),G.updateMatrices($,Se),n=G.getFrustum(),M(A,w,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===bn&&v(G,w),G.needsUpdate=!1}h=this.type,d.needsUpdate=!1,i.setRenderTarget(S,y,D)};function v(b,A){const w=e.update(m);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new si(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,w,u,m,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value=b.mapSize,g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,w,g,m,null)}function x(b,A,w,S){let y=null;const D=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)y=D;else if(y=w.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=y.uuid,I=A.uuid;let k=c[F];k===void 0&&(k={},c[F]=k);let z=k[I];z===void 0&&(z=y.clone(),k[I]=z,A.addEventListener("dispose",T)),y=z}if(y.visible=A.visible,y.wireframe=A.wireframe,S===bn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:f[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const F=i.properties.get(y);F.light=w}return y}function M(b,A,w,S,y){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===bn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const I=e.update(b),k=b.material;if(Array.isArray(k)){const z=I.groups;for(let W=0,$=z.length;W<$;W++){const G=z[W],ce=k[G.materialIndex];if(ce&&ce.visible){const pe=x(b,ce,S,y);b.onBeforeShadow(i,b,A,w,I,pe,G),i.renderBufferDirect(w,null,I,pe,b,G),b.onAfterShadow(i,b,A,w,I,pe,G)}}}else if(k.visible){const z=x(b,k,S,y);b.onBeforeShadow(i,b,A,w,I,z,null),i.renderBufferDirect(w,null,I,z,b,null),b.onAfterShadow(i,b,A,w,I,z,null)}}const F=b.children;for(let I=0,k=F.length;I<k;I++)M(F[I],A,w,S,y)}function T(b){b.target.removeEventListener("dispose",T);for(const w in c){const S=c[w],y=b.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const A0={[go]:_o,[vo]:yo,[xo]:So,[Oi]:Mo,[_o]:go,[yo]:vo,[So]:xo,[Mo]:Oi};function R0(i,e){function t(){let U=!1;const le=new bt;let fe=null;const be=new bt(0,0,0,0);return{setMask:function(oe){fe!==oe&&!U&&(i.colorMask(oe,oe,oe,oe),fe=oe)},setLocked:function(oe){U=oe},setClear:function(oe,J,Re,Ve,ft){ft===!0&&(oe*=Ve,J*=Ve,Re*=Ve),le.set(oe,J,Re,Ve),be.equals(le)===!1&&(i.clearColor(oe,J,Re,Ve),be.copy(le))},reset:function(){U=!1,fe=null,be.set(-1,0,0,0)}}}function n(){let U=!1,le=!1,fe=null,be=null,oe=null;return{setReversed:function(J){if(le!==J){const Re=e.get("EXT_clip_control");J?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),le=J;const Ve=oe;oe=null,this.setClear(Ve)}},getReversed:function(){return le},setTest:function(J){J?te(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(J){fe!==J&&!U&&(i.depthMask(J),fe=J)},setFunc:function(J){if(le&&(J=A0[J]),be!==J){switch(J){case go:i.depthFunc(i.NEVER);break;case _o:i.depthFunc(i.ALWAYS);break;case vo:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case xo:i.depthFunc(i.EQUAL);break;case Mo:i.depthFunc(i.GEQUAL);break;case yo:i.depthFunc(i.GREATER);break;case So:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=J}},setLocked:function(J){U=J},setClear:function(J){oe!==J&&(le&&(J=1-J),i.clearDepth(J),oe=J)},reset:function(){U=!1,fe=null,be=null,oe=null,le=!1}}}function s(){let U=!1,le=null,fe=null,be=null,oe=null,J=null,Re=null,Ve=null,ft=null;return{setTest:function(st){U||(st?te(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(st){le!==st&&!U&&(i.stencilMask(st),le=st)},setFunc:function(st,_n,cn){(fe!==st||be!==_n||oe!==cn)&&(i.stencilFunc(st,_n,cn),fe=st,be=_n,oe=cn)},setOp:function(st,_n,cn){(J!==st||Re!==_n||Ve!==cn)&&(i.stencilOp(st,_n,cn),J=st,Re=_n,Ve=cn)},setLocked:function(st){U=st},setClear:function(st){ft!==st&&(i.clearStencil(st),ft=st)},reset:function(){U=!1,le=null,fe=null,be=null,oe=null,J=null,Re=null,Ve=null,ft=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let p={},f={},u=new WeakMap,g=[],_=null,m=!1,d=null,h=null,v=null,x=null,M=null,T=null,b=null,A=new Xe(0,0,0),w=0,S=!1,y=null,D=null,F=null,I=null,k=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,$=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=$>=2);let ce=null,pe={};const Se=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),Je=new bt().fromArray(Se),rt=new bt().fromArray(He);function Qe(U,le,fe,be){const oe=new Uint8Array(4),J=i.createTexture();i.bindTexture(U,J),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<fe;Re++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(le+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return J}const Y={};Y[i.TEXTURE_2D]=Qe(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(Oi),K(!1),Z(Ia),te(i.CULL_FACE),ee(On);function te(U){p[U]!==!0&&(i.enable(U),p[U]=!0)}function ye(U){p[U]!==!1&&(i.disable(U),p[U]=!1)}function Le(U,le){return f[U]!==le?(i.bindFramebuffer(U,le),f[U]=le,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=le),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Te(U,le){let fe=g,be=!1;if(U){fe=u.get(le),fe===void 0&&(fe=[],u.set(le,fe));const oe=U.textures;if(fe.length!==oe.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let J=0,Re=oe.length;J<Re;J++)fe[J]=i.COLOR_ATTACHMENT0+J;fe.length=oe.length,be=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,be=!0);be&&i.drawBuffers(fe)}function Ke(U){return _!==U?(i.useProgram(U),_=U,!0):!1}const dt={[Kn]:i.FUNC_ADD,[eh]:i.FUNC_SUBTRACT,[th]:i.FUNC_REVERSE_SUBTRACT};dt[nh]=i.MIN,dt[ih]=i.MAX;const L={[sh]:i.ZERO,[rh]:i.ONE,[oh]:i.SRC_COLOR,[po]:i.SRC_ALPHA,[dh]:i.SRC_ALPHA_SATURATE,[hh]:i.DST_COLOR,[lh]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[mo]:i.ONE_MINUS_SRC_ALPHA,[uh]:i.ONE_MINUS_DST_COLOR,[ch]:i.ONE_MINUS_DST_ALPHA,[fh]:i.CONSTANT_COLOR,[ph]:i.ONE_MINUS_CONSTANT_COLOR,[mh]:i.CONSTANT_ALPHA,[gh]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(U,le,fe,be,oe,J,Re,Ve,ft,st){if(U===On){m===!0&&(ye(i.BLEND),m=!1);return}if(m===!1&&(te(i.BLEND),m=!0),U!==Qc){if(U!==d||st!==S){if((h!==Kn||M!==Kn)&&(i.blendEquation(i.FUNC_ADD),h=Kn,M=Kn),st)switch(U){case Fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ua:i.blendFunc(i.ONE,i.ONE);break;case Fa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Na:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ua:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Na:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,x=null,T=null,b=null,A.set(0,0,0),w=0,d=U,S=st}return}oe=oe||le,J=J||fe,Re=Re||be,(le!==h||oe!==M)&&(i.blendEquationSeparate(dt[le],dt[oe]),h=le,M=oe),(fe!==v||be!==x||J!==T||Re!==b)&&(i.blendFuncSeparate(L[fe],L[be],L[J],L[Re]),v=fe,x=be,T=J,b=Re),(Ve.equals(A)===!1||ft!==w)&&(i.blendColor(Ve.r,Ve.g,Ve.b,ft),A.copy(Ve),w=ft),d=U,S=!1}function j(U,le){U.side===Lt?ye(i.CULL_FACE):te(i.CULL_FACE);let fe=U.side===qt;le&&(fe=!fe),K(fe),U.blending===Fi&&U.transparent===!1?ee(On):ee(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const be=U.stencilWrite;a.setTest(be),be&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),se(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function Z(U){U!==Kc?(te(i.CULL_FACE),U!==D&&(U===Ia?i.cullFace(i.BACK):U===jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),D=U}function ue(U){U!==F&&(W&&i.lineWidth(U),F=U)}function se(U,le,fe){U?(te(i.POLYGON_OFFSET_FILL),(I!==le||k!==fe)&&(i.polygonOffset(le,fe),I=le,k=fe)):ye(i.POLYGON_OFFSET_FILL)}function de(U){U?te(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function ke(U){U===void 0&&(U=i.TEXTURE0+z-1),ce!==U&&(i.activeTexture(U),ce=U)}function ze(U,le,fe){fe===void 0&&(ce===null?fe=i.TEXTURE0+z-1:fe=ce);let be=pe[fe];be===void 0&&(be={type:void 0,texture:void 0},pe[fe]=be),(be.type!==U||be.texture!==le)&&(ce!==fe&&(i.activeTexture(fe),ce=fe),i.bindTexture(U,le||Y[U]),be.type=U,be.texture=le)}function C(){const U=pe[ce];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(U){Je.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Je.copy(U))}function Ne(U){rt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),rt.copy(U))}function Pe(U,le){let fe=c.get(le);fe===void 0&&(fe=new WeakMap,c.set(le,fe));let be=fe.get(U);be===void 0&&(be=i.getUniformBlockIndex(le,U.name),fe.set(U,be))}function ge(U,le){const be=c.get(le).get(U);l.get(le)!==be&&(i.uniformBlockBinding(le,be,U.__bindingPointIndex),l.set(le,be))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},ce=null,pe={},f={},u=new WeakMap,g=[],_=null,m=!1,d=null,h=null,v=null,x=null,M=null,T=null,b=null,A=new Xe(0,0,0),w=0,S=!1,y=null,D=null,F=null,I=null,k=null,Je.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:ye,bindFramebuffer:Le,drawBuffers:Te,useProgram:Ke,setBlending:ee,setMaterial:j,setFlipSided:K,setCullFace:Z,setLineWidth:ue,setPolygonOffset:se,setScissorTest:de,activeTexture:ke,bindTexture:ze,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:B,texImage2D:Ae,texImage3D:re,updateUBOMapping:Pe,uniformBlockBinding:ge,texStorage2D:he,texStorage3D:we,texSubImage2D:X,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:Ce,scissor:ve,viewport:Ne,reset:Ge}}function C0(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,p=new WeakMap;let f;const u=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,E){return g?new OffscreenCanvas(C,E):hr("canvas")}function m(C,E,B){let X=1;const Q=ze(C);if((Q.width>B||Q.height>B)&&(X=B/Math.max(Q.width,Q.height)),X<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor(X*Q.width),Ce=Math.floor(X*Q.height);f===void 0&&(f=_(q,Ce));const he=E?_(q,Ce):f;return he.width=q,he.height=Ce,he.getContext("2d").drawImage(C,0,0,q,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Ce+")."),he}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function d(C){return C.generateMipmaps}function h(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(C,E,B,X,Q=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=E;if(E===i.RED&&(B===i.FLOAT&&(q=i.R32F),B===i.HALF_FLOAT&&(q=i.R16F),B===i.UNSIGNED_BYTE&&(q=i.R8)),E===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.R8UI),B===i.UNSIGNED_SHORT&&(q=i.R16UI),B===i.UNSIGNED_INT&&(q=i.R32UI),B===i.BYTE&&(q=i.R8I),B===i.SHORT&&(q=i.R16I),B===i.INT&&(q=i.R32I)),E===i.RG&&(B===i.FLOAT&&(q=i.RG32F),B===i.HALF_FLOAT&&(q=i.RG16F),B===i.UNSIGNED_BYTE&&(q=i.RG8)),E===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RG8UI),B===i.UNSIGNED_SHORT&&(q=i.RG16UI),B===i.UNSIGNED_INT&&(q=i.RG32UI),B===i.BYTE&&(q=i.RG8I),B===i.SHORT&&(q=i.RG16I),B===i.INT&&(q=i.RG32I)),E===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(q=i.RGB16UI),B===i.UNSIGNED_INT&&(q=i.RGB32UI),B===i.BYTE&&(q=i.RGB8I),B===i.SHORT&&(q=i.RGB16I),B===i.INT&&(q=i.RGB32I)),E===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),B===i.UNSIGNED_INT&&(q=i.RGBA32UI),B===i.BYTE&&(q=i.RGBA8I),B===i.SHORT&&(q=i.RGBA16I),B===i.INT&&(q=i.RGBA32I)),E===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),E===i.RGBA){const Ce=Q?lr:nt.getTransfer(X);B===i.FLOAT&&(q=i.RGBA32F),B===i.HALF_FLOAT&&(q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(q=Ce===at?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function M(C,E){let B;return C?E===null||E===ni||E===us?B=i.DEPTH24_STENCIL8:E===En?B=i.DEPTH32F_STENCIL8:E===hs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ni||E===us?B=i.DEPTH_COMPONENT24:E===En?B=i.DEPTH_COMPONENT32F:E===hs&&(B=i.DEPTH_COMPONENT16),B}function T(C,E){return d(C)===!0||C.isFramebufferTexture&&C.minFilter!==an&&C.minFilter!==dn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function b(C){const E=C.target;E.removeEventListener("dispose",b),w(E),E.isVideoTexture&&p.delete(E)}function A(C){const E=C.target;E.removeEventListener("dispose",A),y(E)}function w(C){const E=n.get(C);if(E.__webglInit===void 0)return;const B=C.source,X=u.get(B);if(X){const Q=X[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(C),Object.keys(X).length===0&&u.delete(B)}n.remove(C)}function S(C){const E=n.get(C);i.deleteTexture(E.__webglTexture);const B=C.source,X=u.get(B);delete X[E.__cacheKey],o.memory.textures--}function y(C){const E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(E.__webglFramebuffer[X]))for(let Q=0;Q<E.__webglFramebuffer[X].length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[X][Q]);else i.deleteFramebuffer(E.__webglFramebuffer[X]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[X])}else{if(Array.isArray(E.__webglFramebuffer))for(let X=0;X<E.__webglFramebuffer.length;X++)i.deleteFramebuffer(E.__webglFramebuffer[X]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let X=0;X<E.__webglColorRenderbuffer.length;X++)E.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[X]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const B=C.textures;for(let X=0,Q=B.length;X<Q;X++){const q=n.get(B[X]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(B[X])}n.remove(C)}let D=0;function F(){D=0}function I(){const C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function k(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function z(C,E){const B=n.get(C);if(C.isVideoTexture&&de(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){const X=C.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,C,E);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+E)}function W(C,E){const B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Y(B,C,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+E)}function $(C,E){const B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Y(B,C,E);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+E)}function G(C,E){const B=n.get(C);if(C.version>0&&B.__version!==C.version){te(B,C,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+E)}const ce={[To]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[wo]:i.MIRRORED_REPEAT},pe={[an]:i.NEAREST,[Th]:i.NEAREST_MIPMAP_NEAREST,[bs]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[wr]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},Se={[Ch]:i.NEVER,[Fh]:i.ALWAYS,[Ph]:i.LESS,[ac]:i.LEQUAL,[Dh]:i.EQUAL,[Uh]:i.GEQUAL,[Lh]:i.GREATER,[Ih]:i.NOTEQUAL};function He(C,E){if(E.type===En&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===dn||E.magFilter===wr||E.magFilter===bs||E.magFilter===ei||E.minFilter===dn||E.minFilter===wr||E.minFilter===bs||E.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ce[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ce[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ce[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,pe[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,pe[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===an||E.minFilter!==bs&&E.minFilter!==ei||E.type===En&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Je(C,E){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",b));const X=E.source;let Q=u.get(X);Q===void 0&&(Q={},u.set(X,Q));const q=k(E);if(q!==C.__cacheKey){Q[q]===void 0&&(Q[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[q].usedTimes++;const Ce=Q[C.__cacheKey];Ce!==void 0&&(Q[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(E)),C.__cacheKey=q,C.__webglTexture=Q[q].texture}return B}function rt(C,E,B){return Math.floor(Math.floor(C/B)/E)}function Qe(C,E,B,X){const q=C.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,B,X,E.data);else{q.sort((re,ve)=>re.start-ve.start);let Ce=0;for(let re=1;re<q.length;re++){const ve=q[Ce],Ne=q[re],Pe=ve.start+ve.count,ge=rt(Ne.start,E.width,4),Ge=rt(ve.start,E.width,4);Ne.start<=Pe+1&&ge===Ge&&rt(Ne.start+Ne.count-1,E.width,4)===ge?ve.count=Math.max(ve.count,Ne.start+Ne.count-ve.start):(++Ce,q[Ce]=Ne)}q.length=Ce+1;const he=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let re=0,ve=q.length;re<ve;re++){const Ne=q[re],Pe=Math.floor(Ne.start/4),ge=Math.ceil(Ne.count/4),Ge=Pe%E.width,U=Math.floor(Pe/E.width),le=ge,fe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Ge,U,le,fe,B,X,E.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Y(C,E,B){let X=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(X=i.TEXTURE_3D);const Q=Je(C,E),q=E.source;t.bindTexture(X,C.__webglTexture,i.TEXTURE0+B);const Ce=n.get(q);if(q.version!==Ce.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);const he=nt.getPrimaries(nt.workingColorSpace),we=E.colorSpace===Fn?null:nt.getPrimaries(E.colorSpace),Ae=E.colorSpace===Fn||he===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let re=m(E.image,!1,s.maxTextureSize);re=ke(E,re);const ve=r.convert(E.format,E.colorSpace),Ne=r.convert(E.type);let Pe=x(E.internalFormat,ve,Ne,E.colorSpace,E.isVideoTexture);He(X,E);let ge;const Ge=E.mipmaps,U=E.isVideoTexture!==!0,le=Ce.__version===void 0||Q===!0,fe=q.dataReady,be=T(E,re);if(E.isDepthTexture)Pe=M(E.format===fs,E.type),le&&(U?t.texStorage2D(i.TEXTURE_2D,1,Pe,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Pe,re.width,re.height,0,ve,Ne,null));else if(E.isDataTexture)if(Ge.length>0){U&&le&&t.texStorage2D(i.TEXTURE_2D,be,Pe,Ge[0].width,Ge[0].height);for(let oe=0,J=Ge.length;oe<J;oe++)ge=Ge[oe],U?fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ge.width,ge.height,ve,Ne,ge.data):t.texImage2D(i.TEXTURE_2D,oe,Pe,ge.width,ge.height,0,ve,Ne,ge.data);E.generateMipmaps=!1}else U?(le&&t.texStorage2D(i.TEXTURE_2D,be,Pe,re.width,re.height),fe&&Qe(E,re,ve,Ne)):t.texImage2D(i.TEXTURE_2D,0,Pe,re.width,re.height,0,ve,Ne,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){U&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Pe,Ge[0].width,Ge[0].height,re.depth);for(let oe=0,J=Ge.length;oe<J;oe++)if(ge=Ge[oe],E.format!==on)if(ve!==null)if(U){if(fe)if(E.layerUpdates.size>0){const Re=_l(ge.width,ge.height,E.format,E.type);for(const Ve of E.layerUpdates){const ft=ge.data.subarray(Ve*Re/ge.data.BYTES_PER_ELEMENT,(Ve+1)*Re/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ve,ge.width,ge.height,1,ve,ft)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,ge.width,ge.height,re.depth,ve,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Pe,ge.width,ge.height,re.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,ge.width,ge.height,re.depth,ve,Ne,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Pe,ge.width,ge.height,re.depth,0,ve,Ne,ge.data)}else{U&&le&&t.texStorage2D(i.TEXTURE_2D,be,Pe,Ge[0].width,Ge[0].height);for(let oe=0,J=Ge.length;oe<J;oe++)ge=Ge[oe],E.format!==on?ve!==null?U?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,ge.width,ge.height,ve,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Pe,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ge.width,ge.height,ve,Ne,ge.data):t.texImage2D(i.TEXTURE_2D,oe,Pe,ge.width,ge.height,0,ve,Ne,ge.data)}else if(E.isDataArrayTexture)if(U){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Pe,re.width,re.height,re.depth),fe)if(E.layerUpdates.size>0){const oe=_l(re.width,re.height,E.format,E.type);for(const J of E.layerUpdates){const Re=re.data.subarray(J*oe/re.data.BYTES_PER_ELEMENT,(J+1)*oe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,re.width,re.height,1,ve,Ne,Re)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ve,Ne,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,re.width,re.height,re.depth,0,ve,Ne,re.data);else if(E.isData3DTexture)U?(le&&t.texStorage3D(i.TEXTURE_3D,be,Pe,re.width,re.height,re.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ve,Ne,re.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,re.width,re.height,re.depth,0,ve,Ne,re.data);else if(E.isFramebufferTexture){if(le)if(U)t.texStorage2D(i.TEXTURE_2D,be,Pe,re.width,re.height);else{let oe=re.width,J=re.height;for(let Re=0;Re<be;Re++)t.texImage2D(i.TEXTURE_2D,Re,Pe,oe,J,0,ve,Ne,null),oe>>=1,J>>=1}}else if(Ge.length>0){if(U&&le){const oe=ze(Ge[0]);t.texStorage2D(i.TEXTURE_2D,be,Pe,oe.width,oe.height)}for(let oe=0,J=Ge.length;oe<J;oe++)ge=Ge[oe],U?fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ve,Ne,ge):t.texImage2D(i.TEXTURE_2D,oe,Pe,ve,Ne,ge);E.generateMipmaps=!1}else if(U){if(le){const oe=ze(re);t.texStorage2D(i.TEXTURE_2D,be,Pe,oe.width,oe.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ne,re)}else t.texImage2D(i.TEXTURE_2D,0,Pe,ve,Ne,re);d(E)&&h(X),Ce.__version=q.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function te(C,E,B){if(E.image.length!==6)return;const X=Je(C,E),Q=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);const q=n.get(Q);if(Q.version!==q.__version||X===!0){t.activeTexture(i.TEXTURE0+B);const Ce=nt.getPrimaries(nt.workingColorSpace),he=E.colorSpace===Fn?null:nt.getPrimaries(E.colorSpace),we=E.colorSpace===Fn||Ce===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Ae=E.isCompressedTexture||E.image[0].isCompressedTexture,re=E.image[0]&&E.image[0].isDataTexture,ve=[];for(let J=0;J<6;J++)!Ae&&!re?ve[J]=m(E.image[J],!0,s.maxCubemapSize):ve[J]=re?E.image[J].image:E.image[J],ve[J]=ke(E,ve[J]);const Ne=ve[0],Pe=r.convert(E.format,E.colorSpace),ge=r.convert(E.type),Ge=x(E.internalFormat,Pe,ge,E.colorSpace),U=E.isVideoTexture!==!0,le=q.__version===void 0||X===!0,fe=Q.dataReady;let be=T(E,Ne);He(i.TEXTURE_CUBE_MAP,E);let oe;if(Ae){U&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Ge,Ne.width,Ne.height);for(let J=0;J<6;J++){oe=ve[J].mipmaps;for(let Re=0;Re<oe.length;Re++){const Ve=oe[Re];E.format!==on?Pe!==null?U?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,0,0,Ve.width,Ve.height,Pe,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,Ge,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,0,0,Ve.width,Ve.height,Pe,ge,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,Ge,Ve.width,Ve.height,0,Pe,ge,Ve.data)}}}else{if(oe=E.mipmaps,U&&le){oe.length>0&&be++;const J=ze(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Ge,J.width,J.height)}for(let J=0;J<6;J++)if(re){U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ve[J].width,ve[J].height,Pe,ge,ve[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ge,ve[J].width,ve[J].height,0,Pe,ge,ve[J].data);for(let Re=0;Re<oe.length;Re++){const ft=oe[Re].image[J].image;U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,0,0,ft.width,ft.height,Pe,ge,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,Ge,ft.width,ft.height,0,Pe,ge,ft.data)}}else{U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pe,ge,ve[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ge,Pe,ge,ve[J]);for(let Re=0;Re<oe.length;Re++){const Ve=oe[Re];U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,0,0,Pe,ge,Ve.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,Ge,Pe,ge,Ve.image[J])}}}d(E)&&h(i.TEXTURE_CUBE_MAP),q.__version=Q.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ye(C,E,B,X,Q,q){const Ce=r.convert(B.format,B.colorSpace),he=r.convert(B.type),we=x(B.internalFormat,Ce,he,B.colorSpace),Ae=n.get(E),re=n.get(B);if(re.__renderTarget=E,!Ae.__hasExternalTextures){const ve=Math.max(1,E.width>>q),Ne=Math.max(1,E.height>>q);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,q,we,ve,Ne,E.depth,0,Ce,he,null):t.texImage2D(Q,q,we,ve,Ne,0,Ce,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),se(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,Q,re.__webglTexture,0,ue(E)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,Q,re.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(C,E,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){const X=E.depthTexture,Q=X&&X.isDepthTexture?X.type:null,q=M(E.stencilBuffer,Q),Ce=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=ue(E);se(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,q,E.width,E.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,C)}else{const X=E.textures;for(let Q=0;Q<X.length;Q++){const q=X[Q],Ce=r.convert(q.format,q.colorSpace),he=r.convert(q.type),we=x(q.internalFormat,Ce,he,q.colorSpace),Ae=ue(E);B&&se(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,we,E.width,E.height):se(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,we,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,we,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=n.get(E.depthTexture);X.__renderTarget=E,(!X.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);const Q=X.__webglTexture,q=ue(E);if(E.depthTexture.format===ds)se(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(E.depthTexture.format===fs)se(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ke(C){const E=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const X=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),X){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,X.removeEventListener("dispose",Q)};X.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=X}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const X=C.texture.mipmaps;X&&X.length>0?Te(E.__webglFramebuffer[0],C):Te(E.__webglFramebuffer,C)}else if(B){E.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[X]),E.__webglDepthbuffer[X]===void 0)E.__webglDepthbuffer[X]=i.createRenderbuffer(),Le(E.__webglDepthbuffer[X],C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}else{const X=C.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Le(E.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(C,E,B){const X=n.get(C);E!==void 0&&ye(X.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ke(C)}function L(C){const E=C.texture,B=n.get(C),X=n.get(E);C.addEventListener("dispose",A);const Q=C.textures,q=C.isWebGLCubeRenderTarget===!0,Ce=Q.length>1;if(Ce||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=E.version,o.memory.textures++),q){B.__webglFramebuffer=[];for(let he=0;he<6;he++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[he]=[];for(let we=0;we<E.mipmaps.length;we++)B.__webglFramebuffer[he][we]=i.createFramebuffer()}else B.__webglFramebuffer[he]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let he=0;he<E.mipmaps.length;he++)B.__webglFramebuffer[he]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let he=0,we=Q.length;he<we;he++){const Ae=n.get(Q[he]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&se(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let he=0;he<Q.length;he++){const we=Q[he];B.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[he]);const Ae=r.convert(we.format,we.colorSpace),re=r.convert(we.type),ve=x(we.internalFormat,Ae,re,we.colorSpace,C.isXRRenderTarget===!0),Ne=ue(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,ve,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,B.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),He(i.TEXTURE_CUBE_MAP,E);for(let he=0;he<6;he++)if(E.mipmaps&&E.mipmaps.length>0)for(let we=0;we<E.mipmaps.length;we++)ye(B.__webglFramebuffer[he][we],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,we);else ye(B.__webglFramebuffer[he],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);d(E)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let he=0,we=Q.length;he<we;he++){const Ae=Q[he],re=n.get(Ae);let ve=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ve=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,re.__webglTexture),He(ve,Ae),ye(B.__webglFramebuffer,C,Ae,i.COLOR_ATTACHMENT0+he,ve,0),d(Ae)&&h(ve)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(he=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,X.__webglTexture),He(he,E),E.mipmaps&&E.mipmaps.length>0)for(let we=0;we<E.mipmaps.length;we++)ye(B.__webglFramebuffer[we],C,E,i.COLOR_ATTACHMENT0,he,we);else ye(B.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,he,0);d(E)&&h(he),t.unbindTexture()}C.depthBuffer&&Ke(C)}function ee(C){const E=C.textures;for(let B=0,X=E.length;B<X;B++){const Q=E[B];if(d(Q)){const q=v(C),Ce=n.get(Q).__webglTexture;t.bindTexture(q,Ce),h(q),t.unbindTexture()}}}const j=[],K=[];function Z(C){if(C.samples>0){if(se(C)===!1){const E=C.textures,B=C.width,X=C.height;let Q=i.COLOR_BUFFER_BIT;const q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(C),he=E.length>1;if(he)for(let Ae=0;Ae<E.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const we=C.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<E.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const re=n.get(E[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,B,X,0,0,B,X,Q,i.NEAREST),l===!0&&(j.length=0,K.length=0,j.push(i.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(j.push(q),K.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Ae=0;Ae<E.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const re=n.get(E[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ue(C){return Math.min(s.maxSamples,C.samples)}function se(C){const E=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function de(C){const E=o.render.frame;p.get(C)!==E&&(p.set(C,E),C.update())}function ke(C,E){const B=C.colorSpace,X=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==ki&&B!==Fn&&(nt.getTransfer(B)===at?(X!==on||Q!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function ze(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=F,this.setTexture2D=z,this.setTexture2DArray=W,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=dt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=se}function P0(i,e){function t(n,s=Fn){let r;const o=nt.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===ca)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===la)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===vs)return i.HALF_FLOAT;if(n===nc)return i.ALPHA;if(n===ic)return i.RGB;if(n===on)return i.RGBA;if(n===ds)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===ua)return i.RED_INTEGER;if(n===rc)return i.RG;if(n===da)return i.RG_INTEGER;if(n===fa)return i.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===rr)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ao||n===Ro||n===Co||n===Po)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Do||n===Lo||n===Io)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Do||n===Lo)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Io)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uo||n===Fo||n===No||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===$o)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===No)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ko)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ho)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Go)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===Zo||n===Ko)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yo)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jo||n===Jo||n===Qo||n===ea)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const D0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L0=`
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

}`;class I0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new yc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new kn({vertexShader:D0,fragmentShader:L0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ne(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class U0 extends ai{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,p=null,f=null,u=null,g=null,_=null;const m=typeof XRWebGLBinding<"u",d=new I0,h={},v=t.getContextAttributes();let x=null,M=null;const T=[],b=[],A=new ie;let w=null;const S=new tn;S.viewport=new bt;const y=new tn;y.viewport=new bt;const D=[S,y],F=new Ju;let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=T[Y];return te===void 0&&(te=new Yr,T[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=T[Y];return te===void 0&&(te=new Yr,T[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=T[Y];return te===void 0&&(te=new Yr,T[Y]=te),te.getHandSpace()};function z(Y){const te=b.indexOf(Y.inputSource);if(te===-1)return;const ye=T[te];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,c||o),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<T.length;Y++){const te=b[Y];te!==null&&(b[Y]=null,T[Y].disconnect(te))}I=null,k=null,d.reset();for(const Y in h)delete h[Y];e.setRenderTarget(x),g=null,u=null,f=null,s=null,M=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Le=null,Te=null;v.depth&&(Te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=v.stencil?fs:ds,Le=v.stencil?us:ni);const Ke={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new si(u.textureWidth,u.textureHeight,{format:on,type:pn,depthTexture:new Mc(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new si(g.framebufferWidth,g.framebufferHeight,{format:on,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function $(Y){for(let te=0;te<Y.removed.length;te++){const ye=Y.removed[te],Le=b.indexOf(ye);Le>=0&&(b[Le]=null,T[Le].disconnect(ye))}for(let te=0;te<Y.added.length;te++){const ye=Y.added[te];let Le=b.indexOf(ye);if(Le===-1){for(let Ke=0;Ke<T.length;Ke++)if(Ke>=b.length){b.push(ye),Le=Ke;break}else if(b[Ke]===null){b[Ke]=ye,Le=Ke;break}if(Le===-1)break}const Te=T[Le];Te&&Te.connect(ye)}}const G=new P,ce=new P;function pe(Y,te,ye){G.setFromMatrixPosition(te.matrixWorld),ce.setFromMatrixPosition(ye.matrixWorld);const Le=G.distanceTo(ce),Te=te.projectionMatrix.elements,Ke=ye.projectionMatrix.elements,dt=Te[14]/(Te[10]-1),L=Te[14]/(Te[10]+1),ee=(Te[9]+1)/Te[5],j=(Te[9]-1)/Te[5],K=(Te[8]-1)/Te[0],Z=(Ke[8]+1)/Ke[0],ue=dt*K,se=dt*Z,de=Le/(-K+Z),ke=de*-K;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ke),Y.translateZ(de),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Te[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const ze=dt+de,C=L+de,E=ue-ke,B=se+(Le-ke),X=ee*L/C*ze,Q=j*L/C*ze;Y.projectionMatrix.makePerspective(E,B,X,Q,ze,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Se(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let te=Y.near,ye=Y.far;d.texture!==null&&(d.depthNear>0&&(te=d.depthNear),d.depthFar>0&&(ye=d.depthFar)),F.near=y.near=S.near=te,F.far=y.far=S.far=ye,(I!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,k=F.far),F.layers.mask=Y.layers.mask|6,S.layers.mask=F.layers.mask&3,y.layers.mask=F.layers.mask&5;const Le=Y.parent,Te=F.cameras;Se(F,Le);for(let Ke=0;Ke<Te.length;Ke++)Se(Te[Ke],Le);Te.length===2?pe(F,S,y):F.projectionMatrix.copy(S.projectionMatrix),He(Y,F,Le)};function He(Y,te,ye){ye===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=na*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(F)},this.getCameraTexture=function(Y){return h[Y]};let Je=null;function rt(Y,te){if(p=te.getViewerPose(c||o),_=te,p!==null){const ye=p.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let Le=!1;ye.length!==F.cameras.length&&(F.cameras.length=0,Le=!0);for(let L=0;L<ye.length;L++){const ee=ye[L];let j=null;if(g!==null)j=g.getViewport(ee);else{const Z=f.getViewSubImage(u,ee);j=Z.viewport,L===0&&(e.setRenderTargetTextures(M,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(M))}let K=D[L];K===void 0&&(K=new tn,K.layers.enable(L),K.viewport=new bt,D[L]=K),K.matrix.fromArray(ee.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(ee.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(j.x,j.y,j.width,j.height),L===0&&(F.matrix.copy(K.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Le===!0&&F.cameras.push(K)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=n.getBinding();const L=f.getDepthInformation(ye[0]);L&&L.isValid&&L.texture&&d.init(L,s.renderState)}if(Te&&Te.includes("camera-access")&&m){e.state.unbindTexture(),f=n.getBinding();for(let L=0;L<ye.length;L++){const ee=ye[L].camera;if(ee){let j=h[ee];j||(j=new yc,h[ee]=j);const K=f.getCameraImage(ee);j.sourceTexture=K}}}}for(let ye=0;ye<T.length;ye++){const Le=b[ye],Te=T[ye];Le!==null&&Te!==void 0&&Te.update(Le,te,c||o)}Je&&Je(Y,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),_=null}const Qe=new Fc;Qe.setAnimationLoop(rt),this.setAnimationLoop=function(Y){Je=Y},this.dispose=function(){}}}const Yn=new mn,F0=new vt;function N0(i,e){function t(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function n(d,h){h.color.getRGB(d.fogColor.value,pc(i)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function s(d,h,v,x,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(d,h):h.isMeshToonMaterial?(r(d,h),f(d,h)):h.isMeshPhongMaterial?(r(d,h),p(d,h)):h.isMeshStandardMaterial?(r(d,h),u(d,h),h.isMeshPhysicalMaterial&&g(d,h,M)):h.isMeshMatcapMaterial?(r(d,h),_(d,h)):h.isMeshDepthMaterial?r(d,h):h.isMeshDistanceMaterial?(r(d,h),m(d,h)):h.isMeshNormalMaterial?r(d,h):h.isLineBasicMaterial?(o(d,h),h.isLineDashedMaterial&&a(d,h)):h.isPointsMaterial?l(d,h,v,x):h.isSpriteMaterial?c(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,t(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===qt&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,t(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===qt&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,t(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,t(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);const v=e.get(h),x=v.envMap,M=v.envMapRotation;x&&(d.envMap.value=x,Yn.copy(M),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),d.envMapRotation.value.setFromMatrix4(F0.makeRotationFromEuler(Yn)),d.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,d.aoMapTransform))}function o(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform))}function a(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function l(d,h,v,x){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*v,d.scale.value=x*.5,h.map&&(d.map.value=h.map,t(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function c(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function p(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function f(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function u(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function g(d,h,v){d.ior.value=h.ior,h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===qt&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,h){h.matcap&&(d.matcap.value=h.matcap)}function m(d,h){const v=e.get(h).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function O0(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const M=x.program;n.uniformBlockBinding(v,M)}function c(v,x){let M=s[v.id];M===void 0&&(_(v),M=p(v),s[v.id]=M,v.addEventListener("dispose",d));const T=x.program;n.updateUBOMapping(v,T);const b=e.render.frame;r[v.id]!==b&&(u(v),r[v.id]=b)}function p(v){const x=f();v.__bindingPointIndex=x;const M=i.createBuffer(),T=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const x=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,A=M.length;b<A;b++){const w=Array.isArray(M[b])?M[b]:[M[b]];for(let S=0,y=w.length;S<y;S++){const D=w[S];if(g(D,b,S,T)===!0){const F=D.__offset,I=Array.isArray(D.value)?D.value:[D.value];let k=0;for(let z=0;z<I.length;z++){const W=I[z],$=m(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,F+k,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,k),k+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(v,x,M,T){const b=v.value,A=x+"_"+M;if(T[A]===void 0)return typeof b=="number"||typeof b=="boolean"?T[A]=b:T[A]=b.clone(),!0;{const w=T[A];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return T[A]=b,!0}else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function _(v){const x=v.uniforms;let M=0;const T=16;for(let A=0,w=x.length;A<w;A++){const S=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,D=S.length;y<D;y++){const F=S[y],I=Array.isArray(F.value)?F.value:[F.value];for(let k=0,z=I.length;k<z;k++){const W=I[k],$=m(W),G=M%T,ce=G%$.boundary,pe=G+ce;M+=ce,pe!==0&&T-pe<$.storage&&(M+=T-pe),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=$.storage}}}const b=M%T;return b>0&&(M+=T-b),v.__size=M,v.__cache={},this}function m(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function d(v){const x=v.target;x.removeEventListener("dispose",d);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function h(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}class B0{constructor(e={}){const{canvas:t=Bh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const _=new Uint32Array(4),m=new Int32Array(4);let d=null,h=null;const v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let T=!1;this._outputColorSpace=Xt;let b=0,A=0,w=null,S=-1,y=null;const D=new bt,F=new bt;let I=null;const k=new Xe(0);let z=0,W=t.width,$=t.height,G=1,ce=null,pe=null;const Se=new bt(0,0,W,$),He=new bt(0,0,W,$);let Je=!1;const rt=new ga;let Qe=!1,Y=!1;const te=new vt,ye=new P,Le=new bt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function dt(){return w===null?G:1}let L=n;function ee(R,N){return t.getContext(R,N)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${aa}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",oe,!1),L===null){const N="webgl2";if(L=ee(N,R),L===null)throw ee(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let j,K,Z,ue,se,de,ke,ze,C,E,B,X,Q,q,Ce,he,we,Ae,re,ve,Ne,Pe,ge,Ge;function U(){j=new Yp(L),j.init(),Pe=new P0(L,j),K=new Vp(L,j,e,Pe),Z=new R0(L,j),K.reversedDepthBuffer&&u&&Z.buffers.depth.setReversed(!0),ue=new jp(L),se=new m0,de=new C0(L,j,Z,se,K,Pe,ue),ke=new Gp(M),ze=new $p(M),C=new nd(L),ge=new zp(L,C),E=new Zp(L,C,ue,ge),B=new Qp(L,E,C,ue),re=new Jp(L,K,de),he=new Hp(se),X=new p0(M,ke,ze,j,K,ge,he),Q=new N0(M,se),q=new _0,Ce=new b0(j),Ae=new Bp(M,ke,ze,Z,B,g,l),we=new w0(M,B,K),Ge=new O0(L,ue,K,Z),ve=new kp(L,j,ue),Ne=new Kp(L,j,ue),ue.programs=X.programs,M.capabilities=K,M.extensions=j,M.properties=se,M.renderLists=q,M.shadowMap=we,M.state=Z,M.info=ue}U();const le=new U0(M,L);this.xr=le,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=j.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=j.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(W,$,!1))},this.getSize=function(R){return R.set(W,$)},this.setSize=function(R,N,V=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,$=N,t.width=Math.floor(R*G),t.height=Math.floor(N*G),V===!0&&(t.style.width=R+"px",t.style.height=N+"px"),this.setViewport(0,0,R,N)},this.getDrawingBufferSize=function(R){return R.set(W*G,$*G).floor()},this.setDrawingBufferSize=function(R,N,V){W=R,$=N,G=V,t.width=Math.floor(R*V),t.height=Math.floor(N*V),this.setViewport(0,0,R,N)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(Se)},this.setViewport=function(R,N,V,H){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,N,V,H),Z.viewport(D.copy(Se).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(He)},this.setScissor=function(R,N,V,H){R.isVector4?He.set(R.x,R.y,R.z,R.w):He.set(R,N,V,H),Z.scissor(F.copy(He).multiplyScalar(G).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(R){Z.setScissorTest(Je=R)},this.setOpaqueSort=function(R){ce=R},this.setTransparentSort=function(R){pe=R},this.getClearColor=function(R){return R.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(R=!0,N=!0,V=!0){let H=0;if(R){let O=!1;if(w!==null){const ae=w.texture.format;O=ae===fa||ae===da||ae===ua}if(O){const ae=w.texture.type,_e=ae===pn||ae===ni||ae===hs||ae===us||ae===ca||ae===ha,Ee=Ae.getClearColor(),xe=Ae.getClearAlpha(),Fe=Ee.r,Be=Ee.g,Ie=Ee.b;_e?(_[0]=Fe,_[1]=Be,_[2]=Ie,_[3]=xe,L.clearBufferuiv(L.COLOR,0,_)):(m[0]=Fe,m[1]=Be,m[2]=Ie,m[3]=xe,L.clearBufferiv(L.COLOR,0,m))}else H|=L.COLOR_BUFFER_BIT}N&&(H|=L.DEPTH_BUFFER_BIT),V&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Ae.dispose(),q.dispose(),Ce.dispose(),se.dispose(),ke.dispose(),ze.dispose(),B.dispose(),ge.dispose(),Ge.dispose(),X.dispose(),le.dispose(),le.removeEventListener("sessionstart",cn),le.removeEventListener("sessionend",Aa),Vn.stop()};function fe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=ue.autoReset,N=we.enabled,V=we.autoUpdate,H=we.needsUpdate,O=we.type;U(),ue.autoReset=R,we.enabled=N,we.autoUpdate=V,we.needsUpdate=H,we.type=O}function oe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function J(R){const N=R.target;N.removeEventListener("dispose",J),Re(N)}function Re(R){Ve(R),se.remove(R)}function Ve(R){const N=se.get(R).programs;N!==void 0&&(N.forEach(function(V){X.releaseProgram(V)}),R.isShaderMaterial&&X.releaseShaderCache(R))}this.renderBufferDirect=function(R,N,V,H,O,ae){N===null&&(N=Te);const _e=O.isMesh&&O.matrixWorld.determinant()<0,Ee=Wc(R,N,V,H,O);Z.setMaterial(H,_e);let xe=V.index,Fe=1;if(H.wireframe===!0){if(xe=E.getWireframeAttribute(V),xe===void 0)return;Fe=2}const Be=V.drawRange,Ie=V.attributes.position;let je=Be.start*Fe,ot=(Be.start+Be.count)*Fe;ae!==null&&(je=Math.max(je,ae.start*Fe),ot=Math.min(ot,(ae.start+ae.count)*Fe)),xe!==null?(je=Math.max(je,0),ot=Math.min(ot,xe.count)):Ie!=null&&(je=Math.max(je,0),ot=Math.min(ot,Ie.count));const St=ot-je;if(St<0||St===1/0)return;ge.setup(O,H,Ee,V,xe);let _t,ut=ve;if(xe!==null&&(_t=C.get(xe),ut=Ne,ut.setIndex(_t)),O.isMesh)H.wireframe===!0?(Z.setLineWidth(H.wireframeLinewidth*dt()),ut.setMode(L.LINES)):ut.setMode(L.TRIANGLES);else if(O.isLine){let Ue=H.linewidth;Ue===void 0&&(Ue=1),Z.setLineWidth(Ue*dt()),O.isLineSegments?ut.setMode(L.LINES):O.isLineLoop?ut.setMode(L.LINE_LOOP):ut.setMode(L.LINE_STRIP)}else O.isPoints?ut.setMode(L.POINTS):O.isSprite&&ut.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))ut.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ue=O._multiDrawStarts,xt=O._multiDrawCounts,tt=O._multiDrawCount,$t=xe?C.get(xe).bytesPerElement:1,di=se.get(H).currentProgram.getUniforms();for(let Yt=0;Yt<tt;Yt++)di.setValue(L,"_gl_DrawID",Yt),ut.render(Ue[Yt]/$t,xt[Yt])}else if(O.isInstancedMesh)ut.renderInstances(je,St,O.count);else if(V.isInstancedBufferGeometry){const Ue=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,xt=Math.min(V.instanceCount,Ue);ut.renderInstances(je,St,xt)}else ut.render(je,St)};function ft(R,N,V){R.transparent===!0&&R.side===Lt&&R.forceSinglePass===!1?(R.side=qt,R.needsUpdate=!0,Ss(R,N,V),R.side=zn,R.needsUpdate=!0,Ss(R,N,V),R.side=Lt):Ss(R,N,V)}this.compile=function(R,N,V=null){V===null&&(V=R),h=Ce.get(V),h.init(N),x.push(h),V.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(h.pushLight(O),O.castShadow&&h.pushShadow(O))}),R!==V&&R.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(h.pushLight(O),O.castShadow&&h.pushShadow(O))}),h.setupLights();const H=new Set;return R.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ae=O.material;if(ae)if(Array.isArray(ae))for(let _e=0;_e<ae.length;_e++){const Ee=ae[_e];ft(Ee,V,O),H.add(Ee)}else ft(ae,V,O),H.add(ae)}),h=x.pop(),H},this.compileAsync=function(R,N,V=null){const H=this.compile(R,N,V);return new Promise(O=>{function ae(){if(H.forEach(function(_e){se.get(_e).currentProgram.isReady()&&H.delete(_e)}),H.size===0){O(R);return}setTimeout(ae,10)}j.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let st=null;function _n(R){st&&st(R)}function cn(){Vn.stop()}function Aa(){Vn.start()}const Vn=new Fc;Vn.setAnimationLoop(_n),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(R){st=R,le.setAnimationLoop(R),R===null?Vn.stop():Vn.start()},le.addEventListener("sessionstart",cn),le.addEventListener("sessionend",Aa),this.render=function(R,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,N,w),h=Ce.get(R,x.length),h.init(N),x.push(h),te.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),rt.setFromProjectionMatrix(te,fn,N.reversedDepth),Y=this.localClippingEnabled,Qe=he.init(this.clippingPlanes,Y),d=q.get(R,v.length),d.init(),v.push(d),le.enabled===!0&&le.isPresenting===!0){const ae=M.xr.getDepthSensingMesh();ae!==null&&Er(ae,N,-1/0,M.sortObjects)}Er(R,N,0,M.sortObjects),d.finish(),M.sortObjects===!0&&d.sort(ce,pe),Ke=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ke&&Ae.addToRenderList(d,R),this.info.render.frame++,Qe===!0&&he.beginShadows();const V=h.state.shadowsArray;we.render(V,R,N),Qe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=d.opaque,O=d.transmissive;if(h.setupLights(),N.isArrayCamera){const ae=N.cameras;if(O.length>0)for(let _e=0,Ee=ae.length;_e<Ee;_e++){const xe=ae[_e];Ca(H,O,R,xe)}Ke&&Ae.render(R);for(let _e=0,Ee=ae.length;_e<Ee;_e++){const xe=ae[_e];Ra(d,R,xe,xe.viewport)}}else O.length>0&&Ca(H,O,R,N),Ke&&Ae.render(R),Ra(d,R,N);w!==null&&A===0&&(de.updateMultisampleRenderTarget(w),de.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(M,R,N),ge.resetDefaultState(),S=-1,y=null,x.pop(),x.length>0?(h=x[x.length-1],Qe===!0&&he.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,v.pop(),v.length>0?d=v[v.length-1]:d=null};function Er(R,N,V,H){if(R.visible===!1)return;if(R.layers.test(N.layers)){if(R.isGroup)V=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(N);else if(R.isLight)h.pushLight(R),R.castShadow&&h.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||rt.intersectsSprite(R)){H&&Le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(te);const _e=B.update(R),Ee=R.material;Ee.visible&&d.push(R,_e,Ee,V,Le.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||rt.intersectsObject(R))){const _e=B.update(R),Ee=R.material;if(H&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Le.copy(R.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Le.copy(_e.boundingSphere.center)),Le.applyMatrix4(R.matrixWorld).applyMatrix4(te)),Array.isArray(Ee)){const xe=_e.groups;for(let Fe=0,Be=xe.length;Fe<Be;Fe++){const Ie=xe[Fe],je=Ee[Ie.materialIndex];je&&je.visible&&d.push(R,_e,je,V,Le.z,Ie)}}else Ee.visible&&d.push(R,_e,Ee,V,Le.z,null)}}const ae=R.children;for(let _e=0,Ee=ae.length;_e<Ee;_e++)Er(ae[_e],N,V,H)}function Ra(R,N,V,H){const O=R.opaque,ae=R.transmissive,_e=R.transparent;h.setupLightsView(V),Qe===!0&&he.setGlobalState(M.clippingPlanes,V),H&&Z.viewport(D.copy(H)),O.length>0&&ys(O,N,V),ae.length>0&&ys(ae,N,V),_e.length>0&&ys(_e,N,V),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Ca(R,N,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[H.id]===void 0&&(h.state.transmissionRenderTarget[H.id]=new si(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?vs:pn,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const ae=h.state.transmissionRenderTarget[H.id],_e=H.viewport||D;ae.setSize(_e.z*M.transmissionResolutionScale,_e.w*M.transmissionResolutionScale);const Ee=M.getRenderTarget(),xe=M.getActiveCubeFace(),Fe=M.getActiveMipmapLevel();M.setRenderTarget(ae),M.getClearColor(k),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),Ke&&Ae.render(V);const Be=M.toneMapping;M.toneMapping=Bn;const Ie=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),h.setupLightsView(H),Qe===!0&&he.setGlobalState(M.clippingPlanes,H),ys(R,V,H),de.updateMultisampleRenderTarget(ae),de.updateRenderTargetMipmap(ae),j.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let ot=0,St=N.length;ot<St;ot++){const _t=N[ot],ut=_t.object,Ue=_t.geometry,xt=_t.material,tt=_t.group;if(xt.side===Lt&&ut.layers.test(H.layers)){const $t=xt.side;xt.side=qt,xt.needsUpdate=!0,Pa(ut,V,H,Ue,xt,tt),xt.side=$t,xt.needsUpdate=!0,je=!0}}je===!0&&(de.updateMultisampleRenderTarget(ae),de.updateRenderTargetMipmap(ae))}M.setRenderTarget(Ee,xe,Fe),M.setClearColor(k,z),Ie!==void 0&&(H.viewport=Ie),M.toneMapping=Be}function ys(R,N,V){const H=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ae=R.length;O<ae;O++){const _e=R[O],Ee=_e.object,xe=_e.geometry,Fe=_e.group;let Be=_e.material;Be.allowOverride===!0&&H!==null&&(Be=H),Ee.layers.test(V.layers)&&Pa(Ee,N,V,xe,Be,Fe)}}function Pa(R,N,V,H,O,ae){R.onBeforeRender(M,N,V,H,O,ae),R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),O.onBeforeRender(M,N,V,H,R,ae),O.transparent===!0&&O.side===Lt&&O.forceSinglePass===!1?(O.side=qt,O.needsUpdate=!0,M.renderBufferDirect(V,N,H,O,R,ae),O.side=zn,O.needsUpdate=!0,M.renderBufferDirect(V,N,H,O,R,ae),O.side=Lt):M.renderBufferDirect(V,N,H,O,R,ae),R.onAfterRender(M,N,V,H,O,ae)}function Ss(R,N,V){N.isScene!==!0&&(N=Te);const H=se.get(R),O=h.state.lights,ae=h.state.shadowsArray,_e=O.state.version,Ee=X.getParameters(R,O.state,ae,N,V),xe=X.getProgramCacheKey(Ee);let Fe=H.programs;H.environment=R.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(R.isMeshStandardMaterial?ze:ke).get(R.envMap||H.environment),H.envMapRotation=H.environment!==null&&R.envMap===null?N.environmentRotation:R.envMapRotation,Fe===void 0&&(R.addEventListener("dispose",J),Fe=new Map,H.programs=Fe);let Be=Fe.get(xe);if(Be!==void 0){if(H.currentProgram===Be&&H.lightsStateVersion===_e)return La(R,Ee),Be}else Ee.uniforms=X.getUniforms(R),R.onBeforeCompile(Ee,M),Be=X.acquireProgram(Ee,xe),Fe.set(xe,Be),H.uniforms=Ee.uniforms;const Ie=H.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ie.clippingPlanes=he.uniform),La(R,Ee),H.needsLights=qc(R),H.lightsStateVersion=_e,H.needsLights&&(Ie.ambientLightColor.value=O.state.ambient,Ie.lightProbe.value=O.state.probe,Ie.directionalLights.value=O.state.directional,Ie.directionalLightShadows.value=O.state.directionalShadow,Ie.spotLights.value=O.state.spot,Ie.spotLightShadows.value=O.state.spotShadow,Ie.rectAreaLights.value=O.state.rectArea,Ie.ltc_1.value=O.state.rectAreaLTC1,Ie.ltc_2.value=O.state.rectAreaLTC2,Ie.pointLights.value=O.state.point,Ie.pointLightShadows.value=O.state.pointShadow,Ie.hemisphereLights.value=O.state.hemi,Ie.directionalShadowMap.value=O.state.directionalShadowMap,Ie.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ie.spotShadowMap.value=O.state.spotShadowMap,Ie.spotLightMatrix.value=O.state.spotLightMatrix,Ie.spotLightMap.value=O.state.spotLightMap,Ie.pointShadowMap.value=O.state.pointShadowMap,Ie.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Be,H.uniformsList=null,Be}function Da(R){if(R.uniformsList===null){const N=R.currentProgram.getUniforms();R.uniformsList=or.seqWithValue(N.seq,R.uniforms)}return R.uniformsList}function La(R,N){const V=se.get(R);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Wc(R,N,V,H,O){N.isScene!==!0&&(N=Te),de.resetTextureUnits();const ae=N.fog,_e=H.isMeshStandardMaterial?N.environment:null,Ee=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ki,xe=(H.isMeshStandardMaterial?ze:ke).get(H.envMap||_e),Fe=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Be=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!V.morphAttributes.position,je=!!V.morphAttributes.normal,ot=!!V.morphAttributes.color;let St=Bn;H.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(St=M.toneMapping);const _t=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=_t!==void 0?_t.length:0,Ue=se.get(H),xt=h.state.lights;if(Qe===!0&&(Y===!0||R!==y)){const Nt=R===y&&H.id===S;he.setState(H,R,Nt)}let tt=!1;H.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==xt.state.version||Ue.outputColorSpace!==Ee||O.isBatchedMesh&&Ue.batching===!1||!O.isBatchedMesh&&Ue.batching===!0||O.isBatchedMesh&&Ue.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ue.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ue.instancing===!1||!O.isInstancedMesh&&Ue.instancing===!0||O.isSkinnedMesh&&Ue.skinning===!1||!O.isSkinnedMesh&&Ue.skinning===!0||O.isInstancedMesh&&Ue.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ue.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ue.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ue.instancingMorph===!1&&O.morphTexture!==null||Ue.envMap!==xe||H.fog===!0&&Ue.fog!==ae||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==he.numPlanes||Ue.numIntersection!==he.numIntersection)||Ue.vertexAlphas!==Fe||Ue.vertexTangents!==Be||Ue.morphTargets!==Ie||Ue.morphNormals!==je||Ue.morphColors!==ot||Ue.toneMapping!==St||Ue.morphTargetsCount!==ut)&&(tt=!0):(tt=!0,Ue.__version=H.version);let $t=Ue.currentProgram;tt===!0&&($t=Ss(H,N,O));let di=!1,Yt=!1,$i=!1;const Mt=$t.getUniforms(),Jt=Ue.uniforms;if(Z.useProgram($t.program)&&(di=!0,Yt=!0,$i=!0),H.id!==S&&(S=H.id,Yt=!0),di||y!==R){Z.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Mt.setValue(L,"projectionMatrix",R.projectionMatrix),Mt.setValue(L,"viewMatrix",R.matrixWorldInverse);const Gt=Mt.map.cameraPosition;Gt!==void 0&&Gt.setValue(L,ye.setFromMatrixPosition(R.matrixWorld)),K.logarithmicDepthBuffer&&Mt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Mt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,Yt=!0,$i=!0)}if(O.isSkinnedMesh){Mt.setOptional(L,O,"bindMatrix"),Mt.setOptional(L,O,"bindMatrixInverse");const Nt=O.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),Mt.setValue(L,"boneTexture",Nt.boneTexture,de))}O.isBatchedMesh&&(Mt.setOptional(L,O,"batchingTexture"),Mt.setValue(L,"batchingTexture",O._matricesTexture,de),Mt.setOptional(L,O,"batchingIdTexture"),Mt.setValue(L,"batchingIdTexture",O._indirectTexture,de),Mt.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Mt.setValue(L,"batchingColorTexture",O._colorsTexture,de));const Qt=V.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&re.update(O,V,$t),(Yt||Ue.receiveShadow!==O.receiveShadow)&&(Ue.receiveShadow=O.receiveShadow,Mt.setValue(L,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Jt.envMap.value=xe,Jt.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Jt.envMapIntensity.value=N.environmentIntensity),Yt&&(Mt.setValue(L,"toneMappingExposure",M.toneMappingExposure),Ue.needsLights&&Xc(Jt,$i),ae&&H.fog===!0&&Q.refreshFogUniforms(Jt,ae),Q.refreshMaterialUniforms(Jt,H,G,$,h.state.transmissionRenderTarget[R.id]),or.upload(L,Da(Ue),Jt,de)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(or.upload(L,Da(Ue),Jt,de),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Mt.setValue(L,"center",O.center),Mt.setValue(L,"modelViewMatrix",O.modelViewMatrix),Mt.setValue(L,"normalMatrix",O.normalMatrix),Mt.setValue(L,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Nt=H.uniformsGroups;for(let Gt=0,Tr=Nt.length;Gt<Tr;Gt++){const Hn=Nt[Gt];Ge.update(Hn,$t),Ge.bind(Hn,$t)}}return $t}function Xc(R,N){R.ambientLightColor.needsUpdate=N,R.lightProbe.needsUpdate=N,R.directionalLights.needsUpdate=N,R.directionalLightShadows.needsUpdate=N,R.pointLights.needsUpdate=N,R.pointLightShadows.needsUpdate=N,R.spotLights.needsUpdate=N,R.spotLightShadows.needsUpdate=N,R.rectAreaLights.needsUpdate=N,R.hemisphereLights.needsUpdate=N}function qc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,N,V){const H=se.get(R);H.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),se.get(R.texture).__webglTexture=N,se.get(R.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,N){const V=se.get(R);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};const $c=L.createFramebuffer();this.setRenderTarget=function(R,N=0,V=0){w=R,b=N,A=V;let H=!0,O=null,ae=!1,_e=!1;if(R){const xe=se.get(R);if(xe.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(L.FRAMEBUFFER,null),H=!1;else if(xe.__webglFramebuffer===void 0)de.setupRenderTarget(R);else if(xe.__hasExternalTextures)de.rebindTextures(R,se.get(R.texture).__webglTexture,se.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ie=R.depthTexture;if(xe.__boundDepthTexture!==Ie){if(Ie!==null&&se.has(Ie)&&(R.width!==Ie.image.width||R.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(R)}}const Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(_e=!0);const Be=se.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Be[N])?O=Be[N][V]:O=Be[N],ae=!0):R.samples>0&&de.useMultisampledRTT(R)===!1?O=se.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?O=Be[V]:O=Be,D.copy(R.viewport),F.copy(R.scissor),I=R.scissorTest}else D.copy(Se).multiplyScalar(G).floor(),F.copy(He).multiplyScalar(G).floor(),I=Je;if(V!==0&&(O=$c),Z.bindFramebuffer(L.FRAMEBUFFER,O)&&H&&Z.drawBuffers(R,O),Z.viewport(D),Z.scissor(F),Z.setScissorTest(I),ae){const xe=se.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,V)}else if(_e){const xe=N;for(let Fe=0;Fe<R.textures.length;Fe++){const Be=se.get(R.textures[Fe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,V,xe)}}else if(R!==null&&V!==0){const xe=se.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(R,N,V,H,O,ae,_e,Ee=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(xe=xe[_e]),xe){Z.bindFramebuffer(L.FRAMEBUFFER,xe);try{const Fe=R.textures[Ee],Be=Fe.format,Ie=Fe.type;if(!K.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=R.width-H&&V>=0&&V<=R.height-O&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ee),L.readPixels(N,V,H,O,Pe.convert(Be),Pe.convert(Ie),ae))}finally{const Fe=w!==null?se.get(w).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,N,V,H,O,ae,_e,Ee=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(xe=xe[_e]),xe)if(N>=0&&N<=R.width-H&&V>=0&&V<=R.height-O){Z.bindFramebuffer(L.FRAMEBUFFER,xe);const Fe=R.textures[Ee],Be=Fe.format,Ie=Fe.type;if(!K.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const je=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.bufferData(L.PIXEL_PACK_BUFFER,ae.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ee),L.readPixels(N,V,H,O,Pe.convert(Be),Pe.convert(Ie),0);const ot=w!==null?se.get(w).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,ot);const St=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await zh(L,St,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ae),L.deleteBuffer(je),L.deleteSync(St),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,N=null,V=0){const H=Math.pow(2,-V),O=Math.floor(R.image.width*H),ae=Math.floor(R.image.height*H),_e=N!==null?N.x:0,Ee=N!==null?N.y:0;de.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,_e,Ee,O,ae),Z.unbindTexture()};const Yc=L.createFramebuffer(),Zc=L.createFramebuffer();this.copyTextureToTexture=function(R,N,V=null,H=null,O=0,ae=null){ae===null&&(O!==0?(ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=O,O=0):ae=0);let _e,Ee,xe,Fe,Be,Ie,je,ot,St;const _t=R.isCompressedTexture?R.mipmaps[ae]:R.image;if(V!==null)_e=V.max.x-V.min.x,Ee=V.max.y-V.min.y,xe=V.isBox3?V.max.z-V.min.z:1,Fe=V.min.x,Be=V.min.y,Ie=V.isBox3?V.min.z:0;else{const Qt=Math.pow(2,-O);_e=Math.floor(_t.width*Qt),Ee=Math.floor(_t.height*Qt),R.isDataArrayTexture?xe=_t.depth:R.isData3DTexture?xe=Math.floor(_t.depth*Qt):xe=1,Fe=0,Be=0,Ie=0}H!==null?(je=H.x,ot=H.y,St=H.z):(je=0,ot=0,St=0);const ut=Pe.convert(N.format),Ue=Pe.convert(N.type);let xt;N.isData3DTexture?(de.setTexture3D(N,0),xt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(de.setTexture2DArray(N,0),xt=L.TEXTURE_2D_ARRAY):(de.setTexture2D(N,0),xt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const tt=L.getParameter(L.UNPACK_ROW_LENGTH),$t=L.getParameter(L.UNPACK_IMAGE_HEIGHT),di=L.getParameter(L.UNPACK_SKIP_PIXELS),Yt=L.getParameter(L.UNPACK_SKIP_ROWS),$i=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,_t.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_t.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Fe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Be),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ie);const Mt=R.isDataArrayTexture||R.isData3DTexture,Jt=N.isDataArrayTexture||N.isData3DTexture;if(R.isDepthTexture){const Qt=se.get(R),Nt=se.get(N),Gt=se.get(Qt.__renderTarget),Tr=se.get(Nt.__renderTarget);Z.bindFramebuffer(L.READ_FRAMEBUFFER,Gt.__webglFramebuffer),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,Tr.__webglFramebuffer);for(let Hn=0;Hn<xe;Hn++)Mt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,se.get(R).__webglTexture,O,Ie+Hn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,se.get(N).__webglTexture,ae,St+Hn)),L.blitFramebuffer(Fe,Be,_e,Ee,je,ot,_e,Ee,L.DEPTH_BUFFER_BIT,L.NEAREST);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||R.isRenderTargetTexture||se.has(R)){const Qt=se.get(R),Nt=se.get(N);Z.bindFramebuffer(L.READ_FRAMEBUFFER,Yc),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,Zc);for(let Gt=0;Gt<xe;Gt++)Mt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qt.__webglTexture,O,Ie+Gt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qt.__webglTexture,O),Jt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nt.__webglTexture,ae,St+Gt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Nt.__webglTexture,ae),O!==0?L.blitFramebuffer(Fe,Be,_e,Ee,je,ot,_e,Ee,L.COLOR_BUFFER_BIT,L.NEAREST):Jt?L.copyTexSubImage3D(xt,ae,je,ot,St+Gt,Fe,Be,_e,Ee):L.copyTexSubImage2D(xt,ae,je,ot,Fe,Be,_e,Ee);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Jt?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(xt,ae,je,ot,St,_e,Ee,xe,ut,Ue,_t.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(xt,ae,je,ot,St,_e,Ee,xe,ut,_t.data):L.texSubImage3D(xt,ae,je,ot,St,_e,Ee,xe,ut,Ue,_t):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ae,je,ot,_e,Ee,ut,Ue,_t.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ae,je,ot,_t.width,_t.height,ut,_t.data):L.texSubImage2D(L.TEXTURE_2D,ae,je,ot,_e,Ee,ut,Ue,_t);L.pixelStorei(L.UNPACK_ROW_LENGTH,tt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$t),L.pixelStorei(L.UNPACK_SKIP_PIXELS,di),L.pixelStorei(L.UNPACK_SKIP_ROWS,Yt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,$i),ae===0&&N.generateMipmaps&&L.generateMipmap(xt),Z.unbindTexture()},this.initRenderTarget=function(R){se.get(R).__webglFramebuffer===void 0&&de.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?de.setTextureCube(R,0):R.isData3DTexture?de.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?de.setTexture2DArray(R,0):de.setTexture2D(R,0),Z.unbindTexture()},this.resetState=function(){b=0,A=0,w=null,Z.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const Vl={type:"change"},Sa={type:"start"},kc={type:"end"},tr=new ma,Hl=new Un,z0=Math.cos(70*Oh.DEG2RAD),Tt=new P,Wt=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},co=1e-6;class k0 extends ed{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:Di.ROTATE,TWO:Di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new ii,this._lastTargetPosition=new P,this._quat=new ii().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gl,this._sphericalDelta=new gl,this._scale=1,this._panOffset=new P,this._rotateStart=new ie,this._rotateEnd=new ie,this._rotateDelta=new ie,this._panStart=new ie,this._panEnd=new ie,this._panDelta=new ie,this._dollyStart=new ie,this._dollyEnd=new ie,this._dollyDelta=new ie,this._dollyDirection=new P,this._mouse=new ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=H0.bind(this),this._onPointerDown=V0.bind(this),this._onPointerUp=G0.bind(this),this._onContextMenu=K0.bind(this),this._onMouseWheel=q0.bind(this),this._onKeyDown=$0.bind(this),this._onTouchStart=Y0.bind(this),this._onTouchMove=Z0.bind(this),this._onMouseDown=W0.bind(this),this._onMouseMove=X0.bind(this),this._interceptControlDown=j0.bind(this),this._interceptControlUp=J0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Vl),this.update(),this.state=ct.NONE}update(e=null){const t=this.object.position;Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Wt:n>Math.PI&&(n-=Wt),s<-Math.PI?s+=Wt:s>Math.PI&&(s-=Wt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Tt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(tr.origin.copy(this.object.position),tr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tr.direction))<z0?this.object.lookAt(this.target):(Hl.setFromNormalAndCoplanarPoint(this.object.up,this.target),tr.intersectPlane(Hl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>co||8*(1-this._lastQuaternion.dot(this.object.quaternion))>co||this._lastTargetPosition.distanceToSquared(this.target)>co?(this.dispatchEvent(Vl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Wt/60*this.autoRotateSpeed*e:Wt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){this.screenSpacePanning===!0?Tt.setFromMatrixColumn(t,1):(Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt)),Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Tt.copy(s).sub(this.target);let r=Tt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Wt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Wt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Wt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ie,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function V0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function H0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function G0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kc),this.state=ct.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function W0(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ct.DOLLY;break;case Ui.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ct.ROTATE}break;case Ui.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Sa)}function X0(i){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function q0(i){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(i.preventDefault(),this.dispatchEvent(Sa),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(kc))}function $0(i){this.enabled!==!1&&this._handleKeyDown(i)}function Y0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Di.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ct.TOUCH_ROTATE;break;case Di.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case Di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ct.TOUCH_DOLLY_PAN;break;case Di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Sa)}function Z0(i){switch(this._trackPointer(i),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ct.NONE}}function K0(i){this.enabled!==!1&&i.preventDefault()}function j0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function J0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Q0(i){const e=new ra(i),t=new _c;t.background=new Xe("#274863");const n=new Ht({color:"#ffffff",side:Lt}),s=new Ht({color:"#8fd3ff",side:Lt}),r=new ne(new An(14,14),n);r.position.set(0,8,0),r.rotation.x=Math.PI/2,t.add(r);const o=new ne(new An(16,8),s);o.position.set(0,2,10),t.add(o);const a=new ne(new An(12,8),n);a.position.set(10,3,0),a.rotation.y=-Math.PI/2,t.add(a);const l=e.fromScene(t,.04);return e.dispose(),l.texture}function et(i,e=[3.8,3.1,5.5],t=[0,1.2,0]){i.innerHTML="";const n=new _c;n.background=new Xe("#10263a");const s=new tn(45,1,.1,120);s.position.set(...e);const r=new B0({antialias:!0,powerPreference:"high-performance"});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.shadowMap.enabled=!0,r.outputColorSpace=Xt,r.toneMapping=Kl,r.toneMappingExposure=1.15;const o=Q0(r);n.environment=o,n.environmentIntensity=1.1,i.appendChild(r.domElement);const a=new k0(s,r.domElement);a.enableDamping=!0,a.target.set(...t),a.minDistance=1.5,a.maxDistance=25,n.add(new Zu(15398655,2835288,2.2));const l=new ml(16777215,3.2);l.position.set(5,8,6),l.castShadow=!0,n.add(l);const c=new ml(10148095,1.2);c.position.set(-6,4,-5),n.add(c);const p=new ne(new An(30,30),new Me({color:"#263e50",roughness:.85}));p.rotation.x=-Math.PI/2,p.position.y=-.22,p.receiveShadow=!0,n.add(p);const f=new Qu(16,32,6522268,3494504);f.position.y=-.21,n.add(f);function u(){const d=i.clientWidth,h=i.clientHeight;!d||!h||(s.aspect=d/h,s.updateProjectionMatrix(),r.setSize(d,h,!1))}function g(){s.position.set(...e),a.target.set(...t),a.update()}function _(){a.update(),r.render(n,s)}function m(){a.dispose(),o.dispose(),n.traverse(d=>{d.geometry&&d.geometry.dispose(),d.material&&(Array.isArray(d.material)?d.material.forEach(h=>h.dispose()):d.material.dispose())}),r.dispose(),i.innerHTML=""}return u(),{scene:n,camera:s,renderer:r,orbit:a,resize:u,resetView:g,render:_,dispose:m}}function De(i,e="#ffffff",t=.75){const n=document.createElement("canvas");n.width=160,n.height=64;const s=n.getContext("2d");s.fillStyle="rgba(10, 28, 45, 0.78)",s.beginPath(),s.roundRect(8,8,144,48,10),s.fill(),s.strokeStyle=e,s.lineWidth=3,s.stroke(),s.fillStyle=e,s.font="bold 28px Arial",s.textAlign="center",s.textBaseline="middle",s.fillText(i,80,33);const r=new mu(n);r.colorSpace=Xt;const o=new vc({map:r,transparent:!0,depthTest:!1}),a=new uu(o);return a.scale.set(t*1.6,t*.65,1),a.renderOrder=20,a}function Gl(i,e,t=.05){const n=new ht,s=Math.max(.2,Math.abs(e)),r=e>=0?1:-1,o=new Me({color:i,metalness:.25,roughness:.3}),a=new ne(new gt(t,t,s*.78,14),o);a.position.y=r*s*.39,n.add(a);const l=new ne(new ci(t*2.6,s*.28,14),o);return l.position.y=r*s*.9,r<0&&(l.rotation.z=Math.PI),n.add(l),n}const eg={id:"pendulum",unit:"Unit 1 · Mechanics",title:"Simple Pendulum",apparatus:"Pendulum apparatus",mode:"3D",description:"Determine acceleration due to gravity with 3D labels, 2D arc schematic, and live θ(t) plot.",formulas:["T = 2π √(L / g)","g = 4π²L / T²"],controls:[{id:"L",label:"String length (L)",min:.4,max:1.6,step:.01,value:1,unit:" m",decimals:2},{id:"deg",label:"Release angle (θ)",min:5,max:45,step:1,value:20,unit:"°",decimals:0},{id:"g",label:"Gravity (g)",min:1,max:20,step:.01,value:9.81,unit:" m/s²",decimals:2},{id:"damp",label:"Damping",min:0,max:.2,step:.001,value:.02,unit:"",decimals:3}],mount({scene3dMount:i}){const e=et(i,[3.8,3.1,5.5],[0,1.2,0]),t=new Me({color:"#b8c4ce",metalness:.85,roughness:.22}),n=new Me({color:"#344653",metalness:.8,roughness:.3}),s=new Me({color:"#d69b32",metalness:.85,roughness:.2}),r=new ne(new Ze(2,.18,1),n);r.position.set(0,-.1,0),e.scene.add(r);const o=new ne(new gt(.065,.065,2.35,24),t);o.position.set(0,1.15,0),e.scene.add(o);const a=new ne(new Ze(1.75,.12,.16),n);a.position.set(0,2.35,0),e.scene.add(a);const l=new ht;l.position.set(0,2.28,.28),e.scene.add(l),l.add(new ne(new Dt(.085,24,16),s));const c=De("O (Pivot)","#ffd166",.45);c.position.set(0,.32,.2),l.add(c);const p=new ht;l.add(p);const f=new ne(new gt(.012,.012,1,12),t);p.add(f);const u=new ne(new Dt(.14,32,24),t);p.add(u);const g=De("Bob (m)","#69d5f5",.45);p.add(g);let _={L:1,deg:20,g:9.81,damp:.02},m=20*Math.PI/180,d=0,h=0,v=m,x=null,M=null,T=null,b=[],A=0;function w(){const I=Math.max(.05,_.L-.14);f.scale.y=I,f.position.y=-I/2,u.position.set(0,-_.L,0),g.position.set(0,-_.L-.34,.2)}function S(){b=[]}function y(I=_){_={...I},m=_.deg*Math.PI/180,d=0,h=0,v=m,x=null,M=null,T=null,A=0,w(),p.rotation.z=m,S()}function D(I){const k=-(_.g/_.L)*Math.sin(m)-_.damp*d;d+=k*I,m+=d*I,h+=I,v>0&&m<=0&&d<0&&(x!==null&&(M=h-x,T=4*Math.PI*Math.PI*_.L/(M*M)),x=h),v=m,h-A>=.05&&(b.push({time:h,value:m*180/Math.PI}),b.length>500&&b.shift(),A=h),p.rotation.z=m}function F(I,k,z){const W=k*.5,$=32,G=Math.min(z-68,_.L*105),ce=W+Math.sin(m)*G,pe=$+Math.cos(m)*G;I.strokeStyle="#6da4c9",I.setLineDash([4,4]),I.beginPath(),I.moveTo(W,$),I.lineTo(W,$+G+16),I.stroke(),I.setLineDash([]),I.strokeStyle="#ffd166",I.lineWidth=2.4,I.beginPath(),I.moveTo(W,$),I.lineTo(ce,pe),I.stroke(),I.fillStyle="#69d5f5",I.beginPath(),I.arc(ce,pe,10,0,Math.PI*2),I.fill(),I.fillStyle="#d8f1ff",I.font="bold 11px Arial",I.fillText("O",W-4,$-10),I.fillText(`L=${_.L.toFixed(2)}m`,(W+ce)*.5+8,($+pe)*.5),I.fillText(`θ=${(m*180/Math.PI).toFixed(1)}°`,ce+14,pe+4)}return y(_),{reset:y,step:D,render:e.render,render2d:F,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>({time:h,series:b,range:[-45,45],metrics:[{label:"Time",value:`${h.toFixed(2)} s`},{label:"Period (T)",value:M?`${M.toFixed(3)} s`:"-- s"},{label:"Frequency",value:M?`${(1/M).toFixed(3)} Hz`:"-- Hz"},{label:"Calculated g",value:T?`${T.toFixed(3)} m/s²`:"Pending"}],meta:[["Lab","Simple Pendulum"],["L (m)",_.L],["g (m/s²)",_.g]]})}}},tg={id:"projectile",unit:"Unit 1 · Mechanics",title:"Projectile Motion",apparatus:"3D launch trajectory",mode:"3D",description:"Explore range (R), maximum height (H), and trajectory with 3D & 2D labels.",formulas:["R = u² sin(2θ) / g","H = u² sin²(θ) / (2g)"],controls:[{id:"u",label:"Initial speed (u)",min:5,max:30,step:.5,value:18,unit:" m/s",decimals:1},{id:"angle",label:"Launch angle (θ)",min:10,max:80,step:1,value:45,unit:"°",decimals:0},{id:"g",label:"Gravity (g)",min:1.6,max:20,step:.1,value:9.81,unit:" m/s²",decimals:2}],mount({scene3dMount:i}){const e=et(i,[9,6,14],[6,1.5,0]),t=new ne(new Dt(.32,24,16),new Me({color:"#ff9d2e",metalness:.4,roughness:.3}));e.scene.add(t);const n=De("O (u, θ)","#ffd166",.85);n.position.set(0,.9,.4),e.scene.add(n);const s=De("H_max","#45d18b",.85);e.scene.add(s);const r=De("R","#69d5f5",.85);e.scene.add(r);let o=null,a={u:18,angle:45,g:9.81},l=0,c=[];function p(){o&&e.scene.remove(o);const m=a.angle*Math.PI/180,d=2*a.u*Math.sin(m)/a.g,h=[];for(let M=0;M<=60;M++){const T=M/60*d,b=a.u*Math.cos(m)*T,A=Math.max(0,a.u*Math.sin(m)*T-.5*a.g*T*T);h.push(new P(b*.35,A*.35,0))}o=new Ft(new it().setFromPoints(h),new wt({color:"#69d5f5"})),e.scene.add(o);const v=a.u*Math.cos(m)*d,x=a.u*a.u*Math.sin(m)**2/(2*a.g);s.position.set(v*.175,x*.35+.8,.4),r.position.set(v*.35,.5,.4)}function f(){c=[]}function u(m=a){a={...m},l=0,t.position.set(0,0,0),p(),f()}function g(m){const d=a.angle*Math.PI/180,h=2*a.u*Math.sin(d)/a.g;l=Math.min(l+m,h);const v=a.u*Math.cos(d)*l,x=Math.max(0,a.u*Math.sin(d)*l-.5*a.g*l*l);t.position.set(v*.35,x*.35,0),c.push({time:l,value:x}),c.length>500&&c.shift()}function _(m,d,h){const v=a.angle*Math.PI/180,x=2*a.u*Math.sin(v)/a.g,M=Math.max(1,a.u*Math.cos(v)*x),T=Math.max(1,a.u*a.u*Math.sin(v)**2/(2*a.g));m.strokeStyle="#6da4c9",m.beginPath(),m.moveTo(24,h-28),m.lineTo(d-18,h-28),m.stroke(),m.strokeStyle="#69d5f5",m.lineWidth=2.2,m.beginPath();for(let b=0;b<=50;b++){const A=b/50*x,w=24+a.u*Math.cos(v)*A/M*(d-48),S=h-28-(a.u*Math.sin(v)*A-.5*a.g*A*A)/T*(h-68);b===0?m.moveTo(w,S):m.lineTo(w,S)}m.stroke(),m.fillStyle="#ffd166",m.font="bold 11px Arial",m.fillText("O",18,h-12),m.fillStyle="#45d18b",m.fillText(`H=${T.toFixed(1)}m`,d*.5-18,22),m.fillStyle="#69d5f5",m.fillText(`R=${M.toFixed(1)}m`,d-64,h-12)}return u(a),{reset:u,step:g,render:e.render,render2d:_,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const m=a.angle*Math.PI/180,d=a.u*a.u*Math.sin(2*m)/a.g,h=a.u*a.u*Math.sin(m)**2/(2*a.g);return{time:l,series:c,range:[0,Math.max(10,h*1.2)],metrics:[{label:"Time",value:`${l.toFixed(2)} s`},{label:"Range (R)",value:`${d.toFixed(2)} m`},{label:"Max height (H)",value:`${h.toFixed(2)} m`},{label:"Speed",value:`${a.u.toFixed(1)} m/s`}],meta:[["Lab","Projectile 3D"],["Range (m)",d.toFixed(2)]]}}}}};function ho(i,e,t){const n=new ht,s=Math.max(.05,e.length()),r=e.clone().normalize(),o=new ne(new gt(.055,.055,s*.82,14),new Me({color:t,metalness:.25,roughness:.3}));o.position.copy(i).addScaledVector(r,s*.41),o.quaternion.setFromUnitVectors(new P(0,1,0),r),n.add(o);const a=new ne(new ci(.15,s*.24,14),new Me({color:t,metalness:.25,roughness:.3}));return a.position.copy(i).addScaledVector(r,s*.92),a.quaternion.setFromUnitVectors(new P(0,1,0),r),n.add(a),n}const ng={id:"vectors-3d",unit:"Unit 1 · Mechanics",title:"3D Vector Addition",apparatus:"3D coordinate vector rig",mode:"3D",description:"Parallelogram & triangle law of vectors in 3D with A, B, R labels, 2D view, and live |R| plot.",formulas:["R = √(A² + B² + 2AB cos θ)","tan α = (B sin θ) / (A + B cos θ)"],controls:[{id:"A",label:"Magnitude |A|",min:1,max:5,step:.1,value:3.2,unit:" N",decimals:1},{id:"B",label:"Magnitude |B|",min:1,max:5,step:.1,value:2.4,unit:" N",decimals:1},{id:"deg",label:"Angle (θ)",min:0,max:180,step:1,value:60,unit:"°",decimals:0}],mount({scene3dMount:i}){const e=et(i,[4.5,4.2,8.2],[1.6,.9,0]);let t=null,n={A:3.2,B:2.4,deg:60},s=4.6,r=[];function o(){const u=n.deg*Math.PI/180,g=new P(n.A,0,0),_=new P(n.B*Math.cos(u),n.B*Math.sin(u),0),m=g.clone().add(_);return{vecA:g,vecB:_,vecR:m,magR:m.length()}}function a(){r=[]}function l(){t&&e.scene.remove(t),t=new ht;const u=new P(0,.1,0),{vecA:g,vecB:_,vecR:m}=o();t.add(ho(u,g,16765286)),t.add(ho(u,_,6936053)),t.add(ho(u,m,4575627));const d=new Ft(new it().setFromPoints([u.clone().add(g),u.clone().add(m)]),new wt({color:6936053})),h=new Ft(new it().setFromPoints([u.clone().add(_),u.clone().add(m)]),new wt({color:16765286}));t.add(d,h);const v=De("A","#ffd166",.55);v.position.copy(u).add(g.clone().multiplyScalar(.55)).add(new P(0,-.35,.2));const x=De("B","#69d5f5",.55);x.position.copy(u).add(_.clone().multiplyScalar(.6)).add(new P(-.35,.35,.2));const M=De("R = A+B","#45d18b",.68);M.position.copy(u).add(m).add(new P(.45,.45,.2)),t.add(v,x,M),e.scene.add(t)}function c(u=n){n={...u},s=0,l(),a()}function p(u){s+=u;const{magR:g}=o();r.push({time:s,value:g+.15*Math.sin(s*2.5)}),r.length>500&&r.shift()}function f(u,g,_){const d=_-34,h=Math.min(28,(g-130)/8),{vecA:v,vecB:x,vecR:M}=o(),T=46+v.x*h,b=d-v.y*h,A=46+x.x*h,w=d-x.y*h,S=46+M.x*h,y=d-M.y*h;u.strokeStyle="#ffd166",u.lineWidth=2.5,u.beginPath(),u.moveTo(46,d),u.lineTo(T,b),u.stroke(),u.strokeStyle="#69d5f5",u.beginPath(),u.moveTo(46,d),u.lineTo(A,w),u.stroke(),u.strokeStyle="#45d18b",u.lineWidth=3,u.beginPath(),u.moveTo(46,d),u.lineTo(S,y),u.stroke(),u.setLineDash([4,4]),u.strokeStyle="#9fc5e0",u.lineWidth=1.4,u.beginPath(),u.moveTo(T,b),u.lineTo(S,y),u.moveTo(A,w),u.lineTo(S,y),u.stroke(),u.setLineDash([]),u.font="bold 12px Arial",u.fillStyle="#ffd166",u.fillText("A",T+4,b+14),u.fillStyle="#69d5f5",u.fillText("B",A-16,w-6),u.fillStyle="#45d18b",u.fillText("R",S+6,y-6)}return c(n),{reset:c,step:p,render:e.render,render2d:f,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const{magR:u}=o();return{time:s,series:r,range:[0,10],metrics:[{label:"|A|",value:`${n.A.toFixed(1)} N`},{label:"|B|",value:`${n.B.toFixed(1)} N`},{label:"Resultant |R|",value:`${u.toFixed(2)} N`},{label:"Angle θ",value:`${n.deg}°`}],meta:[["Lab","3D Vector Addition"],["|R|",u.toFixed(2)]]}}}}},ig={id:"friction-3d",unit:"Unit 1 · Mechanics",title:"Inclined Plane & Friction",apparatus:"3D ramp & sliding block",mode:"3D",description:"Study angle of repose, static/kinetic friction, and acceleration on a 3D inclined plane.",formulas:["f_max = μ_s N","a = g (sin θ - μ_k cos θ)"],controls:[{id:"deg",label:"Slope angle (θ)",min:5,max:50,step:1,value:28,unit:"°",decimals:0},{id:"mu",label:"Friction coeff (μ)",min:.05,max:.9,step:.01,value:.35,unit:"",decimals:2},{id:"g",label:"Gravity (g)",min:1.6,max:20,step:.1,value:9.81,unit:" m/s²",decimals:2}],mount({scene3dMount:i}){const e=et(i,[4.6,3.3,7.6],[0,1.3,0]),t=new ht;t.position.set(0,.2,0),e.scene.add(t);const n=5.4,s=new ne(new Ze(n,.18,1.8),new Me({color:"#4f6d85",metalness:.4,roughness:.6}));t.add(s);const r=new ne(new Ze(.95,.55,.95),new Me({color:"#ff9d2e",metalness:.25,roughness:.35}));t.add(r);const o=De("m (Block)","#ffd166",.62);t.add(o);let a={deg:28,mu:.35,g:9.81},l=-1.6,c=0,p=4.6,f=[];function u(){const v=a.deg*Math.PI/180,x=a.g*(Math.sin(v)-a.mu*Math.cos(v));return x>0?x:0}function g(){const v=a.deg*Math.PI/180;t.rotation.z=-v,r.position.set(l,.36,0),o.position.set(l,1.05,.3)}function _(){f=[]}function m(v=a){a={...v},l=-1.6,c=0,p=0,g(),_()}function d(v){const x=u();p+=v,x>0&&l<1.8&&(c+=x*v,l=Math.min(1.8,l+c*v*.25)),f.push({time:p,value:c}),f.length>500&&f.shift(),g()}function h(v,x,M){const T=a.deg*Math.PI/180,b=28,A=M-26,w=Math.min(x-70,230),S=b+Math.cos(T)*w,y=A-Math.sin(T)*w;v.strokeStyle="#6da4c9",v.lineWidth=2,v.beginPath(),v.moveTo(b,A),v.lineTo(S,y),v.lineTo(S,A),v.closePath(),v.stroke();const D=(l+1.6)/3.4,F=b+Math.cos(T)*(w*(.2+.6*D)),I=A-Math.sin(T)*(w*(.2+.6*D));v.fillStyle="#ff9d2e",v.fillRect(F-12,I-14,24,14),v.fillStyle="#d8f1ff",v.font="bold 11px Arial",v.fillText(`θ=${a.deg}°`,b+38,A-8),v.fillText(`v=${c.toFixed(1)}m/s`,F-18,I-20)}return m(a),{reset:m,step:d,render:e.render,render2d:h,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const v=u();return Math.tan(a.deg*Math.PI/180),{time:p,series:f,range:[0,12],metrics:[{label:"Acceleration",value:`${v.toFixed(2)} m/s²`},{label:"Velocity",value:`${c.toFixed(2)} m/s`},{label:"μ (friction)",value:a.mu.toFixed(2)},{label:"State",value:v>0?"Sliding":"At Rest"}],meta:[["Lab","Inclined Plane 3D"],["a",v.toFixed(2)]]}}}}},sg={id:"conical-pendulum-3d",unit:"Unit 1 · Mechanics",title:"Conical Pendulum (3D)",apparatus:"3D central stand, pivot O & circular path",mode:"3D",description:"Central vertical stand at origin, pivot O at top, bob m orbiting cleanly around the stand with Radius r.",formulas:["T = 2π √(L cos θ / g)","v = √(g L sin θ tan θ)"],controls:[{id:"L",label:"String length (L)",min:.8,max:2.2,step:.05,value:1.4,unit:" m",decimals:2},{id:"deg",label:"Semi-vertical angle (θ)",min:15,max:55,step:1,value:32,unit:"°",decimals:0},{id:"g",label:"Gravity (g)",min:1.6,max:20,step:.1,value:9.81,unit:" m/s²",decimals:2}],mount({scene3dMount:i}){const e=et(i,[3.6,3,5.8],[0,1.4,0]),t=2.65,n=new ne(new Ze(1.7,.16,1.2),new Me({color:"#344653",metalness:.8,roughness:.3}));n.position.set(0,-.1,0),e.scene.add(n);const s=new ne(new gt(.05,.05,t,18),new Me({color:"#9fb3c4",metalness:.8,roughness:.25}));s.position.set(0,t/2-.02,0),e.scene.add(s);const r=new ht;r.position.set(0,t,0),e.scene.add(r),r.add(new ne(new Dt(.095,18,12),new Me({color:"#d69b32",metalness:.85,roughness:.2})));const o=De("O","#ffd166",.45);o.position.set(0,.38,.15),r.add(o);const a=new ht;r.add(a);const l=new ne(new gt(.015,.015,1,12),new Me({color:"#f3f9ff",metalness:.35,roughness:.25}));a.add(l);const c=new ne(new gt(.014,.014,1,10),new Ht({color:"#45d18b"}));a.add(c);const p=new ne(new Dt(.16,24,18),new Me({color:"#69d5f5",metalness:.35,roughness:.22}));a.add(p);const f=De("m","#45d18b",.42);a.add(f);const u=De("Radius (r)","#45d18b",.46);a.add(u);const g=De("θ","#ffd166",.38);a.add(g);let _=null,m={L:1.4,deg:32,g:9.81},d=0,h=0,v=[];function x(){const w=m.deg*Math.PI/180;return 2*Math.PI*Math.sqrt(m.L*Math.cos(w)/m.g)}function M(){const w=m.deg*Math.PI/180,S=m.L*Math.sin(w),y=-m.L*Math.cos(w),D=new P(0,0,0),F=new P(S,y,0),I=F.clone().sub(D);l.scale.set(1,I.length(),1),l.position.copy(D).addScaledVector(I,.5),l.quaternion.setFromUnitVectors(new P(0,1,0),I.normalize()),c.scale.set(1,Math.max(.05,S),1),c.position.set(S/2,y,0),c.rotation.z=Math.PI/2,p.position.copy(F),f.position.set(S+.25,y-.32,.15),u.position.set(S*.5,y-.28,.15),g.position.set(S*.22,y*.28,.15),_&&e.scene.remove(_),_=new ne(new hi(Math.max(.05,S),.016,12,64),new Ht({color:"#45d18b"})),_.rotation.x=Math.PI/2,_.position.set(0,t+y,0),e.scene.add(_)}function T(w=m){m={...w},d=0,h=0,v=[],M(),a.rotation.y=d}function b(w){const S=x(),y=2*Math.PI/S;d+=y*w,h+=w,a.rotation.y=d;const D=m.deg*Math.PI/180;v.push({time:h,value:m.L*Math.sin(D)*Math.cos(d)}),v.length>500&&v.shift()}function A(w,S,y){const D=m.deg*Math.PI/180,F=Math.min(S*.32,m.L*Math.sin(D)*85),I=Math.min(y-62,m.L*Math.cos(D)*85),k=S*.5,z=26;w.strokeStyle="#9fb3c4",w.lineWidth=3,w.beginPath(),w.moveTo(k,z),w.lineTo(k,y-18),w.stroke(),w.fillStyle="#344653",w.fillRect(k-48,y-18,96,10),w.strokeStyle="#ffd166",w.lineWidth=2.4,w.beginPath(),w.moveTo(k,z),w.lineTo(k+F,z+I),w.stroke(),w.strokeStyle="#45d18b",w.lineWidth=2,w.beginPath(),w.moveTo(k,z+I),w.lineTo(k+F,z+I),w.stroke(),w.strokeStyle="#45d18b",w.lineWidth=1.6,w.beginPath(),w.ellipse(k,z+I,F,12,0,0,Math.PI*2),w.stroke(),w.fillStyle="#69d5f5",w.beginPath(),w.arc(k+Math.cos(d)*F,z+I+Math.sin(d)*12,8,0,Math.PI*2),w.fill(),w.fillStyle="#d8f1ff",w.font="bold 11px Arial",w.fillText("O",k-4,z-8),w.fillText(`θ=${m.deg}°`,k+10,z+34),w.fillText(`r=${(m.L*Math.sin(D)).toFixed(2)}m`,k+F*.5-12,z+I+26)}return T(m),{reset:T,step:b,render:e.render,render2d:A,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const w=x(),S=m.deg*Math.PI/180,y=m.L*Math.sin(S);return{time:h,series:v,range:[-2,2],metrics:[{label:"Period (T)",value:`${w.toFixed(3)} s`},{label:"Radius (r)",value:`${y.toFixed(2)} m`},{label:"Angular ω",value:`${(2*Math.PI/w).toFixed(2)} rad/s`},{label:"Angle θ",value:`${m.deg}°`}],meta:[["Lab","Conical Pendulum 3D"],["T",w.toFixed(3)]]}}}}},rg={id:"hooke-3d",unit:"Unit 1 · Mechanics",title:"Hooke's Law & Spring (3D)",apparatus:"3D helical spring & hanging mass",mode:"3D",description:"Observe extension (x = mg/k) and oscillation of a 3D spring with labels, 2D schematic, and live plot.",formulas:["F = k x","T = 2π √(m / k)"],controls:[{id:"k",label:"Spring constant (k)",min:10,max:120,step:2,value:45,unit:" N/m",decimals:0},{id:"mass",label:"Hanging mass (m)",min:.2,max:3,step:.1,value:1.2,unit:" kg",decimals:1},{id:"g",label:"Gravity (g)",min:1.6,max:20,step:.1,value:9.81,unit:" m/s²",decimals:2}],mount({scene3dMount:i}){const e=et(i,[3.2,2.2,5.2],[0,1.2,0]),t=2.85,n=new ne(new Ze(1.8,.16,.6),new Me({color:"#344653",metalness:.8,roughness:.3}));n.position.set(0,t,0),e.scene.add(n);let s=null;const r=new ne(new gt(.32,.32,.45,24),new Me({color:"#d69b32",metalness:.85,roughness:.2}));e.scene.add(r);const o=De("mg","#ffd166",.55);e.scene.add(o);let a={k:45,mass:1.2,g:9.81},l=0,c=0,p=4.6,f=[];function u(){return a.mass*a.g/a.k}function g(x){s&&e.scene.remove(s),s=new ht;const M=10,T=[];for(let w=0;w<=M*12;w++){const S=w/(M*12),y=S*M*Math.PI*2;T.push(new P(Math.cos(y)*.22,t-S*x,Math.sin(y)*.22))}const b=new xr(T),A=new ne(new Ms(b,110,.032,8,!1),new Me({color:"#cfe8ff",metalness:.85,roughness:.2}));s.add(A),e.scene.add(s)}function _(){f=[]}function m(){const x=u(),M=Math.max(.6,1.1+(x+l)*2.2);g(M),r.position.set(0,t-M-.22,0),o.position.set(.75,t-M-.22,.2)}function d(x=a){a={...x},l=.12,c=0,p=0,m(),_()}function h(x){const T=-(a.k/a.mass)*l-.25*c;c+=T*x,l+=c*x,p+=x;const b=u()+l;f.push({time:p,value:b}),f.length>500&&f.shift(),m()}function v(x,M,T){const b=u(),A=M*.5,w=22,S=Math.min(T-68,45+(b+l)*140);x.strokeStyle="#6da4c9",x.lineWidth=3,x.beginPath(),x.moveTo(A-50,w),x.lineTo(A+50,w),x.stroke(),x.strokeStyle="#69d5f5",x.lineWidth=2,x.beginPath(),x.moveTo(A,w);for(let y=1;y<=8;y++)x.lineTo(A+(y%2===0?-16:16),w+y/8*S);x.lineTo(A,w+S),x.stroke(),x.fillStyle="#ffd166",x.fillRect(A-18,w+S,36,22),x.fillStyle="#d8f1ff",x.font="bold 11px Arial",x.fillText(`x=${(b+l).toFixed(2)} m`,A+28,w+S+15)}return d(a),{reset:d,step:h,render:e.render,render2d:v,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const x=u(),M=2*Math.PI*Math.sqrt(a.mass/a.k);return{time:p,series:f,range:[0,1.5],metrics:[{label:"Eq. Extension",value:`${x.toFixed(3)} m`},{label:"Force (mg)",value:`${(a.mass*a.g).toFixed(2)} N`},{label:"Period (T)",value:`${M.toFixed(3)} s`},{label:"Spring k",value:`${a.k} N/m`}],meta:[["Lab","Hooke's Law 3D"],["x_eq",x.toFixed(3)]]}}}}},og={id:"flywheel-3d",unit:"Unit 1 · Mechanics",title:"Flywheel & Inertia (3D)",apparatus:"3D rotating disc, axle & radial markers",mode:"3D",description:"Explore moment of inertia (I = ½ m R²), torque (τ = Iα), and angular momentum (L = Iω).",formulas:["I = ½ m R²","τ = I α","L = I ω"],controls:[{id:"mass",label:"Disc mass (m)",min:1,max:12,step:.5,value:4,unit:" kg",decimals:1},{id:"R",label:"Radius (R)",min:.4,max:1.6,step:.1,value:1,unit:" m",decimals:1},{id:"torque",label:"Torque (τ)",min:.5,max:15,step:.5,value:5,unit:" N·m",decimals:1}],mount({scene3dMount:i}){const e=et(i,[3.2,2.6,5.8],[0,1,0]),t=new ne(new gt(.11,.11,2.8,20),new Me({color:"#9fb3c4",metalness:.85,roughness:.25}));t.position.set(0,1,0),e.scene.add(t);const n=new ht;n.position.set(0,1,0),e.scene.add(n);const s=new ne(new gt(1,1,.28,36),new Me({color:"#344653",metalness:.75,roughness:.3}));n.add(s);const r=new ne(new Ze(2.05,.31,.14),new Me({color:"#ffd166",metalness:.5,roughness:.3}));n.add(r);let o=De("I = 2.00","#45d18b",.52);o.position.set(0,2.6,.2),e.scene.add(o);let a={mass:4,R:1,torque:5},l=0,c=0,p=0,f=[];function u(){return .5*a.mass*a.R*a.R}function g(v){v&&(e.scene.remove(v),v.material?.map?.dispose(),v.material?.dispose())}function _(){s.scale.set(a.R,1,a.R),r.scale.set(a.R,1,1);const v=u();g(o),o=De(`I = ${v.toFixed(2)}`,"#45d18b",.52),o.position.set(0,1+a.R+.55,.2),e.scene.add(o)}function m(v=a){a={...v},l=0,c=0,p=0,f=[],n.rotation.y=0,_()}function d(v){p+=v;const x=a.torque/Math.max(.05,u());l=Math.min(18,l+x*v*.45),c+=l*v,n.rotation.y=c,f.push({time:p,value:l}),f.length>500&&f.shift()}function h(v,x,M){const T=u(),b=x*.5,A=M*.54,w=Math.min(b,A)-22;v.strokeStyle="#69d5f5",v.lineWidth=2.4,v.beginPath(),v.arc(b,A,w,0,Math.PI*2),v.stroke(),v.strokeStyle="#ffd166",v.lineWidth=3,v.beginPath(),v.moveTo(b-Math.cos(c)*w,A-Math.sin(c)*w),v.lineTo(b+Math.cos(c)*w,A+Math.sin(c)*w),v.stroke(),v.fillStyle="#d8f1ff",v.font="bold 11px Arial",v.fillText(`I=${T.toFixed(2)} kg·m² · ω=${l.toFixed(1)} rad/s`,14,22)}return m(a),{reset:m,step:d,render:e.render,render2d:h,resize:e.resize,resetView:e.resetView,dispose:()=>{g(o),e.dispose()},getTelemetry:()=>{const v=u();return{time:p,series:f,range:[-5,22],metrics:[{label:"Inertia I",value:`${v.toFixed(2)} kg·m²`},{label:"Omega ω",value:`${l.toFixed(1)} rad/s`},{label:"Torque τ",value:`${a.torque.toFixed(1)} N·m`},{label:"Momentum L",value:`${(v*l).toFixed(1)} J·s`}],meta:[["Lab","Flywheel 3D"],["I",v.toFixed(2)]]}}}}},ag={id:"banking-3d",unit:"Unit 1 · Mechanics",title:"Banking of Roads (3D)",apparatus:"3D banked track, vehicle block & orbit ring",mode:"3D",description:"Explore optimal banking angle (tan θ = v² / rg) and centripetal force in 3D and 2D.",formulas:["tan θ = v² / (r g)","F_c = m v² / r"],controls:[{id:"v",label:"Speed (v)",min:5,max:35,step:1,value:18,unit:" m/s",decimals:0},{id:"r",label:"Curve radius (r)",min:20,max:120,step:5,value:60,unit:" m",decimals:0},{id:"theta",label:"Bank angle (θ)",min:2,max:40,step:1,value:28,unit:"°",decimals:0}],mount({scene3dMount:i}){const e=et(i,[4.2,3,6.6],[0,1,0]),t=new ht;t.position.set(0,.9,0),e.scene.add(t);const n=new ne(new Ze(3.4,.16,2.2),new Me({color:"#344653",metalness:.4,roughness:.65}));t.add(n);const s=new ne(new Ze(.75,.42,.52),new Me({color:"#ffd166",roughness:.3}));s.position.set(0,.3,0),t.add(s);let r=De("θ = 28°","#45d18b",.52);r.position.set(0,2.45,.2),e.scene.add(r);let o={v:18,r:60,theta:28},a=0,l=[];function c(){return Math.atan(o.v*o.v/(o.r*9.81))*180/Math.PI}function p(m){m&&(e.scene.remove(m),m.material?.map?.dispose(),m.material?.dispose())}function f(){const m=o.theta*Math.PI/180;t.rotation.z=m,p(r),r=De(`θ = ${o.theta}°`,"#45d18b",.52),r.position.set(0,2.45,.2),e.scene.add(r)}function u(m=o){o={...m},a=0,l=[],f()}function g(m){a+=m;const d=c();s.position.z=Math.sin(a*(o.v*.12))*.75,l.push({time:a,value:o.theta-d}),l.length>500&&l.shift()}function _(m,d,h){const v=c(),x=o.theta*Math.PI/180,M=d*.5,T=h*.65,b=Math.min(d*.36,110);m.strokeStyle="#69d5f5",m.lineWidth=3,m.beginPath(),m.moveTo(M-Math.cos(x)*b*.5,T+Math.sin(x)*b*.5),m.lineTo(M+Math.cos(x)*b*.5,T-Math.sin(x)*b*.5),m.stroke(),m.fillStyle="#ffd166",m.font="bold 11px Arial",m.fillText(`θ=${o.theta}° · Optimal θ_opt=${v.toFixed(1)}°`,14,22)}return u(o),{reset:u,step:g,render:e.render,render2d:_,resize:e.resize,resetView:e.resetView,dispose:()=>{p(r),e.dispose()},getTelemetry:()=>{const m=c(),d=o.v*o.v/o.r;return{time:a,series:l,range:[-30,30],metrics:[{label:"Optimal θ",value:`${m.toFixed(1)}°`},{label:"Accel v²/r",value:`${d.toFixed(2)} m/s²`},{label:"Speed v",value:`${o.v} m/s`},{label:"Radius r",value:`${o.r} m`}],meta:[["Lab","Banking 3D"],["opt_deg",m.toFixed(1)]]}}}}},lg={id:"ideal-gas-3d",unit:"Unit 2 · Heat & Thermodynamics",title:"Ideal Gas & Piston (3D)",apparatus:"3D gas chamber & moving molecules",mode:"3D",description:"Observe molecular motion, pressure (P), and volume (V) in a 3D chamber with 2D P-V schematic.",formulas:["PV = nRT","v_rms = √(3kT / m)"],controls:[{id:"T",label:"Temperature (T)",min:100,max:900,step:20,value:300,unit:" K",decimals:0},{id:"V",label:"Chamber volume (V)",min:1,max:3.5,step:.1,value:2.2,unit:" m³",decimals:1}],mount({scene3dMount:i}){const e=et(i,[4.5,3.2,7.2],[0,1.3,0]),t=3.6,n=new _a(new Sc(new Ze(t,2.4,2.4)),new wt({color:"#69d5f5"}));n.position.set(0,1.25,0),e.scene.add(n);const s=new ne(new Ze(.18,2.32,2.32),new Me({color:"#d69b32",metalness:.8,roughness:.25}));e.scene.add(s);const r=De("Piston (V)","#ffd166",.55);e.scene.add(r);const o=36,a=[],l=[],c=new Me({color:"#45d18b",metalness:.2,roughness:.3});for(let v=0;v<o;v++){const x=new ne(new Dt(.085,12,10),c);e.scene.add(x),a.push(x),l.push(new P((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2).normalize())}let p={T:300,V:2.2},f=0,u=[];function g(){return-.5+(p.V-1)/2.5*2.1}function _(){return p.T/300*(2.2/p.V)}function m(v=p){p={...v},f=0,u=[];const x=g();s.position.set(x,1.25,0),r.position.set(x,2.75,.2),a.forEach((M,T)=>{const b=-t/2+.2,A=Math.max(b+.4,x-.25);M.position.set(b+Math.random()*(A-b),.35+Math.random()*1.8,-.9+Math.random()*1.8),l[T].set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize()})}function d(v){f+=v;const x=g(),M=-t/2+.2,T=Math.max(M+.4,x-.25),b=p.T/300*3.2;a.forEach((w,S)=>{const y=l[S];w.position.x+=y.x*b*v,w.position.y+=y.y*b*v,w.position.z+=y.z*b*v,w.position.x<M&&(w.position.x=M,y.x=Math.abs(y.x)),w.position.x>T&&(w.position.x=T,y.x=-Math.abs(y.x)),w.position.y<.25&&(w.position.y=.25,y.y=Math.abs(y.y)),w.position.y>2.35&&(w.position.y=2.35,y.y=-Math.abs(y.y)),w.position.z<-1&&(w.position.z=-1,y.z=Math.abs(y.z)),w.position.z>1&&(w.position.z=1,y.z=-Math.abs(y.z))});const A=_();u.push({time:f,value:A}),u.length>500&&u.shift()}function h(v,x,M){const T=_(),b=36,A=26;v.strokeStyle="#6da4c9",v.beginPath(),v.moveTo(b,18),v.lineTo(b,M-A),v.lineTo(x-18,M-A),v.stroke(),v.strokeStyle="#45d18b",v.lineWidth=2.2,v.beginPath();for(let w=0;w<=40;w++){const S=1+w/40*2.5,y=p.T/300*(2.2/S),D=b+(S-1)/2.5*(x-b-28),F=M-A-Math.min(1,y/6)*(M-A-28);w===0?v.moveTo(D,F):v.lineTo(D,F)}v.stroke(),v.fillStyle="#ffd166",v.font="bold 11px Arial",v.fillText(`P=${T.toFixed(2)} atm`,x-92,32),v.fillText(`V=${p.V.toFixed(1)} m³`,x-92,M-8)}return m(p),{reset:m,step:d,render:e.render,render2d:h,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const v=_(),x=Math.sqrt(3*8.314*p.T/.028);return{time:f,series:u,range:[-6,6],metrics:[{label:"Pressure (P)",value:`${v.toFixed(2)} atm`},{label:"Volume (V)",value:`${p.V.toFixed(1)} m³`},{label:"Temp (T)",value:`${p.T} K`},{label:"v_rms (N₂)",value:`${x.toFixed(0)} m/s`}],meta:[["Lab","Ideal Gas 3D"],["P",v.toFixed(2)]]}}}}},cg={id:"thermal-expansion-3d",unit:"Unit 2 · Heat & Thermodynamics",title:"Thermal Expansion (3D)",apparatus:"3D metal rod, burner & dial gauge",mode:"3D",description:"Observe linear expansion (ΔL = α L₀ ΔT) of a heated 3D metal rod with 2D scale and live ΔL plot.",formulas:["ΔL = α L₀ ΔT","β ≈ 2α","γ ≈ 3α"],controls:[{id:"L0",label:"Initial length (L₀)",min:.5,max:2.5,step:.1,value:1.5,unit:" m",decimals:1},{id:"dT",label:"Temp rise (ΔT)",min:0,max:300,step:5,value:120,unit:" °C",decimals:0},{id:"alpha",label:"α (×10⁻⁵ /°C)",min:.8,max:3,step:.1,value:1.9,unit:"",decimals:1}],mount({scene3dMount:i}){const e=et(i,[.4,2.2,6.8],[.4,.9,0]),t=new ht;e.scene.add(t);const n=new ne(new Ze(.35,1.1,.7),new Me({color:"#344653",metalness:.8,roughness:.3}));n.position.set(-2.2,.45,0),e.scene.add(n);const s=new Me({color:"#d69b32",metalness:.85,roughness:.22}),r=new ne(new gt(.11,.11,1,24),s);r.rotation.z=Math.PI/2,e.scene.add(r);const o=new ne(new ci(.24,.65,16),new Ht({color:"#ff7b29"}));o.position.set(-.4,.15,0),e.scene.add(o);const a=De("L₀ + ΔL","#ffd166",.58);e.scene.add(a);let l={L0:1.5,dT:120,alpha:1.9},c=0,p=0,f=[];function u(){return l.L0*(l.alpha*1e-5)*l.dT}function g(h){const v=2.4+(l.L0-.5)*.6,x=h*Math.min(1.6,u()*140),M=v+x;r.scale.set(1,M,1),r.position.set(-2.05+M/2,.9,0);const T=Math.min(1,l.dT/300)*h;s.emissive.setRGB(T*.45,T*.12,0),o.scale.setScalar(.4+.8*T),a.position.set(-2.05+M,1.45,.2)}function _(h=l){l={...h},c=0,p=0,f=[],g(.15)}function m(h){c+=h,p=Math.min(1,p+h*.35),g(p),f.push({time:c,value:u()*1e3*p}),f.length>500&&f.shift()}function d(h,v,x){const M=u()*1e3*Math.max(.15,p),T=x*.52,b=28,A=Math.min(v-110,140+l.L0*35),w=Math.min(80,M*16);h.fillStyle="#d69b32",h.fillRect(b,T-10,A,20),h.fillStyle="#45d18b",h.fillRect(b+A,T-10,w,20),h.fillStyle="#d8f1ff",h.font="bold 11px Arial",h.fillText(`L₀=${l.L0.toFixed(1)}m`,b,T-18),h.fillText(`ΔL=${M.toFixed(2)}mm`,b+A,T+28)}return _(l),{reset:_,step:m,render:e.render,render2d:d,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const h=u()*1e3;return{time:c,series:f,range:[-5,15],metrics:[{label:"ΔL (total)",value:`${h.toFixed(2)} mm`},{label:"ΔT",value:`${l.dT} °C`},{label:"α",value:`${l.alpha}e-5 /°C`},{label:"Progress",value:`${Math.round(p*100)}%`}],meta:[["Lab","Thermal Expansion 3D"],["dL_mm",h.toFixed(2)]]}}}}},hg={id:"calorimetry-3d",unit:"Unit 2 · Heat & Thermodynamics",title:"Calorimetry & Cooling (3D)",apparatus:"3D calorimeter, liquid & thermometer",mode:"3D",description:"Track heat transfer (Q = mcΔT) and cooling curve in a 3D calorimeter with 2D level schematic.",formulas:["Q = m c ΔT","dT/dt = -k (T - T_room)"],controls:[{id:"T0",label:"Initial temp (T₀)",min:35,max:100,step:1,value:85,unit:" °C",decimals:0},{id:"mass",label:"Mass (m)",min:.2,max:2,step:.1,value:.8,unit:" kg",decimals:1},{id:"k",label:"Cooling rate (k)",min:.02,max:.25,step:.01,value:.08,unit:" /s",decimals:2}],mount({scene3dMount:i}){const e=et(i,[2.8,2.2,4.8],[0,.95,0]),t=new ne(new gt(1.05,1.05,1.65,28,1,!0),new ui({color:"#cfe8ff",transparent:!0,opacity:.35,roughness:.1,side:Lt}));t.position.set(0,.72,0),e.scene.add(t);const n=new Me({color:"#ff6b4a",roughness:.25,metalness:.1}),s=new ne(new gt(.98,.98,1.15,28),n);s.position.set(0,.48,0),e.scene.add(s);const r=new ne(new gt(.06,.06,2.2,16),new Me({color:"#eef7ff",transparent:!0,opacity:.75}));r.position.set(.25,1.4,0),e.scene.add(r);let o=De("85°C","#ffd166",.56);o.position.set(.25,2.75,.2),e.scene.add(o);let a={T0:85,mass:.8,k:.08};const l=25;let c=85,p=0,f=[];function u(h){h&&(e.scene.remove(h),h.material?.map?.dispose(),h.material?.dispose())}function g(){const h=Math.max(0,Math.min(1,(c-l)/75));n.color.setRGB(.25+h*.75,.45+(1-h)*.35,.95-h*.65),u(o),o=De(`${c.toFixed(1)}°C`,"#ffd166",.56),o.position.set(.25,2.75,.2),e.scene.add(o)}function _(h=a){a={...h},c=a.T0,p=0,f=[],g()}function m(h){p+=h,c+=-a.k*(c-l)*h,f.push({time:p,value:c-l}),f.length>500&&f.shift(),g()}function d(h,v,x){const T=Math.max(0,Math.min(1,(c-l)/75));h.strokeStyle="#6da4c9",h.lineWidth=2,h.strokeRect(28,36,56,x-64);const b=Math.max(8,(x-70)*T);h.fillStyle="#ff7b54",h.fillRect(31,x-31-b,50,b),h.fillStyle="#d8f1ff",h.font="bold 12px Arial",h.fillText(`T = ${c.toFixed(1)} °C`,104,62),h.fillText(`T_room = ${l} °C`,104,88),h.fillText(`Q_lost = ${(a.mass*4186*Math.max(0,a.T0-c)/1e3).toFixed(1)} kJ`,104,114)}return _(a),{reset:_,step:m,render:e.render,render2d:d,resize:e.resize,resetView:e.resetView,dispose:()=>{u(o),e.dispose()},getTelemetry:()=>({time:p,series:f,range:[-20,80],metrics:[{label:"Temp (T)",value:`${c.toFixed(1)} °C`},{label:"ΔT from room",value:`${(c-l).toFixed(1)} °C`},{label:"Mass (m)",value:`${a.mass.toFixed(1)} kg`},{label:"Rate k",value:`${a.k.toFixed(2)} /s`}],meta:[["Lab","Calorimetry 3D"],["T",c.toFixed(1)]]})}}},ug={id:"conduction-3d",unit:"Unit 2 · Heat & Thermodynamics",title:"Heat Conduction (3D)",apparatus:"3D metal bar, hot/cold reservoirs & sensors",mode:"3D",description:"Steady-state heat flow (Q/t = k A ΔT / L) along a 3D bar with 2D gradient schematic and live rate plot.",formulas:["Q/t = k A (T₁ - T₂) / L","dT/dx = -(T₁ - T₂) / L"],controls:[{id:"k",label:"Conductivity (k)",min:20,max:420,step:10,value:240,unit:" W/m·K",decimals:0},{id:"L",label:"Bar length (L)",min:.4,max:2,step:.1,value:1,unit:" m",decimals:1},{id:"dT",label:"Temp diff (T₁ - T₂)",min:10,max:250,step:5,value:120,unit:" K",decimals:0}],mount({scene3dMount:i}){const e=et(i,[.4,2.4,7.2],[0,1,0]),t=new ne(new Ze(.9,1.4,1.2),new Me({color:"#ff5238",roughness:.35}));t.position.set(-2.5,.9,0),e.scene.add(t);const n=new ne(new Ze(.9,1.4,1.2),new Me({color:"#38a3ff",roughness:.35}));n.position.set(2.5,.9,0),e.scene.add(n);const s=new Me({color:"#d69b32",metalness:.75,roughness:.25}),r=new ne(new gt(.32,.32,4.2,24),s);r.rotation.z=Math.PI/2,r.position.set(0,.9,0),e.scene.add(r);const o=De("T₁ (Hot)","#ff7b54",.55);o.position.set(-2.5,2.05,.2);const a=De("T₂ (Cold)","#69d5f5",.55);a.position.set(2.5,2.05,.2),e.scene.add(o,a);const l=[],c=new Ht({color:"#ffd166"});for(let v=0;v<6;v++){const x=new ne(new Dt(.08,12,10),c);x.position.set(-2+v*.8,.9,.36),e.scene.add(x),l.push(x)}let p={k:240,L:1,dT:120},f=0,u=0,g=[];function _(){return p.k*.01*p.dT/p.L}function m(v=p){p={...v},f=0,u=0,g=[],l.forEach((x,M)=>x.position.set(-2+M*.75,.9,.36))}function d(v){f+=v;const x=_(),M=Math.min(4.5,.4+x*.008);u=(u+v*M)%1,l.forEach((T,b)=>{const A=(b/l.length+u)%1;T.position.x=-2.05+A*4.1}),g.push({time:f,value:x}),g.length>500&&g.shift()}function h(v,x,M){const T=_(),b=28,A=v.createLinearGradient(b,0,x-b,0);A.addColorStop(0,"#ff5238"),A.addColorStop(.5,"#ffd166"),A.addColorStop(1,"#38a3ff"),v.fillStyle=A,v.fillRect(b,M*.42,x-b*2,26),v.fillStyle="#d8f1ff",v.font="bold 12px Arial",v.fillText(`T₁ = ${25+p.dT} °C`,b,34),v.fillText("T₂ = 25 °C",x-88,34),v.fillText(`Q/t = ${T.toFixed(1)} W`,x*.5-38,M-22)}return m(p),{reset:m,step:d,render:e.render,render2d:h,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const v=_();return{time:f,series:g,range:[-20,140],metrics:[{label:"Heat Rate",value:`${v.toFixed(1)} W`},{label:"k",value:`${p.k} W/m·K`},{label:"ΔT",value:`${p.dT} K`},{label:"Length L",value:`${p.L.toFixed(1)} m`}],meta:[["Lab","Heat Conduction 3D"],["Rate_W",v.toFixed(1)]]}}}}},dg={id:"capacitor-3d",unit:"Unit 4 · Electricity",title:"Capacitor & Dielectric (3D)",apparatus:"3D parallel plates & dielectric slab",mode:"3D",description:"Explore capacitance (C = ε₀ εᵣ A / d) and stored energy with 3D plates, 2D field schematic, and live Q plot.",formulas:["C = ε₀ εᵣ A / d","Q = C V","U = ½ C V²"],controls:[{id:"eps",label:"Dielectric (εᵣ)",min:1,max:8,step:.2,value:2.6,unit:"",decimals:1},{id:"d",label:"Plate gap (d)",min:.5,max:3,step:.1,value:1.6,unit:" mm",decimals:1},{id:"V",label:"Voltage (V)",min:1,max:24,step:1,value:12,unit:" V",decimals:0}],mount({scene3dMount:i}){const e=et(i,[3.6,2.5,6.2],[0,1.1,0]),t=new Me({color:"#d69b32",metalness:.85,roughness:.22}),n=new ne(new Ze(2.6,.14,2),t),s=new ne(new Ze(2.6,.14,2),t);e.scene.add(n,s);const r=new ne(new Ze(2.4,1,1.8),new ui({color:"#69d5f5",transparent:!0,opacity:.42,roughness:.1,clearcoat:.8}));e.scene.add(r);const o=De("+Q","#ff7b7b",.52),a=De("-Q","#69d5f5",.52);e.scene.add(o,a);let l={eps:2.6,d:1.6,V:12},c=0,p=0,f=[];function u(){return 8.854*l.eps*4/l.d}function g(){const h=.6+(l.d-.5)*.72,v=1.15;n.position.set(0,v+h/2,0),s.position.set(0,v-h/2,0),r.scale.set(1,Math.max(.15,(h-.16)/1),1),r.position.set(0,v,0),o.position.set(0,v+h/2+.48,.2),a.position.set(0,v-h/2-.48,.2)}function _(h=l){l={...h},c=0,p=0,f=[],g()}function m(h){c+=h,p=Math.min(1,p+h*.55);const v=u()*l.V*p;f.push({time:c,value:v*.1}),f.length>500&&f.shift()}function d(h,v,x){const M=Math.min(96,26+l.d*24),T=x*.52,b=40,A=v-40;h.strokeStyle="#ffd166",h.lineWidth=4,h.beginPath(),h.moveTo(b,T-M/2),h.lineTo(A,T-M/2),h.stroke(),h.strokeStyle="#69d5f5",h.beginPath(),h.moveTo(b,T+M/2),h.lineTo(A,T+M/2),h.stroke(),h.fillStyle="rgba(105, 213, 245, 0.28)",h.fillRect(b+14,T-M/2+4,A-b-28,M-8),h.fillStyle="#d8f1ff",h.font="bold 11px Arial",h.fillText(`εᵣ=${l.eps.toFixed(1)} · d=${l.d.toFixed(1)}mm · V=${l.V}V`,b,22)}return _(l),{reset:_,step:m,render:e.render,render2d:d,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const h=u(),v=h*l.V*p;return{time:c,series:f,range:[-20,80],metrics:[{label:"Capacitance",value:`${h.toFixed(1)} pF`},{label:"Charge (Q)",value:`${v.toFixed(1)} pC`},{label:"Voltage (V)",value:`${l.V} V`},{label:"Dielectric εᵣ",value:l.eps.toFixed(1)}],meta:[["Lab","Capacitor 3D"],["C_pF",h.toFixed(1)]]}}}}},fg={id:"dc-circuit-3d",unit:"Unit 4 · Electricity",title:"DC Circuit & Ohm's Law (3D)",apparatus:"3D battery loop, resistor & moving charges",mode:"3D",description:"Observe current (I = V/R), power dissipation, and electron drift in a 3D loop with 2D schematic.",formulas:["I = V / R","P = V I = I² R"],controls:[{id:"V",label:"EMF / Voltage (V)",min:1,max:24,step:1,value:12,unit:" V",decimals:0},{id:"R",label:"Resistance (R)",min:2,max:50,step:1,value:12,unit:" Ω",decimals:0}],mount({scene3dMount:i}){const e=et(i,[.4,3.2,7.2],[0,.9,0]),t=[new P(-2.4,.2,0),new P(2.4,.2,0),new P(2.4,2,0),new P(-2.4,2,0)],n=new xr(t,!0,"catmullrom",.04),s=new ne(new Ms(n,100,.045,10,!0),new Me({color:"#d69b32",metalness:.8,roughness:.25}));e.scene.add(s);const r=new ne(new Ze(1.3,.42,.42),new Me({color:"#d9534f",roughness:.45}));r.position.set(0,2,0),e.scene.add(r);const o=De("R","#ff8a8a",.52);o.position.set(0,2.62,.2);const a=De("V (DC)","#ffd166",.55);a.position.set(-2.9,1.1,.2),e.scene.add(o,a);const l=[],c=new Ht({color:"#69d5f5"});for(let v=0;v<16;v++){const x=new ne(new Dt(.08,10,8),c);e.scene.add(x),l.push(x)}let p={V:12,R:12},f=0,u=0,g=[];function _(){return p.V/Math.max(.1,p.R)}function m(v=p){p={...v},f=0,u=0,g=[],l.forEach((x,M)=>x.position.copy(n.getPointAt(M/l.length)))}function d(v){f+=v;const x=_();u=(u+v*Math.min(2.5,x*.22))%1,l.forEach((M,T)=>{M.position.copy(n.getPointAt((T/l.length+u)%1))}),g.push({time:f,value:x}),g.length>500&&g.shift()}function h(v,x,M){const T=_(),b=36,A=x-36,w=M-28,S=36;v.strokeStyle="#ffd166",v.lineWidth=2.4,v.strokeRect(b,S,A-b,w-S),v.fillStyle="#d9534f",v.fillRect((b+A)/2-28,S-8,56,16),v.fillStyle="#d8f1ff",v.font="bold 11px Arial",v.fillText(`V=${p.V}V · R=${p.R}Ω · I=${T.toFixed(2)}A`,b,20)}return m(p),{reset:m,step:d,render:e.render,render2d:h,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const v=_(),x=p.V*v;return{time:f,series:g,range:[-2,14],metrics:[{label:"Current (I)",value:`${v.toFixed(2)} A`},{label:"Power (P)",value:`${x.toFixed(1)} W`},{label:"Voltage (V)",value:`${p.V} V`},{label:"Resistance",value:`${p.R} Ω`}],meta:[["Lab","DC Circuit 3D"],["I_A",v.toFixed(2)]]}}}}},pg={id:"electric-field-3d",unit:"Unit 4 · Electricity",title:"Electric Field & Dipole (3D)",apparatus:"3D point charges & test probe",mode:"3D",description:"Explore Coulomb force and electric field vectors between two charges with 2D equipotential view.",formulas:["F = k q₁ q₂ / r²","E = F / q₀"],controls:[{id:"q1",label:"Charge q₁",min:-8,max:8,step:1,value:4,unit:" μC",decimals:0},{id:"q2",label:"Charge q₂",min:-8,max:8,step:1,value:-4,unit:" μC",decimals:0},{id:"sep",label:"Separation (r)",min:2,max:6,step:.2,value:3.6,unit:" m",decimals:1}],mount({scene3dMount:i}){const e=et(i,[.3,2.4,7.6],[0,.9,0]),t=new ht;e.scene.add(t);let n={q1:4,q2:-4,sep:3.6},s=0,r=[];function o(){return 8.99*n.q1*n.q2/(n.sep*n.sep)}function a(){t.clear();const f=n.sep*.7,u=new ne(new Dt(.38,24,18),new Me({color:n.q1>=0?"#ff5252":"#4ea8de",roughness:.25}));u.position.set(-f,1,0);const g=new ne(new Dt(.38,24,18),new Me({color:n.q2>=0?"#ff5252":"#4ea8de",roughness:.25}));g.position.set(f,1,0);const _=De(`${n.q1>=0?"+":""}${n.q1}μC`,"#ffd166",.5);_.position.set(-f,1.65,.2);const m=De(`${n.q2>=0?"+":""}${n.q2}μC`,"#69d5f5",.5);m.position.set(f,1.65,.2);const d=new Ft(new it().setFromPoints([u.position,g.position]),new wt({color:"#45d18b"}));t.add(u,g,_,m,d)}function l(f=n){n={...f},s=0,r=[],a()}function c(f){s+=f,r.push({time:s,value:o()}),r.length>500&&r.shift()}function p(f,u,g){const _=g*.52,m=Math.min(u*.32,n.sep*28),d=u*.5-m,h=u*.5+m;f.strokeStyle="#45d18b",f.lineWidth=2,f.beginPath(),f.moveTo(d,_),f.lineTo(h,_),f.stroke(),f.fillStyle=n.q1>=0?"#ff5252":"#4ea8de",f.beginPath(),f.arc(d,_,12,0,Math.PI*2),f.fill(),f.fillStyle=n.q2>=0?"#ff5252":"#4ea8de",f.beginPath(),f.arc(h,_,12,0,Math.PI*2),f.fill(),f.fillStyle="#ffd166",f.font="bold 11px Arial",f.fillText(`F = ${o().toFixed(2)} N`,16,22)}return l(n),{reset:l,step:c,render:e.render,render2d:p,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const f=o();return{time:s,series:r,range:[-60,60],metrics:[{label:"Force (F)",value:`${f.toFixed(2)} N`},{label:"Type",value:n.q1*n.q2<0?"Attract":"Repel"},{label:"q₁ / q₂",value:`${n.q1} / ${n.q2} μC`},{label:"Distance r",value:`${n.sep.toFixed(1)} m`}],meta:[["Lab","Electric Field 3D"],["F_N",f.toFixed(2)]]}}}}},mg={id:"wheatstone-3d",unit:"Unit 4 · Electricity",title:"Wheatstone Bridge (3D)",apparatus:"3D 4-arm resistor bridge & galvanometer",mode:"3D",description:"Balance the bridge (P/Q = R/X) to zero galvanometer deflection with 2D bridge schematic.",formulas:["P / Q = R / X","I_g = 0 at balance"],controls:[{id:"P",label:"Arm P",min:1,max:20,step:1,value:6,unit:" Ω",decimals:0},{id:"Q",label:"Arm Q",min:1,max:20,step:1,value:12,unit:" Ω",decimals:0},{id:"R",label:"Known R",min:1,max:20,step:1,value:5,unit:" Ω",decimals:0},{id:"X",label:"Unknown X",min:1,max:20,step:1,value:10,unit:" Ω",decimals:0}],mount({scene3dMount:i}){const e=et(i,[.2,2.5,6.8],[0,.9,0]),t=new ht;e.scene.add(t);let n={P:6,Q:12,R:5,X:10},s=0,r=[];function o(){return n.P*n.X-n.Q*n.R}function a(){t.clear();const f=new P(0,2.1,0),u=new P(0,.15,0),g=new P(-1.8,1.12,0),_=new P(1.8,1.12,0);[[f,g,16765286],[f,_,6936053],[g,u,4575627],[_,u,16751918],[g,_,Math.abs(o())<.01?9498256:16732754]].forEach(([h,v,x])=>{t.add(new Ft(new it().setFromPoints([h,v]),new wt({color:x})))});const d=De(Math.abs(o())<.01?"G = 0 (Balanced)":"G ≠ 0","#ffd166",.56);d.position.set(0,1.55,.2),t.add(d)}function l(f=n){n={...f},s=0,r=[],a()}function c(f){s+=f,r.push({time:s,value:o()}),r.length>500&&r.shift()}function p(f,u,g){const _=u*.5,m=g*.52,d=Math.min(82,u*.28),h=Math.min(44,g*.34),v=Math.abs(o())<.01;f.strokeStyle="#69d5f5",f.lineWidth=2.2,f.beginPath(),f.moveTo(_,m-h),f.lineTo(_+d,m),f.lineTo(_,m+h),f.lineTo(_-d,m),f.closePath(),f.stroke(),f.strokeStyle=v?"#45d18b":"#ff5252",f.beginPath(),f.moveTo(_-d,m),f.lineTo(_+d,m),f.stroke(),f.fillStyle="#d8f1ff",f.font="bold 11px Arial",f.fillText(v?"Balanced (I_g = 0)":`Imbalance = ${o()}`,14,22)}return l(n),{reset:l,step:c,render:e.render,render2d:p,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const f=o(),u=n.Q*n.R/n.P;return{time:s,series:r,range:[-120,120],metrics:[{label:"Bridge",value:Math.abs(f)<.01?"Balanced":"Unbalanced"},{label:"Calc X",value:`${u.toFixed(1)} Ω`},{label:"P / Q",value:`${(n.P/n.Q).toFixed(2)}`},{label:"R / X",value:`${(n.R/n.X).toFixed(2)}`}],meta:[["Lab","Wheatstone Bridge 3D"],["Imbalance",f]]}}}}},gg={id:"meter-bridge-3d",unit:"Unit 4 · Electricity",title:"Meter Bridge (3D)",apparatus:"1m resistance wire, jockey & known box R",mode:"3D",description:"Slide the jockey along a 100 cm wire to find balance length (l) and unknown resistance X.",formulas:["X = R (100 - l) / l","Balance: I_g = 0"],controls:[{id:"R",label:"Known resistance (R)",min:1,max:50,step:1,value:10,unit:" Ω",decimals:0},{id:"X",label:"Unknown resistance (X)",min:1,max:50,step:1,value:15,unit:" Ω",decimals:0}],mount({scene3dMount:i}){const e=et(i,[.3,2.2,6.8],[0,.8,0]),t=new ne(new Ze(5.6,.16,1.8),new Me({color:"#2b3e4e",metalness:.5,roughness:.55}));t.position.set(0,.1,0),e.scene.add(t);const n=new ne(new gt(.03,.03,4.8,12),new Me({color:"#d69b32",metalness:.85,roughness:.25}));n.rotation.z=Math.PI/2,n.position.set(0,.24,.35),e.scene.add(n);const s=new ne(new gt(.11,.05,.85,16),new Me({color:"#69d5f5",metalness:.5,roughness:.3}));e.scene.add(s);let r=De("l = 40.0 cm","#ffd166",.52);e.scene.add(r);let o={R:10,X:15},a=0,l=[];function c(){return 100*o.R/(o.R+o.X)}function p(m){m&&(e.scene.remove(m),m.material?.map?.dispose(),m.material?.dispose())}function f(){const m=c(),d=-2.4+m/100*4.8;s.position.set(d,.62,.35),p(r),r=De(`l = ${m.toFixed(1)} cm`,"#ffd166",.52),r.position.set(d,1.38,.45),e.scene.add(r)}function u(m=o){o={...m},a=0,l=[],f()}function g(m){a+=m;const d=c(),h=o.R*(100-d)/Math.max(.1,d);l.push({time:a,value:h-o.X}),l.length>500&&l.shift()}function _(m,d,h){const v=c(),x=24,M=d-x*2,T=h*.55;m.fillStyle="#2b3e4e",m.fillRect(x,T-22,M,44),m.strokeStyle="#d69b32",m.lineWidth=3,m.beginPath(),m.moveTo(x+10,T+6),m.lineTo(d-x-10,T+6),m.stroke();const b=x+10+v/100*(M-20);m.fillStyle="#69d5f5",m.fillRect(b-5,T-26,10,34),m.fillStyle="#ffd166",m.font="bold 11px Arial",m.fillText(`Balance l = ${v.toFixed(1)} cm · 100-l = ${(100-v).toFixed(1)} cm`,x,24)}return u(o),{reset:u,step:g,render:e.render,render2d:_,resize:e.resize,resetView:e.resetView,dispose:()=>{p(r),e.dispose()},getTelemetry:()=>{const m=c(),d=o.R*(100-m)/Math.max(.1,m);return{time:a,series:l,range:[-25,25],metrics:[{label:"Balance l",value:`${m.toFixed(1)} cm`},{label:"Calc X",value:`${d.toFixed(1)} Ω`},{label:"Known R",value:`${o.R} Ω`},{label:"Error ΔX",value:`${(d-o.X).toFixed(2)} Ω`}],meta:[["Lab","Meter Bridge 3D"],["balance_cm",m.toFixed(1)]]}}}}},_g={id:"rlc-circuit-3d",unit:"Unit 4 · Electricity",title:"RLC AC Circuit (3D)",apparatus:"3D resistor, inductor coil & capacitor plates",mode:"3D",description:"Analyze AC impedance (Z), phase angle (φ), and resonance in a series RLC circuit.",formulas:["Z = √(R² + (X_L - X_C)²)","f₀ = 1 / (2π √(LC))"],controls:[{id:"f",label:"Frequency (f)",min:20,max:120,step:2,value:50,unit:" Hz",decimals:0},{id:"R",label:"Resistance (R)",min:5,max:60,step:1,value:20,unit:" Ω",decimals:0},{id:"L",label:"Inductance (L)",min:.05,max:.5,step:.01,value:.18,unit:" H",decimals:2}],mount({scene3dMount:i}){const e=et(i,[.3,2.3,7.2],[0,.9,0]),t=new ne(new Ze(1.1,.7,.7),new Me({color:"#d9534f",roughness:.4}));t.position.set(-2.2,.9,0);const n=new ne(new hi(.55,.14,16,32),new Me({color:"#d69b32",metalness:.85,roughness:.25}));n.position.set(0,.9,0);const s=new ne(new Ze(.28,1.35,1.1),new Me({color:"#69d5f5",metalness:.6,roughness:.2}));s.position.set(2.2,.9,0),e.scene.add(t,n,s);const r=De("R","#ff8a8a",.48);r.position.set(-2.2,1.8,.2);const o=De("L","#ffd166",.48);o.position.set(0,1.8,.2);const a=De("C","#69d5f5",.48);a.position.set(2.2,1.8,.2),e.scene.add(r,o,a);let l={f:50,R:20,L:.18};const c=5e-5;let p=0,f=[];function u(){const d=2*Math.PI*l.f,h=d*l.L,v=1/(d*c),x=Math.sqrt(l.R*l.R+(h-v)*(h-v)),M=230/x,T=Math.atan2(h-v,l.R)*180/Math.PI;return{XL:h,XC:v,Z:x,I:M,phiDeg:T}}function g(d=l){l={...d},p=0,f=[]}function _(d){p+=d;const{I:h}=u(),v=h*Math.sqrt(2)*Math.sin(2*Math.PI*l.f*.04*p);f.push({time:p,value:v}),f.length>500&&f.shift()}function m(d,h,v){const{Z:x,I:M,phiDeg:T}=u(),b=v*.54;d.strokeStyle="#45d18b",d.lineWidth=2.2,d.beginPath();for(let A=18;A<h-18;A++){const w=A/h*Math.PI*4,S=b-Math.sin(w-T*Math.PI/180)*(v*.26);A===18?d.moveTo(A,S):d.lineTo(A,S)}d.stroke(),d.fillStyle="#ffd166",d.font="bold 11px Arial",d.fillText(`Z=${x.toFixed(1)}Ω · I_rms=${M.toFixed(2)}A · φ=${T.toFixed(1)}°`,16,22)}return g(l),{reset:g,step:_,render:e.render,render2d:m,resize:e.resize,resetView:e.resetView,dispose:()=>{[r,o,a].forEach(d=>{d.material?.map?.dispose(),d.material?.dispose()}),e.dispose()},getTelemetry:()=>{const{Z:d,I:h,phiDeg:v}=u();return{time:p,series:f,range:[-20,20],metrics:[{label:"Impedance Z",value:`${d.toFixed(1)} Ω`},{label:"Current I_rms",value:`${h.toFixed(2)} A`},{label:"Phase φ",value:`${v.toFixed(1)}°`},{label:"Freq f",value:`${l.f} Hz`}],meta:[["Lab","RLC AC Circuit 3D"],["Z_ohm",d.toFixed(1)]]}}}}},vg={id:"magnetic-field-3d",unit:"Unit 4 · Electricity",title:"Magnetic Field of Wire (3D)",apparatus:"Current-carrying conductor & concentric B-loops",mode:"3D",description:"Visualize concentric magnetic field loops (B = μ₀I / 2πr) around a straight conductor.",formulas:["B = μ₀ I / (2 π r)","μ₀ = 4π × 10⁻⁷ T·m/A"],controls:[{id:"I",label:"Current (I)",min:1,max:30,step:1,value:12,unit:" A",decimals:0},{id:"r",label:"Radius (r)",min:2,max:15,step:1,value:6,unit:" cm",decimals:0}],mount({scene3dMount:i}){const e=et(i,[3.2,2.5,5.4],[0,1,0]),t=new ne(new gt(.11,.11,3.2,20),new Me({color:"#d69b32",metalness:.85,roughness:.25}));t.position.set(0,1,0),e.scene.add(t);const n=new ht;n.position.set(0,1,0),e.scene.add(n),[.65,1.15,1.65].forEach((u,g)=>{const _=new ne(new hi(u,.02,10,48),new Ht({color:g===1?"#45d18b":"#69d5f5"}));_.rotation.x=Math.PI/2,_.position.y=(g-1)*.45,n.add(_)});const s=De("B-field","#45d18b",.52);s.position.set(1.3,2.4,.2),e.scene.add(s);let r={I:12,r:6},o=0,a=[];function l(){return .2*r.I/r.r}function c(u=r){r={...u},o=0,a=[],n.rotation.y=0}function p(u){o+=u,n.rotation.y+=u*Math.min(4,r.I*.18),a.push({time:o,value:l()}),a.length>500&&a.shift()}function f(u,g,_){const m=l(),d=g*.5,h=_*.54;[20,38,56].forEach((v,x)=>{v>Math.min(d,h)-10||(u.strokeStyle=x===1?"#45d18b":"#69d5f5",u.lineWidth=1.8,u.beginPath(),u.arc(d,h,v,0,Math.PI*2),u.stroke())}),u.fillStyle="#ffd166",u.beginPath(),u.arc(d,h,8,0,Math.PI*2),u.fill(),u.fillStyle="#d8f1ff",u.font="bold 11px Arial",u.fillText(`B = ${m.toFixed(1)} μT (r=${r.r}cm)`,14,22)}return c(r),{reset:c,step:p,render:e.render,render2d:f,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const u=l();return{time:o,series:a,range:[-20,80],metrics:[{label:"Field B",value:`${u.toFixed(1)} μT`},{label:"Current I",value:`${r.I} A`},{label:"Radius r",value:`${r.r} cm`},{label:"Direction",value:"Right-Hand"}],meta:[["Lab","Magnetic Field 3D"],["B_uT",u.toFixed(1)]]}}}}},xg={id:"faraday-induction-3d",unit:"Unit 4 · Electricity",title:"Faraday Induction (3D)",apparatus:"Solenoid coil, oscillating bar magnet & EMF meter",mode:"3D",description:"Observe induced EMF (ε = -N dΦ/dt) as a bar magnet oscillates through a 3D coil.",formulas:["ε = -N (dΦ / dt)","Φ = B A cos θ"],controls:[{id:"N",label:"Coil turns (N)",min:50,max:500,step:25,value:200,unit:"",decimals:0},{id:"freq",label:"Oscillation (f)",min:.5,max:4,step:.1,value:1.6,unit:" Hz",decimals:1},{id:"B",label:"Magnet strength",min:.2,max:2,step:.1,value:1,unit:" T",decimals:1}],mount({scene3dMount:i}){const e=et(i,[.3,2.3,7.2],[0,1,0]),t=new ne(new gt(1.05,1.05,2.2,24,1,!0),new Me({color:"#d69b32",metalness:.8,roughness:.25,wireframe:!0}));t.rotation.z=Math.PI/2,t.position.set(0,1,0),e.scene.add(t);const n=new ht,s=new ne(new Ze(1.1,.42,.42),new Me({color:"#ff5252",roughness:.35}));s.position.x=.55;const r=new ne(new Ze(1.1,.42,.42),new Me({color:"#4ea8de",roughness:.35}));r.position.x=-.55,n.add(s,r),n.position.set(0,1,0),e.scene.add(n);const o=De("N-Turns Coil","#ffd166",.52);o.position.set(0,2.35,.2),e.scene.add(o);let a={N:200,freq:1.6,B:1},l=0,c=0,p=[];function f(_=a){a={..._},l=0,c=0,p=[],n.position.x=-2.2}function u(_){l+=_;const m=2*Math.PI*a.freq;n.position.x=Math.sin(m*l)*2.2,c=-a.N*a.B*.04*m*Math.cos(m*l),p.push({time:l,value:c}),p.length>500&&p.shift()}function g(_,m,d){const h=d*.54;_.strokeStyle="#6da4c9",_.setLineDash([4,4]),_.beginPath(),_.moveTo(16,h),_.lineTo(m-16,h),_.stroke(),_.setLineDash([]),_.strokeStyle="#45d18b",_.lineWidth=2.2,_.beginPath();for(let v=0;v<=80;v++){const x=v/80,M=16+x*(m-32),T=h-Math.cos(x*Math.PI*4)*(d*.3);v===0?_.moveTo(M,T):_.lineTo(M,T)}_.stroke(),_.fillStyle="#ffd166",_.font="bold 11px Arial",_.fillText(`ε = ${c.toFixed(1)} V · N = ${a.N}`,16,22)}return f(a),{reset:f,step:u,render:e.render,render2d:g,resize:e.resize,resetView:e.resetView,dispose:()=>{o.material?.map?.dispose(),o.material?.dispose(),e.dispose()},getTelemetry:()=>({time:l,series:p,range:[-250,250],metrics:[{label:"Induced ε",value:`${c.toFixed(1)} V`},{label:"Turns N",value:`${a.N}`},{label:"Freq f",value:`${a.freq.toFixed(1)} Hz`},{label:"Field B",value:`${a.B.toFixed(1)} T`}],meta:[["Lab","Faraday Induction 3D"],["emf_V",c.toFixed(1)]]})}}},Mg={id:"potentiometer-3d",unit:"Unit 4 · Electricity",title:"Potentiometer (3D)",apparatus:"Long uniform wire, driver cell & null jockey",mode:"3D",description:"Determine unknown EMF (E₂ = k l) by locating the null-deflection balance length (l).",formulas:["k = V_driver / L","E₂ = k l"],controls:[{id:"Vdrv",label:"Driver V (L=10m)",min:2,max:12,step:.5,value:6,unit:" V",decimals:1},{id:"E2",label:"Unknown EMF (E₂)",min:.5,max:5.5,step:.1,value:3.3,unit:" V",decimals:1}],mount({scene3dMount:i}){const e=et(i,[.3,2.2,6.8],[0,.8,0]),t=new ne(new Ze(5.6,.16,1.8),new Me({color:"#2b3e4e",metalness:.5,roughness:.55}));t.position.set(0,.1,0),e.scene.add(t);const n=new ne(new gt(.03,.03,4.8,12),new Me({color:"#d69b32",metalness:.85,roughness:.25}));n.rotation.z=Math.PI/2,n.position.set(0,.24,.3),e.scene.add(n);const s=new ne(new gt(.1,.05,.85,16),new Me({color:"#45d18b",metalness:.5,roughness:.3}));e.scene.add(s);let r=De("l = 5.5 m","#ffd166",.52);e.scene.add(r);let o={Vdrv:6,E2:3.3},a=0,l=[];function c(){const m=o.Vdrv/10;return Math.min(10,Math.max(0,o.E2/Math.max(.01,m)))}function p(m){m&&(e.scene.remove(m),m.material?.map?.dispose(),m.material?.dispose())}function f(){const m=c(),d=-2.4+m/10*4.8;s.position.set(d,.62,.3),p(r),r=De(`l = ${m.toFixed(2)} m`,"#ffd166",.52),r.position.set(d,1.38,.4),e.scene.add(r)}function u(m=o){o={...m},a=0,l=[],f()}function g(m){a+=m;const h=o.Vdrv/10*c();l.push({time:a,value:h-o.E2}),l.length>500&&l.shift()}function _(m,d,h){const v=c(),x=o.Vdrv/10,M=24,T=d-M*2,b=h*.56;m.strokeStyle="#d69b32",m.lineWidth=3,m.beginPath(),m.moveTo(M,b),m.lineTo(d-M,b),m.stroke();const A=M+v/10*T;m.fillStyle="#45d18b",m.fillRect(A-5,b-28,10,32),m.fillStyle="#ffd166",m.font="bold 11px Arial",m.fillText(`k = ${x.toFixed(2)} V/m · Null l = ${v.toFixed(2)} m`,M,24)}return u(o),{reset:u,step:g,render:e.render,render2d:_,resize:e.resize,resetView:e.resetView,dispose:()=>{p(r),e.dispose()},getTelemetry:()=>{const m=c(),d=o.Vdrv/10;return{time:a,series:l,range:[-2,2],metrics:[{label:"Balance l",value:`${m.toFixed(2)} m`},{label:"Grad k",value:`${d.toFixed(2)} V/m`},{label:"EMF E₂",value:`${o.E2.toFixed(1)} V`},{label:"Driver V",value:`${o.Vdrv.toFixed(1)} V`}],meta:[["Lab","Potentiometer 3D"],["l_m",m.toFixed(2)]]}}}}};function Nn({isLens:i,type:e,f:t,u:n,objH:s=1}){const r=Math.round(e)===0,o=i?r?t:-t:r?-t:t,a=i?1/o+1/-n:1/o-1/-n,l=Math.abs(a)>1e-4?1/a:1/0,c=Number.isFinite(l)?i?l/-n:-l/-n:0,p=Number.isFinite(l)?s*c:0;return{isPositive:r,fSigned:o,vSigned:l,m:c,imgH:p}}function yg({mirrorX:i,axisY:e,f:t,u:n,objH:s,vSigned:r,imgH:o}){const a=new P(i-n,e+s,0),l=new P(i-t,e,0),c=new P(i-2*t,e,0),p=Number.isFinite(r)?Math.max(-12,Math.min(12,r)):-10,f=Number.isFinite(o)?Math.max(-2.6,Math.min(2.6,o)):-s,u=new P(i+p,e+f,0),g=new P(i,e+s,0),_=Number.isFinite(r)?u.clone():l.clone().add(l.clone().sub(g).normalize().multiplyScalar(8)),m=g.clone().sub(l),d=(i-l.x)/(m.x||1e-4),h=new P(i,e+m.y*d,0),v=Number.isFinite(r)?u.clone():new P(i-8,h.y,0),x=a.clone().sub(c),M=(i-c.x)/(x.x||1e-4),T=new P(i,e+x.y*M,0),b=Number.isFinite(r)?u.clone():c.clone(),A=[[a,g,16765286],[g,_,16743291],[a,h,6936053],[h,v,4575627],[a,T,16757611],[T,b,16745920]],w=new ht;return A.forEach(([S,y,D])=>{const F=new Ft(new it().setFromPoints([S,y]),new wt({color:D}));w.add(F);const I=y.clone().sub(S);if(I.length()>.25){const z=new ne(new ci(.06,.18,10),new Ht({color:D}));z.position.copy(S.clone().lerp(y,.58)),z.quaternion.setFromUnitVectors(new P(0,1,0),I.normalize()),w.add(z)}}),{group:w,focusPt:l,centerPt:c,imgTop:u}}function mr(i,e,t,n,s,r=""){const o=n>=0?-1:1,a=Math.max(14,Math.min(68,Math.abs(n))),l=t+o*a;i.strokeStyle=s,i.fillStyle=s,i.lineWidth=2.6,i.beginPath(),i.moveTo(e,t),i.lineTo(e,l),i.stroke(),i.beginPath(),i.moveTo(e,l),i.lineTo(e-5.5,l-o*9),i.lineTo(e+5.5,l-o*9),i.closePath(),i.fill(),r&&(i.font="bold 11px Arial",i.fillText(r,e-6,l+(o<0?-4:14)))}function ti(i,e,t,n,s,r){i.strokeStyle=r,i.fillStyle=r,i.lineWidth=1.6,i.beginPath(),i.moveTo(e,t),i.lineTo(n,s),i.stroke();const o=Math.atan2(s-t,n-e),a=(e+n)*.5,l=(t+s)*.5;i.beginPath(),i.moveTo(a,l),i.lineTo(a-7*Math.cos(o-.45),l-7*Math.sin(o-.45)),i.lineTo(a-7*Math.cos(o+.45),l-7*Math.sin(o+.45)),i.closePath(),i.fill()}function Wl(i,e){const t=Math.max(1.4,i),n=.52,s=new An(n*t,2.1,28,18),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o)/t,l=r.getY(o),c=t*(1-Math.cos(a)),p=e?c:-c,f=t*Math.sin(a);r.setXYZ(o,p,l,f)}return s.computeVertexNormals(),s}function Xl(i,e){const t=new ht,n=Math.max(.15,Math.abs(e)),s=e>=0?1:-1,r=new Me({color:i,metalness:.25,roughness:.3}),o=new ne(new gt(.055,.055,n*.78,16),r);o.position.y=s*n*.39,t.add(o);const a=new ne(new ci(.15,n*.28,16),r);return a.position.y=s*n*.9,s<0&&(a.rotation.z=Math.PI),t.add(a),t}const Sg={id:"mirror-3d",unit:"Unit 3 · Optics",title:"Curved Mirror (3D)",apparatus:"3D silvered spherical mirror bench",mode:"3D",description:"3D & 2D ray diagram: parallel → F, through F → parallel, and through 2F/C.",formulas:["1/f = 1/v + 1/u","f = R / 2","m = -v / u"],controls:[{id:"type",label:"Mirror type (0=Concave, 1=Convex)",min:0,max:1,step:1,value:0,unit:"",decimals:0},{id:"f",label:"Focal length |f|",min:1,max:3,step:.1,value:1.6,unit:" m",decimals:1},{id:"u",label:"Object distance u",min:.8,max:6.5,step:.1,value:3.2,unit:" m",decimals:1}],mount({scene3dMount:i}){const e=et(i,[.4,2.5,9.4],[-1,1,0]),t=new ne(new Ze(12,.1,.55),new Me({color:"#5c768d",metalness:.65,roughness:.35}));t.position.set(-1,-.15,0),e.scene.add(t);let n=null,s=null,r=null,o=null,a={type:0,f:1.6,u:3.2},l=0,c=[];function p(){c=[]}function f(){[n,s,r,o].forEach(D=>D&&e.scene.remove(D));const{isPositive:m,vSigned:d,m:h}=Nn({isLens:!1,...a}),v=3.2,x=1.15;n=new ht,n.position.set(v,x,0);const M=new ui({color:"#f3f9ff",metalness:.92,roughness:.08,clearcoat:1,side:Lt}),T=new Me({color:"#2c4c6b",metalness:.4,roughness:.55,side:Lt}),b=new ne(Wl(a.f*2,m),M),A=new ne(Wl(a.f*2,m),T);A.position.x=m?.08:-.08,n.add(b,A),e.scene.add(n);const w=1,S=v-a.u;s=Xl("#ffd166",w),s.position.set(S,.2,0),e.scene.add(s),Number.isFinite(d)&&Math.abs(d)<20&&(r=Xl(d<0?"#45d18b":"#69d5f5",w*h),r.position.set(v+d,.2,0),e.scene.add(r)),o=yg({mirrorX:v,axisY:.2,f:a.f,u:a.u,objH:w,vSigned:d,imgH:w*h}).group,e.scene.add(o)}function u(m=a){a={...m},l=0,f(),p()}function g(m){l+=m;const{vSigned:d}=Nn({isLens:!1,...a});c.push({time:l,value:Number.isFinite(d)?Math.max(-10,Math.min(10,d)):0}),c.length>500&&c.shift()}function _(m,d,h){const v=h*.56,{isPositive:x,vSigned:M,m:T}=Nn({isLens:!1,...a}),b=d*.78,A=Math.min(30,d*.34/Math.max(2.5,a.u));m.strokeStyle="#6da4c9",m.setLineDash([5,5]),m.beginPath(),m.moveTo(12,v),m.lineTo(d-12,v),m.stroke(),m.setLineDash([]),m.strokeStyle="#f3f9ff",m.lineWidth=3;const w=x?-18:18;m.beginPath(),m.moveTo(b+w,v-66),m.quadraticCurveTo(b,v,b+w,v+66),m.stroke();const S=a.f*A,y=b-S,D=b-2*S;m.fillStyle="#d8f1ff",m.font="bold 11px Arial",m.fillText("F",y-4,v+15),m.fillText("2F",D-8,v+15);const F=b-a.u*A,I=42;if(mr(m,F,v,I,"#ffd166","B"),m.fillStyle="#ffd166",m.fillText("A",F-4,v+15),Number.isFinite(M)&&Math.abs(M)<16){const k=b+M*A,z=I*T,W=M<0?"#45d18b":"#69d5f5";mr(m,k,v,z,W,"B'"),ti(m,F,v-I,b,v-I,"#ffd166"),ti(m,b,v-I,k,v-z,"#ff7b7b");const $=(b-y)/(F-y||1e-4),G=v-I*$;ti(m,F,v-I,b,G,"#69d5f5"),ti(m,b,G,k,v-z,"#45d18b")}}return u(a),{reset:u,step:g,render:e.render,render2d:_,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const{isPositive:m,vSigned:d,m:h}=Nn({isLens:!1,...a});return{time:l,series:c,range:[-8,8],metrics:[{label:"Mirror Type",value:m?"Concave":"Convex"},{label:"Image pos (v)",value:Number.isFinite(d)?`${d.toFixed(2)} m`:"∞"},{label:"Magnification",value:`${h.toFixed(2)}×`},{label:"Nature",value:Number.isFinite(d)?d<0?"Real":"Virtual":"At ∞"}],meta:[["Lab","Curved Mirror 3D"],["v",d]]}}}}};function bg(i,e){const t=new Dt(1.35,32,24),n=new ui({color:"#9ce6ff",metalness:.05,roughness:.08,transparent:!0,opacity:.55,clearcoat:1,side:Lt}),s=new ne(t,n);return s.scale.set(i?e:.25,1.25,i?e:1.25),s}const Eg={id:"lens-3d",unit:"Unit 3 · Optics",title:"Thin Lens (3D)",apparatus:"3D glass lens optical bench",mode:"3D",description:"3D & 2D lens ray diagram with A, B, F, 2F, A′, B′ labels and directional rays.",formulas:["1/f = (n - 1)(1/R₁ - 1/R₂)","1/f = 1/v - 1/u","m = v / u"],controls:[{id:"type",label:"Lens type (0=Convex, 1=Concave)",min:0,max:1,step:1,value:0,unit:"",decimals:0},{id:"f",label:"Focal length |f|",min:1,max:3,step:.1,value:1.6,unit:" m",decimals:1},{id:"u",label:"Object distance u",min:.8,max:6.5,step:.1,value:3,unit:" m",decimals:1}],mount({scene3dMount:i}){const e=et(i,[.4,2.3,9.2],[0,1,0]),t=new ne(new Ze(12.5,.1,.55),new Me({color:"#5c768d",metalness:.65,roughness:.35}));t.position.set(0,-.15,0),e.scene.add(t);let n=null,s={type:0,f:1.6,u:3},r=4.6,o=[];function a(){o=[]}function l(){n&&e.scene.remove(n),n=new ht;const{isPositive:u,vSigned:g,m:_}=Nn({isLens:!0,...s}),m=.2,d=1,h=-s.u,v=bg(u,.42);v.position.set(0,m+1,0),n.add(v);const x=Gl("#ffd166",d);x.position.set(h,m,0),n.add(x);const M=De("A","#ffd166",.55);M.position.set(h,m-.35,.25);const T=De("B","#ffd166",.55);T.position.set(h,m+d+.35,.25),n.add(M,T);const b=De("F","#69d5f5",.5);b.position.set(-s.f,m-.35,.25);const A=De("F′","#69d5f5",.5);A.position.set(s.f,m-.35,.25),n.add(b,A);const w=[new P(h,m+d,0),new P(0,m+d,0)];if(Number.isFinite(g)&&Math.abs(g)<20){const y=d*_,D=Gl(g>0?"#45d18b":"#69d5f5",y);D.position.set(g,m,0),n.add(D);const F=De("B′","#45d18b",.55);F.position.set(g,m+y+(y>=0?.35:-.35),.25),n.add(F),w.push(new P(g,m+y,0))}const S=new Ft(new it().setFromPoints(w),new wt({color:"#ff8a8a"}));n.add(S),e.scene.add(n)}function c(u=s){s={...u},r=0,l(),a()}function p(u){r+=u;const{vSigned:g}=Nn({isLens:!0,...s});o.push({time:r,value:Number.isFinite(g)?Math.max(-10,Math.min(10,g)):0}),o.length>500&&o.shift()}function f(u,g,_){const m=_*.56,d=g*.52,{isPositive:h,vSigned:v,m:x}=Nn({isLens:!0,...s}),M=Math.min(28,g*.35/Math.max(2.5,s.u));u.strokeStyle="#6da4c9",u.setLineDash([5,5]),u.beginPath(),u.moveTo(12,m),u.lineTo(g-12,m),u.stroke(),u.setLineDash([]),u.strokeStyle="#69d5f5",u.lineWidth=3,u.beginPath(),u.ellipse(d,m,h?14:6,62,0,0,Math.PI*2),u.stroke();const T=s.f*M;u.fillStyle="#d8f1ff",u.font="bold 11px Arial",u.fillText("F",d-T-4,m+15),u.fillText("2F",d-2*T-8,m+15),u.fillText("F'",d+T-4,m+15),u.fillText("2F'",d+2*T-8,m+15);const b=d-s.u*M,A=42;if(mr(u,b,m,A,"#ffd166","B"),u.fillStyle="#ffd166",u.fillText("A",b-4,m+15),Number.isFinite(v)&&Math.abs(v)<16){const w=d+v*M,S=A*x,y=v>0?"#45d18b":"#69d5f5";mr(u,w,m,S,y,"B'"),u.fillStyle=y,u.fillText("A'",w-4,m+15),ti(u,b,m-A,d,m-A,"#ffd166"),ti(u,d,m-A,w,m-S,"#ff7b7b"),ti(u,b,m-A,w,m-S,"#69d5f5")}}return c(s),{reset:c,step:p,render:e.render,render2d:f,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const{isPositive:u,vSigned:g,m:_}=Nn({isLens:!0,...s});return{time:r,series:o,range:[-8,8],metrics:[{label:"Lens Type",value:u?"Convex":"Concave"},{label:"Image pos (v)",value:Number.isFinite(g)?`${g.toFixed(2)} m`:"∞"},{label:"Magnification",value:`${_.toFixed(2)}×`},{label:"Nature",value:Number.isFinite(g)?g>0?"Real":"Virtual":"At ∞"}],meta:[["Lab","Thin Lens 3D"],["v",g]]}}}}},Tg={id:"prism-3d",unit:"Unit 3 · Optics",title:"Prism Dispersion (3D)",apparatus:"3D triangular glass prism & spectrum",mode:"3D",description:"White beam enters the 3D prism, refracts inside, and disperses into Red–Violet spectrum.",formulas:["δ = (n - 1) A","n = sin((A + δ_m)/2) / sin(A/2)"],controls:[{id:"A",label:"Prism angle (A)",min:30,max:75,step:1,value:60,unit:"°",decimals:0},{id:"n",label:"Refractive index (n)",min:1.35,max:1.85,step:.01,value:1.55,unit:"",decimals:2}],mount({scene3dMount:i}){const e=et(i,[.2,2.1,6.4],[.2,1.25,0]),t=new ht;e.scene.add(t);let n={A:60,n:1.55},s=0,r=[];function o(){return(n.n-1)*n.A}function a(){t.clear();const f=2.6,u=2.25,g=1.5,_=.25,m=_+u*.48,d=new Rc;d.moveTo(-f/2,0),d.lineTo(f/2,0),d.lineTo(0,u),d.closePath();const h=new ne(new Ma(d,{depth:g,bevelEnabled:!1}),new ui({color:"#9ce6ff",transparent:!0,opacity:.48,roughness:.08,clearcoat:1,side:Lt}));h.position.set(0,_,-g/2),t.add(h);const v=new _a(new Sc(h.geometry),new wt({color:"#d8f4ff"}));v.position.copy(h.position),t.add(v);const x=De(`A=${n.A}°`,"#ffd166",.58);x.position.set(0,_+u+.42,.2),t.add(x);const M=(m-_)/u,T=-f/2+f/2*M,b=f/2-f/2*M,A=new Ft(new it().setFromPoints([new P(-4.4,m,0),new P(T,m,0)]),new wt({color:16777215}));t.add(A);const w=[16731469,16752412,16770669,4575627,5155038,10182117],S=o()*Math.PI/180;w.forEach((y,D)=>{const F=(D-2.5)*.075,I=new P(b,m-F*2.2,0),k=new Ft(new it().setFromPoints([new P(T,m,0),I]),new wt({color:y}));t.add(k);const z=-S*.28+F,W=new P(b+Math.cos(z)*3.8,I.y+Math.sin(z)*3.8,0),$=new Ft(new it().setFromPoints([I,W]),new wt({color:y}));t.add($)})}function l(f=n){n={...f},s=0,r=[],a()}function c(f){s+=f,r.push({time:s,value:o()}),r.length>500&&r.shift()}function p(f,u,g){const _=u*.48,m=g*.84,d=Math.min(130,u*.32),h=Math.min(115,g*.62),v=m-h*.48,x=_-d*.26,M=_+d*.26;f.strokeStyle="#69d5f5",f.lineWidth=2.4,f.beginPath(),f.moveTo(_-d/2,m),f.lineTo(_+d/2,m),f.lineTo(_,m-h),f.closePath(),f.stroke(),f.strokeStyle="#ffffff",f.lineWidth=2.4,f.beginPath(),f.moveTo(16,v),f.lineTo(x,v),f.stroke();const T=["#ff4d4d","#ff9f1c","#ffe66d","#45d18b","#4ea8de","#9b5de5"],b=o()*Math.PI/180,A=Math.max(40,u-M-18);T.forEach((w,S)=>{const y=(S-2.5)*.08,D=v-y*24;f.strokeStyle=w,f.lineWidth=1.9,f.beginPath(),f.moveTo(x,v),f.lineTo(M,D);const F=-b*.28+y;f.lineTo(M+Math.cos(F)*A,D+Math.sin(F)*A),f.stroke()}),f.fillStyle="#ffd166",f.font="bold 11px Arial",f.fillText(`A=${n.A}° · δ=${o().toFixed(1)}°`,16,22)}return l(n),{reset:l,step:c,render:e.render,render2d:p,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const f=o();return{time:s,series:r,range:[-60,60],metrics:[{label:"Deviation (δ)",value:`${f.toFixed(1)}°`},{label:"Prism Angle A",value:`${n.A}°`},{label:"Index n",value:n.n.toFixed(2)},{label:"Spectrum",value:"R → V"}],meta:[["Lab","Prism Dispersion 3D"],["delta",f.toFixed(1)]]}}}}},wg={id:"refraction-tir-3d",unit:"Unit 3 · Optics",title:"Refraction & TIR (3D)",apparatus:"3D glass block & laser beam",mode:"3D",description:"Observe Snell’s law (n₁ sin θ₁ = n₂ sin θ₂) and Total Internal Reflection in 3D & 2D.",formulas:["n₁ sin θ₁ = n₂ sin θ₂","sin θ_c = n₂ / n₁"],controls:[{id:"theta1",label:"Incident angle (θ₁)",min:5,max:80,step:1,value:35,unit:"°",decimals:0},{id:"n1",label:"Medium 1 index (n₁)",min:1,max:2.2,step:.05,value:1.5,unit:"",decimals:2},{id:"n2",label:"Medium 2 index (n₂)",min:1,max:2.2,step:.05,value:1,unit:"",decimals:2}],mount({scene3dMount:i}){const e=et(i,[.2,2.2,6.6],[0,1.1,0]),t=new ht;e.scene.add(t);const n=new ne(new Ze(5.2,1.6,1.8),new ui({color:"#69d5f5",transparent:!0,opacity:.35,roughness:.08,clearcoat:1}));n.position.set(0,.55,0),e.scene.add(n);const s=De("Boundary","#ffd166",.52);s.position.set(2.1,1.65,.2),e.scene.add(s);let r={theta1:35,n1:1.5,n2:1},o=0,a=[];function l(){const g=r.theta1*Math.PI/180,_=r.n1/r.n2*Math.sin(g),m=_>1,d=m?g:Math.asin(_),h=r.n1>r.n2?Math.asin(r.n2/r.n1)*180/Math.PI:null;return{rad1:g,rad2:d,isTIR:m,critDeg:h}}function c(){t.clear();const{rad1:g,rad2:_,isTIR:m}=l(),d=1.35,h=new P(-Math.sin(g)*2.8,d-Math.cos(g)*2.8,0),v=new P(0,d,0),x=m?new P(Math.sin(g)*2.8,d-Math.cos(g)*2.8,0):new P(Math.sin(_)*2.8,d+Math.cos(_)*2.8,0);t.add(new Ft(new it().setFromPoints([h,v]),new wt({color:16765286}))),t.add(new Ft(new it().setFromPoints([v,x]),new wt({color:m?16732754:4575627})))}function p(g=r){r={...g},o=0,a=[],c()}function f(g){o+=g;const{rad2:_,isTIR:m}=l(),d=m?-r.theta1:_*180/Math.PI;a.push({time:o,value:d}),a.length>500&&a.shift()}function u(g,_,m){const{rad1:d,rad2:h,isTIR:v}=l(),x=_*.5,M=m*.52;g.strokeStyle="#69d5f5",g.lineWidth=2.2,g.beginPath(),g.moveTo(18,M),g.lineTo(_-18,M),g.stroke(),g.setLineDash([4,4]),g.strokeStyle="#7c99b0",g.beginPath(),g.moveTo(x,14),g.lineTo(x,m-14),g.stroke(),g.setLineDash([]);const T=Math.min(x,M)-24;g.strokeStyle="#ffd166",g.lineWidth=2.4,g.beginPath(),g.moveTo(x-Math.sin(d)*T,M+Math.cos(d)*T),g.lineTo(x,M),g.stroke(),g.strokeStyle=v?"#ff5252":"#45d18b",g.beginPath(),g.moveTo(x,M),v?g.lineTo(x+Math.sin(d)*T,M+Math.cos(d)*T):g.lineTo(x+Math.sin(h)*T,M-Math.cos(h)*T),g.stroke(),g.fillStyle="#d8f1ff",g.font="bold 11px Arial",g.fillText(v?"TIR Active!":`θ₂ = ${(h*180/Math.PI).toFixed(1)}°`,16,22)}return p(r),{reset:p,step:f,render:e.render,render2d:u,resize:e.resize,resetView:e.resetView,dispose:e.dispose,getTelemetry:()=>{const{rad2:g,isTIR:_,critDeg:m}=l();return{time:o,series:a,range:[-90,90],metrics:[{label:"State",value:_?"TIR":"Refracted"},{label:"Angle θ₂",value:_?"Reflected":`${(g*180/Math.PI).toFixed(1)}°`},{label:"Critical θc",value:m?`${m.toFixed(1)}°`:"N/A"},{label:"n₁ / n₂",value:`${(r.n1/r.n2).toFixed(2)}`}],meta:[["Lab","Refraction & TIR 3D"],["TIR",_]]}}}}},Ag={id:"standing-wave-3d",unit:"Unit 5 · Waves & Modern Physics",title:"Standing Waves & Harmonics (3D)",apparatus:"Vibrator, stretched string & fixed bridge",mode:"3D",description:"Observe harmonics (n), nodes, and antinodes on a 3D string with 2D envelope and live antinode plot.",formulas:["f_n = n v / (2 L)","λ_n = 2 L / n"],controls:[{id:"n",label:"Harmonic (n)",min:1,max:5,step:1,value:2,unit:"",decimals:0},{id:"amp",label:"Amplitude (A)",min:.2,max:1.2,step:.05,value:.75,unit:" m",decimals:2},{id:"L",label:"String length (L)",min:1,max:3,step:.1,value:2,unit:" m",decimals:1}],mount({scene3dMount:i}){const e=et(i,[.2,2.1,7.6],[0,1,0]),t=5.2,n=new ne(new Ze(.24,1.9,.45),new Me({color:"#344653",metalness:.8,roughness:.3}));n.position.set(-t/2,.85,0);const s=n.clone();s.position.set(t/2,.85,0),e.scene.add(n,s);const r=De("Nodes (N)","#69d5f5",.5);r.position.set(0,2.15,.2),e.scene.add(r);let o=null,a={n:2,amp:.75,L:2},l=0,c=[];function p(_){o&&(e.scene.remove(o),o.geometry.dispose(),o.material.dispose());const m=[],d=90,h=Math.cos(_*6.5);for(let x=0;x<=d;x++){const M=x/d,T=-t/2+M*t,b=1.15+a.amp*Math.sin(a.n*Math.PI*M)*h;m.push(new P(T,b,0))}const v=new xr(m);o=new ne(new Ms(v,100,.045,10,!1),new Me({color:"#ffd166",metalness:.35,roughness:.25})),e.scene.add(o)}function f(_=a){a={..._},l=0,c=[],p(0)}function u(_){l+=_,p(l);const m=a.amp*Math.cos(l*6.5);c.push({time:l,value:m}),c.length>500&&c.shift()}function g(_,m,d){const h=d*.52,v=24,x=m-v*2,M=Math.min(d*.34,a.amp*52);_.strokeStyle="#6da4c9",_.setLineDash([4,4]),_.beginPath(),_.moveTo(v,h),_.lineTo(m-v,h),_.stroke(),_.setLineDash([]),_.strokeStyle="rgba(105, 213, 245, 0.55)",_.lineWidth=1.4,_.beginPath();for(let A=0;A<=80;A++){const w=A/80,S=v+w*x,y=h-Math.abs(Math.sin(a.n*Math.PI*w))*M;A===0?_.moveTo(S,y):_.lineTo(S,y)}_.stroke(),_.strokeStyle="#ffd166",_.lineWidth=2.2,_.beginPath();const T=Math.cos(l*6.5);for(let A=0;A<=80;A++){const w=A/80,S=v+w*x,y=h-Math.sin(a.n*Math.PI*w)*M*T;A===0?_.moveTo(S,y):_.lineTo(S,y)}_.stroke();const b=2*a.L/a.n;_.fillStyle="#d8f1ff",_.font="bold 11px Arial",_.fillText(`n=${a.n} · λ=${b.toFixed(2)}m · Nodes=${a.n+1}`,v,22)}return f(a),{reset:f,step:u,render:e.render,render2d:g,resize:e.resize,resetView:e.resetView,dispose:()=>{o&&(e.scene.remove(o),o.geometry.dispose(),o.material.dispose()),r.material?.map?.dispose(),r.material?.dispose(),e.dispose()},getTelemetry:()=>{const _=2*a.L/a.n,m=120/_;return{time:l,series:c,range:[-1.5,1.5],metrics:[{label:"Harmonic n",value:`${a.n}`},{label:"Wavelength λ",value:`${_.toFixed(2)} m`},{label:"Freq (v=120)",value:`${m.toFixed(1)} Hz`},{label:"Antinodes",value:`${a.n}`}],meta:[["Lab","Standing Waves 3D"],["lambda",_.toFixed(2)]]}}}}},Rg={id:"double-slit-3d",unit:"Unit 5 · Waves & Modern Physics",title:"Young's Double Slit (3D)",apparatus:"Double-slit mask & interference screen",mode:"3D",description:"Explore fringe spacing (β = λD/d) with 3D beams, 2D intensity profile, and live β telemetry.",formulas:["β = λ D / d","y_n = n λ D / d"],controls:[{id:"wl",label:"Wavelength (λ)",min:400,max:700,step:10,value:550,unit:" nm",decimals:0},{id:"d",label:"Slit spacing (d)",min:.2,max:1.5,step:.05,value:.6,unit:" mm",decimals:2},{id:"D",label:"Screen dist (D)",min:.5,max:2.5,step:.1,value:1.5,unit:" m",decimals:1}],mount({scene3dMount:i}){const e=et(i,[.2,2.2,7.6],[0,1,0]),t=new ne(new Ze(.18,2.5,1.4),new Me({color:"#344653",metalness:.7,roughness:.35}));t.position.set(-2,1,0),e.scene.add(t);const n=new Me({color:"#132a3e",roughness:.6}),s=new ne(new Ze(.14,2.7,1.8),n);s.position.set(2.3,1,0),e.scene.add(s);const r=De("Fringes","#ffd166",.52);r.position.set(2.3,2.65,.2),e.scene.add(r);const o=new ht;e.scene.add(o);let a={wl:550,d:.6,D:1.5},l=0,c=[];function p(d){return d<490?5155038:d<540?4575627:d<590?16770669:16732754}function f(){return a.wl*1e-6*a.D*1e3/a.d}function u(){o.clear();const d=p(a.wl),h=.25+(a.d-.2)*.35,v=new P(-1.9,1+h,0),x=new P(-1.9,1-h,0);for(let M=-2;M<=2;M++){const T=1+M*.45,b=new P(2.22,T,0);[v,x].forEach(A=>{const w=new Ft(new it().setFromPoints([A,b]),new wt({color:d}));o.add(w)})}}function g(d=a){a={...d},l=0,c=[],u()}function _(d){l+=d;const h=f();c.push({time:l,value:h*Math.cos(l*2)}),c.length>500&&c.shift()}function m(d,h,v){const x=f(),M="#"+p(a.wl).toString(16).padStart(6,"0"),T=24,b=h-T*2,A=v*.56;d.strokeStyle=M,d.lineWidth=2,d.beginPath();for(let w=0;w<=120;w++){const S=w/120,y=T+S*b,D=(S-.5)*14/Math.max(.25,x*.45),F=Math.pow(Math.cos(D),2),I=A-F*(v*.36);w===0?d.moveTo(y,I):d.lineTo(y,I)}d.stroke(),d.fillStyle="#d8f1ff",d.font="bold 11px Arial",d.fillText(`β = ${x.toFixed(2)} mm · λ = ${a.wl} nm`,T,22)}return g(a),{reset:g,step:_,render:e.render,render2d:m,resize:e.resize,resetView:e.resetView,dispose:()=>{r.material?.map?.dispose(),r.material?.dispose(),e.dispose()},getTelemetry:()=>{const d=f();return{time:l,series:c,range:[-5,5],metrics:[{label:"Fringe β",value:`${d.toFixed(2)} mm`},{label:"Wavelength",value:`${a.wl} nm`},{label:"Slit d",value:`${a.d.toFixed(2)} mm`},{label:"Screen D",value:`${a.D.toFixed(1)} m`}],meta:[["Lab","Double Slit 3D"],["beta_mm",d.toFixed(2)]]}}}}},Cg={id:"doppler-3d",unit:"Unit 5 · Waves & Modern Physics",title:"Doppler Effect (3D)",apparatus:"Moving wave source & expanding wavefronts",mode:"3D",description:"Visualize wavefront compression ahead of a moving source and apparent frequency f′.",formulas:["f' = f (v / (v - v_s))","λ_front = (v - v_s) / f"],controls:[{id:"f0",label:"Source freq (f₀)",min:200,max:900,step:20,value:440,unit:" Hz",decimals:0},{id:"vs",label:"Source speed (v_s)",min:-180,max:260,step:10,value:120,unit:" m/s",decimals:0}],mount({scene3dMount:i}){const e=et(i,[.2,2.5,7.6],[0,1,0]),t=new ne(new Dt(.24,18,14),new Me({color:"#ffd166",roughness:.25}));t.position.set(0,1,0),e.scene.add(t);const n=[];for(let _=0;_<6;_++){const m=new ne(new hi(.5+_*.45,.016,10,48),new Ht({color:"#69d5f5"}));m.position.set(0,1,0),e.scene.add(m),n.push(m)}const s=De("Source","#ffd166",.48);s.position.set(0,1.85,.2),e.scene.add(s);let r={f0:440,vs:120};const o=343;let a=0,l=0,c=[];function p(){const _=Math.max(40,o-r.vs);return r.f0*(o/_)}function f(_=r){r={..._},a=0,l=0,c=[]}function u(_){a+=_,l+=_*1.4;const m=r.vs/o*.55;t.position.x=Math.sin(a*1.2)*1.4,n.forEach((h,v)=>{const x=(l+v*.22)%1.4,M=.25+x*2.1;h.scale.setScalar(M),h.position.x=t.position.x+x*m*2});const d=p();c.push({time:a,value:d-r.f0}),c.length>500&&c.shift()}function g(_,m,d){const h=p(),v=d*.55,x=r.vs/o*16;_.strokeStyle="#69d5f5",_.lineWidth=1.6;for(let M=1;M<=5;M++)_.beginPath(),_.arc(m*.5+M*x*.35,v,M*18,0,Math.PI*2),_.stroke();_.fillStyle="#ffd166",_.beginPath(),_.arc(m*.5,v,6,0,Math.PI*2),_.fill(),_.fillStyle="#d8f1ff",_.font="bold 11px Arial",_.fillText(`f₀ = ${r.f0} Hz · f' = ${h.toFixed(0)} Hz`,14,22)}return f(r),{reset:f,step:u,render:e.render,render2d:g,resize:e.resize,resetView:e.resetView,dispose:()=>{s.material?.map?.dispose(),s.material?.dispose(),e.dispose()},getTelemetry:()=>{const _=p();return{time:a,series:c,range:[-400,500],metrics:[{label:"Freq f'",value:`${_.toFixed(0)} Hz`},{label:"Shift Δf",value:`${(_-r.f0).toFixed(0)} Hz`},{label:"Source v_s",value:`${r.vs} m/s`},{label:"Base f₀",value:`${r.f0} Hz`}],meta:[["Lab","Doppler Effect 3D"],["f_prime",_.toFixed(0)]]}}}}},Pg={id:"beats-3d",unit:"Unit 5 · Waves & Modern Physics",title:"Beats & Superposition (3D)",apparatus:"Dual tuning forks & superposition wave",mode:"3D",description:"Visualize beat frequency (f_beat = |f₁ - f₂|) from superposition of two close frequencies.",formulas:["f_beat = |f₁ - f₂|","y = A cos(π Δf t) sin(2π f_avg t)"],controls:[{id:"f1",label:"Fork 1 (f₁)",min:200,max:600,step:2,value:440,unit:" Hz",decimals:0},{id:"f2",label:"Fork 2 (f₂)",min:200,max:600,step:2,value:448,unit:" Hz",decimals:0}],mount({scene3dMount:i}){const e=et(i,[.2,2.2,7.6],[0,1,0]),t=De("f_beat = 8 Hz","#ffd166",.56);t.position.set(0,2.45,.2),e.scene.add(t);let n=null,s={f1:440,f2:448},r=0,o=[];function a(){return Math.abs(s.f1-s.f2)}function l(u){n&&(e.scene.remove(n),n.geometry.dispose(),n.material.dispose());const g=[],_=a();for(let m=0;m<=120;m++){const d=m/120,h=-3.4+d*6.8,x=1.05+Math.cos(Math.PI*(_*.25)*d-u*2.2)*Math.sin(d*Math.PI*22+u*12)*.85;g.push(new P(h,x,0))}n=new Ft(new it().setFromPoints(g),new wt({color:"#45d18b"})),e.scene.add(n)}function c(u=s){s={...u},r=0,o=[],l(0)}function p(u){r+=u,l(r);const g=a(),_=Math.cos(Math.PI*g*r);o.push({time:r,value:_}),o.length>500&&o.shift()}function f(u,g,_){const m=a(),d=_*.55;u.strokeStyle="#69d5f5",u.lineWidth=1.8,u.beginPath();for(let h=0;h<=120;h++){const v=h/120,x=16+v*(g-32),M=d-Math.cos(Math.PI*(m*.25)*v)*Math.sin(v*Math.PI*20)*(_*.34);h===0?u.moveTo(x,M):u.lineTo(x,M)}u.stroke(),u.fillStyle="#ffd166",u.font="bold 11px Arial",u.fillText(`f₁=${s.f1}Hz · f₂=${s.f2}Hz · Beat=${m}Hz`,14,22)}return c(s),{reset:c,step:p,render:e.render,render2d:f,resize:e.resize,resetView:e.resetView,dispose:()=>{n&&(e.scene.remove(n),n.geometry.dispose(),n.material.dispose()),t.material?.map?.dispose(),t.material?.dispose(),e.dispose()},getTelemetry:()=>{const u=a();return{time:r,series:o,range:[-1.5,1.5],metrics:[{label:"Beat Freq",value:`${u} Hz`},{label:"Avg Freq",value:`${((s.f1+s.f2)/2).toFixed(0)} Hz`},{label:"f₁",value:`${s.f1} Hz`},{label:"f₂",value:`${s.f2} Hz`}],meta:[["Lab","Beats 3D"],["beat_Hz",u]]}}}}},Dg={id:"photoelectric-3d",unit:"Unit 5 · Waves & Modern Physics",title:"Photoelectric Effect (3D)",apparatus:"Vacuum tube, cathode plate & UV/visible beam",mode:"3D",description:"Test threshold frequency (f₀), max kinetic energy (K_max = hf - φ), and photocurrent.",formulas:["K_max = h f - φ","e V₀ = K_max"],controls:[{id:"freq",label:"Frequency (f)",min:3,max:15,step:.5,value:9.5,unit:" ×10¹⁴Hz",decimals:1},{id:"phi",label:"Work function (φ)",min:1.5,max:5,step:.1,value:2.5,unit:" eV",decimals:1},{id:"V",label:"Retarding V",min:0,max:5,step:.1,value:.8,unit:" V",decimals:1}],mount({scene3dMount:i}){const e=et(i,[.2,2.1,7.2],[0,1,0]),t=new ne(new gt(1.15,1.15,4.4,24,1,!0),new ui({color:"#aee8ff",transparent:!0,opacity:.25,side:Lt}));t.rotation.z=Math.PI/2,t.position.set(0,1.1,0),e.scene.add(t);const n=new ne(new Ze(.18,1.7,1.3),new Me({color:"#d69b32",metalness:.8,roughness:.25}));n.position.set(-1.6,1.1,0);const s=new ne(new Ze(.18,1.7,1.3),new Me({color:"#69d5f5",metalness:.8,roughness:.25}));s.position.set(1.6,1.1,0),e.scene.add(n,s);const r=De("Cathode","#ffd166",.48);r.position.set(-1.6,2.25,.2);const o=De("Anode","#69d5f5",.48);o.position.set(1.6,2.25,.2),e.scene.add(r,o);const a=[],l=new Ht({color:"#45d18b"});for(let h=0;h<10;h++){const v=new ne(new Dt(.075,10,8),l);e.scene.add(v),a.push(v)}let c={freq:9.5,phi:2.5,V:.8},p=0,f=0,u=[];function g(){const v=41357e-19*c.freq*1e14,x=Math.max(0,v-c.phi),M=v>c.phi,T=M&&c.V<x?(x-c.V)*1.4:0;return{energy:v,kMax:x,emitted:M,current:T}}function _(h=c){c={...h},p=0,f=0,u=[],a.forEach((v,x)=>v.position.set(-1.45+x*.25,1.1,0))}function m(h){p+=h;const{emitted:v,current:x}=g();v&&x>0&&(f=(f+h*Math.min(2.6,.6+x*.35))%1,a.forEach((M,T)=>{const b=(T/a.length+f)%1;M.position.set(-1.45+b*2.9,1.1+Math.sin(b*Math.PI*2+T)*.32,0)})),u.push({time:p,value:x}),u.length>500&&u.shift()}function d(h,v,x){const{energy:M,kMax:T,emitted:b,current:A}=g();h.fillStyle="#d8f1ff",h.font="bold 11px Arial",h.fillText(`hν = ${M.toFixed(2)} eV · K_max = ${T.toFixed(2)} eV`,16,26),h.fillStyle=b?"#45d18b":"#ff5252",h.fillText(b?`Emission ON · I = ${A.toFixed(2)} μA`:"Below threshold (f < f₀)",16,52);const w=Math.min(v-40,Math.max(8,T/4*(v-40)));h.fillStyle="#ffd166",h.fillRect(20,x-38,w,14)}return _(c),{reset:_,step:m,render:e.render,render2d:d,resize:e.resize,resetView:e.resetView,dispose:()=>{[r,o].forEach(h=>{h.material?.map?.dispose(),h.material?.dispose()}),e.dispose()},getTelemetry:()=>{const{kMax:h,emitted:v,current:x}=g();return{time:p,series:u,range:[-2,10],metrics:[{label:"K_max",value:`${h.toFixed(2)} eV`},{label:"Current",value:`${x.toFixed(2)} μA`},{label:"Status",value:v?"Active":"Cut-off"},{label:"Work φ",value:`${c.phi.toFixed(1)} eV`}],meta:[["Lab","Photoelectric 3D"],["K_max_eV",h.toFixed(2)]]}}}}},Lg={id:"radioactive-decay-3d",unit:"Unit 5 · Waves & Modern Physics",title:"Radioactive Decay (3D)",apparatus:"3D parent/daughter nuclei lattice & counter",mode:"3D",description:"Observe exponential decay N(t) = N₀ e^(-λt) and half-life (T₁/₂) with 2D curve and live N plot.",formulas:["N(t) = N₀ (1/2)^(t / T₁/₂)","λ = ln(2) / T₁/₂"],controls:[{id:"N0",label:"Initial nuclei (N₀)",min:20,max:120,step:10,value:80,unit:"",decimals:0},{id:"halfLife",label:"Half-life (T₁/₂)",min:1,max:10,step:.5,value:3.5,unit:" s",decimals:1}],mount({scene3dMount:i}){const e=et(i,[.2,2.4,7.6],[0,1,0]),t=new ht;e.scene.add(t);const n=new Me({color:"#ff5252",roughness:.3}),s=new Me({color:"#45d18b",roughness:.3}),r=48,o=[];for(let d=0;d<r;d++){const h=new ne(new Dt(.16,14,12),n),v=d%8,x=Math.floor(d/8);h.position.set(-2.1+v*.6,.25+x*.52,(d%3-1)*.45),t.add(h),o.push(h)}const a=De("N(t)","#ffd166",.52);a.position.set(0,3.45,.2),e.scene.add(a);let l={N0:80,halfLife:3.5},c=0,p=[];function f(){return l.N0*Math.pow(.5,c/Math.max(.1,l.halfLife))}function u(){const d=Math.max(0,Math.min(1,f()/Math.max(1,l.N0))),h=Math.round(d*o.length);o.forEach((v,x)=>{v.material=x<h?n:s})}function g(d=l){l={...d},c=0,p=[],u()}function _(d){c+=d;const h=f();u(),p.push({time:c,value:h}),p.length>500&&p.shift()}function m(d,h,v){const x=f(),M=34,T=26;d.strokeStyle="#6da4c9",d.beginPath(),d.moveTo(M,18),d.lineTo(M,v-T),d.lineTo(h-16,v-T),d.stroke(),d.strokeStyle="#ff6b6b",d.lineWidth=2.2,d.beginPath();for(let b=0;b<=40;b++){const A=b/40*12,w=l.N0*Math.pow(.5,A/Math.max(.1,l.halfLife)),S=M+b/40*(h-M-24),y=v-T-w/Math.max(1,l.N0)*(v-T-28);b===0?d.moveTo(S,y):d.lineTo(S,y)}d.stroke(),d.fillStyle="#ffd166",d.font="bold 11px Arial",d.fillText(`N = ${x.toFixed(1)} / ${l.N0} · T½ = ${l.halfLife}s`,M+8,28)}return g(l),{reset:g,step:_,render:e.render,render2d:m,resize:e.resize,resetView:e.resetView,dispose:()=>{a.material?.map?.dispose(),a.material?.dispose(),n.dispose(),s.dispose(),e.dispose()},getTelemetry:()=>{const d=f(),h=Math.LN2/Math.max(.1,l.halfLife);return{time:c,series:p,range:[-20,130],metrics:[{label:"Remaining N",value:d.toFixed(1)},{label:"Decay λ",value:`${h.toFixed(3)} /s`},{label:"Half-life",value:`${l.halfLife.toFixed(1)} s`},{label:"Activity",value:(h*d).toFixed(1)}],meta:[["Lab","Radioactive Decay 3D"],["N",d.toFixed(1)]]}}}}},Ig={id:"bohr-atom-3d",unit:"Unit 5 · Waves & Modern Physics",title:"Bohr Atom & Orbits (3D)",apparatus:"3D nucleus, quantized shells & orbiting electron",mode:"3D",description:"Explore quantized radii (r_n = n² a₀), energy levels (-13.6/n² eV), and orbital speed.",formulas:["r_n = n² a₀","E_n = -13.6 / n² eV"],controls:[{id:"n",label:"Orbit quantum (n)",min:1,max:4,step:1,value:2,unit:"",decimals:0},{id:"Z",label:"Atomic number (Z)",min:1,max:3,step:1,value:1,unit:"",decimals:0}],mount({scene3dMount:i}){const e=et(i,[.2,2.5,6.8],[0,1,0]),t=new ne(new Dt(.26,20,16),new Me({color:"#ff5252",roughness:.25}));t.position.set(0,1,0),e.scene.add(t);const n=[];for(let d=1;d<=4;d++){const h=new ne(new hi(d*.55,.015,10,48),new Ht({color:d===2?"#45d18b":"#5c7f99"}));h.rotation.x=Math.PI/2,h.position.set(0,1,0),e.scene.add(h),n.push(h)}const s=new ne(new Dt(.11,16,12),new Ht({color:"#ffd166"}));e.scene.add(s);let r=De("n = 2","#45d18b",.5);r.position.set(0,2.65,.2),e.scene.add(r);let o={n:2,Z:1},a=0,l=0,c=[];function p(){return-13.6*o.Z*o.Z/(o.n*o.n)}function f(d){d&&(e.scene.remove(d),d.material?.map?.dispose(),d.material?.dispose())}function u(){n.forEach((d,h)=>{const v=h+1===o.n;d.material.color.set(v?"#45d18b":"#4a6b82")}),f(r),r=De(`n = ${o.n}`,"#45d18b",.5),r.position.set(0,2.65,.2),e.scene.add(r)}function g(d=o){o={...d},a=0,l=0,c=[],u();const h=o.n*.55;s.position.set(h,1,0)}function _(d){a+=d;const h=4.5*o.Z/(o.n*o.n);l+=h*d;const v=o.n*.55;s.position.set(Math.cos(l)*v,1,Math.sin(l)*v),c.push({time:a,value:p()}),c.length>500&&c.shift()}function m(d,h,v){const x=p(),M=28;for(let T=1;T<=4;T++){const b=32+(T-1)*32;if(b>v-18)break;const A=T===o.n;d.strokeStyle=A?"#45d18b":"#5c7f99",d.lineWidth=A?2.6:1.3,d.beginPath(),d.moveTo(M,b),d.lineTo(h-M,b),d.stroke();const w=-13.6*o.Z*o.Z/(T*T);d.fillStyle=A?"#ffd166":"#9fc5e0",d.font="bold 11px Arial",d.fillText(`n=${T}: ${w.toFixed(2)} eV`,M+6,b-5)}d.fillStyle="#d8f1ff",d.fillText(`Active E = ${x.toFixed(2)} eV`,h-122,v-10)}return g(o),{reset:g,step:_,render:e.render,render2d:m,resize:e.resize,resetView:e.resetView,dispose:()=>{f(r),e.dispose()},getTelemetry:()=>{const d=p(),h=o.n*o.n*.529;return{time:a,series:c,range:[-60,20],metrics:[{label:"Energy E_n",value:`${d.toFixed(2)} eV`},{label:"Radius r_n",value:`${h.toFixed(2)} Å`},{label:"Shell n",value:`${o.n}`},{label:"Z",value:`${o.Z}`}],meta:[["Lab","Bohr Atom 3D"],["E_eV",d.toFixed(2)]]}}}}},Ug={id:"de-broglie-3d",unit:"Unit 5 · Waves & Modern Physics",title:"De Broglie Matter Wave (3D)",apparatus:"Electron beam & 3D wave packet",mode:"3D",description:"Visualize matter wavelength (λ = h / p) as accelerating voltage changes electron momentum.",formulas:["λ = h / p","λ_e ≈ 1.227 / √V nm"],controls:[{id:"V",label:"Accelerating V",min:10,max:500,step:10,value:150,unit:" V",decimals:0},{id:"amp",label:"Packet amp",min:.2,max:1,step:.05,value:.65,unit:"",decimals:2}],mount({scene3dMount:i}){const e=et(i,[.2,2.2,7.6],[0,1,0]),t=De("λ_dB","#69d5f5",.54);t.position.set(0,2.35,.2),e.scene.add(t);let n=null,s={V:150,amp:.65},r=0,o=[];function a(){return 1.227/Math.sqrt(Math.max(1,s.V))}function l(u){n&&(e.scene.remove(n),n.geometry.dispose(),n.material.dispose());const g=a(),_=Math.min(34,Math.max(6,12/Math.max(.05,g))),m=[];for(let d=0;d<=140;d++){const h=d/140,v=-3.4+h*6.8,M=1.05+Math.exp(-Math.pow((h-.5)*4.2,2))*s.amp*Math.sin(h*Math.PI*_-u*10);m.push(new P(v,M,0))}n=new Ft(new it().setFromPoints(m),new wt({color:"#69d5f5"})),e.scene.add(n)}function c(u=s){s={...u},r=0,o=[],l(0)}function p(u){r+=u,l(r),o.push({time:r,value:a()*10}),o.length>500&&o.shift()}function f(u,g,_){const m=a(),d=_*.56,h=Math.min(36,Math.max(6,12/Math.max(.05,m)));u.strokeStyle="#69d5f5",u.lineWidth=2,u.beginPath();for(let v=0;v<=120;v++){const x=v/120,M=16+x*(g-32),T=Math.exp(-Math.pow((x-.5)*4.2,2)),b=d-T*Math.sin(x*Math.PI*h)*(_*.34);v===0?u.moveTo(M,b):u.lineTo(M,b)}u.stroke(),u.fillStyle="#ffd166",u.font="bold 11px Arial",u.fillText(`V = ${s.V} V · λ = ${m.toFixed(3)} nm`,14,22)}return c(s),{reset:c,step:p,render:e.render,render2d:f,resize:e.resize,resetView:e.resetView,dispose:()=>{n&&(e.scene.remove(n),n.geometry.dispose(),n.material.dispose()),t.material?.map?.dispose(),t.material?.dispose(),e.dispose()},getTelemetry:()=>{const u=a();return{time:r,series:o,range:[-2,12],metrics:[{label:"Wavelength",value:`${u.toFixed(3)} nm`},{label:"Voltage V",value:`${s.V} V`},{label:"Momentum p",value:`${(Math.sqrt(s.V)*.054).toFixed(2)}e-24`},{label:"Particle",value:"Electron"}],meta:[["Lab","De Broglie 3D"],["lambda_nm",u.toFixed(3)]]}}}}},Fg=[{lab:eg,apparatus:["Retort stand","String","Bob","Stopwatch"]},{lab:tg,apparatus:["3D launcher","Test sphere","Floor grid"]},{lab:ng,apparatus:["3D axes","Force arrows A & B","Resultant gauge"]},{lab:ig,apparatus:["Inclined plane","Test block","Protractor"]},{lab:sg,apparatus:["Central stand","String & bob","Orbit ring"]},{lab:rg,apparatus:["Helical spring","Weights","Scale"]},{lab:og,apparatus:["Rotating disc","Axle","Radial markers"]},{lab:ag,apparatus:["Banked track","Vehicle block","Protractor"]},{lab:lg,apparatus:["Gas chamber","Piston","Thermometer"]},{lab:cg,apparatus:["Metal rod","Burner","Gauge"]},{lab:hg,apparatus:["Calorimeter","Liquid","Thermometer"]},{lab:ug,apparatus:["Hot/cold blocks","Metal bar","Sensors"]},{lab:dg,apparatus:["Parallel plates","Dielectric slab","DC supply"]},{lab:fg,apparatus:["DC source","Resistor","Ammeter"]},{lab:pg,apparatus:["Point charges","Field probe","Grid"]},{lab:mg,apparatus:["4-arm bridge","Galvanometer","Battery"]},{lab:gg,apparatus:["1m wire","Jockey","Resistance box"]},{lab:_g,apparatus:["Resistor","Inductor coil","Capacitor"]},{lab:vg,apparatus:["Conductor","B-field loops","DC supply"]},{lab:xg,apparatus:["Solenoid coil","Bar magnet","EMF meter"]},{lab:Mg,apparatus:["10m wire","Driver cell","Null jockey"]},{lab:Sg,apparatus:["Curved mirror","Optical rail","Screen"]},{lab:Eg,apparatus:["3D lens","Optical rail","Image plane"]},{lab:Tg,apparatus:["Glass prism","White source","Spectrum screen"]},{lab:wg,apparatus:["Glass block","Laser source","Protractor"]},{lab:Ag,apparatus:["Vibrator","Stretched string","Bridge"]},{lab:Rg,apparatus:["Double slit","Laser source","Screen"]},{lab:Cg,apparatus:["Moving source","Wavefront rings","Detector"]},{lab:Pg,apparatus:["Dual tuning forks","Mixer","Oscilloscope"]},{lab:Dg,apparatus:["Vacuum tube","Cathode/Anode","UV lamp"]},{lab:Lg,apparatus:["Nuclei sample","Shielding","GM counter"]},{lab:Ig,apparatus:["Nucleus","Quantized shells","Electron"]},{lab:Ug,apparatus:["Electron gun","Wave packet","Detector"]}],Gi=Fg.map(i=>i.lab);function Ng(i,e,t){const s=[["SAM Physics 3D Lab"],...e,[],["t","value"],...t.map(l=>[l.time.toFixed(3),l.value.toFixed(3)])].map(l=>l.map(c=>'"'+String(c??"").replaceAll('"','""')+'"').join(",")).join(`
`),r=new Blob(["\uFEFF"+s],{type:"text/csv;charset=utf-8"}),o=URL.createObjectURL(r),a=document.createElement("a");a.href=o,a.download=i,a.click(),setTimeout(()=>URL.revokeObjectURL(o),1e3)}const pt=i=>document.getElementById(i);function yr(i){console.error(i);const e=document.createElement("pre");e.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:9999;background:#3b0d16;color:#ffd6dc;padding:12px;border-radius:10px;font-size:12px;white-space:pre-wrap;",e.textContent="Lab Error: "+(i?.stack||i?.message||String(i)),document.body.appendChild(e)}window.addEventListener("error",i=>yr(i.error||i.message));window.addEventListener("unhandledrejection",i=>yr(i.reason));const gr=pt("unitSelect"),cs=pt("labSelect"),uo=pt("labList"),Og=pt("controls"),Bg=pt("metrics"),zg=pt("formulas"),Vc=pt("scene"),ss=pt("diagram2d"),Oe=ss?.getContext("2d"),rs=pt("chart"),Ye=rs?.getContext("2d");let Jn=Gi[0],Vt=null,zt={},oi=!1,ar=0;const fo=1/120;let Wi=1,Sr=0;const Hc=[...new Set(Gi.map(i=>i.unit))];gr.innerHTML=Hc.map(i=>`<option value="${i}">${i}</option>`).join("");function ba(i,e=null){const t=Gi.filter(n=>n.unit===i);return cs.innerHTML=t.map(n=>`<option value="${n.id}">${n.title}</option>`).join(""),e&&(cs.value=e),t.find(n=>n.id===cs.value)||t[0]}function kg(){uo&&(uo.innerHTML=Gi.map(i=>`
    <button type="button" class="lab-chip" data-id="${i.id}">
      <small>${i.unit}</small>
      <span>${i.title}</span>
    </button>
  `).join(""),uo.querySelectorAll(".lab-chip").forEach(i=>{i.onclick=()=>{const e=Gi.find(t=>t.id===i.dataset.id);e&&(gr.value=e.unit,ba(e.unit,e.id),br(e),window.scrollTo({top:0,behavior:"smooth"}))}}))}function Vg(i){zt={},Og.innerHTML=i.controls.map(e=>(zt[e.id]=e.value,`
      <div class="control">
        <label for="ctrl_${e.id}">
          ${e.label} <strong id="val_${e.id}">${Number(e.value).toFixed(e.decimals)}${e.unit}</strong>
        </label>
        <input id="ctrl_${e.id}" type="range" min="${e.min}" max="${e.max}" step="${e.step}" value="${e.value}">
      </div>`)).join(""),i.controls.forEach(e=>{pt(`ctrl_${e.id}`).addEventListener("input",t=>{zt[e.id]=Number(t.target.value),pt(`val_${e.id}`).textContent=`${zt[e.id].toFixed(e.decimals)}${e.unit}`,oi=!1,Vt?.reset?.(zt)})})}function br(i){oi=!1,ar=0;try{Vt?.dispose?.()}catch{}Jn=i,pt("labUnit").textContent=i.unit.toUpperCase(),pt("labTitle").textContent=i.title,pt("labDesc").textContent=i.description,pt("labApparatus").textContent=i.apparatus,zg.innerHTML=i.formulas.map(e=>`<div class="formula">${e}</div>`).join(""),Vg(i),Vt=i.mount({scene3dMount:Vc}),Vt?.reset?.(zt),Ea()}function ql(i,e,t,n,s){const r=n>=0?-1:1,o=Math.max(14,Math.min(72,Math.abs(n)));i.strokeStyle=s,i.fillStyle=s,i.lineWidth=3,i.beginPath(),i.moveTo(e,t),i.lineTo(e,t+r*o),i.stroke(),i.beginPath(),i.moveTo(e,t+r*o),i.lineTo(e-6,t+r*(o-10)),i.lineTo(e+6,t+r*(o-10)),i.closePath(),i.fill()}function Hg(i){const e=ss?.clientWidth||0,t=ss?.clientHeight||0;if(!e||!t||!Oe)return;const n=Math.min(window.devicePixelRatio||1,2);ss.width=e*n,ss.height=t*n,Oe.setTransform(n,0,0,n,0,0);const s=Oe.createLinearGradient(0,0,0,t);if(s.addColorStop(0,"#13324d"),s.addColorStop(1,"#0b1e2f"),Oe.fillStyle=s,Oe.fillRect(0,0,e,t),Vt?.render2d){Vt.render2d(Oe,e,t,i);return}const r=t*.56;if(Oe.strokeStyle="#6da4c9",Oe.setLineDash([5,5]),Oe.beginPath(),Oe.moveTo(12,r),Oe.lineTo(e-12,r),Oe.stroke(),Oe.setLineDash([]),Oe.fillStyle="#d8f1ff",Oe.font="bold 12px Arial",Oe.fillText(`${Jn.title} — 2D Schematic`,14,22),Jn.id==="mirror-3d"||Jn.id==="lens-3d"){const u=Jn.id==="lens-3d",g=Math.round(zt.type??0),_=Number(zt.f??1.8),m=Number(zt.u??3),d=u?e*.52:e*.78,h=Math.min(34,e*.35/Math.max(2,m));if(Oe.strokeStyle=u?"#69d5f5":"#f3f9ff",Oe.lineWidth=3,Oe.beginPath(),u)Oe.ellipse(d,r,g===0?14:6,62,0,0,Math.PI*2);else{const w=g===0?-18:18;Oe.moveTo(d+w,r-62),Oe.quadraticCurveTo(d,r,d+w,r+62)}Oe.stroke();const v=u?g===0?_:-_:g===0?-_:_,x=u?1/v+1/-m:1/v-1/-m,M=Math.abs(x)>1e-4?1/x:1/0,T=Number.isFinite(M)?u?M/-m:-M/-m:0,b=d-m*h,A=44;if(ql(Oe,b,r,A,"#ffd166"),Number.isFinite(M)&&Math.abs(M)<16){const w=d+M*h,S=A*T;ql(Oe,w,r,S,M>0===u?"#45d18b":"#69d5f5"),Oe.strokeStyle="#ff8a8a",Oe.lineWidth=1.6,Oe.beginPath(),Oe.moveTo(b,r-A),Oe.lineTo(d,r-A),Oe.lineTo(w,r-Math.max(-72,Math.min(72,S))),Oe.stroke()}return}if(Jn.id==="pendulum"){const u=Number(zt.L??1),g=Number(zt.deg??20),m=(i?.series?.at(-1)?.value??g)*Math.PI/180,d=e*.5,h=36,v=Math.min(t-70,u*110),x=d+Math.sin(m)*v,M=h+Math.cos(m)*v;Oe.strokeStyle="#e5edf4",Oe.lineWidth=2,Oe.beginPath(),Oe.moveTo(d,h),Oe.lineTo(x,M),Oe.stroke(),Oe.fillStyle="#69d5f5",Oe.beginPath(),Oe.arc(x,M,11,0,Math.PI*2),Oe.fill();return}const o=Number(zt.u??18),a=Number(zt.angle??45)*Math.PI/180,l=Number(zt.g??9.81),c=2*o*Math.sin(a)/l,p=Math.max(1,o*Math.cos(a)*c),f=Math.max(1,o*Math.sin(a)**2/(2*l));Oe.strokeStyle="#69d5f5",Oe.lineWidth=2,Oe.beginPath();for(let u=0;u<=50;u++){const g=u/50*c,_=24+o*Math.cos(a)*g/p*(e-48),m=t-24-(o*Math.sin(a)*g-.5*l*g*g)/f*(t-62);u===0?Oe.moveTo(_,m):Oe.lineTo(_,m)}Oe.stroke()}function Gg(i){const e=rs?.clientWidth||0,t=rs?.clientHeight||0;if(!e||!t||!Ye)return;const n=Math.min(window.devicePixelRatio||1,2);rs.width=e*n,rs.height=t*n,Ye.setTransform(n,0,0,n,0,0),Ye.clearRect(0,0,e,t);const s=42,r=e-18,o=22,a=t-24,l=Math.max(10,r-s),c=Math.max(10,a-o),p=o+c/2;Ye.strokeStyle="#dce7f0",Ye.lineWidth=1;for(let v=0;v<=4;v++){const x=o+c*v/4;Ye.beginPath(),Ye.moveTo(s,x),Ye.lineTo(r,x),Ye.stroke()}for(let v=0;v<=4;v++){const x=s+l*v/4;Ye.beginPath(),Ye.moveTo(x,o),Ye.lineTo(x,a),Ye.stroke()}Ye.strokeStyle="#7c99b0",Ye.lineWidth=1.4,Ye.beginPath(),Ye.moveTo(s,p),Ye.lineTo(r,p),Ye.moveTo(s,o),Ye.lineTo(s,a),Ye.stroke(),Ye.fillStyle="#173b56",Ye.font="bold 10px Arial",Ye.fillText("+Y",12,o+6),Ye.fillText("0",22,p+4),Ye.fillText("-Y",12,a),Ye.fillText("-X",s-2,t-6),Ye.fillText("+X",r-18,t-6);const f=i?.series;if(!f||f.length<2){Ye.fillStyle="#5c7285",Ye.font="12px Arial",Ye.fillText("Press ▶ Start to plot live telemetry",s+16,p-8);return}const[u,g]=i.range||[-10,10],_=f.at(-1).time,m=Math.max(2,6/Wi),d=Math.max(m,_+Sr),h=Math.max(0,d-m);Ye.strokeStyle="#0879d9",Ye.lineWidth=2.2,Ye.beginPath(),f.forEach((v,x)=>{const M=s+(v.time-h)/Math.max(.1,d-h)*l,T=(v.value-u)/(g-u||1),b=a-T*c;x===0?Ye.moveTo(M,b):Ye.lineTo(M,b)}),Ye.stroke()}function Ea(){if(!Vt?.getTelemetry)return;const i=Vt.getTelemetry();Bg.innerHTML=(i.metrics||[]).map(e=>`
    <article class="metric"><span>${e.label}</span><strong>${e.value}</strong></article>
  `).join(""),Hg(i),Gg(i)}gr.addEventListener("change",()=>br(ba(gr.value)));cs.addEventListener("change",()=>br(Gi.find(i=>i.id===cs.value)));pt("start").onclick=()=>{oi=!0};pt("pause").onclick=()=>{oi=!1};pt("reset").onclick=()=>{oi=!1,Vt?.reset?.(zt),Ea()};pt("resetView").onclick=()=>Vt?.resetView?.();pt("csv").onclick=()=>{const i=Vt?.getTelemetry?.();i&&Ng(`SAM-${Jn.id}.csv`,i.meta||[],i.series||[])};pt("pdf").onclick=()=>window.print();let Ta=0,wa=0,Xi=!1;pt("watchStart").onclick=()=>{Xi||(wa=performance.now(),Xi=!0)};pt("watchPause").onclick=()=>{Xi&&(Ta+=(performance.now()-wa)/1e3,Xi=!1)};pt("watchReset").onclick=()=>{Xi=!1,Ta=0,pt("watch").textContent="00:00.00"};new ResizeObserver(()=>Vt?.resize?.()).observe(Vc);let $l=performance.now();function Gc(i){requestAnimationFrame(Gc);const e=Math.min((i-$l)/1e3,.05);$l=i;try{if(oi&&Vt?.step)for(ar+=e;ar>=fo;)Vt.step(fo),ar-=fo;Vt?.render?.(),Ea()}catch(n){oi=!1,yr(n)}const t=Ta+(Xi?(performance.now()-wa)/1e3:0);pt("watch").textContent=`${String(Math.floor(t/60)).padStart(2,"0")}:${(t%60).toFixed(2).padStart(5,"0")}`}try{kg(),br(ba(Hc[0])),requestAnimationFrame(Gc)}catch(i){yr(i)}document.getElementById("plotZoomIn")?.addEventListener("click",()=>{Wi=Math.min(4,Wi*1.35)});document.getElementById("plotZoomOut")?.addEventListener("click",()=>{Wi=Math.max(.4,Wi/1.35)});document.getElementById("plotLeft")?.addEventListener("click",()=>{Sr-=1.5});document.getElementById("plotRight")?.addEventListener("click",()=>{Sr+=1.5});document.getElementById("plotReset")?.addEventListener("click",()=>{Wi=1,Sr=0});
