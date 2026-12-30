var qa=2;var zr=0,$i=1,$t=2;var Sa=1,Gs=2;var Ya=5,Ea=100;var Za=201;var Ta=204,Ss=205;var $a=0,Ka=1,Ja=2,Es=3,ja=4,Qa=5,tl=6,el=7,uc=0;var nl=4;var il=300;var Oi=1e3,hi=1001,Aa=1002,Ra=1003;var An=1006;var po=1008;var sl=1009;var rl=1015,mo=1016;var go=1023;var dc=1028;var Ts=2300,Or=2301,Nr=2302,Ca=2400,Ia=2401,Pa=2402;var pc=0;var Ki="",Pe="srgb",La="srgb-linear",ka="linear",Br="srgb";var ci=7680;var Da=519;var Fa=35044,ol=35048;var Vn=2e3,Hr=2001;var Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ko=Math.PI/180,Ua=180/Math.PI;function Ji(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Se[s&255]+Se[s>>8&255]+Se[s>>16&255]+Se[s>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[n&255]+Se[n>>8&255]+Se[n>>16&255]+Se[n>>24&255]).toLowerCase()}function It(s,t,e){return Math.max(t,Math.min(e,s))}function Sh(s,t){return(s%t+t)%t}function Jo(s,t,e){return(1-e)*s+e*t}function ds(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Be(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var j=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(It(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],m=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=m;return}if(u!==m||l!==d||c!==f||h!==p){let y=1-a,w=l*d+c*f+h*p+u*m,_=w>=0?1:-1,v=1-w*w;if(v>Number.EPSILON){let S=Math.sqrt(v),b=Math.atan2(S,w*_);y=Math.sin(y*b)/S,a=Math.sin(a*b)/S}let x=a*_;if(l=l*y+d*x,c=c*y+f*x,h=h*y+p*x,u=u*y+m*x,y===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(It(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this.z=It(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this.z=It(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jo.copy(this).projectOnVector(t),this.sub(jo)}reflect(t){return this.sub(jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(It(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new L,Fl=new rn,At=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=i[0],y=i[3],w=i[6],_=i[1],v=i[4],x=i[7],S=i[2],b=i[5],g=i[8];return r[0]=o*m+a*_+l*S,r[3]=o*y+a*v+l*b,r[6]=o*w+a*x+l*g,r[1]=c*m+h*_+u*S,r[4]=c*y+h*v+u*b,r[7]=c*w+h*x+u*g,r[2]=d*m+f*_+p*S,r[5]=d*y+f*v+p*b,r[8]=d*w+f*x+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(i*c-h*n)*m,t[2]=(a*n-i*o)*m,t[3]=d*m,t[4]=(h*e-i*l)*m,t[5]=(i*r-a*e)*m,t[6]=f*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qo.makeScale(t,e)),this}rotate(t){return this.premultiply(Qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qo=new At;function mc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Na(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var Ul={};function Ba(s){s in Ul||(Ul[s]=!0,console.warn(s))}var Nl=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eh(){let s={enabled:!0,workingColorSpace:La,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Br&&(i.r=Tn(i.r),i.g=Tn(i.g),i.b=Tn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Br&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ki?ka:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ba("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ba("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[La]:{primaries:t,whitePoint:n,transfer:ka,toXYZ:Nl,fromXYZ:Bl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:Nl,fromXYZ:Bl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),s}var $e=Eh();function Tn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ri,Vr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ri===void 0&&(Ri=Na("canvas")),Ri.width=t.width,Ri.height=t.height;let i=Ri.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ri}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Na("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Tn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Tn(e[n]/255)*255):e[n]=Tn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Th=0,As=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ta(i[o].image)):r.push(ta(i[o]))}else r=ta(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ta(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ah=0,ea=new L,on=class s extends Wn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=hi,i=hi,r=An,o=po,a=go,l=sl,c=s.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Ji(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==il)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=il;on.DEFAULT_ANISOTROPY=1;var We=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],m=l[2],y=l[6],w=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(p-y)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(p+y)<.1&&Math.abs(c+f+w-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(f+1)/2,S=(w+1)/2,b=(h+d)/4,g=(u+m)/4,T=(p+y)/4;return v>x&&v>S?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=b/n,r=g/n):x>S?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=b/i,r=T/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=g/r,i=T/r),this.set(n,i,r,e),this}let _=Math.sqrt((y-p)*(y-p)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(y-p)/_,this.y=(u-m)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+w-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=It(this.x,t.x,e.x),this.y=It(this.y,t.y,e.y),this.z=It(this.z,t.z,e.z),this.w=It(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=It(this.x,t,e),this.y=It(this.y,t,e),this.z=It(this.z,t,e),this.w=It(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wr=class extends Wn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new on(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new As(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Wr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}};var mn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,en):en.fromBufferAttribute(r,o),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)),fr.applyMatrix4(t.matrixWorld),this.union(fr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ps),ur.subVectors(this.max,ps),Ci.subVectors(t.a,ps),Ii.subVectors(t.b,ps),Pi.subVectors(t.c,ps),Fn.subVectors(Ii,Ci),Un.subVectors(Pi,Ii),ri.subVectors(Ci,Pi);let e=[0,-Fn.z,Fn.y,0,-Un.z,Un.y,0,-ri.z,ri.y,Fn.z,0,-Fn.x,Un.z,0,-Un.x,ri.z,0,-ri.x,-Fn.y,Fn.x,0,-Un.y,Un.x,0,-ri.y,ri.x,0];return!na(e,Ci,Ii,Pi,ur)||(e=[1,0,0,0,1,0,0,0,1],!na(e,Ci,Ii,Pi,ur))?!1:(dr.crossVectors(Fn,Un),e=[dr.x,dr.y,dr.z],na(e,Ci,Ii,Pi,ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_n=[new L,new L,new L,new L,new L,new L,new L,new L],en=new L,fr=new mn,Ci=new L,Ii=new L,Pi=new L,Fn=new L,Un=new L,ri=new L,ps=new L,ur=new L,dr=new L,oi=new L;function na(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){oi.fromArray(s,r);let a=i.x*Math.abs(oi.x)+i.y*Math.abs(oi.y)+i.z*Math.abs(oi.z),l=t.dot(oi),c=e.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Rh=new mn,ms=new L,ia=new L,gn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);let e=ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ms,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(ia)),this.expandByPoint(ms.copy(t.center).sub(ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bn=new L,sa=new L,pr=new L,Nn=new L,ra=new L,mr=new L,oa=new L,Hi=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){sa.copy(t).add(e).multiplyScalar(.5),pr.copy(e).sub(t).normalize(),Nn.copy(this.origin).sub(sa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(pr),a=Nn.dot(this.direction),l=-Nn.dot(pr),c=Nn.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let m=1/h;u*=m,d*=m,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(sa).addScaledVector(pr,d),f}intersectSphere(t,e){bn.subVectors(t.center,this.origin);let n=bn.dot(this.direction),i=bn.dot(bn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,i,r){ra.subVectors(e,t),mr.subVectors(n,t),oa.crossVectors(ra,mr);let o=this.direction.dot(oa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Nn.subVectors(this.origin,t);let l=a*this.direction.dot(mr.crossVectors(Nn,mr));if(l<0)return null;let c=a*this.direction.dot(ra.cross(Nn));if(c<0||l+c>o)return null;let h=-a*Nn.dot(oa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,p,m,y){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,m,y)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,m,y){let w=this.elements;return w[0]=t,w[4]=e,w[8]=n,w[12]=i,w[1]=r,w[5]=o,w[9]=a,w[13]=l,w[2]=c,w[6]=h,w[10]=u,w[14]=d,w[3]=f,w[7]=p,w[11]=m,w[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),o=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,m=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-m*c,e[9]=-a*l,e[2]=m-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,m=c*u;e[0]=d+m*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=m+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,m=c*u;e[0]=d-m*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=m-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,m=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+m,e[1]=l*u,e[5]=m*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,m=a*c;e[0]=l*h,e[4]=m-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-m*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,m=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+m,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ch,t,Ih)}lookAt(t,e,n){let i=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),Bn.crossVectors(n,He),Bn.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),Bn.crossVectors(n,He)),Bn.normalize(),gr.crossVectors(He,Bn),i[0]=Bn.x,i[4]=gr.x,i[8]=He.x,i[1]=Bn.y,i[5]=gr.y,i[9]=He.y,i[2]=Bn.z,i[6]=gr.z,i[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],y=n[10],w=n[14],_=n[3],v=n[7],x=n[11],S=n[15],b=i[0],g=i[4],T=i[8],M=i[12],E=i[1],A=i[5],R=i[9],C=i[13],I=i[2],k=i[6],D=i[10],F=i[14],U=i[3],O=i[7],V=i[11],X=i[15];return r[0]=o*b+a*E+l*I+c*U,r[4]=o*g+a*A+l*k+c*O,r[8]=o*T+a*R+l*D+c*V,r[12]=o*M+a*C+l*F+c*X,r[1]=h*b+u*E+d*I+f*U,r[5]=h*g+u*A+d*k+f*O,r[9]=h*T+u*R+d*D+f*V,r[13]=h*M+u*C+d*F+f*X,r[2]=p*b+m*E+y*I+w*U,r[6]=p*g+m*A+y*k+w*O,r[10]=p*T+m*R+y*D+w*V,r[14]=p*M+m*C+y*F+w*X,r[3]=_*b+v*E+x*I+S*U,r[7]=_*g+v*A+x*k+S*O,r[11]=_*T+v*R+x*D+S*V,r[15]=_*M+v*C+x*F+S*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],m=t[7],y=t[11],w=t[15];return p*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+m*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+y*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+w*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],m=t[13],y=t[14],w=t[15],_=u*y*c-m*d*c+m*l*f-a*y*f-u*l*w+a*d*w,v=p*d*c-h*y*c-p*l*f+o*y*f+h*l*w-o*d*w,x=h*m*c-p*u*c+p*a*f-o*m*f-h*a*w+o*u*w,S=p*u*l-h*m*l-p*a*d+o*m*d+h*a*y-o*u*y,b=e*_+n*v+i*x+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let g=1/b;return t[0]=_*g,t[1]=(m*d*r-u*y*r-m*i*f+n*y*f+u*i*w-n*d*w)*g,t[2]=(a*y*r-m*l*r+m*i*c-n*y*c-a*i*w+n*l*w)*g,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*g,t[4]=v*g,t[5]=(h*y*r-p*d*r+p*i*f-e*y*f-h*i*w+e*d*w)*g,t[6]=(p*l*r-o*y*r-p*i*c+e*y*c+o*i*w-e*l*w)*g,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*g,t[8]=x*g,t[9]=(p*u*r-h*m*r-p*n*f+e*m*f+h*n*w-e*u*w)*g,t[10]=(o*m*r-p*a*r+p*n*c-e*m*c-o*n*w+e*a*w)*g,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*g,t[12]=S*g,t[13]=(h*m*i-p*u*i+p*n*d-e*m*d-h*n*y+e*u*y)*g,t[14]=(p*a*i-o*m*i-p*n*l+e*m*l+o*n*y-e*a*y)*g,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*g,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,m=o*h,y=o*u,w=a*u,_=l*c,v=l*h,x=l*u,S=n.x,b=n.y,g=n.z;return i[0]=(1-(m+w))*S,i[1]=(f+x)*S,i[2]=(p-v)*S,i[3]=0,i[4]=(f-x)*b,i[5]=(1-(d+w))*b,i[6]=(y+_)*b,i[7]=0,i[8]=(p+v)*g,i[9]=(y-_)*g,i[10]=(1-(d+m))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Li.set(i[0],i[1],i[2]).length(),o=Li.set(i[4],i[5],i[6]).length(),a=Li.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],nn.copy(this);let c=1/r,h=1/o,u=1/a;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,e.setFromRotationMatrix(nn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Vn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(a===Vn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Hr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Vn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(a===Vn)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Hr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Li=new L,nn=new Ot,Ch=new L(0,0,0),Ih=new L(1,1,1),Bn=new L,gr=new L,He=new L,zl=new Ot,Ol=new rn,Le=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Le.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ph=0,Hl=new L,ki=new rn,Mn=new Ot,yr=new L,gs=new L,Lh=new L,kh=new rn,Vl=new L(1,0,0),Wl=new L(0,1,0),Gl=new L(0,0,1),Xl={type:"added"},Dh={type:"removed"},Di={type:"childadded",child:null},aa={type:"childremoved",child:null},me=class s extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new Le,n=new rn,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new At}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(Vl,t)}rotateY(t){return this.rotateOnAxis(Wl,t)}rotateZ(t){return this.rotateOnAxis(Gl,t)}translateOnAxis(t,e){return Hl.copy(t).applyQuaternion(this.quaternion),this.position.add(Hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vl,t)}translateY(t){return this.translateOnAxis(Wl,t)}translateZ(t){return this.translateOnAxis(Gl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(gs,yr,this.up):Mn.lookAt(yr,gs,this.up),this.quaternion.setFromRotationMatrix(Mn),i&&(Mn.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(Mn),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xl),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dh),aa.child=t,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xl),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,Lh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,kh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};me.DEFAULT_UP=new L(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=new L,wn=new L,la=new L,Sn=new L,Fi=new L,Ui=new L,ql=new L,ca=new L,ha=new L,fa=new L,ua=new We,da=new We,pa=new We,Hn=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),sn.subVectors(t,e),i.cross(sn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){sn.subVectors(i,e),wn.subVectors(n,e),la.subVectors(t,e);let o=sn.dot(sn),a=sn.dot(wn),l=sn.dot(la),c=wn.dot(wn),h=wn.dot(la),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(o,Sn.y),l.addScaledVector(a,Sn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return ua.setScalar(0),da.setScalar(0),pa.setScalar(0),ua.fromBufferAttribute(t,e),da.fromBufferAttribute(t,n),pa.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ua,r.x),o.addScaledVector(da,r.y),o.addScaledVector(pa,r.z),o}static isFrontFacing(t,e,n,i){return sn.subVectors(n,e),wn.subVectors(t,e),sn.cross(wn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),sn.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Fi.subVectors(i,n),Ui.subVectors(r,n),ca.subVectors(t,n);let l=Fi.dot(ca),c=Ui.dot(ca);if(l<=0&&c<=0)return e.copy(n);ha.subVectors(t,i);let h=Fi.dot(ha),u=Ui.dot(ha);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Fi,o);fa.subVectors(t,r);let f=Fi.dot(fa),p=Ui.dot(fa);if(p>=0&&f<=p)return e.copy(r);let m=f*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ui,a);let y=h*p-f*u;if(y<=0&&u-h>=0&&f-p>=0)return ql.subVectors(r,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(ql,a);let w=1/(y+m+d);return o=m*w,a=d*w,e.copy(n).addScaledVector(Fi,o).addScaledVector(Ui,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},xr={h:0,s:0,l:0};function ma(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=$e.workingColorSpace){return this.r=t,this.g=e,this.b=n,$e.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=$e.workingColorSpace){if(t=Sh(t,1),e=It(e,0,1),n=It(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ma(o,r,t+1/3),this.g=ma(o,r,t),this.b=ma(o,r,t-1/3)}return $e.colorSpaceToWorking(this,i),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=gc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return $e.workingToColorSpace(Ee.copy(this),t),Math.round(It(Ee.r*255,0,255))*65536+Math.round(It(Ee.g*255,0,255))*256+Math.round(It(Ee.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$e.workingColorSpace){$e.workingToColorSpace(Ee.copy(this),e);let n=Ee.r,i=Ee.g,r=Ee.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$e.workingColorSpace){return $e.workingToColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=Pe){$e.workingToColorSpace(Ee.copy(this),t);let e=Ee.r,n=Ee.g,i=Ee.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(xr);let n=Jo(zn.h,xr.h,e),i=Jo(zn.s,xr.s,e),r=Jo(zn.l,xr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new ot;ot.NAMES=gc;var Fh=0,Xn=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Sa,this.side=zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Ss,this.blendEquation=Ea,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Da,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Sa&&(n.blending=this.blending),this.side!==zr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ta&&(n.blendSrc=this.blendSrc),this.blendDst!==Ss&&(n.blendDst=this.blendDst),this.blendEquation!==Ea&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Da&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ve=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Le,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ue=new L,vr=new j,Uh=0,Ft=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fa,this.updateRanges=[],this.gpuType=rl,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vr.fromBufferAttribute(this,e),vr.applyMatrix3(t),this.setXY(e,vr.x,vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),i=Be(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),i=Be(i,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fa&&(t.usage=this.usage),t}};var Xr=class extends Ft{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends Ft{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var at=class extends Ft{constructor(t,e,n){super(new Float32Array(t),e,n)}},Nh=0,Ze=new Ot,ga=new me,Ni=new L,Ve=new mn,ys=new mn,xe=new L,xt=class s extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mc(t)?qr:Xr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new At().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return ga.lookAt(t),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ve.setFromBufferAttribute(r),this.morphTargetsRelative?(xe.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(xe),xe.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(xe)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(xe.addVectors(Ve.min,ys.min),Ve.expandByPoint(xe),xe.addVectors(Ve.max,ys.max),Ve.expandByPoint(xe)):(Ve.expandByPoint(ys.min),Ve.expandByPoint(ys.max))}Ve.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)xe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xe.fromBufferAttribute(a,c),l&&(Ni.fromBufferAttribute(t,c),xe.add(Ni)),i=Math.max(i,n.distanceToSquared(xe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new L,l[T]=new L;let c=new L,h=new L,u=new L,d=new j,f=new j,p=new j,m=new L,y=new L;function w(T,M,E){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,E),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,E),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let A=1/(f.x*p.y-p.x*f.y);isFinite(A)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(A),y.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(A),a[T].add(m),a[M].add(m),a[E].add(m),l[T].add(y),l[M].add(y),l[E].add(y))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,M=_.length;T<M;++T){let E=_[T],A=E.start,R=E.count;for(let C=A,I=A+R;C<I;C+=3)w(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let v=new L,x=new L,S=new L,b=new L;function g(T){S.fromBufferAttribute(i,T),b.copy(S);let M=a[T];v.copy(M),v.sub(S.multiplyScalar(S.dot(M))).normalize(),x.crossVectors(b,M);let A=x.dot(l[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,A)}for(let T=0,M=_.length;T<M;++T){let E=_[T],A=E.start,R=E.count;for(let C=A,I=A+R;C<I;C+=3)g(t.getX(C+0)),g(t.getX(C+1)),g(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),m=t.getX(d+1),y=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,y),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xe.fromBufferAttribute(t,e),xe.normalize(),t.setXYZ(e,xe.x,xe.y,xe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let m=0,y=l.length;m<y;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*h;for(let w=0;w<h;w++)d[p++]=c[f++]}return new Ft(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yl=new Ot,ai=new Hi,_r=new gn,Zl=new L,br=new L,Mr=new L,wr=new L,ya=new L,Sr=new L,$l=new L,Er=new L,lt=class extends me{constructor(t=new xt,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Sr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ya.fromBufferAttribute(u,t),o?Sr.addScaledVector(ya,h):Sr.addScaledVector(ya.sub(e),h))}e.add(Sr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),ai.copy(t.ray).recast(t.near),!(_r.containsPoint(ai.origin)===!1&&(ai.intersectSphere(_r,Zl)===null||ai.origin.distanceToSquared(Zl)>(t.far-t.near)**2))&&(Yl.copy(r).invert(),ai.copy(t.ray).applyMatrix4(Yl),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ai)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let y=d[p],w=o[y.materialIndex],_=Math.max(y.start,f.start),v=Math.min(a.count,Math.min(y.start+y.count,f.start+f.count));for(let x=_,S=v;x<S;x+=3){let b=a.getX(x),g=a.getX(x+1),T=a.getX(x+2);i=Tr(this,w,t,n,c,h,u,b,g,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let y=p,w=m;y<w;y+=3){let _=a.getX(y),v=a.getX(y+1),x=a.getX(y+2);i=Tr(this,o,t,n,c,h,u,_,v,x),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let y=d[p],w=o[y.materialIndex],_=Math.max(y.start,f.start),v=Math.min(l.count,Math.min(y.start+y.count,f.start+f.count));for(let x=_,S=v;x<S;x+=3){let b=x,g=x+1,T=x+2;i=Tr(this,w,t,n,c,h,u,b,g,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let y=p,w=m;y<w;y+=3){let _=y,v=y+1,x=y+2;i=Tr(this,o,t,n,c,h,u,_,v,x),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}}};function Bh(s,t,e,n,i,r,o,a){let l;if(t.side===$i?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===zr,a),l===null)return null;Er.copy(a),Er.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Er);return c<e.near||c>e.far?null:{distance:c,point:Er.clone(),object:s}}function Tr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,br),s.getVertexPosition(l,Mr),s.getVertexPosition(c,wr);let h=Bh(s,t,e,n,br,Mr,wr,$l);if(h){let u=new L;Hn.getBarycoord($l,br,Mr,wr,u),i&&(h.uv=Hn.getInterpolatedAttribute(i,a,l,c,u,new j)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,a,l,c,u,new j)),o&&(h.normal=Hn.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Hn.getNormal(br,Mr,wr,d.normal),h.face=d,h.barycoord=u}return h}var re=class s extends xt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function p(m,y,w,_,v,x,S,b,g,T,M){let E=x/g,A=S/T,R=x/2,C=S/2,I=b/2,k=g+1,D=T+1,F=0,U=0,O=new L;for(let V=0;V<D;V++){let X=V*A-C;for(let q=0;q<k;q++){let dt=q*E-R;O[m]=dt*_,O[y]=X*v,O[w]=I,c.push(O.x,O.y,O.z),O[m]=0,O[y]=0,O[w]=b>0?1:-1,h.push(O.x,O.y,O.z),u.push(q/g),u.push(1-V/T),F+=1}}for(let V=0;V<T;V++)for(let X=0;X<g;X++){let q=d+X+k*V,dt=d+X+k*(V+1),zt=d+(X+1)+k*(V+1),pt=d+(X+1)+k*V;l.push(q,dt,pt),l.push(dt,zt,pt),U+=6}a.addGroup(f,U,M),f+=U,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function al(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function De(s){let t={};for(let e=0;e<s.length;e++){let n=al(s[e]);for(let i in n)t[i]=n[i]}return t}function zh(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}var Oh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oh,this.fragmentShader=Hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=al(t.uniforms),this.uniformsGroups=zh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Rs=class extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},On=new L,Kl=new j,Jl=new j,qn=class extends Rs{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,Kl,Jl),e.subVectors(Jl,Kl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pt=class extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ke=class extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Le,this.environmentIntensity=1,this.environmentRotation=new Le,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Vi=class extends on{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ra,h=Ra,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ge=class extends Ft{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bi=new Ot,jl=new Ot,Ar=[],Ql=new mn,Vh=new Ot,xs=new lt,vs=new gn,an=class extends lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ge(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vh)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),Ql.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(Ql)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),vs.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),t.ray.intersectsSphere(vs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Bi),jl.multiplyMatrices(n,Bi),xs.matrixWorld=jl,xs.raycast(t,Ar);for(let o=0,a=Ar.length;o<a;o++){let l=Ar[o];l.instanceId=r,l.object=this,e.push(l)}Ar.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ge(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(i*this.count),i,this.count,dc,rl));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xa=new L,Wh=new L,Gh=new At,En=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=xa.subVectors(n,e).cross(Wh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gh.getNormalMatrix(t),i=this.coplanarPoint(xa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},li=new gn,Xh=new j(.5,.5),Rr=new L,Yr=class{constructor(t=new En,e=new En,n=new En,i=new En,r=new En,o=new En){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],m=r[9],y=r[10],w=r[11],_=r[12],v=r[13],x=r[14],S=r[15];if(i[0].setComponents(c-o,f-h,w-p,S-_).normalize(),i[1].setComponents(c+o,f+h,w+p,S+_).normalize(),i[2].setComponents(c+a,f+u,w+m,S+v).normalize(),i[3].setComponents(c-a,f-u,w-m,S-v).normalize(),n)i[4].setComponents(l,d,y,x).normalize(),i[5].setComponents(c-l,f-d,w-y,S-x).normalize();else if(i[4].setComponents(c-l,f-d,w-y,S-x).normalize(),e===Vn)i[5].setComponents(c+l,f+d,w+y,S+x).normalize();else if(e===Hr)i[5].setComponents(l,d,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){li.center.set(0,0,0);let e=Xh.distanceTo(t.center);return li.radius=.7071067811865476+e,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Rr.x=i.normal.x>0?t.max.x:t.min.x,Rr.y=i.normal.y>0?t.max.y:t.min.y,Rr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wi=class extends Xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Zr=new L,$r=new L,tc=new Ot,_s=new Hi,Cr=new gn,va=new L,ec=new L,Kr=class extends me{constructor(t=new xt,e=new Wi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Zr.fromBufferAttribute(e,i-1),$r.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Zr.distanceTo($r);t.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(i),Cr.radius+=r,t.ray.intersectsSphere(Cr)===!1)return;tc.copy(i).invert(),_s.copy(t.ray).applyMatrix4(tc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,y=p-1;m<y;m+=c){let w=h.getX(m),_=h.getX(m+1),v=Ir(this,t,_s,l,w,_,m);v&&e.push(v)}if(this.isLineLoop){let m=h.getX(p-1),y=h.getX(f),w=Ir(this,t,_s,l,m,y,p-1);w&&e.push(w)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=f,y=p-1;m<y;m+=c){let w=Ir(this,t,_s,l,m,m+1,m);w&&e.push(w)}if(this.isLineLoop){let m=Ir(this,t,_s,l,p-1,f,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ir(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Zr.fromBufferAttribute(a,i),$r.fromBufferAttribute(a,r),e.distanceSqToSegment(Zr,$r,va,ec)>n)return;va.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(va);if(!(c<t.near||c>t.far))return{distance:c,point:ec.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var nc=new L,ic=new L,ui=class extends Kr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)nc.fromBufferAttribute(e,i),ic.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+nc.distanceTo(ic);t.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Jr=class extends Xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sc=new Ot,za=new Hi,Pr=new gn,Lr=new L,ln=class extends me{constructor(t=new xt,e=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(i),Pr.radius+=r,t.ray.intersectsSphere(Pr)===!1)return;sc.copy(i).invert(),za.copy(t.ray).applyMatrix4(sc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,m=f;p<m;p++){let y=c.getX(p);Lr.fromBufferAttribute(u,y),rc(Lr,y,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,m=f;p<m;p++)Lr.fromBufferAttribute(u,p),rc(Lr,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rc(s,t,e,n,i,r,o){let a=za.distanceSqToPoint(s);if(a<e){let l=new L;za.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cs=class extends on{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yn=class s extends xt{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,m=i+1,y=new L,w=new L;for(let _=0;_<=p;_++){let v=0,x=0,S=0,b=0;if(_<=n){let M=_/n,E=M*Math.PI/2;x=-h-t*Math.cos(E),S=t*Math.sin(E),b=-t*Math.cos(E),v=M*u}else if(_<=n+r){let M=(_-n)/r;x=-h+M*e,S=t,b=0,v=u+M*d}else{let M=(_-n-r)/n,E=M*Math.PI/2;x=h+t*Math.sin(E),S=t*Math.cos(E),b=t*Math.sin(E),v=u+d+M*u}let g=Math.max(0,Math.min(1,v/f)),T=0;_===0?T=.5/i:_===p&&(T=-.5/i);for(let M=0;M<=i;M++){let E=M/i,A=E*Math.PI*2,R=Math.sin(A),C=Math.cos(A);w.x=-S*C,w.y=x,w.z=S*R,a.push(w.x,w.y,w.z),y.set(-S*C,b,S*R),y.normalize(),l.push(y.x,y.y,y.z),c.push(E+T,g)}if(_>0){let M=(_-1)*m;for(let E=0;E<i;E++){let A=M+E,R=M+E+1,C=_*m+E,I=_*m+E+1;o.push(A,R,C),o.push(R,I,C)}}}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Is=class s extends xt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,h=new j;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qt=class s extends xt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,m=[],y=n/2,w=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function _(){let x=new L,S=new L,b=0,g=(e-t)/n;for(let T=0;T<=r;T++){let M=[],E=T/r,A=E*(e-t)+t;for(let R=0;R<=i;R++){let C=R/i,I=C*l+a,k=Math.sin(I),D=Math.cos(I);S.x=A*k,S.y=-E*n+y,S.z=A*D,u.push(S.x,S.y,S.z),x.set(k,g,D).normalize(),d.push(x.x,x.y,x.z),f.push(C,1-E),M.push(p++)}m.push(M)}for(let T=0;T<i;T++)for(let M=0;M<r;M++){let E=m[M][T],A=m[M+1][T],R=m[M+1][T+1],C=m[M][T+1];(t>0||M!==0)&&(h.push(E,A,C),b+=3),(e>0||M!==r-1)&&(h.push(A,R,C),b+=3)}c.addGroup(w,b,0),w+=b}function v(x){let S=p,b=new j,g=new L,T=0,M=x===!0?t:e,E=x===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,y*E,0),d.push(0,E,0),f.push(.5,.5),p++;let A=p;for(let R=0;R<=i;R++){let I=R/i*l+a,k=Math.cos(I),D=Math.sin(I);g.x=M*D,g.y=y*E,g.z=M*k,u.push(g.x,g.y,g.z),d.push(0,E,0),b.x=k*.5+.5,b.y=D*.5*E+.5,f.push(b.x,b.y),p++}for(let R=0;R<i;R++){let C=S+R,I=A+R;x===!0?h.push(I,I+1,C):h.push(I+1,I,C),T+=3}c.addGroup(w,T,x===!0?1:2),w+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ps=class s extends qt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jr=class s extends xt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new L,x=new L,S=new L;for(let b=0;b<e.length;b+=3)f(e[b+0],v),f(e[b+1],x),f(e[b+2],S),l(v,x,S,_)}function l(_,v,x,S){let b=S+1,g=[];for(let T=0;T<=b;T++){g[T]=[];let M=_.clone().lerp(x,T/b),E=v.clone().lerp(x,T/b),A=b-T;for(let R=0;R<=A;R++)R===0&&T===b?g[T][R]=M:g[T][R]=M.clone().lerp(E,R/A)}for(let T=0;T<b;T++)for(let M=0;M<2*(b-T)-1;M++){let E=Math.floor(M/2);M%2===0?(d(g[T][E+1]),d(g[T+1][E]),d(g[T][E])):(d(g[T][E+1]),d(g[T+1][E+1]),d(g[T+1][E]))}}function c(_){let v=new L;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(_),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let _=new L;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let x=y(_)/2/Math.PI+.5,S=w(_)/Math.PI+.5;o.push(x,1-S)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],x=o[_+2],S=o[_+4],b=Math.max(v,x,S),g=Math.min(v,x,S);b>.9&&g<.1&&(v<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let x=_*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function p(){let _=new L,v=new L,x=new L,S=new L,b=new j,g=new j,T=new j;for(let M=0,E=0;M<r.length;M+=9,E+=6){_.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),b.set(o[E+0],o[E+1]),g.set(o[E+2],o[E+3]),T.set(o[E+4],o[E+5]),S.copy(_).add(v).add(x).divideScalar(3);let A=y(S);m(b,E+0,_,A),m(g,E+2,v,A),m(T,E+4,x,A)}}function m(_,v,x,S){S<0&&_.x===1&&(o[v]=_.x-1),x.x===0&&x.z===0&&(o[v]=S/2/Math.PI+.5)}function y(_){return Math.atan2(_.z,-_.x)}function w(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Xe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new j:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],o=[],a=new L,l=new Ot;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(It(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(It(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Gi=class extends Xe{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new j){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qr=class extends Gi{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ll(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var kr=new L,_a=new ll,ba=new ll,Ma=new ll,Xi=class extends Xe{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(kr.subVectors(i[0],i[1]).add(i[0]),c=kr);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(kr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=kr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f);m<1e-4&&(m=1),p<1e-4&&(p=m),y<1e-4&&(y=m),_a.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,m,y),ba.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,m,y),Ma.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,m,y)}else this.curveType==="catmullrom"&&(_a.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ba.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ma.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(_a.calc(l),ba.calc(l),Ma.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function oc(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function qh(s,t){let e=1-s;return e*e*t}function Yh(s,t){return 2*(1-s)*s*t}function Zh(s,t){return s*s*t}function Ms(s,t,e,n){return qh(s,t)+Yh(s,e)+Zh(s,n)}function $h(s,t){let e=1-s;return e*e*e*t}function Kh(s,t){let e=1-s;return 3*e*e*s*t}function Jh(s,t){return 3*(1-s)*s*s*t}function jh(s,t){return s*s*s*t}function ws(s,t,e,n,i){return $h(s,t)+Kh(s,e)+Jh(s,n)+jh(s,i)}var Ls=class extends Xe{constructor(t=new j,e=new j,n=new j,i=new j){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new j){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ws(t,i.x,r.x,o.x,a.x),ws(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends Xe{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ws(t,i.x,r.x,o.x,a.x),ws(t,i.y,r.y,o.y,a.y),ws(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ks=class extends Xe{constructor(t=new j,e=new j){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new j){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends Xe{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ds=class extends Xe{constructor(t=new j,e=new j,n=new j){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new j){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ms(t,i.x,r.x,o.x),Ms(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fs=class extends Xe{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ms(t,i.x,r.x,o.x),Ms(t,i.y,r.y,o.y),Ms(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Us=class extends Xe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new j){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(oc(a,l.x,c.x,h.x,u.x),oc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new j().fromArray(i))}return this}},no=Object.freeze({__proto__:null,ArcCurve:Qr,CatmullRomCurve3:Xi,CubicBezierCurve:Ls,CubicBezierCurve3:to,EllipseCurve:Gi,LineCurve:ks,LineCurve3:eo,QuadraticBezierCurve:Ds,QuadraticBezierCurve3:Fs,SplineCurve:Us}),io=class extends Xe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new no[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new no[i.type]().fromJSON(i))}return this}},di=class extends io{constructor(t){super(),this.type="Path",this.currentPoint=new j,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ks(this.currentPoint.clone(),new j(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ds(this.currentPoint.clone(),new j(t,e),new j(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Ls(this.currentPoint.clone(),new j(t,e),new j(n,i),new j(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Us(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Gi(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},pi=class extends di{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new di().fromJSON(i))}return this}};function Qh(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=yc(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=s0(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ns(r,o,e,a,l,c,0),o}function yc(s,t,e,n,i){let r;if(i===m0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=ac(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ac(o/n|0,s[o],s[o+1],r);return r&&qi(r,r.next)&&(zs(r),r=r.next),r}function mi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(qi(e,e.next)||ee(e.prev,e,e.next)===0)){if(zs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ns(s,t,e,n,i,r,o){if(!s)return;!o&&r&&c0(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?e0(s,n,i,r):t0(s)){t.push(l.i,s.i,c.i),zs(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=n0(mi(s),t),Ns(s,t,e,n,i,r,2)):o===2&&i0(s,t,e,n,i,r):Ns(mi(s),t,e,n,i,r,1);break}}}function t0(s){let t=s.prev,e=s,n=s.next;if(ee(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&bs(i,a,r,l,o,c,p.x,p.y)&&ee(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function e0(s,t,e,n){let i=s.prev,r=s,o=s.next;if(ee(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),m=Math.max(a,l,c),y=Math.max(h,u,d),w=Oa(f,p,t,e,n),_=Oa(m,y,t,e,n),v=s.prevZ,x=s.nextZ;for(;v&&v.z>=w&&x&&x.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=y&&v!==i&&v!==o&&bs(a,h,l,u,c,d,v.x,v.y)&&ee(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=m&&x.y>=p&&x.y<=y&&x!==i&&x!==o&&bs(a,h,l,u,c,d,x.x,x.y)&&ee(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=w;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=y&&v!==i&&v!==o&&bs(a,h,l,u,c,d,v.x,v.y)&&ee(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=m&&x.y>=p&&x.y<=y&&x!==i&&x!==o&&bs(a,h,l,u,c,d,x.x,x.y)&&ee(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function n0(s,t){let e=s;do{let n=e.prev,i=e.next.next;!qi(n,i)&&vc(n,e,e.next,i)&&Bs(n,i)&&Bs(i,n)&&(t.push(n.i,e.i,i.i),zs(e),zs(e.next),e=s=i),e=e.next}while(e!==s);return mi(e)}function i0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&u0(o,a)){let l=_c(o,a);o=mi(o,o.next),l=mi(l,l.next),Ns(o,t,e,n,i,r,0),Ns(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function s0(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=yc(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(f0(c))}i.sort(r0);for(let r=0;r<i.length;r++)e=o0(i[r],e);return e}function r0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function o0(s,t){let e=a0(s,t);if(!e)return t;let n=_c(e,s);return mi(n,n.next),mi(e,e.next)}function a0(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(qi(s,e))return e;do{if(qi(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&xc(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Bs(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&l0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function l0(s,t){return ee(s.prev,s,t.prev)<0&&ee(t.next,s,s.next)<0}function c0(s,t,e,n){let i=s;do i.z===0&&(i.z=Oa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,h0(i)}function h0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Oa(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function f0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function xc(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function bs(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&xc(s,t,e,n,i,r,o,a)}function u0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!d0(s,t)&&(Bs(s,t)&&Bs(t,s)&&p0(s,t)&&(ee(s.prev,s,t.prev)||ee(s,t.prev,t))||qi(s,t)&&ee(s.prev,s,s.next)>0&&ee(t.prev,t,t.next)>0)}function ee(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function qi(s,t){return s.x===t.x&&s.y===t.y}function vc(s,t,e,n){let i=Fr(ee(s,t,e)),r=Fr(ee(s,t,n)),o=Fr(ee(e,n,s)),a=Fr(ee(e,n,t));return!!(i!==r&&o!==a||i===0&&Dr(s,e,t)||r===0&&Dr(s,n,t)||o===0&&Dr(e,s,n)||a===0&&Dr(e,t,n))}function Dr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Fr(s){return s>0?1:s<0?-1:0}function d0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&vc(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Bs(s,t){return ee(s.prev,s,s.next)<0?ee(s,t,s.next)>=0&&ee(s,s.prev,t)>=0:ee(s,t,s.prev)<0||ee(s,s.next,t)<0}function p0(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function _c(s,t){let e=Ha(s.i,s.x,s.y),n=Ha(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ac(s,t,e,n){let i=Ha(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function zs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ha(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Va=class{static triangulate(t,e,n=2){return Qh(t,e,n)}},fi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];lc(t),cc(n,t);let o=t.length;e.forEach(lc);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,cc(n,e[l]);let a=Va.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function lc(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function cc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Yi=class s extends xt{constructor(t=new pi([new j(.5,.5),new j(-.5,.5),new j(-.5,-.5),new j(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,w=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:g0,v,x=!1,S,b,g,T;w&&(v=w.getSpacedPoints(h),x=!0,d=!1,S=w.computeFrenetFrames(h,!1),b=new L,g=new L,T=new L),d||(y=0,f=0,p=0,m=0);let M=a.extractPoints(c),E=M.shape,A=M.holes;if(!fi.isClockWise(E)){E=E.reverse();for(let $=0,nt=A.length;$<nt;$++){let rt=A[$];fi.isClockWise(rt)&&(A[$]=rt.reverse())}}function C($){let rt=10000000000000001e-36,ut=$[0];for(let ft=1;ft<=$.length;ft++){let Lt=ft%$.length,wt=$[Lt],Vt=wt.x-ut.x,Wt=wt.y-ut.y,Qt=Vt*Vt+Wt*Wt,ye=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(ut.x),Math.abs(ut.y)),Oe=rt*ye*ye;if(Qt<=Oe){$.splice(Lt,1),ft--;continue}ut=wt}}C(E),A.forEach(C);let I=A.length,k=E;for(let $=0;$<I;$++){let nt=A[$];E=E.concat(nt)}function D($,nt,rt){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(nt,rt)}let F=E.length;function U($,nt,rt){let ut,ft,Lt,wt=$.x-nt.x,Vt=$.y-nt.y,Wt=rt.x-$.x,Qt=rt.y-$.y,ye=wt*wt+Vt*Vt,Oe=wt*Qt-Vt*Wt;if(Math.abs(Oe)>Number.EPSILON){let fe=Math.sqrt(ye),pn=Math.sqrt(Wt*Wt+Qt*Qt),xn=nt.x-Vt/fe,P=nt.y+wt/fe,B=rt.x-Qt/pn,H=rt.y+Wt/pn,J=((B-xn)*Qt-(H-P)*Wt)/(wt*Qt-Vt*Wt);ut=xn+wt*J-$.x,ft=P+Vt*J-$.y;let Y=ut*ut+ft*ft;if(Y<=2)return new j(ut,ft);Lt=Math.sqrt(Y/2)}else{let fe=!1;wt>Number.EPSILON?Wt>Number.EPSILON&&(fe=!0):wt<-Number.EPSILON?Wt<-Number.EPSILON&&(fe=!0):Math.sign(Vt)===Math.sign(Qt)&&(fe=!0),fe?(ut=-Vt,ft=wt,Lt=Math.sqrt(ye)):(ut=wt,ft=Vt,Lt=Math.sqrt(ye/2))}return new j(ut/Lt,ft/Lt)}let O=[];for(let $=0,nt=k.length,rt=nt-1,ut=$+1;$<nt;$++,rt++,ut++)rt===nt&&(rt=0),ut===nt&&(ut=0),O[$]=U(k[$],k[rt],k[ut]);let V=[],X,q=O.concat();for(let $=0,nt=I;$<nt;$++){let rt=A[$];X=[];for(let ut=0,ft=rt.length,Lt=ft-1,wt=ut+1;ut<ft;ut++,Lt++,wt++)Lt===ft&&(Lt=0),wt===ft&&(wt=0),X[ut]=U(rt[ut],rt[Lt],rt[wt]);V.push(X),q=q.concat(X)}let dt;if(y===0)dt=fi.triangulateShape(k,A);else{let $=[],nt=[];for(let rt=0;rt<y;rt++){let ut=rt/y,ft=f*Math.cos(ut*Math.PI/2),Lt=p*Math.sin(ut*Math.PI/2)+m;for(let wt=0,Vt=k.length;wt<Vt;wt++){let Wt=D(k[wt],O[wt],Lt);Xt(Wt.x,Wt.y,-ft),ut===0&&$.push(Wt)}for(let wt=0,Vt=I;wt<Vt;wt++){let Wt=A[wt];X=V[wt];let Qt=[];for(let ye=0,Oe=Wt.length;ye<Oe;ye++){let fe=D(Wt[ye],X[ye],Lt);Xt(fe.x,fe.y,-ft),ut===0&&Qt.push(fe)}ut===0&&nt.push(Qt)}}dt=fi.triangulateShape($,nt)}let zt=dt.length,pt=p+m;for(let $=0;$<F;$++){let nt=d?D(E[$],q[$],pt):E[$];x?(g.copy(S.normals[0]).multiplyScalar(nt.x),b.copy(S.binormals[0]).multiplyScalar(nt.y),T.copy(v[0]).add(g).add(b),Xt(T.x,T.y,T.z)):Xt(nt.x,nt.y,0)}for(let $=1;$<=h;$++)for(let nt=0;nt<F;nt++){let rt=d?D(E[nt],q[nt],pt):E[nt];x?(g.copy(S.normals[$]).multiplyScalar(rt.x),b.copy(S.binormals[$]).multiplyScalar(rt.y),T.copy(v[$]).add(g).add(b),Xt(T.x,T.y,T.z)):Xt(rt.x,rt.y,u/h*$)}for(let $=y-1;$>=0;$--){let nt=$/y,rt=f*Math.cos(nt*Math.PI/2),ut=p*Math.sin(nt*Math.PI/2)+m;for(let ft=0,Lt=k.length;ft<Lt;ft++){let wt=D(k[ft],O[ft],ut);Xt(wt.x,wt.y,u+rt)}for(let ft=0,Lt=A.length;ft<Lt;ft++){let wt=A[ft];X=V[ft];for(let Vt=0,Wt=wt.length;Vt<Wt;Vt++){let Qt=D(wt[Vt],X[Vt],ut);x?Xt(Qt.x,Qt.y+v[h-1].y,v[h-1].x+rt):Xt(Qt.x,Qt.y,u+rt)}}}mt(),Z();function mt(){let $=i.length/3;if(d){let nt=0,rt=F*nt;for(let ut=0;ut<zt;ut++){let ft=dt[ut];Nt(ft[2]+rt,ft[1]+rt,ft[0]+rt)}nt=h+y*2,rt=F*nt;for(let ut=0;ut<zt;ut++){let ft=dt[ut];Nt(ft[0]+rt,ft[1]+rt,ft[2]+rt)}}else{for(let nt=0;nt<zt;nt++){let rt=dt[nt];Nt(rt[2],rt[1],rt[0])}for(let nt=0;nt<zt;nt++){let rt=dt[nt];Nt(rt[0]+F*h,rt[1]+F*h,rt[2]+F*h)}}n.addGroup($,i.length/3-$,0)}function Z(){let $=i.length/3,nt=0;Ct(k,nt),nt+=k.length;for(let rt=0,ut=A.length;rt<ut;rt++){let ft=A[rt];Ct(ft,nt),nt+=ft.length}n.addGroup($,i.length/3-$,1)}function Ct($,nt){let rt=$.length;for(;--rt>=0;){let ut=rt,ft=rt-1;ft<0&&(ft=$.length-1);for(let Lt=0,wt=h+y*2;Lt<wt;Lt++){let Vt=F*Lt,Wt=F*(Lt+1),Qt=nt+ut+Vt,ye=nt+ft+Vt,Oe=nt+ft+Wt,fe=nt+ut+Wt;jt(Qt,ye,Oe,fe)}}}function Xt($,nt,rt){l.push($),l.push(nt),l.push(rt)}function Nt($,nt,rt){oe($),oe(nt),oe(rt);let ut=i.length/3,ft=_.generateTopUV(n,i,ut-3,ut-2,ut-1);ae(ft[0]),ae(ft[1]),ae(ft[2])}function jt($,nt,rt,ut){oe($),oe(nt),oe(ut),oe(nt),oe(rt),oe(ut);let ft=i.length/3,Lt=_.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);ae(Lt[0]),ae(Lt[1]),ae(Lt[3]),ae(Lt[1]),ae(Lt[2]),ae(Lt[3])}function oe($){i.push(l[$*3+0]),i.push(l[$*3+1]),i.push(l[$*3+2])}function ae($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return y0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new no[i.type]().fromJSON(i)),new s(n,t.options)}},g0={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new j(r,o),new j(a,l),new j(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],m=t[r*3],y=t[r*3+1],w=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new j(o,1-l),new j(c,1-u),new j(d,1-p),new j(m,1-w)]:[new j(a,1-l),new j(h,1-u),new j(f,1-p),new j(y,1-w)]}};function y0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Os=class s extends jr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Rn=class s extends xt{constructor(t=[new j(0,-.5),new j(.5,0),new j(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=It(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new L,d=new j,f=new L,p=new L,m=new L,y=0,w=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:y=t[_+1].x-t[_].x,w=t[_+1].y-t[_].y,f.x=w*1,f.y=-y,f.z=w*0,m.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(m.x,m.y,m.z);break;default:y=t[_+1].x-t[_].x,w=t[_+1].y-t[_].y,f.x=w*1,f.y=-y,f.z=w*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),l.push(f.x,f.y,f.z),m.copy(p)}for(let _=0;_<=e;_++){let v=n+_*h*i,x=Math.sin(v),S=Math.cos(v);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*x,u.y=t[b].y,u.z=t[b].x*S,o.push(u.x,u.y,u.z),d.x=_/e,d.y=b/(t.length-1),a.push(d.x,d.y);let g=l[3*b+0]*x,T=l[3*b+1],M=l[3*b+0]*S;c.push(g,T,M)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let x=v+_*t.length,S=x,b=x+t.length,g=x+t.length+1,T=x+1;r.push(S,b,T),r.push(g,T,b)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var ne=class s extends xt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],m=[],y=[];for(let w=0;w<h;w++){let _=w*d-o;for(let v=0;v<c;v++){let x=v*u-r;p.push(x,-_,0),m.push(0,0,1),y.push(v/a),y.push(1-w/l)}}for(let w=0;w<l;w++)for(let _=0;_<a;_++){let v=_+c*w,x=_+c*(w+1),S=_+1+c*(w+1),b=_+1+c*w;f.push(v,x,b),f.push(x,S,b)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(m,3)),this.setAttribute("uv",new at(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Te=class s extends xt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,f=[],p=[],m=[],y=[];for(let w=0;w<=n;w++){let _=[],v=w/n,x=0;w===0&&o===0?x=.5/e:w===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let b=S/e;u.x=-t*Math.cos(i+b*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(i+b*r)*Math.sin(o+v*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),y.push(b+x,1-v),_.push(c++)}h.push(_)}for(let w=0;w<n;w++)for(let _=0;_<e;_++){let v=h[w][_+1],x=h[w][_],S=h[w+1][_],b=h[w+1][_+1];(w!==0||o>0)&&f.push(v,x,b),(w!==n-1||l<Math.PI)&&f.push(x,S,b)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(m,3)),this.setAttribute("uv",new at(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Je=class s extends xt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let m=p/i*r,y=f/n*Math.PI*2;u.x=(t+e*Math.cos(y))*Math.cos(m),u.y=(t+e*Math.cos(y))*Math.sin(m),u.z=e*Math.sin(y),a.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let m=(i+1)*f+p-1,y=(i+1)*(f-1)+p-1,w=(i+1)*(f-1)+p,_=(i+1)*f+p;o.push(m,y,_),o.push(y,w,_)}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Hs=class s extends xt{constructor(t=new Fs(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new j,h=new L,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function m(){for(let v=0;v<e;v++)y(v);y(r===!1?e:0),_(),w()}function y(v){h=t.getPointAt(v/e,h);let x=o.normals[v],S=o.binormals[v];for(let b=0;b<=i;b++){let g=b/i*Math.PI*2,T=Math.sin(g),M=-Math.cos(g);l.x=M*x.x+T*S.x,l.y=M*x.y+T*S.y,l.z=M*x.z+T*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function w(){for(let v=1;v<=e;v++)for(let x=1;x<=i;x++){let S=(i+1)*(v-1)+(x-1),b=(i+1)*v+(x-1),g=(i+1)*v+x,T=(i+1)*(v-1)+x;p.push(S,b,T),p.push(b,g,T)}}function _(){for(let v=0;v<=e;v++)for(let x=0;x<=i;x++)c.x=v/e,c.y=x/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new no[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var vt=class extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Le,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yn=class extends vt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new j(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Ur(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function x0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var gi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},so=class extends gi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ca,endingEnd:Ca}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ia:r=t,a=2*e-n;break;case Pa:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ia:o=t,l=2*n-e;break;case Pa:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),m=p*p,y=m*p,w=-d*y+2*d*m-d*p,_=(1+d)*y+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*y+(1.5+f)*m+.5*p,x=f*y-f*m;for(let S=0;S!==a;++S)r[S]=w*o[h+S]+_*o[c+S]+v*o[l+S]+x*o[u+S];return r}},ro=class extends gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},oo=class extends gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},qe=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new so(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ts:e=this.InterpolantFactoryMethodDiscrete;break;case Or:e=this.InterpolantFactoryMethodLinear;break;case Nr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Nr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&x0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Nr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[d+p]||m!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};qe.prototype.ValueTypeName="";qe.prototype.TimeBufferType=Float32Array;qe.prototype.ValueBufferType=Float32Array;qe.prototype.DefaultInterpolation=Or;var Zn=class extends qe{constructor(t,e,n){super(t,e,n)}};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=Ts;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends qe{constructor(t,e,n,i){super(t,e,n,i)}};ao.prototype.ValueTypeName="color";var lo=class extends qe{constructor(t,e,n,i){super(t,e,n,i)}};lo.prototype.ValueTypeName="number";var co=class extends gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vs=class extends qe{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new co(this.times,this.values,this.getValueSize(),t)}};Vs.prototype.ValueTypeName="quaternion";Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var $n=class extends qe{constructor(t,e,n){super(t,e,n)}};$n.prototype.ValueTypeName="string";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=Ts;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends qe{constructor(t,e,n,i){super(t,e,n,i)}};ho.prototype.ValueTypeName="vector";var fo=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bc=new fo,uo=class{constructor(t){this.manager=t!==void 0?t:bc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=class extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},yi=class extends Ws{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wa=new Ot,hc=new L,fc=new L,Wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.mapType=sl,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(hc),fc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fc),e.updateMatrixWorld(),wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Zi=class extends Rs{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ga=class extends Wa{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends Ws{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new Ga}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var cl="\\[\\]\\.:\\/",v0=new RegExp("["+cl+"]","g"),hl="[^"+cl+"]",_0="[^"+cl.replace("\\.","")+"]",b0=/((?:WC+[\/:])*)/.source.replace("WC",hl),M0=/(WCOD+)?/.source.replace("WCOD",_0),w0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hl),S0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hl),E0=new RegExp("^"+b0+M0+w0+S0+"$"),T0=["material","materials","bones","map"],Xa=class{constructor(t,e,n){let i=n||Zt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Zt=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v0,"")}static parseTrackName(t){let e=E0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);T0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=Xa;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X0=`#ifdef USE_IRIDESCENCE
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
#endif`,q0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ef=`#define PI 3.141592653589793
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
} // validated`,nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sf=`vec3 transformedNormal = objectNormal;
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
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,af=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ff=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_f=`#ifdef USE_GRADIENTMAP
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
}`,bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sf=`uniform bool receiveShadow;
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
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,If=`PhysicalMaterial material;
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
#endif`,Pf=`struct PhysicalMaterial {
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
}`,Lf=`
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
#endif`,kf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vf=`#if defined( USE_POINTS_UV )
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
#endif`,Wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eu=`#ifdef USE_NORMALMAP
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
#endif`,nu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,su=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ru=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ou=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,au=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,du=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yu=`float getShadowMask() {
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
}`,xu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vu=`#ifdef USE_SKINNING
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
#endif`,_u=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bu=`#ifdef USE_SKINNING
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
#endif`,Mu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Su=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tu=`#ifdef USE_TRANSMISSION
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
#endif`,Au=`#ifdef USE_TRANSMISSION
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
#endif`,Ru=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ku=`uniform sampler2D t2D;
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
}`,Du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bu=`#include <common>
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
}`,zu=`#if DEPTH_PACKING == 3200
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
}`,Ou=`#define DISTANCE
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
}`,Hu=`#define DISTANCE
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
}`,Vu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gu=`uniform float scale;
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
}`,Xu=`uniform vec3 diffuse;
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
}`,qu=`#include <common>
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
}`,Yu=`uniform vec3 diffuse;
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
}`,Zu=`#define LAMBERT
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
}`,$u=`#define LAMBERT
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
}`,Ku=`#define MATCAP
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
}`,Ju=`#define MATCAP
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
}`,ju=`#define NORMAL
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
}`,Qu=`#define NORMAL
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
}`,td=`#define PHONG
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
}`,ed=`#define PHONG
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
}`,nd=`#define STANDARD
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
}`,id=`#define STANDARD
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
}`,sd=`#define TOON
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
}`,rd=`#define TOON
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
}`,od=`uniform float size;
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
}`,ad=`uniform vec3 diffuse;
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
}`,ld=`#include <common>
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
}`,cd=`uniform vec3 color;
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
}`,hd=`uniform float rotation;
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
}`,fd=`uniform vec3 diffuse;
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
}`,Ut={alphahash_fragment:L0,alphahash_pars_fragment:k0,alphamap_fragment:D0,alphamap_pars_fragment:F0,alphatest_fragment:U0,alphatest_pars_fragment:N0,aomap_fragment:B0,aomap_pars_fragment:z0,batching_pars_vertex:O0,batching_vertex:H0,begin_vertex:V0,beginnormal_vertex:W0,bsdfs:G0,iridescence_fragment:X0,bumpmap_pars_fragment:q0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:$0,clipping_planes_vertex:K0,color_fragment:J0,color_pars_fragment:j0,color_pars_vertex:Q0,color_vertex:tf,common:ef,cube_uv_reflection_fragment:nf,defaultnormal_vertex:sf,displacementmap_pars_vertex:rf,displacementmap_vertex:of,emissivemap_fragment:af,emissivemap_pars_fragment:lf,colorspace_fragment:cf,colorspace_pars_fragment:hf,envmap_fragment:ff,envmap_common_pars_fragment:uf,envmap_pars_fragment:df,envmap_pars_vertex:pf,envmap_physical_pars_fragment:Ef,envmap_vertex:mf,fog_vertex:gf,fog_pars_vertex:yf,fog_fragment:xf,fog_pars_fragment:vf,gradientmap_pars_fragment:_f,lightmap_pars_fragment:bf,lights_lambert_fragment:Mf,lights_lambert_pars_fragment:wf,lights_pars_begin:Sf,lights_toon_fragment:Tf,lights_toon_pars_fragment:Af,lights_phong_fragment:Rf,lights_phong_pars_fragment:Cf,lights_physical_fragment:If,lights_physical_pars_fragment:Pf,lights_fragment_begin:Lf,lights_fragment_maps:kf,lights_fragment_end:Df,logdepthbuf_fragment:Ff,logdepthbuf_pars_fragment:Uf,logdepthbuf_pars_vertex:Nf,logdepthbuf_vertex:Bf,map_fragment:zf,map_pars_fragment:Of,map_particle_fragment:Hf,map_particle_pars_fragment:Vf,metalnessmap_fragment:Wf,metalnessmap_pars_fragment:Gf,morphinstance_vertex:Xf,morphcolor_vertex:qf,morphnormal_vertex:Yf,morphtarget_pars_vertex:Zf,morphtarget_vertex:$f,normal_fragment_begin:Kf,normal_fragment_maps:Jf,normal_pars_fragment:jf,normal_pars_vertex:Qf,normal_vertex:tu,normalmap_pars_fragment:eu,clearcoat_normal_fragment_begin:nu,clearcoat_normal_fragment_maps:iu,clearcoat_pars_fragment:su,iridescence_pars_fragment:ru,opaque_fragment:ou,packing:au,premultiplied_alpha_fragment:lu,project_vertex:cu,dithering_fragment:hu,dithering_pars_fragment:fu,roughnessmap_fragment:uu,roughnessmap_pars_fragment:du,shadowmap_pars_fragment:pu,shadowmap_pars_vertex:mu,shadowmap_vertex:gu,shadowmask_pars_fragment:yu,skinbase_vertex:xu,skinning_pars_vertex:vu,skinning_vertex:_u,skinnormal_vertex:bu,specularmap_fragment:Mu,specularmap_pars_fragment:wu,tonemapping_fragment:Su,tonemapping_pars_fragment:Eu,transmission_fragment:Tu,transmission_pars_fragment:Au,uv_pars_fragment:Ru,uv_pars_vertex:Cu,uv_vertex:Iu,worldpos_vertex:Pu,background_vert:Lu,background_frag:ku,backgroundCube_vert:Du,backgroundCube_frag:Fu,cube_vert:Uu,cube_frag:Nu,depth_vert:Bu,depth_frag:zu,distanceRGBA_vert:Ou,distanceRGBA_frag:Hu,equirect_vert:Vu,equirect_frag:Wu,linedashed_vert:Gu,linedashed_frag:Xu,meshbasic_vert:qu,meshbasic_frag:Yu,meshlambert_vert:Zu,meshlambert_frag:$u,meshmatcap_vert:Ku,meshmatcap_frag:Ju,meshnormal_vert:ju,meshnormal_frag:Qu,meshphong_vert:td,meshphong_frag:ed,meshphysical_vert:nd,meshphysical_frag:id,meshtoon_vert:sd,meshtoon_frag:rd,points_vert:od,points_frag:ad,shadow_vert:ld,shadow_frag:cd,sprite_vert:hd,sprite_frag:fd},ct={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},Mc={basic:{uniforms:De([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:De([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new ot(0)}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:De([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:De([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:De([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new ot(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:De([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:De([ct.points,ct.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:De([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:De([ct.common,ct.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:De([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:De([ct.sprite,ct.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distanceRGBA:{uniforms:De([ct.common,ct.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distanceRGBA_vert,fragmentShader:Ut.distanceRGBA_frag},shadow:{uniforms:De([ct.lights,ct.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};Mc.physical={uniforms:De([Mc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};var vi=(1+Math.sqrt(5))/2,ji=1/vi,Sy=[new L(-vi,ji,0),new L(vi,ji,0),new L(-ji,0,vi),new L(ji,0,vi),new L(0,vi,-ji),new L(0,vi,ji),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];var Ey=new Float32Array(16),Ty=new Float32Array(9),Ay=new Float32Array(4);var Ry={[$a]:Ka,[Ja]:tl,[ja]:el,[Es]:Qa,[Ka]:$a,[tl]:Ja,[el]:ja,[Qa]:Es};var yo=class{constructor(t){this.domElement=t.canvas,this.shadowMap={},this.info={render:{},memory:{},autoReset:!0},this.capabilities={getMaxAnisotropy:()=>8,isWebGL2:!0,maxSamples:4},this.pr=1,this.toneMappingExposure=1,this.extensions={get:()=>null,has:()=>!1}}setPixelRatio(t){this.pr=t}getPixelRatio(){return this.pr}setSize(t,e){this.w=t,this.h=e}render(t,e){t.updateMatrixWorld(),e.updateMatrixWorld()}setRenderTarget(){}getRenderTarget(){return null}compile(){return new Set}clear(){}setClearColor(){}initTexture(){}getContext(){return{}}},Qi=class{fromScene(){return{texture:new on,dispose(){}}}fromCubemap(){return this.fromScene()}fromEquirectangular(){return this.fromScene()}compileCubemapShader(){}compileEquirectangularShader(){}dispose(){}};var Ae=[{id:"yuseong",name:"PERSEID",kind:"\uD50C\uB798\uADF8\uC2ED \uC804\uAE30 \uC2A4\uD3EC\uCE20 \uC138\uB2E8",say:"\uC18C\uB9AC \uC5C6\uC774 \uBC00\uC5B4\uBD99\uC774\uACE0, \uB0AE\uAC8C \uAE54\uB824 \uB3C8\uB2E4.",wall:"#0e4a4f",ink:"#ff6a3d",plate:"158\uD5C8 2021",ev:1,colors:["#c8431f","#d9dcd8","#10383d","#141619","#8a93a0"],flake:.6,body:{L:4.94,W:1.98,H:1.36,wb:2.92,fo:.92,R:.365,tw:.27,sill:.17,roofW:1.14,shoulder:.915,noseLow:.15,tailLow:.24,noseW:.74,tailW:.82,nose:.75,tail:.5,fendF:.055,fendR:.05,flareF:.035,flareR:.06,wasp:.965,crown:.02,rim:.77,gb:.94,top:[["n0",.5],["n0.1",.6],["n0.5",.72],["f0.1",.795],["f0.75",.885],["r-0.9",.905],["r0.1",.945],["r0.6",.93],["t-0.12",.89],["t0",.8]],roof:[["f0.42",.86],["f0.8",1.03],["f1.35",1.25],["f1.85",1.352],["f2.2",1.36],["r-0.35",1.3],["r0.25",1.13],["r0.72",.945]],plateFy:.3,plateRy:.42,plateF:.02},wheel:{t:"turbine",n:10,w:.15,c:3422268,cal:15317321,r:.34,m:.8},skin:{ws:"f1.42",rw:"r-0.25",roofGlass:1,flush:1,hood:"n0.32",dlo:[["f0.78",.935],["f1.42",1.235],["f1.95",1.29],["r-0.55",1.255],["r0.02",1.13],["r0.3",1],["r0.12",.965],["r-1",.925]],pillars:["f1.93"],doors:[[["f0.62",.86],["f0.6",.5],["f0.72",.24],["f1.9",.24],["f1.93",.6],["f1.93",.92]],[["f1.93",.6],["f1.95",.25],["r-0.62",.25],["r-0.42",.5],["r-0.2",.72],["r-0.12",.94]]],handles:[["f1.76",.79],["r-0.5",.815]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.17],[.5,.17],[.66,.24],[.6,.31],[-.1,.29]],...s.BLK),s.slats("front",[[-.1,.17],[.6,.17],[.6,.3],[-.1,.3]],0,5,"h","rgba(255,255,255,.10)"),s.fill("front",[[.71,.22],[.84,.25],[.86,.47],[.78,.45]],...s.BLK),s.fill("front",[[.32,.555],[.6,.585],[.99,.73],[.99,.645],[.7,.535],[.5,.515]],...s.GLASS),s.glow("front",[[.34,.55],[.6,.572],[.97,.7]],.012,"#00ff00",0,1),s.glow("front",[[.64,.548],[.72,.56],[.78,.6],[.7,.585]],.004,"#00ff00",1),s.line("front",[[0,.5],[.32,.52]],.007,"rgba(0,0,0,.55)")}),e("side",()=>{s.fill("side",s.Zs([["n0.05",.56],["n0.35",.655],["n0.62",.735],["n0.5",.64],["n0.2",.545]]),...s.GLASS),s.glow("side",s.Zs([["n0.08",.6],["n0.35",.68],["n0.6",.728]]),.011,"#00ff00",0,1),s.glow("side",s.Zs([["n0.62",.733],["n0.9",.77]]),.006,"#0000ff",0),s.fill("side",s.Zs([["f0.52",.32],["f0.6",.7],["f0.55",.72],["f0.44",.4]]),...s.BLK),s.glow("side",s.Zs([["t-0.55",.875],["t-0.2",.85],["t0",.79]]),.014,"#ff0000",0,1),s.fill("side",s.Zs([["r0.55",.17],["t0.1",.2],["t0.1",.42],["r0.7",.32]]),...s.BLK)}),e("back",()=>{s.fill("back",[[-.1,.735],[.5,.745],[.96,.83],[.98,.78],[.55,.695],[-.1,.68]],...s.GLASS),s.glow("back",[[-.1,.708],[.3,.712],[.6,.735],[.99,.808]],.015,"#ff0000",0,1),s.glow("back",[[.72,.74],[.98,.79]],.012,"#ff00ff",0),s.fill("back",[[-.1,.24],[.8,.24],[.86,.36],[.6,.5],[-.1,.5]],...s.BLK);for(let n=0;n<5;n++)s.line("back",[[.1+n*.13,.24],[.09+n*.115,.34]],.012,"#26282b",[0,.5,.2])}),e("top",()=>{s.fill("top",s.Zs([["n0.3",.56],["n0.62",.7],["n0.85",.82],["n0.7",.86],["n0.3",.7]]),...s.GLASS),s.glow("top",s.Zs([["n0.25",.6],["n0.6",.76],["n0.8",.84]]),.012,"#00ff00",0,1),s.line("top",s.Zs([["f0.35",.3],["n0.5",.22]]),.01,"rgba(0,0,0,.25)")})}},extra:(s,t)=>[...t.mirrors(s,.965,s.zf+.93,.2,.115),{g:t.rbox(1.2,.02,.16,.008,0,.955,s.zT-.1,.12),m:"black"}]},{id:"solgae",name:"KESTRA",kind:"\uD6C4\uB95C \uC2A4\uD3EC\uCE20 \uC138\uB2E8",say:"\uB4B7\uBC14\uD034\uAC00 \uBC00\uACE0 \uC55E\uCF54\uAC00 \uBA3C\uC800 \uB3C8\uB2E4. \uC9C1\uB82C 6\uAE30\uD1B5.",wall:"#6d1f2b",ink:"#f3e4cf",plate:"37\uB098 6060",colors:["#5c1420","#22303f","#c9ccca","#17181a","#a5793b"],flake:.55,body:{L:4.8,W:1.88,H:1.42,wb:2.88,fo:.8,R:.345,tw:.25,sill:.17,roofW:1.12,shoulder:.93,noseLow:.16,tailLow:.24,noseW:.84,tailW:.87,nose:.42,tail:.4,fendF:.02,fendR:.03,flareF:.03,flareR:.045,crown:.045,rim:.76,mid:.99,top:[["n0",.6],["n0.06",.7],["n0.3",.8],["f0.2",.905],["f1",.985],["f1.4",.965],["r-0.6",.985],["r0.3",1.035],["t-0.2",1.03],["t-0.04",.99],["t0",.9]],roof:[["f0.98",.99],["f1.2",1.13],["f1.62",1.365],["f2",1.418],["f2.45",1.41],["r0.0",1.3],["r0.62",1.045]],plateFy:.4,plateRy:.6},wheel:{t:"twin",n:5,w:.13,c:10330790,cal:2379919},skin:{ws:"f1.64",rw:"r-0.12",trim:"black",hood:"n0.2",dlo:[["f1.02",1],["f1.6",1.3],["f2.1",1.36],["r-0.4",1.335],["r0.02",1.21],["r0.26",1.08],["r0.16",1.045],["r-0.7",1.015]],pillars:["f2.12"],doors:[[["f0.84",.95],["f0.76",.55],["f0.84",.26],["f2.0",.24],["f2.1",.6],["f2.12",1]],[["f2.12",.6],["f2.12",.25],["r-0.5",.25],["r-0.38",.6],["r-0.12",.8],["r0.0",1.02]]],handles:[["f1.92",.87],["r-0.36",.885]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.52],[.18,.55],[.56,.64],[.6,.71],[.4,.745],[-.1,.72]],...s.BLK),s.slats("front",[[-.1,.5],[.6,.6],[.6,.74],[-.1,.74]],0,16,"d","rgba(255,255,255,.22)"),s.line("front",[[-.1,.515],[.18,.545],[.57,.635]],.01,...s.CHR),s.fill("front",[[-.1,.2],[.62,.2],[.7,.3],[.5,.35],[-.1,.34]],...s.BLK),s.fill("front",[[.72,.22],[.88,.25],[.86,.42],[.74,.36]],...s.BLK),s.fill("front",[[.6,.655],[.95,.76],[.95,.68],[.66,.605]],...s.GLASS),s.glow("front",[[.63,.648],[.9,.724]],.012,"#00ff00",0),s.glow("front",[[.67,.622],[.92,.69]],.012,"#00ff00",0)}),e("side",()=>{s.fill("side",s.Zs([["n0",.66],["n0.34",.76],["n0.46",.79],["n0.3",.7],["n0",.6]]),...s.GLASS),s.glow("side",s.Zs([["n0.02",.655],["n0.36",.755]]),.012,"#00ff00",0),s.line("side",s.Zs([["f0.4",.8],["f1.6",.835],["r0.2",.86],["t-0.1",.86]]),.02,"rgba(0,0,0,.10)"),s.fill("side",s.Zs([["f0.5",.62],["f0.62",.78],["f0.72",.79],["f0.6",.6]]),...s.BLK),s.fill("side",s.Zs([["t-0.34",.9],["t0",.92],["t0",.78],["t-0.2",.8]]),"#3a0508",[0,.1,0]),s.glow("side",s.Zs([["t-0.3",.885],["t0",.895]]),.02,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.42,.9],[.95,.93],[.95,.77],[.8,.75],[.76,.84],[.42,.85]],"#3a0508",[0,.1,0]),s.glow("back",[[.44,.878],[.9,.9],[.92,.79]],.022,"#ff0000",0),s.fill("back",[[-.1,.24],[.8,.24],[.78,.38],[-.1,.4]],...s.BLK);for(let n of[.5,.64])s.line("back",[[n,.31],[n+.001,.311]],.1,...s.CHR),s.line("back",[[n,.31],[n+.001,.311]],.078,"#050505",[0,.9,0])}),e("top",()=>{s.line("top",s.Zs([["f0.9",.42],["n0.3",.3]]),.012,"rgba(0,0,0,.2)"),s.fill("top",s.Zs([["n0.05",.66],["n0.4",.86],["n0.4",.95],["n0.0",.9]]),...s.GLASS),s.glow("top",s.Zs([["n0.08",.7],["n0.38",.88]]),.012,"#00ff00",0)})}},extra:(s,t)=>[...t.mirrors(s,1.045,s.zf+1.2,.2,.125),{g:t.rbox(1.3,.018,.1,.008,0,1.05,s.zT-.08,.2),m:"black"}]},{id:"gureum",name:"AURELION",kind:"\uD50C\uB798\uADF8\uC2ED \uC138\uB2E8",say:"\uAC70\uCE5C \uB178\uBA74\uC744 \uC9C0\uC6B4\uB2E4. \uC11C\uB450\uB974\uC9C0 \uC54A\uB294 8\uAE30\uD1B5.",wall:"#d9cdb8",ink:"#24303f",plate:"01\uAC00 1000",colors:["#18222f","#ded6c6","#3b2d28","#0f1011","#6d7f86"],flake:.35,body:{L:5.34,W:1.96,H:1.51,wb:3.24,fo:.88,R:.37,tw:.255,sill:.19,roofW:1.18,shoulder:.945,noseLow:.19,tailLow:.26,noseW:.86,tailW:.86,nose:.38,tail:.5,planExp:2.9,flareF:.012,flareR:.02,crown:.05,rim:.77,mid:.995,top:[["n0",.74],["n0.05",.86],["n0.24",.92],["f0.4",1],["f1.1",1.055],["f1.6",1.03],["r-0.6",1.04],["r0.4",1.065],["t-0.3",1.02],["t-0.05",.95],["t0",.84]],roof:[["f1.06",1.06],["f1.3",1.2],["f1.76",1.455],["f2.2",1.508],["f2.9",1.5],["r0.05",1.4],["r0.6",1.17],["r0.8",1.07]],plateFy:.36,plateRy:.52},wheel:{t:"dish",n:16,w:.1,c:13225424,r:.16,deep:.9},skin:{ws:"f1.8",rw:"r-0.1",trim:"chrome",hood:"n0.16",dlo:[["f1.12",1.075],["f1.72",1.39],["f2.3",1.445],["r-0.5",1.425],["r0.08",1.29],["r0.36",1.13],["r0.22",1.1],["r-1",1.075]],pillars:["f2.32"],doors:[[["f0.9",1],["f0.84",.55],["f0.92",.27],["f2.3",.26],["f2.32",.6],["f2.32",1.05]],[["f2.32",.6],["f2.32",.27],["r-0.52",.27],["r-0.4",.6],["r-0.12",.85],["r0.04",1.08]]],handles:[["f2.12",.91],["r-0.4",.92]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.42],[.44,.42],[.5,.5],[.48,.84],[-.1,.85]],...s.CHR);for(let n=0;n<6;n++){let i=n*.08+.004,r=n%2?0:.012,o=n%2?.012:0;s.fill("front",[[i-.004,.44+r],[i+.076,.44+o],[i+.076,.83-o],[i-.004,.83-r]],n%2?"#4a4036":"#8b7760",[0,.32,.85]);for(let a=1;a<4;a++)s.line("front",[[i,.44+a*.1+r*(1-a/2)],[i+.074,.44+a*.1+o*(1-a/2)]],.004,"rgba(0,0,0,.5)")}s.fill("front",[[.58,.66],[.92,.68],[.92,.83],[.6,.8]],...s.GLASS,0);for(let n=0;n<3;n++)s.glow("front",[[.63+n*.1,.69+n*.004],[.7+n*.1,.693+n*.004],[.7+n*.1,.785+n*.006],[.63+n*.1,.78+n*.006]],0,n===1?"#00b000":"#00ff00",1);s.fill("front",[[-.1,.22],[.8,.22],[.84,.29],[-.1,.31]],...s.BLK),s.line("front",[[.54,.26],[.86,.27]],.012,...s.CHR)}),e("side",()=>{s.fill("side",s.Zs([["n0",.68],["n0.3",.7],["n0.3",.84],["n0",.82]]),...s.GLASS),s.glow("side",s.Zs([["n0.1",.71],["n0.22",.715],["n0.22",.8],["n0.1",.79]]),0,"#00ff00",1),s.line("side",s.Zs([["f0.6",.33],["r-0.55",.33]]),.018,...s.CHR),s.line("side",s.Zs([["n0.4",.86],["f1",.93],["r-0.4",.955],["t-0.3",.93]]),.007,"rgba(255,255,255,.55)",[.6,.25,.5]),s.fill("side",s.Zs([["t-0.2",.93],["t0",.92],["t0",.66],["t-0.12",.66]]),"#3a0508",[0,.1,0]),s.glow("side",s.Zs([["t-0.12",.89],["t-0.06",.69]]),.02,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.66,.92],[.96,.92],[.96,.64],[.76,.64],[.72,.78]],"#3a0508",[0,.1,0]);for(let n=0;n<3;n++)s.glow("back",[[.75+n*.07,.89],[.8+n*.05,.67]],.02,"#ff0000",0);s.line("back",[[-.1,.8],[.68,.8]],.014,...s.CHR),s.fill("back",[[-.1,.26],[.86,.26],[.84,.35],[-.1,.37]],...s.BLK),s.fill("back",[[.52,.285],[.78,.285],[.76,.335],[.54,.335]],...s.CHR)}),e("top",()=>{s.line("top",s.Zs([["f1",0],["n0.2",0]]),.02,"rgba(0,0,0,.18)"),s.fill("top",s.Zs([["f1.86",0],["f1.86",.42],["f2.7",.42],["f2.7",0]]),...s.GLASS)})}},extra:(s,t)=>[...t.mirrors(s,1.115,s.zf+1.32,.215,.14)]},{id:"dambi",name:"HEXAR",kind:"\uB9AC\uC5B4 \uC5D4\uC9C4 \uC2A4\uD3EC\uCE20\uCE74",say:"\uC5D4\uC9C4\uC774 \uB4F1 \uB4A4\uC5D0 \uC788\uB2E4. 8,500 \uD68C\uC804\uAE4C\uC9C0 \uB3C4\uB294 \uC218\uD3C9\uB300\uD5A5 6\uAE30\uD1B5.",wall:"#c9a227",ink:"#1b1a17",plate:"88\uB2E4 4319",colors:["#d39a13","#e6e3da","#5b2a1e","#20242a","#4f6b58"],flake:.15,body:{L:4.3,W:1.86,H:1.26,wb:2.44,fo:.92,R:.34,tw:.27,sill:.15,roofW:1.08,shoulder:.9,noseLow:.14,tailLow:.24,noseW:.72,tailW:.92,nose:.6,tail:.22,fendF:.05,fendR:.07,flareF:.05,flareR:.085,wasp:.955,crown:.02,rim:.74,gb:.93,roofW2:1,top:[["n0",.46],["n0.08",.56],["n0.45",.66],["f0.1",.76],["f0.7",.855],["f1.1",.85],["r-0.5",.9],["r0.2",.925],["t-0.1",.9],["t0",.83]],roof:[["f0.62",.86],["f0.9",1.03],["f1.24",1.215],["f1.6",1.258],["f2.0",1.235],["r0.1",1.1],["r0.62",.98],["t-0.16",.925]],plateFy:.3,plateRy:.42},wheel:{t:"taper",n:6,w:.16,c:9274217,cal:1842204,r:.35},skin:{ws:"f1.28",rw:"f2.2",noRear:1,trim:"black",hood:"n0.3",dlo:[["f0.7",.885],["f1.2",1.15],["f1.66",1.2],["r-0.5",1.165],["r-0.12",1],["r-0.3",.945]],pillars:[],doors:[[["f0.62",.82],["f0.58",.5],["f0.7",.23],["r-0.62",.23],["r-0.5",.5],["r-0.46",.94]]],handles:[["r-0.66",.82]],draw(s,t,e){e("front",()=>{s.fill("front",[[.44,.5],[.88,.57],[.9,.52],[.48,.455]],...s.GLASS),s.glow("front",[[.47,.482],[.6,.502]],.024,"#00ff00",0),s.glow("front",[[.68,.514],[.82,.536]],.024,"#00ff00",0),s.fill("front",[[-.1,.16],[.4,.16],[.46,.27],[-.1,.27]],...s.BLK),s.fill("front",[[.54,.17],[.84,.19],[.84,.34],[.6,.3]],...s.BLK),s.slats("front",[[.54,.17],[.84,.19],[.84,.34],[.6,.3]],0,5,"h","rgba(255,255,255,.12)")}),e("side",()=>{s.fill("side",s.Zs([["n0.1",.525],["n0.5",.61],["n0.52",.57],["n0.1",.47]]),...s.GLASS),s.glow("side",s.Zs([["n0.16",.52],["n0.42",.575]]),.018,"#00ff00",0),s.fill("side",s.Zs([["r-0.5",.56],["r-0.44",.86],["r-0.3",.88],["r-0.38",.62]]),...s.BLK);for(let n=0;n<5;n++)s.line("side",s.Zs([[`r${-.06+n*.09}`,.985-n*.012],[`r${0+n*.09}`,.945-n*.008]]),.02,"#0b0b0b",[0,.6,0]);s.glow("side",s.Zs([["t-0.16",.78],["t0",.77]]),.02,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.63],[.98,.63],[.98,.82],[-.1,.84]],...s.BLK),s.slats("back",[[-.1,.63],[.6,.63],[.6,.82],[-.1,.84]],0,9,"h","rgba(255,255,255,.2)"),s.glow("back",[[.62,.68],[.95,.68],[.95,.78],[.62,.78]],0,"#500000",1),s.glow("back",[[.64,.705],[.93,.705]],.016,"#ff0000",0),s.glow("back",[[.64,.75],[.93,.75]],.016,"#ff0000",0),s.fill("back",[[-.1,.24],[.84,.24],[.8,.36],[-.1,.36]],...s.BLK);for(let n of[.08,.22])s.line("back",[[n,.3],[n+.001,.3]],.12,...s.CHR),s.line("back",[[n,.3],[n+.001,.3]],.09,"#050505",[0,.9,0])}),e("top",()=>{s.fill("top",s.Zs([["f2.2",-.1],["f2.2",.42],["t-0.2",.52],["t-0.2",-.1]]),...s.BLK);for(let n=0;n<9;n++)s.line("top",s.Zs([[`f${2.3+n*.125}`,0],[`f${2.3+n*.125}`,.4+n*.01]]),.045,"#3a3c3f",[0,.45,.4]);s.fill("top",s.Zs([["n0.22",.5],["n0.55",.82],["n0.5",.88],["n0.18",.6]]),...s.GLASS),s.glow("top",s.Zs([["n0.24",.56],["n0.46",.78]]),.02,"#00ff00",0)})}},extra:(s,t)=>[...t.mirrors(s,.93,s.zf+.84,.18,.115),{g:t.rbox(1.44,.022,.2,.01,0,1,s.zT-.1,.1),m:"paint"},{g:t.rbox(.03,.12,.1,.01,-.5,.94,s.zT-.1),m:"black"},{g:t.rbox(.03,.12,.1,.01,.5,.94,s.zT-.1),m:"black"}]},{id:"salk",name:"NORDVAR",kind:"\uC0AC\uB95C\uAD6C\uB3D9 \uC65C\uAC74",say:"\uC816\uC740 \uAE38\uACFC \uB208\uAE38\uC5D0\uC11C \uB354 \uBE60\uB974\uB2E4. 5\uAE30\uD1B5 \uD130\uBCF4.",wall:"#5e6b2f",ink:"#efe9d6",plate:"53\uB77C 0405",colors:["#6f7276","#7d8a35","#e4e3df","#1b1d1f","#8b2f1e"],flake:.3,body:{L:4.62,W:1.93,H:1.46,wb:2.78,fo:.88,R:.345,tw:.26,sill:.17,roofW:1.2,shoulder:.93,noseLow:.15,tailLow:.23,noseW:.84,tailW:.9,nose:.42,tail:.3,fendF:.03,fendR:.02,flareF:.085,flareR:.095,wasp:.955,crown:.04,rim:.76,mid:1,top:[["n0",.62],["n0.05",.74],["n0.3",.84],["f0.3",.93],["f0.95",.99],["f1.4",.97],["r0.1",1.03],["t-0.06",1],["t0",.88]],roof:[["f0.92",1],["f1.15",1.15],["f1.55",1.38],["f2",1.448],["r-0.2",1.445],["r0.45",1.39],["r0.72",1.25],["t-0.1",1.03]],plateFy:.42,plateRy:.62},wheel:{t:"taper",n:7,w:.12,c:2829615,cal:12070940,r:.4,m:.7},skin:{ws:"f1.6",rw:"r0.42",trim:"black",hood:"n0.18",dlo:[["f0.98",1.015],["f1.52",1.32],["f2",1.39],["r-0.1",1.385],["r0.4",1.33],["r0.6",1.12],["r0.45",1.07],["r-0.6",1.04]],pillars:["f2.05","r0.06"],doors:[[["f0.82",.95],["f0.78",.55],["f0.86",.26],["f2.0",.25],["f2.05",.6],["f2.05",1.02]],[["f2.05",.6],["f2.06",.26],["r-0.5",.26],["r-0.4",.6],["r-0.1",.86],["r0.04",1.05]]],handles:[["f1.86",.885],["r-0.32",.9]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.36],[.52,.36],[.62,.52],[.5,.66],[-.1,.66]],...s.BLK),s.slats("front",[[-.1,.36],[.62,.36],[.62,.66],[-.1,.66]],0,9,"v","rgba(255,255,255,.13)"),s.line("front",[[-.1,.51],[.6,.51]],.05,"#fff",[1,.4,0]),s.fill("front",[[.7,.2],[.94,.23],[.94,.5],[.76,.44]],...s.BLK),s.fill("front",[[.62,.7],[.96,.77],[.96,.62],[.68,.59]],...s.GLASS);for(let n=0;n<3;n++)s.glow("front",[[.72+n*.075,.71+n*.012],[.69+n*.08,.625]],.015,"#00ff00",0);s.fill("front",[[-.1,.17],[.66,.17],[.66,.24],[-.1,.26]],...s.BLK)}),e("side",()=>{s.fill("side",s.Zs([["n0",.76],["n0.4",.81],["n0.38",.7],["n0",.62]]),...s.GLASS);for(let n=0;n<3;n++)s.glow("side",s.Zs([[`n${.12+n*.09}`,.755+n*.01],[`n${.08+n*.09}`,.665+n*.01]]),.014,"#00ff00",0);s.line("side",s.Zs([["f0.45",.36],["r-0.45",.42]]),.02,"rgba(0,0,0,.16)"),s.fill("side",s.Zs([["f0.42",.64],["f0.5",.74],["f0.74",.75],["f0.7",.66]]),...s.BLK),s.fill("side",s.Zs([["t-0.3",.95],["t0",.95],["t0",.82],["t-0.22",.84]]),"#3a0508",[0,.1,0]);for(let n=0;n<3;n++)s.glow("side",s.Zs([[`t${-.22+n*.08}`,.93],[`t${-.19+n*.08}`,.85]]),.016,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.4,.95],[.97,.96],[.97,.82],[.5,.83]],"#3a0508",[0,.1,0]);for(let n=0;n<5;n++)s.glow("back",[[.5+n*.1,.935],[.55+n*.1,.845]],.018,"#ff0000",0);s.fill("back",[[-.1,.23],[.84,.23],[.9,.36],[.7,.44],[-.1,.44]],...s.BLK);for(let n of[.52,.68])s.line("back",[[n,.32],[n+.001,.32]],.12,"#55585b",[0,.3,1]),s.line("back",[[n,.32],[n+.001,.32]],.09,"#050505",[0,.9,0])}),e("top",()=>{s.fill("top",s.Zs([["f0.2",0],["f0.2",.2],["f0.5",.26],["f0.5",0]]),...s.BLK),s.fill("top",s.Zs([["n0.1",.7],["n0.36",.9],["n0.3",1],["n0.0",.9]]),...s.GLASS)})}},extra:(s,t)=>[...t.mirrors(s,1.06,s.zf+1.14,.21,.135,"black"),{g:t.rbox(1.24,.03,.3,.014,0,1.415,s.zr+.62,.1),m:"paint"},...[-1,1].map(e=>({g:t.tube([[e*.56,1.45,s.zf+1.9],[e*.58,1.49,s.zf+2.1],[e*.58,1.49,s.zr+.1],[e*.56,1.43,s.zr+.35]],.014),m:"black"})),{g:t.rbox(.5,.05,.3,.02,0,.965,s.zf+.36,.09),m:"paint"}]},{id:"goyo",name:"SOLACE",kind:"\uBBF8\uB2C8\uBA40 \uC804\uAE30 \uC138\uB2E8",say:"\uACC4\uAE30\uD310\uB3C4 \uBC84\uD2BC\uB3C4 \uC5C6\uB2E4. \uBC14\uB78C \uC18C\uB9AC\uB9CC \uB0A8\uB294\uB2E4.",wall:"#e4e5e1",ink:"#3d4a4f",plate:"204\uD638 7788",ev:1,colors:["#e9e8e3","#aebdc4","#3e4a50","#d5b9a4","#17191b"],flake:.25,body:{L:4.7,W:1.87,H:1.44,wb:2.9,fo:.82,R:.345,tw:.24,sill:.17,roofW:1.14,shoulder:.93,noseLow:.18,tailLow:.26,noseW:.72,tailW:.8,nose:.75,tail:.6,planExp:2.2,flareF:.012,flareR:.018,crown:.045,rim:.75,top:[["n0",.56],["n0.08",.67],["n0.4",.79],["f0.2",.89],["f0.75",.965],["f1.4",.955],["r-0.2",1],["r0.5",1.03],["t-0.12",1],["t0",.9]],roof:[["f0.6",.955],["f0.95",1.13],["f1.45",1.355],["f1.95",1.438],["f2.4",1.43],["r-0.05",1.34],["r0.5",1.15],["t-0.22",1.01]],plateFy:.36,plateRy:.5},wheel:{t:"aero",n:6,w:.1,c:14474975,r:.45,m:.3},skin:{ws:"f1.5",rw:"r-0.1",roofGlass:1,flush:1,hood:"n0.34",dlo:[["f0.78",.99],["f1.4",1.27],["f1.95",1.37],["r-0.4",1.34],["r0.12",1.2],["r0.46",1.06],["r0.3",1.03],["r-0.8",.985]],pillars:["f1.98"],doors:[[["f0.72",.92],["f0.68",.55],["f0.78",.26],["f1.95",.25],["f1.98",.6],["f1.98",.98]],[["f1.98",.6],["f1.99",.26],["r-0.54",.26],["r-0.4",.56],["r-0.12",.82],["r-0.02",1]]],handles:[["f1.8",.86],["r-0.4",.875]],draw(s,t,e){e("front",()=>{s.fill("front",[[.42,.565],[.86,.6],[.86,.645],[.42,.61]],...s.GLASS,1),s.glow("front",[[.46,.588],[.82,.62]],.02,"#00ff00",0),s.fill("front",[[-.1,.19],[.62,.19],[.66,.25],[-.1,.27]],...s.BLK,0)}),e("side",()=>{s.fill("side",s.Zs([["n0.05",.61],["n0.36",.675],["n0.36",.72],["n0.05",.655]]),...s.GLASS,1),s.glow("side",s.Zs([["n0.1",.64],["n0.32",.69]]),.018,"#00ff00",0),s.glow("side",s.Zs([["t-0.36",.86],["t0",.855]]),.018,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.4,.83],[.95,.835],[.95,.88],[.4,.875]],"#2a0506",[0,.1,0],1),s.glow("back",[[.45,.853],[.94,.857]],.02,"#ff0000",0),s.fill("back",[[-.1,.26],[.7,.26],[.74,.34],[-.1,.36]],...s.BLK,0)}),e("top",()=>{s.fill("top",s.Zs([["n0.2",.5],["n0.6",.8],["n0.55",.86],["n0.16",.6]]),...s.GLASS,1),s.glow("top",s.Zs([["n0.24",.58],["n0.5",.78]]),.018,"#00ff00",0)})}},extra:(s,t)=>[...t.mirrors(s,1.03,s.zf+.98,.19,.11)]},{id:"dungji",name:"HARBOR 7",kind:"7\uC778\uC2B9 SUV",say:"\uB192\uC774 \uC549\uC544 \uBA40\uB9AC \uBCF8\uB2E4. \uBD80\uB4DC\uB7FD\uACE0 \uB4E0\uB4E0\uD558\uB2E4.",wall:"#8fa48a",ink:"#fbf6e9",plate:"312\uBB34 5512",colors:["#6f8474","#efeee9","#37474f","#8c5a3c","#1c1e20"],flake:.3,body:{L:4.92,W:1.95,H:1.75,wb:2.96,fo:.88,R:.375,tw:.25,sill:.25,roofW:1.34,shoulder:.95,noseLow:.24,tailLow:.32,noseW:.86,tailW:.9,nose:.42,tail:.3,planExp:2.9,flareF:.03,flareR:.035,crown:.055,crownR:.06,rim:.74,mid:1,top:[["n0",.82],["n0.05",.96],["n0.3",1.04],["f0.4",1.11],["f0.85",1.15],["f1.4",1.13],["r0.1",1.15],["t-0.05",1.13],["t0",1]],roof:[["f0.82",1.155],["f1.04",1.33],["f1.42",1.63],["f1.85",1.735],["r-0.4",1.75],["r0.5",1.71],["r0.8",1.62],["t-0.06",1.16]],plateFy:.5,plateRy:.86},wheel:{t:"spoke",n:5,w:.26,c:11186355,r:.3},skin:{ws:"f1.46",rw:"r0.68",trim:"chrome",clad:.1,hood:"n0.16",dlo:[["f0.9",1.18],["f1.36",1.55],["f1.8",1.665],["r-0.4",1.68],["r0.42",1.64],["r0.62",1.24],["r0.5",1.19]],pillars:["f1.98","r-0.02"],doors:[[["f0.74",1.1],["f0.7",.66],["f0.76",.36],["f1.95",.35],["f1.98",.7],["f1.98",1.17]],[["f1.98",.7],["f1.98",.36],["r-0.5",.36],["r-0.42",.7],["r-0.1",.94],["r-0.03",1.18]]],handles:[["f1.8",1.02],["r-0.34",1.03]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.62],[.5,.62],[.54,.68],[.54,.84],[.5,.88],[-.1,.88]],...s.BLK);for(let n=0;n<5;n++)for(let i=0;i<9;i++)s.line("front",[[.03+i*.06,.655+n*.048],[.05+i*.06,.655+n*.048]],.014,"#9aa0a3",[0,.25,.9]);for(let n of[.76])s.fill("front",[[.62,n-.09],[.92,n-.08],[.92,n+.11],[.62,n+.1]],...s.GLASS),s.glow("front",[[.66,n-.055],[.87,n-.05],[.87,n+.075],[.66,n+.07]],.016,"#001000",1),s.glow("front",[[.66,n-.055],[.87,n-.05],[.87,n+.075],[.66,n+.07],[.66,n-.055]],.016,"#00ff00",0),s.glow("front",[[.73,n],[.8,n+.003]],.05,"#00e000",0);s.fill("front",[[-.1,.26],[.88,.26],[.88,.4],[.6,.44],[-.1,.44]],...s.MAT)}),e("side",()=>{s.fill("side",s.Zs([["n0",.68],["n0.24",.7],["n0.24",.88],["n0",.87]]),...s.GLASS),s.fill("side",s.Zs([["t-0.2",1.08],["t0",1.08],["t0",.84],["t-0.2",.84]]),"#3a0508",[0,.1,0]),s.glow("side",s.Zs([["t-0.16",1.05],["t0",1.05]]),.014,"#ff0000",0),s.glow("side",s.Zs([["t-0.16",.87],["t0",.87]]),.014,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.62,1.08],[.97,1.08],[.97,.84],[.62,.84]],"#3a0508",[0,.1,0]),s.glow("back",[[.66,1.05],[.95,1.05],[.95,.87],[.66,.87],[.66,1.05]],.018,"#ff0000",0),s.fill("back",[[-.1,.32],[.9,.32],[.9,.48],[-.1,.5]],...s.MAT)})}},extra:(s,t)=>[...t.mirrors(s,1.24,s.zf+1.06,.225,.165),...[-1,1].map(e=>({g:t.tube([[e*.66,1.72,s.zf+1.75],[e*.67,1.785,s.zf+1.95],[e*.67,1.795,s.zr+.2],[e*.66,1.72,s.zr+.45]],.018),m:"chrome"}))]},{id:"bawi",name:"CRAGG",kind:"\uC815\uD1B5 \uC624\uD504\uB85C\uB354",say:"\uD3EC\uC7A5\uB3C4\uB85C\uAC00 \uB05D\uB098\uB294 \uACF3\uC5D0\uC11C \uC2DC\uC791\uD55C\uB2E4. \uBB35\uC9C1\uD55C \uB514\uC824.",wall:"#b5652b",ink:"#1f1a15",plate:"71\uBCF4 8008",colors:["#b8643a","#cbb98f","#4a5a43","#e6e4dc","#23262a"],flake:0,body:{L:4.46,W:1.92,H:1.92,wb:2.68,fo:.72,R:.43,tw:.29,sill:.42,roofW:1.5,shoulder:.97,noseLow:.46,tailLow:.48,noseW:.93,tailW:.95,nose:.16,tail:.12,planExp:3,flareF:.02,flareR:.02,crown:.03,crownR:.03,rim:.6,mid:1,inset:-.04,top:[["n0",1],["n0.03",1.13],["n0.12",1.17],["f0.8",1.215],["f1.1",1.2],["r0",1.2],["t-0.02",1.2],["t0",1.1]],roof:[["f0.74",1.225],["f0.8",1.36],["f1.0",1.82],["f1.16",1.9],["r-0.4",1.92],["r0.5",1.9],["t-0.12",1.86],["t-0.02",1.22]],plateFy:.62,plateRy:.62},wheel:{t:"disc",n:8,w:.08,c:2763564,r:.5,m:.6},skin:{ws:"f1.02",rw:"t-0.13",trim:"black",clad:.09,hood:"n0.08",roofCol:["#ece8dc",[0,.4,0]],dlo:[["f0.92",1.24],["f1.06",1.76],["f1.2",1.82],["r0.62",1.82],["t-0.12",1.8],["t-0.12",1.26]],pillars:["f1.82","r-0.0"],doors:[[["f0.72",1.16],["f0.72",.6],["f0.8",.5],["f1.78",.5],["f1.82",.6],["f1.82",1.24]],[["f1.82",.6],["f1.86",.5],["r-0.52",.5],["r-0.44",.8],["r-0.06",1],["r-0.0",1.24]]],handles:[["f1.68",1.08],["r-0.2",1.08]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.8],[.9,.8],[.9,1.06],[-.1,1.06]],...s.MAT);for(let n of[.87,.93,.99])s.line("front",[[-.1,n],[.52,n]],.022,"#fff",[1,.5,0]);s.fill("front",[[.6,.83],[.86,.83],[.86,1.03],[.6,1.03]],...s.GLASS),s.glow("front",[[.63,.86],[.83,1]],.026,"#00ff00",0),s.glow("front",[[.83,.86],[.63,1]],.026,"#00ff00",0),s.fill("front",[[-.1,.46],[1,.46],[1,.72],[-.1,.74]],...s.MAT)}),e("side",()=>{s.line("side",s.Zs([["f0.5",1.12],["t-0.1",1.12]]),.012,"rgba(0,0,0,.35)"),s.fill("side",s.Zs([["f0.46",.94],["f0.66",.94],["f0.66",1.08],["f0.46",1.08]]),...s.MAT),s.glow("side",s.Zs([["t-0.08",1],["t-0.02",.88]]),.03,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.76,.82],[.93,.82],[.93,1.08],[.76,1.08]],"#3a0508",[0,.1,0]),s.glow("back",[[.79,.85],[.9,1.05]],.026,"#ff0000",0),s.glow("back",[[.9,.85],[.79,1.05]],.026,"#ff0000",0),s.fill("back",[[-.1,.48],[1,.48],[1,.72],[-.1,.72]],...s.MAT)}),e("top",()=>{s.fill("top",s.Zs([["f0.1",.1],["f0.1",.42],["f0.62",.42],["f0.62",.1]]),...s.MAT)})}},extra:(s,t)=>{let e=[...t.mirrors(s,1.36,s.zf+.98,.2,.2,"black",.03)],n=1.99,i=s.zf+1.2,r=s.zT-.16;for(let o of[-1,1])e.push({g:t.tube([[o*.68,n,i],[o*.68,n,(i+r)/2],[o*.68,n,r]],.018),m:"black"});for(let o=0;o<6;o++)e.push({g:t.rbox(1.36,.022,.05,.01,0,n,i+(r-i)*o/5),m:"black"});e.push({g:t.rbox(1.2,.075,.07,.02,0,2.03,i-.05),m:"black"});for(let o=0;o<6;o++)e.push({g:t.rbox(.15,.05,.02,.01,-.475+o*.19,2.03,i-.085),m:"chrome"});return e.push({g:t.rbox(1.86,.16,.16,.03,0,.6,s.zN-.03),m:"black"}),e.push({g:t.tube([[-.36,.6,s.zN-.12],[-.36,.98,s.zN-.1],[.36,.98,s.zN-.1],[.36,.6,s.zN-.12]],.024,30),m:"black"}),e}},{id:"beom",name:"RAGNA X10",kind:"V10 \uC288\uD37C\uCE74",say:"8,800 \uD68C\uC804\uAE4C\uC9C0 \uC62C\uB77C\uAC00\uB294 \uC790\uC5F0\uD761\uAE30 10\uAE30\uD1B5.",wall:"#17130f",ink:"#f08a12",plate:"01\uD638 1010",colors:["#e07b0c","#efece4","#2c3a2e","#111214","#a11621"],flake:.25,body:{L:4.58,W:2.03,H:1.15,wb:2.68,fo:1.02,R:.355,tw:.31,sill:.13,roofW:.98,shoulder:.9,noseLow:.12,tailLow:.26,noseW:.8,tailW:.93,nose:.6,tail:.18,fendF:.055,fendR:.06,flareF:.03,flareR:.05,wasp:.94,crown:0,crownR:.03,rim:.78,gb:.9,top:[["n0",.3],["n0.06",.4],["n0.5",.56],["f0.0",.68],["f0.4",.77],["f0.9",.8],["r-0.6",.86],["r0.1",.9],["t-0.1",.86],["t0",.78]],roof:[["f0.24",.73],["f0.6",.89],["f1.12",1.1],["f1.5",1.146],["f1.85",1.12],["r-0.2",1.02],["r0.3",.94],["t-0.24",.89]],plateFy:.22,plateRy:.36},wheel:{t:"twin",n:5,w:.12,c:1842463,cal:15763986,r:.3},skin:{ws:"f1.16",rw:"f1.9",noRear:1,trim:"black",hood:"n0.3",dlo:[["f0.56",.83],["f1.08",1.04],["f1.5",1.085],["f1.86",1.05],["r-0.34",.92],["f1.7",.875]],pillars:[],doors:[[["f0.5",.78],["f0.52",.45],["f0.66",.2],["f1.7",.2],["f1.86",.5],["f1.8",.87]]],handles:[],draw(s,t,e){e("front",()=>{s.fill("front",[[.4,.13],[.95,.15],[.98,.36],[.62,.27]],...s.BLK),s.fill("front",[[-.1,.13],[.34,.13],[.3,.2],[-.1,.2]],...s.BLK);for(let n=0;n<3;n++)s.glow("front",[[.62+n*.1,.4+n*.03],[.74+n*.09,.39+n*.035]],.013,"#00ff00",0)}),e("side",()=>{s.fill("side",s.Zs([["f1.62",.3],["f1.72",.82],["r-0.36",.86],["r-0.44",.55],["r-0.6",.3]]),...s.BLK),s.slats("side",s.Zs([["f1.62",.3],["f1.72",.82],["r-0.36",.86],["r-0.44",.55],["r-0.6",.3]]),0,7,"d","rgba(255,255,255,.12)");for(let n=0;n<6;n++){let i=.62+n*.17;s.fill("side",s.Zs([[`f${i}`,.16],[`f${i+.06}`,.16],[`f${i+.14}`,.33-n%2*.05],[`f${i+.05}`,.27]]),...s.BLK)}s.fill("side",s.Zs([["n0.36",.46],["n0.86",.64],["n0.8",.55],["n0.45",.41]]),...s.GLASS);for(let n=0;n<3;n++)s.glow("side",s.Zs([[`n${.42+n*.12}`,.445+n*.03],[`n${.5+n*.12}`,.51+n*.035]]),.014,"#00ff00",0);s.fill("side",s.Zs([["r0.48",.2],["t0",.24],["t0",.5],["r0.52",.42]]),...s.BLK),s.glow("side",s.Zs([["t-0.2",.76],["t0",.74]]),.014,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.26],[1,.26],[1,.72],[-.1,.76]],...s.BLK),s.slats("back",[[-.1,.5],[1,.5],[1,.7],[-.1,.7]],0,7,"h","rgba(255,255,255,.12)");for(let n=0;n<3;n++)s.glow("back",[[.55+n*.13,.69],[.66+n*.12,.6]],.02,"#ff0000",0);for(let n of[.1,.24])s.line("back",[[n,.55],[n+.001,.55]],.13,"#8d7b5c",[0,.25,1]),s.line("back",[[n,.55],[n+.001,.55]],.1,"#030303",[0,.9,0])}),e("top",()=>{s.fill("top",s.Zs([["f1.92",-.1],["f1.92",.34],["t-0.22",.46],["t-0.22",-.1]]),...s.BLK);for(let n=0;n<5;n++)s.fill("top",s.Zs([[`f${2+n*.26}`,0],[`f${2.12+n*.26}`,0],[`f${2.26+n*.26}`,.38],[`f${2.12+n*.26}`,.38]]),"#fff",[1,.4,0]);s.fill("top",s.Zs([["n0.34",.56],["n0.9",.8],["n0.8",.9],["n0.34",.78]]),...s.GLASS);for(let n=0;n<3;n++)s.glow("top",s.Zs([[`n${.42+n*.14}`,.66+n*.05],[`n${.5+n*.14}`,.8+n*.03]]),.016,"#00ff00",0);s.fill("top",s.Zs([["f0.12",.12],["f-0.3",.2],["f-0.3",.5],["f0.1",.42]]),...s.BLK)})}},extra:(s,t)=>[...t.mirrors(s,.93,s.zf+.7,.19,.1,"black",.08),{g:t.rbox(1.7,.022,.26,.01,0,1.08,s.zT-.14,.12),m:"black"},...[-1,1].map(e=>({g:t.rbox(.025,.22,.2,.01,e*.6,.97,s.zT-.16,.2),m:"black"})),{g:t.rbox(1.76,.02,.2,.008,0,.115,s.zN+.12),m:"black"}]},{id:"dokkaebi",name:"GLITCH",kind:"\uACE0\uC131\uB2A5 \uC804\uAE30 \uD574\uCE58\uBC31",say:"\uC804\uAE30\uCC28\uC778\uB370 \uC5D4\uC9C4 \uC18C\uB9AC\uC640 \uBCC0\uC18D \uCDA9\uACA9\uAE4C\uC9C0 \uD749\uB0B4 \uB0B8\uB2E4.",wall:"#2433d6",ink:"#c8ff3e",plate:"66\uD5C8 0666",ev:1,colors:["#2b49e0","#c8ff3e","#f0f0ee","#121318","#d13c8c"],flake:.4,body:{L:4.36,W:1.92,H:1.5,wb:2.76,fo:.78,R:.36,tw:.27,sill:.18,roofW:1.2,shoulder:.93,noseLow:.16,tailLow:.25,noseW:.86,tailW:.92,nose:.4,tail:.24,fendF:.03,fendR:.05,flareF:.07,flareR:.09,wasp:.95,crown:.04,rim:.74,mid:1,top:[["n0",.68],["n0.05",.79],["n0.24",.87],["f0.3",.945],["f0.8",.99],["f1.3",.985],["r-0.1",1.04],["r0.4",1.06],["t-0.06",1.03],["t0",.92]],roof:[["f0.7",.995],["f1.0",1.18],["f1.4",1.41],["f1.85",1.49],["r-0.4",1.475],["r0.22",1.4],["r0.5",1.27],["t-0.12",1.06]],plateFy:.4,plateRy:.5},wheel:{t:"taper",n:5,w:.2,c:1381914,cal:13172542,r:.35,m:.7},skin:{ws:"f1.44",rw:"r0.2",trim:"black",roofCol:["#101114",[0,.2,.1]],flush:1,hood:"n0.16",dlo:[["f0.82",1.02],["f1.36",1.33],["f1.8",1.42],["r-0.4",1.405],["r0.14",1.26],["r0.06",1.12],["r-0.6",1.05]],pillars:["f1.9"],doors:[[["f0.72",.95],["f0.68",.55],["f0.76",.28],["f1.86",.27],["f1.9",.6],["f1.9",1.04]],[["f1.9",.6],["f1.92",.28],["r-0.52",.28],["r-0.42",.6],["r-0.14",.9],["r-0.1",1.08]]],handles:[["f1.72",.9],["r-0.36",.92]],draw(s,t,e){let n=(i,r,o,a,l,c)=>{let h=[];for(let u=0;u<=28;u++){let d=u/28*6.283;h.push([r+Math.cos(d)*a,o+Math.sin(d)*a])}s.glow(i,h,l,c,0)};e("front",()=>{s.fill("front",[[-.1,.62],[.95,.66],[.95,.83],[-.1,.77]],...s.BLK),n("front",.7,.735,.066,.015,"#00ff00"),s.glow("front",[[.7,.7],[.675,.735],[.7,.78],[.722,.735]],0,"#00c000",1,1);for(let i=0;i<6;i++)s.glow("front",[[.05+i*.09,.69],[.07+i*.09,.725]],.01,"#006000",0);s.fill("front",[[-.1,.18],[.6,.18],[.8,.26],[.84,.48],[.7,.44],[.56,.34],[-.1,.34]],...s.BLK),s.line("front",[[-.1,.17],[.86,.17]],.02,"#c8ff3e",[0,.4,0])}),e("side",()=>{s.fill("side",s.Zs([["n0",.83],["n0.36",.83],["n0.3",.7],["n0",.66]]),...s.BLK),s.glow("side",s.Zs([["n0.06",.76],["n0.24",.775]]),.014,"#00ff00",0),s.line("side",s.Zs([["f0.44",.235],["r-0.44",.235]]),.02,"#c8ff3e",[0,.4,0]),s.fill("side",s.Zs([["t-0.24",.99],["t0",.99],["t0",.82],["t-0.2",.82]]),...s.BLK),s.glow("side",s.Zs([["t-0.18",.905],["t0",.905]]),.018,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.8],[.97,.8],[.97,.99],[-.1,.96]],...s.BLK),n("back",.72,.89,.062,.017,"#ff0000"),s.glow("back",[[.72,.85],[.69,.885],[.72,.93],[.745,.885]],0,"#c00000",1,1);for(let i=0;i<5;i++)s.glow("back",[[.05+i*.1,.87],[.07+i*.1,.9]],.01,"#a00000",0);s.fill("back",[[-.1,.25],[.9,.25],[.92,.42],[-.1,.42]],...s.BLK),s.line("back",[[-.1,.24],[.86,.24]],.02,"#c8ff3e",[0,.4,0])}),e("top",()=>{s.fill("top",s.Zs([["f0.1",.2],["f0.5",.24],["f0.46",.42],["f0.14",.34]]),...s.BLK)})}},extra:(s,t)=>{let e=[...t.mirrors(s,1.06,s.zf+1,.2,.125,"black")];for(let n of[-1,1])e.push({g:t.tube([[n*.4,1.4,s.zr+.3],[n*.48,1.47,s.zr+.44],[n*.54,1.53,s.zr+.58]],.03,16,10),m:"black"});return e.push({g:t.rbox(1.24,.028,.3,.012,0,1.43,s.zr+.4,.14),m:"black"}),e}},{id:"mulgyeol",name:"UNDINE",kind:"\uC804\uAE30 \uADF8\uB79C\uB4DC \uD22C\uC5B4\uB7EC",say:"\uD398\uB2EC \uD558\uB098\uB85C \uAC00\uACE0 \uC120\uB2E4. \uBA40\uB9AC \uAC08\uC218\uB85D \uD3B8\uD558\uB2E4.",wall:"#2d6c78",ink:"#e9f3ea",plate:"129\uD558 3030",ev:1,colors:["#7fb5ae","#e8e6de","#25424a","#c88f73","#1a1d1f"],flake:.45,body:{L:4.76,W:1.93,H:1.55,wb:2.92,fo:.84,R:.375,tw:.25,sill:.21,roofW:1.18,shoulder:.92,noseLow:.2,tailLow:.3,noseW:.78,tailW:.84,nose:.6,tail:.5,fendF:.03,fendR:.045,flareF:.035,flareR:.05,wasp:.96,crown:.04,rim:.76,top:[["n0",.62],["n0.08",.75],["n0.4",.88],["f0.1",.97],["f0.7",1.03],["f1.5",.985],["r-0.6",1],["r0.1",1.075],["r0.6",1.07],["t-0.1",1.01],["t0",.9]],roof:[["f0.6",1.03],["f0.92",1.2],["f1.4",1.44],["f1.85",1.54],["f2.3",1.545],["r0.0",1.43],["r0.5",1.25],["t-0.22",1.06]],plateFy:.4,plateRy:.54},wheel:{t:"turbine",n:7,w:.2,c:11844539,r:.3},skin:{ws:"f1.46",rw:"r-0.02",roofGlass:1,flush:1,hood:"n0.28",dlo:[["f0.8",1.05],["f1.36",1.36],["f1.85",1.475],["r-0.4",1.445],["r0.1",1.29],["r0.36",1.13],["r0.2",1.1],["r-0.6",1.03],["f1.6",1.015]],pillars:["f1.98"],doors:[[["f0.72",.98],["f0.68",.6],["f0.78",.31],["f1.95",.3],["f1.98",.6],["f1.98",1.02]],[["f1.98",.6],["f1.99",.31],["r-0.52",.31],["r-0.4",.6],["r-0.14",.88],["r-0.04",1.05]]],handles:[["f1.8",.92],["r-0.36",.93]],draw(s,t,e){let n=(i,r,o,a,l,c=0,h=40)=>{let u=[];for(let d=0;d<=h;d++){let f=d/h;u.push([i+(r-i)*f,o+Math.sin(f*l*6.283+c)*a])}return u};e("front",()=>{s.fill("front",[[0,.6],[.9,.66],[.92,.735],[0,.67]],...s.GLASS,1),s.glow("front",n(.02,.9,.665,.018,1.5).map(([i,r],o)=>[i,r+i*.035]),.013,"#00ff00",0),s.fill("front",[[-.1,.21],[.7,.21],[.78,.28],[.6,.33],[-.1,.33]],...s.BLK,0)}),e("side",()=>{let i=n(t.zf+.42,t.zr-.42,.4,.035,1);s.fill("side",[[t.zf+.42,.1],...i,[t.zr-.42,.1]],"#1b2426",[0,.4,.1]),s.fill("side",s.Zs([["n0.05",.7],["n0.5",.81],["n0.5",.86],["n0.05",.76]]),...s.GLASS,1),s.glow("side",n(t.zN+.06,t.zN+.48,.73,.01,1).map(([r,o])=>[r,o+(r-t.zN)*.2]),.012,"#00ff00",0),s.glow("side",n(t.zT-.5,t.zT,.9,.012,1),.014,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.84],[.98,.86],[.98,.945],[-.1,.92]],...s.GLASS,0),s.glow("back",n(0,.98,.892,.02,1.5),.016,"#ff0000",0),s.fill("back",[[-.1,.3],[.8,.3],[.84,.42],[-.1,.42]],...s.BLK)}),e("top",()=>{s.fill("top",s.Zs([["n0.24",.56],["n0.75",.84],["n0.68",.9],["n0.2",.66]]),...s.GLASS,1),s.glow("top",s.Zs([["n0.28",.62],["n0.5",.77],["n0.68",.85]]),.013,"#00ff00",0,1)})}},extra:(s,t)=>[...t.mirrors(s,1.1,s.zf+1,.2,.12)]},{id:"baram",name:"WISP",kind:"\uACBD\uB7C9 \uB85C\uB4DC\uC2A4\uD130",say:"990 kg. \uC9C0\uBD95\uC744 \uC5F4\uACE0 \uC190\uC73C\uB85C \uBCC0\uC18D\uD55C\uB2E4. 4\uAE30\uD1B5 \uC218\uB3D9.",wall:"#a9cfe4",ink:"#b3202a",plate:"46\uB9C8 1989",colors:["#b3202a","#9cc3d6","#f1ecdf","#1f3a2e","#15171a"],flake:0,body:{L:3.96,W:1.73,H:1.21,wb:2.32,fo:.76,R:.31,tw:.2,sill:.17,roofW:1,shoulder:.9,noseLow:.17,tailLow:.28,noseW:.72,tailW:.76,nose:.6,tail:.55,planExp:2.1,fendF:.045,fendR:.05,flareF:.02,flareR:.03,wasp:.96,crown:.045,rim:.7,top:[["n0",.46],["n0.07",.58],["n0.35",.7],["f0.1",.79],["f0.7",.865],["f1.1",.85],["r-0.4",.86],["r0.1",.9],["r0.5",.86],["t-0.1",.77],["t0",.68]],roof:[["f0.72",.87],["f1.1",1.18],["f1.2",1.21],["r0.02",.9]],plateFy:.3,plateRy:.42},wheel:{t:"spoke",n:8,w:.12,c:13817043,r:.3,deep:.6},skin:{open:1,ws:"f1.1",rw:"r-0.1",hood:"n0.3",dlo:null,doors:[[["f0.72",.84],["f0.68",.5],["f0.78",.24],["r-0.62",.24],["r-0.46",.5],["r-0.44",.88]]],handles:[["r-0.6",.78]],trim:"chrome",draw(s,t,e){let n=(i,r,o,a,l,c,h)=>{let u=[];for(let d=0;d<24;d++){let f=d/24*6.283,p=Math.cos(f)*a,m=Math.sin(f)*l;u.push([r+p*Math.cos(c)-m*Math.sin(c),o+p*Math.sin(c)+m*Math.cos(c)])}h(u)};e("front",()=>{s.fill("front",[[-.1,.24],[.26,.24],[.4,.3],[.36,.42],[-.1,.44]],...s.BLK,1),s.line("front",[[-.1,.335],[.37,.335]],.012,...s.CHR),n("front",.66,.56,.115,.066,.3,i=>{s.fill("front",i,...s.GLASS)}),n("front",.66,.56,.062,.046,.3,i=>s.glow("front",i,0,"#00ff00",1)),s.fill("front",[[.52,.22],[.72,.24],[.72,.31],[.54,.29]],...s.BLK,1)}),e("side",()=>{n("side",t.zN+.3,.6,.14,.05,.35,i=>s.fill("side",i,...s.GLASS)),s.line("side",s.Zs([["f0.44",.6],["f0.64",.64]]),.03,...s.BLK),n("side",t.zT-.14,.66,.05,.045,0,i=>s.glow("side",i,0,"#ff0000",1))}),e("back",()=>{n("back",.62,.66,.062,.05,0,i=>{s.fill("back",i,"#3a0508",[0,.1,0]),s.glow("back",i,0,"#ff0000",1)}),n("back",.46,.655,.045,.042,0,i=>{s.fill("back",i,"#3a0508",[0,.1,0]),s.glow("back",i,0,"#900000",1)}),s.fill("back",[[-.1,.28],[.6,.28],[.62,.33],[-.1,.34]],...s.BLK),s.line("back",[[.4,.31],[.401,.31]],.09,...s.CHR),s.line("back",[[.4,.31],[.401,.31]],.065,"#050505",[0,.9,0])}),e("top",()=>{n("top",t.zN+.42,.66,.15,.07,.6,i=>s.fill("top",i,...s.GLASS)),n("top",t.zN+.42,.66,.08,.045,.6,i=>s.glow("top",i,0,"#00ff00",1))})}},extra:(s,t)=>{let e=s.zf+.76,n=.66;return[...t.mirrors(s,.93,s.zf+.92,.15,.1,"chrome"),{g:t.tube([[-n,.87,e],[-n+.05,1.12,e+.27],[-n+.12,1.2,e+.36],[0,1.215,e+.36],[n-.12,1.2,e+.36],[n-.05,1.12,e+.27],[n,.87,e]],.017,60),m:"chrome"},...[-1,1].map(i=>({g:t.tube([[i*.34-.18,.86,s.zr-.14],[i*.34-.16,1.06,s.zr-.16],[i*.34,1.12,s.zr-.17],[i*.34+.16,1.06,s.zr-.16],[i*.34+.18,.86,s.zr-.14]],.022,30),m:"chrome"}))]}}];var Kn=(s,t,e=28)=>new qt(s,s,t,e).rotateX(Math.PI/2),le=(s,t,e,n,i,r=0)=>s.rbox(t,e,.003,.0012,n,i,0,0,0,r),wc={yuseong:{ey:1.115,ez:.36,top:"#23292a",low:"#2c3536",trim:{t:"carbon",c:0,k:9},acc:"#ff6a3d",amb:"#ff6a3d",roof:"#33383a",seat:"#8d3a22",sleeve:"#20282b",metal:"#8d9294",glassRoof:1,dash:{crest:-.262,edgeY:-.33,trimH:.05,hood:.018,hoodW:.24,tilt:.03,drop:.03,wave:.012,wavePh:1.2},vents:[{x:.36,w:.42,h:.018,n:1,y:-.012},{x:.86,w:.26,h:.018,n:1,y:-.012},{x:-.31,w:.16,h:.018,n:1,y:-.012}],cluster:{t:"panel",style:"comet",w:.4,h:.112,curve:.035,z:-.79,y:-.3},screen:{w:.29,h:.115,x:.4,y:-.385,z:-.66,r:.03,rx:-.3,col:{line:"#ff7a4a",bg:"#07100f"}},wheel:{t:3,R:.178,g:.0172,flat:.82,y:-.34,z:-.5,tilt:.33,split:1,mark:1},gear:"stub",console:{y:-.5,rise:.06,w:.23},mark:s=>[Kn(.006,.004).translate(.014,.004,0),...[0,1,2].map(t=>le(s,.03-t*.006,.0022,-.006-t*.002,.009-t*.005,.12))]},solgae:{ey:1.175,ez:.42,top:"#26282b",low:"#4c1a20",trim:{t:"alu",c:"#8c9093",k:2},acc:"#c23a3f",amb:"#ff3b2f",roof:"#3a3d42",seat:"#5a1a20",sleeve:"#a9a8a4",dash:{hood:.05,hoodW:.2,hoodP:5,tilt:.09,trimH:.07},vents:[{x:.3,w:.13,h:.05,n:5},{x:.44,w:.13,h:.05,n:5},{x:-.33,w:.13,h:.05,n:5},{x:1.02,w:.15,h:.05,n:5}],cluster:{t:"dials",w:.32,h:.13,ink:"#f4efe4",needle:"#ff3a24",face:"#0c0c0d",face1:"#1a1b1d",dials:[{x:-.093,y:.002,r:.057,src:"spd",max:280,major:7,minor:4,div:1,fs:.155,label:"km/h"},{x:.093,y:.002,r:.057,src:"rpm",max:8e3,major:8,div:1e3,redFrom:7e3,label:"\xD71000"}],lcd:{w:.052,h:.088,y:0}},screen:{w:.24,h:.125,x:.39,y:-.272,z:-.685,ry:-.3,col:{line:"#ff5b4a",bg:"#121214"}},wheel:{t:3,R:.18,g:.0182,mark:0,split:1},paddle:"black",gear:"lever",console:{x:0},mark:s=>[le(s,.03,.005,-.012,.004,.45),le(s,.03,.005,.012,.004,-.45),le(s,.012,.004,0,-.006)]},gureum:{ey:1.235,ez:.52,top:"#2a3340",low:"#a3947a",trim:{t:"wood",c:"#6a4426",dark:"#26140a",k:1.3,open:1.4,r:.5},acc:"#c8b08a",amb:"#ffd9a0",roof:"#b8ad98",seat:"#a89a80",topT:"leather",sleeve:"#2b3340",metal:"#cfc4ae",dash:{crest:-.265,edgeY:-.32,trimH:.135,hood:.028,hoodW:.25,tilt:0,drop:0,lowY:-.62},vents:[{x:.24,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:.54,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:-.36,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:1.1,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"}],cluster:{t:"dials",w:.36,h:.13,ink:"#2b2620",needle:"#8c2f1c",face:"#efe6d2",face1:"#faf4e6",bg:"#20262e",red:"#8c2f1c",ringM:"metal",rim:.06,dials:[{x:-.108,y:0,r:.056,src:"spd",max:260,major:13,minor:2,skip:2,fs:.15,weight:500},{x:.108,y:0,r:.056,src:"rpm",max:7e3,major:7,minor:2,div:1e3,weight:500,redFrom:6200}],lcd:{w:.075,h:.092,bg:"#20262e",ink:"#f3e8cf"}},screen:{w:.215,h:.115,x:.39,y:-.418,z:-.672,rx:-.12,ry:-.06,r:.006,col:{line:"#e9c488",bg:"#1a212a"}},wheel:{t:2,R:.192,g:.0155,col:"#a99c84",hub:"#a99c84",bump:0,y:-.35,tilt:.45},gear:"knob",console:{w:.28,rise:.12,y:-.56},mark:s=>[Kn(.009,.003).translate(-.007,0,0),Kn(.011,.003).translate(.006,.003,0),le(s,.034,.004,0,-.008)],extra:({add:s,KIT:t,prof:e,E:n,face:i})=>{let r=i(n.x+.39,0,0),o=new Je(.021,.003,10,30);o.translate(r[0],r[1]+.004,r[2]+.01),s("metal",o);let a=Kn(.02,.006);a.translate(r[0],r[1]+.004,r[2]+.008),s("seat",a),s("black",t.rbox(.0018,.013,.002,8e-4,r[0],r[1]+.009,r[2]+.013),t.rbox(.011,.0018,.002,8e-4,r[0]+.004,r[1]+.004,r[2]+.013))}},dambi:{ey:1.045,ez:.38,top:"#2a2824",low:"#4b3a22",trim:{t:"cloth",c:"#7a6428",k:9},acc:"#d39a13",roof:"#35332f",seat:"#6b5524",seatT:"cloth",sleeve:"#7b2d20",metal:"#c5b48a",dash:{crest:-.25,edgeY:-.285,trimH:.085,hood:.045,hoodW:.17,hoodP:2.4,tilt:0,crestZ:-.9,edgeZ:-.69},vents:[{t:"round",x:.27,r:.032},{t:"round",x:.43,r:.032},{t:"round",x:-.29,r:.032},{t:"round",x:.98,r:.032}],cluster:{t:"dials",w:.33,h:.16,y:-.312,ink:"#f6e6a8",needle:"#fff1c4",face:"#121110",face1:"#1d1b18",ringM:"metal",dials:[{x:0,y:.004,r:.07,src:"rpm",max:9e3,major:9,div:1e3,redFrom:8400,fs:.16,skip:1},{x:-.116,y:-.012,r:.043,src:"spd",max:320,major:8,minor:2,skip:2,fs:.2},{x:.116,y:-.012,r:.043,src:"fuel",max:100,major:4,minor:2,fs:.2,label:"\uAE30\uB984",ly:.45}],lcd:{w:.034,h:.036,y:-.034,bg:"#121110",ink:"#f6e6a8"}},wheel:{t:3,R:.176,g:.0175,y:-.33,z:-.5,tilt:.36,mark:1},paddle:"black",gear:"lever",console:{w:.17,y:-.56,rise:.05},rear:{w:.2,h:.05},mark:s=>[le(s,.026,.004,0,.006),le(s,.018,.004,.004,0),le(s,.01,.004,.008,-.006)]},salk:{ey:1.215,ez:.42,top:"#282b25",low:"#34382e",trim:{t:"alu",c:"#5d6350",k:2},acc:"#cfe36a",amb:"#cfe36a",roof:"#3a3d34",seat:"#3a4030",seatT:"cloth",sleeve:"#9a9586",dash:{hood:.036,hoodW:.23,hoodP:8,trimH:.06,tilt:.05,edgeY:-.31,lowY:-.58},vents:[{x:.29,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:.46,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:-.33,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:.98,w:.16,h:.044,n:7,dir:"v",slant:.35}],cluster:{t:"panel",style:"wideDial",w:.33,h:.13,curve:.004},screen:{w:.235,h:.135,x:.39,y:-.268,z:-.69,ry:-.24,r:.006,col:{line:"#cfe36a",bg:"#11140e"}},wheel:{t:3,R:.18,g:.0178,flat:.86,split:1,mark:1},paddle:"black",gear:"stub",console:{y:-.55},mark:s=>[0,1,2].map(t=>le(s,.004,.026-t*.004,-.01+t*.01,0,-.3)),extra:({add:s,KIT:t,E:e})=>{s("black",t.rbox(.05,.05,.04,.02,e.x-.36,e.y-.15,e.z-.76,0,.5));let n=new Je(.023,.003,8,26);n.rotateY(.5),n.translate(e.x-.35,e.y-.15,e.z-.738),s("metal",n)}},goyo:{ey:1.2,ez:.44,top:"#8d928d",low:"#a5a79f",topT:"cloth",trim:{t:"wood",c:"#c9b28c",dark:"#8b7350",k:1.2,open:.7,r:.7},acc:"#aab4b4",roof:"#b9b9b2",seat:"#a7a8a1",stitch:0,sleeve:"#968c79",metal:"#c4c8c8",glassRoof:1,line:"low",dash:{crest:-.29,edgeY:-.33,trimH:.07,hood:0,tilt:0,drop:0,crestZ:-.95},vents:[{car:1,x:0,w:1.36,h:.01,n:1,y:-.026}],cluster:{t:"strip"},wheel:{t:"one",R:.18,g:.0172,col:"#8b8f8b",hub:"#a3a59f",sq:2.7,bump:0,y:-.355,stitch:0,markM:"metal"},console:{low:1,y:-.68,rise:.02,w:.2},mark:s=>[le(s,.03,.003,0,0)]},dungji:{ey:1.49,ez:.36,top:"#3f4a47",low:"#8f8579",topT:"cloth",lowT:"cloth",trim:{t:"wood",c:"#c39a68",dark:"#6b4826",k:1.4,r:.6},acc:"#e6dcc4",amb:"#fff0cf",roof:"#aaa497",seat:"#a89c8e",seatT:"cloth",sleeve:"#7d8f7a",dash:{crest:-.29,edgeY:-.33,trimH:.07,hood:.03,hoodW:.2,drop:0,tilt:0,crestZ:-.98,lowY:-.62},vents:[{x:.28,w:.12,h:.05,n:4,frame:"metal"},{x:.45,w:.12,h:.05,n:4,frame:"metal"},{x:-.35,w:.12,h:.05,n:4,frame:"metal"},{x:1.06,w:.14,h:.05,n:4,frame:"metal"}],cluster:{t:"panel",style:"calm",w:.27,h:.118,curve:0,cy:-.322},screen:{w:.23,h:.2,x:.4,y:-.325,z:-.675,r:.03,back:"trim",col:{line:"#8fc98a",bg:"#18211f"}},wheel:{t:3,R:.188,g:.0165,col:"#4a4f4c",hub:"#8f8579",y:-.37,z:-.5,tilt:.52},gear:"knob",console:{y:-.66,w:.26,rise:.05},rear:{w:.25,h:.066},mark:s=>[new Je(.012,.0022,8,24,Math.PI).rotateZ(Math.PI),Kn(.004,.004).translate(-.004,-.003,0),Kn(.004,.004).translate(.005,-.003,0)]},bawi:{ey:1.665,ez:.2,top:"#26231f",low:"#3a352e",trim:{t:"paint",c:"#b8643a",k:2},acc:"#d9a066",roof:"#a09b8f",seat:"#7b6a50",seatT:"cloth",sleeve:"#8a4a2a",metal:"#6f7376",pil:.8,dash:{crest:-.27,edgeY:-.285,trimH:.15,crestZ:-.8,edgeZ:-.7,faceZ:-.69,hood:.012,hoodW:.2,hoodP:8,tilt:0,drop:0,lowY:-.6,lowZ:-.68},vents:[{t:"round",x:.25,r:.04,n:4,m:"black"},{t:"round",x:.53,r:.04,n:4,m:"black"},{t:"round",x:-.33,r:.036,n:4,m:"black"},{t:"round",x:1.08,r:.04,n:4,m:"black"}],cluster:{t:"dials",w:.31,h:.13,cy:-.362,z:-.61,ink:"#2a241c",needle:"#c2481c",face:"#e6dcc4",face1:"#f0e8d5",ringM:"black",rim:.09,dials:[{x:-.088,y:0,r:.053,src:"spd",max:200,major:10,minor:2,skip:2,fs:.19,weight:700},{x:.088,y:0,r:.053,src:"rpm",max:5e3,major:5,minor:4,div:1e3,redFrom:4300,fs:.22,weight:700}],lcd:{w:.05,h:.08,bg:"#15130f",ink:"#ffb347"}},screen:{w:.17,h:.12,x:.39,y:-.375,z:-.673,rx:-.03,ry:0,r:.004,col:{line:"#ffb347",bg:"#17130e"}},wheel:{t:3,R:.197,g:.0185,y:-.375,z:-.47,tilt:.55,col:"#1c1b19"},gear:"stick",console:{y:-.72,w:.22,rise:.03},mark:s=>[le(s,.03,.016,0,-.002),le(s,.016,.01,-.002,.009)],extra:({add:s,KIT:t,E:e,d:n})=>{let i=e.z-.63,r=e.y-.36;s("low",t.tube([[e.x+.72,r,i-.05],[e.x+.74,r,i],[e.x+.9,r,i+.005],[e.x+.98,r,i],[e.x+1,r,i-.05]],.015,24,10));for(let a of[.16,.62,.68,1.16])for(let l of[.02,-.105]){let c=Kn(.0065,.008,6);c.translate(e.x+a,e.y-.335+l-.005,e.z-.7),s("metal",c)}let o=new Te(.03,20,14);o.translate(e.x+.38,e.y-.245,e.z-.8),s("gloss",o),s("black",t.rbox(.07,.02,.05,.008,e.x+.38,e.y-.272,e.z-.8))}},beom:{ey:.935,ez:.2,ex:.34,top:"#25211c",low:"#2f2a24",trim:{t:"carbon",c:0,k:9},acc:"#f08a12",amb:"#ff8a1c",roof:"#2a251f",seat:"#241f1a",sleeve:"#121212",metal:"#8a7a5e",pil:1.15,dash:{crest:-.235,edgeY:-.29,trimH:.055,hood:.026,hoodW:.19,hoodP:6,tilt:.06,drop:.05,crestZ:-.86,edgeZ:-.66,faceZ:-.65,lowZ:-.52,lowY:-.5},vents:[{x:.24,w:.11,h:.036,n:5,dir:"v",slant:-.6},{x:.42,w:.11,h:.036,n:5,dir:"v",slant:-.6},{x:-.3,w:.11,h:.036,n:5,dir:"v",slant:.6},{x:.86,w:.14,h:.036,n:6,dir:"v",slant:-.6}],cluster:{t:"panel",style:"tiger",w:.3,h:.11,curve:.004,z:-.76,y:-.288},wheel:{t:"V",R:.17,g:.0188,flat:.72,flatT:.9,y:-.315,z:-.46,tilt:.24,mark:1},paddle:"trim",gear:0,console:{y:-.4,rise:-.06,w:.26,z0:-.62},rear:{w:.18,h:.045},mark:s=>[le(s,.004,.022,-.009,0,-.35),le(s,.004,.028,0,0,0),le(s,.004,.022,.009,0,.35)],extra:({add:s,KIT:t,E:e})=>{let n=e.x+.34;for(let i=0;i<5;i++){let r=e.z-.5+0,o=e.y-.385;s("metal",t.tube([[n-.09+i*.045,o,r-.03],[n-.09+i*.045,o+.022,r-.018]],.0036,4,8)),s("black",t.rbox(.03,.006,.03,.002,n-.09+i*.045,o-.002,r-.03))}s("acc",t.rbox(.05,.02,.034,.006,n,e.y-.39,e.z-.42))}},dokkaebi:{ey:1.235,ez:.42,top:"#25273a",low:"#2b2f52",trim:{t:"gloss",c:"#2b49e0",k:2},acc:"#c8ff3e",amb:"#7a5cff",roof:"#2c2e40",seat:"#23264a",seatT:"cloth",sleeve:"#c8ff3e",metal:"#8f96c8",dash:{crest:-.275,edgeY:-.32,trimH:.05,hood:.022,hoodW:.21,wave:0,drop:0,tilt:.05},vents:[{t:"round",x:.31,y:-.09,r:.027,m:"acc"},{t:"round",x:.45,y:-.09,r:.027,m:"acc"},{t:"round",x:-.31,y:-.02,r:.027,m:"acc"},{t:"round",x:1.02,y:-.02,r:.027,m:"acc"}],cluster:{t:"panel",style:"flame",w:.34,h:.128,curve:.012,y:-.312,hz:20},screen:{w:.2,h:.14,x:.39,y:-.27,z:-.685,r:.035,back:"trim",col:{line:"#c8ff3e",bg:"#0d0f1c"}},wheel:{t:3,R:.178,g:.0178,flat:.8,col:"#16171f",mark:1},paddle:"acc",gear:"stub",console:{y:-.6,w:.22},mark:s=>[new Je(.011,.0024,8,26),le(s,.0045,.011,-.008,.015,.4),le(s,.0045,.011,.008,.015,-.4)]},mulgyeol:{ey:1.29,ez:.42,top:"#1e3336",low:"#97a59d",trim:{t:"cloth",c:"#5f9992",k:9},acc:"#e9f3ea",amb:"#9ff0dc",roof:"#a3aba2",seat:"#a9bfb6",seatT:"cloth",sleeve:"#ab9f8b",glassRoof:1,dash:{crest:-.285,edgeY:-.33,trimH:.085,hood:.014,hoodW:.24,hoodP:2,wave:.024,wavePh:2.6,tilt:0,drop:.02},vents:[{x:.36,w:.5,h:.013,n:1,y:-.02},{x:-.33,w:.14,h:.013,n:1,y:-.02},{x:.98,w:.24,h:.013,n:1,y:-.02}],cluster:{t:"panel",style:"wave",w:.3,h:.108,curve:.016,y:-.312},screen:{w:.155,h:.215,x:.37,y:-.395,z:-.645,rx:-.38,r:.02,col:{line:"#8ff0d6",bg:"#0c1b1d"}},wheel:{t:2,R:.182,g:.0168,col:"#2a4245",hub:"#2a4245",sq:2.3,sqk:.98},gear:"knob",console:{y:-.6,w:.24,rise:.18},mark:s=>[s.tube([[-.016,0,0],[-.008,.005,0],[0,0,0],[.008,-.005,0],[.016,0,0]],.0018,20,6)]},baram:{ey:1.045,ez:.32,ex:.33,top:"#201c19",low:"#5a3420",trim:{t:"paint",c:"#b3202a",k:2},acc:"#e8d9bb",roof:"#333",seat:"#6d3f25",sleeve:"#b5b1a5",metal:"#cfd3d3",dash:{crest:-.25,edgeY:-.27,trimH:.13,hood:.03,hoodW:.16,hoodP:2.4,tilt:0,drop:0,crestZ:-.84,edgeZ:-.67,faceZ:-.67,lowY:-.52,lowZ:-.62},vents:[{t:"round",x:.6,r:.028},{t:"round",x:-.26,r:.028},{t:"round",x:.88,r:.028}],cluster:{t:"dials",w:.3,h:.125,cy:-.335,bg:"#7d1a20",hoodM:"trim",ink:"#23201c",needle:"#b3202a",face:"#efe7d3",face1:"#f8f2e2",ringM:"metal",rim:.08,dials:[{x:-.076,y:0,r:.052,src:"spd",max:220,major:11,minor:2,skip:2,fs:.17,weight:500},{x:.076,y:0,r:.052,src:"rpm",max:8e3,major:8,minor:2,div:1e3,redFrom:7200,weight:500,fs:.19}],lcd:{w:.03,h:.034,bg:"#23201c",ink:"#efe7d3",y:-.03}},wheel:{t:"thin",R:.182,g:.0132,rimM:"wood",col:"#8a4a20",bump:0,y:-.33,z:-.47,tilt:.3,stitch:0,dish:-.012},gear:"stick",console:{y:-.52,w:.17,rise:0},rear:{w:.18,h:.046},mark:s=>[le(s,.02,.0032,-.0105,0,-1.25),le(s,.013,.0032,-.0037,-.0032,1.25),le(s,.013,.0032,.0037,-.0032,-1.25),le(s,.02,.0032,.0105,0,1.25)],extra:({add:s,KIT:t,E:e,face:n})=>{for(let[i,r]of[[.32,.024],[.4,.024],[.48,.024]]){let o=n(e.x+i,-.095,.004),a=new Je(r,.0032,8,28);a.translate(...o),s("metal",a);let l=Kn(r,.004);l.translate(...o),s("acc",l),s("black",t.rbox(.0022,r*.8,.003,8e-4,o[0]+r*.2,o[1]+r*.2,o[2]+.004,0,0,-.7))}}}};var z=(s,t,e)=>s<t?t:s>e?e:s,N=(s,t,e)=>s+(t-s)*e,K=(s,t,e)=>{let n=z((e-s)/(t-s),0,1);return n*n*(3-2*n)},Dt=(s,t,e,n)=>N(s,t,1-Math.exp(-e*n)),Gt=Math.PI*2;function te(s){let t=s>>>0||1,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,i)=>n+(i-n)*e(),e.int=(n,i)=>Math.floor(n+(i-n+1)*e()),e.pick=n=>n[Math.floor(e()*n.length)],e.sign=()=>e()<.5?-1:1,e}function Jn(s,t){let e=Math.imul(s|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Re(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r);return N(N(Jn(e,n),Jn(e+1,n),o),N(Jn(e,n+1),Jn(e+1,n+1),o),a)*2-1}function ce(s,t,e=4){let n=.5,i=0;for(let r=0;r<e;r++)i+=n*Re(s,t),s=s*2.03+11.3,t=t*2.03-7.1,n*=.5;return i}function ts(s){let t=s.length,e=s.map(o=>o[0]),n=s.map(o=>o[1]),i=[],r=[];for(let o=0;o<t-1;o++)i.push((n[o+1]-n[o])/(e[o+1]-e[o]));r[0]=i[0],r[t-1]=i[t-2];for(let o=1;o<t-1;o++)r[o]=i[o-1]*i[o]<=0?0:2*i[o-1]*i[o]/(i[o-1]+i[o]);return o=>{if(o<=e[0])return n[0];if(o>=e[t-1])return n[t-1];let a=0;for(;o>e[a+1];)a++;let l=e[a+1]-e[a],c=(o-e[a])/l,h=c*c,u=h*c;return n[a]*(2*u-3*h+1)+l*r[a]*(u-2*h+c)+n[a+1]*(3*h-2*u)+l*r[a+1]*(u-h)}}var gt=2,ht=96,cn={coast:{name:"\uD574\uC548\uAE38",limit:60,lanes:1,laneW:3.5,median:0,shoulder:1.6,lamp:0,maxTurn:.95,traffic:.5,tSpeed:15,y0:24,yMin:11,yMax:46,start:0,seg(s,t){let e=s();if(t.n%9===7)return{len:s.range(150,230),k:0,g:0,tag:"tunnel"};if(t.n%9===3)return{len:s.range(110,170),k:s.sign()/420,g:0,tag:"bridge"};if(e<.25)return{len:s.range(60,150),k:0,g:s.range(-.03,.03)};let n=s.range(55,210);return{len:Math.min(n*s.range(.5,1.15),170),k:1/n,turn:!0,g:s.range(-.045,.045)}},profile(s,t,e,n){let i=ce(t*.012,e*.012,4);if(s>0){let o=K(0,26+i*10,s);return N(n-.5,-7,o)+i*3*K(4,14,s)*(1-o)}let r=-s;return n+K(1.5,9,r)*(3.2+i*3)+K(8,70,r)*(26+i*22)+K(50,300,r)*(60+50*i)}},pass:{name:"\uACE0\uAC2F\uAE38",limit:50,lanes:1,laneW:3.3,median:0,shoulder:1.1,lamp:0,maxTurn:1.06,traffic:.3,tSpeed:11,y0:300,yMin:120,yMax:700,seg(s,t){let e=s(),i=(Math.floor(t.s/2600)%2?-1:1)*s.range(.03,.078);if(e<.16)return{len:s.range(50,110),k:0,g:i};if(e<.52){let o=s.range(19,32);return{len:o*s.range(1.5,2.3),k:1/o,turn:!0,g:i*.6,tag:"hair"}}let r=s.range(42,120);return{len:r*s.range(.6,1.1),k:1/r,turn:!0,g:i}},side(s){return Re(s*.0011,3.7)>-.1?1:-1},profile(s,t,e,n){let i=ce(t*.014,e*.014,4),r=Re(e*.0016,3.7),o=z(r*5,-1,1),a=s*o,l=Math.abs(s),c=K(.8,7,l)*(2.6+i*2.4)+K(5,60,l)*(24+i*16)+K(40,280,l)*(90+70*i),h=-K(1.5,16,l)*(4+i*2)-K(8,80,l)*(30+i*14)-K(60,300,l)*(40-70*i);return n+(a>0?N(0,h,Math.abs(o)):N(0,c,Math.abs(o)))}},highway:{name:"\uACE0\uC18D\uB3C4\uB85C",limit:110,lanes:3,laneW:3.6,median:2.6,shoulder:3.2,lamp:0,maxTurn:.5,traffic:1.5,tSpeed:27,y0:60,yMin:40,yMax:110,seg(s,t){let e=t.n%7;if(e===4)return{len:s.range(520,900),k:0,g:0,tag:"tunnel"};if(e===2)return{len:s.range(260,420),k:s.sign()/2600,g:0,tag:"bridge"};let n=s.range(750,1900);return{len:s.range(240,520),k:s()<.25?0:1/n,turn:!0,g:s.range(-.026,.026)}},profile(s,t,e,n){let i=ce(t*.006,e*.006,4),r=Math.abs(s),o=Re(e*.004,s>0?9.1:2.3);return n+K(1,14,r)*(o*6-1.2)+K(20,120,r)*(i*20+4)+K(120,420,r)*(55+80*i)}},city:{name:"\uC2DC\uB0B4",limit:50,lanes:2,laneW:3.2,median:0,shoulder:.6,lamp:32,maxTurn:.34,traffic:1.6,tSpeed:12.5,y0:30,yMin:22,yMax:40,cross:288,seg(s,t){if(s()<.45)return{len:s.range(120,260),k:0,g:s.range(-.012,.012)};let e=s.range(260,620);return{len:s.range(70,150),k:1/e,turn:!0,g:s.range(-.015,.015)}},profile(s,t,e,n){return n+.02}},forest:{name:"\uC232\uAE38",limit:30,lanes:1,laneW:2.75,median:0,shoulder:.5,lamp:0,maxTurn:1,dirt:!0,traffic:0,tSpeed:6,y0:200,yMin:120,yMax:420,seg(s,t){if(s()<.22)return{len:s.range(30,80),k:0,g:s.range(-.07,.07)};let e=s.range(20,85);return{len:e*s.range(.6,1.3),k:1/e,turn:!0,g:s.range(-.09,.09)}},profile(s,t,e,n){let i=ce(t*.02,e*.02,4),r=Math.abs(s),o=Re(e*.003,5.1);return n+K(.3,3.5,r)*(.35+i*.8)+K(3,30,r)*(i*7+(s>0?o:-o)*9)+K(30,200,r)*((s>0?o:-o)*40+i*30)}},desert:{name:"\uC0AC\uB9C9 \uD611\uACE1",kind:"desert",limit:80,lanes:1,laneW:3.6,median:0,shoulder:1.8,lamp:0,maxTurn:.8,cls:1,traffic:.4,ridge:.8,ridgeC:[.34,.16,.1],fog:.75,cars:4,tSpeed:20,y0:220,yMin:170,yMax:300,seg(s){if(s()<.32)return{len:s.range(140,380),k:0,g:s.range(-.045,.045)};let t=s.range(110,420);return{len:Math.min(t*s.range(.45,1),260),k:1/t,turn:!0,g:s.range(-.05,.05)}},profile(s,t,e,n){let i=Math.abs(s),r=ce(t*.011,e*.011,4),o=ce(t*.0036+7,e*.0036,3),a=K(.05,.42,Re(e*.0021,11.3)),l=N(46,7,a),c=K(l,l+9,i+r*16)*K(-.16,-.02,o+a*.4),h=K(l+26,l+38,i+r*26)*K(-.05,.1,o+a*.25),u=K(l+80,l+98,i+r*44)*K(.02,.16,o+a*.12);return n+K(.5,9,i)*(r*1.6-.5)+c*(15+r*7)+h*(22+r*9)+u*(36+r*16)}},snow:{name:"\uC124\uC0B0",kind:"pass",snowy:1,limit:50,lanes:1,laneW:3.5,median:0,shoulder:1.3,lamp:0,maxTurn:1.02,cls:1,traffic:.3,ridge:2.1,ridgeC:[.5,.56,.66],fog:1,cars:3,tSpeed:11,y0:1500,yMin:1250,yMax:2100,seg(s,t){let e=s(),n=Math.floor(t.s/2200)%2?-1:1,i=n*s.range(.025,.065);if(t.n%11===6)return{len:s.range(120,190),k:0,g:0,tag:"tunnel"};if(e<.24)return{len:s.range(70,170),k:0,g:i};if(e<.44){let o=s.range(24,38);return{len:o*s.range(1.4,2.1),k:1/o,turn:!0,g:i*.6,tag:"hair"}}let r=s.range(60,190);return{len:Math.min(r*s.range(.6,1.1),170),k:1/r,turn:!0,g:i}},profile(s,t,e,n){let i=ce(t*.012,e*.012,5),r=Re(e*.0013,21.7),o=z(r*5,-1,1),a=s*o,l=Math.abs(s),c=1-Math.abs(ce(t*.004+3,e*.004,4))*2,h=K(1,9,l)*(2.4+i*2)+K(7,70,l)*(30+i*18)+K(60,340,l)*(150+130*c),u=-K(1.5,18,l)*(4+i*2)-K(9,90,l)*(36+i*14)-K(70,220,l)*30+K(230,500,l)*(170+150*c);return n+(a>0?N(0,u,Math.abs(o)):N(0,h,Math.abs(o)))}},bridge:{name:"\uBC14\uB2E4 \uB2E4\uB9AC",kind:"bridge",sea:1,deep:[.01,.105,.115],limit:90,lanes:2,laneW:3.5,median:2.2,shoulder:2.4,lamp:32,maxTurn:.5,cls:2,rails:1,traffic:1,ridge:.45,fog:.75,cars:10,tSpeed:22,y0:26,yMin:20,yMax:44,seg(s){let t=s.range(700,2200);return{len:s.range(260,560),k:s()<.3?0:1/t,turn:!0,g:s.range(-.022,.022)}},profile(s,t,e){let n=Math.abs(s),i=ce(t*.0052+3,e*.0052,4);return-9+K(90,210,n)*K(.1,.4,i)*(30+i*70)}},blossom:{name:"\uBC9A\uAF43\uAE38",kind:"country",petal:1,limit:50,lanes:1,laneW:3.2,median:0,shoulder:.9,lamp:0,maxTurn:.85,cls:1,traffic:.4,ridge:.8,fog:1.1,cars:5,tSpeed:11,y0:60,yMin:40,yMax:95,seg(s){if(s()<.3)return{len:s.range(90,220),k:0,g:s.range(-.02,.02)};let t=s.range(75,260);return{len:Math.min(t*s.range(.5,1.1),190),k:1/t,turn:!0,g:s.range(-.03,.03)}},profile(s,t,e,n){let i=Math.abs(s),r=ce(t*.01,e*.01,4),o=s>0?-1:1;return n+K(1,8,i)*(r*1.2+o*.5)+K(14,60,i)*(o>0?6+r*10:-3.5+r*2)+K(70,300,i)*(34+60*r+o*14)}},express:{name:"\uACE0\uAC00\uB3C4\uB85C",kind:"express",limit:80,lanes:3,laneW:3.4,median:1.4,shoulder:1.6,lamp:32,maxTurn:.55,cls:2,rails:1,glow:1,traffic:1.6,ridge:.75,fog:1,cars:14,tSpeed:20,y0:40,yMin:32,yMax:54,drop:15,seg(s){let t=s.range(300,900);return{len:s.range(150,340),k:s()<.25?0:1/t,turn:!0,g:s.range(-.03,.03)}},profile(s,t,e,n){return n-15}},field:{name:"\uC720\uCC44\uAF43\uAE38",kind:"field",sea:1,deep:[.01,.085,.12],limit:60,lanes:1,laneW:3.3,median:0,shoulder:1,lamp:0,maxTurn:.75,cls:1,traffic:.4,ridge:.35,fog:.8,cars:5,tSpeed:14,y0:26,yMin:18,yMax:44,seg(s){if(s()<.3)return{len:s.range(100,260),k:0,g:s.range(-.025,.025)};let t=s.range(95,330);return{len:Math.min(t*s.range(.5,1.05),210),k:1/t,turn:!0,g:s.range(-.035,.035)}},profile(s,t,e,n){let i=Math.abs(s),r=ce(t*.008,e*.008,4);if(s>0){let a=K(95,190,i+r*60);return N(n-.3+r*2.2*K(2,30,i)-K(10,95,i)*7,-7,a)}let o=ce(t*.0024+9,e*.0024,2);return n+r*2.4*K(2,30,i)+K(20,160,i)*(6+r*6)+K(120,420,i)*K(0,.35,o)*130}},track:{name:"\uC2DC\uD5D8\uC7A5",limit:0,lanes:2,laneW:4.5,median:0,shoulder:2.5,lamp:0,maxTurn:.1,oneway:!0,traffic:0,tSpeed:0,y0:20,yMin:19,yMax:21,seg(){return{len:2e3,k:0,g:0}},profile(s,t,e,n){let i=Math.abs(s),r=ce(t*.006,e*.006,4);return n-.05+K(150,420,i)*(24+50*r)}}};for(let s in cn)cn[s].id=s;var jn=s=>({median:0,lamp:0,traffic:1,y0:0,ridge:.8,fog:1,real:1,...s}),Sc=[jn({key:"r0",kind:"city",limit:30,lanes:1,laneW:3.2,shoulder:.6,lamp:32,cls:3,tSpeed:8.5}),jn({key:"r1",kind:"city",limit:50,lanes:2,laneW:3.2,shoulder:.6,lamp:32,cls:3,tSpeed:12}),jn({key:"r2",kind:"city",limit:50,lanes:3,laneW:3.2,shoulder:.6,lamp:32,cls:3,tSpeed:13.5}),jn({key:"r3",kind:"highway",limit:70,lanes:2,laneW:3.4,median:1.6,shoulder:1.8,cls:2,tSpeed:18}),jn({key:"r4",kind:"highway",limit:80,lanes:3,laneW:3.4,median:1.8,shoulder:1.8,lamp:32,cls:2,tSpeed:20}),jn({key:"r5",kind:"highway",limit:100,lanes:2,laneW:3.6,median:2.4,shoulder:2.8,cls:2,tSpeed:26}),jn({key:"r6",kind:"highway",limit:100,lanes:3,laneW:3.6,median:2.4,shoulder:2.8,cls:2,tSpeed:26}),jn({key:"r7",kind:"ramp",limit:50,lanes:1,laneW:3.9,shoulder:1.8,cls:4,oneway:!0,tSpeed:13})];for(let s of Sc)s.half=s.lanes*s.laneW+s.median/2;var Xs=[-520,-300,-160,-80,-35,35,80,160,300,520],qs=class{constructor(t){this.map=t,this.id="real",this.end=t.goal?(t.p.length-2)*ht+40:t.len-30;let e=Math.floor(t.len/gt)+40,n=d=>{let f=0;return d.map(p=>f+=p)},i=n(t.h),r=n(t.y),o=(d,f,p)=>{let m=d.length-1,y=d[z(f-1,0,m)],w=d[z(f,0,m)],_=d[z(f+1,0,m)],v=d[z(f+2,0,m)];return w+.5*p*(_-y+p*(2*y-5*w+4*_-v+p*(3*(w-_)+v-y)))};this.X=new Float32Array(e),this.Y=new Float32Array(e),this.Z=new Float32Array(e),this.T=new Float32Array(e),this.K=new Float32Array(e),this.G=new Float32Array(e);let a=0,l=0;for(let d=0;d<e;d++){let f=d/4,p=Math.floor(f),m=d/8,y=Math.floor(m);this.T[d]=o(i,p,f-p)/1e3,this.Y[d]=o(r,y,m-y)/10}for(let d=0;d<e;d++){let f=Math.min(d+1,e-1),p=Math.max(d-1,0);this.K[d]=(this.T[f]-this.T[p])/((f-p)*gt),this.G[d]=(this.Y[f]-this.Y[p])/((f-p)*gt),this.X[d]=a,this.Z[d]=l;let m=(this.T[d]+this.T[f])/2;a+=Math.sin(m)*gt,l-=Math.cos(m)*gt}this.zones=t.z.map(([d,f,p])=>({type:d,s0:f,s1:p,dir:0})),this.xs=new Set(t.x),this.wet=new Set(t.w),this.bi=[];let c=0;for(let d of t.c)this.bi.push(c),c+=d;this.bi.push(c);let h=atob(t.b),u=new Uint8Array(h.length);for(let d=0;d<h.length;d++)u[d]=h.charCodeAt(d);this.B=new Int16Array(u.buffer),this.c=this.prof(0),this.half=this.c.half}ensure(){}get length(){return this.X.length*gt}prof(t){return Sc[this.map.p[z(Math.floor(t/ht),0,this.map.p.length-1)]]}edge(t){let e=Math.floor(t/ht),n=t-e*ht,i=this.prof(t),r=a=>a.half+a.shoulder,o=r(i);return n<30?o=N((r(this.prof(t-ht))+o)/2,o,K(0,30,n)):n>ht-30&&(o=N(o,(r(this.prof(t+ht))+o)/2,K(ht-30,ht,n))),o}cityW(t){let e=Math.floor(t/ht),n=t-e*ht,i=o=>this.prof(o).kind==="city"?1:0,r=i(t);return n<30?N((i(t-ht)+r)/2,r,K(0,30,n)):n>ht-30?N(r,(i(t+ht)+r)/2,K(ht-30,ht,n)):r}shift(t){let e=this.cityW(t),n=Math.floor(t/ht),i=t-n*ht,r=i<40?this.prof(t-ht)!==this.prof(t):i>ht-40?this.prof(t+ht)!==this.prof(t):!1;return e*4.6+(r?2.2:0)}name(t){let e="";for(let[n,i]of this.map.r){if(n>t)break;e=i}return e}next(t){for(let[e,n,i]of this.map.t)if(e>t+5)return{m:e-t,dir:n,name:i};return null}ground(t,e){let n=this.map.g,i=z(t/ht,0,this.map.p.length-.001),r=Math.floor(i),o=i-r,a=(h,u)=>n[h*10+u]/2,l=h=>N(a(r,h),a(r+1,h),o);if(e<=Xs[0])return l(0);if(e>=Xs[9])return l(9);let c=0;for(;Xs[c+1]<e;)c++;return N(l(c),l(c+1),K(Xs[c],Xs[c+1],e))}shops(t,e,n){let i=this.map.e?this.map.e.sh:[],r=[];for(let o=0;o<i.length&&!(i[o]>e);o+=3)i[o]>=t&&i[o+1]===n&&r.push(i[o+2]);return r}clear(t){let e=this.map.p.length;return!!this.map.goal&&t>=e-4&&t<=e-2}side(t,e){return this.map.u[z(t,0,this.map.p.length-1)*2+(e>0?1:0)]}bridgeDepth(){return 8}};for(let s of["at","pos","project","zone","index","zoneW","height"])qs.prototype[s]=function(...t){return Ys.prototype[s].apply(this,t)};var Ys=class{constructor(t,e=7){this.c=cn[t],this.id=this.c.kind||t,this.r=te(e*7919+13);let n=this.c;this.half=n.lanes*n.laneW+n.median/2,this.X=[],this.Y=[],this.Z=[],this.T=[],this.K=[],this.G=[],this.zones=[],this.st={n:0,s:0},this.x=0,this.y=n.y0,this.z=60,this.th=0,this.k=0,this.g=0,this.kt=0,this.gt=0,this.left=160,this.turn=1,this.base=0,this.ensure(1500)}get length(){return this.X.length*gt}ensure(t){let e=this.c;for(;this.X.length*gt<t;){if(this.left<=0){let o=e.seg(this.r,this.st);this.st.n++;let a=o.k;if(o.turn){let c=o.len*o.k,h=this.r()<.74?-this.turn:this.turn;this.th*h>0&&Math.abs(this.th)+c>e.maxTurn&&(h=-h);let u=e.maxTurn-this.th*h;c>u&&(o.len=Math.max(u/o.k,12)),a=o.k*h,this.turn=h}else(o.tag==="tunnel"||o.tag==="bridge")&&(a=o.k);this.kt=a,this.left=o.len,this.gt=o.g||0,this.y>e.yMax-6&&this.gt>0&&(this.gt=-this.gt),this.y<e.yMin+6&&this.gt<0&&(this.gt=-this.gt);let l=this.X.length*gt;this.st.s=l,o.tag&&this.zones.push({type:o.tag,s0:o.tag==="hair"?l:l+26,s1:l+o.len,dir:Math.sign(a)})}let n=e.lanes>1?60:Math.max(Math.abs(this.kt),Math.abs(this.k))>.027?10:18,i=this.kt;Math.abs(this.th+this.k*n)>e.maxTurn&&(this.th+this.k*n)*i>0&&(i=0),this.k+=(i-this.k)*(gt/n),this.g+=(this.gt-this.g)*(gt/45),this.X.push(this.x),this.Y.push(this.y),this.Z.push(this.z),this.T.push(this.th),this.K.push(this.k),this.G.push(this.g);let r=this.th+this.k*gt/2;this.x+=Math.sin(r)*gt,this.z-=Math.cos(r)*gt,this.y+=this.g*gt,this.th+=this.k*gt,this.left-=gt}}at(t,e={}){t=z(t,0,this.map?this.length-6:1e9),this.ensure(t+10);let n=t/gt,i=Math.floor(n),r=n-i;for(let[o,a]of[["x",this.X],["y",this.Y],["z",this.Z],["th",this.T],["k",this.K],["g",this.G]])e[o]=N(a[i],a[i+1],r);return e}pos(t,e,n={}){return this.at(t,n),n.x+=Math.cos(n.th)*e,n.z+=Math.sin(n.th)*e,n}project(t,e,n){let i=z(Math.round(n/gt),1,this.X.length-2),r=1e9,o=i;for(let d=Math.max(0,i-14);d<=Math.min(this.X.length-2,i+14);d++){let f=t-this.X[d],p=e-this.Z[d],m=f*f+p*p;m<r&&(r=m,o=d)}let a=this.T[o],l=t-this.X[o],c=e-this.Z[o],h=l*Math.sin(a)-c*Math.cos(a),u=l*Math.cos(a)+c*Math.sin(a);return{s:o*gt+h,d:u}}zone(t,e){for(let n=this.zones.length-1;n>=0;n--){let i=this.zones[n];if(i.type===e&&t>=i.s0&&t<=i.s1)return i}return null}index(t){let e=0,n=this.Z.length-1;for(;n-e>1;){let i=e+n>>1;this.Z[i]>t?e=i:n=i}return e}height(t,e,n){let i=this.c,r=n===void 0?this.index(e):n,o=Math.abs(t-this.X[r]),a=Math.min(90,Math.ceil(o/gt*1.5)+8),l=o>60?4:o>24?2:1,c=1e12,h=r,u=0,d=0;for(let E=Math.max(0,r-a);E<=Math.min(this.X.length-1,r+a);E+=l){let A=t-this.X[E],R=e-this.Z[E],C=A*A+R*R;C<c&&(c=C,h=E);let I=1/(C*C+4);u+=I*this.Y[E],d+=I}let f=u/d,p=this.T[h],m=(t-this.X[h])*Math.cos(p)+(e-this.Z[h])*Math.sin(p)>=0?1:-1,y=Math.sqrt(c),w=h*gt,_=this.map?this.prof(w):null,v=Math.max(Math.abs(this.K[Math.max(0,h-7)]),Math.abs(this.K[h]),Math.abs(this.K[Math.min(this.K.length-1,h+7)])||0),x=_?this.edge(w)+this.shift(w)+z((v-.012)*190,0,8):this.half+i.shoulder,S=y-x,b=this.zoneW(w,"tunnel",2)>0;if(S<=(b?2.4:.3)){let E=f-.35-(_?Math.max(0,m*y*z(this.K[h]*5*N(1,.08,this.cityW(w)),-.04,.04)):0),A=this.zoneW(w,"bridge",14);return A>0&&(E-=A*this.bridgeDepth()),E}let g=_?f+K(1,34,S)*this.ground(w,m*y)+N(K(1,9,S)*(ce(t*.02,e*.02,3)*2-.4),.1,this.cityW(w)):i.profile(m*S,t,e,f);_&&this.wet.has(Math.floor(w/ht))&&(g=Math.min(g,f-11*K(0,12,S))),g=N(f-.35-(_?z(Math.abs(this.K[h])*40,0,.45):0),g,b?1:K(.2,1.6,S));let T=this.zoneW(w,"bridge",22);T>0&&(g=N(g,Math.min(g,f-this.bridgeDepth()),T*K(140,40,S)));let M=this.zoneW(w,"tunnel",2);return M>0&&(g=N(g,Math.max(g,f+15+ce(t*.02,e*.02,3)*10),M)),g}bridgeDepth(){return this.id==="coast"?40:22}zoneW(t,e,n){let i=0;for(let r=this.zones.length-1;r>=0;r--){let o=this.zones[r];if(o.type===e){if(o.s1<t-60)break;i=Math.max(i,K(o.s0-.01,o.s0+n,t)*(1-K(o.s1-n,o.s1+.01,t)))}}return i}};var Mt={uTime:{value:0},uFogA:{value:new ot},uFogS:{value:new ot},uSun:{value:new L(0,1,0)},uFogD:{value:.001},uWet:{value:0},uSnow:{value:0},uSnowy:{value:0},uLamp:{value:new We(32,8,8.5,0)},uLampC:{value:new ot(1,.78,.5)},uLampP:{value:Array.from({length:4},()=>new We(0,-100,0,0))},uHLp:{value:new L},uHLf:{value:new L(0,0,-1)},uHLr:{value:new L(1,0,0)},uHL:{value:0},uHLc:{value:new ot(1,.97,.9)},uBrake:{value:0},uTunC:{value:new ot(1,.8,.52)},uCar:{value:new Ot},uCabin:{value:new We(1,1,1.3,-.5)},uTunIn:{value:0},uAmb:{value:new ot(0,0,0)}},fl={dawn:{name:"\uC0C8\uBCBD",sun:[-.85,.09,-.52],sunC:[1,.66,.5],sunI:1.5,top:[.16,.25,.46],mid:[.5,.55,.68],hor:[.93,.74,.66],glow:[1,.55,.35],gnd:[.2,.2,.22],fog:.0021,exp:1.12,env:.75,stars:.1,night:.35,cloud:.5},day:{name:"\uB0AE",sun:[.5,.68,-.38],sunC:[1,.955,.88],sunI:3.6,top:[.13,.32,.68],mid:[.36,.58,.86],hor:[.74,.84,.93],glow:[1,.95,.85],gnd:[.25,.26,.24],fog:85e-5,exp:.92,env:.8,stars:0,night:0,cloud:.48},dusk:{name:"\uD574\uC9C8\uB158",sun:[.36,.115,-.92],sunC:[1,.56,.27],sunI:3,top:[.13,.2,.42],mid:[.52,.42,.52],hor:[1,.6,.35],glow:[1,.42,.14],gnd:[.18,.15,.15],fog:.00125,exp:1,env:.75,stars:.05,night:.3,cloud:.55},night:{name:"\uBC24",sun:[-.4,.6,-.5],sunC:[.5,.62,.95],sunI:.16,top:[.006,.011,.028],mid:[.014,.022,.046],hor:[.04,.05,.08],glow:[.05,.06,.1],gnd:[.008,.009,.012],fog:.0016,exp:1.35,env:1,stars:1,night:1,cloud:.4}},Ec={clear:{name:"\uB9D1\uC74C"},rain:{name:"\uBE44"},snow:{name:"\uB208"}},Tc=`
uniform vec3 uFogA, uFogS, uSun; uniform float uFogD;
vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
`,dd=`
varying vec3 vDir; uniform vec3 top,mid,hor,glow,gnd,sunC; uniform float stars,cloud,uTime,overcast,ridge,ridge2,sea,sunDisk; uniform vec3 ridgeC;
${Tc}
float h1(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n2(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
void main(){
  vec3 d=normalize(vDir); float y=d.y; float sd=max(dot(d,uSun),0.);
  vec3 c=mix(hor,mid,smoothstep(0.,.22,y)); c=mix(c,top,smoothstep(.12,.75,y));
  float low=exp(-max(y,0.)*5.);
  c+=glow*(pow(sd,8.)*.55*low+pow(sd,48.)*.5);
  if(stars>0.&&y>0.){ vec2 q=d.xz/(1.+y)*190.; vec2 id=floor(q); float r=h1(id); vec2 f=fract(q)-.5-(vec2(h1(id+3.1),h1(id+7.7))-.5)*.7; float st=smoothstep(.13,.0,length(f))*step(.93,r)*(.35+.65*h1(id+1.7)); c+=st*stars*vec3(.8,.88,1.)*smoothstep(.02,.35,y)*.75; }
  // \uD574\uB098 \uB2EC
  c+=sunC*sunDisk*smoothstep(.99955,.99995,sd);
  // \uAD6C\uB984
  if(y>.005){ vec2 q=d.xz/(y+.09)*1.05; q+=uTime*.0016; float m=fb(q*.9+fb(q*.6)*.8);
    float den=smoothstep(1.-cloud,1.-cloud+.34,m+.06)*smoothstep(.01,.16,y);
    float shade=fb(q*.9+uSun.xz*.35); vec3 lit=mix(hor*1.02+sunC*.22,mid*.72+hor*.18,smoothstep(.3,.75,shade));
    lit+=glow*pow(sd,5.)*.6; c=mix(c,lit,den*.86); }
  c=mix(c,mix(hor*.86,mid*.75+hor*.15,smoothstep(0.,.8,y)),overcast);
  // \uACB9\uACB9\uC774 \uBA40\uC5B4\uC9C0\uB294 \uC0B0
  float az=atan(d.x,-d.z);
  for(int i=0;i<3;i++){ float fi=float(i); float a=az*(3.2+fi*2.1)+fi*17.3; float hgt=(fb(vec2(a,fi*3.1))*.115+.016)*(1.-fi*.27)*ridge; 
    float edge=smoothstep(hgt+.0016,hgt-.0016,y)*step(-.02,y); vec3 rc=mix(ridgeC,fogColor(d),.78-fi*.2); c=mix(c,rc,edge); }
  c=mix(c,fogColor(d),smoothstep(.055,-.004,y)*mix(.9,.55,sea));
  if(y<0.) c=mix(fogColor(d),gnd,smoothstep(0.,-.35,y));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,pd=new L,md=new L,gd=new L,xo=class{constructor(t){this.renderer=t,this.u={top:{value:new ot},mid:{value:new ot},hor:{value:new ot},glow:{value:new ot},gnd:{value:new ot},sunC:{value:new ot},stars:{value:0},cloud:{value:.5},overcast:{value:0},ridge:{value:1},ridge2:{value:1},sea:{value:0},sunDisk:{value:1},ridgeC:{value:new ot(.1,.14,.17)},uTime:Mt.uTime,uFogA:Mt.uFogA,uFogS:Mt.uFogS,uSun:Mt.uSun,uFogD:Mt.uFogD},this.mat=new ke({uniforms:this.u,side:$i,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vDir; void main(){ vDir=position; gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:dd}),this.mesh=new lt(new Te(10,32,24),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.sun=new xi(16777215,3),this.sun.castShadow=!0,this.hemi=new yi(16777215,4478276,.4),this.pm=new Qi(t),this.env=null}shadow(t,e){let n=this.sun.shadow;n.mapSize.set(t,t);let i=n.camera;i.left=i.bottom=-e,i.right=i.top=e,i.near=1,i.far=160,n.bias=-35e-5,n.normalBias=.022,n.radius=2.2,i.updateProjectionMatrix()}set(t,e,n){let i=fl[t],r=this.u,o=e==="clear"?0:e==="rain"?.92:.86;this.t=i,this.over=o;let a=(c,h)=>c.value.setRGB(h[0],h[1],h[2]);if(a(r.top,i.top),a(r.mid,i.mid),a(r.hor,i.hor),a(r.glow,i.glow),a(r.gnd,i.gnd),a(r.sunC,i.sunC),o){let c=(u,d)=>{let f=u.value,p=f.r*.3+f.g*.5+f.b*.2;f.lerp(new ot(p*.94,p*.99,p*1.05),.75).multiplyScalar(d)},h=e==="rain"?.62:.86;c(r.top,h*1.4),c(r.mid,h),c(r.hor,h),r.glow.value.multiplyScalar(.12),c(r.gnd,.9)}let l=cn[n]||{ridge:.8,fog:1};if((n==="city"||l.glow)&&t==="night"&&(r.hor.value.setRGB(.11,.09,.09),r.mid.value.setRGB(.03,.032,.05)),r.stars.value=i.stars*(1-o),r.cloud.value=o?.75:i.cloud,r.overcast.value=o,r.sea.value=n==="coast"||l.sea?1:0,r.ridge.value=l.ridge?l.ridge:n==="coast"?.5:n==="city"?.75:n==="pass"?1.5:1,r.ridgeC.value.copy(r.mid.value).multiplyScalar(.34),l.ridgeC){let c=t==="night"?.05:t==="day"?.8:.5;r.ridgeC.value.setRGB(l.ridgeC[0]*c,l.ridgeC[1]*c,l.ridgeC[2]*c)}r.sunDisk.value=o?0:t==="night"?3:24,Mt.uSun.value.set(...i.sun).normalize(),Mt.uFogA.value.copy(r.hor.value).lerp(r.mid.value,.32),Mt.uFogS.value.copy(Mt.uFogA.value).lerp(r.glow.value,o?0:.62),t==="day"&&!o&&Mt.uFogS.value.copy(Mt.uFogA.value).multiplyScalar(1.12),Mt.uFogD.value=i.fog*(e==="rain"?2.6:e==="snow"?3.6:1)*(l.fog?l.fog:n==="forest"?1.7:n==="highway"?.8:1),Mt.uWet.value=e==="rain"?1:0,Mt.uSnow.value=e==="snow"?1:0,Mt.uSnowy.value=e==="snow"||l.snowy?1:0,this.sunI=i.sunI*(1-o*.94),this.sun.color.setRGB(...i.sunC),this.sun.intensity=this.sunI,this.sun.castShadow=this.sunI>.4,this.hemi.color.copy(r.mid.value).lerp(r.hor.value,.4),this.hemi.groundColor.copy(r.gnd.value),this.hemi.intensity=t==="night"?1.3:.85,this.night=Math.max(i.night,o*.35),this.exposure=i.exp*(o?1.12:1),this.bakeEnv(i.env)}bakeEnv(t){let e=new Ke,n=this.mesh.clone();e.add(n);let i=this.u.sunDisk.value;this.u.sunDisk.value=Math.min(i,6);let r=this.env;this.env=this.pm.fromScene(e,.012,.1,100),this.u.sunDisk.value=i,r&&r.dispose(),this.envI=t}follow(t,e=t){this.mesh.position.copy(t);let n=Mt.uSun.value;if(this.sun.castShadow){let i=this.sun.shadow.camera,r=(i.right-i.left)/this.sun.shadow.mapSize.x,o=pd.set(0,1,0).cross(n).normalize(),a=md.crossVectors(n,o),l=Math.round(e.dot(o)/r)*r,c=Math.round(e.dot(a)/r)*r,h=e.dot(n);e=gd.set(0,0,0).addScaledVector(o,l).addScaledVector(a,c).addScaledVector(n,h)}this.sun.position.set(e.x+n.x*80,e.y+n.y*80,e.z+n.z*80),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld()}};function Et(s,t={}){return s.fog=!1,s.onBeforeCompile=e=>{for(let r in Mt)e.uniforms[r]=Mt[r];t.uniforms&&Object.assign(e.uniforms,t.uniforms);let n=[];t.rd&&n.push("#define RD"),t.ird&&n.push("#define IRD"),t.cabin&&n.push("#define CABIN"),t.road&&n.push("#define ROAD"),t.ground&&n.push("#define GROUND"),t.near&&n.push("#define NEARL"),t.retro&&n.push("#define RETRO"),t.snow&&n.push("#define SNOWY"),t.tun&&n.push("#define TUN"),t.define&&n.push(t.define);let i=n.join(`
`)+`
`;e.vertexShader=i+e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vWn; varying vec4 vRd;
#ifdef RD
attribute vec4 aRd;
#endif
#ifdef IRD
attribute vec4 iRd;
#endif
${t.vHead||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vert||""}`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 wp=vec4(transformed,1.); vec3 wn=objectNormal;
#ifdef USE_INSTANCING
wp=instanceMatrix*wp; wn=mat3(instanceMatrix)*wn;
#endif
vWp=(modelMatrix*wp).xyz; vWn=mat3(modelMatrix)*wn; vRd=vec4(0.);
#ifdef RD
vRd=aRd;
#endif
#ifdef IRD
vRd=iRd;
#endif
}`),e.fragmentShader=i+e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vWn; varying vec4 vRd;
uniform float uTime,uWet,uSnow,uSnowy,uHL,uTunIn; uniform vec4 uLamp; uniform vec3 uLampC,uHLp,uHLf,uHLr,uHLc,uTunC,uAmb; uniform vec4 uLampP[4]; uniform mat4 uCar; uniform vec4 uCabin;
${Tc}
float nh(vec2 p){ p=fract(p*vec2(233.34,851.73)); p+=dot(p,p+23.45); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(nh(i),nh(i+vec2(1,0)),f.x),mix(nh(i+vec2(0,1)),nh(i+vec2(1,1)),f.x),f.y); }
vec3 headLight(vec3 n,vec3 v,float rough,vec3 alb){
  if(uHL<=0.) return vec3(0.);
  vec3 q=vWp-uHLp; float f=dot(q,uHLf); if(f<.3) return vec3(0.);
  float r=dot(q,uHLr)/f, e=dot(q,vec3(0.,1.,0.))/f-uHLf.y;
  float d2=dot(q,q);
  float cut=smoothstep(.035,-.02,e-.03*smoothstep(-.05,.12,r));
  float h=exp(-r*r*3.4)*.75+exp(-r*r*22.)*.9;
  float ve=exp(-max(-e,0.)*max(-e,0.)*9.);
  float I=uHL*(cut*ve+.035)*h*820./(d2+90.);
  vec3 L=-normalize(q); float nl=max(dot(n,L),0.);
  float wrap=nl*.82+.18*pow(max(nl,0.),.35);
#ifdef RETRO
  wrap=mix(wrap,1.4,.7);
#endif
  return uHLc*I*wrap*alb;
}
vec3 lampField(vec3 n,vec3 alb,vec3 v,float rough){
  if(uLamp.w<=0.) return vec3(0.);
  vec3 s=vec3(0.); float k=floor(vRd.y/uLamp.x);
  for(int i=0;i<2;i++) for(int j=0;j<2;j++){ float sd=j==0?-1.:1.; float off=j==0?.5:0.;
    float ls=(floor(vRd.y/uLamp.x-off+.5)+off+ (i==0?0.:(fract(vRd.y/uLamp.x-off+.5)>.5?1.:-1.)))*uLamp.x;
    vec3 L=vec3(sd*uLamp.y-vRd.x,uLamp.z-vRd.z,ls-vRd.y); float d2=dot(L,L); float nl=mix(.42,max(L.y,0.)/sqrt(d2),abs(n.y));
    s+=uLampC*nl/(d2+16.)*uLamp.w*1.25; }
  return s*alb;
}
${t.fHead||""}`).replace("#include <color_fragment>",`#include <color_fragment>
${t.frag||""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${t.rough||""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${t.normal||""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${t.emis||""}`).replace("#include <opaque_fragment>",`
vec3 gN=normalize(vWn); vec3 gV=normalize(cameraPosition-vWp); vec3 gA=diffuseColor.rgb;
#ifdef CABIN
{ // \uC2E4\uB0B4: \uC9C0\uB098\uAC00\uB294 \uAC00\uB85C\uB4F1\uC774 \uCC3D\uC73C\uB85C \uB4E4\uC5B4\uC640 \uB300\uC2DC\uBCF4\uB4DC\uB97C \uC4F8\uACE0 \uAC04\uB2E4
  vec3 lp=(uCar*vec4(vWp,1.)).xyz; vec3 ln=normalize(mat3(uCar)*vWn); vec3 add=vec3(0.);
  for(int i=0;i<4;i++){ vec4 P=uLampP[i]; if(P.w<=0.) continue; vec3 L=(uCar*vec4(P.xyz,1.)).xyz-lp; float d2=dot(L,L); vec3 l=L/sqrt(d2);
    float t=(uCabin.z-lp.y)/max(l.y,.02); vec2 q=lp.xz+l.xz*t;
    float ro=smoothstep(-.02,.09,uCabin.x-abs(q.x))*smoothstep(-.03,.12,q.y-uCabin.w); ro*=uCabin.y;
    add+=uLampC*max(dot(ln,l)*.8+.2,0.)*P.w/(d2+8.)*(1.-ro*.94); }
  float ao=1.-.55*smoothstep(.42,1.15,uCabin.z>50.?0.:uCabin.z-lp.y); outgoingLight*=mix(1.75*ao,.34,uTunIn)*vec3(1.13,1.,.82); outgoingLight+=diffuseColor.rgb*vec3(.030,.032,.037)*ao;
  outgoingLight+=(add*gA+uAmb*gA)*ao;
}
#endif
#ifdef NEARL
for(int i=0;i<4;i++){ vec4 P=uLampP[i]; if(P.w<=0.) continue; vec3 L=P.xyz-vWp; float d2=dot(L,L); outgoingLight+=uLampC*max(dot(gN,L/sqrt(d2)),0.)*P.w/(d2+6.)*gA; }
#endif
#if defined(RD)||defined(IRD)
outgoingLight+=lampField(gN,gA,gV,roughnessFactor);
#endif
#ifndef CABIN
outgoingLight+=headLight(gN,gV,roughnessFactor,gA);
#endif
#ifdef TUN
{ float tl=.75+.45*exp(-pow(abs(fract(vRd.y/12.)-.5)*3.4,2.)); outgoingLight=mix(outgoingLight,gA*uTunC*tl*1.15+totalEmissiveRadiance+headLight(gN,gV,1.,gA)*.6,vRd.w); }
#endif
${t.out||""}
#ifndef CABIN
{ float fd=length(cameraPosition-vWp); float ff=1.-exp(-pow(fd*uFogD,1.35)); 
#ifdef TUN
ff*=1.-vRd.w*.85;
#endif
outgoingLight=mix(outgoingLight,fogColor(vWp-cameraPosition),ff); }
#endif
#include <opaque_fragment>`),s.userData.shader=e},s.customProgramCacheKey=()=>JSON.stringify([t.rd,t.ird,t.cabin,t.road,t.ground,t.near,t.retro,t.snow,t.tun,t.define,t.key])+(t.frag||"").length+(t.emis||"").length+(t.vert||"").length+(t.rough||"").length,s}var Zs=new L;function je(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Zs.copy(t),Zs[n]=0,Zs.normalize();let c=.5*o/(o+a),h=1-Zs.angleTo(s)/l;return Math.sign(Zs[e])===1?h*c:a/(o+a)+c+c*(1-h)}var $s=class s extends re{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new L,y=.5/o;for(let w=0,_=0;w<u.length;w+=3,_+=2)switch(l.fromArray(u,w),c.copy(l),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),u[w+0]=h.x*Math.sign(l.x)+c.x*r,u[w+1]=h.y*Math.sign(l.y)+c.y*r,u[w+2]=h.z*Math.sign(l.z)+c.z*r,d[w+0]=c.x,d[w+1]=c.y,d[w+2]=c.z,Math.floor(w/p)){case 0:m.set(1,0,0),f[_+0]=je(m,c,"z","y",r,n),f[_+1]=1-je(m,c,"y","z",r,e);break;case 1:m.set(-1,0,0),f[_+0]=1-je(m,c,"z","y",r,n),f[_+1]=1-je(m,c,"y","z",r,e);break;case 2:m.set(0,1,0),f[_+0]=1-je(m,c,"x","z",r,t),f[_+1]=je(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),f[_+0]=1-je(m,c,"x","z",r,t),f[_+1]=1-je(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),f[_+0]=1-je(m,c,"x","y",r,t),f[_+1]=1-je(m,c,"y","x",r,e);break;case 5:m.set(0,0,-1),f[_+0]=je(m,c,"x","y",r,t),f[_+1]=1-je(m,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};function Ce(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new xt,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ac(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let m=0;m<o[h].length;++m)f.push(o[h][m][d]);let p=Ac(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Ac(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ft(o,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let m=h.getComponent(d,p);a.setComponent(d+u,p,m)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var ge="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif";function ie(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function Kt(s,t={}){let e=new Cs(s);return e.colorSpace=t.linear?Ki:Pe,e.anisotropy=t.aniso||4,t.repeat&&(e.wrapS=e.wrapT=Oi),e}function bi(s){return s.onUpdate=()=>{let t=s.image;t&&t.width>1&&!bi.keep&&(s.onUpdate=null,t.width=t.height=1)},s}function _i(s,t,e,n={}){let i=new Vi(s,t,e,go);return i.colorSpace=n.srgb?Pe:Ki,i.wrapS=i.wrapT=n.clamp?hi:Oi,i.magFilter=An,i.minFilter=po,i.generateMipmaps=!0,i.anisotropy=n.aniso||8,i.needsUpdate=!0,i}function es(s,t,e){let n=Array.from({length:t*t},()=>e()),i=new Float32Array(s*s);for(let r=0;r<s;r++)for(let o=0;o<s;o++){let a=o/s*t,l=r/s*t,c=Math.floor(a),h=Math.floor(l),u=a-c,d=l-h;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=(p,m)=>n[m%t*t+p%t];i[r*s+o]=N(N(f(c,h),f(c+1,h),u),N(f(c,h+1),f(c+1,h+1),u),d)}return i}function vo(s,t,e){let n=new Uint8Array(t*t*4),i=(r,o)=>s[(o+t)%t*t+(r+t)%t];for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=(i(o-1,r)-i(o+1,r))*e,l=(i(o,r-1)-i(o,r+1))*e,c=Math.hypot(a,l,1),h=(r*t+o)*4;n[h]=(a/c*.5+.5)*255,n[h+1]=(l/c*.5+.5)*255,n[h+2]=(1/c*.5+.5)*255,n[h+3]=255}return n}function Rc(){let t=te(5),e=es(256,128,t),n=es(256,32,t),i=es(256,6,t),r=new Float32Array(256*256),o=new Uint8Array(256*256*4);for(let a=0;a<256*256;a++){let l=t();r[a]=e[a]*.6+l*.5+n[a]*.2;let c=108+(e[a]-.5)*30+(l-.5)*30+(n[a]-.5)*14+(i[a]-.5)*14+(l>.99?34:0);o[a*4]=c,o[a*4+1]=c,o[a*4+2]=c*1.015,o[a*4+3]=255}return{map:_i(o,256,256,{srgb:!0,aniso:8}),normalMap:_i(vo(r,256,.7),256,256)}}function Cc(){let t=te(9),e=es(256,100,t),n=es(256,24,t),i=es(256,5,t),r=new Float32Array(256*256),o=new Uint8Array(256*256*4);for(let a=0;a<256*256;a++){r[a]=e[a]*.7+n[a]*.8;let l=128+(e[a]-.5)*110+(n[a]-.5)*60+(i[a]-.5)*30;o[a*4]=z(l,0,255),o[a*4+1]=z(l*1,0,255),o[a*4+2]=z(l*.95,0,255),o[a*4+3]=255}return{map:_i(o,256,256,{srgb:!0}),normalMap:_i(vo(r,256,1.6),256,256)}}function Ic(s=1){let e=te(21),n=new Float32Array(256*256).fill(9),i=[];for(let l=0;l<900;l++)i.push([e()*256,e()*256]);let r=16,o={};for(let l of i){let c=Math.floor(l[0]/r)+","+Math.floor(l[1]/r);(o[c]=o[c]||[]).push(l)}let a=256/r;for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=99,u=99,d=Math.floor(c/r),f=Math.floor(l/r);for(let p=-1;p<2;p++)for(let m=-1;m<2;m++)for(let y of o[(d+m+a)%a+","+(f+p+a)%a]||[]){let w=Math.abs(y[0]-c),_=Math.abs(y[1]-l);w>256/2&&(w=256-w),_>256/2&&(_=256-_);let v=Math.hypot(w,_);v<h?(u=h,h=v):v<u&&(u=v)}n[l*256+c]=Math.min((u-h)/3,1)+e()*.08}return _i(vo(n,256,1.4*s),256,256)}function Pc(){let t=te(4),e=new Float32Array(16384);for(let n=0;n<128;n++)for(let i=0;i<128;i++){let r=i%8,o=n%8,a=(Math.floor(i/8)+Math.floor(n/8))%2;e[n*128+i]=Math.sin(a?(r+.5)/8*3.14:(o+.5)/8*3.14)+t()*.35}return _i(vo(e,128,1.3),128,128)}function Lc(s,t,e=1,n=1){let[i,r]=ie(512,256),o=te(e);r.fillStyle=s,r.fillRect(0,0,512,256);for(let a=0;a<230;a++){let l=o()*256,c=o()*.22+.03;r.strokeStyle=o()<.72?t:"#fff3da",r.globalAlpha=o()<.72?c:c*.35,r.lineWidth=o()*1.8+.3,r.beginPath();let h=o()*9,u=o()*5+1;for(let d=0;d<=512;d+=16)r.lineTo(d,l+Math.sin(d/512*6.28+h)*u+Math.sin(d/256*6.28+l*.03)*3);r.stroke()}r.globalAlpha=.5*n,r.strokeStyle=t;for(let a=0;a<700;a++){let l=o()*512,c=o()*256;r.lineWidth=.6,r.beginPath(),r.moveTo(l,c),r.lineTo(l+4+o()*14,c),r.stroke()}return r.globalAlpha=1,Kt(i,{repeat:!0})}function kc(){let[s,t]=ie(64,64);t.fillStyle="#0c0d0f",t.fillRect(0,0,64,64);for(let e=0;e<8;e++)for(let n=0;n<8;n++){let i=(n+e)%4<2,r=i?t.createLinearGradient(n*8,0,n*8+8,0):t.createLinearGradient(0,e*8,0,e*8+8);r.addColorStop(0,"#15171a"),r.addColorStop(.5,i?"#3a3e44":"#25282d"),r.addColorStop(1,"#101214"),t.fillStyle=r,t.fillRect(n*8,e*8,8,8)}return Kt(s,{repeat:!0})}function Dc(){let[t,e]=ie(1024,512),n=te(77),i=(f,p,m)=>{e.save(),e.translate(f*256,p*256),e.beginPath(),e.rect(2,2,252,252),e.clip(),m(),e.restore()},r=(f,p,m,y,w,_)=>{e.save(),e.translate(f,p),e.rotate(w),e.fillStyle=_,e.beginPath(),e.moveTo(-m,0),e.quadraticCurveTo(0,-y,m,0),e.quadraticCurveTo(0,y,-m,0),e.fill(),e.restore()},o=(f,p=0)=>`rgb(${z(f*.94+p,0,255)|0},${z(f,0,255)|0},${z(f*.72,0,255)|0})`;i(0,0,()=>{e.strokeStyle="rgb(66,56,44)";for(let f=0;f<16;f++){let p=n()*6.28,m=40+n()*70;e.lineWidth=2.4,e.beginPath(),e.moveTo(128,134),e.quadraticCurveTo(128+Math.cos(p)*m*.5+n()*12,134+Math.sin(p)*m*.5,128+Math.cos(p)*m,134+Math.sin(p)*m),e.stroke()}for(let f=0;f<3;f++)for(let p=0;p<420;p++){let m=n()*6.28,y=Math.pow(n(),.55)*116*(.72+.28*Math.sin(m*5+1)),w=128+Math.cos(m)*y,_=128+Math.sin(m)*y*.92;r(w,_,5+n()*5,3.4+n()*3,n()*6.28,o(70+f*42+(128-_)*.32+n()*46,n()*12))}}),i(1,0,()=>{for(let f=0;f<15;f++){let p=-.1+f/14*3.34+(n()-.5)*.2,m=70+n()*52,y=Math.cos(p)*m,w=-Math.sin(p)*m*.86+40;e.strokeStyle="rgb(80,62,46)",e.lineWidth=2.2,e.beginPath(),e.moveTo(128,168),e.lineTo(128+y,128+w),e.stroke();for(let _=0;_<90;_++){let v=.2+n()*.85,x=128+y*v,S=168+(w-40)*v,b=p+(n()-.5)*2.6,g=11+n()*13;e.strokeStyle=o(64+n()*86+(128-S)*.25,0),e.lineWidth=1.3,e.beginPath(),e.moveTo(x,S),e.lineTo(x+Math.cos(b)*g,S-Math.sin(b)*g),e.stroke()}}}),i(2,0,()=>{e.strokeStyle="rgb(74,62,50)",e.lineWidth=9,e.beginPath(),e.moveTo(128,256),e.lineTo(128,130),e.stroke(),e.lineWidth=4;for(let p=0;p<7;p++)e.beginPath(),e.moveTo(128,190-p*9),e.lineTo(128+(p%2?1:-1)*(36+n()*26),140-p*11),e.stroke();let f=[];for(let p=0;p<15;p++){let m=n()*6.28,y=Math.sqrt(n());f.push([128+Math.cos(m)*y*68,100+Math.sin(m)*y*62,26+n()*20])}f.sort((p,m)=>m[1]-p[1]);for(let[p,m,y]of f)for(let w=0;w<230;w++){let _=n()*6.28,v=Math.pow(n(),.6)*y,x=p+Math.cos(_)*v,S=m+Math.sin(_)*v;r(x,S,2.6+n()*2.6,2+n()*1.6,n()*6.28,o(66+(m+y-S)/y*46+(128-m)*.34+n()*40,n()*10))}}),i(3,0,()=>{e.strokeStyle="rgb(78,60,46)",e.lineWidth=6,e.beginPath(),e.moveTo(128,256),e.lineTo(128,20),e.stroke();for(let f=0;f<26;f++){let p=226-f*8.3,m=(1-f/27)*78*(.8+n()*.35)+4;for(let y=0;y<120;y++){let w=(n()-.5)*2,_=128+w*m,v=p+Math.abs(w)*m*.34-n()*8;e.strokeStyle=o(48+(1-Math.abs(w))*26+n()*62,0),e.lineWidth=1.5,e.beginPath(),e.moveTo(_,v),e.lineTo(_+(w>0?1:-1)*(3+n()*7),v+3+n()*5),e.stroke()}}}),i(0,1,()=>{for(let f=0;f<260;f++){let p=14+n()*228,m=60+n()*165*(1-Math.abs(p-128)/190),y=(n()-.5)*60;e.strokeStyle=o(74+n()*118,8+n()*26),e.lineWidth=1.6+n()*2.2,e.beginPath(),e.moveTo(p,256),e.quadraticCurveTo(p+y*.2,256-m*.6,p+y,256-m),e.stroke()}}),i(1,1,()=>{for(let f=0;f<60;f++){let p=40+n()*176,m=130+n()*105,y=(n()-.3)*70;e.strokeStyle=`rgb(${150+n()*50|0},${132+n()*40|0},${88+n()*30|0})`,e.lineWidth=1.8,e.beginPath(),e.moveTo(p,256),e.quadraticCurveTo(p,256-m*.7,p+y,256-m),e.stroke();for(let w=0;w<24;w++){let _=n();e.strokeStyle=`rgba(${220+n()*35|0},${206+n()*30|0},${176+n()*30|0},.9)`,e.lineWidth=1.5;let v=p+y*(.72+_*.32),x=256-m*(.8+_*.22);e.beginPath(),e.moveTo(v,x),e.lineTo(v+4+n()*12,x+3+n()*9),e.stroke()}}}),i(2,1,()=>{for(let f=0;f<3;f++)for(let p=0;p<520;p++){let m=n()*3.3-.08,y=Math.pow(n(),.5)*(88+22*Math.sin(m*6)),w=128+Math.cos(m)*y*1.08,_=246-Math.sin(m)*y*1.35;r(w,_,4+n()*4,2.6+n()*2.4,n()*6.28,o(58+f*36+(250-_)*.3+n()*42,n()*10))}}),i(3,1,()=>{let f=(p,m,y,w,_)=>{if(w<6)return;let v=p+Math.cos(y)*w,x=m-Math.sin(y)*w;e.strokeStyle=`rgb(${88+n()*24|0},${76+n()*20|0},${66+n()*16|0})`,e.lineWidth=_,e.beginPath(),e.moveTo(p,m),e.lineTo(v,x),e.stroke();let S=_>5?3:2;for(let b=0;b<S;b++)f(v,x,y+(n()-.5)*1.25,w*(.66+n()*.2),_*.66)};f(128,256,1.57,54,9)});let a=e.getImageData(0,0,256*4,256*2),l=a.data,c=[];for(let f=0;f<2;f++)for(let p=0;p<4;p++){let m=0,y=0,w=0,_=0;for(let v=0;v<256;v+=3)for(let x=0;x<256;x+=3){let S=((f*256+v)*256*4+p*256+x)*4;l[S+3]>200&&(m+=l[S],y+=l[S+1],w+=l[S+2],_++)}c.push([m/_,y/_,w/_])}let h=new Uint8Array(l.length),u=256*4,d=256*2;for(let f=0;f<d;f++)for(let p=0;p<u;p++){let m=(f*u+p)*4,y=((d-1-f)*u+p)*4,w=c[(f>=256?4:0)+Math.floor(p/256)],_=l[m+3]/255;for(let v=0;v<3;v++)h[y+v]=N(w[v],l[m+v],_>.02?1:0);h[y+3]=l[m+3]}return _i(h,u,d,{srgb:!0,clamp:!0,aniso:2})}function Fc(){let[s,t]=ie(64,64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.12,"rgba(255,255,255,.62)"),e.addColorStop(.35,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Kt(s)}var Bt={W:2048,H:1024,side:[0,0,1536,560],top:[0,568,1536,448],front:[1544,0,500,500],back:[1544,512,500,500]};function Js(s){let t=-s.wb/2,e=s.wb/2,n=t-s.fo,i=n+s.L,r=s.W/2,o={b:s,zf:t,zr:e,zN:n,zT:i,w2:r},a=m=>typeof m=="string"?{n,t:i,f:t,r:e}[m[0]]+parseFloat(m.slice(1)||0):m;o.top=ts(s.top.map(([m,y])=>[a(m),y])),o.roof=ts(s.roof.map(([m,y])=>[a(m),y])),o.gz0=a(s.roof[0][0]),o.gz1=a(s.roof[s.roof.length-1][0]);let l=s.nose||.5,c=s.tail||.35,h=s.noseW||.8,u=s.tailW||.86,d=s.planExp||2.4;o.w=m=>{let y=1;m<n+l&&(y=N(h,1,Math.pow(1-Math.pow(1-z((m-n)/l,0,1),d),1/d))),m>i-c&&(y=Math.min(y,N(u,1,Math.pow(1-Math.pow(1-z((i-m)/c,0,1),d),1/d))));let w=N(1,s.wasp||1,Math.exp(-Math.pow((m-(t+e)/2)/.75,2)));return r*y*w};let f=s.noseLow||.24,p=s.tailLow||.3;return o.arch=s.R*1.09,o.bot=m=>{let y=s.sill;y=N(y,f,1-K(n,t-o.arch*.9,m)),y=N(y,p,K(e+o.arch*.9,i,m));for(let w of[t,e]){let _=Math.abs(m-w);_<o.arch&&(y=Math.max(y,s.R+Math.sqrt(o.arch*o.arch-_*_)-0))}return y},o.flare=m=>(s.flareF??.03)*Math.exp(-Math.pow((m-t)/(s.R*1.5),2))+(s.flareR??.04)*Math.exp(-Math.pow((m-e)/(s.R*1.6),2)),o.fend=m=>(s.fendF||0)*Math.exp(-Math.pow((m-t)/.55,2))+(s.fendR||0)*Math.exp(-Math.pow((m-e)/.6,2)),o}var Oc=(s,t)=>{let e=s.length-1,n=t*e,i=Math.min(Math.floor(n),e-1),r=n-i,o=f=>s[z(f,0,e)],a=yd(1-r)/6,l=(3*r*r*r-6*r*r+4)/6,c=(-3*r*r*r+3*r*r+3*r+1)/6,h=r*r*r/6,u=i===0?[2*s[0][0]-s[1][0],2*s[0][1]-s[1][1]]:o(i-1),d=i===e-1?[2*s[e][0]-s[e-1][0],2*s[e][1]-s[e-1][1]]:o(i+2);return[a*u[0]+l*o(i)[0]+c*o(i+1)[0]+h*d[0],a*u[1]+l*o(i)[1]+c*o(i+1)[1]+h*d[1]]},yd=s=>s*s*s;function Mi(s,t,e){let n=s.b,i=s.w(t),r=s.bot(t),o=Math.max(s.top(t),r+.03),a=o-r,l=s.flare(t),c=s.fend(t),h=n.shoulder||.93,u=f=>r+a*f,d=n.crown??.035;return Oc([[i*.93,r],[i*.985+l*.7,u(.1)],[i+l,u(.36)],[i*(n.mid||.985)+l*.8,u(.62)],[i*N(1,h,.35)+l*.6,u(.86)+c*.5],[i*h*.97+l*.2,o+c*1.1],[i*.66,o+d*.35+c*.35],[i*.33,o+d*.85],[0,o+d]],e)}function Cn(s,t,e){let n=s.b,i=s.top(t)+(n.crown??.035)*.2,r=Math.max(s.roof(t),i+.004),o=r-i,a=s.w(t)*(n.shoulder||.93)*(n.gb||.95),l=n.H-s.top(0),c=N(a,n.roofW/2,z(o/l,0,1)),h=z(o/.3,0,1),u=(n.crownR??.05)*z(o/.4,0,1);return Oc([[a,i],[N(a,c,.4),i+(o-u)*.42],[N(a,c,.86),i+(o-u)*.86],[c-.05*h,i+o-u*.8],[c*.62,r-u*.22],[c*.3,r],[0,r]],e)}var ul=(s,t,e,n,i)=>{t[e*2]=(Bt[s][0]+z(n,.004,.996)*Bt[s][2])/Bt.W,t[e*2+1]=1-(Bt[s][1]+z(i,.007,.993)*Bt[s][3])/Bt.H},Hc=(s,t,e,n,i,r,o)=>{i=Math.abs(i),t==="side"?ul(t,e,n,(o-s.zN)/s.b.L,1-r/2.05):t==="top"?ul(t,e,n,(o-s.zN)/s.b.L,i/1.1):ul(t,e,n,i/1.1,1-r/2.05)};function Nc(s,t,e,n,i){let r=n+1,o=e.length,a=new Float32Array(o*r*3),l=[];e.forEach((v,x)=>{for(let S=0;S<=n;S++){let b=t(s,v,S/n);a.set([b[0],b[1],v],(x*r+S)*3)}});for(let v=0;v<o-1;v++)for(let x=0;x<n;x++){let S=v*r+x;l.push(S,S+1,S+r,S+1,S+r+1,S+r)}let c=new xt;c.setAttribute("position",new Ft(a,3)),c.setIndex(l),c.computeVertexNormals();let h=c.attributes.normal;for(let v=0;v<o;v++){let x=v*r+n,S=h.getY(x),b=h.getZ(x),g=Math.hypot(S,b)||1;h.setXYZ(x,0,S/g,b/g)}let u=(v,x)=>{let S=[0,0,0];for(let g of[v*r+x,v*r+x+1,(v+1)*r+x,(v+1)*r+x+1])S[0]+=h.getX(g),S[1]+=h.getY(g),S[2]+=h.getZ(g);let b=Math.hypot(...S)||1;return S.map(g=>g/b)},d=0;for(;e[d]<(e[0]+e[o-1])/2;)d++;let f=0;for(;f<n&&u(d,f)[1]<.62;)f++;let p=e.map((v,x)=>{if(x>=o-1||t!==Mi)return 0;let S=0,b=0;for(let g=1;g<f;g++){let T=u(x,g);S+=Math.abs(T[0]),b+=Math.abs(T[2])}return b>S?x<o/2?1:2:0}),m=[],y=[],w=[];for(let v of[1,-1])for(let x=0;x<o-1;x++)for(let S=0;S<n;S++){if(i&&!i((e[x]+e[x+1])/2,(S+.5)/n))continue;let b=u(x,S),g=S>=f?"top":"side";p[x]?g=b[1]>.5?"top":p[x]===1?"front":"back":g==="top"&&b[1]<.42&&t===Mi&&(g=b[2]<0?"front":"back");let T=x*r+S,M=v>0?[T,T+1,T+r,T+1,T+r+1,T+r]:[T,T+r,T+1,T+1,T+r,T+r+1];for(let E of M){let A=a[E*3],R=a[E*3+1],C=a[E*3+2];m.push(A*v,R,C),y.push(h.getX(E)*v,h.getY(E),h.getZ(E)),Hc(s,g,w,w.length/2,A,R,C)}}let _=new xt;return _.setAttribute("position",new at(m,3)),_.setAttribute("normal",new at(y,3)),_.setAttribute("uv",new at(w,2)),_}function xd(s,t,e){let n=s.toNonIndexed(),i=n.attributes.position,r=new Float32Array(i.count*2);for(let o=0;o<i.count;o++)Hc(t,e,r,o,i.getX(o),i.getY(o),i.getZ(o));return n.setAttribute("uv",new Ft(r,2)),n}function Ks(s,t,e=0){let n=e?.5:1,i=E=>{let[A,R]=ie(Bt.W*E,Bt.H*E);return R.scale(E,E),[A,R]},[r,o]=i(n),[a,l]=i(n*(Ks.lite?.5:1)),[c,h]=i(n*(Ks.lite?.5:1)),u=t.b,d=u.L,f=2.05;o.fillStyle="#fff",o.fillRect(0,0,Bt.W,Bt.H),l.fillStyle="rgb(255,60,30)",l.fillRect(0,0,Bt.W,Bt.H),h.fillStyle="#000",h.fillRect(0,0,Bt.W,Bt.H);let p={side:(E,A)=>[Bt.side[0]+(E-t.zN)/d*Bt.side[2],Bt.side[1]+(1-A/f)*Bt.side[3]],top:(E,A)=>[Bt.top[0]+(E-t.zN)/d*Bt.top[2],Bt.top[1]+A/1.1*Bt.top[3]],front:(E,A)=>[Bt.front[0]+E/1.1*Bt.front[2],Bt.front[1]+(1-A/f)*Bt.front[3]],back:(E,A)=>[Bt.back[0]+E/1.1*Bt.back[2],Bt.back[1]+(1-A/f)*Bt.back[3]]},m={side:Bt.side[2]/d,top:Bt.top[2]/d,front:Bt.front[2]/1.1,back:Bt.back[2]/1.1},y=(E,A)=>{let R=Bt[E];for(let C of[o,l,h])C.save(),C.beginPath(),C.rect(...R),C.clip();A();for(let C of[o,l,h])C.restore()},w=(E,A,R,C,I)=>{E.beginPath();let k=R.map(D=>p[A](D[0],D[1]));if(I){let D=k.length,F=(U,O)=>[(U[0]+O[0])/2,(U[1]+O[1])/2];if(C){let U=F(k[D-1],k[0]);E.moveTo(...U);for(let O=0;O<D;O++)E.quadraticCurveTo(...k[O],...F(k[O],k[(O+1)%D]))}else{E.moveTo(...k[0]);for(let U=1;U<D-1;U++)E.quadraticCurveTo(...k[U],...U===D-2?k[D-1]:F(k[U],k[U+1]))}}else k.forEach((D,F)=>F?E.lineTo(...D):E.moveTo(...D));C&&E.closePath()},_={fill(E,A,R,C,I=0){w(o,E,A,1,I),o.fillStyle=R,o.fill(),w(l,E,A,1,I),l.fillStyle=`rgb(${C[0]*255},${C[1]*255},${C[2]*255})`,l.fill(),w(h,E,A,1,I),h.fillStyle="#000",h.fill()},line(E,A,R,C,I,k=0){for(let[D,F]of[[o,C],[l,I&&`rgb(${I[0]*255},${I[1]*255},${I[2]*255})`]])F&&(w(D,E,A,0,k),D.lineWidth=R*m[E],D.lineCap="round",D.lineJoin="round",D.strokeStyle=F,D.stroke())},glow(E,A,R,C,I,k=0){w(h,E,A,I,k),I&&(h.fillStyle=C,h.fill()),R&&(h.lineWidth=R*m[E],h.lineCap="round",h.lineJoin="round",h.strokeStyle=C,h.stroke())},cut(E,A,R=0){_.line(E,A,.014,"rgba(12,12,14,.35)",null,R),_.line(E,A,.006,"rgba(5,5,6,.95)",[.1,.9,0],R)},slats(E,A,R,C,I,k){o.save(),w(o,E,A,1,R),o.clip();let D=A.map(X=>p[E](...X)),F=Math.min(...D.map(X=>X[0])),U=Math.max(...D.map(X=>X[0])),O=Math.min(...D.map(X=>X[1])),V=Math.max(...D.map(X=>X[1]));o.strokeStyle=k,o.lineWidth=2;for(let X=1;X<C;X++){let q=X/C;o.beginPath(),I==="h"?(o.moveTo(F,N(O,V,q)),o.lineTo(U,N(O,V,q))):I==="v"?(o.moveTo(N(F,U,q),O),o.lineTo(N(F,U,q),V)):(o.moveTo(N(F-(V-O),U,q),V),o.lineTo(N(F,U+(V-O),q),O)),o.stroke()}o.restore()},x:o,o:l,e:h,V:p,sc:m},v=["#0a0d10",[0,.06,0]],x=["#0c0d0e",[0,.35,.1]],S=["#17181a",[0,.85,0]],b=["#d9dde0",[0,.16,1]];Object.assign(_,{GLASS:v,BLK:x,MAT:S,CHR:b});let g=E=>typeof E=="string"?{n:t.zN,t:t.zT,f:t.zf,r:t.zr}[E[0]]+parseFloat(E.slice(1)||0):E,T=E=>E.map(([A,R])=>[g(A),R]);_.Zs=T,_.tz=g;let M=s.skin;return y("top",()=>{let E=t.gz0,A=t.gz1,R=g(M.ws||0),C=g(M.rw||0),I=u.roofW/2,k=U=>{let O=z((U-E)/(R-E),0,1);return N(t.w(E)*(u.shoulder||.93)*(u.gb||.95)-.1,I-.09,O)},D=U=>{let O=z((A-U)/(A-C),0,1);return N(t.w(A)*(u.shoulder||.93)*(u.gb||.95)-.16,I-.13,O)};if(!M.open){let U=[];for(let V=0;V<=8;V++){let X=N(E+.02,R,V/8);U.push([X,k(X)])}_.fill("top",[[E-.03,-.1],[E-.03,k(E)+.02],...U,[R+.02,-.1]],...x),_.fill("top",[[E+.05,-.1],...U.slice(1).map(([V,X])=>[V-0,X-.035]),[R-.03,-.1]],...v);let O=[];for(let V=0;V<=8;V++){let X=N(C,A-.02,V/8);O.push([X,D(X)])}M.noRear||(_.fill("top",[[C-.02,-.1],...O,[A+.02,-.1]],...x),_.fill("top",[[C+.03,-.1],...O.map(([V,X])=>[V+0,X-.035]),[A-.06,-.1]],...v)),M.roofGlass&&_.fill("top",[[R+.05,-.1],[R+.05,I-.13],[C-.06,I-.14],[C-.06,-.1]],...v),M.roofCol&&_.fill("top",[[R+.02,-.1],[R+.02,I+.1],[C-.02,I+.1],[C-.02,-.1]],...M.roofCol)}let F=g(M.hood||"n0.25");_.cut("top",[[E-.04,0],[E-.05,t.w(E)*.8],[N(E,F,.5),t.w(N(E,F,.5))*.8],[F+.12,t.w(F)*.72],[F,0]],1),_.cut("top",[[A+.05,0],[A+.05,t.w(A)*.74],[t.zT-.12,t.w(t.zT-.12)*.76],[t.zT-.05,0]])}),y("side",()=>{if(M.clad){let A=[];for(let R=0;R<=240;R++){let C=N(t.zN,t.zT,R/240),I=Math.min(Math.abs(C-t.zf),Math.abs(C-t.zr));A.push([C,t.bot(C)+(I<t.arch?.05:M.clad)])}_.fill("side",[[t.zN-.1,0],...A,[t.zT+.1,0]],...S);for(let R of[t.zf,t.zr]){let C=[];for(let I=0;I<=24;I++){let k=Math.PI*I/24;C.push([R+Math.cos(k)*(t.arch+.055+M.clad*.12),u.R+Math.sin(k)*(t.arch+.055+M.clad*.12)])}_.fill("side",[[R+t.arch+.1,0],...C,[R-t.arch-.1,0]],...S)}}else{let E=[];for(let A=0;A<=240;A++){let R=N(t.zN,t.zT,A/240),C=Math.min(Math.abs(R-t.zf),Math.abs(R-t.zr));E.push([R,t.bot(R)+(C<t.arch?.012:.045)])}_.fill("side",[[t.zN-.1,0],...E,[t.zT+.1,0]],...x)}if(M.dlo&&!M.open){let E=T(M.dlo);M.trim&&_.line("side",[...E,E[0],E[1]],.045,M.trim==="chrome"?b[0]:x[0],M.trim==="chrome"?b[1]:x[1],0),_.fill("side",E,...x);let A=E.reduce((C,I)=>C+I[0],0)/E.length,R=E.reduce((C,I)=>C+I[1],0)/E.length;_.fill("side",E.map(([C,I])=>[C+z(A-C,-.03,.03),I+z(R-I,-.022,.022)]),...v);for(let C of M.pillars||[]){let I=g(C);_.fill("side",[[I-.035,.6],[I-.005,2],[I+.05,2],[I+.03,.6]],...x)}}for(let E of M.doors||[])_.cut("side",T(E),1);for(let[E,A]of M.handles||[]){let R=g(E);M.flush?(_.line("side",[[R-.09,A],[R+.09,A]],.03,"rgba(0,0,0,.35)"),_.line("side",[[R-.085,A],[R+.085,A]],.018,"#e9e9e9")):(_.line("side",[[R-.08,A-.012],[R+.08,A-.012]],.034,"rgba(0,0,0,.45)"),_.line("side",[[R-.09,A],[R+.09,A]],.02,...M.trim==="chrome"?b:["#fff"]))}}),M.draw(_,t,y),{map:bi(Kt(r,{aniso:8})),orm:bi(Kt(a,{linear:1,aniso:4})),em:bi(Kt(c,{linear:1}))}}function dl(s,t,e={}){let n={uPaint:{value:new ot(t)},uFlake:{value:e.flake||0},uOrm:{value:s.orm},uEm:{value:s.em},uHead:{value:0},uTail:{value:0},uTurn:{value:new j}},i=Et(new Yn({map:s.map,roughness:1,metalness:1,clearcoat:.8,clearcoatRoughness:.09,envMapIntensity:1,shadowSide:$t}),{near:1,key:"paint",uniforms:n,fHead:"uniform vec3 uPaint; uniform float uFlake,uHead,uTail; uniform vec2 uTurn; uniform sampler2D uOrm,uEm; vec4 gO; varying float vSide;",vHead:"varying float vSide;",vert:"vSide=position.x;",frag:"gO=texture2D(uOrm,vMapUv); { vec3 pc=uPaint; float fl=nh(floor(vMapUv*3000.)); pc*=1.+uFlake*(fl-.4)*.16; diffuseColor.rgb*=mix(vec3(1.),pc,smoothstep(0.,.3,gO.r)); }",rough:"roughnessFactor=mix(gO.g,.34,gO.r);",emis:"metalnessFactor=mix(gO.b,uFlake*.55,gO.r); { vec3 q=texture2D(uEm,vMapUv).rgb; totalEmissiveRadiance+=q.g*vec3(1.,.97,.92)*uHead+q.r*vec3(1.,.035,.02)*uTail+q.b*vec3(1.,.36,.02)*(vSide<0.?uTurn.x:uTurn.y); }"});return i.userData.u=n,i}function ns(s,t=0){let e=Js(s.body),n=s.body,i=[],r=t?26:74,o=b=>i.push(b);for(let b=0;b<=r;b++){let g=b/r;o(N(e.zN,e.zT,g))}for(let b=1;b<(t?4:12);b++){let g=Math.pow(b/(t?4:12),2)*.32;o(e.zN+g),o(e.zT-g)}for(let b of[e.zf,e.zr])for(let g=0;g<=(t?6:16);g++)o(b-e.arch*Math.cos(Math.PI*g/(t?6:16))*.9999);i.sort((b,g)=>b-g);let a=i.filter((b,g)=>!g||b-i[g-1]>.0015),l=t?9:26,c=e.gz0,h=e.gz1,u=[];u.push(Nc(e,Mi,a,l,s.skin.open?(b,g)=>!(b>c+.02&&b<h-.02&&Mi(e,b,g)[0]<e.w(b)*.86):(b,g)=>!(b>c+.1&&b<h-.12&&Mi(e,b,g)[0]<Cn(e,b,0)[0]-.012)));for(let[b,g]of[[e.zN,1],[e.zT,-1]]){let T=[],M=[];for(let I=0;I<=l;I++)T.push(Mi(e,b,I/l));let E=[],A=[],R=8;for(let I=0;I<=l;I++)for(let k=-R;k<=R;k++){let D=T[I];E.push(D[0]*k/R,D[1],b-g*.045*(1-Math.pow(Math.abs(k/R),3))*Math.sin(Math.PI*z(I/l,0,1)))}for(let I=0;I<l;I++)for(let k=0;k<2*R;k++){let D=I*(2*R+1)+k,F=D+1,U=D+2*R+1,O=U+1;g>0?A.push(D,U,F,F,U,O):A.push(D,F,U,F,O,U)}let C=new xt;C.setAttribute("position",new at(E,3)),C.setIndex(A),C.computeVertexNormals(),u.push(xd(C,e,g>0?"front":"back"))}if(!s.skin.open){let b=[];for(let g=0;g<=(t?16:46);g++)b.push(N(c,h,g/(t?16:46)));u.push(Nc(e,Cn,b,t?7:20))}let d=new Pt,f=Ce(u.map(b=>{for(let g in b.attributes)["position","normal","uv"].includes(g)||b.deleteAttribute(g);return b})),p=Ks(s,e,t),m=dl(p,s.colors[0],{flake:s.flake??.5}),y=new lt(f,m);if(y.castShadow=!0,y.receiveShadow=!t,d.add(y),!t){let b=f.attributes.position,g=f.index?f.index.array:Uint32Array.from({length:b.count},(D,F)=>F),T=[];for(let D=0;D<g.length;D+=3){let F=1;for(let U=0;U<3;U++){let O=g[D+U];(b.getZ(O)>c+.12||b.getY(O)<n.H*.42)&&(F=0)}F&&T.push(g[D],g[D+1],g[D+2])}let M=new xt;M.setAttribute("position",b),M.setIndex(T);let E=new lt(M,new ve({color:2303016,side:$i,fog:!1}));d.add(E);let A=[],R=[],C=c-.12,I=20;for(let D of[-1,1]){let F=A.length/3;for(let U=0;U<=I;U++){let O=Mi(e,C,U/I);if(A.push(O[0]*D*.995,O[1]-.004,C,O[0]*D*.995,Math.min(O[1]-.004,.3),C),U<I){let V=F+U*2;R.push(V,V+1,V+2,V+1,V+3,V+2)}}}let k=new xt;k.setAttribute("position",new at(A,3)),k.setIndex(R),d.add(new lt(k,new ve({color:2303016,side:$t,fog:!1})))}let w=Et(new vt({color:723724,roughness:.95}),{near:1,key:"dark"}),_=[];for(let b of[e.zf,e.zr]){let g=new qt(e.arch*.975,e.arch*.975,n.W*.76,t?10:20,1,!1);g.rotateZ(Math.PI/2),g.translate(0,n.R,b),_.push(g.toNonIndexed())}{let b=new re(n.W*.84,.1,n.L*.86);b.translate(0,n.sill+.08,(e.zN+e.zT)/2),_.push(b.toNonIndexed())}let v=new lt(Ce(_),w);v.castShadow=!0,d.add(v),d.userData={S:e,mat:m,mesh:y,dark:w,wheels:[],tx:p,well:v};let x={paint:[],black:[],chrome:[]};for(let b of s.extra?s.extra(e,_t):[])x[b.m||"black"].push(b.g.index?b.g.toNonIndexed():b.g);for(let b in x)if(x[b].length){let g=b==="paint"?bd(s,m):b==="chrome"?vd():_d(),T=new lt(Ce(x[b].map(M=>{for(let E in M.attributes)["position","normal","uv"].includes(E)||M.deleteAttribute(E);return M})),g);T.castShadow=!0,T.userData.kind=b,d.add(T),(d.userData.extra=d.userData.extra||[]).push(T)}let S=wd(s,t);for(let[b,g]of[[-1,e.zf],[1,e.zf],[-1,e.zr],[1,e.zr]]){let T=new Pt,M=new Pt;M.add(...S.map(E=>E.clone())),b<0&&(M.rotation.y=Math.PI),T.add(M),T.position.set(b*(n.W/2-n.tw/2-(n.inset??.015)),n.R,g),T.userData.spin=M,d.add(T),d.userData.wheels.push(T)}if(!t)for(let[b,g,T]of[[e.zN-.052+(n.plateF||0),Math.PI,n.plateFy??.36],[e.zT+.052-(n.plateR||0),0,n.plateRy??.55]]){let M=new lt(new ne(.52,.11),Md(s.plate,s.ev));M.position.set(0,T,b),M.rotation.y=g,d.add(M)}return d}var Bc,zc,vd=()=>Bc||(Bc=Et(new vt({color:14672870,roughness:.16,metalness:1}),{near:1,key:"chr"})),_d=()=>zc||(zc=Et(new vt({color:1184532,roughness:.42,metalness:.1}),{near:1,key:"blk"}));function bd(s,t){let e=Et(new Yn({color:s.colors[0],roughness:.34,metalness:(s.flake??.5)*.55,clearcoat:1,clearcoatRoughness:.05}),{near:1,key:"pext"});return t.userData.ext=e,e}var _t={rbox(s,t,e,n,i,r,o,a=0,l=0,c=0){let h=new $s(s,t,e,3,Math.min(n,s/2,t/2,e/2)*.98);return h.applyMatrix4(new Ot().makeRotationFromEuler(new Le(a,l,c))),h.translate(i,r,o),h},tube(s,t,e=24,n=8){return new Hs(new Xi(s.map(r=>new L(...r))),e,t,n)},mirrors(s,t,e,n=.2,i=.13,r="paint",o=.02){let a=[];s.mir={x:s.w(e)+o+n*.42,y:t,z:e,w:n,h:i};for(let l of[-1,1]){let c=l*(s.w(e)+o+n*.42),h=new Te(1,18,12),u=h.attributes.position;for(let d=0;d<u.count;d++){let f=u.getX(d),p=u.getY(d),m=u.getZ(d),y=w=>Math.sign(w)*Math.pow(Math.abs(w),.7);u.setXYZ(d,y(f)*n/2,y(p)*i/2,m>0?.02:m*.11)}h.computeVertexNormals(),h.translate(c,t,e),a.push({g:h,m:r}),a.push({g:_t.rbox(.12,.03,.06,.012,l*(s.w(e)+o-.02),t-i*.42,e-.01),m:"black"})}return a}};function Md(s,t){let[e,n]=ie(520,110);return n.fillStyle=t?"#b9dcf5":"#f4f4f0",n.fillRect(0,0,520,110),n.strokeStyle="#222",n.lineWidth=4,n.strokeRect(5,5,510,100),n.fillStyle="#15181c",n.font=`800 82px ${ge}`,n.textAlign="center",n.textBaseline="middle",n.fillText(s||"12\uAC00 3456",260,59,470),Et(new vt({map:Kt(e),roughness:.6}),{near:1,key:"plate"})}function wd(s,t=0){let e=s.body,n=e.R,i=e.tw,r=n*(e.rim||.74),o=s.wheel,a=t?18:48,l=g=>{let T=new Rn(g.map(M=>new j(M[0],M[1])),a);return T.rotateZ(-Math.PI/2),T},c=i/2,h=l([[r*.98,-c*.82],[r*1.05,-c*.98],[n*.93,-c*1.02],[n*.985,-c*.86],[n,-c*.55],[n,c*.55],[n*.985,c*.86],[n*.93,c*1.02],[r*1.05,c*.98],[r*.98,c*.82]]),u=l([[r*.88,-c*.8],[r*.93,0],[r*.95,c*.72],[r*.985,c*.86],[r,c*.8]]),d=[],f=[],p=(g,T)=>(T?f:d).push(g.index?g.toNonIndexed():g);p(u);let m=c*.62,y=(g,T,M,E,A,R,C,I=.03)=>{let k=new re(1,1,1,1,1,3),D=k.attributes.position;for(let F=0;F<D.count;F++){let U=D.getZ(F)+.5,O=N(T,M,U);D.setXYZ(F,N(R,C,U*U)+D.getX(F)*I,D.getY(F)*O*(D.getX(F)>0?.72:1),N(E,A,U))}return k.computeVertexNormals(),k.rotateX(g),k};if(o.t==="disc"||o.t==="aero"){p(l([[.001,m*.9],[r*.35,m*.98],[r*.8,m*1.05],[r*.93,m*.95]]));for(let g=0;g<o.n;g++)p(y(g/o.n*Gt,o.w*n*.6,o.w*n,r*.42,r*.9,m*1.02,m*1.06,.012),o.t==="disc"?0:1)}else for(let g=0;g<o.n;g++){let T=g/o.n*Gt;if(o.t==="twin")p(y(T-.1,o.w*n*.6,o.w*n*.55,r*.16,r*.95,m*.75,m*1.15)),p(y(T+.1,o.w*n*.6,o.w*n*.55,r*.16,r*.95,m*.75,m*1.15));else if(o.t==="turbine"){let M=y(0,o.w*n,o.w*n*1.3,r*.2,r*.94,m*.9,m*1,.02);M.rotateX(T);let E=M.attributes.position;for(let A=0;A<E.count;A++){let R=E.getY(A),C=E.getZ(A),I=Math.hypot(R,C),k=I/r*.55,D=Math.cos(k),F=Math.sin(k);E.setY(A,R*D-C*F),E.setZ(A,R*F+C*D)}M.computeVertexNormals(),p(M)}else p(y(T,o.w*n*(o.t==="taper"?1.5:1),o.w*n*(o.t==="taper"?.6:1),r*.14,r*.95,m*(o.deep??.8),m*1.12,.035))}p(l([[.001,m*1.06],[r*.13,m*1.02],[r*.17,m*.7]]));{let g=l([[r*.3,-c*.1],[r*.78,-c*.1],[r*.78,c*.06],[r*.3,c*.06]]);p(g,1)}let w=g=>Ce(g.map(T=>{for(let M in T.attributes)["position","normal","uv"].includes(M)||T.deleteAttribute(M);return T})),_=(g,T,M,E)=>Et(new vt({color:g,roughness:T,metalness:M,side:$t}),{near:1,key:E}),v=new lt(h.toNonIndexed(),_(1315861,.88,0,"tire")),x=new lt(w(d),_(o.c||12041409,o.r??.28,o.m??.95,"rim")),S=new lt(w(f),_(4869199,.5,.8,"disc"));v.castShadow=!0;let b=[v,x,S];if(!t&&o.cal){let g=new $s(i*.4,r*.34,r*.62,2,.015);g.translate(c*.1,0,-r*.6),b.push(new lt(g,_(o.cal,.35,.1,"cal")))}return b}var _o=class{constructor(t){this.w=this.h=1,this.r=t;let e=this.scene=new Ke,n=new Qi(t),i=new Ke;i.background=new ot(.1,.1,.105);let r=(p,m,y,w,_,v)=>{let x=new lt(new ne(p,m),new ve({color:new ot(v,v,v),side:$t}));x.position.set(y,w,_),x.lookAt(0,0,0),i.add(x)};r(9,2.4,0,6,.5,9),r(1.2,7,-7,2.6,2,5),r(1.2,7,7,2.6,2,4),r(7,1,0,2.6,8,3);let o=new lt(new ne(40,40).rotateX(-Math.PI/2),new ve({color:new ot(.22,.22,.22)}));o.position.y=-1.2,i.add(o),this.env=n.fromScene(i,.02).texture,e.environment=this.env,e.environmentIntensity=1,this.key=new xi(16777215,1.5),this.key.position.set(-3,9,5),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),Object.assign(this.key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:22}),this.key.shadow.radius=9,this.key.shadow.blurSamples=16,this.key.shadow.bias=-6e-4,this.key.shadow.intensity=.75,e.add(this.key,new yi(16777215,8947848,.5));let a=5,l=[],c=[],h=14,u=60,d=[[46,0]];for(let p=0;p<=h;p++){let m=p/h*Math.PI/2;d.push([-4.6-Math.sin(m)*a,a-Math.cos(m)*a])}d.push([-9.6,30]),d.forEach(([p,m])=>l.push(-u,m,p,u,m,p));for(let p=0;p<d.length-1;p++)c.push(p*2,p*2+1,p*2+2,p*2+1,p*2+3,p*2+2);let f=new xt;f.setAttribute("position",new at(l,3)),f.setIndex(c),f.computeVertexNormals(),this.wall=new lt(f,new vt({roughness:.95,envMapIntensity:.55})),this.wall.receiveShadow=!0,e.add(this.wall);{let[p,m]=ie(256,256),y=m.createRadialGradient(128,128,20,128,128,126);y.addColorStop(0,"rgba(0,0,0,.62)"),y.addColorStop(.55,"rgba(0,0,0,.34)"),y.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=y,m.fillRect(0,0,256,256),this.ao=new lt(new ne(3.1,6.3).rotateX(-Math.PI/2),new ve({map:Kt(p),transparent:!0,depthWrite:!1,toneMapped:!1})),this.ao.position.y=.006}this.txt=new lt(new ne(1,1),new ve({transparent:!0,depthWrite:!1})),this.txt.position.set(0,3.1,-4.5),e.add(this.txt),this.turn=new Pt,e.add(this.turn),this.turn.add(this.ao),this.cam=new qn(26,1,.1,120),this.yaw=.62,this.yawT=.62,this.lift=0,this.cache=new Map,this.wc=new ot,this.slide=0}name(t){let e=this.h>this.w,n=e?"Plate Narrow":"Plate";this.plate=n;let[i,r]=ie(2048,900);r.fillStyle=t.ink,r.textAlign="center",r.textBaseline="alphabetic";let o=700,a=()=>(r.font=`italic 900 ${o}px '${n}','Arial Black',sans-serif`,r.measureText(t.name)),l=a(),c=l.actualBoundingBoxLeft+l.actualBoundingBoxRight;o=Math.min(1080,o*1960/c),l=a();let h=l.actualBoundingBoxAscent,u=l.actualBoundingBoxDescent;this.txtH=h+u,this.txtR=(l.actualBoundingBoxLeft+l.actualBoundingBoxRight)/this.txtH,r.fillText(t.name,1024+(l.actualBoundingBoxLeft-l.actualBoundingBoxRight)/2,450+(h-u)/2),this.txt.material.map&&this.txt.material.map.dispose(),this.txt.material.map=bi(Kt(i,{aniso:8})),this.txt.material.needsUpdate=!0}show(t,e,n=0){let i=this.cache.get(t.id);if(!i)for(i=ns(t),this.cache.set(t.id,i);this.cache.size>(this.keep||4);){let o=[...this.cache.keys()].find(a=>a!==t.id&&a!==this.id)??[...this.cache.keys()].find(a=>a!==t.id);this.drop(o)}this.car&&this.car!==i&&this.turn.remove(this.car),this.car=i,this.id=t.id,this.spec=t,this.turn.add(i),this.paint(e);let r=i.userData.mat.userData.u;r.uHead.value=2.2,r.uTail.value=1.2,this.name(t),this.wall.material.color.set(t.wall),this.wc.set(t.wall),this.scene.background=this.wc.clone(),this.slide=n*9,this.ao.scale.set(t.body.W/1.9,1,t.body.L/4.8),this.ao.position.z=(i.userData.S.zN+i.userData.S.zT)/2,this.turn.position.z=0}trim(){let t=this.keep;this.keep=1;for(let e of[...this.cache.keys()])e!==this.id&&this.drop(e);this.keep=t}drop(t){let e=this.cache.get(t);e&&(this.cache.delete(t),e===this.car&&this.turn.remove(e),e.traverse(n=>{n.geometry&&n.geometry.dispose();let i=n.material;if(i){i.map&&i.map.dispose();let r=i.userData.u;r&&r.uOrm&&(r.uOrm.value.dispose(),r.uEm.value.dispose()),i.dispose()}}))}paint(t){let e=this.car.userData.mat;e.userData.u.uPaint.value.set(t),e.userData.ext&&e.userData.ext.color.set(t)}size(t,e,n){this.w=t,this.h=e,this.spec&&this.plate!==(e>t?"Plate Narrow":"Plate")&&this.name(this.spec),this.bottom=n;let i=t/e;this.cam.aspect=i,this.cam.updateProjectionMatrix()}tick(t,e){this.yaw=Dt(this.yaw,this.yawT+Math.sin(e*.22)*.06,6,t),this.slide=Dt(this.slide,0,7,t);let n=this.w/this.h,i=n<.9;this.turn.rotation.y=-Math.PI+this.yaw,this.turn.position.x=this.slide;let r=i?40:26;this.cam.fov!==r&&(this.cam.fov=r,this.cam.updateProjectionMatrix());let o=Math.tan(r*Math.PI/360),a=(this.h-this.bottom)/this.h,l=i?5.3:6.4,c=Math.max(l/(2*o*n),(i?4.4:2.95)/(2*o*Math.max(a,.4))),h=1.5+this.lift,u=1-2*a*(i?.72:.74),d=Math.atan2(.62-h,c)-Math.atan(u*o);this.cam.position.set(0,h,c),this.cam.rotation.set(d,0,0);let f=c+4.5,p=2*o*f,m=Math.min(p*a*(i?.4:.52),2*o*n*f*.92/this.txtR),y=m*2048/this.txtH;this.txt.scale.set(y,y*900/2048,1);let w=1-2*a*(i?.33:.36);if(this.txt.position.y=h+f*Math.tan(d+Math.atan(w*o)),this.car)for(let _ of this.car.userData.wheels)_.userData.spin.rotation.x=this.slide*1.2}};var Sd="varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Ed=`varying vec2 vU; uniform sampler2D t; uniform vec2 px; uniform float first,ex; vec3 s(vec2 o){ return min(texture2D(t,vU+o*px).rgb,vec3(7.)); }
float w(vec3 c){ return first>.5?1./(1.+max(c.r,max(c.g,c.b))*ex):1.; }
void main(){ vec3 a=s(vec2(0.)),b=s(vec2(-1.,-1.)),c=s(vec2(1.,-1.)),d=s(vec2(-1.,1.)),e=s(vec2(1.,1.)); float wa=w(a)*4.,wb=w(b),wc=w(c),wd=w(d),we=w(e); vec3 q=(a*wa+b*wb+c*wc+d*wd+e*we)/(wa+wb+wc+wd+we);
 if(first>.5){ float l=max(q.r,max(q.g,q.b))*ex; q*=smoothstep(.75,2.6,l); } gl_FragColor=vec4(max(q,vec3(0.)),1.); }`,Td="varying vec2 vU; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=texture2D(t,vU+vec2(-px.x,0.)).rgb+texture2D(t,vU+vec2(px.x,0.)).rgb+texture2D(t,vU+vec2(0.,-px.y)).rgb+texture2D(t,vU+vec2(0.,px.y)).rgb; c=c*.125+texture2D(t,vU).rgb*.5; gl_FragColor=vec4(c*k,1.); }",Ad=`varying vec2 vU; uniform sampler2D t,g; uniform vec2 px,size; uniform float bloom,vig,sharp,uT,con,sat; uniform vec3 sh,hi;
float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
void main(){ vec3 c=texture2D(t,vU).rgb;
 if(sharp>0.){ vec3 a=texture2D(t,vU+vec2(px.x,0.)).rgb+texture2D(t,vU-vec2(px.x,0.)).rgb+texture2D(t,vU+vec2(0.,px.y)).rgb+texture2D(t,vU-vec2(0.,px.y)).rgb; a*=.25; vec3 d=c-a; float m=max(c.g,a.g)+.04; c+=clamp(d,-m*.22,m*.22)*sharp; }
 c=max(c,vec3(0.))+texture2D(g,vU).rgb*bloom; vec2 v=(vU-.5)*vec2(min(size.x/size.y,1.5),min(size.y/size.x,1.5)); c*=1.-vig*smoothstep(.12,.85,dot(v,v)*1.6);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 vec3 q=gl_FragColor.rgb; float l=dot(q,vec3(.2126,.7152,.0722)); q=mix(vec3(l),q,sat); q*=mix(sh,hi,smoothstep(.0,.55,l)); q=pow(max(q,vec3(0.)),vec3(mix(.86,1.,smoothstep(.0,.22,l)))); q=mix(q,q*q*(3.-2.*q)*1.02,con); gl_FragColor.rgb=max(q,vec3(0.));
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(h(gl_FragCoord.xy+fract(uT)*61.)-.5)*.012;
}`,bo=class{static ok(t){return t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float")}constructor(t,e=4){this.r=t,this.samples=e,this.cam=new Zi(-1,1,1,-1,0,1),this.scene=new Ke;let n=new xt;n.setAttribute("position",new at([-1,-1,0,3,-1,0,-1,3,0],3)),this.tri=new lt(n),this.tri.frustumCulled=!1,this.scene.add(this.tri),this.scene.matrixWorldAutoUpdate=!1;let i=(o,a,l={})=>new ke({vertexShader:Sd,fragmentShader:o,uniforms:Object.fromEntries(Object.entries(a).map(([c,h])=>[c,{value:h}])),depthTest:!1,depthWrite:!1,toneMapped:!1,...l}),r=()=>new j;this.down=i(Ed,{t:null,px:r(),first:0,ex:1}),this.up=i(Td,{t:null,px:r(),k:1},{blending:Gs,transparent:!0}),this.last=i(Ad,{t:null,g:null,px:r(),size:r(),bloom:.42,vig:.2,sharp:0,uT:0,con:.14,sat:1.08,sh:new L(1,1,1),hi:new L(1,1,1)},{toneMapped:!0}),this.rt=new Gn(4,4,{type:mo,samples:e}),this.rt.texture.generateMipmaps=!1,this.mips=[];for(let o=0;o<5;o++){let a=new Gn(4,4,{type:mo,depthBuffer:!1});a.texture.generateMipmaps=!1,this.mips.push(a)}this.w=this.h=0}size(){let t=this.r.getDrawingBufferSize(Rd),e=Math.max(8,t.x),n=Math.max(8,t.y);e===this.w&&n===this.h||(this.w=e,this.h=n,this.rt.setSize(e,n),this.mips.forEach((i,r)=>i.setSize(Math.max(2,e>>r+1),Math.max(2,n>>r+1))))}pass(t,e){this.tri.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}begin(){this.size(),this.r.setRenderTarget(this.rt)}end(t={}){let e=this.r,n=this.down.uniforms,i=this.up.uniforms,r=this.last.uniforms,o=e.autoClear,a=e.shadowMap.autoUpdate;e.autoClear=!1,e.shadowMap.autoUpdate=!1,n.ex.value=e.toneMappingExposure;let l=this.rt;this.mips.forEach((c,h)=>{n.t.value=l.texture,n.px.value.set(1/l.width,1/l.height),n.first.value=h?0:1,this.pass(this.down,c),l=c});for(let c=this.mips.length-1;c>0;c--){let h=this.mips[c],u=this.mips[c-1];i.t.value=h.texture,i.px.value.set(1/h.width,1/h.height),i.k.value=.9,this.pass(this.up,u)}r.t.value=this.rt.texture,r.g.value=this.mips[0].texture,r.px.value.set(1/this.w,1/this.h),r.size.value.set(this.w,this.h),r.uT.value=(r.uT.value+.137)%1;for(let c in t)if(t[c]!==void 0){let h=r[c];h.value&&h.value.isVector3?h.value.set(...t[c]):h.value=t[c]}this.pass(this.last,null),e.autoClear=o,e.shadowMap.autoUpdate=a}dispose(){this.rt.dispose(),this.mips.forEach(t=>t.dispose())}},Rd=new j;async function Mo(s,t,e,n=1e4){let i=s.compile(t,e),r=performance.now();for(;i.size&&performance.now()-r<n;){for(let o of i){let a=s.properties.get(o).currentProgram;(!a||a.isReady())&&i.delete(o)}i.size&&await new Promise(o=>setTimeout(o,12))}}var Ye=L,Cd=Ot,is=4.6,_e=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.r=[],this.i=[]}v(t,e,n,i,r,o,a,l,c,h){return this.p.push(t,e,n),this.n.push(i,r,o),this.u.push(a,l),c&&this.r.push(c[0],c[1],c[2]||0,c[3]||0),h&&this.c.push(h[0],h[1],h[2]),this.p.length/3-1}q(t,e,n,i){this.i.push(t,e,n,e,i,n)}make(){let t=new xt;return t.setAttribute("position",new at(this.p,3)),t.setAttribute("normal",new at(this.n,3)),t.setAttribute("uv",new at(this.u,2)),this.r.length&&t.setAttribute("aRd",new at(this.r,4)),this.c.length&&t.setAttribute("color",new at(this.c,3)),t.setIndex(this.i),t}get empty(){return!this.i.length}},Id=s=>`
float d=vRd.x, s=vRd.y, g=vRd.z; float ad=abs(d);
float HALF=${(s.lanes*s.laneW+s.median/2).toFixed(3)}, EDGE=${(s.lanes*s.laneW+s.median/2+s.shoulder).toFixed(3)}, LW=${s.laneW.toFixed(3)}, MED=${(s.median/2).toFixed(3)};
float aa=fwidth(d)*.75+.004, as=fwidth(s)*.75+.01;
#define LN(c0,w) (1.-smoothstep(w*.5-aa*.5,w*.5+aa,abs(d-(c0))))
#define LA(c0,w) (1.-smoothstep(w*.5-aa*.5,w*.5+aa,abs(ad-(c0))))
float big=ns(vRd.xy*vec2(.35,.11)+3.)*.6+ns(vRd.xy*vec2(1.3,.5))*.4;
float paint=0., yellow=0., walk=0.; gRough=.93;
vec3 asp=diffuseColor.rgb*vec3(.88,.84,.80);
#ifdef DIRT
{ float ruts=exp(-pow((ad-.85)*2.3,2.)); float mid=exp(-pow(d*2.2,2.));
  vec3 soil=vec3(.30,.215,.135), dry=vec3(.43,.33,.22), moss=vec3(.13,.14,.05);
  asp=mix(soil,dry,big)*(asp/.17); asp*=1.-ruts*.32; asp=mix(asp,moss*(asp.r/.3+.4),clamp(mid*.65*smoothstep(.35,.6,ns(vRd.xy*vec2(1.7,.6)))+smoothstep(HALF-.7,HALF+.4,ad+big*.7-.3),0.,1.));
  gWetK=mix(.45,1.,ruts); }
#else
{ float tr=ad-MED; float lx=mod(tr,LW)-LW*.5; float tire=exp(-pow((abs(lx)-.78)*2.6,2.)); float oil=exp(-pow(lx*3.2,2.));
  asp*=mix(.82,1.12,big); asp*=1.-tire*.13-oil*.10; 
  float cr=abs(ns(vRd.xy*vec2(.9,.33)+20.)-.5); asp*=1.-.17*(1.-smoothstep(.0,.012+aa*.2,cr))*smoothstep(.5,.75,ns(vRd.xy*.07+9.));
  float patchy=step(.83,ns(floor(vec2(d/LW,s/8.))+4.)); asp*=1.-patchy*.16;
  gWetK=mix(.5,1.,smoothstep(.45,.75,ns(vRd.xy*vec2(.45,.16)+40.))*.8+tire*.35); }
if(g>.005){ // \uC606\uAE38
  float x=abs(s-48.); yellow=1.-smoothstep(.07,.07+as,abs(x-.12)); paint=1.-smoothstep(.07,.07+as,abs(x-6.4)); paint*=step(EDGE+4.,ad); yellow*=step(EDGE+4.,ad);
} else {
  float box=0.; if(g<-.005) box=step(37.,s)*step(s,59.);
#if CLASS==1
  yellow=LA(.13,.11); paint=LN(HALF-.12,.13)+LN(-HALF+.12,.13);
#elif CLASS==2
  yellow=LA(MED+.35,.15); paint=LA(HALF-.1,.15);
  for(int i=1;i<${s.lanes};i++) paint+=LA(MED+float(i)*LW,.13)*step(fract(s/12.),.5);
#elif CLASS==3
  yellow=LA(.14,.12)+LA(EDGE-.45,.10)*.9; for(int i=1;i<${s.lanes};i++) paint+=LA(float(i)*LW,.12)*step(fract(s/8.),.42);
  if(g<-.005){ float z1=step(32.5,s)*step(s,36.5)+step(59.5,s)*step(s,63.5); float st=step(28.8,s)*step(s,29.4)*step(0.,d)+step(66.6,s)*step(s,67.2)*step(d,0.);
    float cl=1.-step(28.,s)*step(s,68.); yellow*=cl; paint*=cl; paint+=(z1*step(.5,fract(d/.95))+st)*step(ad,EDGE-.5); }
#elif CLASS==4
  paint=LA(HALF-.2,.2)+LN(0.,.16)*step(fract(s/8.),.5);
#endif
}
{ float wear=smoothstep(.12,.5,ns(vRd.xy*vec2(5.,3.))+.3*ns(vRd.xy*17.)); float pw=clamp(paint,0.,1.)*wear, yw=clamp(yellow,0.,1.)*wear;
  asp=mix(asp,vec3(.80,.80,.77),pw*.92); asp=mix(asp,vec3(.78,.47,.05),yw*.92); gRetro=max(pw,yw); gRough=mix(.93,.62,gRetro); }
#endif
#ifdef WALK
if(ad>EDGE+.01&&g<.005){ vec2 q=vec2(ad-EDGE,s); vec2 b=q/vec2(.3,.3); float row=floor(b.y); b.x+=mod(row,2.)*.5; vec2 f=fract(b); float jt=min(min(f.x,1.-f.x),min(f.y,1.-f.y)); float t=nh(floor(b));
  vec3 pav=mix(vec3(.33,.31,.29),vec3(.42,.36,.31),t)*mix(.85,1.08,big); pav*=mix(.7,1.,smoothstep(.0,.06+fwidth(b.x),jt)); float bl=step(1.2,q.x)*step(q.x,1.5); pav=mix(pav,vec3(.62,.46,.08),bl*.85);
  if(q.x<.24) pav=vec3(.42,.42,.41)*mix(.8,1.1,big); asp=pav*(diffuseColor.r/.17*.4+.6); gRetro=0.; gRough=.9; gWetK=.5; }
#endif
{ float pud=uWet*smoothstep(.25,.95,gWetK); asp*=1.-uWet*.42-pud*.12; gRough=mix(gRough,mix(.42,.07,pud),uWet); gFlat=pud; }
{ float tr=ad-MED; float lx=mod(tr,LW)-LW*.5; float tire=exp(-pow((abs(lx)-.76)*2.1,2.))*step(ad,HALF); float sn=uSnow*clamp(1.-tire*1.15+(ns(vRd.xy*vec2(2.,.7))-.5)*.5,0.,1.); asp=mix(asp,vec3(.80,.83,.88)*mix(.9,1.05,big),sn*.94); gRetro*=1.-sn; gRough=mix(gRough,.8,sn); }
diffuseColor.rgb=asp;`,Pd=`
vec3 bn=abs(vBn); float u=bn.x>.5?vBp.z:vBp.x, v=vBp.y; float seed=floor(vBi.w*1024.+.5)/1024.; float W=floor((bn.x>.5?vBi.z:vBi.x)*32.+.5)/32., H=vBi.y;
float st=floor(fract(seed*7.31)*4.); if(seed>=2.) st=4.;
float fh=st==4.?2.9:3.5; float cw=st==0.?1.6:st==2.?2.4:st==4.?3.6:2.7;
float n=max(floor(W/cw),1.); cw=W/n; vec2 id=vec2(floor((u+W*.5)/cw),floor(v/fh)); vec2 f=vec2(fract((u+W*.5)/cw)*cw,fract(v/fh)*fh);
vec3 wall; float hs=fract(seed*13.7);
float O=bn.x>.5?vBi.x:vBi.z; bool apt=st==4.; bool gab=apt&&(W<O*.72||W<10.); vec3 acc=vec3(.2);
if(apt){ float q=fract(seed*5.71); acc=q<.25?vec3(.13,.24,.40):q<.5?vec3(.36,.17,.10):q<.75?vec3(.12,.29,.25):vec3(.33,.27,.18); n=max(floor(W/4.3),1.); cw=W/n; id.x=floor((u+W*.5)/cw); f.x=fract((u+W*.5)/cw)*cw; wall=mix(vec3(.66,.655,.63),vec3(.71,.67,.59),hs); if(v<fh*3.) wall=mix(vec3(.40,.36,.31),acc,.25); if(v>H-fh*1.6) wall=mix(wall,acc,.72); }
else if(hs<.2) wall=vec3(.36,.20,.15); else if(hs<.4) wall=vec3(.52,.49,.44); else if(hs<.6) wall=vec3(.30,.31,.33); else if(hs<.8) wall=vec3(.58,.55,.52); else wall=vec3(.44,.38,.31);
float px=fwidth(u)*.7+.01, py=fwidth(v)*.7+.01; vec4 r=st==0.?vec4(.05,.12,cw-.05,fh-.5):st==1.?vec4(.55,1.,cw-.55,2.7):st==2.?vec4(.0,1.1,cw,2.6):st==4.?(gab?vec4(cw*.5-.45,1.1,cw*.5+.45,2.2):vec4(.22,.32,cw-.22,2.62)):vec4(.4,.9,cw-.4,2.9);
if(gab) f.x=abs(u)<cw*.5?u+cw*.5:0.;
float win=smoothstep(r.x-px,r.x+px,f.x)*smoothstep(r.z+px,r.z-px,f.x)*smoothstep(r.y-py,r.y+py,f.y)*smoothstep(r.w+py,r.w-py,f.y);
float fade=smoothstep(3.2,1.1,fwidth(v)); 
float ground=step(v,3.6)*(st==4.?0.:1.); float top=step(H-.7,v);
win*=(1.-ground)*(1.-top)*step(bn.y,.5);
float mull=1.-smoothstep(.03,.03+px,abs(f.x-cw*.5));
if(apt){ float far=smoothstep(.5,.12,px); if(gab){ if(abs(u)>W*.24&&abs(u)<W*.36) wall=mix(wall,acc,.8); float us=u*(bn.x>.5?-sign(vBn.x):sign(vBn.z)); vec2 c=vec2(us/1.75+1.5,(v-(H-fh*1.6-4.4))/2.9); if(c.x>0.&&c.x<3.&&c.y>0.&&c.y<1.){ float no=101.+floor(fract(seed*17.3)*24.); float g=floor(c.x); float dg=g<.5?floor(no/100.):g<1.5?mod(floor(no/10.),10.):mod(no,10.); float t=texture2D(uNum,vec2((dg+.08+fract(c.x)*.84)/10.,c.y)).r; wall=mix(wall,acc*.55,smoothstep(.35,.6,t)); win=0.; } if(v>H-fh*3.4) win=0.; }
 else { float half2=step(.5,fract(id.x*.5)); float m3=1.-smoothstep(.025,.025+px,min(abs(f.x-cw*.36),abs(f.x-cw*.64))); mull=max(m3,1.-smoothstep(.02,.02+py,abs(f.y-1.12))); float slab=smoothstep(.30+py,.30-py,f.y); wall=mix(wall,wall*1.14,slab*far); wall*=1.-.35*far*smoothstep(.22,.05,min(f.x,cw-f.x))*(1.-slab); float core=smoothstep(.62+px,.62-px,min(f.x+(1.-half2)*99.,(cw-f.x)+half2*99.)); if(n>2.5){ wall=mix(wall,mix(wall*.82,acc,.12),core); win*=1.-core; float sw=smoothstep(.22+px,.22-px,abs(min(f.x+(1.-half2)*99.,(cw-f.x)+half2*99.)-.02))*smoothstep(1.2-py,1.2+py,f.y)*smoothstep(2.3+py,2.3-py,f.y); win=max(win,sw*core); } } }
float grime=ns(vec2(u*.5,v*.12))*.25+ns(vec2(u*3.,v*.4))*.12; wall*=1.05-grime;
if(st==1.||st==3.){ vec2 t=fract(vec2(u,v)/vec2(.3,.1)); wall*=mix(1.,.86+.14*step(.08,t.x)*step(.12,t.y),smoothstep(.12,.02,px)); }
wall*=mix(1.,.72,smoothstep(.18+py,.0,f.y)*(1.-ground)*.6);
float lid=nh(id+seed*37.); float lit=step(1.-uB.x*(st==0.?.46:st==4.?.42:.34),lid);
vec3 lc=mix(vec3(1.,.72,.42),vec3(.86,.94,1.),step(.62,nh(id.yx+seed*11.)))*(.5+.8*nh(id+3.3));
float cur=ns(vec2(f.x*2.+id.x*7.,id.y*3.)); lc*=mix(.55,1.15,cur)*mix(1.,.72,smoothstep(1.2,2.6,f.y));
vec3 glass=vec3(.035,.045,.05)*(1.+.6*nh(id+9.)); if(apt&&!gab){ float bl=nh(id+21.); glass=mix(vec3(.07,.085,.095),vec3(.26,.255,.24),step(.62,bl)*(.35+.5*smoothstep(.9,.4,f.x/cw))); glass=mix(glass,vec3(.13,.15,.155),step(f.y,1.1)*.7); mull*=-1.6; }
diffuseColor.rgb=mix(wall,glass*(1.-mull*.5),win*mix(.8,1.,fade)); gRough=mix(.9,.07+.2*nh(id+5.),win); gEm=lc*win*lit*uB.y;
if(ground>0.&&bn.y<.5){ float q=fract((u+W*.5)/W*max(floor(W/5.),1.)); float gl=step(.04,q)*step(q,.96)*step(.35,v)*step(v,2.75); float sh=nh(vec2(floor((u+W*.5)/W*max(floor(W/5.),1.)),seed*91.));
  diffuseColor.rgb=mix(wall*.6,vec3(.05),gl); gRough=mix(.8,.1,gl); vec3 wc=mix(vec3(1.,.8,.55),vec3(.8,.92,1.),step(.6,sh)); gEm=gl*wc*step(.24,sh)*uB.z*(.35+.65*ns(vec2(u*1.8,v*1.4)+seed*20.))*smoothstep(3.2,1.,v); }
if(bn.y>.5){ diffuseColor.rgb=vec3(.23,.25,.22); gEm=vec3(0.); }
{ float gw=exp(-v*.22)*uB.x; gEm+=diffuseColor.rgb*uLampC*gw*.16; }
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.83,.88),uSnow*max(step(.5,bn.y)*.9,.0));`,wo=class{constructor(t,e){this.scene=t,this.renderer=e,this.chunks=new Map,this.queue=[],this.root=new Pt,t.add(this.root);let n=Rc(),i=Cc();this.tx={as:n,gr:i,fol:Dc(),glow:Fc()},this.uB={value:new Ye(0,0,0)},this.spin=[],this.mats=new Map,this.dummy=new me,this.common()}common(){let t=this.tx.fol,e="float gRough=1.,gRetro=0.,gWetK=.5,gFlat=0.; vec3 gEm=vec3(0.);";this.head=e,this.fol=Et(new vt({map:t,side:$t,alphaTest:.42,roughness:1,metalness:0,envMapIntensity:.75}),{ird:1,key:"fol",normal:"normal=normalize(vNormal);",vert:"float sway=uTime*1.3+instanceMatrix[3].x*.7+instanceMatrix[3].z*.5; transformed.x+=sin(sway+position.y)*.018*position.y; transformed.z+=cos(sway*.8+position.x)*.012*position.y;",vHead:"uniform float uTime;",frag:"diffuseColor.rgb*=1.32; { float l=dot(diffuseColor.rgb,vec3(.3,.6,.1)); diffuseColor.rgb=mix(vec3(l),diffuseColor.rgb,1.22)*(.42+smoothstep(.0,.42,l)*.5); } diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.82,.87),uSnowy*clamp(.22+.55*smoothstep(-.35,.75,normalize(vWn).y)+(ns(vWp.xz*2.3+vWp.y*3.1)-.5)*.75,0.,.86));",out:"outgoingLight+=gA*directionalLights[0].color*pow(max(dot(-gV,uSun),0.),3.)*.09*(1.-vRd.w);"}),this.trunk=Et(new vt({color:5917244,roughness:1,envMapIntensity:.5}),{ird:1,key:"trunk"}),this.steel=Et(new vt({color:12172994,roughness:.48,metalness:.75,side:$t}),{rd:1,key:"steel"}),this.conc=Et(new vt({color:11052704,roughness:.92,side:$t,map:this.tx.gr.map}),{rd:1,tun:1,key:"conc",frag:"diffuseColor.rgb=vec3(.40,.385,.36)*(.86+diffuseColor.g*1.1); diffuseColor.rgb*=.9+.2*ns(vRd.yz*vec2(.5,2.)); diffuseColor.rgb*=1.-.55*smoothstep(.02,.0,abs(fract(vRd.y/6.)-.5)-.485+.5)*0.; diffuseColor.rgb*=1.-.22*ns(vWp.xz*.6+vWp.y*.4)*smoothstep(.3,.9,ns(vWp.xz*.15)+.2); diffuseColor.rgb*=1.-uWet*.25;"}),this.prop=Et(new vt({vertexColors:!1,roughness:.7,metalness:.1}),{ird:1,key:"prop"}),this.wire=new Wi({color:1382427,transparent:!0,opacity:.55,fog:!1}),this.pointMat=new ke({transparent:!0,depthWrite:!1,blending:Gs,uniforms:{map:{value:this.tx.glow},k:{value:400},uFogD:Mt.uFogD,gain:{value:1}},vertexShader:"attribute vec4 aC; varying vec3 vC; uniform float k,uFogD; void main(){ vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; float d=-m.z; vC=aC.rgb*exp(-pow(d*uFogD*.8,1.35)); gl_PointSize=clamp(aC.a*k/max(d,.5),1.5,220.); }",fragmentShader:`uniform sampler2D map; uniform float gain; varying vec3 vC; void main(){ float a=texture2D(map,gl_PointCoord).a; a*=a; gl_FragColor=vec4(vC*a*gain,1.);
#include <colorspace_fragment>
}`}),this.sigMat=new ke({transparent:!0,depthWrite:!1,blending:Ya,blendSrc:Za,blendDst:Ss,uniforms:{k:this.pointMat.uniforms.k,uFogD:Mt.uFogD},vertexShader:"attribute vec4 aC; varying vec3 vC; varying float vOn,vZ; uniform float k,uFogD; void main(){ vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; float d=-m.z; float f=exp(-pow(d*uFogD*.55,1.35)); vC=aC.rgb*f; vOn=aC.a*f; vZ=.86*k/max(d,.5); gl_PointSize=clamp(vZ,3.2,260.); }",fragmentShader:`varying vec3 vC; varying float vOn,vZ; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=length(q),e=max(2.2/max(vZ,3.2),.02); float c=smoothstep(.42+e,.42-e,r); float led=vZ>90.?.72+.42*step(.35,length(fract(q*11.)-.5)*-1.+.85):1.; float lens=mix(1.,.72+.5*max(0.,-q.y),1.-vOn); vec3 col=vC*(c*led*lens+vOn*exp(-r*r*6.)*.55*smoothstep(1.,.55,r)); gl_FragColor=vec4(col,c);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.portalMat=this.conc,this.buildSigns(),this.geos()}buildSigns(){let[t,e]=ie(1024,512);e.textAlign="center",e.textBaseline="middle";let n=(h,u,d,f,p)=>{e.save(),e.translate(h*128,u*128),p(d*128,f*128),e.restore()};[30,50,60,110].forEach((h,u)=>n(u,0,1,1,()=>{e.fillStyle="#c9201f",e.beginPath(),e.arc(64,64,62,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(64,64,48,0,7),e.fill(),e.fillStyle="#111",e.font=`700 ${h>99?46:60}px ${ge}`,e.fillText(h,64,68)})),[1,-1].forEach((h,u)=>n(4+u,0,1,1,()=>{e.lineJoin="round",e.beginPath(),e.moveTo(64,10),e.lineTo(122,114),e.lineTo(6,114),e.closePath(),e.lineWidth=12,e.strokeStyle="#c9201f",e.fillStyle="#f6c21c",e.stroke(),e.fill(),e.strokeStyle="#111",e.lineWidth=9,e.beginPath(),e.moveTo(64-h*12,100),e.bezierCurveTo(64-h*12,72,64+h*14,76,64+h*12,48),e.stroke(),e.fillStyle="#111",e.beginPath(),e.moveTo(64+h*12,36),e.lineTo(64+h*12+12,54),e.lineTo(64+h*12-12,54),e.fill()})),[1,-1].forEach((h,u)=>n(6+u,0,1,1,()=>{e.fillStyle="#f3bd17",e.fillRect(14,2,100,124),e.fillStyle="#141414",e.beginPath();let d=f=>64+h*f;e.moveTo(d(-30),10),e.lineTo(d(4),10),e.lineTo(d(38),64),e.lineTo(d(4),118),e.lineTo(d(-30),118),e.lineTo(d(4),64),e.fill()}));let i=(h,u,d,f,p)=>n(h,u,4,1.5,(m,y)=>{e.fillStyle="#0b6b41",e.fillRect(0,0,m,y),e.strokeStyle="#fff",e.lineWidth=5,e.strokeRect(8,8,m-16,y-16),e.fillStyle="#fff",e.textAlign="left",e.font=`700 66px ${ge}`,e.fillText(d[0],40,62),e.fillText(f[0],40,134),e.textAlign="right",e.fillText(d[1],m-92,62),e.fillText(f[1],m-92,134),e.font=`600 34px ${ge}`,e.fillText("km",m-34,72),e.fillText("km",m-34,144)});[80,90,70,100].forEach((h,u)=>n(u,1,1,1,()=>{e.fillStyle="#c9201f",e.beginPath(),e.arc(64,64,62,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(64,64,48,0,7),e.fill(),e.fillStyle="#111",e.font=`700 ${h>99?46:60}px ${ge}`,e.fillText(h,64,68)})),i(4,1,["\uC2E0\uD0C4\uC9C4","8"],["\uB300\uC804","19"]),i(0,2.5,["\uD68C\uB355\uBD84\uAE30\uC810","3"],["\uC11C\uB300\uC804","14"]),i(4,2.5,["\uD310\uAD50","121"],["\uC11C\uC6B8","138"]),this.signTex=Kt(t,{aniso:8}),this.sign=Et(new vt({map:this.signTex,roughness:.5,side:$t,alphaTest:.5}),{rd:1,retro:1,key:"sign",out:"if(!gl_FrontFacing) outgoingLight=vec3(.18)*(.2+outgoingLight.g*.5);"});let[r,o]=ie(1024,1024),a=te(3);o.textAlign="center",o.textBaseline="middle";let l=["\uC624\uB298\uAF43\uC9D1","\uAC00\uC628\uB178\uB798\uBC29","\uD2BC\uD2BC\uB3D9\uBB3C\uBCD1\uC6D0","\uC2F1\uC2F1\uB9C8\uD2B8","\uB2E8\uACE8\uBBF8\uC6A9\uC2E4","\uD558\uB098\uBC84\uAC70","\uD070\uAE38\uBD80\uB3D9\uC0B0","\uB9DB\uB098\uBD84\uC2DD","\uB3D9\uB124\uBE75\uC9D1","\uC0C8\uBCBD\uAD6D\uBC25","\uBC1D\uC740\uC548\uACBD","\uBCC4\uBE5B\uC57D\uAD6D","\uBD04\uB0A0\uC637\uAC00\uAC8C","\uC740\uD589","\uC628\uB204\uB9AC\uC758\uC6D0","\uC81C\uC77C\uC778\uC1C4","\uC790\uB3D9\uCC28","\uC73C\uB738\uC804\uC790","\uC911\uC559\uCCA0\uBB3C","\uD55C\uC194\uCE58\uACFC","\uBC14\uB978\uCE74\uC13C\uD130","\uACE8\uBAA9\uCEE4\uD53C","\uCEE4\uD53C\uBCF6\uB294\uC9D1","24\uC2DC\uD3B8\uC758\uC810","\uC18C\uB9AC\uD559\uC6D0","\uBC14\uB978\uD55C\uC758\uC6D0","\uD2BC\uD2BC\uD5EC\uC2A4","\uD638\uD154","\uCCAD\uCD98\uD638\uD504","\uACE0\uC6B4\uD654\uC7A5\uD488","\uACE0\uAE30\uAD7D\uB294\uC9D1","\uD574\uBB3C\uCE7C\uAD6D\uC218"],c=[["#1b3f8f","#fff"],["#c62a2a","#fff"],["#f3efe4","#23211d"],["#0f6b52","#fff"],["#f2b51d","#231a06"],["#23262b","#ffd36b"],["#e8612c","#fff"],["#fff","#c2262e"],["#5b2a86","#fff"],["#111417","#7fe3ff"]];l.forEach((h,u)=>{let d=u%4*256,f=Math.floor(u/4)*64,p=c[u%c.length];o.fillStyle=p[0],o.fillRect(d,f,256,64),o.fillStyle=p[1],o.font=`800 ${h.length>5?40:46}px ${ge}`,o.fillText(h,d+128,f+34,236)});for(let h=0;h<16;h++){let u=l[(h*5+2)%32],d=c[(h*3+1)%c.length],f=h*64;o.fillStyle=d[0],o.fillRect(f,512,64,256),o.fillStyle=d[1];let p=u.length,m=Math.min(48,236/p);o.font=`800 ${m}px ${ge}`,[...u].forEach((y,w)=>o.fillText(y,f+32,640+(w-(p-1)/2)*m*1.05))}this.shopTex=Kt(r,{aniso:4}),this.shop=Et(new vt({map:this.shopTex,roughness:.5,side:$t}),{rd:1,key:"shop",uniforms:{uB:this.uB},fHead:"uniform vec3 uB;",out:"outgoingLight+=gA*uB.z*1.25*vRd.w;"})}digits(){let[t,e]=ie(640,128);e.fillStyle="#000",e.fillRect(0,0,640,128),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`800 128px ${ge}`;for(let n=0;n<10;n++)e.fillText(String(n),n*64+32,70,58);return Kt(t,{aniso:4})}geos(){let t=(_,v,x,S,b,g,T,M,E)=>{let A=T%4/4+.004,R=T<4?.504:.004,C=.242,I=.492,k=new Le(b,g,0,"YXZ"),D=_.p.length/3;for(let[F,U]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let O=new Ye(F*x/2,U*S/2,0).applyEuler(k).add(v),V=O.clone().sub(M);V.y+=E,V.normalize(),_.v(O.x,O.y,O.z,V.x,V.y,V.z,A+(F+1)/2*C,R+(U+1)/2*I)}_.q(D,D+1,D+2,D+3)},e=te(12),n=this.g={},i=(_,v,x,S)=>{let b=new _e,g=new Ye(0,S-x*.25,0);for(let T=0;T<_;T++){let M=e()*Gt,E=e(),A=Math.sqrt(1-Math.pow(E*2-1,2))*(.55+e()*.42);t(b,new Ye(Math.cos(M)*A*v,S+(E-.5)*x,Math.sin(M)*A*v),2.5+e()*1.3,2.5+e()*1.3,(e()-.5)*1.3,e()*Gt,0,g,.4)}return b.make()};n.broad=i(30,2.7,4.6,5.1),n.broad2=i(24,2.2,5.6,5.9);let r=new _e;{let _=new Ye(0,6,0);for(let v=0;v<7;v++){let x=e()*Gt,S=5.2+v*.72,b=4-Math.floor(v/3);for(let g=0;g<b;g++){let T=x+g/b*Gt,M=(2.1-v*.18)*(.6+e()*.5);t(r,new Ye(Math.cos(T)*M,S+e()*.4,Math.sin(T)*M),3,1.9,-.75+e()*.5,Math.PI/2-T,1,_,.5)}}}n.pine=r.make();let o=new _e;{let _=new Ye(0,3,0);for(let v=0;v<11;v++){let x=1.6+v*.95,S=3*(1-v/12.5),b=e()*Gt;for(let g=0;g<4;g++){let T=b+g/4*Gt;t(o,new Ye(Math.cos(T)*S*.42,x,Math.sin(T)*S*.42),S*1.15,S*.95,-.5,Math.PI/2-T,1,_,.35)}}}n.con=o.make();let a=(_,v,x)=>{let S=new _e,b=new Ye(0,x*.3,0);for(let g of[0,Math.PI/2])t(S,new Ye(0,x/2,0),v,x,0,g,_,b,.6);return S.make()};n.farB=a(2,7.6,8.4),n.farC=a(3,6,12.4),n.bare=a(7,7.4,8.4),n.grass=a(4,.85,.5),n.reed=a(5,1.3,1.9),n.bush=a(6,2.1,1.5);let l=new qt(.1,.2,5.4,7,1);l.translate(0,2.7,0),n.trunk=l;let c=new re(1,1,1);c.translate(0,.5,0),n.box=c;let h=new qt(.5,.5,1,10,1);h.translate(0,.5,0),n.cyl=h;let u=new qt(.03,.17,.7,14,1);u.translate(0,.37,0),n.cone=u;let d=(_,v,x,S,b,g=9)=>{let T=new yn(S,b,3,g),M=T.attributes.position;for(let E=0;E<M.count;E++){let A=Math.atan2(M.getZ(E),M.getX(E)),R=1+.1*Math.cos(A*g);M.setX(E,M.getX(E)*R),M.setZ(E,M.getZ(E)*R)}return T.computeVertexNormals(),T.translate(_,v,x),T},f=(_,v,x,S)=>{let b=new yn(S,x,3,8);return b.rotateZ(Math.PI/2),b.translate(_,v,0),b};n.cactus=Ce([d(0,1.9,0,.26,3.6),f(.45,2,.55,.17),d(.8,2.55,0,.17,.95),f(-.4,1.5,.5,.16),d(-.72,2.15,0,.16,1.1)]);let p=new Os(1,1),m=p.attributes.position;for(let _=0;_<m.count;_++){let v=.78+.4*Jn(Math.round(m.getX(_)*50),Math.round(m.getY(_)*50+m.getZ(_)*131));m.setXYZ(_,m.getX(_)*v,m.getY(_)*v,m.getZ(_)*v)}p.computeVertexNormals(),p.setIndex([...Array(m.count).keys()]),n.rock=p;let y=new qt(1.05,2,1,14,1);y.translate(0,.5,0),n.tower=y;let w=new yn(1.5,5.5,4,12);w.rotateX(Math.PI/2),n.nacelle=w,n.blades=Ce([0,1,2].map(_=>{let v=new re(1,30,.35,1,8,1),x=v.attributes.position;for(let S=0;S<x.count;S++){let b=(x.getY(S)+15)/30,g=(.9+1.5*K(0,.16,b))*(1-b*.78);x.setX(S,x.getX(S)*g+.2),x.setY(S,b*30+.8)}return v.computeVertexNormals(),v.rotateZ(_*Gt/3),v})),this.white=Et(new vt({color:14672612,roughness:.5}),{key:"white"})}surface(t,e,n){let i=t+(e.key||"");if(this.mats.has(i))return this.mats.get(i);let r=this.asphalt(t+(e.key||""),e,n);return this.mats.set(i,r),r}enter(t){this.c!==t&&(this.c=t,this.id=t.kind,this.road.c=t,this.road.half=t.half,this.roadMat=this.surface("real",t,t.kind))}here(t){this.road.map&&(this.now=this.road.prof(t),this.enter(this.now))}isCross(t){return this.road.map?this.road.xs.has(t):this.id==="city"&&(t%3+3)%3===1}asphalt(t,e,n){let i=e.cls?e.cls:n==="city"?3:n==="highway"?2:n==="track"?4:1,r=this.tx.as;return Et(new vt({map:r.map,normalMap:r.normalMap,normalScale:new j(.55,.55),roughness:.93,metalness:0,envMapIntensity:.9}),{rd:1,tun:1,road:1,key:"road"+t,define:`#define CLASS ${i}
${e.dirt?`#define DIRT
`:""}${n==="city"?`#define WALK
`:""}`,fHead:this.head,frag:Id(e),rough:"roughnessFactor=gRough;",normal:"normal=normalize(mix(normal,normalize(vNormal),clamp(gFlat*.94+uSnow*.5,0.,1.)));",out:`outgoingLight+=gRetro*headLight(vec3(0.,1.,0.),gV,1.,gA)*2.2;
{ if(uWet>0.){ // \uC816\uC740 \uB178\uBA74\uC5D0 \uBE44\uCE58\uB294 \uBD88\uBE5B
 vec3 R=reflect(-gV,mix(gN,vec3(0.,1.,0.),.9)); for(int i=0;i<4;i++){ vec4 P=uLampP[i]; if(P.w<=0.) continue; vec3 L=normalize(P.xyz-vWp); float m=pow(max(dot(normalize(vec3(R.x,R.y*.22,R.z)),normalize(vec3(L.x,L.y*.22,L.z))),0.),900.); outgoingLight+=uLampC*m*(.25+gFlat)*2.2*(1.-gRough); } } }`})}start(t,e,n){this.clear(),this.spin.length=0;for(let o of this.mats.values())o.dispose();this.mats.clear(),this.landMat&&this.landMat.dispose(),this.road=n?new qs(n):new Ys(t,e);let i=t,r=this.c=this.now=this.road.c;if(t=this.id=n?r.kind:this.road.id,this.roadMat=this.surface(n?"real":i,r,t),this.landMat=Et(new vt({map:this.tx.gr.map,normalMap:this.tx.gr.normalMap,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.7}),{rd:1,ground:1,key:"land",frag:"diffuseColor.rgb*=4.4; { float b=ns(vWp.xz*.35)*.5+ns(vWp.xz*1.7)*.3+ns(vWp.xz*.06)*.4; diffuseColor.rgb*=.62+b*.72; } diffuseColor.rgb*=1.-uWet*.3; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.83,.88),uSnowy*smoothstep(.45,.8,normalize(vWn).y)*.95);"}),this.bMat||(this.bMat=Et(new vt({color:16777215,roughness:.9,metalness:0}),{key:"bld",vHead:"attribute vec4 iB; varying vec4 vBi; varying vec3 vBp,vBn;",vert:"vBi=iB; vBp=position*vec3(iB.x,iB.y,iB.z); vBn=normal;",uniforms:{uB:this.uB,uNum:{value:this.digits()}},fHead:this.head+"varying vec4 vBi; varying vec3 vBp,vBn; uniform vec3 uB; uniform sampler2D uNum;",frag:Pd,rough:"roughnessFactor=gRough;",emis:"totalEmissiveRadiance+=gEm;"})),!this.sea){this.seaMat=new ke({uniforms:{...Mt,hor:{value:new ot},top:{value:new ot},sunC:{value:new ot},deepC:{value:new ot}},vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vW; uniform float uTime,uWet; uniform vec3 hor,top,sunC,deepC; uniform vec3 uFogA,uFogS,uSun; uniform float uFogD;
          vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
          float h1(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
          float wv(vec2 p){ float t=uTime*.7; return n2(p*.09+t*.12)*1.2+n2(p*.31+vec2(t*.3,-t*.2))*.5+n2(p*.95-t*.5)*.22+n2(p*2.7+t)*.08; }
          void main(){ vec3 v=cameraPosition-vW; float d=length(v); v/=d; float e=.35+d*.004; vec2 p=mod(vW.xz,4096.); float a=wv(p),b=wv(p+vec2(e,0.)),c=wv(p+vec2(0.,e)); float k=1.1/(1.+d*.006); vec3 n=normalize(vec3((a-b)/e*k,1.,(a-c)/e*k));
            float fr=.02+.98*pow(1.-max(dot(n,v),0.),5.); vec3 r=reflect(-v,n); r.y=abs(r.y); vec3 sky=mix(hor,top,smoothstep(0.,.55,r.y)); vec3 deep=mix(deepC,top*.12,.3)*(hor.g*1.6+.05);
            vec3 col=mix(deep,sky,fr); float s=max(dot(r,uSun),0.); col+=sunC*(pow(s,420.)*9.+pow(s,60.)*.5)*(1.-uWet); float ff=1.-exp(-pow(d*uFogD*.8,1.35)); col=mix(col,fogColor(-v),ff); gl_FragColor=vec4(col,1.);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`});let o=new ne(1,1);o.rotateX(-Math.PI/2),this.sea=new lt(o,this.seaMat),this.sea.scale.set(9e3,1,9e3),this.sea.position.y=0,this.sea.frustumCulled=!1,this.scene.add(this.sea)}this.sea.visible=t==="coast"||!!r.sea,this.seaMat.uniforms.deepC.value.setRGB(...r.deep||[.012,.06,.075]),this.ahead=t==="highway"||t==="bridge"?1150:t==="pass"?760:t==="forest"?480:t==="city"&&!n?720:960,this.behind=140,this.far&&(this.ahead=Math.min(this.ahead,this.far))}light(t,e){let n=t.night,i=e==="night"?1:n,r=this.id==="city"||this.c.lamp>0;if(Mt.uLamp.value.set(this.c.lamp||32,this.road.half+this.c.shoulder-.6+0,8.6,r?e==="night"?36:n>.25?13:0:0),this.uB.value.set(e==="night"?1:n*.9,e==="night"?1.35:n*1.6,e==="night"?1.25:.3+n),this.pointMat.uniforms.gain.value=e==="night"?1:n>.25?.75:0,this.sea.visible){let o=this.seaMat.uniforms;o.hor.value.copy(t.u.hor.value),o.top.value.copy(t.u.mid.value),o.sunC.value.copy(t.u.sunC.value).multiplyScalar(t.over?0:e==="night"?.5:1)}}clear(){for(let[,t]of this.chunks)this.drop(t);this.chunks.clear(),this.job=null}drop(t){this.root.remove(t.g),t.spin&&(this.spin=this.spin.filter(e=>!t.spin.includes(e))),t.g.traverse(e=>{if(e.isInstancedMesh&&e.geometry.userData.part){let n=e.geometry;n.index=null;for(let i in n.attributes)n.attributes[i].isInstancedBufferAttribute||delete n.attributes[i];n.dispose()}e.userData.own&&e.geometry&&e.geometry.dispose(),e.userData.mat&&(e.material.map&&e.material.map.dispose(),e.material.dispose()),e.isInstancedMesh&&e.dispose()})}update(t,e=3){let n=Math.max(0,Math.floor((t-this.behind)/ht)),i=Math.floor((t+this.ahead)/ht);for(let[o,a]of this.chunks)(o<n||o>i+1)&&(this.drop(a),this.chunks.delete(o));let r=performance.now();for(;performance.now()-r<e;){if(!this.job){let o=-1;for(let l=n;l<=i;l++)if(!this.chunks.has(l)){o=l;break}if(o<0)return!0;let a={k:o,g:new Pt,pts:[],sig:null};if(this.road.map&&o>=this.road.map.p.length)return!0;this.chunks.set(o,a),this.job=this.build(a),this.jobK=o}this.road.map&&this.enter(this.road.prof(this.jobK*ht+1)),this.job.next().done&&(this.job=null),this.road.map&&this.enter(this.now)}return!1}surf(t,e,n=this._o||(this._o={})){this.road.at(t,n);let i=this.road.map?this.road.prof(t):null,r=i?z(n.k*5*N(1,.08,this.road.cityW(t)),-.04,.04):this.c.lanes>1?z(n.k*14,-.05,.05):z(n.k*1.6,-.055,.055),o=n.y-e*r;return(i?i.kind==="city"&&Math.abs(e)>this.road.edge(t):this.id==="city"&&Math.abs(e)>this.road.half+this.c.shoulder)&&(o+=.15),n.sy=o,n.bank=r,n}tunM(t){this.tuns||(this.tuns=new Map);let e=t.toFixed(1);return this.tunMat=this.tuns.get(e),this.tunMat||this.tuns.set(e,this.tunMat=Et(new vt({color:12104356,roughness:.75,side:$t}),{rd:1,tun:1,key:"tunnel"+e,uniforms:{},fHead:"vec3 gEm=vec3(0.);",frag:"float h=vRd.z,s=vRd.y; float jt=smoothstep(.02,.0,abs(fract(s/6.)-.5)-.485); diffuseColor.rgb*=.8+.25*ns(vec2(s*.4,h)); diffuseColor.rgb*=1.-.35*(1.-smoothstep(.0,.03,abs(fract(s/6.)))); if(h<2.6) diffuseColor.rgb=mix(vec3(.62,.62,.58),vec3(.5,.52,.5),step(.5,fract(h*1.2)))*(.85+.2*ns(vec2(s*.7,h*3.))); float strip=smoothstep(.16,.10,abs(h-TH))*step(fract(s/6.),.62); gEm=strip*uTunC*9.; { float g=exp(-abs(h-TH)*1.2)*(.5+.5*smoothstep(.62,.0,abs(fract(s/6.)-.31))); diffuseColor.rgb*=.55+g*1.5; }",emis:"totalEmissiveRadiance+=gEm;",define:`#define TH ${(t*.86).toFixed(2)}`})),this.tunMat}wallM(){return this.wallMat||(this.wallMat=Et(new vt({color:16777215,roughness:.4,metalness:.1,side:$t,transparent:!0}),{rd:1,key:"nw",fHead:"float gA2=1.;",frag:"float pz=fract(vRd.y/4.); float h=vRd.z; float fr=step(pz,.03)+step(.97,pz)+step(abs(h-2.),.06)+step(4.5,h); if(h<2.){ diffuseColor.rgb=mix(vec3(.17,.27,.25),vec3(.3,.42,.38),step(.5,fract(h*4.))); } else { diffuseColor.rgb=vec3(.42,.52,.54); diffuseColor.a=.34; } if(fr>0.){ diffuseColor.rgb=vec3(.42,.44,.45); diffuseColor.a=1.; }"})),this.wallMat}stoneM(){return this.stoneMat||(this.stoneMat=Et(new vt({color:16777215,roughness:.95,map:this.tx.gr.map}),{rd:1,key:"stone",frag:"vec2 q=vRd.yz*vec2(2.6,3.4); q.x+=floor(q.y)*.5+ns(vRd.yz*3.)*.7; vec2 f=fract(q); float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y)); float t=nh(floor(q)); diffuseColor.rgb=mix(vec3(.045,.045,.048),vec3(.13,.125,.12),t)*(.5+diffuseColor.g*2.2)*smoothstep(.0,.16,e+.03); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.83,.88),uSnow*step(.8,normalize(vWn).y));"})),this.stoneMat}samples(){let t=new Pt,e=this.road.map,n=this.id,i=h=>Math.min(5.6+((e?h.half:this.road.half)+h.shoulder+.9)*.12,7.6),r=(h={})=>{let u=new ne(.004,.004),d=4,f=(p,m)=>new Float32Array(d*p).fill(m);return u.setAttribute("aRd",new Ft(f(4,0),4)),h.c&&u.setAttribute("color",new Ft(f(3,.1),3)),h.i&&(u.setAttribute("iRd",new Ge(new Float32Array(4),4)),u.setAttribute("iB",new Ge(new Float32Array([1,1,1,.5]),4))),u},o=[this.steel,this.conc,this.sign],a=[[this.fol,1],[this.trunk,1],[this.prop,1]],l=e?[...new Set(e.p)].map(h=>this.road.prof(e.p.indexOf(h)*ht+1)):[this.c];for(let h of l)o.push(this.surface(e?"real":h.id,h,h.kind||n));if((e||n!=="pass"&&n!=="forest"&&n!=="desert")&&(o.push(this.shop),a.push([this.bMat,0])),e||["coast","highway","pass"].includes(n))for(let h of new Set(l.map(i)))o.push(this.tunM(h));if((e||n==="highway"||n==="express")&&o.push(this.wallM()),n==="field"&&o.push(this.stoneM(),this.white),e){let h=this.kit();o.push(h.f,h.g,h.lt,h.gd)}let c=h=>{h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,t.add(h)};for(let h of o)c(new lt(r(),h));if(e||n==="city"){let h=r();h.setAttribute("aC",new Ft(new Float32Array(16),4)),t.add(new ln(h,this.sigMat))}c(new lt(r({c:1}),this.landMat)),e&&e.w.length&&c(new lt(r(),this.seaMat));for(let[h,u]of a){let d=new an(r({i:1}),h,1);d.setMatrixAt(0,new Cd),u&&d.setColorAt(0,Vc.setRGB(1,1,1)),c(d)}return t}add(t,e,n,i={}){let r=new lt(e,n);return r.userData.own=!0,r.castShadow=!!i.cast,r.receiveShadow=i.recv!==!1,r.position.copy(t.o),t.g.add(r),r}inst(t,e,n,i,r={}){if(!i.length)return;let o=new an(e,n,i.length),a=this.dummy,l=new Float32Array(i.length*4),c=r.b?new Float32Array(i.length*4):null;i.forEach((u,d)=>{a.position.set(u.x-t.o.x,u.y-t.o.y,u.z-t.o.z),a.rotation.set(u.rx||0,u.ry||0,u.rz||0,"YXZ"),u.sc?a.scale.set(u.sc[0],u.sc[1],u.sc[2]):a.scale.setScalar(u.s||1),a.updateMatrix(),o.setMatrixAt(d,a.matrix),u.c&&o.setColorAt(d,Vc.setRGB(u.c[0],u.c[1],u.c[2])),l.set([u.d||0,u.ls||0,u.h||0,u.t||0],d*4),c&&c.set(u.b,d*4)});let h=new xt;h.userData.part=1,h.index=e.index;for(let u in e.attributes)h.setAttribute(u,e.attributes[u]);if(h.setAttribute("iRd",new Ge(l,4)),c)for(let u=0;u<c.length;u++)c[u]=u%4===3?Math.round(c[u]*1024)/1024:Math.round(c[u]*32)/32;return c&&h.setAttribute("iB",new Ge(c,4)),o.geometry=h,o.position.copy(t.o),o.castShadow=!!r.cast,o.receiveShadow=r.recv!==!1,t.g.add(o),o}*build(t){let e=this.road,n=this.c,i=this.id,r=t.k*ht,o=ht/gt,a=te(t.k*7717+31+i.length*97),l=e.half,c=l+n.shoulder,h=i==="city";e.ensure(r+ht*3);let u=r/gt;t.o=new Ye(e.X[u],e.Y[u],e.Z[u]),t.s0=r;let d=t.o,f=b=>e.zone(b,"tunnel")?1:0,p=h&&this.isCross(t.k),m=!!e.map;t.cross=p;let y=[];for(let b=0;b<=o;b++){let g=this.surf(r+b*gt,0,{});g.ct=Math.cos(g.th),g.st=Math.sin(g.th),g.t=f(r+b*gt),g.e=m?e.edge(r+b*gt):c,y.push(g)}let w=(b,g,T)=>{let M=y[b];return M.e!==c&&(g=Math.abs(g)<=c?g*M.e/c:g+Math.sign(g)*(M.e-c)),[M.x+M.ct*g-d.x,M.y-g*M.bank+T-d.y,M.z+M.st*g-d.z]},_=(b,g,T,M,E,A,R=0,C=0,I=o,k=.5)=>{let D,F;for(let U=C;U<=I;U++){let O=y[U],V=w(U,g,T),X=w(U,M,E),q=O.ct*A[0],dt=O.st*A[0],zt=A[1],pt=U*gt,mt=R==="nt"?0:O.t,Z=typeof R=="number"?R:0,Ct=b.v(...V,q,zt,dt,(g+T)*k,pt*k,[g,pt,Z||T,mt]),Xt=b.v(...X,q,zt,dt,(M+E)*k,pt*k,[M,pt,Z||E,mt]);U>C&&b.q(D,F,Ct,Xt),D=Ct,F=Xt}},v=new _e,x=p?-.02:-1e-4,S=n.lanes>1?[-c,-l,-l/2,0,l/2,l,c]:[-c,-l,0,l,c];for(let b=0;b<S.length-1;b++)_(v,S[b],0,S[b+1],0,[0,1],x);if(h){let b=p?[[0,19],[29,o]]:[[0,o]];for(let[g,T]of b)for(let M of[-1,1]){let E=(A,R,C,I,k)=>M>0?_(v,A,R,C,I,k,x,g,T):_(v,-C,I,-A,R,[-k[0],k[1]],x,g,T);E(c,0,c+.02,.15,[-1,.3]),E(c+.02,.15,c+is,.17,[0,1]),m?E(c+is,.17,c+is+.4,-.6,[.7,.7]):E(c+is,.17,c+90,.1,[0,1])}if(p)for(let g of[-1,1]){let T=m?[c,c+8,c+22,c+44]:[c,c+30,c+70,c+170];for(let M=0;M<3;M++){let E=v.p.length/3;for(let[A,R]of[[38,19],[58,29]])for(let C of[T[M],T[M+1]]){let I=w(R,g*C,0);v.v(...I,0,1,0,C*.25,A*.25,[g*C,A,.02,0])}g>0?v.q(E,E+1,E+2,E+3):v.q(E+1,E,E+3,E+2)}}}else _(v,c,0,c+1.1,-.9,[.6,.8],x),_(v,-c-1.1,-.9,-c,0,[-.6,.8],x);if(this.add(t,v.make(),this.roadMat),yield,!h||m){let b=[0,3,6,9,12,16,20,25,31,38,47,58,72,90,115,150,200,270,370,520],g=[...b.slice(1).map(F=>-F).reverse(),...b],T=new _e,M=n.lanes>1?4:2,E=o/M,A=c+(h?9:5),R=g.length,C=[],I=[],k=Math.cos(1.2);for(let F=0;F<=E;F++){let U=u+F*M,O=e.X[U],V=e.Z[U];for(let X=0;X<R;X++){let q=O+g[X]*N(1,1.6,z(Math.abs(e.T[U]),0,1)),dt=e.height(q,V,U);C.push([q,dt,V])}F%6===5&&(yield)}let D=(F,U)=>C[z(F,0,E)*R+z(U,0,R-1)];for(let F=0;F<=E;F++)for(let U=0;U<R;U++){let O=D(F,U),V=D(F,U-1),X=D(F,U+1),q=D(F-1,U),dt=D(F+1,U),zt=new Ye(X[0]-V[0],X[1]-V[1],X[2]-V[2]),pt=new Ye(dt[0]-q[0],dt[1]-q[1],dt[2]-q[2]),mt=zt.cross(pt).normalize();mt.y<0&&mt.negate();let Z=g[U]*Math.max(Math.cos(e.T[u+F*M]),.35);T.v(O[0]-d.x,O[1]-d.y,O[2]-d.z,mt.x,mt.y,mt.z,(O[0]-d.x)*.42,(O[2]-d.z)*.42,[Z,F*M*gt,0,0],this.landColor(O,mt.y,Math.abs(g[U])-c,g[U],t.k))}for(let F=0;F<E;F++)for(let U=0;U<R-1;U++){let O=F*R+U,V=r+F*M*gt,X=V+M*gt;Math.abs(g[U])<A+7&&Math.abs(g[U+1])<A+7&&(f(V)!==f(X)||e.zones.some(dt=>dt.type==="tunnel"&&(dt.s0>=V-4&&dt.s0<=X+2||dt.s1>=V-2&&dt.s1<=X+4)))||T.i.push(O,O+1,O+R,O+1,O+R+1,O+R)}this.add(t,T.make(),this.landMat),yield}if(this.rails(t,y,w,_,r,o,c,l),yield,m?(yield*this.real(t,a,y,w,r,c,p),yield*this.plants(t,a,r,c)):i==="express"?yield*this.skyline(t,a,r,c):h?yield*this.town(t,a,y,w,r,c,p):yield*this.plants(t,a,r,c),this.furniture(t,a,y,w,r,c,l,p),t.pts.length){let b=new xt;b.setAttribute("position",new at(t.pts.flatMap(T=>T.slice(0,3)),3)),b.setAttribute("aC",new at(t.pts.flatMap(T=>T.slice(3,7)),4));let g=new ln(b,this.pointMat);g.userData.own=!0,g.position.copy(d),g.renderOrder=5,t.g.add(g),t.points=g}if(t.sp&&t.sp.length){let b=new xt;b.setAttribute("position",new at(t.sp.flat(),3)),b.setAttribute("aC",new at(new Float32Array(t.sp.length*4),4));let g=new ln(b,this.sigMat);g.userData.own=!0,g.position.copy(d),g.renderOrder=4,t.g.add(g),t.sigs=g,this.lampsOf(t,this.signal(t.k,Mt.uTime.value||0))}this.root.add(t.g),t.ready=!0}landColor(t,e,n,i=0,r=0){let o=ce(t[0]*.03,t[2]*.03,3),a=this.id,l=t[1],c,h=[.3,.275,.24];if(a==="pass")c=o>0?[.3,.2,.07]:[.22,.19,.07],h=[.27,.25,.23];else if(a==="coast")c=[.17+o*.08,.2+o*.04,.065];else if(a==="forest")c=o>.05?[.13,.125,.045]:[.17,.125,.07];else if(a==="track")c=[.16,.2,.07];else if(a==="desert"){c=[.4+o*.1,.225+o*.05,.115];let d=l*.23+o*1.6,f=d-Math.floor(d),p=Jn(Math.floor(d),3);h=p<.25?[.5,.33,.21]:p<.6?[.4,.165,.085]:p<.85?[.31,.115,.065]:[.46,.22,.12],h=h.map(m=>m*(.82+.3*f))}else if(a==="field"){c=[.15+o*.06,.21+o*.04,.06];let d=ce(t[0]*.012+5,t[2]*.012,2);n>3&&n<90&&d>-.12?c=[.62,.47,.03]:n<90&&d<-.3&&(c=[.16,.115,.075]),h=[.1,.1,.1]}else a==="country"?(c=[.16+o*.06,.22+o*.03,.07],n<9&&(c=[.3+o*.1,.24,.17])):a==="express"?c=[.13,.135,.13]:a==="bridge"?c=[.12+o*.05,.19,.06]:c=[.17+o*.07,.19+o*.03,.07];if(n<1.6&&(c=c.map((d,f)=>N([.27,.23,.17][f],d,K(0,1.6,n)))),this.road.map){let d=this.road.side(r,i),f=ce(t[0]*.016,t[2]*.016,2);h=d==="b"?[.17,.18,.1]:[.24,.21,.17],c=d==="b"?f>.12?[.15,.17,.07]:[.185+o*.05,.18+o*.05,.165]:d==="a"?f>.05?[.24,.26,.08]:f>-.12?[.17,.235,.06]:[.25,.185,.11]:d==="f"?[.12,.14,.05]:[.15+o*.05,.21,.065]}this.c.snowy&&(c=[.34,.33,.31],h=[.2,.205,.22]);let u=1-K(.62,.8,e+o*.12);return c=c.map((d,f)=>N(d,h[f]*(.9+o*.5),u)),(a==="coast"||this.c.sea)&&l<3.5&&(c=c.map((d,f)=>N([.36,.32,.25][f],d,K(1,3.5,l)))),c.map(d=>Math.max(d,.01))}rails(t,e,n,i,r,o,a,l){let c=this.road,h=this.id,u=new _e,d=new _e,f=[],p=x=>c.map&&c.prof(x*ht+1).kind==="city",m=p(t.k-1)?9:0,y=p(t.k+1)?o-9:o,w=[],_=(x,S)=>{let b=r+x*gt,g=e[x];if(c.zone(b,"tunnel")||h!=="city"&&(x<m||x>y))return!1;if(c.zone(b,"bridge"))return h==="city"?!1:"b";if(this.c.rails)return"b";if(h==="coast")return S>0;if(h==="highway"||h==="ramp")return!0;if(h==="pass"){let T=a+14,M=g.x+g.ct*T*S,E=g.z+g.st*T*S;return c.height(M,E,c.index(E))<g.y-2.5}return!1};if(h==="city"||h==="forest"||h==="track")return;h==="field"&&this.stone(t,n,i,o,a);for(let x of[-1,1]){let S=-1,b=null,g=T=>{if(S<0||T<=S)return;let M=x*(a-.18);if(b==="b"){let E=h==="bridge"?.42:.75;for(let[A,R,C,I,k]of[[0,0,.06,E,[-1,.2]],[.06,E,.36,E,[0,1]],[.36,E,.36,-1.3,[1,0]]])i(d,M+x*A,R,M+x*C,I,[k[0]*x,k[1]],0,S,T);for(let A of h==="bridge"?[.62,.84,1.06]:[.95,1.2])i(u,M+x*.2,A,M+x*.2,A+.07,[-x,0],0,S,T)}else{let E=[[.1,.82],[0,.76],[0,.68],[.08,.62],[0,.56],[0,.48],[.1,.42]];for(let A=0;A<6;A++)i(u,M+x*E[A][0],E[A][1],M+x*E[A+1][0],E[A+1][1],[-x*.9,A%3===0?.5:A%3===2?-.4:0],0,S,T);for(let A=S;A<=T;A+=2){let R=n(A,M+x*.17,-.3);f.push({x:R[0]+t.o.x,y:R[1]+t.o.y,z:R[2]+t.o.z,sc:[.13,1.1,.13],c:[.55,.57,.58],d:M,ls:A*gt})}}S=-1};for(let T=0;T<=o;T++){let M=_(T,x);M!==(S<0?!1:b)&&(g(T),M&&(S=T,b=M))}g(o)}if(h==="highway"||this.c.rails){for(let S of[-1,1])for(let[b,g,T,M,E]of[[.32,0,.12,.35,[1,.5]],[.12,.35,.08,1.05,[1,.1]],[.08,1.05,0,1.05,[0,1]]])i(d,S*b,g,S*T,M,[E[0]*S,E[1]],0,m,y);for(let[S,b]of[[m,1],[y,-1]])if(S!==0&&S!==o)for(let g of[0,a-.02,-a+.02])for(let T=0;T<3;T++){let M=n(S,g,.5-T*.04),E=-b*(.5+T*.86);w.push({x:M[0]+t.o.x+Math.sin(e[S].th)*E,y:M[1]+t.o.y,z:M[2]+t.o.z-Math.cos(e[S].th)*E,sc:[.72-T*.1,.96-T*.08,.8],ry:-e[S].th,c:T%2?[.04,.04,.045]:[.82,.55,.04],d:g,ls:S*gt})}this.inst(t,this.g.box,this.prop,w,{cast:!0});let x=Re(t.k*.21,8.8);if((c.map?c.side(t.k,1)==="b"&&!c.clear(t.k):x>.12)&&h!=="bridge"&&!c.zone(r,"tunnel")&&!c.zone(r+ht,"tunnel")&&!c.zone(r+48,"tunnel")&&!c.zone(r+48,"bridge")){let S=new _e;for(let[b,g]of[[0,2],[2,4.6]])i(S,a+.35,b,a+.35,g,[-1,0],0,m,y);this.wallM(),this.add(t,S.make(),this.wallMat,{cast:!0})}}u.empty||this.add(t,u.make(),this.steel,{cast:!0}),d.empty||this.add(t,d.make(),this.conc,{cast:!0}),this.inst(t,this.g.box,this.prop,f,{cast:!0});for(let x of c.zones){if(x.type!=="tunnel"||x.s1<r||x.s0>r+ht)continue;let S=Math.max(0,Math.ceil((x.s0-r)/gt)),b=Math.min(o,Math.floor((x.s1-r)/gt)),g=a+.9,T=Math.min(5.6+g*.12,7.6),M=16;if(b>S){let E=new _e;for(let A=0;A<M;A++){let R=V=>{let X=Math.PI*(V/M);return[Math.cos(X)*g,V===0||V===M?-.9:Math.pow(Math.sin(X),.62)*T-.05]},[C,I]=R(A),[k,D]=R(A+1),F=Math.hypot(k-C,D-I),U,O;for(let V=S;V<=b;V+=1){let X=n(V,C,I+C*e[V].bank),q=n(V,k,D+k*e[V].bank),dt=(D-I)/F,zt=-(k-C)/F,pt=-1,mt=[e[V].ct*dt*pt,-zt*pt*-1,e[V].st*dt*pt],Z=E.v(...X,mt[0],mt[1],mt[2],A/M,V*gt/6,[C,V*gt,I,1]),Ct=E.v(...q,mt[0],mt[1],mt[2],(A+1)/M,V*gt/6,[k,V*gt,D,1]);V>S&&E.q(U,O,Z,Ct),U=Z,O=Ct}}this.tunM(T),this.tunMat.userData.th=T,this.add(t,E.make(),this.tunMat,{recv:!1})}for(let[E,A]of[[x.s0,-1],[x.s1,1]])if(E>=r&&E<r+ht){let R=this.surf(E,0,{}),C=new pi,I=g+9,k=T+6.5;C.moveTo(-I,-4),C.lineTo(I,-4),C.lineTo(I,k-2.5),C.lineTo(I-4,k),C.lineTo(-I+4,k),C.lineTo(-I,k-2.5),C.closePath();let D=new di;for(let q=0;q<=24;q++){let dt=Math.PI*q/24;D.lineTo(Math.cos(dt)*g,Math.pow(Math.sin(dt),.62)*T)}D.lineTo(-g,-3),D.lineTo(g,-3),C.holes.push(D);let F=new Yi(C,{depth:1.1,bevelEnabled:!1,curveSegments:8}),U=F.attributes.position.count,O=new Float32Array(U*4);for(let q=0;q<U;q++)O.set([F.attributes.position.getX(q),E-r,F.attributes.position.getY(q),0],q*4);F.setAttribute("aRd",new Ft(O,4));let V=F.attributes.uv;for(let q=0;q<V.count;q++)V.setXY(q,V.getX(q)*.2,V.getY(q)*.2);let X=new lt(F,this.conc);X.userData.own=!0,X.castShadow=X.receiveShadow=!0,X.position.set(R.x+(A<0,0),R.y,R.z),X.rotation.y=-R.th,X.position.x-=Math.sin(R.th)*(A<0?0:-1.1)*-1*0,t.g.add(X)}}let v=[];for(let x=0;x<o;x+=16){let S=r+x*gt;if((this.c.rails?1:c.zoneW(S,"bridge",20))>.4)for(let g of h==="highway"||this.c.rails?[-1,1]:[0]){let T=n(x,g*l*.55,-46);v.push({x:T[0]+t.o.x,y:T[1]+t.o.y,z:T[2]+t.o.z,sc:[h==="highway"||this.c.rails?3.4:3,45,2],ry:-e[x].th,c:[.5,.49,.47]})}}this.inst(t,this.g.box,this.prop,v,{cast:!0})}*plants(t,e,n,i){let r=this.road,o=this.id,a={broad:[],broad2:[],pine:[],con:[],farB:[],farC:[],grass:[],reed:[],bush:[],bare:[]},l=[],c={},h=(_,v,x,S,b)=>{if(t.lots&&t.lots.some(A=>Math.abs(v-n-A[0])<A[2]/2+2&&Math.abs(x-A[1])<A[3]/2+2))return null;r.pos(v,x,c);let g=r.index(c.z),T=r.height(c.x,c.z,g),M=1e9;for(let A=Math.max(0,g-40);A<g+40;A+=2){let R=c.x-r.X[A],C=c.z-r.Z[A];M=Math.min(M,R*R+C*C)}if(Math.sqrt(M)<i+(_==="grass"?.15:_==="bush"||_==="reed"?.9:2)||(o==="coast"||this.c.sea)&&T<2.5||r.zone(v,"tunnel")&&Math.abs(x)<i+14||r.zoneW(v,"bridge",10)>.3&&Math.abs(x)<i+4)return null;let E={x:c.x,y:T-.08,z:c.z,s:S,ry:e()*Gt,c:b,d:x,ls:v-n};return a[_].push(E),E},u={coast:{n:150,near:12,k:["pine","broad","pine"],far:["farB","farC"]},pass:{n:400,near:26,k:["broad","broad2","con"],far:["farB","farB","farC"]},highway:{n:150,near:5,k:["broad","pine"],far:["farB","farC","farB"]},forest:{n:190,near:62,k:["con","broad2","con","broad"],far:["farC","farB"]},track:{n:14,near:0,k:["broad"],far:["farB","farC"]},desert:{n:0,near:0,k:["broad"],far:["farB"]},bridge:{n:60,near:0,k:["broad"],far:["farB","farC"]},country:{n:170,near:0,k:["broad"],far:["farB","farB","farC"]},field:{n:40,near:3,k:["pine"],far:["farB"]}}[o]||{n:0,near:0,k:["broad","pine","broad2"],far:["farB","farC","farB"]},d=this.c.snowy,f=r.map,p=()=>e.sign(),m=1;if(f){let _={f:1,p:.6,a:.22,b:.1,w:0},v=_[r.side(t.k,-1)],x=r.clear(t.k)?0:_[r.side(t.k,1)],S=o==="city";Object.assign(u,{k:["broad","pine","broad2"],far:["farB","farC","farB"],n:Math.round(150*(v+x)),near:Math.round((S?9:14)*(v+x))}),m=v+x,p=()=>e()*(v+x)<v?-1:1}d&&Object.assign(u,{k:["con"],far:["farC"],n:330,near:34});let y=()=>{let _=e();if(o==="country"&&_<.35){let x=.85+e()*.3;return[2.3*x,1.15*x,1.6*x]}if(o==="pass")return _<.3?[1.5,.62,.22]:_<.52?[1.55,1,.25]:_<.7?[1.3,.42,.2]:_<.85?[1.05,.85,.35]:[.8,.85,.5];let v=.72+e()*.4;return o==="forest"?[v*.75,v*.92,v*.6]:[v*.88,v,v*.68]},w=_=>{let v=.7+e()*.35;return _==="pine"?[v*.85,v,v*.7]:[v*.72,v*.92,v*.72]};for(let _=0;_<u.near;_++){let v=e.pick(u.k),x=p(),S=n+e()*ht,b=x*(i+(o==="forest"?2:f&&o==="city"?6.5:3.2)+Math.pow(e(),1.4)*(o==="highway"?30:22)),g=h(v,S,b,.8+e()*.6,v==="pine"||v==="con"?w(v):y());g&&l.push({...g,sc:[g.s*1,g.s*(v==="pine"?1.25:v==="con"?1.5:1),g.s],s:void 0,c:v==="pine"?[1.35,.85,.6]:[.9,.9,.9]}),_%16===15&&(yield)}for(let _=0;_<u.n;_++){let v=e.pick(u.far),x=p(),S=e(),b=22+S*S*(o==="track"?340:190);o==="track"&&b<150||(h(v,n+e()*ht,x*(i+b),.85+e()*.7,(v==="farC"?w(v):y()).map(g=>g*.7)),_%20===19&&(yield))}if((o==="desert"||o==="field"||o==="country")&&(yield*this.special(t,e,n,i,h,l,a)),o!=="track"&&o!=="bridge"&&!d&&!(f&&o==="city")){let _=o==="pass"?[1.35,1,.5]:o==="coast"?[.95,1,.5]:o==="desert"?[1.5,1.05,.5]:[.75,.95,.42],v=o==="highway"?90:o==="desert"?70:210;for(let x=0;x<v;x++){let S=.7+e()*.5;h("grass",n+e()*ht,e.sign()*(i+.3+Math.pow(e(),1.7)*9),.7+e()*1,_.map(b=>b*S)),x%30===29&&(yield)}for(let x=0;x<26;x++)h(o==="desert"?"bush":(o==="pass"||o==="coast")&&e()<.55?"reed":"bush",n+e()*ht,e.sign()*(i+1+e()*8),.6+e()*.7,o==="desert"?[1,.85,.5]:o==="pass"&&e()<.5?[1.3,.8,.35]:[.8,.95,.55])}for(let _ in a)this.inst(t,this.g[_],this.fol,a[_],{cast:_!=="grass"&&!_.startsWith("far"),recv:!0});if(this.inst(t,this.g.trunk,this.trunk,l,{cast:!0}),yield,o==="highway"&&!f&&Jn(t.k,5)>.55&&!r.zone(n+48,"tunnel")&&!r.zone(n,"tunnel")&&!r.zone(n+95,"tunnel")){let _=[],v=e.sign(),x=e.int(3,6),S=e.range(40,74);for(let b=0;b<x;b++){let g=n+e()*ht,T=v*(i+60+e()*120);r.pos(g,T,c);let M=r.height(c.x,c.z,r.index(c.z)),E=S*(.9+e()*.2);_.push({x:c.x,y:M-3,z:c.z,ry:e.pick([.3,.35,1.8]),sc:[34,E,12],b:[34,E,12,2+e()]})}this.inst(t,this.g.box,this.bMat,_,{b:1})}}*special(t,e,n,i,r,o,a){let l=this.road,c=this.id,h={},u=this.g,d=(f,p)=>(l.pos(f,p,h),{x:h.x,y:l.height(h.x,h.z,l.index(h.z)),z:h.z,d:p,ls:f-n});if(c==="desert"){let f=[],p=[];for(let m=0;m<15;m++){let y=d(n+e()*ht,e.sign()*(i+4+Math.pow(e(),1.5)*60)),w=.75+e()*.75,_=.85+e()*.3;y.y-l.at(y.ls+n,h).y>9||f.push({...y,y:y.y-.1,ry:e()*Gt,sc:[w,w*(.8+e()*.5),w],c:[.17*_,.235*_,.1*_],h:2})}for(let m=0;m<26;m++){let y=d(n+e()*ht,e.sign()*(i+1.6+Math.pow(e(),1.8)*46)),w=.25+Math.pow(e(),3)*2.6,_=.8+e()*.4;p.push({...y,y:y.y-w*.25,ry:e()*Gt,rx:e()*.6,sc:[w*(.8+e()*.7),w*(.6+e()*.5),w],c:[.4*_,.19*_,.1*_]})}this.inst(t,u.cactus,this.prop,f,{cast:!0}),this.inst(t,u.rock,this.prop,p,{cast:!0}),yield}else if(c==="country"){for(let p of[-1,1])for(let m=0;m<12;m++){let y=.86+e()*.28,w=r("broad",n+(m+.5+(e()-.5)*.3)*ht/12,p*(i+2.5+e()*.9),.86+e()*.26,[2.35*y,1.12*y,1.62*y]);w&&o.push({...w,sc:[w.s*1.1,w.s*.86,w.s*1.1],s:void 0,c:[.55,.45,.45]}),m%4===3&&(yield)}for(let p=0;p<26;p++){let m=.8+e()*.3;r("bush",n+e()*ht,e.sign()*(i+6+e()*26),.7+e()*.8,e()<.4?[2.2*m,1.75*m,.3*m]:[.75*m,.95*m,.5*m])}}else{let f=(m,y)=>ce(m*.012+5,y*.012,2),p=0;for(let m=0;m<1500&&p<620;m++){let y=e(),w=e.sign()*(i+1.5+y*y*44),_=n+e()*ht;if(l.pos(_,w,h),f(h.x,h.z)<-.1)continue;let v=.82+e()*.36;r("grass",_,w,1.35+e()*.7,[3.3*v,2.55*v,.22*v])&&p++,m%60===59&&(yield)}if(t.k%3===1){let m=-(i+70+e()*120),y=d(n+48,m),w=62+e()*14;this.inst(t,u.tower,this.prop,[{...y,y:y.y-1,sc:[1,w,1],c:[.86,.87,.88]}]);let _=new Pt;_.position.set(y.x,y.y-1+w,y.z),_.rotation.y=.5+e()*.5;let v=new lt(u.nacelle,this.white),x=new lt(u.blades,this.white);x.position.z=3.4,x.rotation.z=e()*Gt,_.add(v,x),t.g.add(_),(t.spin=t.spin||[]).push(x),this.spin.push(x)}}}stone(t,e,n,i,r){this.stoneM();let o=new _e;for(let a of[-1,1]){let l=a*(r+.75);n(o,l,-.7,l+a*.04,.62,[-a,.1]),n(o,l+a*.04,.62,l+a*.42,.62,[0,1]),n(o,l+a*.42,.62,l+a*.46,-.9,[a,.1])}this.add(t,o.make(),this.stoneMat,{cast:!0})}*real(t,e,n,i,r,o,a){let l=this.road,c=this.id,h=t.o,u=[],d=[],f=new _e,p={},m=l.B,y=c==="city";t.lots=[];let w=g=>{let T=g%4/4,M=1-(Math.floor(g/4)+1)/16;return[T+.002,M+.001,T+.248,M+.0615]},_=[];for(let g=l.bi[t.k]*7,T=l.bi[t.k+1]*7;g<T;g+=7)_.push([m[g]/4,m[g+1]/4,m[g+2]/4,m[g+3]/4,m[g+4]/4,m[g+5]/1e3,m[g+6]]);if(y){for(let g of[-1,1])if(l.side(t.k,g)==="b"&&!(g>0&&l.clear(t.k)))for(let T=e()*4;T<ht-8;){let M=e.range(9,17),E=e.range(9,14),A=T+M/2,R=g*(o+is+1+E/2+e()*1.5);T+=M+e.range(.6,3.5),!_.some(C=>Math.sign(C[1])===g&&Math.abs(C[0]-A)<(C[2]+M)/2+.8&&Math.abs(C[1])-C[3]/2<o+34)&&_.push([A,R,M,E,e.pick([6.6,7,10.1,10.6,13.7,17.2]),0,0])}}let v=!a&&y&&l.map.e?l.map.e.gs.find(g=>Math.floor(g[0]/ht)===t.k):null,x=v&&l.side(t.k,v[1])!=="w"?v[1]:0;x&&t.lots.push([48,x*(o+17),32,26]);let S=l.map.e?l.map.e.st.find(g=>Math.floor(g[0]/ht)===t.k):null,b=0;for(let[g,T,M,E,A,R,C]of _){let I=Math.sign(T);if(I>0&&l.clear(t.k)&&T-E/2<o+48||a&&Math.abs(g-48)<9+M/2&&Math.abs(T)<o+44||x===I&&Math.abs(g-48)<17+M/2&&Math.abs(T)-E/2<o+32||l.zone(r+g,"tunnel")&&Math.abs(T)-E/2<o+9)continue;l.pos(r+g,T,p);let k=l.height(p.x,p.z,l.index(p.z)),D=-(p.th+R),F=C===1?2+e()*.9:.02+e()*.96;if(t.lots.push([g,T,M,E]),C===3){d.push({x:p.x,y:k-.5,z:p.z,ry:D,sc:[E,3.6,M],c:[.72,.76,.78]});continue}u.push({x:p.x,y:k-1.6,z:p.z,ry:D,sc:[E,A+1.6,M],b:[E,A+1.6,M,F]}),A>9&&e()<.75&&d.push({x:p.x,y:k+A,z:p.z,ry:D,sc:[E*(C===1?.7:.35),C===1?3:2.5,C===1?Math.min(6,M*.3):M*.35],c:[.46,.46,.45]}),C!==1&&A<20&&e()<.35&&d.push({x:p.x+1.5,y:k+A,z:p.z+1,cyl:1,sc:[1.9,2,1.9],c:e()<.5?[.12,.3,.6]:[.8,.62,.1]});let U=Math.abs(T)-E/2-o;if(y&&U<17&&C===0&&A>5&&Math.abs(R)<.4){let O=l.shops(r+g-M/2-10,r+g+M/2+10,I),V=()=>{let Nt=0;for(let jt=0;jt<4&&(Nt=O.length&&e()<.8?O[e.int(0,O.length-1)]:e.int(0,29),Nt===9&&(Nt=[9,30,31,7][e.int(0,3)]),Nt===t.lastS);jt++);return t.lastS=Nt},X=Math.max(1,Math.round(M/6.5)),q=D+(I>0?-Math.PI/2:Math.PI/2),dt=Math.cos(q),zt=-Math.sin(q),pt=Math.sin(q),mt=Math.cos(q),Z=p.x+pt*(E/2+.14)-h.x,Ct=p.z+mt*(E/2+.14)-h.z,Xt=(Nt,jt,oe,ae,$,nt)=>{let rt=f.p.length/3;for(let[ut,ft]of[[-1,-1],[1,-1],[-1,1],[1,1]])f.v(Z+dt*(Nt+ut*oe/2),k+jt+ft*ae/2-h.y,Ct+zt*(Nt+ut*oe/2),pt,0,mt,ut<0?$[0]:$[2],ft<0?$[1]:$[3],[T,g,jt,nt]);f.q(rt,rt+1,rt+2,rt+3)};for(let Nt=0;Nt<X;Nt++)if(e()<.85){let jt=M/X-.5;Xt((Nt+.5)*M/X-M/2,3.5,jt,Math.min(jt/4,1.2),w(V()),e()<.85?1:.1)}A>12&&e()<.6&&Xt(0,A-1.7,Math.min(M*.7,9),Math.min(M*.7,9)/4,w(V()),1)}++b%5===0&&(yield)}if(this.inst(t,this.g.box,this.bMat,u,{b:1,cast:!0}),this.inst(t,this.g.box,this.prop,d.filter(g=>!g.cyl)),this.inst(t,this.g.cyl,this.prop,d.filter(g=>g.cyl)),f.empty||this.add(t,f.make(),this.shop),yield,y){let g=[],T=[];for(let M of[-1,1])for(let E=0;E<7;E++){let A=E*13.6+6;if(M>0&&l.clear(t.k)||a&&A>24&&A<72||x===M&&A>28&&A<68||S&&S[1]===M&&A<24||l.zone(r+A,"tunnel")||l.zone(r+A,"bridge"))continue;let R=i(Math.round(A/gt),M*(o+1.1),.1),C=.8+e()*.35,I=.6+e()*.16,k={x:R[0]+h.x,y:R[1]+h.y,z:R[2]+h.z,s:I,ry:e()*Gt,c:e()<.16?[1.12*C,.92*C,.26*C]:[.5*C,.62*C,.34*C],d:M*(o+1),ls:A,h:4};g.push(k),T.push({...k,s:void 0,sc:[I,I,I],h:1.5,c:[.9,.9,.9]})}this.inst(t,this.g.broad2,this.fol,g,{cast:!0}),this.inst(t,this.g.trunk,this.trunk,T,{cast:!0})}if(l.wet.has(t.k)){let g=n[24],T=new ne(1300,ht+60);T.rotateX(-Math.PI/2);let M=new lt(T,this.seaMat);M.userData.own=!0,M.position.set(g.x,g.y-9.2,g.z),M.rotation.y=-g.th,t.g.add(M)}t.k===l.map.p.length-2&&l.map.goal&&this.goal(t,n,o,l.map.goal)}goal(t,e,n,i){let r=e[34],o=n+19,a=new Pt,l=(d,f={})=>Et(new vt({color:d,roughness:.7,...f}),{key:"goal"}),c=(d,f,p,m,y,w,_)=>{let v=new lt(new re(d,f,p),_);return v.position.set(m,y+f/2,w),v.castShadow=v.receiveShadow=!0,v.userData.own=!0,a.add(v),v};a.position.set(r.x+r.ct*o,r.y-.1,r.z+r.st*o),a.rotation.y=-r.th-Math.PI/2;let h=l("#ece8df"),u=l("#23282c",{roughness:.15});if(i==="church"){c(22,9,16,0,0,-2,h);let d=new pi;d.moveTo(-11.6,0),d.lineTo(0,6.4),d.lineTo(11.6,0),d.closePath();let f=new lt(new Yi(d,{depth:17,bevelEnabled:!1}),l("#7b8790"));f.position.set(0,9,-10.5),f.castShadow=!0,f.userData.own=!0,a.add(f),c(5,19,5,-8.5,0,7,h);let p=l("#fff6df",{emissive:"#ffdca0",emissiveIntensity:1.6});c(.4,4,.4,-8.5,19,7,p),c(2.4,.4,.4,-8.5,21.4,7,p);let m=l("#3a3f42",{roughness:.2,emissive:"#ffca85",emissiveIntensity:.42});for(let y=0;y<4;y++)c(1.5,5,.2,-2+y*3.2,1.6,6.05,m);c(4,3.4,.3,2.8,0,6.1,u)}else{c(20,4.6,12,0,0,0,l("#d9d2c4")),c(20.6,1.1,12.6,0,4.4,0,l("#b8482a")),c(13,2.6,.2,-2,.9,6.05,u),c(.5,10,.5,13,0,6,l("#4a4f52"));let[d,f]=ie(256,256);f.fillStyle="#b8482a",f.fillRect(0,0,256,256),f.fillStyle="#fff",f.textAlign="center",f.textBaseline="middle",f.font=`900 130px ${ge}`,f.fillText("DT",128,112),f.font=`700 44px ${ge}`,f.fillText("\uB4DC\uB77C\uC774\uBE0C\uC2A4\uB8E8",128,206);let p=l("#fff",{map:Kt(d),emissive:"#fff",emissiveIntensity:.35,emissiveMap:Kt(d)}),m=new lt(new re(4,4,.4),p);m.position.set(13,11.4,6),m.userData.own=!0,a.add(m)}t.g.add(a)}kit(){if(this.kitM)return this.kitM;let t=(n,i={})=>Et(new vt({color:n,roughness:.6,...i}),{key:"kit"}),e=ie(4,4)[0];return this.kitM={f:t("#8f979c",{roughness:.35,metalness:.7}),g:t("#9fb6bd",{roughness:.08,metalness:.1,transparent:!0,opacity:.42}),d:t("#17191b",{roughness:.9}),wh:t("#e9e9e6"),cl:["#c23a22","#1f5fae","#d08a14"].map(n=>t(n)),dk:t("#22272a",{roughness:.2}),fl:t("#8d8c88",{roughness:.95}),lt:t("#fff",{emissive:"#fff",emissiveIntensity:.9}),gd:this.guideM(Kt(e))}}guideM(t){return Et(new vt({map:t,roughness:.5,side:$t}),{retro:1,key:"guide",out:"if(!gl_FrontFacing) outgoingLight=vec3(.18)*(.2+outgoingLight.g*.5);"})}board(t,e,n,i,r,o,a,l,c,h,u=0){let[d,f]=ie(l,c);f.textBaseline="middle",f.lineJoin=f.lineCap="round",h(f,l,c);let p=new ne(a,a*c/l),m=new lt(p,this.guideM(Kt(d,{aniso:8}))),y=e(i,r,o);m.userData.own=!0,m.userData.mat=!0,m.castShadow=!0,m.position.set(y[0]+t.o.x-Math.sin(n[i].th)*.2,y[1]+t.o.y,y[2]+t.o.z+Math.cos(n[i].th)*.2),m.rotation.y=-n[i].th,t.g.add(m)}guide(t,e,n,i,r,o,a,l){let c=this.road,h=c.map,u=h.e||{st:[],rv:[],jn:[],hw:[],mn:[],gs:[]},d=this.id==="highway"||this.id==="ramp",f=b=>z(Math.round((b-i)/gt),1,46),p=b=>b>=i&&b<i+ht&&!c.zone(b,"tunnel")&&!c.clear(t.k),m="#17519b",y="#0b6b41",w=[],_=(b,g,T=Math.min(r*.62,7.5),M=1)=>{a(b,M*(r+.7),g,.28);for(let E of[g-.15,g-1.3])l.push({...o(e(b,M*(r+.7-T/2),E)),sc:[T,.16,.16],ry:-n[b].th,c:[.5,.52,.53]})},v=(b,g,T,M)=>{b.fillStyle=M,b.fillRect(0,0,g,T),b.strokeStyle="#fff",b.lineWidth=6,b.beginPath(),b.roundRect?b.roundRect(9,9,g-18,T-18,16):b.rect(9,9,g-18,T-18),b.stroke(),b.fillStyle="#fff"},x=(b,g,T,M,E,A,R="center")=>{b.textAlign=R,b.font=`700 ${E}px ${ge}`,b.fillText(g,T,M,A)},S=(b,g,T,M,E=1)=>{b.save(),b.translate(g,T),b.rotate(M),b.beginPath(),b.moveTo(-20*E,6*E),b.lineTo(0,-24*E),b.lineTo(20*E,6*E),b.closePath(),b.fill(),b.restore()};for(let[b,g,T]of h.t){let M=b-(d?330:170);if(!p(M))continue;let E=f(M);w.push(E),_(E,d?7.6:6.8),this.board(t,e,n,E,r*.62,(d?7.6:6.8)-.6,d?5.4:4.6,512,224,(A,R,C)=>{v(A,R,C,d?y:m),x(A,T,156,92,T.length>6?56:74,326,"left"),x(A,`${Math.round((b-M)/10)*10} m`,158,166,42,300,"left"),A.strokeStyle="#fff",A.lineWidth=17,A.beginPath(),g?(A.moveTo(78-g*24,178),A.lineTo(78-g*24,96),A.lineTo(78+g*14,96),A.stroke(),S(A,78+g*26,96,g*Math.PI/2,1.1)):(A.moveTo(78,178),A.lineTo(78,76),A.stroke(),S(A,78,64,0,1.1))})}for(let[b,g,T]of u.jn){let M=b*ht-96;if(!p(M)||d||h.t.some(R=>R[1]&&Math.abs(R[0]-b*ht)<160))continue;let E=f(M);_(E,6.8);let A=c.name(b*ht+150);this.board(t,e,n,E,r*.6,6,5.2,768,320,(R,C,I)=>{v(R,C,I,m),R.strokeStyle="#fff",R.lineWidth=20,R.beginPath(),R.moveTo(C/2,I-34),R.lineTo(C/2,118),g&&(R.moveTo(C/2,204),R.lineTo(C/2-92,204)),T&&(R.moveTo(C/2,204),R.lineTo(C/2+92,204)),R.stroke(),S(R,C/2,108,0,1.2),g&&S(R,C/2-96,204,-Math.PI/2,1.2),T&&S(R,C/2+96,204,Math.PI/2,1.2),x(R,A,C/2,48,54,C-60),g&&x(R,g,142,204,g.length>5?42:56,232),T&&x(R,T,C-142,204,T.length>5?42:56,232)})}for(let[b,g,T]of u.hw)for(let M of[900,260]){let E=b-M;if(!p(E)||c.prof(E).kind==="city")continue;let A=f(E);w.length||(w.push(A),_(A,8,r*.7),this.board(t,e,n,A,r*.62,6.9,6.2,768,336,(R,C,I)=>{v(R,C,I,y),T.slice(0,2).forEach((k,D)=>x(R,k,56,(T.length>1?88:128)+D*84,k.length>6?58:72,480,"left")),x(R,M>500?"1 km":"300 m",58,I-62,50,300,"left"),R.strokeStyle="#fff",R.lineWidth=24,R.beginPath(),R.moveTo(C-150,I-52),R.lineTo(C-150,190),R.lineTo(C-150+g*50,124),R.stroke(),S(R,C-150+g*60,110,g*.65,1.7)}))}for(let[b,g]of u.mn){let T=b+130;if(!p(T)||!d||w.length||u.hw.some(E=>E[0]-T>0&&E[0]-T<330))continue;let M=f(T);w.push(M),_(M,8,r*.7),this.board(t,e,n,M,r*.6,7,6,768,288,(E,A,R)=>{v(E,A,R,y),g.forEach((C,I)=>x(E,C,g.length>1?A*(.27+I*.46):A/2,104,C.length>5?58:76,A*.42)),E.strokeStyle="#fff",E.lineWidth=20;for(let C of[.3,.7])E.beginPath(),E.moveTo(A*C,R-40),E.lineTo(A*C,R-90),E.stroke(),S(E,A*C,R-96,0,1.2)})}for(let[b,g]of u.rv){let T=c.zones.find(A=>A.type==="bridge"&&b>A.s0-120&&b<A.s1+120),M=(T?T.s0:b)-26;if(!p(M))continue;let E=f(M);a(E,r+.6,2.9,.1),this.board(t,e,n,E,r+.6,2.7,1.7,384,176,(A,R,C)=>{v(A,R,C,"#1c6a8c"),x(A,g,R/2,74,78,R-50),A.strokeStyle="#fff",A.lineWidth=8,A.beginPath();for(let I=40;I<=R-40;I+=4)A.lineTo(I,138+Math.sin(I/19)*8);A.stroke()})}if(!d){for(let[b,g,T]of u.st){let M=Math.floor(b/ht)*ht+14;if(!p(M))continue;let E=f(M),A=g*(r+3.1),R=n[E],C=new Pt,I=this.kit(),k=(F,U,O,V,X,q,dt)=>{let zt=new re(F,U,O),pt=new lt(zt,dt);pt.position.set(V,X+U/2,q),pt.castShadow=dt!==I.g,pt.receiveShadow=!0,pt.userData.own=!0,C.add(pt)};k(2.6,.5,8,0,0,0,I.f),k(2.2,.06,7.4,0,.5,.1,I.d);for(let F of[-1.25,1.25]){k(.05,2,7.7,F,.5,0,I.g);for(let U of[-3.9,-1.3,1.3,3.9])k(.1,2.5,.1,F,.1,U,I.f)}k(2.9,.14,8.6,0,2.6,0,I.f),k(2.4,2,.05,0,.5,-3.9,I.g);let D=e(E,A,.17);C.position.set(D[0]+t.o.x,D[1]+t.o.y,D[2]+t.o.z),C.rotation.y=-R.th,t.g.add(C),this.board(t,e,n,Math.max(1,E-2),A,3.2,2.9,512,112,(F,U,O)=>{F.fillStyle="#0d7a4e",F.fillRect(0,0,U,O),F.fillStyle="#fff",x(F,T,U/2,O/2+3,T.length>6?58:68,U-40)})}for(let[b,g]of u.gs){let T=Math.floor(b/ht)*ht+48;if(!p(T)||this.isCross(t.k)||c.side(t.k,g)==="w")continue;let M=f(T),E=g*(r+17),A=e(M,E,.1),R=["#c23a22","#1f5fae","#d08a14"][t.k%3],C=new Pt,I=this.kit(),k=I.wh,D=I.cl[t.k%3],F=I.dk,U=I.fl,O=I.lt,V=(X,q,dt,zt,pt,mt,Z)=>{let Ct=new lt(new re(X,q,dt),Z);Ct.position.set(zt,pt+q/2,mt),Ct.castShadow=Ct.receiveShadow=!0,Ct.userData.own=!0,C.add(Ct)};V(24,.14,30,0,-.06,0,U),V(13,.9,17,-g*3,5,0,k),V(13.2,.5,17.2,-g*3,5.2,0,D);for(let X of[-5,5]){for(let q of[-3,3])V(.45,5,.45,q-g*3,0,X,k);V(1.2,.2,5,-g*3,.08,X,k);for(let q of[-1.2,1.2])V(.7,1.7,1,-g*3,.25,X+q,D),V(.74,.5,.7,-g*3,1.25,X+q,F);V(5,.05,1,-g*3,4.94,X,O)}V(6,3.6,13,g*8,0,0,k),V(6.1,.7,13.1,g*8,3.3,0,D),V(.2,2.2,9,g*4.95,.4,0,F),C.position.set(A[0]+t.o.x,A[1]+t.o.y,A[2]+t.o.z),C.rotation.y=-n[M].th,t.g.add(C),a(Math.max(1,M-8),g*(r+5.6),7,.24),this.board(t,e,n,Math.max(1,M-8),g*(r+5.6),6.2,2.3,256,224,(X,q,dt)=>{X.fillStyle=R,X.fillRect(0,0,q,dt),X.fillStyle="#fff",x(X,"\uC8FC\uC720\uC18C",q/2,76,74,q-24),x(X,"\uC140\uD504",q/2,164,58,q-40)})}}}*skyline(t,e,n,i){let r=[],o=[],a=[],l={},h=new _e,u=t.o;for(let d of[-1,1]){let f=e()*6;for(;f<ht-6;){let p=e.range(16,34),m=e.range(16,30),y=e()<.35?e.range(60,118):e.range(24,58),w=d*(i+9+e()*10+m/2),_=this.surf(n+Math.min(f+p/2,ht),0,{}),v=_.x+Math.cos(_.th)*w,x=_.z+Math.sin(_.th)*w,S=e()<.2;if(r.push({x:v,y:_.y+-15.4,z:x,ry:-_.th,sc:[m,y,p],b:[m,y,p,S?2+e()*.9:.02+e()*.95]}),e()<.6&&o.push({x:v,y:_.y+-15.4+y,z:x,ry:-_.th,sc:[m*.4,3.4,p*.4],c:[.4,.41,.42]}),y>26&&e()<.5){let b=w-d*(m/2+.15),g=Math.min(y+-15.4-3,e.range(7,16)),T=-_.th+(d>0?-Math.PI/2:Math.PI/2),M=Math.min(p*.8,15),E=M/4,A=e.int(0,31),R=[A%4/4+.002,1-(Math.floor(A/4)+1)/16+.001,A%4/4+.248,1-Math.floor(A/4)/16-.001],C=_.x+Math.cos(_.th)*b-u.x,I=_.z+Math.sin(_.th)*b-u.z,k=_.y+g-u.y,D=h.p.length/3;for(let[F,U]of[[-1,-1],[1,-1],[-1,1],[1,1]])h.v(C+Math.cos(T)*F*M/2,k+U*E/2,I-Math.sin(T)*F*M/2,Math.sin(T),0,Math.cos(T),F<0?R[0]:R[2],U<0?R[1]:R[3],[b,f,g,1]);h.q(D,D+1,D+2,D+3)}f+=p+e.range(2,9)}for(let p=0;p<6;p++){let m=d*(i+55+e()*190),y=e.range(30,150)*(.6+e()*.6),w=e.range(20,36),_=this.surf(n+e()*ht,0,{});r.push({x:_.x+Math.cos(_.th)*m,y:_.y+-15.4,z:_.z+Math.sin(_.th)*m,ry:-_.th,sc:[w,y,w*.9],b:[w,y,w*.9,e()<.35?2+e()*.9:.02+e()*.95]})}yield}this.inst(t,this.g.box,this.bMat,r,{b:1}),this.inst(t,this.g.box,this.prop,o),h.empty||this.add(t,h.make(),this.shop),yield;for(let d=0;d<26;d++){let f=.8+e()*.4;this.road.pos(n+e()*ht,e.sign()*(i+5+e()*5),l),a.push({x:l.x,y:l.y+-15.4,z:l.z,s:1.3+e()*.6,ry:e()*Gt,c:[.55*f,.75*f,.42*f],d:20,ls:0,h:4})}this.inst(t,this.g.broad2,this.fol,a)}pylon(t,e,n,i,r,o){let l=Math.floor((t.k+2.5)/5)*5,c=l*ht+48,h=74,u=t.o,d=m=>[m[0]+u.x,m[1]+u.y,m[2]+u.z],f=[.8,.81,.82];if(l<1)return;if(t.k===l)for(let m of[-1,1]){let y=d(e(24,m*(r+1.6),-40)),w=.055*m;if(o.push({x:y[0],y:y[1],z:y[2],ry:-n[24].th,rz:w,sc:[2.6,h+42,4],c:f}),m>0)for(let _ of[-3.4,34,60]){let v=d(e(24,0,_));o.push({x:v[0],y:v[1],z:v[2],ry:-n[24].th,sc:[2*(r+1.6-Math.max(0,_)*.055)+1,_<0?2.6:2.2,3],c:f})}}let p=this.surf(c,0,{});for(let m of[-1,1])for(let y=6;y<ht;y+=12){let w=i+y-c,_=Math.abs(w);if(_<16||_>206)continue;let v=Math.round(y/gt),x=d(e(v,m*(r+.5),.6)),S=30+(_-16)/190*42,b=m*(r+1.6-S*.055),g=[p.x+Math.cos(p.th)*b,p.y+S,p.z+Math.sin(p.th)*b],T=g[0]-x[0],M=g[1]-x[1],E=g[2]-x[2],A=Math.hypot(T,M,E);o.push({x:x[0],y:x[1],z:x[2],ry:Math.atan2(T,E),rx:Math.acos(M/A),sc:[.13,A,.13],c:[.86,.87,.88]})}t.k===l&&t.pts.push([...e(24,r+1,h),3,.2,.15,1.6],[...e(24,-r-1,h),3,.2,.15,1.6])}*town(t,e,n,i,r,o,a){let l=[],c=[],h=new _e,u=t.o,d=o+is,f=this.road,p=(v,x,S,b,g,T,M,E)=>{let A=this.surf(z(v,0,1e9),0,{}),R=Math.cos(A.th),C=Math.sin(A.th),I=A.x+R*x-u.x,k=A.y+S-u.y,D=A.z+C*x-u.z,F=-A.th+T,U=Math.cos(F),O=-Math.sin(F),V=Math.sin(F),X=Math.cos(F),q=h.p.length/3;for(let[dt,zt]of[[-1,-1],[1,-1],[-1,1],[1,1]])h.v(I+U*dt*b/2,k+zt*g/2,D+O*dt*b/2,V,0,X,dt<0?M[0]:M[2],zt<0?M[1]:M[3],[x,v-r,S,E]);h.q(q,q+1,q+2,q+3)},m=v=>{let x=v%4/4,S=1-(Math.floor(v/4)+1)/16;return[x+.002,S+.001,x+.248,S+.0615]},y=v=>[v/16+.001,.251,(v+1)/16-.001,.499];for(let v of[-1,1]){let x=e()*3;for(;x<ht-5;){let S=e.range(9,21),b=x+S/2;if(a&&b+S/2>34&&b-S/2<62&&x<62){x=62;continue}if(x+S>ht)break;let g=e()<.2,T=3.6+3.5*(g?e.int(9,17):e.int(2,7)),M=e.range(12,18),E=v*(d+M/2+e()*.8),A=this.surf(r+b,0,{}),R=.02+e()*.96,C=A.x+Math.cos(A.th)*E,I=A.z+Math.sin(A.th)*E;l.push({x:C,y:A.y,z:I,ry:-A.th,sc:[M,T,S],b:[M,T,S,R]}),e()<.7&&c.push({x:C,y:A.y+T,z:I,ry:-A.th,sc:[M*.35,2.6,S*.4],c:[.5,.5,.48]}),e()<.5&&c.push({x:C+2,y:A.y+T,z:I+1,cyl:1,sc:[2,2.2,2],c:e()<.5?[.12,.3,.6]:[.8,.62,.1]});let k=v*(Math.abs(E)-M/2-.12),D=v>0?-Math.PI/2:Math.PI/2,F=Math.max(1,Math.round(S/6.5));for(let U=0;U<F;U++)p(r+x+(U+.5)*S/F,k,3.35,S/F-.35,Math.min((S/F-.35)/4,1.25),D,m(e.int(0,31)),e()<.85?1:.1);if(e()<.75){let U=e.int(1,3);for(let O=0;O<U;O++)p(r+x+.6+O*.05,v*(Math.abs(k)-.75),6.2+O*3.6+e(),1.05,3.3,0,y(e.int(0,15)),e()<.85?1:.15)}T>14&&e()<.5&&p(r+b,k,T-1.6,Math.min(S*.8,9),2,D,m(e.int(0,31)),1),x+=S+(e()<.25?e.range(1.5,4):.4),l.length%3===0&&(yield)}for(let S=0;S<3;S++){let b=e()*ht,g=v*(d+40+e()*90),T=e.range(26,78),M=this.surf(r+b,0,{});if(a&&Math.abs(b-48)<24)continue;let E=e()<.55,A=E?34:e.range(18,30),R=E?13:A;l.push({x:M.x+Math.cos(M.th)*g,y:M.y,z:M.z+Math.sin(M.th)*g,ry:-M.th,sc:[R,T,A],b:[R,T,A,E?2+e()*.9:.02+e()*.9]})}if(a)for(let S of[-1,1])for(let b=0;b<4;b++){let g=e.range(12,18),T=v*(d+24+b*19),M=this.surf(r+48,0,{}),E=S*(6.5+3+8),A=3.6+3.5*e.int(2,9);l.push({x:M.x+Math.cos(M.th)*T+Math.sin(M.th)*E,y:M.y,z:M.z+Math.sin(M.th)*T-Math.cos(M.th)*E,ry:-M.th,sc:[g,A,13],b:[g,A,13,.02+e()*.9]})}}this.inst(t,this.g.box,this.bMat,l,{b:1,cast:!0}),this.inst(t,this.g.box,this.prop,c.filter(v=>!v.cyl)),this.inst(t,this.g.cyl,this.prop,c.filter(v=>v.cyl)),this.add(t,h.make(),this.shop),yield;let w=[],_=[];for(let v of[-1,1])for(let x=0;x<6;x++){let S=x*16+8;if(a&&S>26&&S<70)continue;let b=i(S/gt,v*(o+1),.1),g=.8+e()*.3,T=.62+e()*.14,M={x:b[0]+u.x,y:b[1]+u.y,z:b[2]+u.z,s:T,ry:e()*Gt,c:[1.5*g,1.12*g,.28*g],d:v*(o+1),ls:S,h:4};w.push(M),_.push({...M,s:void 0,sc:[T,T,T],h:1.5})}this.inst(t,this.g.broad2,this.fol,w,{cast:!0}),this.inst(t,this.g.trunk,this.trunk,_,{cast:!0})}furniture(t,e,n,i,r,o,a,l){let c=this.id,h=this.c,u=t.o,d=[],f=[],p=this.road,m=new _e;c==="bridge"&&this.pylon(t,i,n,r,o,d);let y=x=>({x:x[0]+u.x,y:x[1]+u.y,z:x[2]+u.z}),w=(x,S,b,g,T,M,E=0)=>{let A=i(x,S,b),R=-n[x].th+E,C=Math.cos(R),I=-Math.sin(R),k=Math.sin(R),D=Math.cos(R),F=m.p.length/3;for(let[U,O]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.v(A[0]+C*U*g/2,A[1]+O*T/2,A[2]+I*U*g/2,k,0,D,U<0?M[0]:M[2],O<0?M[1]:M[3],[S,x*gt,b,0]);m.q(F,F+1,F+2,F+3)},_=(x,S,b=1,g=1)=>[(x*128+1)/1024,1-((S+g)*128-1)/512,((x+b)*128-1)/1024,1-(S*128+1)/512],v=(x,S,b,g=.08,T=[.55,.57,.58])=>f.push({...y(i(x,S,-.4)),sc:[g,b+.4,g],c:T,d:S,ls:x*gt,h:2});if(c==="city"||h.lamp){for(let x of[-1,1])for(let S=0;S<3;S++){let b=S*32+(x<0?16:0),g=b/gt,T=x*(o+.55);v(g,T,8.7,.16,[.22,.24,.26]);let M=i(g,x*(o-.55),8.65);d.push({...y(M),sc:[2.3,.09,.1],ry:-n[g].th,c:[.22,.24,.26]},{...y(i(g,x*(o-1.1),8.56)),sc:[.95,.1,.3],ry:-n[g].th,c:[.5,.5,.5]});let E=i(g,x*(o-1.1),8.5);t.pts.push([...E,2.6,1.9,1.15,2.2])}if(l){t.sig=[],t.sp=[];for(let x of[1,-1]){let S=x>0?31:17,b=x*(o+.6);v(S,b,6.2,.2,[.75,.72,.2].map(T=>T*.5));let g=6.6;d.push({...y(i(S,b-x*g/2,5.95)),sc:[g,.13,.13],ry:-n[S].th,c:[.4,.4,.38]});for(let T of[2.6,5.8]){d.push({...y(i(S,b-x*T,5.55)),sc:[1.5,.44,.24],ry:-n[S].th,c:[.05,.05,.055]});let M=t.sp.length;for(let E=0;E<3;E++){let A=i(S,b-x*T+x*(E-1)*.46,5.77);t.sp.push([A[0]-Math.sin(n[S].th)*x*.17,A[1],A[2]+Math.cos(n[S].th)*x*.17]),d.push({...y([A[0]-Math.sin(n[S].th)*x*.2,A[1]+.19,A[2]+Math.cos(n[S].th)*x*.2]),sc:[.4,.03,.22],ry:-n[S].th,c:[.03,.03,.035]})}t.sig.push(M)}{let T=i(S,b,2.7);d.push({...y([T[0]-Math.sin(n[S].th)*x*.16,T[1],T[2]+Math.cos(n[S].th)*x*.16]),sc:[.36,.7,.18],ry:-n[S].th,c:[.05,.05,.055]})}}}}if(c!=="city"&&c!=="track"&&c!=="forest"){let x={30:0,50:1,60:2,110:3,80:8,90:9,70:10,100:11}[h.limit];t.k%9===2&&!p.zone(r+20,"tunnel")&&(v(10,o+.5,2.6),w(10,o+.5,2.6,.75,.75,x>7?_(x-8,1):_(x,0)));for(let S of p.zones)if(S.type==="hair"||c==="coast"){if(S.type!=="hair")continue;for(let g=Math.max(r,S.s0+6);g<Math.min(r+ht,S.s1+8);g+=7){let T=Math.round((g-r)/gt);if(T>47)break;let M=-S.dir,E=M*(o+.35);v(T,E,1.3,.06),w(T,E,1.35,.55,.65,_(S.dir>0?6:7,0),M*-.35)}let b=S.s0-34;if(b>=r&&b<r+ht){let g=Math.round((b-r)/gt);v(Math.min(g,47),o+.5,2.3),w(Math.min(g,47),o+.5,2.35,.85,.8,_(S.dir>0?4:5,0))}}if((c==="highway"||h.rails)&&!p.map&&t.k%9===4&&!p.zone(r+40,"tunnel")){let b=Math.floor(t.k/9)%4;for(let g of[o+.7,0])v(20,g,7.4,.32);d.push({...y(i(20,o/2+.3,7.2)),sc:[o+1.2,.35,.3],ry:-n[20].th,c:[.5,.52,.53]}),w(20,o*.62,7.3,6.4,2.4,[_(4,1,4,1.5),_(b%2*4,2.5,4,1.5)][b&1])}if(c==="coast"||c==="pass"&&!h.snowy||c==="desert"){let S=[],b=-(o+2.6),g=null;for(let T of[0,48,96]){let M=r+T;if(p.zoneW(M,"tunnel",1)>0||p.zoneW(M,"bridge",1)>0){g=null;continue}let E=T/gt,A=i(E,b,0),R=p.height(A[0]+u.x,A[2]+u.z,p.index(A[2]+u.z))-u.y;T<96&&(f.push({x:A[0]+u.x,y:R+u.y-.4,z:A[2]+u.z,sc:[.3,9.4,.3],c:[.62,.61,.58],d:b,ls:T,h:3}),d.push({x:A[0]+u.x,y:R+u.y+8.3,z:A[2]+u.z,sc:[1.8,.1,.1],ry:-n[E].th,c:[.4,.4,.4]}));let C=[A[0],R+8.45,A[2],n[E].ct,n[E].st];if(g)for(let I of[-.8,0,.8])for(let k=0;k<10;k++)for(let D of[k/10,(k+1)/10])S.push(N(g[0]+g[3]*I,C[0]+C[3]*I,D),N(g[1],C[1],D)-Math.sin(D*3.14)*.9-(I===0?-.1:0),N(g[2]+g[4]*I,C[2]+C[4]*I,D));g=C}if(S.length){let T=new xt;T.setAttribute("position",new at(S,3));let M=new ui(T,this.wire);M.userData.own=!0,M.position.copy(u),t.g.add(M)}}if(c!=="highway"&&c!=="ramp"&&!h.rails)for(let S=0;S<48;S+=12)for(let b of[-1,1]){if(p.zone(r+S*gt,"tunnel"))continue;let g=b*(o+.02);d.push({...y(i(S,g,0)),sc:[.1,.95,.05],ry:-n[S].th,c:[.8,.8,.78],d:g,ls:S*gt});let T=i(S,g-b*.02,.84);t.pts.push([T[0],T[1],T[2],(b>0,.5),b>0?.42:.1,.05,.12])}}p.map&&this.guide(t,i,n,r,o,y,v,d),c==="track"&&this.trackProps&&this.trackProps(t,i,n,r,d,f,y,w),this.inst(t,this.g.box,this.prop,d,{cast:!0}),this.inst(t,this.g.cyl,this.prop,f,{cast:!0}),m.empty||this.add(t,m.make(),this.sign,{cast:!0})}turn(t){for(let e of this.spin)e.rotation.z-=t*1.15}signal(t,e){let n=(e+t*7.3)%30;return n<16?"g":n<19?"y":"r"}signals(t){if(!(this.id!=="city"&&!this.road.map))for(let[e,n]of this.chunks){if(!n.sigs)continue;let i=this.signal(e,t);n.sigNow!==i&&this.lampsOf(n,i)}}lampsOf(t,e){t.sigNow=e;let n=t.sigs.geometry.attributes.aC,i=[[2.9,.16,.08],[2.9,1.5,.1],[.12,2.5,1.15]],r=[[.05,.012,.01],[.05,.035,.01],[.01,.045,.03]];for(let o of t.sig)for(let a=0;a<3;a++){let l=e==="ryg"[a];n.setXYZW(o+a,...(l?i:r)[a],l?1:0)}n.needsUpdate=!0}lamps(t,e){let n=Mt.uLampP.value,i=this.c.lamp,r={},o=Mt.uLamp.value.w;for(let l=0;l<4;l++)n[l].w=0;let a=this.road.zone(t,"tunnel")||this.road.zone(t+14,"tunnel");if(a){let l=Math.round(t/12);for(let c=0;c<4;c++){let h=(l+(c>>1))*12;if(h<a.s0||h>a.s1)continue;this.surf(h,(c%2?1:-1)*this.road.half*.75,r);let u=c%2?1:-1,d=u*this.road.half*.7;n[c].set(r.x+Math.cos(r.th)*d,r.y+5.6,r.z+Math.sin(r.th)*d,9)}Mt.uLampC.value.setRGB(1,.76,.46);return}if(Mt.uLampC.value.setRGB(1,.76,.48),i&&o>0){let l=Math.floor((t+6)/(i/2));for(let c=0;c<4;c++){let h=l+c-1,u=h*i/2,d=h%2?-1:1,f=d*(this.road.half+this.c.shoulder-1.1);u<0||(this.surf(u,0,r),n[c].set(r.x+Math.cos(r.th)*f,r.y+8.5,r.z+Math.sin(r.th)*f,o*.9))}}}},Vc=new ot;var Eo={yuseong:{ev:1,m:2180,f:.49,a:.6,P:560,F:20500,vmax:262,grip:1.12,cd:.52,cl:.25,roll:1.5,pitch:1.3,soft:.35,buzz:.5,quick:1.12,regen:2.4,range:480},solgae:{m:1610,f:.505,a:1,P:300,T:510,red:7e3,idle:720,gears:[4.7,3.13,2.1,1.67,1.29,1,.84,.67],fd:3.15,vmax:252,grip:1.03,cd:.6,cl:.05,roll:2.4,pitch:2,soft:.45,buzz:.55,quick:1.1,shift:.14},gureum:{m:2240,f:.52,a:1,P:370,T:710,red:6200,idle:560,gears:[4.7,3,2.1,1.6,1.25,1,.82,.64],fd:2.9,vmax:250,grip:.96,cd:.62,cl:0,roll:3.4,pitch:3,soft:1,buzz:.12,quick:.84,shift:.32},dambi:{m:1470,f:.385,a:1,P:330,T:480,red:8500,idle:850,gears:[3.9,2.3,1.65,1.3,1.08,.88,.7],fd:3.75,vmax:302,grip:1.12,cd:.62,cl:.45,roll:1.4,pitch:1.7,soft:.2,buzz:.9,quick:1.2,shift:.07},salk:{m:1690,f:.55,a:.45,P:300,T:520,red:7e3,idle:800,gears:[3.56,2.52,1.68,1.02,.79,.76,.63],fd:4.1,vmax:250,grip:1.06,wet:1.12,snow:1.35,cd:.7,cl:.12,roll:2.1,pitch:1.9,soft:.42,buzz:.6,quick:1.05,shift:.09,turbo:1},goyo:{ev:1,m:1790,f:.48,a:1,P:210,F:9300,vmax:201,grip:.95,cd:.45,cl:0,roll:2.6,pitch:2.1,soft:.6,buzz:.28,quick:1,regen:2.7,range:540},dungji:{m:2020,f:.55,a:.4,P:185,T:420,red:6e3,idle:680,gears:[5,3.2,2.1,1.7,1.27,1,.85,.65],fd:3.4,vmax:200,grip:.92,wet:1.04,snow:1.15,cd:.86,cl:0,roll:4,pitch:3,soft:.85,buzz:.22,quick:.86,shift:.26},bawi:{m:2160,f:.52,a:.5,P:150,T:500,red:4400,idle:700,gears:[4.7,3,2.1,1.6,1.28,1,.8,.65],fd:4.1,vmax:172,grip:.84,wet:1.05,snow:1.35,dirt:1.32,cd:1.35,cl:0,roll:5.4,pitch:4.2,soft:1.15,buzz:1,quick:.74,shift:.32,tall:1},beom:{m:1480,f:.42,a:.68,P:470,T:600,red:8800,idle:950,gears:[3.13,2.18,1.63,1.28,1.03,.84,.69],fd:4.5,vmax:325,grip:1.22,cd:.72,cl:.95,roll:.9,pitch:1,soft:.1,buzz:1.25,quick:1.32,shift:.05},dokkaebi:{ev:1,m:1980,f:.5,a:.62,P:440,F:16800,vmax:260,grip:1.08,cd:.7,cl:.2,roll:2,pitch:1.9,soft:.35,buzz:.7,quick:1.18,regen:3.2,range:390,fake:{red:8e3,idle:1e3,steps:[48,82,118,156,200,250]}},mulgyeol:{ev:1,m:2080,f:.5,a:.55,P:310,F:12600,vmax:210,grip:1,cd:.52,cl:.05,roll:2.3,pitch:1.7,soft:.55,buzz:.35,quick:1,regen:3.4,range:510},baram:{m:990,f:.5,a:1,P:118,T:188,red:7500,idle:850,gears:[3.6,2.1,1.45,1.08,.84,.68],fd:3.9,vmax:214,grip:.98,cd:.6,cl:0,roll:3.2,pitch:2.4,soft:.45,buzz:1.05,quick:1.16,shift:.24,manual:1}},Qn=9.81,Ld=(s,t)=>{let e=t/s.red,n=s.turbo||s.tall?K(.06,.3,e)*(1-.32*K(.72,1.02,e)):N(.62,1,K(.05,.6,e))*(1-.2*K(.82,1.02,e));return Math.min(s.T*n,s.P*1e3/(t*.10472+1))*(t>s.red?0:1)},So=class{constructor(t,e){this.spec=t,this.d=e,this.R=t.body.R,this.wb=t.body.wb,this.a=this.wb*(1-e.f),this.b=this.wb*e.f,this.h=t.body.H*.36,this.Iz=e.m*this.a*this.b*1.08,this.width=t.body.W,this.reset(0,0,0)}reset(t,e,n,i=0){Object.assign(this,{x:t,z:e,yaw:n,vx:i,vy:0,r:0,st:0,ax:0,ay:0,gear:1,rpm:this.d.idle||0,shiftT:0,thr:0,brk:0,pitch:0,pitchV:0,rollA:0,rollV:0,heave:0,heaveV:0,slip:0,spin:0,kwF:0,boost:0,split:this.d.a,soc:82,limitCut:0,ev:[],dist:this.dist||0,bump:0,wheelRot:0,lat:0})}mu(t){let e=this.d,n=e.grip;return t.rain&&(n*=.74*(e.wet||1)),t.snow&&(n*=.4*(e.snow||1)),t.dirt&&(n*=.66*(e.dirt||1)),t.off&&(n*=.62*(e.dirt||1)),n}step(t,e,n){let i=this.d,r=4,o=t/r,a=e.assist??1,l=this.mu(n);this.ev.length=0,this.thr=Dt(this.thr,e.thr,e.thr>this.thr?14:22,t),this.brk=Dt(this.brk,e.brk,16,t);let c=Math.max(this.vx,0),h=.56,u=Math.atan(this.wb*l*Qn*(a>.5?.98:1.25)/(c*c+5))+.022,d=Math.min(h,u*(a?1:1.5)+(c<8?.2:0));this.dmax=d;let f=z(e.steer,-1,1)*d+(e.ff||0),p=(e.analog?9:4.4)*i.quick;this.st+=z(f-this.st,-p*t*Math.max(d,.05)*1.4-.002,p*t*Math.max(d,.05)*1.4+.002),this.st=z(this.st,-h,h);let m=0;for(let A=0;A<r;A++){let R=this.vx,C=Math.abs(R),I=0,k=this.thr;this.limitCut>0&&(k*=.1,this.limitCut-=o);let D=e.reverse&&R<2.5;if(n.go===!1&&(k=0),i.ev){let J=C*3.6/i.vmax;I=k*Math.min(i.F,i.P*1e3/Math.max(C,3))*(J>1?0:1),D&&(I=-this.thr*3600*(R>-6?1:0)),k<.04&&R>.4&&!D&&(I-=i.m*i.regen*.62*K(.3,5,R)*(1-K(20,60,R)*.55)),m=I*R/1e3}else{let J=i.gears[this.gear-1]*i.fd,Y=C/this.R,G=Y*J*9.549;this.shiftT>0&&(this.shiftT-=o,k*=.12);let it=this.gear===1?Math.max(G,i.idle+k*(i.turbo?2300:1700)*(1-K(2,9,C))):Math.max(G,i.idle);this.rpm+=(it-this.rpm)*Math.min(1,o*(this.shiftT>0?18:40)),i.turbo&&(this.boost+=(k*K(.15,.4,this.rpm/i.red)-this.boost)*o*3.2);let et=i.turbo?.55+.45*this.boost:1;I=k*Ld(i,this.rpm)*et*J*.9/this.R,D?I=-this.thr*4200*(R>-6?1:0):this.gear>0&&R>1&&(I-=(1-k)*(.045*i.T*(.35+this.rpm/i.red))*J/this.R),this.rpm>i.red*.995&&this.limitCut<=0&&(this.limitCut=.045,this.ev.push("limit")),m=I*R/1e3,C*3.6>i.vmax&&(I=Math.min(I,0))}!i.ev&&!D&&k<.06&&R>.25&&R<1.9&&(I+=i.m*.85*(1-R/1.9));let F=this.brk*i.m*Qn*1.18*Math.min(1,l+.12),U=i.m*Qn,O=i.m*this.ax*this.h/this.wb,V=i.cl*.6*R*R,X=Math.max(U*i.f-O+V*.45,300),q=Math.max(U*(1-i.f)+O+V*.55,300),dt=l*Math.pow(X/(U*i.f),-.12),zt=l*Math.pow(q/(U*(1-i.f)),-.12)*1.04,pt=i.a;i.a<.9&&i.a>.1&&(pt=z(i.a+(Math.abs(this.slipF||0)>.09?.15:0)-(this.spinR||0)*.3,.2,.85)),this.split=pt;let mt=I*(1-pt),Z=I*pt,Ct=Math.sign(R)||0,Xt=C<.35;Xt||(mt-=Ct*F*.62,Z-=Ct*F*.38);let Nt=dt*X,jt=zt*q,oe=a>.3?.9:1;this.spinR=Math.max(0,Math.abs(Z)/jt-1),this.spinF=Math.max(0,Math.abs(mt)/Nt-1);let ae=Math.max(this.spinR,this.spinF);mt=z(mt,-Nt*(a?.93:.8),Nt*oe),Z=z(Z,-jt*(a?.93:.8),jt*oe),this.spin=N(this.spin,ae>0?1:0,.1);let $=Math.max(C,2.2),nt=Math.atan2(this.vy+this.a*this.r,$)*(Ct||1)-this.st*(Ct||1)*(Ct||1),rt=Math.atan2(this.vy-this.b*this.r,$)*(Ct||1);this.slipF=nt,this.slipR=rt;let ut=(J,Y,G,it,et,kt)=>{let bt=Math.sqrt(Math.max(.06,1-Math.pow(it/et,2)*.92));return-G*Y*bt*Math.sin(1.42*Math.atan(kt*J))},ft=ut(nt,X,dt,mt,Nt,13.5),Lt=ut(rt,q,zt,Z,jt,15.5),wt=.5*1.2*i.cd*R*C+i.m*Qn*(n.off?.16:n.dirt?.026:n.snow?.022:.011)*(Xt?R*3:Ct),Vt=Math.cos(this.st),Wt=Math.sin(this.st),Qt=mt*Vt+Z-ft*Wt-wt-i.m*Qn*(n.grade||0),ye=ft*Vt+Lt+mt*Wt+i.m*Qn*(n.bank||0),Oe=Qt/i.m,fe=ye/i.m,pn=this.a*(ft*Vt+mt*Wt)-this.b*Lt;if(a>.3){let J=this.st*R/(this.wb+.0024*R*R*this.wb*.4),Y=z(this.r-J,-1.2,1.2);(Math.abs(rt)>.055||Math.abs(Y)>.18)&&(pn-=Y*i.m*3.6*a)}let xn=R+(Oe+this.vy*this.r)*o;Xt&&this.brk>.1?(this.vx*=.6,Math.abs(this.vx)<.03&&(this.vx=0)):this.brk>.05&&xn*R<0?this.vx=0:this.vx=xn,this.vy+=(fe-R*this.r)*o,this.r+=pn/this.Iz*o;let P=K(4.5,1.2,C);P>0&&(this.vy=N(this.vy,this.vx*Math.tan(this.st)*this.b/this.wb,P*.5),this.r=N(this.r,this.vx*Math.tan(this.st)/this.wb,P*.5)),this.ax=N(this.ax,Oe,.08),this.ay=N(this.ay,fe,.08),this.yaw+=this.r*o;let B=Math.sin(this.yaw),H=Math.cos(this.yaw);this.x+=(this.vx*B+this.vy*H)*o,this.z+=(-this.vx*H+this.vy*B)*o,this.dist+=C*o,this.wheelRot+=this.vx/this.R*o}this.lat=Math.max(Math.abs(this.slipF),Math.abs(this.slipR));let y=this.vx*3.6;if(i.ev)if(this.kwF=Dt(this.kwF,z(m/i.P,-.35,1),9,t),this.soc=Math.max(3,this.soc-Math.max(m,m*.7)*t/3600/(i.range*.17)*100),i.fake){let A=i.fake,R=0;for(;R<A.steps.length-1&&y>A.steps[R]*(.62+.38*this.thr);)R++;R+1!==this.gear&&(R+1>this.gear?this.ev.push("up"):this.ev.push("down"),this.gear=R+1,this.limitCut=.05);let C=R?A.steps[R-1]:0,I=z((y-C*.55)/(A.steps[R]*1-C*.55),0,1.04);this.rpm=Dt(this.rpm,N(R?A.red*.42:A.idle,A.red,I)*(.9+.1*this.thr),12,t)}else this.rpm=Math.abs(this.vx)*90;else if(this.kwF=Dt(this.kwF,z(m/i.P,0,1),9,t),this.soc=Math.max(4,this.soc-Math.max(m,4)*t/3600*.16),this.sinceUp=(this.sinceUp||0)+t,this.sinceDn=(this.sinceDn||0)+t,e.man&&!e.reverse){let A=i.gears.length,R=C=>Math.abs(this.vx)/this.R*i.gears[C-1]*i.fd*9.549;this.shiftT<=0&&(e.gear>0&&this.gear<A?(this.gear++,this.shiftT=i.shift,this.ev.push("up")):e.gear<0&&this.gear>1?R(this.gear-1)<i.red*1.02?(this.gear--,this.shiftT=i.shift*.8,this.ev.push("down")):this.ev.push("no"):this.gear>1&&Math.abs(this.vx)<1&&(this.gear=1)),e.gear=0}else if(this.shiftT<=0&&!e.reverse){let A=i.gears.length,R=k=>Math.abs(this.vx)/this.R*i.gears[k-1]*i.fd*9.549,C=N(.36,.975,Math.pow(this.thr,1.2))*i.red,I=N(.2,.62,this.thr)*i.red;this.gear<A&&R(this.gear)>C&&(this.thr>.05||R(this.gear)>i.red*.8)&&(this.sinceDn>.9||R(this.gear)>i.red*.94)?(this.sinceUp=0,this.gear++,this.shiftT=i.shift,this.ev.push("up")):this.gear>1&&R(this.gear)<I&&R(this.gear-1)<i.red*.9&&(this.sinceUp>1.5||this.thr>.9||R(this.gear)<i.red*.12)&&(this.sinceDn=0,this.gear--,this.shiftT=i.shift*.8,this.ev.push("down"))}let w=Math.abs(this.vx),_=n.s||0,v=(n.dirt?2.6:n.off?2.8:n.city?.9:.75)*(n.snow?1.3:1),x=v*(.35+i.buzz*.65)*K(.5,12,w),S=Re(_*.09,1.3)*.5+Re(_*.31,7.7)*.3,b=Re(_*1.7,3.1)*.12,g=S*.03*v*(.5+i.soft)+b*.03*x,T=N(15,7.2,Math.min(i.soft,1)),M=N(.55,.26,Math.min(i.soft,1)),E=(A,R,C)=>{let I=(C-this[A])*T*T-this[R]*2*M*T;this[R]+=I*t,this[A]+=this[R]*t};for(let A=0;A<1;A++)E("pitch","pitchV",z(-this.ax/Qn,-1.3,1.3)*i.pitch*.01745+Re(_*.13,21)*.006*v*(.4+i.soft)),E("rollA","rollV",z(this.ay/Qn,-1.5,1.5)*i.roll*.01745+Re(_*.11,41)*.006*v*(.4+i.soft)),E("heave","heaveV",g);return this.bump=b*x,Math.abs(this.ax)<.02&&(this.ax*=.9),this}};function To(s,t,e,n,i=2.4,r=140){let o=99,a={};for(let l=0;l<r;l+=6){s.at(t+l,a);let c=Math.abs(a.k),h=Math.sqrt(n/Math.max(c,4e-4));o=Math.min(o,Math.sqrt(h*h+2*i*Math.max(0,l-e*.35)))}return o}var pl=["#e8e8e6","#dcdedf","#1a1c1f","#2b2e33","#8b9096","#5c6268","#22324a","#6e1f22","#d8d2c4","#3c4a42"],Ao=class{constructor(t,e){this.scene=t,this.w=e,this.list=[],this.kinds=[],this.r=te(99),this.o={},this.root=new Pt,t.add(this.root);let n=new xt;this.N=126,n.setAttribute("position",new Ft(new Float32Array(this.N*3),3)),n.setAttribute("aC",new Ft(new Float32Array(this.N*4),4)),this.pts=new ln(n,e.pointMat),this.pts.frustumCulled=!1,this.pts.renderOrder=6,t.add(this.pts)}prepare(){if(!this.kinds.length){for(let t of["solgae","dungji","goyo","salk","gureum","mulgyeol"]){let e=Ae.find(i=>i.id===t),n=ns(e,1);this.kinds.push(this.bake(n,e))}this.kinds.push(this.truck())}}bake(t,e){t.updateMatrixWorld(!0);let n=t.userData.mesh,i=[];t.traverse(a=>{if(!a.isMesh||a===n)return;let l=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let d in l.attributes)["position","normal"].includes(d)||l.deleteAttribute(d);l.applyMatrix4(a.matrixWorld);let c=a.material.color||new ot(.1,.1,.1),h=l.attributes.position.count,u=new Float32Array(h*3);for(let d=0;d<h;d++)u.set([c.r,c.g,c.b],d*3);l.setAttribute("color",new Ft(u,3)),i.push(l)});let r=Ce(i),o=pl.slice(0,6).map((a,l)=>dl(t.userData.tx,pl[(l*3+e.id.length)%pl.length],{flake:.3}));return{body:n.geometry,rest:r,mats:o,L:e.body.L,W:e.body.W,y:.66,hw:e.body.W*.38}}truck(){let t=_t.rbox,e=[],n=(i,r)=>{i=i.toNonIndexed&&i.index?i.toNonIndexed():i;for(let c in i.attributes)["position","normal"].includes(c)||i.deleteAttribute(c);let o=i.attributes.position.count,a=new Float32Array(o*3),l=new ot(r);for(let c=0;c<o;c++)a.set([l.r,l.g,l.b],c*3);i.setAttribute("color",new Ft(a,3)),e.push(i)};n(t(2.3,2.5,5.2,.05,0,2.05,1.2),"#dfe3e4"),n(t(2.32,.3,5.22,.02,0,1.5,1.2),"#2a6f8f"),n(t(2.15,1.75,1.7,.22,0,1.45,-2.55),"#e9ebea"),n(t(1.95,.72,.1,.05,0,1.78,-3.38),"#101418"),n(t(2.17,.5,.7,.05,0,1.78,-2.7),"#101418"),n(t(2.2,.35,.2,.05,0,.62,-3.4),"#333"),n(t(1.6,.3,6.4,.05,0,.6,.2),"#1a1a1a");for(let i of[-2.5,1.9,2.95])for(let r of[-1,1]){let o=new qt(.44,.44,.34,18).rotateZ(Math.PI/2).translate(r*.92,.44,i);n(o,"#151515")}return{body:null,rest:Ce(e),L:7.2,W:2.35,y:.75,hw:.95,slow:.86,truck:1}}reset(t,e,n){for(let r of this.list)this.root.remove(r.g);if(this.list=[],this.n=t,!t){this.pts.visible=!1;return}this.prepare(),this.pts.visible=!0,this.rest||(this.rest=Et(new vt({vertexColors:!0,roughness:.55,metalness:.15}),{near:1,key:"trest"}));let i=this.w.c;for(let r=0;r<t;r++){let o=this.r,a=this.kinds[o()<(n==="highway"?.2:.08)?6:o.int(0,5)],l=new Pt,c=null;if(a.body){c=o.pick(a.mats);let p=new lt(a.body,c);p.castShadow=!0,l.add(p)}let h=new lt(a.rest,this.rest);h.castShadow=!0,l.add(h),this.root.add(l);let u=r%5<(i.lanes>1?3:2)?1:-1,d=i.lanes>1?o.int(a.truck?i.lanes-1:0,i.lanes-1):0,f={g:l,k:a,mat:c,dir:u,lane:d,v:i.tSpeed,s:0,d:0,f:.86+o()*.24,brake:0};this.place(f,e+(u>0?60+r*(i.lanes>1?34:80):130+r*70),1),this.list.push(f)}}laneD(t){let e=this.w.road,n=e.map?e.prof(t.s):this.w.c,i=e.map?Math.min(n.lanes,e.prof(t.s+t.dir*(24+t.v*2.6)).lanes):n.lanes,r=Math.min(t.lane,i-1);return t.dir*(n.median/2+(r+.5)*n.laneW)}place(t,e){t.v=t.v||0,t.blink=0,t.sw=0,t.wait=4+this.r()*10;for(let n=0;n<9&&(t.s=Math.max(8,e),t.td=t.d=this.laneD(t),!!this.list.some(i=>i!==t&&i.g&&i.dir===t.dir&&Math.abs(i.td-t.td)<1.8&&Math.abs(i.s-e)<24));n++)e+=26*t.dir;t.v=this.w.c.tSpeed*t.f*(t.k.slow||1)}update(t,e,n){if(!this.n)return;let i=this.w,r=i.c,o=i.road,a=this.o,l=this.pts.geometry.attributes.position,c=this.pts.geometry.attributes.aC,h=null,u=0,d=i.pointMat.uniforms.gain.value>.4;for(let f of this.list){(f.dir>0?f.s<e.s-130||f.s>e.s+i.ahead-60:f.s<e.s-110)&&this.place(f,f.dir>0?f.s<e.s?e.s+i.ahead-160-this.r()*120:e.s+90+this.r()*100:e.s+i.ahead-130-this.r()*150);let p=o.map?o.prof(f.s):r;o.map&&(f.hide=p.oneway&&f.dir<0);let m=Math.min(p.tSpeed*f.f*(f.k.slow||1),f.dir>0?To(o,f.s,f.v,2.6,1.8,70):99,f.dir<0?Math.sqrt(2.6/Math.max(4e-4,Math.abs(o.at(f.s,a).k))):99),y=z((m-f.v)*.9,-3.2,1.7),w=0;f.td=this.laneD(f);let _=0,v=(C,I,k,D,F,U)=>{let O=(C-f.s)*f.dir,V=Math.abs(I-f.d)<1.9;if(O>90||O<-F-14||(!V&&O>-F-3&&O<F+3&&Math.abs(I-f.td)<2.1&&(_=1),O<=0||!(V||Math.abs(I-f.td)<1.7||k!==null&&Math.abs(k-f.d)<1.7)))return;let X=O-F;if(X<-1){V||(y=Math.min(y,-2.6));return}let q=3.5+f.v*1.25,dt=z((X-q)*.35+(D-f.v)*.9,-8,1.7);dt<y&&(y=dt,X<45&&D<m*.85&&D>3&&(w=1))};for(let C of this.list)C!==f&&C.dir===f.dir&&!C.hide&&v(C.s,C.d,C.td,C.v,(C.k.L+f.k.L)/2);if(v(e.s,e.d,f.dir>0?e.td??null:null,e.v*(f.dir>0?1:-1),e.halfL+.1+f.k.L/2,1),p.lanes>1&&!f.k.truck&&f.v>5){if(f.wait-=t*(w?2.4:.25),f.sw>0)f.sw-=t,f.sw<=0&&(this.free(f,f.nl,e)?f.lane=f.nl:f.blink=0,f.wait=9+this.r()*14);else if(f.wait<0){let C=Math.min(f.lane,p.lanes-1),I=C>0&&(C===p.lanes-1||this.r()<.5)?C-1:C+1;I<p.lanes&&this.free(f,I,e)?(f.lane=C,f.nl=I,f.blink=I<C?-1:1,f.sw=1.5):f.wait=2}}{let C=f.td-f.d;if(Math.abs(C)>.5&&!f.sw&&!f.blink&&(f.blink=Math.sign(C)*f.dir),Math.abs(C)<.25&&!f.sw&&(f.blink=0),_)f.lv=Dt(f.lv||0,0,6,t);else{let I=1.5*z(f.v/5,0,1);f.lv=Dt(f.lv||0,z(C*1.2,-I,I),4,t)}f.d+=f.lv*t}if(i.id==="city"||o.map){let C=this.stop(f.s,f.dir,n);if(C<60){let I=C-f.k.L/2;I>-3&&(y=Math.min(y,z((I-1-f.v*1)*.4-f.v*.2,-6,1.7))),I<1.2&&I>-3&&(f.v=0,y=0)}}f.v=Math.max(0,f.v+y*t),f.brake=Dt(f.brake,y<-.6||f.v<.3?1:0,10,t),f.s+=f.v*f.dir*t,f.s<6&&(f.s=6),i.surf(f.s,f.d,a);let x=Math.cos(a.th),S=Math.sin(a.th);if(f.x=a.x+x*f.d,f.z=a.z+S*f.d,f.g.position.set(f.x,a.sy,f.z),f.g.rotation.set(a.g*(f.dir>0?1:-1),-a.th+(f.dir<0?Math.PI:0)-Math.atan2((f.lv||0)*f.dir,Math.max(f.v,4)),-a.bank*f.dir*-1,"YXZ"),f.mat){let C=f.mat.userData.u;C.uHead.value=d?1.6:.5,C.uTail.value=Math.max(C.uTail.value*.8,(d?.5:.12)+f.brake*1.6)}let b=f.s-e.s,g=f.d-e.d,T=Math.hypot(b,g),M=Math.abs(e.v-f.v*f.dir);if(f.g.visible=T<700&&!f.hide,f.hide)continue;(!h||T<h.dist)&&(h={dist:T,rel:M,side:f.dir,x:z(g/4,-1,1),c:f,ds:b,dd:g});let E=S*f.dir,A=-x*f.dir,R=(e.x-f.x)*E+(e.z-f.z)*A;for(let C of[-1,1]){let I=R>0,k=f.k,D=I?k.L/2+.05:-k.L/2-.05,F=C*k.hw;if(u>=this.N)break;if(l.setXYZ(u,f.x+E*D+x*F,a.sy+(I?k.y:k.y+.16),f.z+A*D+S*F),!d)c.setXYZW(u,0,0,0,.1);else if(I){let U=Math.pow(z(R/(T+.01),0,1),6);c.setXYZW(u,2.2*U+.3,2.1*U+.28,1.9*U+.25,.9+U*1.6)}else c.setXYZW(u,.9+f.brake*1.7,.05,.03,.8+f.brake*.5);u++,d&&u<this.N&&Wc.value>.5&&(l.setXYZ(u,l.getX(u-1),a.sy-0-.25,l.getZ(u-1)),c.setXYZW(u,c.getX(u-1)*.32,c.getY(u-1)*.32,c.getZ(u-1)*.32,1.5),u++),f.blink===C&&u<this.N&&(n+f.f*5)%.72<.38&&(l.setXYZ(u,f.x+E*D+x*C*f.dir*(k.hw+.16),a.sy+k.y+(I?.02:.12),f.z+A*D+S*C*f.dir*(k.hw+.16)),c.setXYZW(u,2.6,1.05,.06,d?1.1:.8),u++)}}for(;u<this.N;u++)c.setXYZW(u,0,0,0,.01);return l.needsUpdate=c.needsUpdate=!0,this.near=h,h}slow(t,e,n,i,r){let o=r.c,a=o.median/2+(e+.5)*o.laneW;return this.list.some(l=>l.dir>0&&!l.hide&&Math.abs(l.td-a)<1.8&&l.s>t&&l.s-t<i&&l.v<n)}big(t){for(let e of this.list)if(e.k.truck&&e.dir>0&&!e.hide&&Math.abs(e.s-t.s)<13&&Math.abs(e.d-t.d)<4.6&&Math.abs(e.d-t.d)>2)return e.d>t.d?-1:1;return 0}stop(t,e,n){let r=Math.floor(t/96);for(let o=0;o<4;o++){let a=r+o*e;if(!this.w.isCross(a))continue;let l=a*96+(e>0?28.4:67.6),c=(l-t)*e;if(c<-3)continue;let h=this.w.signal(a,n);return this.yellow=h==="y",h==="g"?999:c}return 999}free(t,e,n){let i=this.w.road.map?this.w.road.prof(t.s):this.w.c,r=t.dir*(i.median/2+(e+.5)*i.laneW),o=(a,l,c,h,u)=>{if(Math.abs(l-r)>2.1&&Math.abs((c??l)-r)>2.1)return!0;let d=(a-t.s)*t.dir,f=h-t.v;return d>0?d>u+5+Math.max(0,-f)*3:-d>u+6+Math.max(0,f)*3.5};for(let a of this.list)if(a!==t&&a.dir===t.dir&&!o(a.s,a.d,a.td,a.v,(a.k.L+t.k.L)/2))return!1;return t.me||o(n.s,n.d,n.td,n.v*t.dir,n.halfL+t.k.L/2)}leader(t,e=1.7){let n=null,i=t.td??t.d;for(let r of this.list){if(r.dir<0||r.hide||r.s<t.s)continue;let o=Math.abs(r.d-t.d)<e;if(!o&&Math.abs(r.d-i)>1.6&&Math.abs(r.td-t.d)>1.6)continue;let a=r.s-t.s-r.k.L/2-t.halfL;if(!(a>120)){if(a<-2){if(o)continue;a=-2}(!n||a<n.g)&&(n={g:a,v:r.v,c:r})}}return n}beside(t,e){return this.list.some(n=>n.dir>0&&!n.hide&&Math.abs(n.d-t.d)>=1.7&&Math.abs(n.d-e)<2.1&&Math.abs(n.s-t.s)<n.k.L/2+t.halfL+3)}hit(t){for(let e of this.list)if(!e.hide&&Math.abs(e.s-t.s)<(e.k.L/2+t.halfL)*.96&&Math.abs(e.d-t.d)<(e.k.W/2+t.halfW)*.94)return e;return null}},Wc={value:0},Gc=s=>Wc=s;var Xc=["#2c3a4c","#8d3b34","#d9d4c8","#3f4a3c","#1d1f22","#b98a4e","#5b6b86","#c9c9c6","#6d4a5e","#e2b23c"],qc=["#20242b","#39424f","#5a5145","#2b2b2b","#6b7a8c","#a59a86"],kd=["#15110f","#1e1612","#3a2a1e","#6d6a66"],Dd=Math.PI*2,Fd=Ot;function Ud(s){let t=[],e=(l,c,h,u=0)=>{l=l.index?l.toNonIndexed():l,l.deleteAttribute("uv");let d=l.attributes.position.count,f=new Float32Array(d*2),p=new Float32Array(d*3),m=new ot(c);for(let y=0;y<d;y++)f.set([h,u],y*2),p.set([m.r,m.g,m.b],y*3);l.setAttribute("aP",new Ft(f,2)),l.setAttribute("color",new Ft(p,3)),t.push(l)},n=(l,c,h,u=9)=>{let d=new Rn(l.map(([f,p])=>new j(f,p)),u);return d.scale(c,1,h),d},i=(l,c,h,u,d,f=0)=>{let p=new qt(c,l,u-h,7,1);return p.translate(d,(h+u)/2,f),p};for(let l of[-1,1]){e(i(.052,.078,.07,.88,l*.085),s?"#2b2728":"#fff",s?0:2,l);let c=new Te(.07,7,5);c.scale(.72,.6,1.55),c.translate(l*.085,.045,.035),e(c,"#1b1b1c",0,l);{let u=new yn(.05,.5,3,7),d=u.attributes.position;for(let f=0;f<d.count;f++){let p=.76+.3*z((d.getY(f)+.3)/.6,0,1);d.setX(f,d.getX(f)*p),d.setZ(f,d.getZ(f)*p)}u.translate(0,1.085,0),u.rotateZ(0),u.translate(l*.208,0,0),e(u,"#fff",1,-l*2)}let h=new Te(.043,6,5);h.translate(l*.208,.745,.01),e(h,"#c99676",0,-l*2)}e(n(s?[[.24,.52],[.2,.72],[.145,.98],[.15,1.02]]:[[.13,.8],[.165,.88],[.15,1.02]],1.05,.8),"#fff",2),e(n([[.165,.86],[.158,1],[.185,1.22],[.195,1.36],[.13,1.44],[.055,1.47]],1.12,.74,10),"#fff",1),e(i(.045,.045,1.43,1.54,0),"#c99676",0);let r=new Te(.1,10,8);r.scale(.88,1.16,1),r.translate(0,1.61,.012),e(r,"#cf9d7d",0);let o=new Te(.112,10,8,0,Dd,0,Math.PI*(s?.66:.52));if(o.scale(.94,1.12,1.03),o.rotateX(-.42),o.translate(0,1.625,-.008),e(o,"#fff",3),s){let l=new yn(.07,.14,3,8);l.scale(1.15,1,.55),l.translate(0,1.47,-.085),e(l,"#fff",3)}else{let l=new re(.27,.36,.12);l.translate(0,1.2,-.19),e(l,"#26292d",4)}return Ce(t)}var Ro=class{constructor(t,e,n=26){this.w=e,this.n=n,this.r=te(41),this.o={},this.root=new Pt,t.add(this.root);let i=this.mat=Et(new vt({vertexColors:!0,roughness:.85,envMapIntensity:.8}),{key:"people",vHead:"attribute vec2 aP; attribute vec4 iA; attribute vec3 iT,iL,iH;",vert:"{ float ph=iA.x, am=iA.y; float g=aP.y; if(g!=0.){ float arm=step(1.5,abs(g)); float s=sin(ph)*(g>0.?1.:-1.)*am*mix(.52,.42,arm); float py=mix(.88,1.36,arm); float y=transformed.y-py; float knee=(1.-arm)*max(0.,-cos(ph)*(g>0.?1.:-1.))*am*smoothstep(-.35,-.8,y)*.32; float a=s; float c=cos(a),q=sin(a); float z=transformed.z; transformed.y=py+y*c+z*q; transformed.z=z*c-y*q-knee; } transformed.y+=abs(cos(ph))*.022*am; vec3 k=aP.x<.5?vec3(1.):aP.x<1.5?iT:aP.x<2.5?iL:aP.x<3.5?iH:(iA.z>.5?vec3(1.):vec3(0.)); if(aP.x>3.5&&iA.z<.5) transformed=vec3(0.,1.2,0.); vColor.rgb*=k; }"});this.sets=[0,1].map(r=>{let o=Ud(r),a=new an(o,i,n/2);a.castShadow=!0,a.frustumCulled=!1;for(let[l,c]of[["iA",4],["iT",3],["iL",3],["iH",3]])o.setAttribute(l,new Ge(new Float32Array(n/2*c),c));return o.attributes.iA.setUsage(ol),this.root.add(a),a}),this.list=[],this.m=new Fd,this.q=new rn,this.e=new Le(0,0,0,"YXZ"),this.p=new L,this.s1=new L;for(let r=0;r<n;r++){let o=this.sets[r%2],a=r>>1,l=this.r,c=new ot,h=o.geometry;h.attributes.iT.setXYZ(a,...c.set(l.pick(Xc)).toArray()),h.attributes.iL.setXYZ(a,...c.set(r%2?l.pick(qc.concat(Xc.slice(0,5))):l.pick(qc)).toArray()),h.attributes.iH.setXYZ(a,...c.set(l.pick(kd)).toArray()),this.list.push({m:o,j:a,s:0,d:0,on:!1,h:.93+l()*.14-(r%2?.05:0),ph:l()*6,v:1.1+l()*.45,bag:l()<.45?1:0,gap:0})}}get city(){return this.w.id==="city"}reset(t,e){this.wea=e;for(let n of this.list)n.on=!1,n.gap=0;this.last=t.s;for(let n=0;n<this.list.length;n++)this.spawn(this.list[n],t,1)}prof(t){let e=this.w.road;return e.map?e.prof(t):this.w.c}ok(t){let e=this.w.road;return t>10&&this.prof(t).kind!=="highway"&&(e.map?this.prof(t).kind==="city":this.w.id==="city")&&!e.zone(t,"tunnel")&&!(e.map&&e.clear(Math.floor(t/96)))}spawn(t,e,n){let i=this.r,r=this.w.road;t.on=!1,t.gap=.4+i();let o=e.s+(n?12+i()*150:95+i()*75);if(!this.ok(o))return;let a=Math.floor(o/96),l=i()<.62?1:-1;if(t.busy=0,this.w.isCross(a)&&i()<.7){t.cross=a,t.s=a*96+33.4+i()*2.2,t.side=l,t.d=l*(this.E(t.s)+.7+i()*1.4),t.go=0,t.vs=0,t.on=!0;return}r.map&&r.side(a,l)!=="b"&&i()<.6||this.w.isCross(a)&&o%96>30&&o%96<66||(t.cross=null,t.s=o,t.side=l,t.off=1.9+i()*2.1,t.vs=(i()<.5?-1:1)*t.v,t.on=!0,t.d=l*(this.E(o)+t.off))}E(t){let e=this.w.road;return e.map?e.edge(t):e.half+this.w.c.shoulder}update(t,e,n){let i=this.w,r=this.city||i.road.map&&this.ok(e.s+60);if(this.root.visible=r,!r)return;let o=0;for(let a of this.list){(!a.on||a.s<e.s-26||a.s>e.s+190)&&(a.gap-=t,a.gap<=0&&this.spawn(a,e));let l=0,c=0;if(a.on){if(a.cross!==null&&a.cross!==void 0){let f=i.signal(a.cross,n)==="r",p=this.E(a.s),m=z((2*p+2)/10.2,1.3,2.05);!a.go&&f&&a.was===!1&&(a.go=-a.side),a.was=f,a.go&&(c=m,a.d+=a.go*m*t,Math.abs(a.d)>p+1.6&&Math.sign(a.d)===a.go&&(a.side=a.go,a.go=0,a.cross=null,a.off=1.7+a.v*.6,a.vs=(a.ph%1>.5?1:-1)*a.v)),l=a.go?a.go*Math.PI/2:-a.side*Math.PI/2}else{let f=(a.s%96+96)%96,p=Math.floor(a.s/96);i.isCross(p)&&(f>29&&a.vs>0&&f<40||f<67&&a.vs<0&&f>56)&&(a.vs=-a.vs),c=a.v,a.s+=a.vs*t,a.d=Dt(a.d,a.side*(this.E(a.s)+a.off),1.5,t),l=a.vs>0?0:Math.PI,this.ok(a.s)||(a.on=!1)}a.go&&Math.abs(a.s-e.s)<9&&Math.abs(a.d-e.d)<2.6&&e.v>.6&&(a.d+=a.go*2.5*t)}if(a.am=Dt(a.am||0,c>0?1:0,6,t),a.ph+=t*(2.6+c*2.5)*(c>0?1:0),a.m.geometry.attributes.iA.setXYZW(a.j,a.ph,a.am,a.bag,0),!a.on){this.m.makeScale(0,0,0),a.m.setMatrixAt(a.j,this.m);continue}o++;let u=i.surf(a.s,a.d,this.o),d=a.yaw===void 0?l:a.yaw+Math.atan2(Math.sin(l-a.yaw),Math.cos(l-a.yaw))*Math.min(1,t*7);a.yaw=d,this.e.set(0,Math.PI-u.th-d,0),this.q.setFromEuler(this.e),this.p.set(u.x+Math.cos(u.th)*a.d,u.sy+(Math.abs(a.d)>this.E(a.s)?.02:0),u.z+Math.sin(u.th)*a.d),this.s1.setScalar(a.h),this.m.compose(this.p,this.q,this.s1),a.m.setMatrixAt(a.j,this.m)}for(let a of this.sets)a.instanceMatrix.needsUpdate=!0,a.geometry.attributes.iA.needsUpdate=!0;this.near=o}};var Nd=new ot(1.25,.86,.98),Co=class{constructor(t){let n=te(8),i=new Float32Array(1500*6),r=new Float32Array(1500*2);for(let c=0;c<1500;c++){let h=n(),u=n(),d=n();i.set([h,u,d,h,u,d],c*6),r.set([0,1],c*2)}let o=new xt;o.setAttribute("position",new Ft(i,3)),o.setAttribute("aE",new Ft(r,1)),this.u={off:{value:new L},vel:{value:new L},cam:{value:new L},box:{value:new L(34,16,34)},col:{value:new ot},a:{value:.35},inn:{value:1.6}},this.rain=new ui(o,new ke({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:"attribute float aE; uniform vec3 off,vel,cam,box; uniform float inn; varying float vA; void main(){ vec3 p=mod(position*box-off,box)-box*.5; p+=vel*aE*.028; float r=length(p.xz); vA=(1.-aE*.8)*smoothstep(17.,9.,r)*smoothstep(inn*.8,inn*1.6,r); gl_Position=projectionMatrix*viewMatrix*vec4(p+cam,1.); }",fragmentShader:`uniform vec3 col; uniform float a; varying float vA; void main(){ gl_FragColor=vec4(col,a*vA);
#include <colorspace_fragment>
}`})),this.rain.frustumCulled=!1,this.rain.renderOrder=7;let a=new xt,l=new Float32Array(1400*3);for(let c=0;c<l.length;c++)l[c]=n();a.setAttribute("position",new Ft(l,3)),this.snow=new ln(a,new ke({uniforms:{...this.u,k:{value:600},big:{value:1},t:Mt.uTime},transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 off,cam,box; uniform float k,t,inn,big; varying float vA; void main(){ vec3 p=mod(position*box-off+vec3(sin(t+position.y*30.)*.4,0.,cos(t*.8+position.x*30.)*.4),box)-box*.5; float r=length(p.xz); vA=smoothstep(17.,8.,r)*smoothstep(inn*.8,inn*1.6,r); vec4 m=viewMatrix*vec4(p+cam,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(k*big*.035/max(-m.z,.3),1.2,14.); }",fragmentShader:`uniform vec3 col; varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(col,smoothstep(.5,.15,d)*vA*.9);
#include <colorspace_fragment>
}`})),this.snow.frustumCulled=!1,this.snow.renderOrder=7,t.add(this.rain,this.snow),this.rain.visible=this.snow.visible=!1}update(t,e,n,i,r,o){if(this.rain.visible=i==="rain"&&!o,this.snow.visible=(i==="snow"||i==="petal")&&!o,i==="clear")return;let a=i==="petal";this.snow.geometry.setDrawRange(0,a?190:1400);let l=i==="rain"?13:a?.7:1.6,c=this.u,h=c.box.value;c.cam.value.copy(e),this.fall=((this.fall||0)-l*t)%h.y,c.off.value.set(e.x%h.x,e.y%h.y-this.fall,e.z%h.z),c.vel.value.set(-n.x,-l,-n.z),c.col.value.setScalar(N(.32,.8,r)),a&&c.col.value.multiply(Nd),this.snow.material.uniforms.big.value=a?1.5:1,c.a.value=N(.2,.34,r)}};function Yc(s){let t=Js(s.body),e=s.body,n=s.skin,i=C=>({n:t.zN,t:t.zT,f:t.zf,r:t.zr})[C[0]]+parseFloat(C.slice(1)),r=t.gz0+.03,o=i(n.ws)+.03,a=[],l=[],c=[],h=26,u=16,d=t.w(t.gz0)*(e.shoulder||.93)*(e.gb||.95)-.05,f=e.roofW/2-.03,p=(C,I)=>{let k=9,D=0;for(let F=0;F<=40;F++){let U=Cn(t,C,F/40),O=Math.abs(U[0]-I);O<k&&(k=O,D=U[1])}return D};for(let C=0;C<=u;C++){let I=C/u,k=N(r,o,I),D=0;for(let F=0;F<=h;F++){let U=(F/h-.5)*2,O=U*N(d,f,I);a.push(O,p(k,Math.abs(O))-.012,k+0),l.push(O,I)}}for(let C=0;C<u;C++)for(let I=0;I<h;I++){let k=C*(h+1)+I,D=k+h+1;c.push(k,k+1,D,k+1,D+1,D)}let m=new L(0,p(r,0),r),y=new L(0,p(o,0),o),w=m.distanceTo(y);for(let C=1;C<l.length;C+=2)l[C]*=w;let _=new xt;_.setAttribute("position",new at(a,3)),_.setAttribute("uv",new at(l,2)),_.setIndex(c),_.computeVertexNormals();let v=-(s.cab.ex??.36),x=Math.min(.62,w*.86),S={uTime:Mt.uTime,wet:{value:0},spd:{value:0},wp:{value:0},wpDir:{value:1},L:{value:x},P1:{value:new j(v+.3,-.035)},P2:{value:new j(v+.3+.62,-.035)},sky:{value:new ot(.7,.8,.9)},gnd:{value:new ot(.1,.1,.1)},lamp:{value:new ot(0,0,0)},since:{value:new j(9,9)},snow:{value:0},tun:Mt.uTunIn,glare:{value:0}},b=new lt(_,new ke({uniforms:S,transparent:!0,depthWrite:!1,side:$t,vertexShader:"varying vec2 vU; varying vec3 vN,vV; void main(){ vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-p.xyz; gl_Position=projectionMatrix*p; }",fragmentShader:`varying vec2 vU; varying vec3 vN,vV; uniform float uTime,wet,spd,wp,wpDir,L,snow,tun,glare; uniform vec2 P1,P2,since; uniform vec3 sky,gnd,lamp;
    float h(vec2 p){ p=fract(p*vec2(233.34,851.73)); p+=dot(p,p+23.45); return fract(p.x*p.y); }
    vec3 dropl(vec2 p,float sz,float seed,float age){ vec2 g=p/sz; vec2 id=floor(g); vec2 f=fract(g)-.5; float r=h(id+seed); float per=2.5+r*5.; float t=uTime/per+r*9.; float k=floor(t); float rr=h(id+seed+k*1.7); vec2 o=(vec2(h(id+k+3.),h(id+k*2.+7.))-.5)*.62; float born=fract(t)*per; float vis=step(.32,rr)*smoothstep(0.,.05,min(born,age)); float R=(.10+.22*rr)*smoothstep(0.,.3,min(born,age)+.12); vec2 q=(f-o)*vec2(1.,.86); float d=length(q); float a=smoothstep(R,R*.72,d)*vis; return vec3(q/R,a); }
    void main(){ if(wet<=0.) discard;
      // \uC640\uC774\uD37C\uAC00 \uC9C0\uB098\uAC04 \uB4A4\uB85C \uC5BC\uB9C8\uB098 \uB410\uB098
      float age=9.; for(int i=0;i<2;i++){ vec2 q=vU-(i==0?P1:P2); float r=length(q), a=atan(q.y,-q.x); float A=a/2.45; if(r<L&&r>.05&&A>0.&&A<1.){ float s=wpDir>0.?(wp>=A?(wp-A)*.55:9.+since.x):(wp<=A?(A-wp)*.55:9.+since.x); if(wp<=0.001) s=since.x+A*.55; age=min(age,s); } }
      vec2 p=vU; p.y-=uTime*.002*spd; vec4 c=vec4(0.); vec3 V=normalize(vV);
      for(int i=0;i<3;i++){ float sz=i==0?.030:i==1?.017:.0095; vec3 d=dropl(p+float(i)*3.7,sz,float(i)*11.,age); if(d.z>0.){ vec2 n=d.xy; float up=-n.y; vec3 col=mix(gnd,sky,smoothstep(-.75,.55,up)); col=mix(col,sky*1.15,smoothstep(.62,.95,length(n-vec2(-.25,.35)))*.0); col+=lamp*pow(max(0.,1.-length(n-vec2(.2,.35))*2.),2.); col*=1.-.35*smoothstep(.6,1.,length(n)); float a=d.z*(i==2?.26:.5); c=mix(c,vec4(col,1.),a*(1.-c.a*.3)); c.a=max(c.a,a); } }
      // \uD750\uB974\uB294 \uBB3C\uAE38
      { float x=vU.x*34.; float id=floor(x); float r=h(vec2(id,5.)); float w=sin(vU.y*22.+r*30.)*.22; float l=smoothstep(.16,.04,abs(fract(x)-.5+w)); float y=fract(vU.y*.9-uTime*(.10+.5*r)*(.2+spd*.03)+r); float a=l*smoothstep(.0,.08,y)*smoothstep(.45,.1,y)*step(.62,r)*smoothstep(.4,1.4,age)*.32; c=mix(c,vec4(mix(gnd,sky,.72),1.),a); c.a=max(c.a,a); }
      float film=(1.-smoothstep(0.,.35,age))*.10; c.rgb=mix(sky*.8,c.rgb,step(.01,c.a)); c.a=max(c.a,film); if(snow>.5){ c.rgb=vec3(.85,.88,.92)*sky*1.2; c.a*=.5; }
      gl_FragColor=vec4(c.rgb,c.a*wet);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));b.renderOrder=8,b.frustumCulled=!1;let g=new Pt;g.add(b);let T=Et(new vt({color:789517,roughness:.6}),{near:1,key:"wiper"}),M=new Pt,E=y.clone().sub(m).normalize(),A=new L(1,0,0).cross(E).normalize();A.y<0&&A.negate(),M.matrixAutoUpdate=!1,M.matrix.makeBasis(new L(1,0,0),E,new L(1,0,0).cross(E)).setPosition(m.clone().addScaledVector(A,.03)),g.add(M);let R=[S.P1.value,S.P2.value].map(C=>{let I=new Pt,k=new re(x*.94,.012,.012).translate(-x*.53,0,0),D=new re(x*.5,.018,.014).translate(-x*.25,.006,.006);return I.add(new lt(k,T),new lt(D,T)),I.position.set(C.x,C.y,0),M.add(I),I});if(s.skin.open){let C=new lt(_,new vt({color:10070704,transparent:!0,opacity:.035,roughness:.05,side:$t,depthWrite:!1}));C.renderOrder=4,g.add(C)}return g.userData={u:S,W:R,t:0,len:x},g}function Zc(s,t,e,n,i,r,o){let a=s.userData,l=a.u,c=e==="rain"?1:e==="snow"?.8:0;l.wet.value=c,l.snow.value=e==="snow"?1:0,l.spd.value=n;let h=c>0;if(a.W.forEach(u=>u.visible=!0),h){let u=e==="snow"?1.8:N(.9,.15,z(n/30,0,1)),d=.62,f=d*2+u;a.t+=t,a.t>f&&(a.t-=f,o&&o());let p=a.t,m=l.wp.value;p<d?(l.wp.value=.5-.5*Math.cos(Math.PI*p/d),l.wpDir.value=1,l.since.value.x=u*0+0,l.since.value.x=f-d):p<d*2?(l.wp.value=.5+.5*Math.cos(Math.PI*(p-d)/d),l.wpDir.value=-1,l.since.value.x=0):(l.wp.value=0,l.wpDir.value=1,l.since.value.x=p-d*2)}else l.wp.value=0;for(let u of a.W)u.rotation.z=-l.wp.value*2.45-.03;l.sky.value.copy(r.u.hor.value).multiplyScalar(i>.8?1.4:.95),l.gnd.value.copy(r.u.gnd.value).lerp(r.u.hor.value,.35).multiplyScalar(.8),l.lamp.value.setRGB(1,.75,.45).multiplyScalar(i>.5?.9:0)}function $c(){let s=new Pt,t=[[0,0],[.027,0],[.0275,.003],[.037,.088],[.0385,.09],[.0385,.093],[.0365,.093]].map(o=>new j(...o)),e=new lt(new Rn(t,36),Et(new vt({color:"#d9d2c3",roughness:.8,side:$t,envMapIntensity:.6}),{cabin:1,key:"cup"})),n=new lt(new qt(.0352,.0312,.04,36,1,!0).translate(0,.05,0),Et(new vt({color:"#a5673a",roughness:.9,envMapIntensity:.5}),{cabin:1,key:"cup"}));e.castShadow=!0;let i=new lt(new Is(.0345,32).rotateX(-Math.PI/2),Et(new vt({color:"#3a1c0c",roughness:.12,envMapIntensity:1}),{cabin:1,key:"cup"}));i.position.y=.08;let r=new lt(new qt(.046,.048,.006,32),Et(new vt({color:"#151515",roughness:1}),{cabin:1,key:"cup"}));return s.add(e,n,i,r),s.userData={liq:i,fill:1,tx:0,tz:0,vx:0,vz:0},s}function Kc(s,t,e,n){let i=s.userData,r=3,o=t/r,a=0;for(let d=0;d<r;d++)i.vx+=((-n/9.81-i.tx)*17*17-2*.13*17*i.vx)*o,i.vz+=((e/9.81-i.tz)*17*17-2*.13*17*i.vz)*o,i.tx+=i.vx*o,i.tz+=i.vz*o;let l=Math.hypot(i.tx,i.tz),c=.5+(1-i.fill)*2.3;l>c&&(a=(l-c)*t*.95,i.fill=Math.max(0,i.fill-a));let h=Math.min(1,.9/Math.max(l,.01));i.liq.rotation.set(Math.atan(i.tz*h),0,-Math.atan(i.tx*h),"XZY"),i.liq.position.y=.012+.071*i.fill;let u=.0268+.0082*i.fill;return i.liq.scale.setScalar(u/.0345*.98),a}var ml=(s,t,e,n,i)=>{let r=e[0]-t[0],o=e[1]-t[1],a=e[2]-t[2],l=s[0]-t[0],c=s[1]-t[1],h=s[2]-t[2],u=z((l*r+c*o+h*a)/(r*r+o*o+a*a),0,1);return Math.hypot(l-r*u,c-o*u,h-a*u)-N(n,i,u)},ss=(s,t,e)=>{let n=z(.5+.5*(t-s)/e,0,1);return N(t,s,n)-e*n*(1-n)};function Bd(s){let t=[[.031,.01,.98],[.0105,.0104,1.03],[-.0105,.01,1],[-.0305,.0088,.9]],e=t.map(([r,o,a])=>{let l=s+o;return[[[l+.013,r*.92,.016],[l+.006,r,-s*.9-.004],o*1.18,o*1.12],[[l+.006,r,-s*.9-.004],[.004,r*1.02-.001,-(s+o*.9)*a],o*1.1,o],[[.004,r*1.02-.001,-(s+o*.9)*a],[-(s+o*.45),r*1.02-.002,-s*.55],o,o*.84]]}),n=[[[s+.0225,.026,.022],[s+.026,-.027,.026],.0165,.0168],[[s+.022,.012,.031],[s+.032,-.036,.044],.015,.019],[[s+.026,-.03,.036],[s+.043,-.056,.088],.0195,.0212],[[s+.037,-.02,.034],[s+.049,-.056,.092],.0165,.0215],[[s+.046,-.056,.088],[s+.062,-.078,.15],.0235,.027]],i=[[[s+.022,-.014,.041],[s+.004,.014,.036],.0145,.0125],[[s+.004,.014,.036],[-.003,.043,s+.0095],.0125,.0098]];return r=>{let o=9;for(let c of n)o=ss(o,ml(r,...c),.012);let a=9;for(let c of e){let h=9;for(let u of c)h=ss(h,ml(r,...u),.004);a=ss(a,h,.0022)}o=ss(o,a,.0065);let l=9;for(let c of i)l=ss(l,ml(r,...c),.006);return ss(o,l,.006)}}function zd(s,t,e,n){let i=[0,1,2].map(p=>Math.ceil((e[p]-t[p])/n)+1),[r,o,a]=i,l=new Float32Array(r*o*a),c=new Int32Array(r*o*a).fill(-1),h=(p,m,y)=>(y*o+m)*r+p,u=[],d=[];for(let p=0;p<a;p++)for(let m=0;m<o;m++)for(let y=0;y<r;y++)l[h(y,m,p)]=s([t[0]+y*n,t[1]+m*n,t[2]+p*n]);for(let p=0;p<a-1;p++)for(let m=0;m<o-1;m++)for(let y=0;y<r-1;y++){let w=0,_=0,v=0,x=0,S=[];for(let g=0;g<8;g++)S.push(l[h(y+(g&1),m+(g>>1&1),p+(g>>2))]);let b=0;for(let g of S)g<0&&b++;if(!(!b||b===8)){for(let[g,T]of Od){let M=S[g],E=S[T];if(M<0==E<0)continue;let A=M/(M-E);_+=N(g&1,T&1,A),v+=N(g>>1&1,T>>1&1,A),x+=N(g>>2,T>>2,A),w++}c[h(y,m,p)]=u.length/3,u.push(t[0]+(y+_/w)*n,t[1]+(m+v/w)*n,t[2]+(p+x/w)*n)}}for(let p=1;p<a-1;p++)for(let m=1;m<o-1;m++)for(let y=1;y<r-1;y++){let w=l[h(y,m,p)];for(let[_,v,x]of[[[1,0,0],[0,1,0],[0,0,1]],[[0,1,0],[0,0,1],[1,0,0]],[[0,0,1],[1,0,0],[0,1,0]]]){let S=l[h(y+_[0],m+_[1],p+_[2])];if(w<0==S<0)continue;let b=(A,R)=>c[h(y-v[0]*A-x[0]*R,m-v[1]*A-x[1]*R,p-v[2]*A-x[2]*R)],g=b(0,0),T=b(1,0),M=b(1,1),E=b(0,1);g<0||T<0||M<0||E<0||(w<0?d.push(g,T,M,g,M,E):d.push(g,M,T,g,E,M))}}let f=new xt;return f.setAttribute("position",new at(u,3)),f.setIndex(d),f.computeVertexNormals(),f}var Od=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],gl={};function Hd(s){let t=s.toFixed(4);if(gl[t])return gl[t];let e=Bd(s),n=zd(e,[-.045,-.12,-.05],[.12,.07,.165],.0036);n.deleteAttribute("uv");let i=n.attributes.position,r=new Float32Array(i.count*3);for(let o=0;o<i.count;o++){let a=i.getX(o),l=i.getY(o),c=i.getZ(o),h=Math.exp(-Math.pow((a-s-.024)/.012,2)-Math.pow((c-.004)/.016,2))*.6+Math.exp(-Math.pow((c+s+.012)/.01,2))*.35,u=Math.abs(Math.sin((l+.0205)/.0205*Math.PI));r.set([.47+h*.05,.265-h*.05,.175-h*.04].map(d=>d*N(1,.92,(1-u)*(c<.01?1:0))),o*3)}return n.setAttribute("color",new Ft(r,3)),gl[t]=n}function Jc(s){let t=Et(new Yn({vertexColors:!0,roughness:.6,sheen:.12,sheenColor:new ot(.9,.35,.22),sheenRoughness:.5,envMapIntensity:.4}),{cabin:1,key:"skin",normal:"vec3 q=vWp*0.+vHp*900.; normal=normalize(normal+(vec3(ns(q.xy),ns(q.yz),ns(q.zx))-.5)*.10);",vHead:"varying vec3 vHp;",vert:"vHp=position;",fHead:"varying vec3 vHp;"}),e=Et(new vt({color:s.sleeve,roughness:.95,envMapIntensity:.35,normalMap:s.cloth,normalScale:new j(.6,.6),side:$t}),{cabin:1,key:"sleeve"}),n=Hd(s.grip),i=[];for(let r of[-1,1]){let o=new Pt,a=new lt(n,t);a.castShadow=a.receiveShadow=!0,o.add(a),r<0&&(a.scale.x=-1);let l=22,c=20,h=[],u=[],d=[];for(let m=0;m<=l;m++){let y=m/l,w=N(.034,.062,Math.pow(y,.8))+(m===0?-.004:0)+(m>0&&m<3?.002:0);for(let _=0;_<=c;_++){let v=_/c*Math.PI*2,x=1+.045*Math.sin(y*34+Math.sin(v*2)*1.7)*Math.exp(-y*2.2)+.03*Math.sin(y*13+v*3);h.push(Math.cos(v)*w*x*1.08,Math.sin(v)*w*x,y*.36-.012),d.push(_/c*3,y*5)}}for(let m=0;m<l;m++)for(let y=0;y<c;y++){let w=m*(c+1)+y;u.push(w,w+1,w+c+1,w+1,w+c+2,w+c+1)}let f=new xt;f.setAttribute("position",new at(h,3)),f.setAttribute("uv",new at(d,2)),f.setIndex(u),f.computeVertexNormals();let p=new lt(f,e);p.castShadow=p.receiveShadow=!0,i.push({s:r,h:o,sl:p,wrist:new L(r*(s.grip+.0555),-.0705,.127)})}return i}var Io=Math.PI*.75,Qs=Math.PI*2.25,jc=(s,t)=>N(Io,Qs,z(s/t,0,1.02));function Qc(s,t,e,n,i){let r=i.ink||"#e9ebe8",o=i.red||"#e2412c";s.save(),s.translate(t,e);let a=s.createRadialGradient(0,0,n*.2,0,0,n);a.addColorStop(0,i.bg1||"#191b1d"),a.addColorStop(1,i.bg||"#0b0c0d"),s.fillStyle=a,s.beginPath(),s.arc(0,0,n,0,Gt),s.fill(),i.ring&&(s.strokeStyle=i.ring,s.lineWidth=n*.02,s.beginPath(),s.arc(0,0,n*.6,0,Gt),s.stroke());let l=i.major,c=i.minor||5;for(let h=0;h<=l*c;h++){let u=h/(l*c),d=N(Io,Qs,u),f=h%c===0,p=i.redFrom&&u*i.max>=i.redFrom-1e-6;s.strokeStyle=p?o:r,s.globalAlpha=f?1:.6,s.lineWidth=n*(f?.022:.01);let m=Math.cos(d),y=Math.sin(d),w=f?i.tick||.8:.86;s.beginPath(),s.moveTo(m*n*.93,y*n*.93),s.lineTo(m*n*w,y*n*w),s.stroke()}s.globalAlpha=1,i.redFrom&&(s.strokeStyle=o,s.lineWidth=n*.03,s.beginPath(),s.arc(0,0,n*.935,N(Io,Qs,i.redFrom/i.max),Qs),s.stroke()),s.fillStyle=r,s.textAlign="center",s.textBaseline="middle",s.font=`${i.weight||600} ${n*(i.fs||.17)}px ${ge}`;for(let h=0;h<=l;h++){if(i.skip&&h%i.skip)continue;let u=N(Io,Qs,h/l),d=(i.tick||.8)-.155;s.fillText(Math.round(i.max/l*h/(i.div||1)),Math.cos(u)*n*d,Math.sin(u)*n*d)}i.label&&(s.font=`500 ${n*.1}px ${ge}`,s.globalAlpha=.75,s.fillText(i.label,0,n*(i.ly??.42)),s.globalAlpha=1),s.restore()}var Rt=(s,t,e,n,i,r=600,o="center")=>{s.font=`${r} ${i}px ${ge}`,s.textAlign=o,s.textBaseline="middle",s.fillText(t,e,n)};var tr=(s,t,e,n,i,r)=>{s.beginPath(),s.roundRect?s.roundRect(t,e,n,i,r):s.rect(t,e,n,i)};function th(s,t,e,n,i,r,o=.5,a=.86,l=.55){let c=n.path;!c||c.length<2||(s.save(),s.beginPath(),c.forEach((h,u)=>{let d=t*o+h[0]*l*e/260,f=e*a-h[1]*l*e/260;u?s.lineTo(d,f):s.moveTo(d,f)}),s.lineJoin=s.lineCap="round",s.lineWidth=r*1.8,s.strokeStyle="rgba(255,255,255,.14)",s.stroke(),s.lineWidth=r,s.strokeStyle=i,s.stroke(),s.restore())}var js=(s,t,e,n,i)=>{i&&(s.fillStyle="#d02a22",s.beginPath(),s.arc(t,e,n,0,Gt),s.fill(),s.fillStyle="#fff",s.beginPath(),s.arc(t,e,n*.76,0,Gt),s.fill(),s.fillStyle="#111",Rt(s,i,t,e+n*.05,n*(i>99?.72:.9),800))},ti=(s,t,e,n,i)=>{if(!(!i.blink||!i.blinkOn)){s.fillStyle="#41e07a";for(let r of[-1,1])if(i.blink===r||i.blink===2){let o=r<0?t*.06:t*.94;s.beginPath(),s.moveTo(o+r*n,e),s.lineTo(o,e-n),s.lineTo(o,e-n*.45),s.lineTo(o-r*n,e-n*.45),s.lineTo(o-r*n,e+n*.45),s.lineTo(o,e+n*.45),s.lineTo(o,e+n),s.fill()}}},Po={comet(s,t,e,n){s.fillStyle="#05090a",s.fillRect(0,0,t,e);let i=z(n.kwF,-.35,1),r=t*.5,o=u=>e*(.86-.12*Math.sin(u*Math.PI)),a=u=>t*(.12+.76*u);s.lineCap="round",s.strokeStyle="rgba(255,255,255,.12)",s.lineWidth=5,s.beginPath();for(let u=0;u<=40;u++)s.lineTo(a(u/40),o(u/40));s.stroke();let l=.26,c=l+i*(1-l),h=26;for(let u=0;u<h;u++){let d=N(l,c,u/h),f=N(l,c,(u+1)/h);s.strokeStyle=i>=0?`rgba(255,${130-u*2},${80-u},${.15+.85*u/h})`:`rgba(110,235,190,${.2+.8*u/h})`,s.lineWidth=3+7*u/h,s.beginPath(),s.moveTo(a(d),o(d)),s.lineTo(a(f),o(f)),s.stroke()}s.fillStyle="#fff",s.beginPath(),s.arc(a(c),o(c),8,0,Gt),s.fill(),s.fillStyle="#f4f6f4",Rt(s,n.spd,r,e*.42,e*.46,600),s.fillStyle="rgba(255,255,255,.55)",Rt(s,"km/h",r,e*.68,e*.075,500),s.fillStyle="#ff8a5c",Rt(s,n.gear,t*.24,e*.42,e*.17,700),s.fillStyle="rgba(255,255,255,.7)",Rt(s,`${n.soc}%`,t*.76,e*.36,e*.105,600),Rt(s,`${n.range} km`,t*.76,e*.5,e*.075,500),js(s,t*.88,e*.42,e*.085,n.limit),ti(s,t,e*.13,15,n)},wideDial(s,t,e,n){s.fillStyle="#0a0b0a",s.fillRect(0,0,t,e);let i=t/2,r=e*.6,o=e*.5,a=28,l=z(n.rpm/n.red,0,1.08);for(let c=0;c<a;c++){let h=c/(a-1),u=Math.PI*(1+h),d=h<=l,f=h>.86;s.save(),s.translate(i,r+26),s.rotate(u),s.fillStyle=d?f?"#ff4b2e":"#e9efb0":"rgba(255,255,255,.10)",s.fillRect(o*1.02,-5,40,10),s.restore()}s.fillStyle="#f2f4e6",Rt(s,n.spd,i,r-4,e*.38,700),Rt(s,n.gear,i,r+e*.27,e*.14,700),s.fillStyle="rgba(255,255,255,.6)",Rt(s,"\uD130\uBCF4",t*.15,e*.3,e*.085,500),Rt(s,"\uC55E\uB4A4 \uD798",t*.85,e*.3,e*.085,500),s.fillStyle="rgba(255,255,255,.12)",s.fillRect(t*.07,e*.42,t*.16,14),s.fillRect(t*.77,e*.42,t*.16,14),s.fillStyle="#cfe36a",s.fillRect(t*.07,e*.42,t*.16*z(n.boost,0,1),14),s.fillRect(t*.77,e*.42,t*.16*z(n.split,0,1),14),s.fillStyle="#f2f4e6",Rt(s,`${(n.boost*1.4).toFixed(1)}`,t*.15,e*.6,e*.13,600),Rt(s,`${Math.round((1-n.split)*100)}:${Math.round(n.split*100)}`,t*.85,e*.6,e*.13,600),js(s,t*.27,e*.82,e*.075,n.limit),ti(s,t,e*.13,15,n)},calm(s,t,e,n){s.fillStyle="#10181a",s.fillRect(0,0,t,e),s.fillStyle="#f0f2ec",Rt(s,n.spd,t*.24,e*.5,e*.5,600),s.fillStyle="rgba(240,242,236,.6)",Rt(s,"km/h",t*.24,e*.82,e*.09,500),th(s,t,e,n,"#9fc79a",9,.56,.82,.5),s.fillStyle="#f0f2ec",s.beginPath(),s.moveTo(t*.56,e*.72),s.lineTo(t*.56+11,e*.86),s.lineTo(t*.56-11,e*.86),s.fill(),s.fillStyle="rgba(240,242,236,.85)",Rt(s,n.gear,t*.84,e*.36,e*.2,600),Rt(s,`${n.range} km`,t*.84,e*.62,e*.1,500),js(s,t*.42,e*.24,e*.1,n.limit),ti(s,t,e*.12,15,n)},tiger(s,t,e,n){s.fillStyle="#080706",s.fillRect(0,0,t,e);let i=34,r=z(n.rpm/n.red,0,1.06);for(let o=0;o<i;o++){let a=o/(i-1),l=t*(.05+.9*a),c=e*(.18+.26*a*a),h=a<=r;s.fillStyle=h?a>.88?"#ff2f1c":a>.7?"#ffb01f":"#f08a12":"rgba(240,138,18,.13)",s.beginPath(),s.moveTo(l,e*.06),s.lineTo(l+16,e*.06),s.lineTo(l+4,e*.06+c),s.lineTo(l-6,e*.06+c),s.fill()}r>.96&&n.blinkFast&&(s.fillStyle="rgba(255,60,30,.35)",s.fillRect(0,0,t,e)),s.fillStyle="#fff3df",Rt(s,n.gear,t*.5,e*.72,e*.46,800),Rt(s,n.spd,t*.2,e*.74,e*.3,700),s.fillStyle="rgba(255,243,223,.55)",Rt(s,"km/h",t*.335,e*.8,e*.09,500),s.fillStyle="#fff3df",Rt(s,(n.rpm/1e3).toFixed(1),t*.77,e*.74,e*.24,700),s.fillStyle="rgba(255,243,223,.55)",Rt(s,"\xD71000",t*.885,e*.78,e*.09,500),ti(s,t,e*.55,14,n)},flame(s,t,e,n){s.fillStyle="#070812",s.fillRect(0,0,t,e);let i=z(n.kwF,0,1),r=t/2,o=e*.6,a=n.t;for(let l=3;l>=0;l--){let c=e*(.26+.1*l)*(.7+i*.55);s.fillStyle=["#e8ffd0","#8dffb8","#2f8dff","#2433d6"][l],s.globalAlpha=[.95,.7,.55,.45][l]*(.35+.65*i),s.beginPath();for(let h=0;h<=40;h++){let u=h/40*Gt,d=Math.max(0,-Math.sin(u)),f=Math.sin(u*5+a*9+l)*.12+Math.sin(u*9-a*13+l*2)*.07,p=c*(.78+d*(.5+f*2));s.lineTo(r+Math.cos(u)*p*.8,o+Math.sin(u)*p*.78)}s.fill()}s.globalAlpha=1,s.fillStyle="#05060c",s.beginPath(),s.arc(r,o,e*.27,0,Gt),s.fill(),s.fillStyle="#fff",Rt(s,n.spd,r,o,e*.3,800),s.fillStyle="#c8ff3e",Rt(s,n.gear,t*.2,e*.5,e*.34,800),s.fillStyle="rgba(255,255,255,.6)",Rt(s,"\uD749\uB0B4 \uBCC0\uC18D",t*.2,e*.78,e*.085,500),s.fillStyle="#fff",Rt(s,`${Math.round(n.rpm/100)*100}`,t*.8,e*.46,e*.17,700),s.fillStyle="rgba(255,255,255,.6)",Rt(s,"rpm(\uAC00\uC9DC)",t*.8,e*.65,e*.085,500),ti(s,t,e*.13,15,n)},wave(s,t,e,n){s.fillStyle="#0a1a1c",s.fillRect(0,0,t,e);let i=z(Math.abs(n.kwF),0,1);for(let r=0;r<4;r++){s.strokeStyle=n.kwF>=0?`rgba(180,235,220,${.75-r*.17})`:`rgba(140,255,170,${.75-r*.17})`,s.lineWidth=4-r*.7,s.beginPath();for(let o=0;o<=60;o++){let a=o/60;s.lineTo(a*t,e*.76+Math.sin(a*9+n.t*(1.2+r*.2)+r)*e*(.02+i*.13)*Math.sin(a*Math.PI)+r*5)}s.stroke()}s.fillStyle="#effaf4",Rt(s,n.spd,t*.5,e*.38,e*.48,500),s.fillStyle="rgba(239,250,244,.6)",Rt(s,"km/h",t*.655,e*.5,e*.08,500,"left"),s.fillStyle="#effaf4",Rt(s,n.gear,t*.2,e*.36,e*.15,600),Rt(s,`${n.soc}%`,t*.84,e*.3,e*.11,500),js(s,t*.32,e*.36,e*.085,n.limit),ti(s,t,e*.12,14,n)},lcd(s,t,e,n){s.fillStyle=n.lcdBg||"#0a0b0c",s.fillRect(0,0,t,e),s.fillStyle=n.lcdInk||"#f0ece2",Rt(s,n.gear,t*.5,e*.27,e*.36,700),Rt(s,n.spd,t*.5,e*.62,e*.24,600),s.globalAlpha=.6,Rt(s,`${n.odo} km`,t*.5,e*.86,e*.115,500),s.globalAlpha=1,ti(s,t,e*.14,15,n)},strip(s,t,e,n){s.clearRect(0,0,t,e),s.fillStyle="#0b0e0f",s.fillRect(0,0,t,e),s.fillStyle="#f3f6f4",Rt(s,n.spd,t*.255,e*.52,e*.74,500),s.fillStyle="rgba(243,246,244,.5)",Rt(s,n.gear,t*.17,e*.52,e*.42,500),Rt(s,`${n.soc}%`,t*.345,e*.54,e*.36,500),s.fillStyle="rgba(255,255,255,.16)",s.fillRect(t*.42,e*.48,t*.34,4);let i=n.kwF;s.fillStyle=i>=0?"#f3f6f4":"#7ddf9a",s.fillRect(t*.505,e*.44,t*.25*z(i,-.34,1),8),n.limit&&js(s,t*.81,e*.5,e*.32,n.limit),ti(s,t,e*.5,15,n)}};function yl(s,t,e,n,i={}){let r=t*(i.cx||.5),o=e*(i.cy||.78),a=e/(i.far||62),l=u=>{let d=1/(1+Math.max(-12,u[1])*.0135);return[r+u[0]*a*1.35*d,o-u[1]*a*d*1.18,d]},c=u=>{s.beginPath(),u.forEach((d,f)=>{let p=l(d);f?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1])})};if(s.lineJoin=s.lineCap="round",n.L.length>1){let u=n.L[0][0].map(l),d=n.L[n.L.length-1][0].map(l);s.beginPath(),u.forEach((f,p)=>p?s.lineTo(f[0],f[1]):s.moveTo(f[0],f[1])),d.reverse().forEach(f=>s.lineTo(f[0],f[1])),s.closePath(),s.fillStyle="rgba(255,255,255,.07)",s.fill()}if(n.plan&&n.plan.length>1){let u=[],d=[],f=n.me[0]*.42;n.plan.forEach((y,w)=>{let _=n.plan[Math.min(w+1,n.plan.length-1)],v=n.plan[Math.max(w-1,0)],x=_[0]-v[0],S=_[1]-v[1],b=Math.hypot(x,S)||1;u.push(l([y[0]+S/b*f,y[1]-x/b*f])),d.push(l([y[0]-S/b*f,y[1]+x/b*f]))});let p=u[u.length-1][1],m=s.createLinearGradient(0,o,0,Math.min(p,o-1));m.addColorStop(0,"rgba(70,160,255,.95)"),m.addColorStop(1,"rgba(70,160,255,.05)"),s.beginPath(),u.forEach((y,w)=>w?s.lineTo(y[0],y[1]):s.moveTo(y[0],y[1])),d.reverse().forEach(y=>s.lineTo(y[0],y[1])),s.closePath(),s.fillStyle=m,s.fill()}for(let[u,d]of n.L)c(u),s.strokeStyle=d?"rgba(255,255,255,.62)":"rgba(255,255,255,.34)",s.lineWidth=d?e*.008:e*.007,s.setLineDash(d?[]:[e*.035,e*.04]),s.stroke();if(s.setLineDash([]),n.stop){let u=l([n.stop[0]-n.w/2,n.stop[1]]),d=l([n.stop[0]+n.w/2,n.stop[1]]);s.beginPath(),s.moveTo(u[0],u[1]),s.lineTo(d[0],d[1]),s.strokeStyle="#ff5348",s.lineWidth=e*.016,s.stroke()}let h=(u,d,f,p,m,y,w,_)=>{let v=l([u,d]),x=v[2],S=f*a*1.35*x,b=p*a*x*1.05;if(s.save(),s.translate(v[0],v[1]),s.rotate(m),s.fillStyle="rgba(0,0,0,.35)",tr(s,-S/2-1,-b/2+2,S+2,b+1,S*.3),s.fill(),s.fillStyle=y,tr(s,-S/2,-b/2,S,b,S*.32),s.fill(),s.fillStyle="rgba(12,16,20,.72)",tr(s,-S*.38,-b*.24,S*.76,b*.17,S*.12),s.fill(),tr(s,-S*.36,b*.2,S*.72,b*.1,S*.1),s.fill(),w&&(s.fillStyle="#ff4a3d",s.fillRect(-S*.44,b*.42,S*.26,b*.06),s.fillRect(S*.18,b*.42,S*.26,b*.06)),_){s.fillStyle="#ffb02e";for(let g of[-.46,.38])s.fillRect(_>0?S*.24:-S*.5,b*g,S*.26,b*.09)}s.restore()};for(let u of[...n.cars].sort((d,f)=>f[1]-d[1]))h(u[0],u[1],u[2],u[3],u[4],"#a9b2ba",u[5],u[6]);h(0,0,n.me[0],n.me[1],0,"#fff",0,n.blink)}var eh={map(s,t,e,n,i){s.fillStyle=i.bg,s.fillRect(0,0,t,e),s.strokeStyle=i.grid,s.lineWidth=2;let r=n.odoM%80/80*46;for(let f=-1;f<9;f++)s.beginPath(),s.moveTo(0,f*46+r),s.lineTo(t,f*46+r-20),s.stroke();for(let f=0;f<6;f++)s.beginPath(),s.moveTo(f*t/5,0),s.lineTo(f*t/5-26,e),s.stroke();n.auto?(s.fillStyle="#101418",s.fillRect(0,0,t,e),yl(s,t,e,n.auto,{cx:t<e*1.15?.5:.66,cy:.84,far:36})):(th(s,t,e,n,i.line,13,.56,.8,.85),s.fillStyle=i.ink,s.beginPath(),s.moveTo(t*.56,e*.7),s.lineTo(t*.56+15,e*.85),s.lineTo(t*.56,e*.81),s.lineTo(t*.56-15,e*.85),s.fill());let o=t<e*1.15,a=o?Math.min(e*.095,t*.1):e*.105,l=(f,p,m,y)=>{let w=a*p;s.font=`${m} ${w}px Pretendard, sans-serif`;let _=s.measureText(f).width;return _>y&&(w*=y/_),w},c=o?t-28:t*.5,h=l(n.place,1,700,c-32),u=l(n.next,.78,500,c-32);s.fillStyle=i.card,tr(s,14,14,c,a*2.9,14),s.fill(),s.fillStyle=i.ink,Rt(s,n.place,28,14+a*.95,h,700,"left"),s.globalAlpha=.72,Rt(s,n.next,28,14+a*2.05,u,500,"left"),s.globalAlpha=1;let d=o?e-a*.9:14+a*.8;n.auto&&(s.fillStyle="#eef1f3"),Rt(s,n.clock,t-20,d,a*.85,600,"right"),s.globalAlpha=.65,Rt(s,n.temp,o?24:t-20,o?d:d+a,a*.7,500,o?"left":"right"),s.globalAlpha=1}};var rs=L,er=null,Vd=()=>er||(er={leather:Ic(),fabric:Pc(),carbon:kc()},er.leather.repeat.set(3,3),er.fabric.repeat.set(7,7),er),os=s=>{s=s.index?s.toNonIndexed():s;for(let t in s.attributes)["position","normal","uv"].includes(t)||s.deleteAttribute(t);return s.attributes.uv||s.setAttribute("uv",new Ft(new Float32Array(s.attributes.position.count*2),2)),s};function Fe(s,t=5,e=!1){let n=s[0].length,i=[],r=[],o=[];s.forEach((l,c)=>{let h=0;l.forEach((u,d)=>{d&&(h+=Math.hypot(u[0]-l[d-1][0],u[1]-l[d-1][1],u[2]-l[d-1][2])),i.push(...u),r.push((Math.abs(s[s.length-1][0][0]-s[0][0][0])>.3?u[0]:u[2])*t,h*t)})});for(let l=0;l<s.length-1;l++)for(let c=0;c<n-1;c++){let h=l*n+c,u=h+1,d=h+n,f=d+1;e?o.push(h,d,u,u,d,f):o.push(h,u,d,u,f,d)}let a=new xt;return a.setAttribute("position",new at(i,3)),a.setAttribute("uv",new at(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function xl(s,t,e=120,n=14){let i=[],r=[],o=[],a=[];for(let u=0;u<e;u++)a.push(s(u/e*Gt));let l=0;for(let u=0;u<=e;u++){let d=a[(u-1+e)%e],f=a[(u+1)%e],p=a[u%e],m=f[0]-d[0],y=f[1]-d[1],w=Math.hypot(m,y),_=y/w,v=-m/w,x=t(u/e*Gt);u&&(l+=Math.hypot(p[0]-a[u-1][0],p[1]-a[u-1][1]));for(let S=0;S<=n;S++){let b=S/n*Gt,g=Math.cos(b)*x[0],T=Math.sin(b)*x[1];i.push(p[0]+_*g,p[1]+v*g,T),r.push(l*9,S/n*1.1)}}for(let u=0;u<e;u++)for(let d=0;d<n;d++){let f=u*(n+1)+d;o.push(f,f+n+1,f+1,f+1,f+n+1,f+n+2)}let c=new xt;c.setAttribute("position",new at(i,3)),c.setAttribute("uv",new at(r,2)),c.setIndex(o),c.computeVertexNormals();let h=c.attributes.normal;for(let u=0;u<=n;u++){let d=u,f=e*(n+1)+u;for(let p of["X","Y","Z"]){let m=(h["get"+p](d)+h["get"+p](f))/2;h["set"+p](d,m),h["set"+p](f,m)}}return c}function nh(s,t){let e=s.body,n=Js(e),i=s.cab;s.extra&&s.extra(n,_t);let r=s.skin,o=Vd(),a=P=>typeof P=="string"?{n:n.zN,t:n.zT,f:n.zf,r:n.zr}[P[0]]+parseFloat(P.slice(1)||0):P,l=!!r.open,c=a(r.ws),h=a(r.rw),u=e.W/2,d=-(i.ex??.36),f=i.ey,p=i.ez??c+.42,m=n.gz0,y=new rs(d,f,p),w=new Pt,_={},v=(P,...B)=>{(_[P]=_[P]||[]).push(...B.map(os))},x=(P,B={})=>Et(new vt({envMapIntensity:.8,roughness:.8,side:$t,...P}),{cabin:1,key:"cab"+(B.key||""),...B}),S=(P,B,H={})=>{let J=P==="cloth"?o.fabric:o.leather;return x(P==="wood"?{map:Lc(B,H.dark||"#2a160b",3,H.open??1),roughness:H.r??.42,envMapIntensity:.7}:P==="alu"?{color:B,roughness:.34,metalness:.9,envMapIntensity:.8}:P==="carbon"?{map:o.carbon,roughness:.25,envMapIntensity:.9}:P==="gloss"?{color:B,roughness:.12,envMapIntensity:.9}:P==="paint"?{color:B,roughness:.3,metalness:.15,envMapIntensity:.8}:{color:B,normalMap:J,normalScale:new j(P==="cloth"?.9:.35,P==="cloth"?.9:.35),roughness:P==="cloth"?1:H.r??.62})},b={top:S(i.topT||"leather",i.top,{r:.78}),low:S(i.lowT||"leather",i.low),trim:S(i.trim.t,i.trim.c,i.trim),seat:S(i.seatT||"leather",i.seat||i.low),roof:x({color:i.roof||"#c9c5bb",normalMap:o.fabric,normalScale:new j(.3,.3),roughness:1,envMapIntensity:.3}),black:x({color:"#111214",roughness:.5}),gloss:x({color:"#060708",roughness:.1,envMapIntensity:.8}),metal:x({color:i.metal||"#b9bdbf",roughness:.26,metalness:1,envMapIntensity:.9}),acc:x({color:i.acc,roughness:.6}),carpet:x({color:"#141414",roughness:1,envMapIntensity:.1})},g={value:0};b.amb=Et(new ve({color:"#000"}),{key:"amb"}),b.amb.onBeforeCompile=null,b.amb=new ve({color:i.amb||"#ffffff",toneMapped:!0});let T=new ot(i.amb||"#fff"),M={crest:-.255,crestZ:-.98,edgeZ:-.7,edgeY:-.3,trimH:.075,faceZ:-.685,lowY:-.56,lowZ:-.62,kneeY:-.8,kneeZ:-.8,hood:.03,hoodW:.21,hoodX:0,wave:0,tilt:.05,drop:.02,...i.dash},E=P=>{let B=n.w(m)*(e.shoulder||.93)*(e.gb||.95),H=.13*Math.pow(Math.abs(P)/B,2);return[m+.09+H,n.top(m)+.004-H*.02]},A=u-.115,R=P=>{let B=P-d-M.hoodX,H=M.hood*Math.exp(-Math.pow(Math.abs(B)/M.hoodW,M.hoodP||3.4)),J=M.wave?Math.sin(P/u*3.4+M.wavePh)*M.wave:0,Y=z((P-d)/(u-d),0,1),G=-M.tilt*K(.12,.42,P-d)*(1-K(.62,.9,P-d))*-1,it=K(A-.12,A,Math.abs(P)),[et,kt]=E(P),bt=-M.drop*Y+J,st=M.edgeZ-H*.35+G-Y*.03,Tt=f+M.crest+H+bt,St=Math.max(p+M.crestZ-H*.6,et+.12);return{A:[[et,Math.min(kt,Tt-.004)],[N(et,St,.45),N(kt,Tt,.72)],[St,Tt-.006],[N(St,p+st,.55),Tt],[p+st-.03,f+M.edgeY+H+bt+.024+Math.max(0,M.crest-M.edgeY)*.35],[p+st-.006,f+M.edgeY+H+bt+.012],[p+st,f+M.edgeY+H+bt-.006],[p+st-.012,f+M.edgeY+bt+H-.022],[p+M.faceZ+G-.02-Y*.03-H*.9,f+M.edgeY+bt-.03]],B:[[p+M.faceZ+G-.02-Y*.03-H*.9,f+M.edgeY+bt-.03],[p+M.faceZ+G-.015-Y*.03-H*.5,f+M.edgeY+bt-.03-M.trimH*.5],[p+M.faceZ+G-.02-Y*.03,f+M.edgeY+bt-.03-M.trimH]],C:[[p+M.faceZ+G+.004-Y*.03,f+M.edgeY+bt-.032-M.trimH],[p+M.faceZ+G+.022-Y*.03,f+M.edgeY+bt-.05-M.trimH],[p+N(M.faceZ,M.lowZ,.6)+G-Y*.03,f+N(M.edgeY-.05-M.trimH,M.lowY,.55)],[p+M.lowZ-Y*.03,f+M.lowY],[p+M.lowZ-.03-Y*.03,f+M.lowY-.05],[p+M.kneeZ,f+M.kneeY]]}},C=64,I=Array.from({length:C+1},(P,B)=>N(-A,A,B/C)),k=(P,B)=>{let H=[0];for(let G=1;G<P.length;G++)H.push(H[G-1]+Math.hypot(P[G][0]-P[G-1][0],P[G][1]-P[G-1][1])+1e-4);let J=ts(P.map((G,it)=>[H[it],G[0]])),Y=ts(P.map((G,it)=>[H[it],G[1]]));return Array.from({length:B+1},(G,it)=>{let et=H[H.length-1]*it/B;return[J(et),Y(et)]})},D=I.map(P=>R(P)),F=(P,B)=>D.map((H,J)=>k(H[P],B).map(([Y,G])=>[I[J],G,Y]));v(i.dashTop||"top",Fe(F("A",26),5)),v("trim",Fe(F("B",6),i.trim.k||2)),v("low",Fe(F("C",14),5));let U=(P,B,H,J=-A+.01,Y=A-.01,G=60)=>v(H,_t.tube(Array.from({length:30},(it,et)=>{let kt=N(J,Y,et/29),bt=P(R(kt));return[kt,bt[1],bt[0]]}),B,G,6));i.stitch!==0&&U(P=>[P.A[5][0]+.004,P.A[5][1]+.008],.0012,"acc"),U(P=>[P.B[2][0]+.004,P.B[2][1]+.002],.0022,i.line||"metal"),i.amb&&U(P=>[P.B[0][0]+.006,P.B[0][1]-.003],.0022,"amb");let O=(P,B,H=0)=>{let J=R(P),Y=f+M.edgeY+B,G=N(J.B[0][0],J.B[2][0],z((J.B[0][1]-Y)/(J.B[0][1]-J.B[2][1]+1e-4),0,1));return[P,Y,G+H]};for(let P of i.vents||[]){let B=P.car?P.x:d+P.x,H=P.y!==void 0?O(B,P.y,.004):O(B,-.03-M.trimH/2,.004);if(P.t==="round"){let J=new Je(P.r,P.r*.13,10,32);J.translate(...H),v(P.m||"metal",J);let Y=new qt(P.r*.94,P.r*.94,.02,28);Y.rotateX(Math.PI/2),Y.translate(H[0],H[1],H[2]-.012),v("black",Y);for(let it=0;it<(P.n||3);it++){let et=_t.rbox(P.r*1.8*Math.sqrt(1-Math.pow(((it+.5)/(P.n||3)-.5)*1.8,2)),P.r*.09,.02,.002,H[0],H[1]+((it+.5)/(P.n||3)-.5)*P.r*1.8,H[2]+.002,.35);v("gloss",et)}let G=new qt(P.r*.16,P.r*.2,.016,14);G.rotateX(Math.PI/2),G.translate(H[0],H[1],H[2]+.006),v(P.m||"metal",G)}else{v("black",_t.rbox(P.w,P.h,.03,.006,H[0],H[1],H[2]-.01));let J=P.n||3;for(let Y=0;Y<J;Y++)v(P.m||"gloss",P.dir==="v"?_t.rbox(.004,P.h*.9,.016,.001,H[0]+((Y+.5)/J-.5)*P.w,H[1],H[2]+.004,0,.3,P.slant||0):_t.rbox(P.w*.96,.0045,.018,.001,H[0],H[1]+((Y+.5)/J-.5)*P.h,H[2]+.004,.3));P.frame&&v(P.frame,_t.rbox(P.w+.012,.004,.02,.001,H[0],H[1]+P.h/2+.003,H[2]+.002),_t.rbox(P.w+.012,.004,.02,.001,H[0],H[1]-P.h/2-.003,H[2]+.002))}}let V=[],X=[],q=i.cluster||{},dt=(P,B=1,H={})=>{let J=new ve({map:P,transparent:!!H.alpha,toneMapped:!1});return J.color.setScalar(B),J},zt=Math.max(i.cluster?.z??-.69,-.69,M.edgeZ-M.hood*.35+.014,M.faceZ+.012),pt=i.cluster?.cy??-.286,mt=[];if(q.t==="panel"){let P=q.w||.34,B=q.h||.125,H=1024,J=Math.round(1024*B/P),[Y,G]=ie(H,J),it=Kt(Y,{aniso:4}),et=new ne(P,B,20,1),kt=et.attributes.position;it.generateMipmaps=!1,it.minFilter=An;for(let st=0;st<kt.count;st++)kt.setZ(st,Math.pow(kt.getX(st)/(P/2),2)*(q.curve??.02));let bt=new lt(et,dt(it));if(mt.push(bt.material),bt.position.set(d+(q.x||0),f+pt,p+zt),bt.rotation.x=-.3,w.add(bt),V.push({x:G,w:H,h:J,t:it,f:Po[q.style],hz:q.hz||15}),q.frame!==0){let st=[];for(let St=0;St<=24;St++){let Ht=(St/24-.5)*(P+.02),se=Math.pow(Ht/(P/2),2)*(q.curve??.02),tn=Math.min(1,(P/2+.01-Math.abs(Ht))/.012),we=B/2+.01-(1-Math.sqrt(1-Math.pow(1-tn,2)))*.012;st.push([[Ht,we,se-.03],[Ht,we,se-.002],[Ht,we-.003,se-.0012],[Ht,.003-we,se-.0012],[Ht,-we,se-.002],[Ht,-we,se-.03]])}let Tt=os(Fe(st,5));Tt.rotateX(-.3),Tt.translate(d+(q.x||0),f+pt,p+zt),v("gloss",Tt)}}if(q.t==="dials"){let P=q.w||.36,B=q.h||.15,H=1024,J=Math.round(1024*B/P),[Y,G]=ie(H,J);G.fillStyle=q.bg||"#0c0c0d",G.fillRect(0,0,H,J);let it=H/P,et=new Pt;et.position.set(d,f+pt,p+zt),et.rotation.x=-.3,w.add(et);{let st=P/2+.012,Tt=B/2+.01,St=[],Ht=3.2;for(let we=0;we<=30;we++){let hr=Math.PI*(-.12+1.24*we/30),us=Math.cos(hr),Ti=Math.sin(hr),vn=Math.pow(Math.pow(Math.abs(us),Ht)+Math.pow(Math.abs(Ti),Ht),-1/Ht),Dn=us*vn*st,Ai=Ti*vn*Tt;St.push([[Dn*.99,Ai*.99,-.03],[Dn,Ai,0],[Dn*1.02,Ai*1.03,.055],[Dn*1.035,Ai*1.07,.06],[Dn*1.05,Ai*1.1,.05],[Dn*1.05,Ai*1.1,-.09]])}let se=os(Fe(St,6));se.applyMatrix4(new Ot().makeRotationX(-.3).setPosition(d,f+pt,p+zt)),v(q.hoodM||"top",se);let tn=_t.rbox(P+.02,B+.016,.02,.03,0,0,-.014);tn.applyMatrix4(new Ot().makeRotationX(-.3).setPosition(d,f+pt,p+zt)),v("black",tn)}for(let st of q.dials){Qc(G,H/2+st.x*it,J/2-st.y*it,st.r*it,{bg:q.face,bg1:q.face1,ink:q.ink,red:q.red,...st});let Tt=new Je(st.r*1.02,st.r*(q.rim??.045),10,48),St=new lt(Tt,b[q.ringM||"metal"]);St.position.set(st.x,st.y,.004),et.add(St);let Ht=st.r*(st.len||.86),se=new xt;se.setAttribute("position",new at([-Ht*.2,-st.r*.032,0,-Ht*.2,st.r*.032,0,Ht,st.r*.009,0,Ht,-st.r*.009,0],3)),se.setIndex([0,2,1,0,3,2]);let tn=new lt(se,new ve({color:q.needle||"#ff5a2a",side:$t,toneMapped:!1}));tn.position.set(st.x,st.y,.006),et.add(tn);let we=new lt(new qt(st.r*.09,st.r*.11,.006,18).rotateX(Math.PI/2),b.black);we.position.set(st.x,st.y,.007),et.add(we),X.push({m:tn,src:st.src,max:st.max})}q.text&&(G.fillStyle=q.ink||"#ddd",G.font=`500 ${J*.06}px ${ge}`,G.textAlign="center",G.fillText(q.text,H/2,J*.95));let kt=dt(Kt(Y,{aniso:8}),.5),bt=new lt(new ne(P,B),kt);if(et.add(bt),w.userData.face=kt,q.lcd){let st=q.lcd,[Tt,St]=ie(256,Math.round(256*st.h/st.w)),Ht=Kt(Tt),se=new lt(new ne(st.w,st.h),dt(Ht));mt.push(se.material),se.position.set(st.x||0,st.y||0,.003),et.add(se),V.push({x:St,w:256,h:Tt.height,t:Ht,f:Po.lcd,hz:10,ex:{lcdInk:st.ink,lcdBg:st.bg}})}}if(q.t==="strip"){let[H,J]=ie(2048,60),Y=Kt(H),G=p+M.crestZ-.06,it=new lt(new ne(1.16,.034),dt(Y));mt.push(it.material),it.position.set(0,f+M.crest+.022,G),it.rotation.x=-.2,w.add(it),v("gloss",_t.rbox(1.16+.03,.034+.014,.012,.006,0,f+M.crest+.021,G-.008,-.2)),V.push({x:J,w:2048,h:60,t:Y,f:Po.strip,hz:12})}if(i.screen){let P=i.screen,B=640,H=Math.round(640*P.h/P.w),[J,Y]=ie(B,H),G=Kt(J),it=new Pt;G.generateMipmaps=!1,G.minFilter=An;let et=dt(G);mt.push(et);let kt=new lt(new ne(P.w,P.h),et);kt.position.z=.0085;let bt=new lt(_t.rbox(P.w+.016,P.h+.016,.014,P.r||.012,0,0,0),b.gloss);if(bt.castShadow=!0,it.add(kt,bt),P.back){let st=new lt(_t.rbox(P.w+.02,P.h+.02,.01,P.r||.012,0,0,-.006),b[P.back]);it.add(st)}it.position.set(d+P.x,f+P.y,p+P.z),it.rotation.set(P.rx??-.14,P.ry??-.2,0,"YXZ"),w.add(it),V.push({x:Y,w:B,h:H,t:G,f:(st,Tt,St,Ht)=>eh.map(st,Tt,St,Ht,{bg:"#10171a",grid:"rgba(255,255,255,.07)",line:"#4fb2ff",ink:"#fff",card:"rgba(0,0,0,.45)",...P.col}),hz:4})}let Z={R:.183,g:.0165,y:-.335,z:-.515,tilt:.4,t:3,...i.wheel},Ct=new Pt,Xt=new Pt;Ct.position.set(d,f+Z.y,p+Z.z),Ct.rotation.x=-Z.tilt,Ct.add(Xt),w.add(Ct);let Nt=P=>{let B=Z.R,H=Math.cos(P),J=Math.sin(P);if(Z.sq){let it=Z.sq;B=Z.R*Math.pow(Math.pow(Math.abs(H),it)+Math.pow(Math.abs(J),it),-1/it)*(Z.sqk||.95)}let Y=H*B,G=J*B;if(Z.flat&&G<-Z.R*Z.flat){let it=-Z.R*Z.flat-G;G=-Z.R*Z.flat-it*.12}return Z.flatT&&G>Z.R*Z.flatT&&(G=Z.R*Z.flatT+(G-Z.R*Z.flatT)*.15),[Y,G]},jt=P=>{let B=Z.bump===0?0:Math.exp(-Math.pow((Math.abs(Math.atan2(Math.sin(P),Math.abs(Math.cos(P))))-.42)/.17,2));return[Z.g*(1+.13*B),Z.g*(1.1+.1*B)]},oe={rim:b[Z.rimM||"black"],hub:b[Z.hubM||"black"]};Z.rimM||(oe.rim=x({color:Z.col||"#17181a",normalMap:o.leather,normalScale:new j(.3,.3),roughness:.6,envMapIntensity:.5})),Z.rimM==="wood"&&(oe.rim=S("wood",Z.col||"#6b3517",{r:.25,dark:"#2c1207"})),Z.hubM||(oe.hub=x({color:Z.hub||Z.col||"#17181a",normalMap:o.leather,normalScale:new j(.2,.2),roughness:.66}));let ae={rim:[],hub:[],metal:[],gloss:[],acc:[],trim:[]},$=(P,...B)=>ae[P].push(...B.map(os));if($("rim",xl(Nt,jt)),Z.stitch!==0&&$("acc",xl(P=>{let B=Nt(P),H=Math.hypot(...B);return[B[0]*(H-Z.g*1.02)/H,B[1]*(H-Z.g*1.02)/H]},()=>[.0011,.0016],120,5)),Z.mark){let P=[];for(let G=0;G<3;G++)P.push(xl(Nt,()=>[Z.g*1.03,Z.g*1.13],120,12));let B=P[0],H=B.attributes.position,J=[],Y=B.index.array;for(let G=0;G<Y.length;G+=3){let it=Math.atan2(H.getY(Y[G]),H.getX(Y[G]));Math.abs(it-Math.PI/2)<.05&&J.push(Y[G],Y[G+1],Y[G+2])}B.setIndex(J),$("acc",B)}let nt=(P,B,H,J="hub",Y=.045,G=0)=>{let et=[],kt=[],bt=Nt(P),st=Math.hypot(...bt)-Z.g*.6,Tt=Math.cos(P),St=Math.sin(P);for(let Ht=0;Ht<=10;Ht++){let se=Ht/10,tn=N(Y,st,se),we=N(B,H,se)+B*.25*Math.pow(Math.abs(se*2-1),3),hr=N(-.026+(Z.dish||0),-.004,K(0,1,se)),us=[];for(let Ti=0;Ti<=6;Ti++){let vn=(Ti/6-.5)*2,Dn=hr+.007*(1-vn*vn*vn*vn);us.push([Tt*tn-St*vn*we/2+G*-St,St*tn+Tt*vn*we/2+G*Tt,Dn])}et.push(us)}$(J,Fe(et,6))},rt=(P,B,H,J="hub",Y=-.018)=>$(J,_t.rbox(P,B,.045,H,0,0,Y+(Z.dish||0)));if(Z.t===3&&(rt(.128,.112,.045),nt(.06,.05,.034),nt(Math.PI-.06,.05,.034),nt(-Math.PI/2,Z.split?.02:.05,.03,Z.low||"hub"),$("gloss",_t.rbox(.042,.036,.012,.008,.086,.002,-.006),_t.rbox(.042,.036,.012,.008,-.086,.002,-.006)),$("metal",_t.rbox(.004,.03,.016,.002,.066,.002,-.004),_t.rbox(.004,.03,.016,.002,-.066,.002,-.004))),Z.t===2&&(rt(.17,.084,.036),nt(-.03,.046,.04),nt(Math.PI+.03,.046,.04),$("metal",_t.rbox(.28,.004,.014,.002,0,.037,-.006+(Z.dish||0)*.5)),$("gloss",_t.rbox(.03,.026,.01,.006,.108,-.002,-.004),_t.rbox(.03,.026,.01,.006,-.108,-.002,-.004))),Z.t==="thin"){let P=new qt(.036,.042,.03,32);P.rotateX(Math.PI/2),P.translate(0,0,-.03+(Z.dish||0)),$("hub",P);for(let B of[0,Math.PI,-Math.PI/2]){let H=[],J=Z.R-Z.g*.4;for(let Y of[-1,1])for(let G of[0]);nt(B,.034,.022,"metal",.034);for(let Y=0;Y<3;Y++){let G=N(.07,J-.03,Y/2),it=new qt(.0065-Y*.001,.0065-Y*.001,.003,14);it.rotateX(Math.PI/2),it.translate(Math.cos(B)*G,Math.sin(B)*G,N(-.018,.002,Y/2)+.004+(Z.dish||0)*(1-Y/2)),$("gloss",it)}}}if(Z.t==="V"){rt(.12,.1,.03),nt(.22,.032,.026,"trim"),nt(Math.PI-.22,.032,.026,"trim"),nt(-.5,.03,.024),nt(Math.PI+.5,.03,.024);for(let P of[-1,1])$("acc",_t.rbox(.024,.024,.014,.012,P*.074,-.03,-.002))}Z.t==="one"&&(rt(.19,.07,.035),nt(-.1,.05,.05),nt(Math.PI+.1,.05,.05));{let P=i.mark(_t).map(B=>(B.translate(0,0,.0065+(Z.dish||0)),B));$(Z.markM||"metal",...P)}for(let P in ae)if(ae[P].length){let B=new lt(Ce(ae[P]),oe[P]||b[P]);B.castShadow=B.receiveShadow=!0,Xt.add(B)}{let P=new qt(.036,.05,.22,20);P.rotateX(Math.PI/2-Z.tilt),P.translate(d,f+Z.y-.052,p+Z.z-.13),v("black",P);for(let B of[-1,1])v("black",_t.tube([[d+B*.03,f+Z.y-.02,p+Z.z-.07],[d+B*.1,f+Z.y+.015,p+Z.z-.075],[d+B*.165,f+Z.y+.03,p+Z.z-.07]],.0062,12,8))}if(i.paddle)for(let P of[-1,1]){let B=_t.rbox(.03,.075,.005,.004,P*.135,.034,-.04,0,0,P*-.2),H=new lt(os(B),b[i.paddle]);Xt.add(H)}let ut=(P,B)=>{let H=9,J=0;for(let Y=0;Y<=40;Y++){let G=Cn(n,P,Y/40),it=Math.abs(G[0]-B);it<H&&(H=it,J=G[1])}return J},ft=e.roofW/2,Lt=l?0:1,wt=(P,B,H,J,Y)=>{for(let G of[-1,1]){let et=[];for(let kt=0;kt<=14;kt++){let bt=kt/14,st=N(P,B,bt),Tt=H(bt),St=ut(st,Tt),Ht=J(bt);et.push([[G*(Tt+.012),St-.012,st-.02],[G*(Tt-Ht*.55),St-.012,st+0],[G*(Tt-Ht*.72),St-.032,st+.02],[G*(Tt-Ht*.35),St-.05,st+.055],[G*(Tt+.02),St-.04,st+.075]])}v(Y,Fe(et,4))}},Vt=n.w(m)*(e.shoulder||.93)*(e.gb||.95)-.035;if(Lt&&wt(m+.06,c+.02,P=>N(Vt,ft+.02,P),P=>N(.066,.06,P)*(i.pil||1),"roof"),!l){let P=[],B=Math.max(h,p+.5);for(let J=0;J<=14;J++){let Y=N(c-.01,B,J/14),G=[];for(let it=0;it<=20;it++){let et=(it/20-.5)*2,kt=et*(ft+.03),bt=ut(Y,Math.abs(kt))-.035-.02*Math.pow(Math.abs(et),6)-0;G.push([kt,bt,Y])}P.push(G)}if(!i.glassRoof)v("roof",Fe(P,4));else{let J=P.slice(0,4);v("roof",Fe(J,4))}let H=[];for(let J=0;J<=20;J++){let Y=(J/20-.5)*2,G=Y*(ft+.03),it=ut(c,Math.abs(G));H.push([[G,it-.008,c-.045],[G,it-.045,c-.03],[G,it-.052,c+.02],[G,it-.036,c+.06]])}v("roof",Fe(H,4));for(let J of[-1,1]){let Y=J*.31,G=ut(c+.05,.3)-.05;v("roof",_t.rbox(.36,.014,.13,.006,Y,G,c+.065,.1))}}let Wt=p+.52,Qt=16;for(let P of[-1,1]){let B=[[],[],[]];for(let G=0;G<=Qt;G++){let it=G/Qt,et=N(m+.16,Wt,it),kt=l?[n.w(et)*.87,n.top(et)+.01]:Cn(n,et,0),bt=kt[0]-.012,st=kt[1]+.006+(i.sill||0),Tt=K(0,.3,it),St=Ht=>P*(bt-Ht);B[0].push([[St(-.018),st-.002,et],[St(.02),st+.004,et],[St(.05),st-.006,et],[St(.062),st-.03,et],[St(.066),st-.1,et]]),B[1].push([[St(.066),st-.1,et],[St(.074),st-.14,et],[St(.07),st-.18,et]]),B[2].push([[St(.07),st-.182,et],[St(.085),st-.21,et],[St(.085+.055*Tt),st-.245,et],[St(.085+.06*Tt),st-.285,et],[St(.07),st-.33,et],[St(.06),st-.6,et],[St(.03),st-.78,et]])}v("top",Fe(B[0],5)),v("trim",Fe(B[1],i.trim.k||2)),v("low",Fe(B[2],5));let H=p-.28,J=l?n.w(H)*.87:Cn(n,H,0)[0],Y=n.top(H);v("metal",_t.rbox(.014,.022,.12,.006,P*(J-.084),Y-.13,H)),i.amb&&v("amb",_t.tube(Array.from({length:10},(G,it)=>{let et=N(m+.3,Wt,it/9);return[P*((l?n.w(et)*.87:Cn(n,et,0)[0])-.012-.0755),n.top(et)-.095,et]}),.002,24,5))}if(!l)for(let P of[-1,1]){let B=p+.24;v("roof",_t.rbox(.05,.75,.14,.02,P*(n.w(B)*.9-.06),n.top(B)+.24,B+.06,0,0,P*.16))}{let P={w:.2,y:-.62,z0:-.72,z1:.42,...i.console},B=d+.36+(P.x||0),H=[];for(let et=0;et<=14;et++){let kt=et/14,bt=p+N(P.z0,P.z1,kt),st=f+P.y+(P.rise||.14)*Math.pow(1-kt,2.4)-0,Tt=P.w/2;H.push([[B-Tt-.02,f-1.05,bt],[B-Tt-.008,st-.05,bt],[B-Tt,st-.012,bt],[B-Tt+.014,st,bt],[B+Tt-.014,st,bt],[B+Tt,st-.012,bt],[B+Tt+.008,st-.05,bt],[B+Tt+.02,f-1.05,bt]])}v(P.low?"carpet":"low",Fe(H,4));let J=H.map(et=>[[et[3][0]+.006,et[3][1]+.0022,et[3][2]],[et[4][0]-.006,et[4][1]+.0022,et[4][2]]]);v("trim",Fe(J,i.trim.k||2)),w.userData.cup=new rs(B+.045,f+P.y+.035,p-.3);let Y=B-.045,G=p-.44,it=f+P.y+(P.rise||.14)*Math.pow(1-z((G-p-P.z0)/(P.z1-P.z0),0,1),2.4);if(i.gear==="stick"){v("black",_t.tube([[Y,it,G],[Y+.004,it+.08,G+.012]],.0055,6,8));let et=new Te(.023,20,16);et.translate(Y+.004,it+.098,G+.014),v("trim",et);let kt=new Ps(.045,.05,20,1,!0);kt.translate(Y,it+.02,G),v("seat",kt)}else if(i.gear==="lever")v("metal",_t.rbox(.02,.06,.02,.008,Y,it+.03,G)),v("low",_t.rbox(.05,.034,.075,.016,Y,it+.07,G+.008,.18)),v("metal",_t.rbox(.052,.005,.05,.002,Y,it+.075,G+.004,.18));else if(i.gear==="knob"){let et=new qt(.031,.034,.024,40);et.translate(Y,it+.012,G),v("metal",et);let kt=new qt(.026,.026,.004,32);kt.translate(Y,it+.026,G),v("gloss",kt)}else i.gear==="stub"&&v("gloss",_t.rbox(.024,.032,.05,.009,Y,it+.014,G,.25))}for(let P of[0,1]){let B=P?d+.74:d,H=f-.68,J=p+0;P&&v("seat",_t.rbox(.5,.16,.52,.06,B,H,J-.08,.12),_t.rbox(.46,.64,.15,.06,B,H+.36,J+.24,.24),_t.rbox(.1,.12,.5,.04,B-.22,H+.05,J-.08,.12),_t.rbox(.1,.12,.5,.04,B+.22,H+.05,J-.08,.12),_t.rbox(.25,.16,.09,.04,B,H+.76,J+.36,.2))}v("carpet",os(new re(e.W*.9,.04,2.2)).translate(0,Math.max(e.sill+.1,f-1.12),p-.1));{let P=new ne(e.W*.92,.9);P.translate(0,f-.75,p+M.kneeZ-.22),v("carpet",P)}i.extra&&i.extra({add:v,KIT:_t,E:y,S:n,prof:R,face:O,V:rs,d:M,b:e});let ye=(P,B,H,J)=>{let Y=new ne(P,B,8,1),G=Y.attributes.position,it=Y.attributes.uv;for(let et=0;et<it.count;et++)it.setXY(et,N(H[0],H[1],it.getX(et)),N(H[2],H[3],it.getY(et)));return new lt(Y,new ve({map:t,toneMapped:!1,color:new ot(J,J,J)}))};{let P={w:.225,h:.058,...i.rear},B=new Pt,H=l?n.roof(c+.05)-.06:ut(c,0)-.095,J=c-(l?0:.055);B.add(new lt(_t.rbox(P.w+.016,P.h+.016,.022,.012,0,0,-.008),b.black));let Y=ye(P.w,P.h,[.98,.02,.3,.72],.86);Y.position.z=.0045,B.add(Y),B.position.set(0,H,J),B.lookAt(new rs(d*.75,f,p)),w.add(B),v("black",_t.rbox(.02,.05,.03,.006,0,H+.045,J-.018))}if(n.mir)for(let P of[-1,1]){let B=n.mir,H=ye(B.w*.84,B.h*.78,P<0?[1,.62,.22,.8]:[.38,0,.22,.8],.8);H.position.set(P*B.x,B.y,B.z+.037),H.rotation.y=P*-.18,w.add(H)}for(let P in _){let B=new lt(Ce(_[P]),b[P]);B.castShadow=P!=="amb"&&P!=="carpet",B.receiveShadow=P!=="amb",w.add(B)}let Oe=Jc({grip:Z.g*1.06,sleeve:i.sleeve||"#3a4a5c",cloth:o.fabric}),fe=new Pt;Ct.add(fe);let pn=Z.hand??.1;for(let P of Oe){let B=P.s>0?pn:Math.PI-pn,H=Nt(B);P.h.position.set(H[0],H[1],0),P.h.rotation.z=P.s>0?pn:-pn,fe.add(P.h),w.add(P.sl)}w.traverse(P=>{P.isMesh&&(P.frustumCulled=!1)});let xn={spin:Xt,handG:fe,H:Oe,dyn:V,needles:X,tiltG:Ct,E:y,dayMats:mt,amb:b.amb,ambCol:T,S:n,hoodY:f,roofY:l?99:e.H-.06,half:ft,wsZ:c,open:l,v1:new rs,v2:new rs,last:V.map(()=>-9),acc:b.acc};return w.userData.st=xn,xn.cup=w.userData.cup,xn.face=w.userData.face,w}function ih(s,t,e){let n=s.userData.st;n.spin.rotation.z=-t.wheel;let i=z(t.wheel,-.72,.72);n.handG.rotation.z=-i,n.tiltG.updateMatrix(),n.handG.updateMatrix();for(let l of n.H){l.h.updateMatrix();let c=n.v1.copy(l.wrist).applyMatrix4(l.h.matrix).applyMatrix4(n.handG.matrix).applyMatrix4(n.tiltG.matrix),h=n.v2.set(n.E.x+l.s*.34,n.E.y-.7,n.E.z-.06);l.sl.position.copy(c),l.sl.lookAt(h)}for(let l of n.needles){let c=l.src==="rpm"?t.rpm:l.src==="spd"?t.kmh:l.src==="fuel"?t.soc:l.src==="temp"?55:l.src==="g"?50+t.roll*900:l.src==="kw"?30+z(t.kwF,-.35,1)*100:l.src==="boost"?t.boost*100:0;l.m.rotation.z=-jc(c,l.max)}let r=N(1,.78,e);for(let l of n.dayMats)l.color.setScalar(r);n.face&&n.face.color.setScalar(N(t.lit,.95,e)),n.amb.color.copy(n.ambCol).multiplyScalar(N(.12,.95,e));let o=-1,a=1;if(n.dyn.forEach((l,c)=>{let h=(t.t-n.last[c])*l.hz;h>=a&&(a=h,o=c)}),o>=0){let l=n.dyn[o];n.last[o]=t.t,l.f(l.x,l.w,l.h,l.ex?{...t,...l.ex}:t),l.t.needsUpdate=!0}}var as=L;Gc(Mt.uWet);var ko=["seat","hood","back"],wi=()=>new Promise(s=>typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>setTimeout(s,0)):setTimeout(s,0)),Lo=class{constructor(t,e,n={}){this.touch=!!n.touch,this.lite=n.lite||0,this.r=t,this.snd=e,this.scene=new Ke,this.sky=new xo(t);let i=this.sky;this.scene.add(i.mesh,i.sun,i.sun.target,i.hemi),this.world=new wo(this.scene,t),this.traffic=new Ao(this.scene,this.world),this.people=new Ro(this.scene,this.world,n.touch?20:28),this.wx=new Co(this.scene),this.cam=new qn(66,1,.045,3600),this.cam.rotation.order="YXZ",this.car3=new Pt,this.car3.rotation.order="YXZ",this.scene.add(this.car3),this.mt=new Gn(640,220,{samples:0}),this.mt.texture.generateMipmaps=!1,this.mc=new qn(30,640/220,.4,700),this.mc.rotation.order="YXZ",this.view="seat",this.post=null,this.look={x:0,y:0,tx:0,ty:0},this.t=0,this.frame=0,this.o={},this.o2={},this.inp={thr:0,brk:0,steer:0,assist:1},this.auto=!1,this.setQ(2),this.trackKit()}setQ(t){if(this.q===t)return;this.q=t;let e=this.touch;this.sky.shadow(t>1?e?1536:2048:1024,t>1?e?20:24:16),this.world.far=this.lite?430:t>1?e?820:0:560,this.world.ahead=Math.min(this.world.ahead||960,this.world.far||1e9),this.mc.far=e?260:700,this.mc.updateProjectionMatrix(),this.sky.sun.shadow.map&&(this.sky.sun.shadow.map.dispose(),this.sky.sun.shadow.map=null),this.mirEvery=t>1&&!e?2:3}trackKit(){let t=this.world.g,e=new an(t.cone,new vt({color:"#f05a1a",roughness:.7}),24);e.count=0,e.castShadow=!0,e.frustumCulled=!1;let n=new an(t.box,new vt({color:"#1c1c1c",roughness:.9}),24);n.count=0,n.frustumCulled=!1,this.scene.add(e,n),this.cones={m:e,b:n,list:[]}}async load(t,e,n,i=()=>{}){this.ready=!1,t.drive=Eo[t.id],this.spec=t,this.opt=n,this.mode=n.road==="track"?"test":n.mode;let r=n.mode==="free"&&n.road!=="track"?n.seed||1+Math.floor(Math.random()*900):7;if(this.body&&(this.car3.remove(this.body,this.cab,this.glass),this.dispose(this.cab),this.dispose(this.glass),this.dispose(this.body)),this.cup&&(this.cup=null),i(.1),await wi(),this.body=ns(t),this.paint(e),i(.25),await wi(),this.cab=nh(t,this.mt.texture),i(.45),await wi(),this.glass=Yc(t),this.car3.add(this.body,this.cab,this.glass),this.cst=this.cab.userData.st,this.mode==="coffee"){this.cup=$c();let c=this.cst.E,h=t.cab.dash||{};this.cup.position.set(c.x+.27,c.y+(h.crest??-.255)+.004,c.z+(h.crestZ??-.98)+.1),this.cab.add(this.cup)}this.world.start(n.road,r,n.map),i(.55),await wi(),this.sky.set(n.time,n.wea,n.road),this.world.light(this.sky,n.time),this.scene.environment=this.sky.env.texture,this.scene.environmentIntensity=this.sky.envI,this.scene.background=null,this.c=new So(t,t.drive),this.c.dist=0;let o=this.world.c;this.lane=o.lanes>1?o.lanes-1:0,n.road==="track"&&(this.lane=0),this.s=n.map?Math.max(40,n.from||40):n.road==="track"?60:70,this.world.here(this.s),this.lane=this.world.c.lanes>1?this.world.c.lanes-1:0,this.put(this.s);let a=0;for(;!this.world.update(this.s,24);)i(.55+.35*Math.min(1,++a/24)),await wi();let l=n.map?13:o.cars??{coast:6,pass:4,highway:12,city:13,forest:0,track:0}[n.road];this.traffic.reset(this.mode==="time"?0:this.q>1?l:Math.ceil(l*.7),this.s,n.road),i(.94),await wi(),this.exp=this.sky.exposure,this.tun=0,this.people.reset(this.pst(),n.wea),this.run={t:0,state:"go",off:0,hits:0,from:this.s,top:0,smoothA:0},(this.mode==="time"||this.mode==="coffee")&&(this.run.len=this.mode==="time"?3e3:2400,this.run.state="ready",this.run.wait=0),this.mode==="test"&&this.testStart(),this.look.x=this.look.y=this.look.tx=this.look.ty=0,this.cs=0,this.auto=!1,this.wheel=0,this.blink=0,this.head={x:0,y:0,z:0,yaw:0},this.stuck=0,this.rec=0,this.update(1e-4,!0),await this.warm(i),i(1),this.ready=!0}async warm(t){let e=this.r,n=this.world.samples(),i=this.view;n.position.set(0,0,-6),this.cam.add(n),this.scene.updateMatrixWorld(!0),this.cam.updateMatrixWorld(!0);let r=this.post?this.post.rt:null;this.post&&this.post.size(),e.setRenderTarget(r);try{await Mo(e,this.scene,this.cam)}catch{}e.setRenderTarget(null),t(.98),await wi(),this.view="seat",this.frame=0,this.render(),this.view=i,this.cam.remove(n),n.traverse(o=>{o.geometry&&o.geometry.dispose(),o.isInstancedMesh&&o.dispose()})}dispose(t){t&&t.traverse(e=>{e.geometry&&e.geometry.dispose();let n=e.material;if(n){n.map&&n.map!==this.mt.texture&&n.map.image&&n.map.image.width!==64&&n.map.dispose();let i=n.userData.u;i&&i.uOrm&&(i.uOrm.value.dispose(),i.uEm.value.dispose()),n.dispose()}})}paint(t){this.body.userData.mat.envMapIntensity=.62;let e=this.body.userData.mat;e.userData.u.uPaint.value.set(t),e.userData.ext&&e.userData.ext.color.set(t)}size(t,e){this.w=t,this.h=e,this.world.pointMat.uniforms.k.value=e*this.r.getPixelRatio()*.9,this.wx.snow.material.uniforms.k.value=e*this.r.getPixelRatio()}laneD(t=this.lane){let e=this.world.c;return t=Math.min(t,e.lanes-1),e.oneway?(t+.5)*e.laneW:e.dirt?.25:e.median/2+(t+.5)*e.laneW}put(t){let e=this.world.surf(t,0,{}),n=this.laneD();this.c.reset(e.x+Math.cos(e.th)*n,e.z+Math.sin(e.th)*n,e.th),this.s=t,this.d=n,this.ld=n}rescue(){this.put(Math.max(this.s,30)),this.stuck=0,this.rec=1}pilot(t,e){let n=this.c,i=this.world,r=i.c,o=i.road,a=this.traffic,l=Math.max(n.vx,0),c=this.mode==="time",h=this.mode==="coffee",u=this.pst(),d=this.env.snow?.42:this.env.rain?.78:1,f=this.pl=this.pl||{a:n.ax,go:0,cool:3,back:0,w:0,iy:0},p=r.lanes;if(o.map)for(let pt=40;pt<60+l*6;pt+=40)p=Math.min(p,o.prof(this.s+pt).lanes);this.lane=Math.min(this.lane,r.lanes-1);let m=pt=>!a.n||a.free({me:1,s:this.s,v:l,dir:1,k:{L:u.halfL*2}},pt,u),y=a.n?a.leader(u):null;f.cool-=e;let w=99;if(!c){let pt=mt=>((o.map?o.prof(this.s+mt).limit:r.limit)||100)/3.6*(h?.92:.98);if(w=pt(0),o.map)for(let mt=24;mt<168;mt+=24){let Z=pt(mt);w=Math.min(w,Math.sqrt(Z*Z+2*.9*mt))}this.env.snow?w*=.72:this.env.rain&&(w*=.92)}let _=w;w=Math.min(w,To(o,this.s,l,c?n.mu(this.env)*6.6:h?1.4:2.1*d,c?4.5:1.25*d,60+l*7));let v=c?9:h?1.1:1.85*Math.min(1,d+.2),x=1.8*d,S=l<w?c?z((w-l)*.7,0,6):v*(1-Math.pow(l/Math.max(w,1),4)):z((w-l)*(c?.9:.55),c?-5:-2.4,0),b=!1;if(y){let mt=this.env.snow?2.4:1.5,Z=3.2+Math.max(0,l*mt+l*(l-y.v)/(2*Math.sqrt(v*x))),Ct=Math.max(y.g,.4),Xt=v*(1-Math.pow(l/Math.max(_,1),4)-Math.pow(Z/Ct,2)),Nt=Math.max(0,l-y.v),jt=Nt*Nt/(2*Math.max(y.g-2.5,.5));if(S=Math.min(S,z(Xt,-Math.max(y.g<6&&Nt>.5?3.5:2,Math.min(8,jt*1.5)),v)),S<-3.2&&(b=!0),p>1&&!this.swap&&f.cool<0&&l>6&&y.v<_*.84&&y.g<26+l*1.8){let ae=(this.lane>0?[this.lane-1,this.lane+1]:[1]).find($=>$<p&&m($)&&!a.slow(this.s,$,y.v+1.5,70,i));ae!==void 0?this.change(ae,1.5):f.cool=1}}!this.swap&&p>1&&this.lane<p-1&&l>6&&m(this.lane+1)&&!a.slow(this.s,this.lane+1,_*.88,95,i)?(f.back+=e,f.back>6&&f.cool<0&&this.change(this.lane+1,1.5)):f.back=0,this.lane>p-1&&!this.swap&&(m(p-1)?this.change(p-1,1.1):(this.blink=-1,l>7&&(S=Math.min(S,-1.1)))),this.swap>0&&(this.swap-=e,this.swap<=0&&(this.swap=0,m(this.next)?(this.lane=this.next,f.cool=7,f.moving=1):(this.blink=0,f.cool=2.5)));let g=!1;if(i.id==="city"||o.map){let pt=a.stop(this.s,1,this.t),mt=pt-u.halfL-1;if(pt<110){let Z=l*l/(2*Math.max(mt,.25));if(mt>-1.5&&!(a.yellow&&Z>3.4*d&&l>3))if(mt<.5)g=!0,S=Math.min(S,l>.6?-2.2:-.8);else if(Z>.85||l<6){let Ct=-Z*(Z>1.3?1.06:1);S=Math.min(S,l<5&&mt>l*l/2.2+1?Math.min(.5,(mt-l*l/2.2)*.1):Ct),Z>3.2&&(b=!0)}else S=Math.min(S,.1)}}l<.4&&S>.15?(f.go+=e,f.go<.45&&!c&&(S=0)):l>1&&(f.go=0),l<1.1&&S<-.75&&!b&&!g&&!c&&(S=-.75);let T=c?40:h?.9:f.a<0?2.2:1.25,M=c||b?26:S<-2.6?6:h?.9:1.7;f.a+=z(S-f.a,-M*e,T*e),l<.15&&S<=.02&&(f.a=Math.min(f.a,0)),S=f.a;{let pt=this.laneD();(this.ld===void 0||f.fresh===void 0)&&(this.ld=this.d,f.fresh=1,f.w=n.vx*Math.sin(n.yaw-this.o.th));let mt=a.n?a.big(u):0;f.bias=Dt(f.bias||0,mt*.22,.8,e),pt+=f.bias,Math.abs(pt-this.ld)>.5&&a.n&&a.beside(u,pt)&&(pt=this.ld),f.q=f.q===void 0?this.ld:Dt(f.q,pt,2.6,e);let Z=z(l/12,.05,1),Ct=N(.8,1.15,Z)*(c?1.6:1),Xt=c?3:.75,Nt=z(Ct*Ct*(f.q-this.ld)-2*Ct*f.w,-Xt,Xt);f.w=z(f.w+Nt*e,-.12*l,.12*l),this.ld+=f.w*e,f.lac=Nt,f.moving&&Math.abs(this.laneD()-this.ld)<.35&&(f.moving=0,this.blink=0);let jt=o.map&&!this.swap&&!f.moving?o.next(this.s):null;jt&&jt.dir&&jt.m<90?(this.blink=jt.dir,f.tb=1):f.tb&&!this.swap&&(f.tb=0,f.moving||(this.blink=0))}let E=o.at(this.s+1+l*.1,this.o2).k,A=o.at(this.s+4+l*.22,this.o2).k,R=(E+A)/2,C=R/Math.max(.4,1-R*this.ld)+(l>3?f.lac/(l*l):0),k=o.at(this.s,this.o2).th+Math.atan2(f.w,Math.max(l,3))-n.yaw;k=Math.atan2(Math.sin(k),Math.cos(k)),k+=Math.atan2(n.vy,Math.max(l,4))*-.8;let D=z(this.ld-this.d,-1.5,1.5);f.iy=z(f.iy+(l>3?D*e*.012:0),-.02,.02);let F=Math.atan(n.wb*C)*(1+l*l*.0011)+z(k,-.6,.6)*N(.75,.36,z(l/30,0,1))+Math.atan(D*1/(l+3.5))+f.iy-(n.r-l*C)*.03;f.st=Dt(f.st??n.st,F,c?40:18,e),t.steer=z(f.st/Math.max(n.dmax||.1,.02),-1,1),t.ff=0,t.analog=1;let U=this.o.g*9.81,O=Math.min(n.d.ev?n.d.F/n.d.m:n.d.T*.72*n.d.gears[n.gear-1]*n.d.fd*.9/n.R/n.d.m,n.d.P*1e3/Math.max(l,6)/n.d.m),V=.11+(this.env.dirt?.15:this.env.snow?.11:0)+l*l*.6*n.d.cd/n.d.m,X=n.d.ev?n.d.regen*.62*K(.3,5,l)*(1-K(20,60,l)*.55):.35,q=S+U+V;f.i=z((f.i||0)*(1-e*.15)+(S-n.ax)*e*.5,-.8,.8);let dt=q+f.i,zt=11.57*Math.min(1,n.mu(this.env)+.12);dt>=0?(t.thr=z(dt/O+(n.d.ev?.04:0),0,c?1:.85),t.brk=0):-dt<X?(t.thr=n.d.ev?.04*(1+dt/X):0,t.brk=0):(t.thr=0,t.brk=z((-dt-X*(n.d.ev?1:.6))/zt,0,1)),l<.3&&S<.12&&(t.thr=0,t.brk=.35,f.i=0),t.reverse=!1}change(t,e){this.blink=t<this.lane?-1:1,this.swap=e,this.next=t,this.pl.back=0}pst(){return{s:this.s,d:this.d,td:this.auto&&this.swap<=.4&&this.ld!==void 0?this.laneD():this.d+(this.blink?this.blink*1.2:0),v:this.c.vx,x:this.c.x,z:this.c.z,halfL:this.spec.body.L/2,halfW:this.spec.body.W/2}}update(t,e){this.world.here(this.s);let n=this.c,i=this.world,r=i.c,o=i.road,a={...this.inp};t=Math.min(t,.05),this.t+=t,this.frame++;let l=this.run,c=this.opt.wea,h=this.env=this.env||{},u=o.map?o.edge(this.s):o.half+r.shoulder,d=Math.abs(this.d)>u+.2,f=o.zone(this.s,"tunnel");Object.assign(h,{rain:c==="rain"&&!f,snow:c==="snow"&&!f,dirt:!!r.dirt,off:d&&i.id!=="city",city:i.id==="city",s:this.s,go:l.state!=="ready"&&l.state!=="count"}),i.surf(this.s,this.d,this.o);let p=n.yaw-this.o.th;if(h.grade=this.o.g*Math.cos(p),h.bank=this.o.bank,this.auto&&l.state!=="done")this.pilot(a,t);else{this.ld=this.d,this.pl=null,this.swap=0,l.state==="done"&&(a.thr=0,a.brk=.35),a.brk>.3&&n.vx<.4&&a.thr<.05&&l.state!=="done"?(this.cs+=t,(this.cs>.45||n.vx<-.2)&&(a.reverse=!0,a.thr=a.brk,a.brk=0)):n.vx<-.3&&a.thr>.05?(a.brk=1,a.thr=0):this.cs=0;let S=a.help??1;if(S>0&&n.vx>3){let b=o.at(this.s+4+n.vx*.32,this.o2).k,g=Math.cos(p)>0?1:-1,T=Math.sin(this.o2.th-n.yaw),M=Math.min(1,Math.abs(a.steer)*1.4),E=N(1,.55,M),A=o.half+r.shoulder*.4-this.spec.body.W/2,R=r.lanes>1&&r.oneway?.6:(r.dirt,-A),C=this.d>A?A-this.d:this.d<R?R-this.d:0;this.hold=Math.abs(a.steer)>.9?Math.min(1,(this.hold||0)+t*1.6):Math.max(0,(this.hold||0)-t*4),a.steer*=N(1,.5+.38*this.hold,z((n.vx-5)/12,0,1)),a.ff=(Math.atan(n.wb*b*(1+n.vx*n.vx*.0011))*.9+z(T,-.35,.35)*N(.3,.1,M)+z(C,-1,1)*.03)*S*E*g*(d?.4:1)}}a.assist=a.assist??1,e||n.step(t,a,h),this.lastInp=a;let m=o.project(n.x,n.z,this.s);this.s=Math.max(m.s,2),this.d=m.d,o.ensure(this.s+1600),e||i.update(this.s,2.2),i.surf(this.s,this.d,this.o);let y=this.o;h.scrape=!1;{let S=this.spec.body.W/2,b=o.zone(this.s,"bridge"),T=f||b||r.rails||i.id==="ramp"||i.id==="highway"||i.id==="coast"&&this.d>0||i.id==="city"||i.id==="pass"&&this.railAt()?u-.18-S+(i.id==="city"?.5:0):u+(i.id==="track"?60:5.5),M=-T;(i.id==="highway"||r.rails)&&(M=.4+S),i.id==="coast"&&!f&&!b&&(M=-(u+3.2));let E=this.d>T?this.d-T:this.d<M?this.d-M:0;if(E){let A=Math.cos(y.th),R=Math.sin(y.th),C=(n.vx*Math.sin(n.yaw)+n.vy*Math.cos(n.yaw))*A+(-n.vx*Math.cos(n.yaw)+n.vy*Math.sin(n.yaw))*R;if(n.x-=A*E,n.z-=R*E,C*E>0){let I=Math.abs(C),k=n.vx*Math.sin(n.yaw)+n.vy*Math.cos(n.yaw)-A*C*1.25,D=-n.vx*Math.cos(n.yaw)+n.vy*Math.sin(n.yaw)-R*C*1.25;n.vx=k*Math.sin(n.yaw)-D*Math.cos(n.yaw),n.vy=k*Math.cos(n.yaw)+D*Math.sin(n.yaw),n.vx*=1-Math.min(.5,I*.03),n.r+=z(-p*2.4,-1.2,1.2)*.5,I>1.4&&!this.hitCd&&(this.snd.hit("crash",z(I/9,.15,1)),this.shake=z(I*.012,.01,.09),l.hits++,this.hitCd=.4)}h.scrape=Math.abs(n.vx)>3}}this.hitCd=Math.max(0,(this.hitCd||0)-t)||0;let w=this.pst(),_=this.traffic.n?this.traffic.update(t,w,this.t):null;if(_&&_.dist<12){let S=this.traffic.hit(w);if(S&&!this.hitCd){let b=n.vx-S.v*S.dir;Math.abs(b)>.8&&(this.snd.hit("crash",z(Math.abs(b)/14,.2,1)),this.shake=z(Math.abs(b)*.008,.01,.1),l.hits++);let g=S.s>this.s?1:-1;if(Math.abs(S.s-this.s)>2.4)n.vx=S.dir>0?S.v-g*1.2:-1.5,S.v=Math.max(0,S.v+(S.dir>0?b*.4:0));else{let T=this.d>S.d?1:-1;n.vy+=T*2.2,n.vx*=.92}this.hitCd=.5}}this.people.update(t,w,this.t);let v=d&&i.id!=="city"?Math.max(y.sy-.6,o.height(n.x,n.z))+.02:y.sy;this.y=e?v:Dt(this.y,v,d?12:40,t);let x=this.car3;x.position.set(n.x,this.y+n.heave*.5,n.z),x.rotation.set(Math.atan(y.g)*Math.cos(p)-n.pitch,-n.yaw,n.rollA-Math.atan(y.bank)*Math.cos(p)),x.updateMatrixWorld(!0),this.rules(t,n,a),this.modes(t,n,_),this.camera(t,n,p),this.lights(t,n,f),this.cabin(t,n,a,h,_),i.lamps(this.s,t),this.frame%8===0&&i.signals(this.t),i.turn(t),Mt.uTime.value=this.t,l.top=Math.max(l.top,n.vx*3.6),d&&Math.abs(n.vx)<2||Math.cos(p)<-.2||h.scrape&&Math.abs(n.vx)<1?this.stuck+=t:this.stuck=0}railAt(){let t=Math.floor(this.s/8);if(this._rk===t+(this.d>0?.5:0))return this._rv;this._rk=t+(this.d>0?.5:0);let e=this.world.road,n=e.at(this.s,{}),i=(e.half+this.world.c.shoulder+14)*Math.sign(this.d),r=n.x+Math.cos(n.th)*i,o=n.z+Math.sin(n.th)*i;return this._rv=e.height(r,o)<n.y-2.5}lights(t,e,n){let i=this.sky.night,r=i>.2||n||this.sky.over>0?1:0,o=this.body.userData.S,a=Gd.set(0,0,-1).transformDirection(this.car3.matrixWorld),l=Xd.set(1,0,0).transformDirection(this.car3.matrixWorld);this.hl=Dt(this.hl??r,r,6,t),Mt.uHL.value=this.hl*(i>.8?1.15:n?.5:.45),Mt.uHLp.value.set(0,.68,o.zN+.05).applyMatrix4(this.car3.matrixWorld),Mt.uHLf.value.copy(a),Mt.uHLr.value.copy(l);let c=this.body.userData.mat.userData.u;c.uHead.value=.5+this.hl*2,c.uTail.value=this.hl*.55+e.brk*2.2,Mt.uBrake.value=e.brk;let h=n?K(n.s0-4,n.s0+10,this.s)*(1-K(n.s1-10,n.s1+2,this.s)):0;this.tun=Dt(this.tun,h,7,t),Mt.uTunIn.value=this.tun;let u=this.opt.time==="day"?1.5:this.opt.time==="night"?1:1.3,d=this.sky.exposure*N(1,u,h);this.exp=Dt(this.exp,d,d>this.exp?1:1.5,t),this.r.toneMappingExposure=this.exp;let f=Mt.uCar.value.copy(this.car3.matrixWorld).invert(),p=this.cst;Mt.uCabin.value.set(p.half,p.open?0:1,p.roofY,p.wsZ);let m=(e.brk>.1&&i>.8,0);Mt.uAmb.value.setRGB(.01+m,.012,.016).multiplyScalar(i>.5?1.1:0)}cabin(t,e,n,i,r){let o=this.view==="seat",a=z(e.st/.56,-1,1)*2.3+z(e.st*22,-1,1)*.42;if(this.wheel=this.grab!==void 0&&!this.auto?Dt(this.wheel||0,this.grab+a*.25,34,t):Dt(this.wheel||0,a,this.auto?12:16,t),this.blink){let c=this.t%.72<.36;c!==this.bk&&(this.bk=c,this.snd.hit(c?"tick":"tock"))}this.cab.visible=o,this.glass.visible=o;let l=e.vx*3.6;if(o){if(this.frame%5===0||!this.path){this.path=[];let u=this.world.road,d=Math.sin(e.yaw),f=Math.cos(e.yaw);for(let _=0;_<26;_++){u.at(this.s+_*14,this.o2);let v=this.o2.x-e.x,x=this.o2.z-e.z;this.path.push([v*f+x*d,v*d-x*f])}let p=null;for(let _=20;_<700;_+=20){let v=u.at(this.s+_,this.o2).k;if(Math.abs(v)>(this.world.c.lanes>1?9e-4:.008)){p=[_,v>0?"\uC624\uB978\uCABD":"\uC67C\uCABD"];break}}let m=u.map&&u.next(this.s);this.nextT=u.map?m?`${m.m>950?(m.m/1e3).toFixed(1)+" km":Math.round(m.m/10)*10+" m"} \uC55E ${m.dir?m.dir>0?"\uC624\uB978\uCABD":"\uC67C\uCABD":m.name}`:"\uACE7 \uB3C4\uCC29":this.world.id==="track"?"\uACE7\uC740 \uAE38":p?`${p[0]} m \uC55E ${p[1]}`:"\uD55C\uB3D9\uC548 \uACE7\uC740 \uAE38";let y=new Date,w=y.getHours();this.clock=`${w<12?"\uC624\uC804":"\uC624\uD6C4"} ${w%12||12}:${String(y.getMinutes()).padStart(2,"0")}`}let c=e.d,h=this.sky.night>.5?.9:.72;ih(this.cab,{wheel:this.wheel,spd:Math.round(Math.abs(l)),kmh:Math.abs(l),rpm:e.rpm,red:c.red||c.fake&&c.fake.red||8e3,gear:e.vx<-.2||n.reverse?"R":c.ev?c.fake?String(e.gear):"D":Math.abs(l)<.5&&e.thr<.05?c.manual?"N":"D":String(e.gear),kwF:e.kwF,soc:Math.round(e.soc),range:Math.round((c.range||620)*e.soc/100),limit:this.world.c.limit,odo:((this.km||0)+e.dist/1e3).toFixed(1),odoM:e.dist,t:this.t,path:this.path,auto:this.auto?this.frame%4===0||!this.arn?this.arn=this.around():this.arn:null,place:this.world.road.map?this.world.road.name(this.s):this.world.c.name,next:this.nextT,clock:this.clock,temp:this.opt.wea==="snow"?"-3\xB0":this.opt.wea==="rain"?"13\xB0":this.opt.time==="night"?"9\xB0":"18\xB0",boost:e.boost,split:e.split,lit:h,roll:e.rollA,blink:this.blink,blinkOn:this.t%.72<.36,blinkFast:this.t%.12<.06},this.sky.night>.8?1:this.sky.night*.7+this.tun*.5),Zc(this.glass,t,this.env.rain||this.env.snow?this.opt.wea:"clear",e.vx,this.sky.night,this.sky,()=>this.snd.hit("wipe"))}if(this.cup){let c=e.ax+9.81*-this.o.g*.25,h=Kc(this.cup,t,e.ax+e.bump*30,e.ay+e.bump*18);this.spill=h>0?.5:Math.max(0,(this.spill||0)-t)}this.snd.update(t,e,{open:this.cst.open,outside:!o,tunnel:this.tun>.4,city:i.city,dirt:i.dirt,off:0,rain:this.opt.wea==="rain"&&!this.world.road.zone(this.s,"tunnel"),snow:i.snow,scrape:i.scrape,pass:r&&r.dist<26&&(r.side<0||r.rel>5)?r:null,...i.off?{dirt:!0}:{}})}camera(t,e,n){let i=this.look,r=this.cam,o=this.w/this.h,a=o<1;i.x=Dt(i.x,i.tx,12,t),i.y=Dt(i.y,i.ty,12,t),this.shake=Math.max(0,(this.shake||0)-t*.12);let l=this.shake,c=e.bump,h=this.fov||1,u=a?z(2*Math.atan(Math.tan(.36)/o)*57.3,62,84):o>1.9?58:N(74,62,z((o-1)/.8,0,1)),d=z(e.vx/60,0,1);r.parent!==null&&this.view==="back"&&this.scene.attach(r);let f=u*h+d*5;if(this.view==="seat"){r.parent!==this.car3&&this.car3.add(r);let y=this.cst.E,w=this.head;w.x=Dt(w.x,z(-e.ay*.0045,-.035,.035),5,t),w.z=Dt(w.z,z(e.ax*.0055,-.05,.05),5,t),w.y=Dt(w.y,-e.heave*.35+c*.1,18,t);{let v=this.world.road.at(this.s+6+Math.max(e.vx,0)*1.1,this.o2).k;w.yaw=Dt(w.yaw,z(e.st*.5+e.r*.09+(Math.cos(n)>0?v*Math.min(e.vx,24)*.5:0)+(this.blink&&this.swap?this.blink*.05:0),-.27,.27),2.8,t)}r.position.set(y.x+w.x+Math.sin(i.x)*.1+(Math.random()-.5)*l*.5,y.y+w.y+(Math.random()-.5)*l*.5,y.z+w.z-Math.abs(Math.sin(i.x))*.06);let _=a?-.2:o>1.9?-.13:-.16;r.rotation.set(_+i.y+e.pitch*.55+c*.012,-w.yaw-i.x,-e.rollA*.55)}else if(this.view==="hood"){r.parent!==this.car3&&this.car3.add(r);let y=this.body.userData.S;r.position.set(0,Math.max(y.top(y.gz0-.25)+.16,.98)-e.heave*.3,y.gz0-.28),r.rotation.set(-.045+i.y,-i.x,-e.rollA*.4),f=(a?u:60)+d*7}else{r.parent!==this.scene&&this.scene.attach(r),this.cy=Wd(this.cy,e.yaw);let y=e.yaw+Math.atan2(e.vy,Math.max(e.vx,6))*.5-this.cy;y=Math.atan2(Math.sin(y),Math.cos(y)),this.cy+=y*(1-Math.exp(-5.5*t));let w=this.cy+i.x,_=(a?7.4:5.9)+this.spec.body.L*.1+d*.8,v=1.75+this.spec.body.H*.24+i.y*-3;r.position.set(e.x-Math.sin(w)*_,this.y+v,e.z+Math.cos(w)*_);let x=this.world.id==="city"||this.world.id==="track"?this.y:this.world.road.height(r.position.x,r.position.z);r.position.y=Math.max(r.position.y,x+.7),r.lookAt(e.x+Math.sin(e.yaw)*2.5,this.y+1,e.z-Math.cos(e.yaw)*2.5),f=(a?64:52)+d*8;for(let[S,b]of this.body.userData.wheels.entries())b.userData.spin.rotation.x=-e.wheelRot,S<2&&(b.rotation.y=-e.st)}this.view!=="back"&&(this.cy=e.yaw),(Math.abs(r.fov-f)>.05||r.aspect!==o)&&(r.fov=f,r.aspect=o,r.updateProjectionMatrix()),r.updateMatrixWorld(!0),vl.setFromMatrixPosition(r.matrixWorld),_l.set(Math.sin(e.yaw),0,-Math.cos(e.yaw));let p=this.sky.sun.shadow.camera.right;this.sky.follow(vl,bl.copy(this.car3.position).addScaledVector(_l,p*.55));let m=sh.set(e.vx*Math.sin(e.yaw),0,-e.vx*Math.cos(e.yaw));this.wx.update(t,vl,m,this.opt.wea==="clear"&&this.world.c.petal?"petal":this.opt.wea,1-this.sky.night,this.tun>.3),this.wx.u.inn.value=this.view==="seat"?this.cst.open?1.3:1.9:.4,this.world.sea.visible&&this.world.sea.position.set(e.x,0,e.z)}rules(t,e,n){let i=this.run,r=this.world,o=r.c,a=r.road;if(!i||i.state!=="go"||!(a.map||r.id==="city"))return;let l=i.safe||(i.safe={pt:100,log:{},man:0,all:0,cd:{},sp:0,lane:null,lt:0,bl:{"-1":-9,1:-9},ls:this.s,c:o,ch:0,gap:0}),c=e.vx,h=this.t;l.all+=t,this.blink&&(l.bl[this.blink]=h);let u=x=>x*96+28.4,d=this.spec.body.L/2,f=l.ls+d,p=this.s+d;l.ls=this.s,o!==l.c&&(l.c=o,l.ch=h);let m=o.laneW||3.3,y=this.d<o.median/2?-1:Math.min(o.lanes-1,Math.floor((this.d-o.median/2)/m));if(this.auto){l.lane=y,l.sp=0,l.gap=0;return}Math.abs(c)>1&&(l.man+=t);let w=(x,S,b)=>{h<(l.cd[x]||0)||(l.cd[x]=h+b,l.pt=Math.max(0,l.pt-S),l.log[x]=(l.log[x]||0)+1,this.onRule&&this.onRule(x,S))};c*3.6>(o.limit||100)+10&&h-l.ch>6?(l.sp+=t,l.sp>2.5&&(w("speed",5,14),l.sp=0)):l.sp=Math.max(0,l.sp-t*2);let _=Math.floor(p/96);if(c>1.2&&r.isCross(_)&&f<u(_)&&p>=u(_)&&r.signal(_,h)==="r"&&w("red",15,3),y!==l.lane){if(l.lt+=t,l.lt>.25){let x=l.lane;l.lane=y,l.lt=0,x!==null&&h-l.ch>3&&c>3&&!this.stuck&&(y<0&&!o.oneway&&o.median<.5?w("line",10,4):y>=0&&x>=0&&h-l.bl[y>x?1:-1]>1.6&&w("blink",3,2))}}else l.lt=0;let v=e.mu(this.env);if(e.ax<-6.6*Math.min(1,v)&&e.brk>.5){let x=this.traffic.n?this.traffic.leader(this.pst()):null;(!x||x.g>14)&&w("brake",3,6)}if(e.ax>5&&c<9&&c>1&&w("start",3,8),this.traffic.n&&c>11){let x=this.traffic.leader(this.pst());x&&x.g<c*.45&&x.v>c-3?(l.gap+=t,l.gap>3.5&&(w("gap",3,12),l.gap=0)):l.gap=Math.max(0,l.gap-t)}i.hits>(l.hits||0)&&(l.hits=i.hits,w("hit",20,1.5))}around(){let t=this.c,e=this.world.road,n=this.world.c,i=Math.sin(t.yaw),r=Math.cos(t.yaw),o=(m,y)=>[(m-t.x)*r+(y-t.z)*i,(m-t.x)*i-(y-t.z)*r],a=(m,y=-14,w=92,_=6)=>{let v=[];for(let x=y;x<=w;x+=_){let S=e.pos(Math.max(0,this.s+x),typeof m=="function"?m(x):m,this.o2);v.push(o(S.x,S.z))}return v},l=[],c=n.median/2;for(let m=n.oneway?0:-n.lanes;m<=n.lanes;m++)(n.oneway||m>=0)&&l.push([a(n.oneway?m*n.laneW:c+m*n.laneW),m===0||m===n.lanes?1:0]);let h=this.auto?this.laneD():this.d,u=Math.max(18,t.vx*3.2),d=this.auto?a(m=>{let y=z(m/u,0,1),w=y*y*(3-2*y);return N(this.d,h,w)},0,20+t.vx*2.6,4):null,f=[];for(let m of this.traffic.n?this.traffic.list:[]){if(m.hide)continue;let y=o(m.x,m.z);if(y[1]>-18&&y[1]<95&&Math.abs(y[0])<22){let w=this.world.road.at(m.s,this.o2).th+(m.dir<0?Math.PI:0)-t.yaw;f.push([y[0],y[1],m.k.W,m.k.L,w,m.brake>.5?1:0,m.blink?m.blink:0])}}let p=this.world.id==="city"||e.map?this.traffic.stop(this.s,1,this.t):999;return{L:l,plan:d,cars:f,stop:p<90?o(...(()=>{let m=e.pos(this.s+p,c+n.lanes*n.laneW/2,this.o2);return[m.x,m.z]})()):null,w:n.lanes*n.laneW,me:[this.spec.body.W,this.spec.body.L],blink:this.blink}}hub(){if(this.view!=="seat"||!this.cst)return null;let t=bl.setFromMatrixPosition(this.cst.tiltG.matrixWorld),e=sh.set(this.cst.S&&0,0,0);if(t.project(this.cam),t.z>1)return null;let n=(t.x*.5+.5)*this.w,i=(.5-t.y*.5)*this.h,r=_l.set(.18,0,0).applyMatrix4(this.cst.tiltG.matrixWorld).project(this.cam);return{x:n,y:i,r:Math.abs((r.x*.5+.5)*this.w-n)}}modes(t,e,n){let i=this.run,r=this.mode;if(i.t+=t,this.world.road.map&&i.state==="go"){i.time=(i.time||0)+t;let o=this.world.road;i.left=Math.max(0,o.end-this.s),i.prog=z(this.s/o.end,0,1),i.left<8&&this.finish({time:i.time,trip:1,km:(this.s-i.from)/1e3,safe:i.safe});return}if(r!=="free"){if(r==="test")return this.test(t,e);i.state==="ready"?(i.wait+=t,i.wait>.8&&(i.state="count",i.n=3,i.wait=0,this.snd.hit("beep"))):i.state==="count"?(i.wait+=t,i.wait>.85&&(i.wait=0,i.n--,i.n>0?this.snd.hit("beep"):(i.state="go",i.time=0,i.from=this.s,this.snd.hit("go")))):i.state==="go"&&(i.time+=t,i.prog=z((this.s-i.from)/i.len,0,1),i.jerk=Dt(i.jerk||0,Math.hypot(e.ax,e.ay),3,t),i.prog>=1?this.finish({time:i.time,cup:this.cup?this.cup.userData.fill:null}):r==="coffee"&&this.cup.userData.fill<.02&&this.finish({time:i.time,cup:0}))}}finish(t){let e=this.run;e.state!=="done"&&(e.state="done",t.hits=e.hits,e.res=t,this.snd.hit("done"),this.onDone&&this.onDone(t))}testStart(){let t=this.run;t.state="count",t.n=3,t.wait=-.6,t.stage=0,t.res={},this.setCones([])}setCones(t){let e=this.cones,n=this.world.dummy;e.list=t.map(i=>({...i,hit:0,v:0})),e.m.count=e.b.count=t.length,this.coneSync()}coneSync(){let t=this.cones,e=this.world.dummy;t.list.forEach((n,i)=>{e.position.set(n.x,n.y+n.h0||n.y,n.z),e.position.y=n.y+(n.h||0),e.rotation.set(n.rx||0,0,n.rz||0),e.scale.setScalar(1),e.updateMatrix(),t.m.setMatrixAt(i,e.matrix),e.scale.set(.38,.035,.38),e.updateMatrix(),t.b.setMatrixAt(i,e.matrix)}),t.m.instanceMatrix.needsUpdate=t.b.instanceMatrix.needsUpdate=!0}test(t,e){let n=this.run,i=e.vx*3.6;if(n.state==="count"){n.wait+=t,n.wait>.85?(n.wait=0,n.n--,n.n>0?this.snd.hit("beep"):(n.state="go",n.stage=1,n.time=0,n.move=0,this.snd.hit("go"))):n.n===3&&n.wait<0&&n.wait+t>=0&&this.snd.hit("beep");return}if(n.state==="go"){if(n.stage===1)e.vx>.15&&(n.time+=t),i>=100&&(n.res.acc=n.time,n.stage=2,n.b0=null,this.snd.hit("done"));else if(n.stage===2)if(e.brk>.25&&n.b0===null&&(n.b0=e.dist,n.bv=e.vx),n.b0!==null&&e.vx<.25){n.res.brk=(e.dist-n.b0)*Math.pow(27.78/Math.max(n.bv,5),2),n.stage=3,n.wait=0;let r=[],o=this.s+60;for(let a=0;a<10;a++){let l=this.world.road.pos(o+a*20,4.5,{});r.push({x:l.x,y:this.world.surf(o+a*20,4.5,{}).sy,z:l.z,s:o+a*20})}this.setCones(r),n.s0=o-12,n.s1=o+180+8,n.on=!1,n.time=0,n.miss=0,n.side=0,this.snd.hit("chime")}else n.b0!==null&&e.brk<.05&&e.vx>3&&(n.b0=null);else if(n.stage===3){!n.on&&this.s>n.s0&&(n.on=!0,n.time=0,n.gi=0),n.on&&(n.time+=t);let r=this.cones,o=this.spec.body.W/2,a=this.spec.body.L/2,l=Math.sin(e.yaw),c=-Math.cos(e.yaw),h=!1;for(let u of r.list)if(u.hit)u.hit<2&&(u.vy-=9.8*t,u.h=Math.max(0,(u.h||0)+u.vy*t),u.x+=u.vx*t,u.z+=u.vz*t,u.rx=(u.rx||0)+t*7,u.h<=0&&u.vy<0&&(u.vy*=-.3,u.vx*=.6,u.vz*=.6,Math.abs(u.vx)+Math.abs(u.vz)<.6&&(u.hit=2,u.rx=1.45)),h=!0);else{let d=u.x-e.x,f=u.z-e.z,p=d*l+f*c,m=d*-c+f*l;Math.abs(p)<a+.1&&Math.abs(m)<o+.12&&(u.hit=1,u.vx=l*e.vx*.8+-c*Math.sign(m)*2,u.vz=c*e.vx*.8+l*Math.sign(m)*2,u.vy=2.6,n.miss++,this.snd.hit("bump",.7))}for(h&&this.coneSync();n.on&&n.gi<r.list.length&&this.s>r.list[n.gi].s;){let u=this.d>4.5?1:-1;n.side&&u===n.side&&n.miss++,n.side=u,n.gi++}this.s>n.s1&&(n.res.sla=n.time+n.miss*1,n.res.miss=n.miss,this.finish(n.res))}}}render(){let t=this.r;if(this.view==="seat"&&this.frame%this.mirEvery===0){let i=bl.set(0,this.cst.E.y+.06,this.body.userData.S.zT*.55).applyMatrix4(this.car3.matrixWorld);this.mc.position.copy(i),this.mc.rotation.set(-.02,Math.PI-this.c.yaw,0),this.mc.updateMatrixWorld(!0),this.car3.visible=!1;let r=t.shadowMap.autoUpdate,o=this.wx.rain.visible,a=this.wx.snow.visible;t.shadowMap.autoUpdate=!1,this.wx.rain.visible=this.wx.snow.visible=!1;let l=this.sky.mesh.position.clone();this.sky.mesh.position.copy(i),this.sky.mesh.updateMatrixWorld(),t.setRenderTarget(this.mt),t.render(this.scene,this.mc),t.setRenderTarget(null),this.sky.mesh.position.copy(l),t.shadowMap.autoUpdate=r,this.car3.visible=!0,this.wx.rain.visible=o,this.wx.snow.visible=a}let n=this.post;if(!n)return t.render(this.scene,this.cam);n.begin(),t.render(this.scene,this.cam),n.end(this.look2)}},Wd=(s,t)=>s===void 0?t:s,Gd=new as,Xd=new as,vl=new as,_l=new as,bl=new as,sh=new as;var ls=s=>Array.from({length:s},(t,e)=>e*720/s),qd={solgae:{fire:ls(6),jit:.05,tau:1.5,pipe:.0052,fb:.32,body:[[118,3,.9],[310,4,.75],[920,3,.35],[2100,2,.12]],drive:1.6,air:.1,vol:.62,ins:2300,bank:.06},gureum:{fire:[0,90,180,270,360,450,540,630],jit:.04,tau:2.6,pipe:.0082,fb:.28,body:[[72,3,1.1],[160,3,.5],[420,2,.15]],drive:1.1,air:.05,vol:.34,ins:620,bank:.22,br:700},dambi:{fire:ls(6),jit:.09,tau:1.15,pipe:.0034,fb:.42,body:[[210,5,.8],[520,6,1],[1350,5,.75],[2900,3,.35]],drive:2.3,air:.17,vol:.72,ins:5200,bank:.12,rattle:.14,br:2600},salk:{fire:[0,144,288,432,576],jit:.1,tau:1.5,pipe:.0058,fb:.4,body:[[95,3,.9],[265,5,1],[700,4,.55],[1700,3,.2]],drive:2,air:.12,vol:.64,ins:2800,bank:.16,turbo:1},dungji:{fire:ls(4),jit:.05,tau:1.9,pipe:.0066,fb:.22,body:[[92,2.4,.8],[240,3,.45],[610,2,.16]],drive:1.2,air:.07,vol:.4,ins:900,bank:.05,br:1e3},bawi:{fire:ls(4),jit:.16,tau:1,pipe:.0074,fb:.3,body:[[84,3,1.1],[205,3,.8],[1150,6,.6],[2300,6,.45]],drive:2.6,air:.16,vol:.6,ins:1700,bank:.12,rattle:.5,br:2100},beom:{fire:[0,54,144,198,288,342,432,486,576,630],jit:.07,tau:.85,pipe:.0027,fb:.5,body:[[260,4,.7],[640,6,1],[1500,6,1.1],[3300,4,.6]],drive:3,air:.15,vol:.86,ins:9e3,bank:.16,pop:1,br:3400},baram:{fire:ls(4),jit:.07,tau:1.35,pipe:.0044,fb:.38,body:[[150,3,.8],[390,5,.9],[980,4,.5],[2400,3,.25]],drive:2.2,air:.16,vol:.62,ins:12e3,bank:.06,rattle:.12,br:2300},dokkaebi:{fire:ls(4),jit:.13,tau:1.5,pipe:.0061,fb:.46,body:[[88,4,1],[230,5,.9],[760,6,.8],[1900,5,.4]],drive:3.2,air:.12,vol:.55,ins:4200,bank:.2,pop:1,ev:1,whine:.35},yuseong:{ev:1,whine:1,tones:[[8,.5],[16.2,.22],[24.3,.15],[3,.4]],hum:[55,82.5,110.3],ins:1500,vol:.5},goyo:{ev:1,whine:.4,tones:[[9,.5],[18.1,.14]],hum:null,ins:1150,vol:.3},mulgyeol:{ev:1,whine:.6,tones:[[6,.5],[12.1,.3],[30.2,.06]],hum:[98,147],ins:1300,vol:.36}};function Yd(s,t,e,n,i,r=1,o=1.1){let a=120/n,l=Math.max(8,Math.round(o/a)),c=Math.round(l*a*s),h=new Float32Array(c),u=te(r*97+Math.round(n)),d=t.tau*(.55+.45*(1200/(n+700)))/1e3,f=t.fire.map(()=>1+(u()-.5)*t.bank*2.2),p=Math.min(c,Math.round(s*d*9));for(let g=0;g<l;g++)t.fire.forEach((T,M)=>{let E=(g+T/720)*a+(u()-.5)*t.jit*.0011,A=Math.round(E*s),R=f[M]*(1+(u()-.5)*t.jit*2)*N(.42,1,i),C=t.rattle||0;for(let I=0;I<p;I++){let k=I/s/d,D=k*Math.exp(1-k),F=D*Math.cos(k*1.7)+(u()-.5)*D*(t.air+(1-i)*.05)*2.4,U=C&&k<1.4?(u()-.5)*C*Math.exp(-k*3.2)*1.8:0;h[(A+I+c)%c]+=(F+U)*R}});let m=0;for(let g=0;g<c;g++)m+=h[g];m/=c;for(let g=0;g<c;g++)h[g]-=m;let y=Math.round(t.pipe*s),w=new Float32Array(c),_=0;for(let g=0;g<2;g++)for(let T=0;T<c;T++){let M=w[(T-y+c)%c];_+=(M-_)*.42,w[T]=h[T]-_*t.fb}let v=new Float32Array(c);for(let g=0;g<c;g++)v[g]=w[g]*.3;for(let[g,T,M]of t.body){let E=2*Math.PI*Math.min(g,s*.45)/s,A=Math.sin(E)/(2*T),R=1+A,C=A/R,I=-2*Math.cos(E)/R,k=(1-A)/R,D=0,F=0,U=0,O=0;for(let V=0;V<2;V++)for(let X=0;X<c;X++){let q=C*(w[X]-F)-I*U-k*O;F=D,D=w[X],O=U,U=q,V&&(v[X]+=q*M*2.6*N(g>600?.35:.8,1,i))}}{let g=(t.br||1500)*N(.55,1,i)*(.75+.5*n/e),T=1-Math.exp(-6.283*g/s),M=0,E=0;for(let A=0;A<2;A++)for(let R=0;R<c;R++)M+=(v[R]-M)*T,E+=(M-E)*T,A?v[R]=E*.85+M*.15:R<0&&(v[R]=0)}let x=0;for(let g=0;g<c;g++)x+=v[g]*v[g];x=Math.sqrt(x/c)||1;let S=t.drive*N(.55,1,i)/(x*2.4),b=0;for(let g=0;g<c;g++)v[g]=Math.tanh(v[g]*S),b=Math.max(b,Math.abs(v[g]));for(let g=0;g<c;g++)v[g]*=.8/b;return v}function rh(s,t,e){let n=Math.round(s*t),i=new Float32Array(n),r=te(77),o=0,a=0,l=0;for(let h=0;h<n;h++){let u=r()*2-1;e==="pink"?(o=.997*o+u*.029,a=.985*a+u*.032,l=.95*l+u*.048,i[h]=(o+a+l+u*.02)*2.2):i[h]=u}let c=Math.round(s*.1);for(let h=0;h<c;h++){let u=h/c;i[h]=i[h]*Math.sqrt(u)+i[n-c+h]*Math.sqrt(1-u)}return i.subarray(0,n-c)}function oh(s,t,e,n,i,r,o){let a=Math.round(s*t),l=new Float32Array(a),c=te(n);for(let h=0;h<e*t;h++){let u=Math.floor(c()*a),d=i*Math.pow(r/i,c()),f=Math.pow(c(),2.6)*.9+.05,p=o*(.5+c()),m=Math.round(s*p*5);for(let y=0;y<m;y++){let w=y/s;l[(u+y)%a]+=f*Math.exp(-w/p)*(Math.sin(6.283*d*w)*.6+(c()-.5)*.9*Math.exp(-w/p*2))}}return l}var Do=class{constructor(){this.on=!0,this.vol=.9,this.mixV={engine:1,road:1,rain:1}}async start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"}),n=e.sampleRate;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}this.out=e.createGain(),this.out.gain.value=this.on?this.vol:0;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=3.5,i.attack.value=.004,i.release.value=.18,this.out.connect(i),i.connect(e.destination),this.ext=e.createBiquadFilter(),this.ext.type="lowpass",this.ext.frequency.value=2500,this.ext.Q.value=.4,this.ext.connect(this.out),this.rev=e.createConvolver();let r=Math.round(n*1.9),o=e.createBuffer(2,r,n);for(let h=0;h<2;h++){let u=o.getChannelData(h),d=te(5+h),f=0;for(let p=0;p<r;p++){let m=p/n;f+=(d()*2-1-f)*N(.75,.12,Math.min(1,m*1.1)),u[p]=f*Math.exp(-m*3.1)*(p<n*.012?0:1)}}this.rev.buffer=o,this.revG=e.createGain(),this.revG.gain.value=0,this.rev.connect(this.revG),this.revG.connect(this.out),this.eng=e.createGain(),this.eng.connect(this.ext),this.eng.connect(this.rev);let a=(h,u,d,f,p)=>{let m=e.createBuffer(1,h.length,n);m.copyToChannel(h,0);let y=e.createBufferSource();y.buffer=m,y.loop=!0;let w=e.createGain();w.gain.value=0;let _=y;if(d){let v=e.createBiquadFilter();v.type=d,v.frequency.value=f,v.Q.value=p||.7,y.connect(v),_=v,w.fil=v}return _.connect(w),w.connect(u),y.start(0,Math.random()*1.5),w.src=y,w},l=rh(n,3.1,"pink"),c=rh(n,2.3,"w");this.white=c,this.sr=n,this.roadLo=a(l,this.out,"lowpass",260,.8),this.roadHi=a(l,this.ext,"bandpass",820,.7),this.wind=a(c,this.out,"bandpass",620,.5),this.windHi=a(c,this.ext,"highpass",2600,.4),this.sq=a(c,this.ext,"bandpass",1050,14),this.sq2=a(c,this.ext,"bandpass",1480,16),this.scr=a(c,this.ext,"bandpass",2300,1.2),this.grav=a(oh(n,2.6,420,3,500,3600,.004),this.ext),this.rain=a(oh(n,3.3,520,9,900,5200,.0045),this.out),this.rainB=a(l,this.out,"bandpass",1900,.5),this.spray=a(c,this.ext,"highpass",3e3,.5),this.boost=a(c,this.out,"bandpass",2800,9),this.pass=a(l,this.out,"bandpass",500,.6),this.pan=e.createStereoPanner?e.createStereoPanner():null,this.pan&&(this.pass.disconnect(),this.pass.connect(this.pan),this.pan.connect(this.out)),this.amb=a(l,this.out,"lowpass",180,.5),this.ready=!0,this.pend&&this.car(this.pend),e.state!=="running"&&e.resume()}car(t){if(this.pend=t,!this.ready)return;let e=this.ctx,n=qd[t.id],i=t.drive;if(this.cur===t.id)return;this.cur=t.id;let r=this.voices||[];for(let a of r){a.g.gain.setTargetAtTime(0,e.currentTime,.05);try{a.s.stop(e.currentTime+.3)}catch{}}this.voices=[],this.sp=n,this.dr=i.fake||i,this.ext.frequency.setTargetAtTime(n.ins,e.currentTime,.05),this.extF=n.ins;let o=this.tok={};if(n.fire){let a=this.dr.red,l=this.dr.idle,c=[l,N(l,a,.2),N(l,a,.45),N(l,a,.72),a*.98],h=[];for(let d of[1,0])c.forEach((f,p)=>h.push([f,d,p]));let u=()=>{if(this.tok!==o||!h.length)return;let[d,f,p]=h.shift(),m=Yd(this.sr,n,a,d,f,p+1),y=e.createBuffer(1,m.length,this.sr);y.copyToChannel(m,0);let w=e.createBufferSource();w.buffer=y,w.loop=!0;let _=e.createGain();_.gain.value=0,w.connect(_),_.connect(this.eng),w.start(),this.voices.push({s:w,g:_,rpm:d,load:f,i:p,refs:c}),setTimeout(u,8)};u()}if(n.ev){for(let[a,l]of n.tones||[[8,.4],[16.1,.15]]){let c=e.createOscillator();c.type=a>20?"triangle":"sine";let h=e.createGain();h.gain.value=0,c.connect(h),h.connect(this.out),c.start(),this.voices.push({s:c,g:h,tone:a,a:l})}for(let[a,l]of(n.hum||[]).entries()){let c=e.createOscillator();c.type="triangle",c.frequency.value=l;let h=e.createGain();h.gain.value=0,c.connect(h),h.connect(this.out),c.start(),this.voices.push({s:c,g:h,hum:l,j:a})}}}hit(t,e=1){if(!this.ready||!this.on)return;let n=this.ctx,i=n.currentTime,r=(a,l,c,h,u="bandpass",d=this.out,f)=>{let p=n.createBuffer(1,Math.round(this.sr*h),this.sr);p.copyToChannel(this.white.subarray(0,p.length),0);let m=n.createBufferSource();m.buffer=p;let y=n.createBiquadFilter();y.type=u,y.frequency.setValueAtTime(a,i),f&&y.frequency.exponentialRampToValueAtTime(f,i+h),y.Q.value=l;let w=n.createGain();w.gain.setValueAtTime(c*e,i),w.gain.exponentialRampToValueAtTime(1e-4,i+h),m.connect(y),y.connect(w),w.connect(d),m.start()},o=(a,l,c,h="sine",u,d=0)=>{let f=n.createOscillator();f.type=h,f.frequency.setValueAtTime(a,i+d),u&&f.frequency.exponentialRampToValueAtTime(u,i+d+c);let p=n.createGain();p.gain.setValueAtTime(1e-4,i+d),p.gain.linearRampToValueAtTime(l*e,i+d+.004),p.gain.exponentialRampToValueAtTime(1e-4,i+d+c),f.connect(p),p.connect(this.out),f.start(i+d),f.stop(i+d+c+.02)};if(t==="tick")r(2600,6,.22,.018),o(1350,.05,.02);else if(t==="tock")r(1700,6,.2,.02),o(900,.05,.022);else if(t==="horn")for(let a of[392,494]){let l=n.createOscillator();l.type="sawtooth",l.frequency.value=a*(this.hornK||1);let c=n.createBiquadFilter();c.type="lowpass",c.frequency.value=2100;let h=n.createGain();h.gain.setValueAtTime(0,i),h.gain.linearRampToValueAtTime(.12,i+.015),h.gain.setValueAtTime(.12,i+.32),h.gain.linearRampToValueAtTime(0,i+.4),l.connect(c),c.connect(h),h.connect(this.out),l.start(),l.stop(i+.42)}else if(t==="bump")o(62,.5,.16,"sine",38),r(300,.8,.35,.09,"lowpass");else if(t==="crash")r(900,.5,.9,.34,"lowpass",this.out,200),o(90,.6,.25,"triangle",40),r(3200,2,.25,.22);else if(t==="shift")o(95,.16,.06,"sine",60),r(1300,2,.05,.03);else if(t==="pop")for(let a=0;a<3;a++)setTimeout(()=>r(420+Math.random()*500,1.2,.5,.05,"bandpass",this.ext),30+a*(45+Math.random()*60));else t==="blow"?r(3800,1.5,.16,.24,"bandpass",this.out,1500):t==="wipe"?r(620,1.2,.07,.34,"bandpass",this.out,1050):t==="door"?(o(74,.75,.16,"sine",48),r(420,.8,.4,.07,"lowpass"),r(2400,3,.08,.03)):t==="chime"?(o(659,.07,.7),o(988,.055,.9,"sine",0,.13)):t==="auto"?(o(587,.06,.35),o(880,.06,.6,"sine",0,.11)):t==="off"?(o(880,.06,.3),o(587,.06,.55,"sine",0,.12)):t==="warn"?(o(740,.08,.16,"triangle"),o(740,.08,.2,"triangle",0,.2)):t==="beep"?o(1480,.07,.07,"square"):t==="go"?o(1760,.09,.35,"square"):t==="done"&&(o(784,.08,.5),o(988,.08,.5,"sine",0,.12),o(1318,.08,.9,"sine",0,.24))}update(t,e,n){if(!this.ready||!this.sp)return;let i=this.ctx,r=i.currentTime,o=this.sp,a=Math.abs(e.vx),l=a*3.6,c=(M,E,A=.05)=>M.gain.setTargetAtTime(Math.max(0,E),r,A),h=this.mixV,u=n.open?1:0,d=n.outside?1:0,f=d?14e3:N(o.ins,o.ins*1.5,e.thr);Math.abs(f-this.extF)>40&&(this.extF=f,this.ext.frequency.setTargetAtTime(f,r,.12)),c(this.revG,n.tunnel?.85*(u||d?1.4:.8):n.city?.08:0,.18);let p=n.off?0:1,m=z(e.shiftT>0?.1:e.limitCut>0?0:e.thr,0,1);this.load=Dt(this.load||0,m,16,t);let y=Math.max(e.rpm,1),w=z((y-this.dr.idle||0)/(this.dr.red-this.dr.idle||1),0,1.1);for(let M of this.voices||[])if(M.refs){let E=M.refs,A=0,R=M.i;if(y<=E[0])A=R===0?1:0;else if(y>=E[4])A=R===4?1:0;else{let I=0;for(;y>E[I+1];)I++;let k=(y-E[I])/(E[I+1]-E[I]);R===I?A=Math.cos(k*1.5708):R===I+1&&(A=Math.sin(k*1.5708))}A*=M.load?Math.sqrt(this.load):Math.sqrt(1-this.load)*.8;let C=o.ev?K(0,6,l):1;c(M.g,A*o.vol*h.engine*p*C*N(.42,1,Math.max(w,this.load*.55))*(d?1.15:1),.03),M.s.playbackRate.setTargetAtTime(y/M.rpm*(1+Math.sin(r*31+R)*.0016),r,.02)}else if(M.tone){let E=a/2.2*M.tone*2+20;M.s.frequency.setTargetAtTime(Math.min(E,9e3),r,.03);let A=.25+.75*Math.abs(e.kwF);c(M.g,M.a*o.whine*.075*A*K(1,14,a)*(1-K(2600,7e3,E)*.75)*h.engine*p)}else M.hum&&(M.s.frequency.setTargetAtTime(M.hum*(1+a*.0052)*(1+e.thr*.02),r,.1),c(M.g,.05*o.vol*(.25+Math.max(0,e.kwF)*1.3)*K(0,5,a)*h.engine*p,.12));let _=N(1,.35,z((e.d.soft-.2)/1,0,1))*(.55+e.d.buzz*.5),v=n.dirt?1.5:n.snow?.6:n.tunnel?1.35:1,x=Math.pow(a/28,1.35);c(this.roadLo,.62*x*_*v*h.road),c(this.roadHi,.34*x*_*v*h.road*(d?1.6:1)),this.roadHi.fil.frequency.setTargetAtTime((n.snow?420:760)+a*7,r,.1);let S=.75+.25*Math.sin(r*.9)+.18*Math.sin(r*2.3+1),b=Math.pow(a/34,2.1);c(this.wind,.085*b*S*(u||d?3.4:e.d.ev?.85:.8)*h.road,.1),this.wind.fil.frequency.setTargetAtTime(420+a*14,r,.1),c(this.windHi,.05*b*S*(u||d?2.4:.7)*h.road,.1);let g=!n.dirt&&!n.snow?K(.085,.2,e.lat)*K(4,10,a)*(n.rain?.35:1)+e.spin*K(1,6,a)*.35*(n.rain?.3:1):0;c(this.sq,1.5*g,.05),c(this.sq2,.9*g,.06),this.sq.fil.frequency.setTargetAtTime(900+a*9+e.lat*500,r,.05),this.sq2.fil.frequency.setTargetAtTime(1300+a*12+e.lat*700,r,.05),c(this.scr,n.scrape?.25:0,.03),c(this.grav,(n.dirt||n.off?.55:0)*K(.6,14,a)*h.road);let T=n.rain&&!n.tunnel?1:0;if(c(this.rain,.34*T*(d?.5:1)*(1+a*.008)*h.rain,.25),c(this.rainB,.1*T*(1+a*.02)*h.rain,.25),c(this.spray,(n.rain?.085:0)*K(4,26,a)*h.rain),c(this.boost,o.turbo?.12*e.boost*e.boost:0),o.turbo&&this.boost.fil.frequency.setTargetAtTime(1500+e.boost*3200*(.4+w),r,.06),c(this.amb,(n.city?.18:.05)*(u||d?1.6:.7)*h.road,.4),n.pass){let M=n.pass;c(this.pass,z(6/(M.dist+3),0,1)*K(4,26,M.rel)*.75*(u||d?1.5:.8),.04),this.pass.fil.frequency.setTargetAtTime(420+M.rel*9*(M.side>0?1:.8),r,.05),this.pan&&this.pan.pan.setTargetAtTime(z(M.x,-1,1),r,.03)}else c(this.pass,0,.1);for(let M of e.ev)M==="up"&&(this.hit("shift",o.ev?.7:1),o.pop&&e.thr>.6&&this.hit("pop",.5),o.turbo&&this.wasB>.4&&this.hit("blow",.6)),M==="down"&&o.pop&&this.hit("pop",.35);o.turbo&&this.wasT>.5&&e.thr<.25&&e.boost>.45?(this.hit("blow"),this.wasT=0):this.wasT=Math.max(e.thr,(this.wasT||0)-t),this.wasB=e.boost,o.pop&&this.wasL>.7&&e.thr<.2&&w>.55?(this.hit("pop",.8),this.wasL=0):this.wasL=Math.max(e.thr,(this.wasL||0)-t*2)}set(t){this.on=t,this.ctx&&this.out.gain.setTargetAtTime(t?this.vol:0,this.ctx.currentTime,.05)}quiet(t){this.ctx&&this.out.gain.setTargetAtTime(t||!this.on?0:this.vol,this.ctx.currentTime,.12)}idle(t){this.ready&&this.update(t,Zd,{off:1})}},Zd={vx:0,thr:0,rpm:0,kwF:0,lat:0,spin:0,boost:0,shiftT:0,limitCut:0,ev:[],d:{soft:.5,buzz:0}};for(let s of Ae)s.cab=wc[s.id];var tt=(s,t=document)=>t.querySelector(s),Ne=(s,t=document)=>[...t.querySelectorAll(s)],ii=document.body,uh="unjeonseok.v1",dn=/[?&]touch\b/.test(location.search)||matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches,$d={yuseong:3.2,solgae:5.5,gureum:6.6,dambi:3.9,salk:4.1,goyo:5.7,dungji:6.6,bawi:8.4,beom:2.8,dokkaebi:3.5,mulgyeol:4.8,baram:6.3},Kd=(()=>{try{return parent!==window&&parent.location.origin===location.origin}catch{return!1}})(),Jd=matchMedia("(display-mode: standalone),(display-mode: fullscreen)").matches||navigator.standalone===!0,un=window.__boot||{lite:0,ok:!1,busy(){},lower(){},again(){return!1},fail(){},reset(){}},si=un.lite;Ks.lite=dn||si>0;var W=Object.assign({car:"yuseong",color:{},road:"coast",time:"dusk",wea:"clear",mode:"free",view:"seat",steer:"drag",fov:1,pic:"auto",vol:.9,snd:!0,help:!0,sens:1,shift:"auto",voice:!0,rule:!0,best:{},lab:{},seen:0,km:{},way:"w",from:{}},(()=>{try{return JSON.parse(localStorage.getItem(uh))||{}}catch{return{}}})());Ae.some(s=>s.id===W.car)||(W.car="yuseong");!cn[W.road]&&!/^trip[12]$/.test(W.road)&&(W.road="coast");var Ie=()=>{try{localStorage.setItem(uh,JSON.stringify(W))}catch{}},jd={free:"\uADF8\uB0E5 \uB2EC\uB9AC\uAE30",time:"\uAE30\uB85D \uC7AC\uAE30",coffee:"\uCEE4\uD53C \uC548 \uC3DF\uAE30"},Oo={trip1:{name:{w:"\uB300\uC804\uC5D0\uC11C \uC0C8\uB86C\uB3D9",h:"\uC0C8\uB86C\uB3D9\uC5D0\uC11C \uB300\uC804"},say:{w:"\uB300\uC885\uB85C, \uACC4\uB8E1\uB85C, \uBD81\uC720\uC131\uB300\uB85C, \uC138\uC885\uB85C\uB97C \uC9C0\uB098 \uC138\uC885\uC6D4\uB4DC\uAD50\uD68C\uAE4C\uC9C0 31 km",h:"\uC138\uC885\uB85C, \uBD81\uC720\uC131\uB300\uB85C, \uACC4\uB8E1\uB85C\uB97C \uC9C0\uB098 \uB300\uC885\uB85C\uAE4C\uC9C0 31 km"},w:[["\uCC98\uC74C\uBD80\uD130",0],["\uC11C\uB300\uC804\uB124\uAC70\uB9AC",5168],["\uC720\uC131",13022],["\uBC18\uC11D\uB3D9",17718],["\uB300\uD3C9\uB3D9",26608]],h:[["\uCC98\uC74C\uBD80\uD130",0],["\uB300\uD3C9\uB3D9",5e3],["\uBC18\uC11D\uB3D9",13746],["\uC720\uC131",18636],["\uC11C\uB300\uC804\uB124\uAC70\uB9AC",26496]]},trip2:{name:{w:"\uB300\uC804\uC5D0\uC11C \uC7A5\uAD70\uBA74",h:"\uC7A5\uAD70\uBA74\uC5D0\uC11C \uB300\uC804"},say:{w:"\uACE0\uC18D\uB3C4\uB85C\uB97C \uD0C0\uACE0 \uC7A5\uAD70\uBA74 DT\uC810\uAE4C\uC9C0 47 km",h:"\uC138\uC885\uB85C\uC640 \uACE0\uC18D\uB3C4\uB85C\uB97C \uC9C0\uB098 \uB300\uC885\uB85C\uAE4C\uC9C0 42 km"},w:[["\uCC98\uC74C\uBD80\uD130",0],["\uACBD\uBD80\uACE0\uC18D\uB3C4\uB85C",9300],["\uD638\uB0A8\uACE0\uC18D\uB3C4\uB85C\uC9C0\uC120",15300],["\uC11C\uC0B0\uC601\uB355\uACE0\uC18D\uB3C4\uB85C",23400],["\uC7A5\uAE30\uB85C",43600]],h:[["\uCC98\uC74C\uBD80\uD130",0],["\uC11C\uC0B0\uC601\uB355\uACE0\uC18D\uB3C4\uB85C",13400],["\uD638\uB0A8\uACE0\uC18D\uB3C4\uB85C\uC9C0\uC120",20500],["\uACBD\uBD80\uACE0\uC18D\uB3C4\uB85C",28200],["\uB300\uC804 \uC2DC\uB0B4",34100]]}},Qd={coast:"\uC624\uB978\uCABD\uC73C\uB85C \uBC14\uB2E4\uAC00 \uB530\uB77C\uC624\uB294 \uAD7D\uC787\uAE38",pass:"\uB2E8\uD48D \uB4E0 \uC0B0\uC744 \uC624\uB974\uB0B4\uB9AC\uB294 \uD5E4\uC5B4\uD540",highway:"\uC138 \uCC28\uB85C\uB97C \uC2DC\uC6D0\uD558\uAC8C \uB2EC\uB9AC\uB294 \uAE38",city:"\uC2E0\uD638\uB4F1\uACFC \uAC04\uD310\uC774 \uC774\uC5B4\uC9C0\uB294 \uD070\uAE38",forest:"\uB098\uBB34 \uC0AC\uC774\uB85C \uB09C \uD759\uAE38",desert:"\uBD89\uC740 \uBC14\uC704\uC640 \uC120\uC778\uC7A5 \uC0AC\uC774\uC758 \uACE7\uC740 \uAE38",snow:"\uB208 \uB36E\uC778 \uC0B0\uC744 \uB118\uB294 \uAE38",bridge:"\uBC14\uB2E4 \uD55C\uAC00\uC6B4\uB370\uB97C \uAC74\uB108\uB294 \uC0AC\uC7A5\uAD50",blossom:"\uBC9A\uAF43 \uC78E\uC774 \uB0A0\uB9AC\uB294 \uC2DC\uACE8\uAE38",express:"\uBE4C\uB529 \uC232 \uC0AC\uC774\uB97C \uC9C0\uB098\uB294 \uB3C4\uC2DC\uACE0\uC18D\uB3C4\uB85C",field:"\uB3CC\uB2F4\uACFC \uB178\uB780 \uAF43\uBC2D, \uBA40\uB9AC \uBC14\uB2E4",track:"\uAC00\uC18D, \uAE09\uC81C\uB3D9, \uACE0\uAE54 \uD53C\uD558\uAE30\uB97C \uC7AC\uB294 \uACF3"},nr=["trip1","trip2","coast","desert","snow","bridge","blossom","express","field","pass","highway","city","forest","track"],dh=()=>Oo[W.road],ph=(s=W.road)=>Oo[s]?Oo[s].name[W.way]:cn[s].name,ar=()=>Ae.find(s=>s.id===W.car),Ho=(s=ar())=>W.color[s.id]||s.colors[0],ir=s=>{let t=Math.floor(s/60),e=s-t*60;return t?`${t}\uBD84 ${e.toFixed(1).padStart(4,"0")}\uCD08`:`${e.toFixed(1)}\uCD08`},ah=s=>[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)),El=s=>{let t=s.map(e=>(e/=255,e<=.04045?e/12.92:((e+.055)/1.055)**2.4));return t[0]*.2126+t[1]*.7152+t[2]*.0722},tp=(s,t)=>{let e=El(s),n=El(t);return(Math.max(e,n)+.05)/(Math.min(e,n)+.05)};function ep(s,t){let e=ah(s),n=ah(t),i=El(e)>.2?0:255;for(let r=0;r<24&&tp(e,n)<7;r++)n=n.map(o=>Math.round(o+(i-o)*.12));return`rgb(${n})`}function Il(s){let t=document.documentElement.style;t.setProperty("--wall",s.wall),t.setProperty("--ink",s.ink),t.setProperty("--on",ep(s.ink,s.wall)),tt("meta[name=theme-color]").content=s.wall}var de,Pn=null,he,Q,Yt=new Do,Jt="boot",fn=0,Qe=0,hn=1,Ue=!1,lr=0;Yt.vol=W.vol;Yt.on=W.snd;function np(){let s=Math.min(devicePixelRatio||1,2),t=si?7e5:W.pic==="high"?dn?24e5:5e6:dn?13e5:26e5;return Math.min(s,Math.sqrt(t/Math.max(1,fn*Qe)))*(W.pic==="low"?.68:W.pic==="high"?1:hn)}function Ln(){if(fn=innerWidth,Qe=innerHeight,!de)return;de.setPixelRatio(Jt==="garage"||Jt==="boot"?Math.min(devicePixelRatio||1,2,Math.sqrt((si?8e5:dn?17e5:4e6)/(fn*Qe))):np()),de.setSize(fn,Qe,!1);let s=tt("#panel").offsetHeight||260;(Jt==="garage"||Jt==="boot")&&(document.documentElement.style.setProperty("--ph",s+"px"),he&&he.size(fn,Qe,s)),Pn&&Pn.size(),Q&&Q.size(fn,Qe)}function Pl(){return si||W.pic==="low"||W.pic==="auto"&&hn<.7?1:2}var be={n:0,t:0,calm:0,tries:0,last:0,stop:!1};function ip(s){if(W.pic!=="auto"||!Ue||document.hidden||s>.2||(be.n++,be.t+=s,be.n<40))return;let t=be.t/be.n*1e3;if(be.n=be.t=0,!be.stop)if(t>20.5&&hn>.5){if(be.tries>=2&&t>be.last*.95){hn=1,be.stop=!0,Q.setQ(Pl()),Ln();return}be.last=t,be.tries++,hn=Math.max(.5,hn*(t>30?.76:.88)),be.calm=0,hn<.8&&Q.q>1&&Q.setQ(1),Ln()}else t<17.8&&(be.tries=0,hn<1&&++be.calm>16&&(be.calm=-30,hn=Math.min(1,hn*1.06),Ln()))}function Vo(s){Jt=s,ii.dataset.screen=s;for(let t of["garage","road","load","hud"])tt("#"+t).hidden=t!==s;document.title="\uC6B4\uC804\uC11D";for(let t of Ne("dialog"))t.open&&t.close();tt("#gl").style.visibility=s==="road"||s==="load"?"hidden":"",s!=="hud"&&(Ue=!1,Yt.quiet(!0),or(!1)),s==="garage"&&(de.toneMappingExposure=1,de.shadowMap.autoUpdate=!0),Ln()}var Wo=0;function sr(){Wo<1&&(Wo=1,history.pushState({d:1},""))}addEventListener("popstate",()=>{Wo=0;let s=tt("dialog[open]");if(s&&Jt!=="hud"){s.close(),Jt!=="garage"&&sr();return}Jt==="hud"?(sr(),tt("#settings").open?tt("#settings").close():Ue?pe.back():pe.resume()):Jt==="load"?sr():Jt==="road"&&cr()});function cr(s=0){let t=ar();Il(t),Vo("garage"),tt("#kind").textContent=t.kind,tt("#say").textContent=t.say;let e=Eo[t.id];tt("#spec").innerHTML=[["\uB9C8\uB825",Math.round(e.P*1.3596)],["0\uC5D0\uC11C 100",$d[t.id].toFixed(1)+"\uCD08"],["\uAD6C\uB3D9",e.a>.9?"\uD6C4\uB95C":"\uC0AC\uB95C"],["\uBB34\uAC8C",e.m.toLocaleString()+" kg"]].map(([o,a])=>`<div><dt>${o}</dt><dd>${a}</dd></div>`).join(""),Ne("#names button").forEach(o=>o.setAttribute("aria-current",o.dataset.id===t.id));let n=tt("#names [aria-current=true]"),i=tt("#names");i.scrollTo({left:n.offsetLeft-i.clientWidth/2+n.offsetWidth/2,behavior:s?"smooth":"auto"}),tt("#colors").replaceChildren(...t.colors.map((o,a)=>{let l=document.createElement("button");return l.style.setProperty("--c",o),l.innerHTML="<i></i>",l.setAttribute("aria-label",`${a+1}\uBC88\uC9F8 \uC0C9`),l.setAttribute("aria-pressed",o===Ho()),l.onclick=()=>{W.color[t.id]=o,Ie(),he.paint(o),Ne("#colors button").forEach(c=>c.setAttribute("aria-pressed",c===l))},l})),he.show(t,Ho(),s),Ln()}function mh(s,t){let e=Ae.findIndex(i=>i.id===W.car),n=Ae.findIndex(i=>i.id===s);W.car=s,Ie(),cr(t||Math.sign(n-e)||1)}var Go=s=>{let t=Ae.findIndex(e=>e.id===W.car);mh(Ae[(t+s+Ae.length)%Ae.length].id,s)};{let s=tt("#stage"),t=null;s.addEventListener("pointerdown",n=>{n.target.closest("button")||(t={x:n.clientX,y:n.clientY,a:he.yawT,l:he.lift},s.setPointerCapture(n.pointerId))}),s.addEventListener("pointermove",n=>{t&&(he.yawT=t.a+(n.clientX-t.x)*.0085,he.lift=z(t.l+(n.clientY-t.y)*.006,-.7,2.2))});let e=()=>{t=null};s.addEventListener("pointerup",e),s.addEventListener("pointercancel",e)}var sp={dawn:"#ffb59a",day:"#ffd34d",dusk:"#ff9d57",night:"#9db8ff"},Fo=0;function rp(){let s=`./road/${W.road}-${W.time}.webp`,t=Ne("#photo img"),e=t[Fo],n=t[1-Fo];e.getAttribute("src")!==s&&(n.onload=()=>{n.getAttribute("src")===`./road/${W.road}-${W.time}.webp`&&(n.classList.add("show"),e.classList.remove("show"),Fo=1-Fo)},n.src=s,n.complete&&n.naturalWidth&&n.onload())}function Si(s){let t=dh(),e=W.road==="track";Ne("#roads button").forEach(o=>o.setAttribute("aria-current",o.dataset.id===W.road));let n=tt("#roads [aria-current=true]"),i=tt("#roads");if(n&&i.scrollTo({left:n.offsetLeft-i.clientWidth/2+n.offsetWidth/2,top:n.offsetTop-i.clientHeight/2+n.offsetHeight/2,behavior:s?"auto":"smooth"}),tt("#roadName").textContent=ph(),tt("#roadSay").textContent=t?t.say[W.way]:Qd[W.road],tt("#ways").hidden=tt("#froms").hidden=!t,tt("#modes").hidden=!!t||e,t){let o=t[W.way],a=W.road+W.way;W.from[a]<o.length||(W.from[a]=0),tt("#froms").replaceChildren(...o.map(([l],c)=>{let h=document.createElement("button");return h.textContent=l,h.setAttribute("aria-pressed",c===W.from[a]),h.onclick=()=>{W.from[a]=c,Ie(),Ne("#froms button").forEach(u=>u.setAttribute("aria-pressed",u===h))},h}))}for(let[o,a]of[["times","time"],["weas","wea"],["modes","mode"],["ways","way"]])Ne(`#${o} button`).forEach(l=>l.setAttribute("aria-pressed",l.dataset.id===W[a]));tt("#road").style.setProperty("--pick",sp[W.time]);let r=W.best[`${W.mode}.${W.road}`];tt("#best").textContent=t||e?"":W.mode==="time"?`3 km\uB97C \uB2EC\uB9BD\uB2C8\uB2E4.${r?` \uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D ${ir(r.v)}, ${Xo(r.car)}`:""}`:W.mode==="coffee"?`2.4 km\uB97C \uCEE4\uD53C\uB97C \uB4E4\uACE0 \uAC11\uB2C8\uB2E4.${r?` \uAC00\uC7A5 \uB9CE\uC774 \uB0A8\uAE34 \uAE30\uB85D ${r.v}%, ${Xo(r.car)}`:""}`:"",rp()}var gh=s=>{W.road=nr[(nr.indexOf(W.road)+s+nr.length)%nr.length],Ie(),Si()};{let s=null,t=tt("#photo");t.addEventListener("pointerdown",e=>{s=e.clientX}),t.addEventListener("pointerup",e=>{if(s===null)return;let n=e.clientX-s;s=null,Math.abs(n)>40&&gh(n<0?1:-1)})}var Xo=s=>(Ae.find(t=>t.id===s)||{}).name||"";function qo(){sr(),Vo("road"),Si(!0)}var Ml={};async function op(s){if(!Ml[s]){let t=await fetch(`./map/${s}.json?v=2`);if(!t.ok)throw new Error(t.status);Ml[s]=await t.json()}return Ml[s]}function ap(s){let t=tt("#best");t.textContent=s}async function Tl(s){Me={},cs(" ",!0),sr();let t=ar();Il(t),tt("#loadName").textContent=t.name;let e=tt("#loadBar");e.style.transform="scaleX(.02)",Vo("load"),un.busy(1),he.trim(),Yt.start(),Yt.set(W.snd),Yt.quiet(!0),await new Promise(r=>setTimeout(r,60)),Q||(Q=new Lo(de,Yt,{touch:dn,lite:si}),Q.post=Pn,Q.onDone=yp,Q.onNote=hs,Q.onRule=dp),Q.setQ(Pl()),Q.size(fn,Qe);let n=dh(),i={road:W.road,time:W.time,wea:W.wea,mode:W.mode};if(n){try{i.map=await op(W.way+W.road.slice(-1))}catch{qo(),ap("\uAE38 \uC790\uB8CC\uB97C \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");return}i.road="real",i.mode="free",i.from=n[W.way][W.from[W.road+W.way]||0][1]}await Q.load(t,Ho(),i,r=>{e.style.transform=`scaleX(${r})`}),Q.km=1200+Ae.indexOf(t)*3711+(W.km[t.id]||0),Q.view=W.view,Q.fov=W.fov,Yt.car(t),lr=performance.now(),Vo("hud"),lp(),Ue=!0,setTimeout(()=>un.busy(0),4e3),Yt.quiet(!1),Yt.set(W.snd),or(!0),W.seen<2&&gp()}function lp(){yt.clear(),tt("#count").textContent="",tt("#tip").hidden=!0,tt("#back").hidden=!0,tt("#stat").hidden=Q.mode==="free"&&!Q.world.road.map,tt("#turn").hidden=!0,yt.rev=!1,Ll(),Yo(),tt("[data-act=auto]").hidden=Q.mode==="test",rr=0,Al="",Ei(!1),xh(),yh()}function yh(){tt("#arrows").hidden=W.steer!=="button"}function xh(){tt("#speed").hidden=Q.view==="seat"}function Ei(s){Q&&(Q.auto!==!!s&&Ue&&Yt.hit(s?"auto":"off"),Q.auto&&!s&&(Q.blink=0),Q.auto=!!s,s&&(Q.grab=void 0),tt("[data-act=auto]").setAttribute("aria-pressed",!!s),tt("#around").hidden=!s,Bo=0)}var Bo=0;function cp(s){if(Bo-=s,Bo>0||!Q.auto)return;Bo=.05;let t=tt("#around"),e=Math.min(devicePixelRatio||1,2),n=Math.round(t.clientWidth*e),i=Math.round(t.clientHeight*e);if(!n)return;(t.width!==n||t.height!==i)&&(t.width=n,t.height=i);let r=t.getContext("2d");r.clearRect(0,0,n,i),yl(r,n,i,Q.around(),{cy:.8,far:40})}var lh=0,zo=0;function Ll(){tt("#gear").classList.toggle("r",!!yt.rev);let s=!!Q&&!!Q.c&&W.shift==="man"&&!Q.c.d.ev;tt("#shift").hidden=!s}function Yo(){zo=Q.blink;let s=Ne("#blinks button");s[0].classList.toggle("on",zo===-1),s[1].classList.toggle("on",zo===1)}var Me={},Uo=null,kl=()=>{try{speechSynthesis.cancel()}catch{}};function cs(s,t){if(!(!t&&(!W.voice||!W.snd)))try{let e=new SpeechSynthesisUtterance(s);e.lang="ko-KR",e.rate=1.04,e.volume=t?0:z(W.vol,0,1),Uo||(Uo=speechSynthesis.getVoices().find(n=>/^ko/i.test(n.lang))||null),Uo&&(e.voice=Uo),speechSynthesis.speaking&&speechSynthesis.cancel(),speechSynthesis.speak(e)}catch{}}var hp=s=>{let t=s.charCodeAt(s.length-1)-44032;return t>=0&&t<11172&&t%28&&t%28!==8?"\uC73C\uB85C":"\uB85C"},fp=s=>s>0?"\uC624\uB978\uCABD\uC785\uB2C8\uB2E4":s<0?"\uC67C\uCABD\uC785\uB2C8\uB2E4":"\uC9C1\uC9C4\uC785\uB2C8\uB2E4";function up(s,t){if(t.state!=="go")return;let e=t.left??0;!Me.on&&t.t>1.2&&(Me.on=1,cs(`\uC548\uB0B4\uB97C \uC2DC\uC791\uD569\uB2C8\uB2E4. \uB3C4\uCC29\uC9C0\uAE4C\uC9C0 ${e>1500?Math.round(e/1e3)+"\uD0AC\uB85C\uBBF8\uD130":Math.round(e/100)*100+"\uBBF8\uD130"}\uC785\uB2C8\uB2E4.`));let n=s.world.road.next(s.s);if(n){let r=n.m+s.s|0,o=s.c.vx,a=Math.round(r/20);n.m<720&&n.m>420&&o>14&&Me.a!==a?(Me.a=a,cs(`${Math.round(n.m/100)*100}\uBBF8\uD130 \uC55E, ${n.name}${hp(n.name)} ${fp(n.dir)}.`)):n.m<210&&n.m>60&&Me.b!==a&&(Me.b=a,Me.a=a,cs(`\uC7A0\uC2DC \uB4A4 ${n.dir>0?"\uC624\uB978\uCABD":n.dir<0?"\uC67C\uCABD":"\uC9C1\uC9C4"}, ${n.name}\uC785\uB2C8\uB2E4.`))}let i=s.world.c.limit;i!==Me.lim&&(Me.lim&&t.t>6&&(Me.lt=t.t),Me.lim=i),Me.lt&&t.t-Me.lt>2.5&&(Me.lt=0,!s.auto&&s.c.vx*3.6>i+5&&cs(`\uC81C\uD55C\uC18D\uB3C4 ${i}\uD0AC\uB85C\uBBF8\uD130 \uAD6C\uAC04\uC785\uB2C8\uB2E4.`)),e<300&&e>60&&!Me.end&&(Me.end=1,cs("\uACE7 \uB3C4\uCC29\uD569\uB2C8\uB2E4."))}var vh={speed:"\uC81C\uD55C\uC18D\uB3C4 \uB118\uAE40",red:"\uBE68\uAC04\uBD88\uC5D0 \uC9C0\uB098\uAC10",line:"\uC911\uC559\uC120 \uB118\uC74C",blink:"\uAE5C\uBE61\uC774 \uC5C6\uC774 \uCC28\uC120 \uBC14\uAFC8",brake:"\uAE09\uD558\uAC8C \uBA48\uCDA4",start:"\uAE09\uD558\uAC8C \uCD9C\uBC1C",gap:"\uC55E\uCC28\uC5D0 \uB108\uBB34 \uAC00\uAE4C\uC6C0",hit:"\uBD80\uB52A\uD798"};function dp(s,t){W.rule&&(hs(`${vh[s]}, ${t}\uC810 \uAE4E\uC784`,2.4),Yt.hit("warn"))}var rr=0,Al="";function hs(s,t=2.6){tt("#tip").textContent=s,tt("#tip").hidden=!1,rr=t}var pp={1:"\uB05D\uAE4C\uC9C0 \uBC1F\uC544 100\uAE4C\uC9C0",2:"\uBE0C\uB808\uC774\uD06C\uB97C \uB05D\uAE4C\uC9C0",3:"\uACE0\uAE54 \uC0AC\uC774\uB97C \uBC88\uAC08\uC544 \uC9C0\uB098\uAE30"},ch=0;function mp(s){let t=Q,e=t.run;rr>0&&(rr-=s,rr<=0&&(tt("#tip").hidden=!0));let n=e.state==="count"&&e.wait>=0?String(e.n):e.state==="go"&&t.mode!=="free"&&(e.time||0)<.7&&!(t.mode==="test"&&e.stage>1)?"\uCD9C\uBC1C":"";if(n!==Al&&(Al=n,tt("#count").innerHTML=n?`<span>${n}</span>`:""),t.mode==="time"||t.mode==="coffee"){let i=t.cup?Math.round(t.cup.userData.fill*100):0;In(tt("#stat b"),t.mode==="time"?(e.time||0).toFixed(1):`\uCEE4\uD53C ${i}%`),In(tt("#stat span"),t.mode==="time"?"":(e.time||0).toFixed(0)+"\uCD08"),tt("#stat s").style.transform=`scaleX(${e.prog||0})`,tt("#stat i").hidden=!1}if(t.mode==="test"){tt("#stat i").hidden=!0;let i=e.stage||0;In(tt("#stat b"),i===2?e.b0!=null?`${(t.c.dist-e.b0).toFixed(1)} m`:"":i?`${(e.time||0).toFixed(2)}`:""),In(tt("#stat span"),pp[i]||""),i!==ch&&(ch=i,i===2&&hs(`0\uC5D0\uC11C 100\uAE4C\uC9C0 ${e.res.acc.toFixed(2)}\uCD08`,2.2),i===3&&hs(`\uBA48\uCD94\uB294 \uB370 ${e.res.brk.toFixed(1)} m`,2.6))}if(cp(s),t.world.road.map){up(t,e);let i=e.left??0;if(In(tt("#stat b"),`${(i/1e3).toFixed(1)} km`),In(tt("#stat span"),t.world.road.name(t.s)),tt("#stat i").hidden=!1,tt("#stat s").style.transform=`scaleX(${e.prog||0})`,(lh=(lh+1)%12)===0){let r=t.world.road.next(t.s),o=!!r&&r.m<700;tt("#turn").hidden=!o,o&&(In(tt("#turn b"),r.m>40?`${Math.round(r.m/10)*10} m`:"\uC9C0\uAE08"),In(tt("#turn span"),r.name),tt("#turn").dataset.dir=r.dir)}}t.blink!==zo&&Yo(),tt("#back").hidden=!(t.stuck>2.2&&e.state!=="done"),t.view!=="seat"&&In(tt("#speed b"),String(Math.round(Math.abs(t.c.vx*3.6)))),fs+=s,ii.classList.toggle("idle",fs>4)}var In=(s,t)=>{s.textContent!==t&&(s.textContent=t)},fs=0;function gp(){W.seen++,Ie();let s=tt("#hint");s.innerHTML=kn?'<p class="h3">\uD654\uC0B4\uD45C\uB098 WASD\uB85C \uC6B4\uC804, C \uBCF4\uB294 \uC790\uB9AC, P \uC790\uC728\uC8FC\uD589, H \uACBD\uC801</p>':`<p class="h1">${{drag:"\uC774\uCABD\uC744 \uC606\uC73C\uB85C \uBC00\uBA74 \uD578\uB4E4",wheel:"\uD578\uB4E4\uC744 \uC7A1\uACE0 \uB3CC\uB9AC\uAE30",tilt:"\uD734\uB300\uD3F0\uC744 \uAE30\uC6B8\uC774\uBA74 \uD578\uB4E4",button:"\uD654\uC0B4\uD45C\uB85C \uD578\uB4E4"}[W.steer]}</p><p class="h2">\uC704\uCABD\uC77C\uC218\uB85D \uC138\uAC8C</p>`,!kn&&W.steer==="button"&&(tt(".h1",s).style.bottom="calc(var(--b) + 116px)"),s.hidden=!1,s.style.opacity=1,setTimeout(()=>{s.style.opacity=0,setTimeout(()=>{s.hidden=!0},500)},5200)}function yp(s){let t=Q,e=t.spec,n=t.mode;W.km[e.id]=(W.km[e.id]||0)+t.c.dist/1e3;let i="",r="",o=`${n}.${W.road}`,a=W.best[o];if(s.trip){i="\uB3C4\uCC29";let l=s.safe,c=W.rule&&l&&l.man>60&&l.man>l.all*.3,h="";if(c){let u=`safe.${W.road}.${W.way}`,d=W.best[u],f=!d||l.pt>d.v;f&&(W.best[u]={v:l.pt,car:e.id}),h=`<div class="safe"><b>\uC548\uC804 \uC6B4\uC804 ${l.pt}\uC810</b><span>${f?"\uAC00\uC7A5 \uB192\uC740 \uC810\uC218":`\uAC00\uC7A5 \uB192\uC740 \uC810\uC218\uB294 ${d.v}\uC810`}</span></div>`+(Object.keys(l.log).length?`<ul class="cuts">${Object.entries(l.log).map(([p,m])=>`<li><span>${vh[p]}</span><b>${m}\uBC88</b></li>`).join("")}</ul>`:"")}r=`<div class="big">${ir(s.time)}</div><p>${ph()}, ${s.km.toFixed(1)} km</p><p>${e.name}, \uD3C9\uADE0 ${Math.round(s.km/Math.max(s.time,1)*3600)} km/h${s.hits&&!c?`, \uBD80\uB52A\uD798 ${s.hits}\uBC88`:""}</p>${h}`}else if(n==="time"){let l=!a||s.time<a.v;l&&(W.best[o]={v:Math.round(s.time*10)/10,car:e.id}),i=l?"\uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D":"\uB3C4\uCC29",r=`<div class="big">${ir(s.time)}</div><p>${cn[W.road].name} 3 km, ${e.name}</p>${l?"":`<p>\uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D\uC740 ${ir(a.v)}, ${Xo(a.car)}</p>`}<p>\uAC00\uC7A5 \uBE68\uB790\uC744 \uB54C ${Math.round(t.run.top)} km/h${s.hits?`, \uBD80\uB52A\uD798 ${s.hits}\uBC88`:""}</p>`}else if(n==="coffee"){let l=Math.round((s.cup||0)*100),c=l>0&&(!a||l>a.v);c&&(W.best[o]={v:l,car:e.id}),i=l<=2?"\uBE48 \uCEF5":l>97?"\uD55C \uBC29\uC6B8\uB3C4":"\uB3C4\uCC29",r=`<div class="big">${l}%</div><p>${l<=2?"\uCEE4\uD53C\uB97C \uB2E4 \uC3DF\uC558\uC5B4\uC694. \uAD7D\uC774 \uC55E\uC5D0\uC11C \uBBF8\uB9AC \uB2A6\uCDB0 \uBCF4\uC138\uC694.":l>97?"\uAC70\uC758 \uADF8\uB300\uB85C \uB4E4\uACE0 \uC654\uC5B4\uC694.":"\uB0A8\uC558\uC5B4\uC694. \uCD9C\uBC1C\uACFC \uBA48\uCDA4\uC774 \uBD80\uB4DC\uB7EC\uC6B8\uC218\uB85D \uB35C \uC3DF\uC544\uC694."}</p><p>${cn[W.road].name}, ${e.name}, ${ir(s.time)}</p>${a&&!c?`<p>\uAC00\uC7A5 \uB9CE\uC774 \uB0A8\uAE34 \uAE30\uB85D\uC740 ${a.v}%, ${Xo(a.car)}</p>`:""}`}else{let l=W.lab[e.id]=W.lab[e.id]||{};for(let h of["acc","brk","sla"])(l[h]===void 0||s[h]<l[h])&&(l[h]=Math.round(s[h]*100)/100);i=`${e.name} \uC2DC\uD5D8 \uACB0\uACFC`;let c=Ae.filter(h=>W.lab[h.id]).map(h=>{let u=h.id===e.id?s:W.lab[h.id];return[h,u]}).sort((h,u)=>h[1].acc-u[1].acc);r=`<div class="wrap"><table><tr><th></th><th>0\uC5D0\uC11C 100</th><th>\uAE09\uC81C\uB3D9</th><th>\uACE0\uAE54</th></tr>${c.map(([h,u])=>`<tr class="${h.id===e.id?"me":""}"><td>${h.name}</td><td>${u.acc.toFixed(2)}\uCD08</td><td>${u.brk.toFixed(1)} m</td><td>${u.sla.toFixed(1)}\uCD08</td></tr>`).join("")}</table></div>${s.miss?`<p>\uACE0\uAE54\uC744 ${s.miss}\uBC88 \uB193\uCE58\uAC70\uB098 \uAC74\uB4DC\uB824 1\uCD08\uC529 \uB354\uD588\uC5B4\uC694.</p>`:""}${c.length<2?"<p>\uB2E4\uB978 \uCC28\uB85C\uB3C4 \uC7AC\uBA74 \uC5EC\uAE30\uC5D0\uC11C \uACAC\uC904 \uC218 \uC788\uC5B4\uC694.</p>":""}`}Ie(),tt("#result h2").textContent=i,tt("#result .body").innerHTML=r,setTimeout(()=>{Jt==="hud"&&Q.run.state==="done"&&(tt("#result").showModal(),yt.clear())},n==="coffee"&&!s.cup?900:1500)}var xp=[["steer","\uD734\uB300\uD3F0 \uD578\uB4E4",[["drag","\uBC00\uAE30"],["wheel","\uB3CC\uB9AC\uAE30"],["tilt","\uAE30\uC6B8\uC774\uAE30"],["button","\uB2E8\uCD94"]]],["sens","\uD578\uB4E4 \uAC10\uB3C4",[["0.72","\uB454\uD558\uAC8C"],["1","\uBCF4\uD1B5"],["1.4","\uBE60\uB974\uAC8C"]]],["shift","\uAE30\uC5B4",[["auto","\uC790\uB3D9"],["man","\uC9C1\uC811"]]],["help","\uC6B4\uC804 \uB3C4\uC6C0",[["true","\uCF1C\uAE30"],["false","\uB044\uAE30"]]],["voice","\uAE38 \uC548\uB0B4 \uC18C\uB9AC",[["true","\uCF1C\uAE30"],["false","\uB044\uAE30"]]],["rule","\uC548\uC804 \uC6B4\uC804 \uC810\uC218",[["true","\uCF1C\uAE30"],["false","\uB044\uAE30"]]],["fov","\uC2DC\uC57C",[["0.88","\uC881\uAC8C"],["1","\uBCF4\uD1B5"],["1.12","\uB113\uAC8C"]]],["pic","\uADF8\uB9BC",[["low","\uAC00\uBCCD\uAC8C"],["auto","\uC790\uB3D9"],["high","\uC120\uBA85\uD558\uAC8C"]]]];function vp(){let s=tt("#settings .body");s.innerHTML=xp.filter(t=>t[0]!=="steer"||dn).map(([t,e,n])=>`<div class="set"><b>${e}</b><div class="seg" role="group" aria-label="${e}">${n.map(([i,r])=>`<button class="sg" data-k="${t}" data-v="${i}" aria-pressed="${String(W[t])===i}">${r}</button>`).join("")}</div></div>`).join("")+`<div class="set"><b>\uC18C\uB9AC \uD06C\uAE30</b><input type="range" min="0" max="1" step="0.05" value="${W.snd?W.vol:0}" aria-label="\uC18C\uB9AC \uD06C\uAE30"></div><div class="set"><b>\uC870\uC791</b><dl class="how">${(dn?[["\uD398\uB2EC \uC704\uCABD","\uB354 \uC138\uAC8C \uBC1F\uAE30"],["\uD578\uB4E4 \uB450\uB4DC\uB9AC\uAE30","\uACBD\uC801"],["\uD654\uBA74 \uC704\uCABD \uBC00\uAE30","\uB458\uB7EC\uBCF4\uAE30"],["D, R","\uC55E\uC73C\uB85C, \uB4A4\uB85C"],["\uC790\uC728\uC8FC\uD589","\uC54C\uC544\uC11C \uC6B4\uC804, \uB458\uB808 \uCC28 \uBCF4\uAE30"]]:[["\uD654\uC0B4\uD45C, WASD","\uC6B4\uC804"],["\uC2A4\uD398\uC774\uC2A4","\uBE0C\uB808\uC774\uD06C"],["\uB9C8\uC6B0\uC2A4\uB85C \uB04C\uAE30","\uB458\uB7EC\uBCF4\uAE30"],["Z, X","\uAE30\uC5B4 \uB0B4\uB9AC\uAE30, \uC62C\uB9AC\uAE30"],["C","\uBCF4\uB294 \uC790\uB9AC"],["P","\uC790\uC728\uC8FC\uD589"],["H","\uACBD\uC801"],["Q, E","\uAE5C\uBE61\uC774"],["R","\uAE38\uB85C \uB3CC\uC544\uAC00\uAE30"],["Esc","\uBA48\uCDA4"]]).map(([t,e])=>`<dt>${t}</dt><dd>${e}</dd>`).join("")}</dl></div><p class="src">\uCD9C\uD1F4\uADFC\uAE38\uC758 \uAE38\uACFC \uAC74\uBB3C \uC790\uB9AC\uB294 \uACF5\uAC1C \uC9C0\uB3C4\uC5D0\uC11C \uAC00\uC838\uC654\uC5B4\uC694.<br>\xA9 OpenStreetMap contributors, Overture Maps Foundation</p>`,s.onclick=async t=>{let e=t.target.closest(".sg");if(!e)return;let n=e.dataset.k,i=e.dataset.v;if(n==="steer"&&i==="tilt"&&!await Cl()){hs("\uAE30\uC6B8\uAE30\uB97C \uC4F8 \uC218 \uC5C6\uC5B4\uC694");return}W[n]=n==="fov"||n==="sens"?+i:i==="true"?!0:i==="false"?!1:i,n==="shift"&&Ll(),n==="voice"&&!W.voice&&kl(),Ie(),Ne(".sg",e.parentNode).forEach(r=>r.setAttribute("aria-pressed",r===e)),n==="fov"&&Q&&(Q.fov=W.fov),n==="pic"&&(hn=1,Q&&Q.setQ(Pl()),Ln(),Jt==="hud"&&Q.render()),n==="steer"&&(yh(),yt.zero=null)},tt("input",s).oninput=t=>{W.vol=+t.target.value,W.snd=W.vol>0,Yt.vol=W.vol,(Ue||Jt==="garage")&&Yt.set(W.snd),Dl(),Ie()},tt("#settings").showModal(),tt("#settings").scrollTop=0}var Dl=()=>ii.classList.toggle("mute",!W.snd),kn=!dn,ni={},yt={gas:0,brk:0,left:0,right:0,st:0,drag:null,look:null,tilt:0,zero:null,clear(){this.gas=this.brk=this.left=this.right=this.st=0,this.drag=this.look=null;for(let s in ni)ni[s]=0;Ne(".down").forEach(s=>s.classList.remove("down")),Q&&(Q.look.tx=Q.look.ty=0)}};ii.classList.toggle("keys",kn);var Rl=s=>{kn!==s&&(kn=s,ii.classList.toggle("keys",s))};async function Cl(){try{return typeof DeviceOrientationEvent>"u"||DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=="granted"?!1:(yt.tiltOn||(yt.tiltOn=1,addEventListener("deviceorientation",s=>{if(s.beta===null)return;let t=(screen.orientation&&screen.orientation.angle)??window.orientation??0;yt.tilt=t===90?s.beta:t===270||t===-90?-s.beta:t===180?-s.gamma:s.gamma})),!0)}catch{return!1}}{let s=tt("#pad");s.addEventListener("pointerdown",e=>{fs=0;let n=e.pointerType!=="mouse";n&&Rl(!1),s.setPointerCapture(e.pointerId);let i={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),m:0};if(n&&(W.steer==="drag"||W.steer==="wheel")&&e.clientY>Qe*.42&&!yt.drag){yt.drag=i;let r=W.steer==="wheel"&&!Q.auto?Q.hub():null;r&&(i.hub=r,i.a=Math.atan2(e.clientY-r.y,e.clientX-r.x),i.ang=Q.wheel||0)}else yt.look||(yt.look=i)}),s.addEventListener("pointermove",e=>{let n=yt.drag,i=yt.look;if(n&&n.id===e.pointerId&&n.hub){let r=e.clientX-n.hub.x,o=e.clientY-n.hub.y;if(n.m=Math.max(n.m,Math.hypot(e.clientX-n.x,e.clientY-n.y)),r*r+o*o>500){let a=Math.atan2(o,r),l=Math.atan2(Math.sin(a-n.a),Math.cos(a-n.a));n.a=a,n.ang=z(n.ang+l,-4.2,4.2);let c=z(n.ang*W.sens/2.1,-1,1);n.v=Math.sign(c)*Math.pow(Math.abs(c),1.25),n.m>6&&(Q.grab=n.ang)}}else if(n&&n.id===e.pointerId){let r=z(fn*.2,70,150)/W.sens,o=(e.clientX-n.x)/r;Math.abs(o)>1&&(n.x=e.clientX-Math.sign(o)*r,o=Math.sign(o)),n.m=Math.max(n.m,Math.abs(e.clientX-n.x)),n.v=Math.sign(o)*Math.pow(Math.abs(o),1.35),Q.auto&&Math.abs(o)>.3&&Ei(!1)}else i&&i.id===e.pointerId&&(i.m=Math.max(i.m,Math.hypot(e.clientX-i.x,e.clientY-i.y)),i.m>6&&(Q.look.tx=z((e.clientX-i.x)/Math.min(fn,900)*(kn?3.2:-3.4),-2.5,2.5),Q.look.ty=z((i.y-e.clientY)/Qe*(kn?1.2:-1.2),-.7,.45)))});let t=e=>{for(let n of["drag","look"]){let i=yt[n];i&&i.id===e.pointerId&&(e.type==="pointerup"&&i.m<9&&performance.now()-i.t<280&&i.y>Qe*.5&&Yt.hit("horn"),yt[n]=null,n==="drag"&&(Q.grab=void 0),n==="look"&&(Q.look.tx=Q.look.ty=0))}};s.addEventListener("pointerup",t),s.addEventListener("pointercancel",t);for(let e of Ne("[data-hold]")){let n=e.dataset.hold,i=l=>{l.preventDefault(),fs=0,Rl(l.pointerType==="mouse"&&!dn);try{e.setPointerCapture(l.pointerId)}catch{}a(l),e.classList.add("down"),Q.auto&&Ei(!1)},r=()=>{yt[n]=0,e.style.setProperty("--p",0),e.classList.remove("down")},o=n==="gas"||n==="brk",a=l=>{let c=1;if(o){let h=e.getBoundingClientRect(),u=1-(l.clientY-h.top)/h.height;c=z(.28+Math.max(0,u-.12)/.62*.72,.28,1),e.style.setProperty("--p",c.toFixed(2))}yt[n]=c};e.addEventListener("pointerdown",i),o&&e.addEventListener("pointermove",l=>{e.classList.contains("down")&&a(l)}),e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("lostpointercapture",r),e.addEventListener("contextmenu",l=>l.preventDefault())}document.addEventListener("gesturestart",e=>e.preventDefault()),document.addEventListener("dblclick",e=>e.preventDefault()),document.addEventListener("contextmenu",e=>e.preventDefault())}var Zo={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",Space:"d"};addEventListener("keydown",s=>{if(s.ctrlKey||s.metaKey||s.altKey)return;let t=s.code;if(tt("dialog[open]")){(t==="Escape"||t==="KeyP"&&tt("#pause").open)&&(s.preventDefault(),tt("#settings").open?tt("#settings").close():tt("#quit").open?tt("#quit").close():tt("#pause").open&&pe.resume());return}if(Jt==="garage"){t==="ArrowLeft"?Go(-1):t==="ArrowRight"?Go(1):t==="Enter"&&s.target===ii&&qo();return}if(Jt==="road"){t==="Escape"?cr():/^Arrow/.test(t)?(gh(t==="ArrowDown"||t==="ArrowRight"?1:-1),s.preventDefault()):t==="Enter"&&s.target===ii&&Tl();return}if(Jt==="hud"){if(fs=0,Rl(!0),Zo[t]){s.preventDefault(),t==="Space"&&document.activeElement!==ii&&document.activeElement.blur(),ni[Zo[t]]=1,Q.auto&&!s.repeat&&Ei(!1);return}s.repeat||(t==="KeyC"?pe.view():t==="KeyP"?pe.auto():t==="KeyH"?Yt.hit("horn"):t==="KeyX"?yt.shift=1:t==="KeyZ"?yt.shift=-1:t==="KeyR"?pe.rescue():t==="Escape"?(s.preventDefault(),pe.pause()):t==="KeyQ"?Q.blink=Q.blink===-1?0:-1:t==="KeyE"?Q.blink=Q.blink===1?0:1:t==="KeyM"&&pe.sound())}});addEventListener("keyup",s=>{Zo[s.code]&&(ni[Zo[s.code]]=0)});addEventListener("blur",()=>{Jt==="hud"&&yt.clear()});var hh=[];function _h(){let s=navigator.getGamepads&&[...navigator.getGamepads()].find(r=>r&&r.mapping==="standard");if(!s)return null;let t=s.buttons.map(r=>r.pressed),e=r=>t[r]&&!hh[r];Jt==="hud"&&(e(3)&&pe.view(),e(2)&&pe.auto(),e(1)&&Yt.hit("horn"),e(5)&&(yt.shift=1),e(4)&&(yt.shift=-1),e(9)&&(Ue?pe.pause():pe.resume())),hh=t;let n=s.axes[0],i=Math.abs(s.axes[2])>.15?s.axes[2]:0;return{st:Math.abs(n)>.08?Math.sign(n)*Math.pow((Math.abs(n)-.08)/.92,1.5):0,gas:s.buttons[7].value,brk:s.buttons[6].value,look:i}}function _p(s){let t=Q.inp,e=_h(),n=0,i=1;if(yt.drag)n=yt.drag.v||0;else if(W.steer==="tilt"&&yt.tiltOn&&!kn){let a=Math.abs(yt.tilt)<60?yt.tilt:0;n=Math.abs(a)<1.5?0:z((a-Math.sign(a)*1.5)/24*W.sens,-1,1),n=Math.sign(n)*Math.pow(Math.abs(n),1.2)}let r=(ni.r||yt.right?1:0)-(ni.l||yt.left?1:0);if(yt.kx=Dt(yt.kx||0,r,r?(r*(yt.kx||0)<0?9:4)*W.sens:10,s),(r||Math.abs(yt.kx)>.02)&&(n=yt.kx,i=1),e&&Math.abs(e.st)>.01&&(n=e.st),t.steer=n,t.analog=i,t.thr=Math.max(ni.u||0,yt.gas,e?e.gas:0),t.brk=Math.max(ni.d||0,yt.brk,e?e.brk:0),yt.rev&&!kn){let a=t.thr;t.thr=t.brk,t.brk=a,a>0&&Q.c.vx<.6&&(Q.cs=1)}let o=t.steer*Q.blink;Q.blink&&!Q.auto&&(o>.4?yt.turned=1:yt.turned&&Math.abs(t.steer)<.08&&(Q.blink=0,yt.turned=0)),t.man=W.shift==="man"&&!Q.c.d.ev,t.gear=yt.shift||0,yt.shift=0,t.assist=W.help?1:0,t.help=W.help?1:0,e&&e.look?Q.look.tx=e.look*2:e&&e.look===0&&yt.gpL&&(Q.look.tx=0),yt.gpL=e&&e.look,Q.auto&&e&&(e.gas>.2||e.brk>.2||Math.abs(e.st)>.3)&&Ei(!1)}var bh=0;function fh(){if(Kd)try{let s=parent.document.querySelector(".app-frame-back");if(s)return s.click(),!0}catch{}return!Jd&&document.referrer&&history.length>1?(history.go(Wo?-2:-1),!0):!1}var pe={back(){Q&&Q.mode==="free"&&!Q.world.road.map?pe.roads():pe.pause()},leave(){fh()||pe.quit()},quit(){Ue&&pe.pause();for(let s of Ne("dialog[open]"))s.id!=="pause"&&s.close();tt("#quit").showModal()},stay(){tt("#quit").close()},bye(){for(let s of Ne("dialog[open]"))s.close();if(Jt==="hud"&&wl(),Ue=!1,Yt.quiet(!0),or(!1),!fh()){$o=!0;try{window.close()}catch{}tt("#bye").hidden=!1}},reopen:()=>location.reload(),gear(){yt.rev=!yt.rev,Ll(),Q.auto&&Ei(!1)},up(){yt.shift=1},dn(){yt.shift=-1},bl(){Q.blink=Q.blink===-1?0:-1,Yo()},br(){Q.blink=Q.blink===1?0:1,Yo()},prev:()=>Go(-1),next:()=>Go(1),road:qo,roads:()=>{Q&&wl(),qo()},garage:()=>{Jt==="hud"&&wl(),cr()},start:()=>Tl(),again:()=>Tl(!0),sound(){W.snd=!W.snd,W.snd&&W.vol<.05&&(W.vol=Yt.vol=.9),Yt.start(),Yt.set(W.snd),Ue||Yt.quiet(!0),Dl(),Ie()},settings:vp,close:()=>tt("#settings").close(),pause(){Jt!=="hud"||!Ue||Q.run.state==="done"||(Ue=!1,kl(),bh=performance.now(),Yt.quiet(!0),yt.clear(),or(!1),tt("#pause").showModal())},resume(){tt("#pause").open&&tt("#pause").close(),Jt==="hud"&&(Yt.start(),Yt.quiet(!1),lr=performance.now(),Ue=!0,or(!0))},view(){Q.view=W.view=ko[(ko.indexOf(Q.view)+1)%ko.length],Ie(),xh()},auto(){if(Q.mode==="test"){hs("\uC2DC\uD5D8\uC7A5\uC5D0\uC11C\uB294 \uC9C1\uC811 \uC6B4\uC804\uD574\uC694");return}Ei(!Q.auto)},rescue(){Q.rescue(),tt("#back").hidden=!0}};function wl(){kl(),Q&&Q.c&&Q.run&&Q.run.state!=="done"&&(W.km[Q.spec.id]=(W.km[Q.spec.id]||0)+Q.c.dist/1e3,Ie())}document.addEventListener("click",s=>{let t=s.target.closest("[data-act]");t&&(fs=0,pe[t.dataset.act](),Jt==="hud"&&s.detail&&t.blur())});tt("#pause").addEventListener("cancel",s=>{s.preventDefault(),performance.now()-bh>300&&pe.resume()});tt("#result").addEventListener("cancel",s=>s.preventDefault());for(let s of Ne("dialog"))s.addEventListener("pointerdown",t=>{if(t.target!==s||s.id==="result")return;let e=s.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&(s.id==="pause"?pe.resume():s.close())});document.addEventListener("visibilitychange",()=>{document.hidden&&(pe.pause(),Yt.quiet(!0))});var ei=null;async function or(s){try{s&&navigator.wakeLock&&!ei?(ei=await navigator.wakeLock.request("screen"),ei.addEventListener("release",()=>{ei=null})):!s&&ei&&(ei.release(),ei=null)}catch{ei=null}}var $o=!1;function bp(s){if(s.preventDefault(),$o)return;$o=!0,Ue=!1,Yt.quiet(!0),document.hidden||un.lower();let t=()=>{un.again()||un.fail("3D \uD654\uBA74\uC774 \uB04A\uACBC\uC5B4\uC694.<br>\uBE0C\uB77C\uC6B0\uC800\uB97C \uC644\uC804\uD788 \uB2EB\uC558\uB2E4\uAC00 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.","\uADF8\uB798\uD53D \uB04A\uAE40")};document.hidden?document.addEventListener("visibilitychange",()=>setTimeout(t,300),{once:!0}):setTimeout(t,600)}function Mh(){if(!Pn)return de.render(he.scene,he.cam);Pn.begin(),de.render(he.scene,he.cam),Pn.end({bloom:.22,vig:.16,con:.1,sat:1.04,sharp:.25,sh:[1,1,1],hi:[1,1,1]})}function wh(s){if($o)return;requestAnimationFrame(wh);let t=Math.min((s-lr)/1e3,.3);if(lr=s,!(document.hidden||!(t>0))){if(Jt==="garage")he.tick(Math.min(t,.05),s/1e3),Mh();else if(Jt==="hud")if(Ue){_p(t);let e=Math.min(t,.1);for(;e>1e-4;){let n=Math.min(e,.034);Q.update(n),e-=n}mp(t),Q.render(),ip(t)}else _h()}}var No=s=>{tt("#loadBar").style.transform=`scaleX(${s})`},Sl=()=>new Promise(s=>setTimeout(s,20));async function Mp(){Dl(),Il(ar());let s=(n,i,r)=>tt("#"+n).replaceChildren(...Object.entries(i).map(([o,a])=>{let l=document.createElement("button");return l.textContent=a.name||a,l.dataset.id=o,l.onclick=()=>r(o),l}));s("names",Object.fromEntries(Ae.map(n=>[n.id,n.name])),n=>mh(n)),s("roads",Object.fromEntries(nr.map(n=>[n,Oo[n]?n==="trip1"?"\uCD9C\uD1F4\uADFC\uAE38 \uC0C8\uB86C\uB3D9":"\uCD9C\uD1F4\uADFC\uAE38 \uC7A5\uAD70\uBA74":cn[n].name])),n=>{W.road=n,Ie(),Si()}),Ne("#roads button").forEach(n=>{n.style.backgroundImage=`url(./road/t/${n.dataset.id}.webp)`,n.innerHTML=`<span>${n.textContent}</span>`}),s("ways",{w:"\uCD9C\uADFC",h:"\uD1F4\uADFC"},n=>{W.way=n,Ie(),Si()}),s("times",fl,n=>{W.time=n,Ie(),Si()}),s("weas",Ec,n=>{W.wea=n,Ie(),Si()}),s("modes",jd,n=>{W.mode=n,Ie(),Si()});try{await Promise.race([Promise.all([document.fonts.load("400 40px 'Gasoek One'","\uC6B4\uC804\uC11D"),document.fonts.load("italic 900 40px 'Plate Narrow'","A"),document.fonts.load("italic 900 40px 'Plate'","A"),document.fonts.load("600 16px Pretendard","\uC6B4\uC804")]),new Promise(n=>setTimeout(n,2500))])}catch{}let t=tt("#gl"),e="";t.addEventListener("webglcontextcreationerror",n=>{e=n.statusMessage||""});for(let n of[{antialias:si>1,powerPreference:"high-performance"},{antialias:!1}])try{de=new yo({canvas:t,stencil:!1,...n});break}catch(i){e=e||i.message}if(!de){un.lower(),un.fail(typeof WebGL2RenderingContext>"u"?"\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uB294 3D \uD654\uBA74 \uAE30\uB2A5\uC774 \uC5C6\uC5B4\uC694.<br>\uC0AC\uD30C\uB9AC\uB098 \uD06C\uB86C\uC744 \uC0C8 \uBC84\uC804\uC73C\uB85C \uC62C\uB824 \uC8FC\uC138\uC694.":"3D \uD654\uBA74\uC744 \uCF1C\uC9C0 \uBABB\uD588\uC5B4\uC694.<br>\uBE0C\uB77C\uC6B0\uC800\uB97C \uC644\uC804\uD788 \uB2EB\uC558\uB2E4\uAC00 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.",e||"3D \uD654\uBA74 \uC5C6\uC74C");return}de.shadowMap.enabled=!0,de.shadowMap.type=qa,de.toneMapping=nl,de.info.autoReset=!0,t.addEventListener("webglcontextlost",bp),(de.extensions.has("EXT_color_buffer_float")||de.extensions.has("EXT_color_buffer_half_float"))&&si<2&&(Pn=new bo(de,4)),No(.35),await Sl(),he=new _o(de),he.keep=si?1:dn?2:4,fn=innerWidth,Qe=innerHeight,he.size(fn,Qe,260),No(.6),await Sl(),he.show(ar(),Ho()),No(.8),await Sl(),Pn&&Pn.begin();try{await Mo(de,he.scene,he.cam)}catch{}de.setRenderTarget(null),No(1),cr(),lr=performance.now(),he.tick(.02,0),Mh(),un.ok=!0,un.busy(0),requestAnimationFrame(wh),addEventListener("resize",Ln),addEventListener("orientationchange",()=>{setTimeout(Ln,80),setTimeout(Ln,420)}),W.steer==="tilt"&&dn&&!(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)?Cl():W.steer==="tilt"&&document.addEventListener("click",()=>Cl(),{once:!0})}Mp().catch(s=>un.fail("\uC5EC\uB294 \uC911\uC5D0 \uBA48\uCDC4\uC5B4\uC694.<br>\uB2E4\uC2DC \uC5F4\uC5B4\uB3C4 \uAC19\uC73C\uBA74 \uC774 \uD654\uBA74\uC744 \uCC0D\uC5B4 \uBCF4\uB0B4 \uC8FC\uC138\uC694.",String(s&&s.message).slice(0,90)));"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{});window.__drive={S:W,get game(){return Q}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
