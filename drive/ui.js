var da=2;var mr=0,Wr=1,Xt=2;var Go=1,pa=2;var Xo=100;var qo=204,Yo=205;var ma=0,ga=1,xa=2,cs=3,va=4,ya=5,_a=6,ba=7,Al=0;var Ma=4;var wa=300;var Si=1e3,jn=1001,Zo=1002,$o=1003;var mn=1006;var Gr=1008;var Sa=1009;var Ea=1015;var Xr=1023;var Rl=1028;var hs=2300,gr=2301,dr=2302,Jo=2400,Ko=2401,jo=2402;var Cl=0;var Li="",xe="srgb",Qo="srgb-linear",ta="linear",pr="srgb";var Kn=7680;var ea=519;var na=35044;var Ln=2e3,xr=2001;var Dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var go=Math.PI/180,ia=180/Math.PI;function Di(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fe[s&255]+fe[s>>8&255]+fe[s>>16&255]+fe[s>>24&255]+"-"+fe[t&255]+fe[t>>8&255]+"-"+fe[t>>16&15|64]+fe[t>>24&255]+"-"+fe[e&63|128]+fe[e>>8&255]+"-"+fe[e>>16&255]+fe[e>>24&255]+fe[n&255]+fe[n>>8&255]+fe[n>>16&255]+fe[n>>24&255]).toLowerCase()}function wt(s,t,e){return Math.max(t,Math.min(e,s))}function Lc(s,t){return(s%t+t)%t}function xo(s,t,e){return(1-e)*s+e*t}function ji(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Me(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Y=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=wt(this.x,t.x,e.x),this.y=wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=wt(this.x,t,e),this.y=wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=m;return}if(u!==m||c!==d||l!==f||h!==p){let g=1-a,v=c*d+l*f+h*p+u*m,M=v>=0?1:-1,x=1-v*v;if(x>Number.EPSILON){let w=Math.sqrt(x),_=Math.atan2(w,v*M);g=Math.sin(g*_)/w,a=Math.sin(a*_)/w}let y=a*M;if(c=c*g+d*y,l=l*g+f*y,h=h*g+p*y,u=u*g+m*y,g===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-a*f,t[e+2]=l*p+h*f+a*d-c*u,t[e+3]=h*p-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ja.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ja.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=wt(this.x,t.x,e.x),this.y=wt(this.y,t.y,e.y),this.z=wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=wt(this.x,t,e),this.y=wt(this.y,t,e),this.z=wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vo.copy(this).projectOnVector(t),this.sub(vo)}reflect(t){return this.sub(vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vo=new I,Ja=new gn,bt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=i[0],g=i[3],v=i[6],M=i[1],x=i[4],y=i[7],w=i[2],_=i[5],b=i[8];return r[0]=o*m+a*M+c*w,r[3]=o*g+a*x+c*_,r[6]=o*v+a*y+c*b,r[1]=l*m+h*M+u*w,r[4]=l*g+h*x+u*_,r[7]=l*v+h*y+u*b,r[2]=d*m+f*M+p*w,r[5]=d*g+f*x+p*_,r[8]=d*v+f*y+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(i*l-h*n)*m,t[2]=(a*n-i*o)*m,t[3]=d*m,t[4]=(h*e-i*c)*m,t[5]=(i*r-a*e)*m,t[6]=f*m,t[7]=(n*c-l*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yo.makeScale(t,e)),this}rotate(t){return this.premultiply(yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yo=new bt;function Il(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function sa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var Ka={};function ra(s){s in Ka||(Ka[s]=!0,console.warn(s))}var ja=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qa=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dc(){let s={enabled:!0,workingColorSpace:Qo,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pr&&(i.r=pn(i.r),i.g=pn(i.g),i.b=pn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pr&&(i.r=wi(i.r),i.g=wi(i.g),i.b=wi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?ta:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ra("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ra("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qo]:{primaries:t,whitePoint:n,transfer:ta,toXYZ:ja,fromXYZ:Qa,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:t,whitePoint:n,transfer:pr,toXYZ:ja,fromXYZ:Qa,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}}),s}var Ne=Dc();function pn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fi,vr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fi===void 0&&(fi=sa("canvas")),fi.width=t.width,fi.height=t.height;let i=fi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=pn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pn(e[n]/255)*255):e[n]=pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fc=0,us=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fc++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(_o(i[o].image)):r.push(_o(i[o]))}else r=_o(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function _o(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?vr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Uc=0,bo=new I,Ye=class s extends Dn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=jn,i=jn,r=mn,o=Gr,a=Xr,c=Sa,l=s.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uc++}),this.uuid=Di(),this.name="",this.source=new us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wa)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Si:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Si:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=wa;Ye.DEFAULT_ANISOTROPY=1;var Ie=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],m=c[2],g=c[6],v=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(f+1)/2,w=(v+1)/2,_=(h+d)/4,b=(u+m)/4,T=(p+g)/4;return x>y&&x>w?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=_/n,r=b/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=_/i,r=T/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=b/r,i=T/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-m)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=wt(this.x,t.x,e.x),this.y=wt(this.y,t.y,e.y),this.z=wt(this.z,t.z,e.z),this.w=wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=wt(this.x,t,e),this.y=wt(this.y,t,e),this.z=wt(this.z,t,e),this.w=wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yr=class extends Dn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new Ye(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new us(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fs=class extends yr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}};var je=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ge.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ge.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ge.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ge):Ge.fromBufferAttribute(r,o),Ge.applyMatrix4(t.matrixWorld),this.expandByPoint(Ge);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(t.matrixWorld),this.union(Hs)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ge),Ge.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qi),Vs.subVectors(this.max,Qi),di.subVectors(t.a,Qi),pi.subVectors(t.b,Qi),mi.subVectors(t.c,Qi),En.subVectors(pi,di),Tn.subVectors(mi,pi),Yn.subVectors(di,mi);let e=[0,-En.z,En.y,0,-Tn.z,Tn.y,0,-Yn.z,Yn.y,En.z,0,-En.x,Tn.z,0,-Tn.x,Yn.z,0,-Yn.x,-En.y,En.x,0,-Tn.y,Tn.x,0,-Yn.y,Yn.x,0];return!Mo(e,di,pi,mi,Vs)||(e=[1,0,0,0,1,0,0,0,1],!Mo(e,di,pi,mi,Vs))?!1:(Ws.crossVectors(En,Tn),e=[Ws.x,Ws.y,Ws.z],Mo(e,di,pi,mi,Vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ge).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ge).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ln=[new I,new I,new I,new I,new I,new I,new I,new I],Ge=new I,Hs=new je,di=new I,pi=new I,mi=new I,En=new I,Tn=new I,Yn=new I,Qi=new I,Vs=new I,Ws=new I,Zn=new I;function Mo(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Zn.fromArray(s,r);let a=i.x*Math.abs(Zn.x)+i.y*Math.abs(Zn.y)+i.z*Math.abs(Zn.z),c=t.dot(Zn),l=e.dot(Zn),h=n.dot(Zn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var kc=new je,ts=new I,wo=new I,Qe=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kc.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);let e=ts.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ts,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(wo)),this.expandByPoint(ts.copy(t.center).sub(wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cn=new I,So=new I,Gs=new I,An=new I,Eo=new I,Xs=new I,To=new I,Ei=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cn.copy(this.origin).addScaledVector(this.direction,e),cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){So.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),An.copy(this.origin).sub(So);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Gs),a=An.dot(this.direction),c=-An.dot(Gs),l=An.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let m=1/h;u*=m,d*=m,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(So).addScaledVector(Gs,d),f}intersectSphere(t,e){cn.subVectors(t.center,this.origin);let n=cn.dot(this.direction),i=cn.dot(cn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,cn)!==null}intersectTriangle(t,e,n,i,r){Eo.subVectors(e,t),Xs.subVectors(n,t),To.crossVectors(Eo,Xs);let o=this.direction.dot(To),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;An.subVectors(this.origin,t);let c=a*this.direction.dot(Xs.crossVectors(An,Xs));if(c<0)return null;let l=a*this.direction.dot(Eo.cross(An));if(l<0||c+l>o)return null;let h=-a*An.dot(To);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,d,f,p,m,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,d,f,p,m,g)}set(t,e,n,i,r,o,a,c,l,h,u,d,f,p,m,g){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=i,v[1]=r,v[5]=o,v[9]=a,v[13]=c,v[2]=l,v[6]=h,v[10]=u,v[14]=d,v[3]=f,v[7]=p,v[11]=m,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/gi.setFromMatrixColumn(t,0).length(),r=1/gi.setFromMatrixColumn(t,1).length(),o=1/gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,m=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-m*l,e[9]=-a*c,e[2]=m-d*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,m=l*u;e[0]=d+m*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=m+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,m=l*u;e[0]=d-m*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=m-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,m=a*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+m,e[1]=c*u,e[5]=m*l+d,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,p=a*c,m=a*l;e[0]=c*h,e[4]=m-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-m*u}else if(t.order==="XZY"){let d=o*c,f=o*l,p=a*c,m=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+m,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nc,t,Bc)}lookAt(t,e,n){let i=this.elements;return Re.subVectors(t,e),Re.lengthSq()===0&&(Re.z=1),Re.normalize(),Rn.crossVectors(n,Re),Rn.lengthSq()===0&&(Math.abs(n.z)===1?Re.x+=1e-4:Re.z+=1e-4,Re.normalize(),Rn.crossVectors(n,Re)),Rn.normalize(),qs.crossVectors(Re,Rn),i[0]=Rn.x,i[4]=qs.x,i[8]=Re.x,i[1]=Rn.y,i[5]=qs.y,i[9]=Re.y,i[2]=Rn.z,i[6]=qs.z,i[10]=Re.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],g=n[10],v=n[14],M=n[3],x=n[7],y=n[11],w=n[15],_=i[0],b=i[4],T=i[8],S=i[12],E=i[1],A=i[5],C=i[9],P=i[13],L=i[2],F=i[6],D=i[10],N=i[14],O=i[3],G=i[7],nt=i[11],tt=i[15];return r[0]=o*_+a*E+c*L+l*O,r[4]=o*b+a*A+c*F+l*G,r[8]=o*T+a*C+c*D+l*nt,r[12]=o*S+a*P+c*N+l*tt,r[1]=h*_+u*E+d*L+f*O,r[5]=h*b+u*A+d*F+f*G,r[9]=h*T+u*C+d*D+f*nt,r[13]=h*S+u*P+d*N+f*tt,r[2]=p*_+m*E+g*L+v*O,r[6]=p*b+m*A+g*F+v*G,r[10]=p*T+m*C+g*D+v*nt,r[14]=p*S+m*P+g*N+v*tt,r[3]=M*_+x*E+y*L+w*O,r[7]=M*b+x*A+y*F+w*G,r[11]=M*T+x*C+y*D+w*nt,r[15]=M*S+x*P+y*N+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],m=t[7],g=t[11],v=t[15];return p*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+m*(+e*c*f-e*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+v*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],m=t[13],g=t[14],v=t[15],M=u*g*l-m*d*l+m*c*f-a*g*f-u*c*v+a*d*v,x=p*d*l-h*g*l-p*c*f+o*g*f+h*c*v-o*d*v,y=h*m*l-p*u*l+p*a*f-o*m*f-h*a*v+o*u*v,w=p*u*c-h*m*c-p*a*d+o*m*d+h*a*g-o*u*g,_=e*M+n*x+i*y+r*w;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=M*b,t[1]=(m*d*r-u*g*r-m*i*f+n*g*f+u*i*v-n*d*v)*b,t[2]=(a*g*r-m*c*r+m*i*l-n*g*l-a*i*v+n*c*v)*b,t[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*b,t[4]=x*b,t[5]=(h*g*r-p*d*r+p*i*f-e*g*f-h*i*v+e*d*v)*b,t[6]=(p*c*r-o*g*r-p*i*l+e*g*l+o*i*v-e*c*v)*b,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*f+e*c*f)*b,t[8]=y*b,t[9]=(p*u*r-h*m*r-p*n*f+e*m*f+h*n*v-e*u*v)*b,t[10]=(o*m*r-p*a*r+p*n*l-e*m*l-o*n*v+e*a*v)*b,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*b,t[12]=w*b,t[13]=(h*m*i-p*u*i+p*n*d-e*m*d-h*n*g+e*u*g)*b,t[14]=(p*a*i-o*m*i-p*n*c+e*m*c+o*n*g-e*a*g)*b,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*b,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,m=o*h,g=o*u,v=a*u,M=c*l,x=c*h,y=c*u,w=n.x,_=n.y,b=n.z;return i[0]=(1-(m+v))*w,i[1]=(f+y)*w,i[2]=(p-x)*w,i[3]=0,i[4]=(f-y)*_,i[5]=(1-(d+v))*_,i[6]=(g+M)*_,i[7]=0,i[8]=(p+x)*b,i[9]=(g-M)*b,i[10]=(1-(d+m))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=gi.set(i[0],i[1],i[2]).length(),o=gi.set(i[4],i[5],i[6]).length(),a=gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Xe.copy(this);let l=1/r,h=1/o,u=1/a;return Xe.elements[0]*=l,Xe.elements[1]*=l,Xe.elements[2]*=l,Xe.elements[4]*=h,Xe.elements[5]*=h,Xe.elements[6]*=h,Xe.elements[8]*=u,Xe.elements[9]*=u,Xe.elements[10]*=u,e.setFromRotationMatrix(Xe),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Ln,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,m;if(c)p=r/(o-r),m=o*r/(o-r);else if(a===Ln)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===xr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Ln,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,m;if(c)p=1/(o-r),m=o/(o-r);else if(a===Ln)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===xr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gi=new I,Xe=new Ut,Nc=new I(0,0,0),Bc=new I(1,1,1),Rn=new I,qs=new I,Re=new I,tl=new Ut,el=new gn,Pe=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return el.setFromEuler(this),this.setFromQuaternion(el,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pe.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zc=0,nl=new I,xi=new gn,hn=new Ut,Ys=new I,es=new I,Oc=new I,Hc=new gn,il=new I(1,0,0),sl=new I(0,1,0),rl=new I(0,0,1),ol={type:"added"},Vc={type:"removed"},vi={type:"childadded",child:null},Ao={type:"childremoved",child:null},ne=class s extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zc++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new Pe,n=new gn,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new bt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xi.setFromAxisAngle(t,e),this.quaternion.multiply(xi),this}rotateOnWorldAxis(t,e){return xi.setFromAxisAngle(t,e),this.quaternion.premultiply(xi),this}rotateX(t){return this.rotateOnAxis(il,t)}rotateY(t){return this.rotateOnAxis(sl,t)}rotateZ(t){return this.rotateOnAxis(rl,t)}translateOnAxis(t,e){return nl.copy(t).applyQuaternion(this.quaternion),this.position.add(nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(il,t)}translateY(t){return this.translateOnAxis(sl,t)}translateZ(t){return this.translateOnAxis(rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ys.copy(t):Ys.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(es,Ys,this.up):hn.lookAt(Ys,es,this.up),this.quaternion.setFromRotationMatrix(hn),i&&(hn.extractRotation(i.matrixWorld),xi.setFromRotationMatrix(hn),this.quaternion.premultiply(xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ol),vi.child=t,this.dispatchEvent(vi),vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vc),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ol),vi.child=t,this.dispatchEvent(vi),vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,Oc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,Hc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ne.DEFAULT_UP=new I(0,1,0);ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=new I,un=new I,Ro=new I,fn=new I,yi=new I,_i=new I,al=new I,Co=new I,Io=new I,Po=new I,Lo=new Ie,Do=new Ie,Fo=new Ie,Pn=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qe.subVectors(t,e),i.cross(qe);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){qe.subVectors(i,e),un.subVectors(n,e),Ro.subVectors(t,e);let o=qe.dot(qe),a=qe.dot(un),c=qe.dot(Ro),l=un.dot(un),h=un.dot(Ro),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fn.x),c.addScaledVector(o,fn.y),c.addScaledVector(a,fn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Lo.setScalar(0),Do.setScalar(0),Fo.setScalar(0),Lo.fromBufferAttribute(t,e),Do.fromBufferAttribute(t,n),Fo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Lo,r.x),o.addScaledVector(Do,r.y),o.addScaledVector(Fo,r.z),o}static isFrontFacing(t,e,n,i){return qe.subVectors(n,e),un.subVectors(t,e),qe.cross(un).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qe.subVectors(this.c,this.b),un.subVectors(this.a,this.b),qe.cross(un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;yi.subVectors(i,n),_i.subVectors(r,n),Co.subVectors(t,n);let c=yi.dot(Co),l=_i.dot(Co);if(c<=0&&l<=0)return e.copy(n);Io.subVectors(t,i);let h=yi.dot(Io),u=_i.dot(Io);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(yi,o);Po.subVectors(t,r);let f=yi.dot(Po),p=_i.dot(Po);if(p>=0&&f<=p)return e.copy(r);let m=f*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(_i,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return al.subVectors(r,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(al,a);let v=1/(g+m+d);return o=m*v,a=d*v,e.copy(n).addScaledVector(yi,o).addScaledVector(_i,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function Uo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var st=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ne.workingColorSpace){if(t=Lc(t,1),e=wt(e,0,1),n=wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Uo(o,r,t+1/3),this.g=Uo(o,r,t),this.b=Uo(o,r,t-1/3)}return Ne.colorSpaceToWorking(this,i),this}setStyle(t,e=xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let n=Pl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pn(t.r),this.g=pn(t.g),this.b=pn(t.b),this}copyLinearToSRGB(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return Ne.workingToColorSpace(de.copy(this),t),Math.round(wt(de.r*255,0,255))*65536+Math.round(wt(de.g*255,0,255))*256+Math.round(wt(de.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(de.copy(this),e);let n=de.r,i=de.g,r=de.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(de.copy(this),e),t.r=de.r,t.g=de.g,t.b=de.b,t}getStyle(t=xe){Ne.workingToColorSpace(de.copy(this),t);let e=de.r,n=de.g,i=de.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(Zs);let n=xo(Cn.h,Zs.h,e),i=xo(Cn.s,Zs.s,e),r=xo(Cn.l,Zs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},de=new st;st.NAMES=Pl;var Wc=0,Fn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Go,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=Xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ea,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Go&&(n.blending=this.blending),this.side!==mr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==Xo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ea&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ve=class extends Fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pe,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Qt=new I,$s=new Y,Gc=0,kt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=na,this.updateRanges=[],this.gpuType=Ea,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$s.fromBufferAttribute(this,e),$s.applyMatrix3(t),this.setXY(e,$s.x,$s.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qt.fromBufferAttribute(this,e),Qt.applyMatrix3(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qt.fromBufferAttribute(this,e),Qt.applyMatrix4(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qt.fromBufferAttribute(this,e),Qt.applyNormalMatrix(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qt.fromBufferAttribute(this,e),Qt.transformDirection(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ji(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==na&&(t.usage=this.usage),t}};var br=class extends kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Mr=class extends kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var lt=class extends kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xc=0,ke=new Ut,ko=new ne,bi=new I,Ce=new je,ns=new je,ae=new I,xt=class s extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xc++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Il(t)?Mr:br)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ke.makeRotationFromQuaternion(t),this.applyMatrix4(ke),this}rotateX(t){return ke.makeRotationX(t),this.applyMatrix4(ke),this}rotateY(t){return ke.makeRotationY(t),this.applyMatrix4(ke),this}rotateZ(t){return ke.makeRotationZ(t),this.applyMatrix4(ke),this}translate(t,e,n){return ke.makeTranslation(t,e,n),this.applyMatrix4(ke),this}scale(t,e,n){return ke.makeScale(t,e,n),this.applyMatrix4(ke),this}lookAt(t){return ko.lookAt(t),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ce.setFromBufferAttribute(r),this.morphTargetsRelative?(ae.addVectors(this.boundingBox.min,Ce.min),this.boundingBox.expandByPoint(ae),ae.addVectors(this.boundingBox.max,Ce.max),this.boundingBox.expandByPoint(ae)):(this.boundingBox.expandByPoint(Ce.min),this.boundingBox.expandByPoint(Ce.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Ce.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ns.setFromBufferAttribute(a),this.morphTargetsRelative?(ae.addVectors(Ce.min,ns.min),Ce.expandByPoint(ae),ae.addVectors(Ce.max,ns.max),Ce.expandByPoint(ae)):(Ce.expandByPoint(ns.min),Ce.expandByPoint(ns.max))}Ce.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ae.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ae));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ae.fromBufferAttribute(a,l),c&&(bi.fromBufferAttribute(t,l),ae.add(bi)),i=Math.max(i,n.distanceToSquared(ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new I,c[T]=new I;let l=new I,h=new I,u=new I,d=new Y,f=new Y,p=new Y,m=new I,g=new I;function v(T,S,E){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,E),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,E),h.sub(l),u.sub(l),f.sub(d),p.sub(d);let A=1/(f.x*p.y-p.x*f.y);isFinite(A)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(A),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(A),a[T].add(m),a[S].add(m),a[E].add(m),c[T].add(g),c[S].add(g),c[E].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,S=M.length;T<S;++T){let E=M[T],A=E.start,C=E.count;for(let P=A,L=A+C;P<L;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let x=new I,y=new I,w=new I,_=new I;function b(T){w.fromBufferAttribute(i,T),_.copy(w);let S=a[T];x.copy(S),x.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(_,S);let A=y.dot(c[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,A)}for(let T=0,S=M.length;T<S;++T){let E=M[T],A=E.start,C=E.count;for(let P=A,L=A+C;P<L;P+=3)b(t.getX(P+0)),b(t.getX(P+1)),b(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ae.fromBufferAttribute(t,e),ae.normalize(),t.setXYZ(e,ae.x,ae.y,ae.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?f=c[m]*a.data.stride+a.offset:f=c[m]*h;for(let v=0;v<h;v++)d[p++]=l[f++]}return new kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ll=new Ut,$n=new Ei,Js=new Qe,cl=new I,Ks=new I,js=new I,Qs=new I,No=new I,tr=new I,hl=new I,er=new I,ut=class extends ne{constructor(t=new xt,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){tr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(No.fromBufferAttribute(u,t),o?tr.addScaledVector(No,h):tr.addScaledVector(No.sub(e),h))}e.add(tr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),$n.copy(t.ray).recast(t.near),!(Js.containsPoint($n.origin)===!1&&($n.intersectSphere(Js,cl)===null||$n.origin.distanceToSquared(cl)>(t.far-t.near)**2))&&(ll.copy(r).invert(),$n.copy(t.ray).applyMatrix4(ll),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],v=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,w=x;y<w;y+=3){let _=a.getX(y),b=a.getX(y+1),T=a.getX(y+2);i=nr(this,v,t,n,l,h,u,_,b,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,v=m;g<v;g+=3){let M=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);i=nr(this,o,t,n,l,h,u,M,x,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],v=o[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,w=x;y<w;y+=3){let _=y,b=y+1,T=y+2;i=nr(this,v,t,n,l,h,u,_,b,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let g=p,v=m;g<v;g+=3){let M=g,x=g+1,y=g+2;i=nr(this,o,t,n,l,h,u,M,x,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function qc(s,t,e,n,i,r,o,a){let c;if(t.side===Wr?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===mr,a),c===null)return null;er.copy(a),er.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(er);return l<e.near||l>e.far?null:{distance:l,point:er.clone(),object:s}}function nr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Ks),s.getVertexPosition(c,js),s.getVertexPosition(l,Qs);let h=qc(s,t,e,n,Ks,js,Qs,hl);if(h){let u=new I;Pn.getBarycoord(hl,Ks,js,Qs,u),i&&(h.uv=Pn.getInterpolatedAttribute(i,a,c,l,u,new Y)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,a,c,l,u,new Y)),o&&(h.normal=Pn.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};Pn.getNormal(Ks,js,Qs,d.normal),h.face=d,h.barycoord=u}return h}var ye=class s extends xt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function p(m,g,v,M,x,y,w,_,b,T,S){let E=y/b,A=w/T,C=y/2,P=w/2,L=_/2,F=b+1,D=T+1,N=0,O=0,G=new I;for(let nt=0;nt<D;nt++){let tt=nt*A-P;for(let K=0;K<F;K++){let It=K*E-C;G[m]=It*M,G[g]=tt*x,G[v]=L,l.push(G.x,G.y,G.z),G[m]=0,G[g]=0,G[v]=_>0?1:-1,h.push(G.x,G.y,G.z),u.push(K/b),u.push(1-nt/T),N+=1}}for(let nt=0;nt<T;nt++)for(let tt=0;tt<b;tt++){let K=d+tt+F*nt,It=d+tt+F*(nt+1),Nt=d+(tt+1)+F*(nt+1),zt=d+(tt+1)+F*nt;c.push(K,It,zt),c.push(It,Nt,zt),O+=6}a.addGroup(f,O,S),f+=O,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ta(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function _e(s){let t={};for(let e=0;e<s.length;e++){let n=Ta(s[e]);for(let i in n)t[i]=n[i]}return t}function Yc(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}var Zc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$c=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends Fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zc,this.fragmentShader=$c,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ta(t.uniforms),this.uniformsGroups=Yc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ds=class extends ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},In=new I,ul=new Y,fl=new Y,Un=class extends ds{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,ul,fl),e.subVectors(fl,ul)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(go*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Lt=class extends ne{constructor(){super(),this.isGroup=!0,this.type="Group"}};var tn=class extends ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pe,this.environmentIntensity=1,this.environmentRotation=new Pe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ti=class extends Ye{constructor(t=null,e=1,n=1,i,r,o,a,c,l=$o,h=$o,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class extends kt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mi=new Ut,dl=new Ut,ir=[],pl=new je,Jc=new Ut,is=new ut,ss=new Qe,kn=class extends ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Jc)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new je),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mi),pl.copy(t.boundingBox).applyMatrix4(Mi),this.boundingBox.union(pl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mi),ss.copy(t.boundingSphere).applyMatrix4(Mi),this.boundingSphere.union(ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(n),t.ray.intersectsSphere(ss)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Mi),dl.multiplyMatrices(n,Mi),is.matrixWorld=dl,is.raycast(t,ir);for(let o=0,a=ir.length;o<a;o++){let c=ir[o];c.instanceId=r,c.object=this,e.push(c)}ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ti(new Float32Array(i*this.count),i,this.count,Rl,Ea));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bo=new I,Kc=new I,jc=new bt,dn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Bo.subVectors(n,e).cross(Kc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Bo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jc.getNormalMatrix(t),i=this.coplanarPoint(Bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jn=new Qe,Qc=new Y(.5,.5),sr=new I,wr=class{constructor(t=new dn,e=new dn,n=new dn,i=new dn,r=new dn,o=new dn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],m=r[9],g=r[10],v=r[11],M=r[12],x=r[13],y=r[14],w=r[15];if(i[0].setComponents(l-o,f-h,v-p,w-M).normalize(),i[1].setComponents(l+o,f+h,v+p,w+M).normalize(),i[2].setComponents(l+a,f+u,v+m,w+x).normalize(),i[3].setComponents(l-a,f-u,v-m,w-x).normalize(),n)i[4].setComponents(c,d,g,y).normalize(),i[5].setComponents(l-c,f-d,v-g,w-y).normalize();else if(i[4].setComponents(l-c,f-d,v-g,w-y).normalize(),e===Ln)i[5].setComponents(l+c,f+d,v+g,w+y).normalize();else if(e===xr)i[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){Jn.center.set(0,0,0);let e=Qc.distanceTo(t.center);return Jn.radius=.7071067811865476+e,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(sr.x=i.normal.x>0?t.max.x:t.min.x,sr.y=i.normal.y>0?t.max.y:t.min.y,sr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(sr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ai=class extends Fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sr=new I,Er=new I,ml=new Ut,rs=new Ei,rr=new Qe,zo=new I,gl=new I,Tr=class extends ne{constructor(t=new xt,e=new Ai){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Sr.fromBufferAttribute(e,i-1),Er.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Sr.distanceTo(Er);t.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(i),rr.radius+=r,t.ray.intersectsSphere(rr)===!1)return;ml.copy(i).invert(),rs.copy(t.ray).applyMatrix4(ml);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,g=p-1;m<g;m+=l){let v=h.getX(m),M=h.getX(m+1),x=or(this,t,rs,c,v,M,m);x&&e.push(x)}if(this.isLineLoop){let m=h.getX(p-1),g=h.getX(f),v=or(this,t,rs,c,m,g,p-1);v&&e.push(v)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=f,g=p-1;m<g;m+=l){let v=or(this,t,rs,c,m,m+1,m);v&&e.push(v)}if(this.isLineLoop){let m=or(this,t,rs,c,p-1,f,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function or(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Sr.fromBufferAttribute(a,i),Er.fromBufferAttribute(a,r),e.distanceSqToSegment(Sr,Er,zo,gl)>n)return;zo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(zo);if(!(l<t.near||l>t.far))return{distance:l,point:gl.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var xl=new I,vl=new I,ti=class extends Tr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)xl.fromBufferAttribute(e,i),vl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xl.distanceTo(vl);t.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ar=class extends Fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yl=new Ut,oa=new Ei,ar=new Qe,lr=new I,vn=class extends ne{constructor(t=new xt,e=new Ar){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(i),ar.radius+=r,t.ray.intersectsSphere(ar)===!1)return;yl.copy(i).invert(),oa.copy(t.ray).applyMatrix4(yl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,m=f;p<m;p++){let g=l.getX(p);lr.fromBufferAttribute(u,g),_l(lr,g,c,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,m=f;p<m;p++)lr.fromBufferAttribute(u,p),_l(lr,p,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _l(s,t,e,n,i,r,o){let a=oa.distanceSqToPoint(s);if(a<e){let c=new I;oa.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ps=class extends Ye{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ms=class s extends xt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new I,h=new Y;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ot=class s extends xt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,m=[],g=n/2,v=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function M(){let y=new I,w=new I,_=0,b=(e-t)/n;for(let T=0;T<=r;T++){let S=[],E=T/r,A=E*(e-t)+t;for(let C=0;C<=i;C++){let P=C/i,L=P*c+a,F=Math.sin(L),D=Math.cos(L);w.x=A*F,w.y=-E*n+g,w.z=A*D,u.push(w.x,w.y,w.z),y.set(F,b,D).normalize(),d.push(y.x,y.y,y.z),f.push(P,1-E),S.push(p++)}m.push(S)}for(let T=0;T<i;T++)for(let S=0;S<r;S++){let E=m[S][T],A=m[S+1][T],C=m[S+1][T+1],P=m[S][T+1];(t>0||S!==0)&&(h.push(E,A,P),_+=3),(e>0||S!==r-1)&&(h.push(A,C,P),_+=3)}l.addGroup(v,_,0),v+=_}function x(y){let w=p,_=new Y,b=new I,T=0,S=y===!0?t:e,E=y===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;let A=p;for(let C=0;C<=i;C++){let L=C/i*c+a,F=Math.cos(L),D=Math.sin(L);b.x=S*D,b.y=g*E,b.z=S*F,u.push(b.x,b.y,b.z),d.push(0,E,0),_.x=F*.5+.5,_.y=D*.5*E+.5,f.push(_.x,_.y),p++}for(let C=0;C<i;C++){let P=w+C,L=A+C;y===!0?h.push(L,L+1,P):h.push(L+1,L,P),T+=3}l.addGroup(v,T,y===!0?1:2),v+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gs=class s extends Ot{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Le=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new Y:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,i=[],r=[],o=[],a=new I,c=new Ut;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(wt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(wt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ri=class extends Le{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Y){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rr=class extends Ri{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Aa(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var cr=new I,Oo=new Aa,Ho=new Aa,Vo=new Aa,Ci=class extends Le{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(cr.subVectors(i[0],i[1]).add(i[0]),l=cr);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(cr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=cr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),Oo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,m,g),Ho.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,m,g),Vo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,m,g)}else this.curveType==="catmullrom"&&(Oo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ho.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Vo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Oo.calc(c),Ho.calc(c),Vo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bl(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function th(s,t){let e=1-s;return e*e*t}function eh(s,t){return 2*(1-s)*s*t}function nh(s,t){return s*s*t}function as(s,t,e,n){return th(s,t)+eh(s,e)+nh(s,n)}function ih(s,t){let e=1-s;return e*e*e*t}function sh(s,t){let e=1-s;return 3*e*e*s*t}function rh(s,t){return 3*(1-s)*s*s*t}function oh(s,t){return s*s*s*t}function ls(s,t,e,n,i){return ih(s,t)+sh(s,e)+rh(s,n)+oh(s,i)}var xs=class extends Le{constructor(t=new Y,e=new Y,n=new Y,i=new Y){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Y){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ls(t,i.x,r.x,o.x,a.x),ls(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cr=class extends Le{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ls(t,i.x,r.x,o.x,a.x),ls(t,i.y,r.y,o.y,a.y),ls(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vs=class extends Le{constructor(t=new Y,e=new Y){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ir=class extends Le{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ys=class extends Le{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(as(t,i.x,r.x,o.x),as(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_s=class extends Le{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(as(t,i.x,r.x,o.x),as(t,i.y,r.y,o.y),as(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bs=class extends Le{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Y){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(bl(a,c.x,l.x,h.x,u.x),bl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Y().fromArray(i))}return this}},Pr=Object.freeze({__proto__:null,ArcCurve:Rr,CatmullRomCurve3:Ci,CubicBezierCurve:xs,CubicBezierCurve3:Cr,EllipseCurve:Ri,LineCurve:vs,LineCurve3:Ir,QuadraticBezierCurve:ys,QuadraticBezierCurve3:_s,SplineCurve:bs}),Lr=class extends Le{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Pr[i.type]().fromJSON(i))}return this}},ei=class extends Lr{constructor(t){super(),this.type="Path",this.currentPoint=new Y,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new vs(this.currentPoint.clone(),new Y(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ys(this.currentPoint.clone(),new Y(t,e),new Y(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new xs(this.currentPoint.clone(),new Y(t,e),new Y(n,i),new Y(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new bs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new Ri(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ii=class extends ei{constructor(t){super(t),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ei().fromJSON(i))}return this}};function ah(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Ll(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=fh(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ms(r,o,e,a,c,l,0),o}function Ll(s,t,e,n,i){let r;if(i===wh(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ml(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ml(o/n|0,s[o],s[o+1],r);return r&&Pi(r,r.next)&&(Ss(r),r=r.next),r}function ni(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Pi(e,e.next)||Gt(e.prev,e,e.next)===0)){if(Ss(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ms(s,t,e,n,i,r,o){if(!s)return;!o&&r&&xh(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?ch(s,n,i,r):lh(s)){t.push(c.i,s.i,l.i),Ss(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=hh(ni(s),t),Ms(s,t,e,n,i,r,2)):o===2&&uh(s,t,e,n,i,r):Ms(ni(s),t,e,n,i,r,1);break}}}function lh(s){let t=s.prev,e=s,n=s.next;if(Gt(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),d=Math.max(i,r,o),f=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&os(i,a,r,c,o,l,p.x,p.y)&&Gt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ch(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Gt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,c,l),p=Math.min(h,u,d),m=Math.max(a,c,l),g=Math.max(h,u,d),v=aa(f,p,t,e,n),M=aa(m,g,t,e,n),x=s.prevZ,y=s.nextZ;for(;x&&x.z>=v&&y&&y.z<=M;){if(x.x>=f&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&os(a,h,c,u,l,d,x.x,x.y)&&Gt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&os(a,h,c,u,l,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=v;){if(x.x>=f&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&os(a,h,c,u,l,d,x.x,x.y)&&Gt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&os(a,h,c,u,l,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function hh(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Pi(n,i)&&Fl(n,e,e.next,i)&&ws(n,i)&&ws(i,n)&&(t.push(n.i,e.i,i.i),Ss(e),Ss(e.next),e=s=i),e=e.next}while(e!==s);return ni(e)}function uh(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_h(o,a)){let c=Ul(o,a);o=ni(o,o.next),c=ni(c,c.next),Ms(o,t,e,n,i,r,0),Ms(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function fh(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Ll(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(yh(l))}i.sort(dh);for(let r=0;r<i.length;r++)e=ph(i[r],e);return e}function dh(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function ph(s,t){let e=mh(s,t);if(!e)return t;let n=Ul(e,s);return ni(n,n.next),ni(e,e.next)}function mh(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Pi(s,e))return e;do{if(Pi(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Dl(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);ws(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&gh(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function gh(s,t){return Gt(s.prev,s,t.prev)<0&&Gt(t.next,s,s.next)<0}function xh(s,t,e,n){let i=s;do i.z===0&&(i.z=aa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,vh(i)}function vh(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function aa(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function yh(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Dl(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function os(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Dl(s,t,e,n,i,r,o,a)}function _h(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!bh(s,t)&&(ws(s,t)&&ws(t,s)&&Mh(s,t)&&(Gt(s.prev,s,t.prev)||Gt(s,t.prev,t))||Pi(s,t)&&Gt(s.prev,s,s.next)>0&&Gt(t.prev,t,t.next)>0)}function Gt(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Pi(s,t){return s.x===t.x&&s.y===t.y}function Fl(s,t,e,n){let i=ur(Gt(s,t,e)),r=ur(Gt(s,t,n)),o=ur(Gt(e,n,s)),a=ur(Gt(e,n,t));return!!(i!==r&&o!==a||i===0&&hr(s,e,t)||r===0&&hr(s,n,t)||o===0&&hr(e,s,n)||a===0&&hr(e,t,n))}function hr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ur(s){return s>0?1:s<0?-1:0}function bh(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Fl(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ws(s,t){return Gt(s.prev,s,s.next)<0?Gt(s,t,s.next)>=0&&Gt(s,s.prev,t)>=0:Gt(s,t,s.prev)<0||Gt(s,s.next,t)<0}function Mh(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ul(s,t){let e=la(s.i,s.x,s.y),n=la(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ml(s,t,e,n){let i=la(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ss(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function la(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wh(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var ca=class{static triangulate(t,e,n=2){return ah(t,e,n)}},Qn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];wl(t),Sl(n,t);let o=t.length;e.forEach(wl);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Sl(n,e[c]);let a=ca.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function wl(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Sl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Es=class s extends xt{constructor(t=new Ii([new Y(.5,.5),new Y(-.5,.5),new Y(-.5,-.5),new Y(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new lt(i,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Sh,x,y=!1,w,_,b,T;v&&(x=v.getSpacedPoints(h),y=!0,d=!1,w=v.computeFrenetFrames(h,!1),_=new I,b=new I,T=new I),d||(g=0,f=0,p=0,m=0);let S=a.extractPoints(l),E=S.shape,A=S.holes;if(!Qn.isClockWise(E)){E=E.reverse();for(let q=0,j=A.length;q<j;q++){let et=A[q];Qn.isClockWise(et)&&(A[q]=et.reverse())}}function P(q){let et=10000000000000001e-36,at=q[0];for(let rt=1;rt<=q.length;rt++){let St=rt%q.length,pt=q[St],Dt=pt.x-at.x,Ft=pt.y-at.y,Vt=Dt*Dt+Ft*Ft,oe=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(at.x),Math.abs(at.y)),Ae=et*oe*oe;if(Vt<=Ae){q.splice(St,1),rt--;continue}at=pt}}P(E),A.forEach(P);let L=A.length,F=E;for(let q=0;q<L;q++){let j=A[q];E=E.concat(j)}function D(q,j,et){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(j,et)}let N=E.length;function O(q,j,et){let at,rt,St,pt=q.x-j.x,Dt=q.y-j.y,Ft=et.x-q.x,Vt=et.y-q.y,oe=pt*pt+Dt*Dt,Ae=pt*Vt-Dt*Ft;if(Math.abs(Ae)>Number.EPSILON){let jt=Math.sqrt(oe),Ke=Math.sqrt(Ft*Ft+Vt*Vt),on=j.x-Dt/jt,R=j.y+pt/jt,U=et.x-Vt/Ke,k=et.y+Ft/Ke,W=((U-on)*Vt-(k-R)*Ft)/(pt*Vt-Dt*Ft);at=on+pt*W-q.x,rt=R+Dt*W-q.y;let V=at*at+rt*rt;if(V<=2)return new Y(at,rt);St=Math.sqrt(V/2)}else{let jt=!1;pt>Number.EPSILON?Ft>Number.EPSILON&&(jt=!0):pt<-Number.EPSILON?Ft<-Number.EPSILON&&(jt=!0):Math.sign(Dt)===Math.sign(Vt)&&(jt=!0),jt?(at=-Dt,rt=pt,St=Math.sqrt(oe)):(at=pt,rt=Dt,St=Math.sqrt(oe/2))}return new Y(at/St,rt/St)}let G=[];for(let q=0,j=F.length,et=j-1,at=q+1;q<j;q++,et++,at++)et===j&&(et=0),at===j&&(at=0),G[q]=O(F[q],F[et],F[at]);let nt=[],tt,K=G.concat();for(let q=0,j=L;q<j;q++){let et=A[q];tt=[];for(let at=0,rt=et.length,St=rt-1,pt=at+1;at<rt;at++,St++,pt++)St===rt&&(St=0),pt===rt&&(pt=0),tt[at]=O(et[at],et[St],et[pt]);nt.push(tt),K=K.concat(tt)}let It;if(g===0)It=Qn.triangulateShape(F,A);else{let q=[],j=[];for(let et=0;et<g;et++){let at=et/g,rt=f*Math.cos(at*Math.PI/2),St=p*Math.sin(at*Math.PI/2)+m;for(let pt=0,Dt=F.length;pt<Dt;pt++){let Ft=D(F[pt],G[pt],St);re(Ft.x,Ft.y,-rt),at===0&&q.push(Ft)}for(let pt=0,Dt=L;pt<Dt;pt++){let Ft=A[pt];tt=nt[pt];let Vt=[];for(let oe=0,Ae=Ft.length;oe<Ae;oe++){let jt=D(Ft[oe],tt[oe],St);re(jt.x,jt.y,-rt),at===0&&Vt.push(jt)}at===0&&j.push(Vt)}}It=Qn.triangulateShape(q,j)}let Nt=It.length,zt=p+m;for(let q=0;q<N;q++){let j=d?D(E[q],K[q],zt):E[q];y?(b.copy(w.normals[0]).multiplyScalar(j.x),_.copy(w.binormals[0]).multiplyScalar(j.y),T.copy(x[0]).add(b).add(_),re(T.x,T.y,T.z)):re(j.x,j.y,0)}for(let q=1;q<=h;q++)for(let j=0;j<N;j++){let et=d?D(E[j],K[j],zt):E[j];y?(b.copy(w.normals[q]).multiplyScalar(et.x),_.copy(w.binormals[q]).multiplyScalar(et.y),T.copy(x[q]).add(b).add(_),re(T.x,T.y,T.z)):re(et.x,et.y,u/h*q)}for(let q=g-1;q>=0;q--){let j=q/g,et=f*Math.cos(j*Math.PI/2),at=p*Math.sin(j*Math.PI/2)+m;for(let rt=0,St=F.length;rt<St;rt++){let pt=D(F[rt],G[rt],at);re(pt.x,pt.y,u+et)}for(let rt=0,St=A.length;rt<St;rt++){let pt=A[rt];tt=nt[rt];for(let Dt=0,Ft=pt.length;Dt<Ft;Dt++){let Vt=D(pt[Dt],tt[Dt],at);y?re(Vt.x,Vt.y+x[h-1].y,x[h-1].x+et):re(Vt.x,Vt.y,u+et)}}}$t(),Q();function $t(){let q=i.length/3;if(d){let j=0,et=N*j;for(let at=0;at<Nt;at++){let rt=It[at];ge(rt[2]+et,rt[1]+et,rt[0]+et)}j=h+g*2,et=N*j;for(let at=0;at<Nt;at++){let rt=It[at];ge(rt[0]+et,rt[1]+et,rt[2]+et)}}else{for(let j=0;j<Nt;j++){let et=It[j];ge(et[2],et[1],et[0])}for(let j=0;j<Nt;j++){let et=It[j];ge(et[0]+N*h,et[1]+N*h,et[2]+N*h)}}n.addGroup(q,i.length/3-q,0)}function Q(){let q=i.length/3,j=0;Kt(F,j),j+=F.length;for(let et=0,at=A.length;et<at;et++){let rt=A[et];Kt(rt,j),j+=rt.length}n.addGroup(q,i.length/3-q,1)}function Kt(q,j){let et=q.length;for(;--et>=0;){let at=et,rt=et-1;rt<0&&(rt=q.length-1);for(let St=0,pt=h+g*2;St<pt;St++){let Dt=N*St,Ft=N*(St+1),Vt=j+at+Dt,oe=j+rt+Dt,Ae=j+rt+Ft,jt=j+at+Ft;wn(Vt,oe,Ae,jt)}}}function re(q,j,et){c.push(q),c.push(j),c.push(et)}function ge(q,j,et){le(q),le(j),le(et);let at=i.length/3,rt=M.generateTopUV(n,i,at-3,at-2,at-1);he(rt[0]),he(rt[1]),he(rt[2])}function wn(q,j,et,at){le(q),le(j),le(at),le(j),le(et),le(at);let rt=i.length/3,St=M.generateSideWallUV(n,i,rt-6,rt-3,rt-2,rt-1);he(St[0]),he(St[1]),he(St[3]),he(St[1]),he(St[2]),he(St[3])}function le(q){i.push(c[q*3+0]),i.push(c[q*3+1]),i.push(c[q*3+2])}function he(q){r.push(q.x),r.push(q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Eh(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Pr[i.type]().fromJSON(i)),new s(n,t.options)}},Sh={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new Y(r,o),new Y(a,c),new Y(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],m=t[r*3],g=t[r*3+1],v=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Y(o,1-c),new Y(l,1-u),new Y(d,1-p),new Y(m,1-v)]:[new Y(a,1-c),new Y(h,1-u),new Y(f,1-p),new Y(g,1-v)]}};function Eh(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ii=class s extends xt{constructor(t=[new Y(0,-.5),new Y(.5,0),new Y(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=wt(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new I,d=new Y,f=new I,p=new I,m=new I,g=0,v=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,v=t[M+1].y-t[M].y,f.x=v*1,f.y=-g,f.z=v*0,m.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:g=t[M+1].x-t[M].x,v=t[M+1].y-t[M].y,f.x=v*1,f.y=-g,f.z=v*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),c.push(f.x,f.y,f.z),m.copy(p)}for(let M=0;M<=e;M++){let x=n+M*h*i,y=Math.sin(x),w=Math.cos(x);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*y,u.y=t[_].y,u.z=t[_].x*w,o.push(u.x,u.y,u.z),d.x=M/e,d.y=_/(t.length-1),a.push(d.x,d.y);let b=c[3*_+0]*y,T=c[3*_+1],S=c[3*_+0]*w;l.push(b,T,S)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){let y=x+M*t.length,w=y,_=y+t.length,b=y+t.length+1,T=y+1;r.push(w,_,T),r.push(b,T,_)}this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("uv",new lt(a,2)),this.setAttribute("normal",new lt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var te=class s extends xt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],p=[],m=[],g=[];for(let v=0;v<h;v++){let M=v*d-o;for(let x=0;x<l;x++){let y=x*u-r;p.push(y,-M,0),m.push(0,0,1),g.push(x/a),g.push(1-v/c)}}for(let v=0;v<c;v++)for(let M=0;M<a;M++){let x=M+l*v,y=M+l*(v+1),w=M+1+l*(v+1),_=M+1+l*v;f.push(x,y,_),f.push(y,w,_)}this.setIndex(f),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(m,3)),this.setAttribute("uv",new lt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ze=class s extends xt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,d=new I,f=[],p=[],m=[],g=[];for(let v=0;v<=n;v++){let M=[],x=v/n,y=0;v===0&&o===0?y=.5/e:v===n&&c===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let _=w/e;u.x=-t*Math.cos(i+_*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+_*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),g.push(_+y,1-x),M.push(l++)}h.push(M)}for(let v=0;v<n;v++)for(let M=0;M<e;M++){let x=h[v][M+1],y=h[v][M],w=h[v+1][M],_=h[v+1][M+1];(v!==0||o>0)&&f.push(x,y,_),(v!==n-1||c<Math.PI)&&f.push(y,w,_)}this.setIndex(f),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(m,3)),this.setAttribute("uv",new lt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ze=class s extends xt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let m=p/i*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(m),u.y=(t+e*Math.cos(g))*Math.sin(m),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let m=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,v=(i+1)*(f-1)+p,M=(i+1)*f+p;o.push(m,g,M),o.push(g,v,M)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ts=class s extends xt{constructor(t=new _s(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,l=new Y,h=new I,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function m(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),M(),v()}function g(x){h=t.getPointAt(x/e,h);let y=o.normals[x],w=o.binormals[x];for(let _=0;_<=i;_++){let b=_/i*Math.PI*2,T=Math.sin(b),S=-Math.cos(b);c.x=S*y.x+T*w.x,c.y=S*y.y+T*w.y,c.z=S*y.z+T*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function v(){for(let x=1;x<=e;x++)for(let y=1;y<=i;y++){let w=(i+1)*(x-1)+(y-1),_=(i+1)*x+(y-1),b=(i+1)*x+y,T=(i+1)*(x-1)+y;p.push(w,_,T),p.push(_,b,T)}}function M(){for(let x=0;x<=e;x++)for(let y=0;y<=i;y++)l.x=x/e,l.y=y/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Pr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var vt=class extends Fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nn=class extends vt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Y(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function fr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Th(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var si=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dr=class extends si{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jo,endingEnd:Jo}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ko:r=t,a=2*e-n;break;case jo:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ko:o=t,c=2*n-e;break;case jo:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,v=-d*g+2*d*m-d*p,M=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,x=(-1-f)*g+(1.5+f)*m+.5*p,y=f*g-f*m;for(let w=0;w!==a;++w)r[w]=v*o[h+w]+M*o[l+w]+x*o[c+w]+y*o[u+w];return r}},Fr=class extends si{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ur=class extends si{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},De=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ur(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hs:e=this.InterpolantFactoryMethodDiscrete;break;case gr:e=this.InterpolantFactoryMethodLinear;break;case dr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hs;case this.InterpolantFactoryMethodLinear:return gr;case this.InterpolantFactoryMethodSmooth:return dr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Th(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===dr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[d+p]||m!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};De.prototype.ValueTypeName="";De.prototype.TimeBufferType=Float32Array;De.prototype.ValueBufferType=Float32Array;De.prototype.DefaultInterpolation=gr;var Bn=class extends De{constructor(t,e,n){super(t,e,n)}};Bn.prototype.ValueTypeName="bool";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=hs;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends De{constructor(t,e,n,i){super(t,e,n,i)}};kr.prototype.ValueTypeName="color";var Nr=class extends De{constructor(t,e,n,i){super(t,e,n,i)}};Nr.prototype.ValueTypeName="number";var Br=class extends si{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)gn.slerpFlat(r,0,o,l-a,o,l,c);return r}},As=class extends De{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Br(this.times,this.values,this.getValueSize(),t)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;var zn=class extends De{constructor(t,e,n){super(t,e,n)}};zn.prototype.ValueTypeName="string";zn.prototype.ValueBufferType=Array;zn.prototype.DefaultInterpolation=hs;zn.prototype.InterpolantFactoryMethodLinear=void 0;zn.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends De{constructor(t,e,n,i){super(t,e,n,i)}};zr.prototype.ValueTypeName="vector";var Or=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},kl=new Or,Hr=class{constructor(t){this.manager=t!==void 0?t:kl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs=class extends ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new st(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ri=class extends Rs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Wo=new Ut,El=new I,Tl=new I,ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y(512,512),this.mapType=Sa,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new Y(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;El.setFromMatrixPosition(t.matrixWorld),e.position.copy(El),Tl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tl),e.updateMatrixWorld(),Wo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Vr=class extends ds{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ua=class extends ha{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oi=class extends Rs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ne.DEFAULT_UP),this.updateMatrix(),this.target=new ne,this.shadow=new ua}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ra="\\[\\]\\.:\\/",Ah=new RegExp("["+Ra+"]","g"),Ca="[^"+Ra+"]",Rh="[^"+Ra.replace("\\.","")+"]",Ch=/((?:WC+[\/:])*)/.source.replace("WC",Ca),Ih=/(WCOD+)?/.source.replace("WCOD",Rh),Ph=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ca),Lh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ca),Dh=new RegExp("^"+Ch+Ih+Ph+Lh+"$"),Fh=["material","materials","bones","map"],fa=class{constructor(t,e,n){let i=n||Ht.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ht=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ah,"")}static parseTrackName(t){let e=Dh.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Fh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=fa;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fd=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Oh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hh=`#ifdef USE_ALPHAHASH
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
#endif`,Vh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qh=`#ifdef USE_AOMAP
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
#endif`,Yh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zh=`#ifdef USE_BATCHING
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
#endif`,$h=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qh=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,c0=`#define PI 3.141592653589793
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
} // validated`,h0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u0=`vec3 transformedNormal = objectNormal;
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
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",x0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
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
}`,R0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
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
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,B0=`struct PhysicalMaterial {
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
}`,z0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eu=`#ifdef USE_MORPHTARGETS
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
#endif`,nu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,su=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ru=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ou=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,au=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lu=`#ifdef USE_NORMALMAP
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
#endif`,cu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,du=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_u=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Su=`float getShadowMask() {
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
}`,Eu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tu=`#ifdef USE_SKINNING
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
#endif`,Au=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ru=`#ifdef USE_SKINNING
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
#endif`,Cu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Du=`#ifdef USE_TRANSMISSION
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
#endif`,Fu=`#ifdef USE_TRANSMISSION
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
#endif`,Uu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ou=`uniform sampler2D t2D;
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
}`,Hu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xu=`#include <common>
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
}`,qu=`#if DEPTH_PACKING == 3200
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
}`,Yu=`#define DISTANCE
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
}`,Zu=`#define DISTANCE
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
}`,$u=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ju=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ku=`uniform float scale;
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
}`,ju=`uniform vec3 diffuse;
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
}`,Qu=`#include <common>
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
}`,tf=`uniform vec3 diffuse;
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
}`,ef=`#define LAMBERT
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
}`,nf=`#define LAMBERT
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
}`,sf=`#define MATCAP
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
}`,rf=`#define MATCAP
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
}`,of=`#define NORMAL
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
}`,af=`#define NORMAL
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
}`,lf=`#define PHONG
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
}`,cf=`#define PHONG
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
}`,hf=`#define STANDARD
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
}`,uf=`#define STANDARD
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
}`,ff=`#define TOON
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
}`,df=`#define TOON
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
}`,pf=`uniform float size;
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
}`,mf=`uniform vec3 diffuse;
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
}`,gf=`#include <common>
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
}`,xf=`uniform vec3 color;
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
}`,vf=`uniform float rotation;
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
}`,yf=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Oh,alphahash_pars_fragment:Hh,alphamap_fragment:Vh,alphamap_pars_fragment:Wh,alphatest_fragment:Gh,alphatest_pars_fragment:Xh,aomap_fragment:qh,aomap_pars_fragment:Yh,batching_pars_vertex:Zh,batching_vertex:$h,begin_vertex:Jh,beginnormal_vertex:Kh,bsdfs:jh,iridescence_fragment:Qh,bumpmap_pars_fragment:t0,clipping_planes_fragment:e0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:o0,color_pars_vertex:a0,color_vertex:l0,common:c0,cube_uv_reflection_fragment:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:f0,displacementmap_vertex:d0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:x0,envmap_fragment:v0,envmap_common_pars_fragment:y0,envmap_pars_fragment:_0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:L0,envmap_vertex:M0,fog_vertex:w0,fog_pars_vertex:S0,fog_fragment:E0,fog_pars_fragment:T0,gradientmap_pars_fragment:A0,lightmap_pars_fragment:R0,lights_lambert_fragment:C0,lights_lambert_pars_fragment:I0,lights_pars_begin:P0,lights_toon_fragment:D0,lights_toon_pars_fragment:F0,lights_phong_fragment:U0,lights_phong_pars_fragment:k0,lights_physical_fragment:N0,lights_physical_pars_fragment:B0,lights_fragment_begin:z0,lights_fragment_maps:O0,lights_fragment_end:H0,logdepthbuf_fragment:V0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:Z0,map_particle_pars_fragment:$0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:K0,morphinstance_vertex:j0,morphcolor_vertex:Q0,morphnormal_vertex:tu,morphtarget_pars_vertex:eu,morphtarget_vertex:nu,normal_fragment_begin:iu,normal_fragment_maps:su,normal_pars_fragment:ru,normal_pars_vertex:ou,normal_vertex:au,normalmap_pars_fragment:lu,clearcoat_normal_fragment_begin:cu,clearcoat_normal_fragment_maps:hu,clearcoat_pars_fragment:uu,iridescence_pars_fragment:fu,opaque_fragment:du,packing:pu,premultiplied_alpha_fragment:mu,project_vertex:gu,dithering_fragment:xu,dithering_pars_fragment:vu,roughnessmap_fragment:yu,roughnessmap_pars_fragment:_u,shadowmap_pars_fragment:bu,shadowmap_pars_vertex:Mu,shadowmap_vertex:wu,shadowmask_pars_fragment:Su,skinbase_vertex:Eu,skinning_pars_vertex:Tu,skinning_vertex:Au,skinnormal_vertex:Ru,specularmap_fragment:Cu,specularmap_pars_fragment:Iu,tonemapping_fragment:Pu,tonemapping_pars_fragment:Lu,transmission_fragment:Du,transmission_pars_fragment:Fu,uv_pars_fragment:Uu,uv_pars_vertex:ku,uv_vertex:Nu,worldpos_vertex:Bu,background_vert:zu,background_frag:Ou,backgroundCube_vert:Hu,backgroundCube_frag:Vu,cube_vert:Wu,cube_frag:Gu,depth_vert:Xu,depth_frag:qu,distanceRGBA_vert:Yu,distanceRGBA_frag:Zu,equirect_vert:$u,equirect_frag:Ju,linedashed_vert:Ku,linedashed_frag:ju,meshbasic_vert:Qu,meshbasic_frag:tf,meshlambert_vert:ef,meshlambert_frag:nf,meshmatcap_vert:sf,meshmatcap_frag:rf,meshnormal_vert:of,meshnormal_frag:af,meshphong_vert:lf,meshphong_frag:cf,meshphysical_vert:hf,meshphysical_frag:uf,meshtoon_vert:ff,meshtoon_frag:df,points_vert:pf,points_frag:mf,shadow_vert:gf,shadow_frag:xf,sprite_vert:vf,sprite_frag:yf},it={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Nl={basic:{uniforms:_e([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:_e([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new st(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:_e([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:_e([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:_e([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new st(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:_e([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:_e([it.points,it.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:_e([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:_e([it.common,it.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:_e([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:_e([it.sprite,it.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:_e([it.common,it.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:_e([it.lights,it.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Nl.physical={uniforms:_e([Nl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var ai=(1+Math.sqrt(5))/2,Fi=1/ai,_x=[new I(-ai,Fi,0),new I(ai,Fi,0),new I(-Fi,0,ai),new I(Fi,0,ai),new I(0,ai,-Fi),new I(0,ai,Fi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];var bx=new Float32Array(16),Mx=new Float32Array(9),wx=new Float32Array(4);var Sx={[ma]:ga,[xa]:_a,[va]:ba,[cs]:ya,[ga]:ma,[_a]:xa,[ba]:va,[ya]:cs};var qr=class{constructor(t){this.domElement=t.canvas,this.shadowMap={},this.info={render:{},memory:{},autoReset:!0},this.capabilities={getMaxAnisotropy:()=>8,isWebGL2:!0,maxSamples:4},this.pr=1,this.toneMappingExposure=1,this.extensions={get:()=>null,has:()=>!1}}setPixelRatio(t){this.pr=t}getPixelRatio(){return this.pr}setSize(t,e){this.w=t,this.h=e}render(t,e){t.updateMatrixWorld(),e.updateMatrixWorld()}setRenderTarget(){}getRenderTarget(){return null}compile(){}clear(){}setClearColor(){}initTexture(){}getContext(){return{}}},Ui=class{fromScene(){return{texture:new Ye,dispose(){}}}fromCubemap(){return this.fromScene()}fromEquirectangular(){return this.fromScene()}compileCubemapShader(){}compileEquirectangularShader(){}dispose(){}};var pe=[{id:"yuseong",name:"\uC720\uC131",kind:"\uC804\uAE30 \uC2A4\uD3EC\uCE20 \uC138\uB2E8",say:"\uC18C\uB9AC \uC5C6\uC774 \uBC00\uC5B4\uBD99\uC774\uACE0, \uB0AE\uAC8C \uAE54\uB824 \uB3C8\uB2E4.",wall:"#0e4a4f",ink:"#ff6a3d",plate:"158\uD5C8 2021",ev:1,colors:["#c8431f","#d9dcd8","#10383d","#141619","#8a93a0"],flake:.6,body:{L:4.94,W:1.98,H:1.36,wb:2.92,fo:.92,R:.365,tw:.27,sill:.17,roofW:1.14,shoulder:.915,noseLow:.15,tailLow:.24,noseW:.74,tailW:.82,nose:.75,tail:.5,fendF:.055,fendR:.05,flareF:.035,flareR:.06,wasp:.965,crown:.02,rim:.77,gb:.94,top:[["n0",.5],["n0.1",.6],["n0.5",.72],["f0.1",.795],["f0.75",.885],["r-0.9",.905],["r0.1",.945],["r0.6",.93],["t-0.12",.89],["t0",.8]],roof:[["f0.42",.86],["f0.8",1.03],["f1.35",1.25],["f1.85",1.352],["f2.2",1.36],["r-0.35",1.3],["r0.25",1.13],["r0.72",.945]],plateFy:.3,plateRy:.42,plateF:.02},wheel:{t:"turbine",n:10,w:.15,c:3422268,cal:15317321,r:.34,m:.8},skin:{ws:"f1.42",rw:"r-0.25",roofGlass:1,flush:1,hood:"n0.32",dlo:[["f0.78",.935],["f1.42",1.235],["f1.95",1.29],["r-0.55",1.255],["r0.02",1.13],["r0.3",1],["r0.12",.965],["r-1",.925]],pillars:["f1.93"],doors:[[["f0.62",.86],["f0.6",.5],["f0.72",.24],["f1.9",.24],["f1.93",.6],["f1.93",.92]],[["f1.93",.6],["f1.95",.25],["r-0.62",.25],["r-0.42",.5],["r-0.2",.72],["r-0.12",.94]]],handles:[["f1.76",.79],["r-0.5",.815]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.17],[.5,.17],[.66,.24],[.6,.31],[-.1,.29]],...s.BLK),s.slats("front",[[-.1,.17],[.6,.17],[.6,.3],[-.1,.3]],0,5,"h","rgba(255,255,255,.10)"),s.fill("front",[[.71,.22],[.84,.25],[.86,.47],[.78,.45]],...s.BLK),s.fill("front",[[.32,.555],[.6,.585],[.99,.73],[.99,.645],[.7,.535],[.5,.515]],...s.GLASS),s.glow("front",[[.34,.55],[.6,.572],[.97,.7]],.012,"#00ff00",0,1),s.glow("front",[[.64,.548],[.72,.56],[.78,.6],[.7,.585]],.004,"#00ff00",1),s.line("front",[[0,.5],[.32,.52]],.007,"rgba(0,0,0,.55)")}),e("side",()=>{s.fill("side",s.Zs([["n0.05",.56],["n0.35",.655],["n0.62",.735],["n0.5",.64],["n0.2",.545]]),...s.GLASS),s.glow("side",s.Zs([["n0.08",.6],["n0.35",.68],["n0.6",.728]]),.011,"#00ff00",0,1),s.glow("side",s.Zs([["n0.62",.733],["n0.9",.77]]),.006,"#0000ff",0),s.fill("side",s.Zs([["f0.52",.32],["f0.6",.7],["f0.55",.72],["f0.44",.4]]),...s.BLK),s.glow("side",s.Zs([["t-0.55",.875],["t-0.2",.85],["t0",.79]]),.014,"#ff0000",0,1),s.fill("side",s.Zs([["r0.55",.17],["t0.1",.2],["t0.1",.42],["r0.7",.32]]),...s.BLK)}),e("back",()=>{s.fill("back",[[-.1,.735],[.5,.745],[.96,.83],[.98,.78],[.55,.695],[-.1,.68]],...s.GLASS),s.glow("back",[[-.1,.708],[.3,.712],[.6,.735],[.99,.808]],.015,"#ff0000",0,1),s.glow("back",[[.72,.74],[.98,.79]],.012,"#ff00ff",0),s.fill("back",[[-.1,.24],[.8,.24],[.86,.36],[.6,.5],[-.1,.5]],...s.BLK);for(let n=0;n<5;n++)s.line("back",[[.1+n*.13,.24],[.09+n*.115,.34]],.012,"#26282b",[0,.5,.2])}),e("top",()=>{s.fill("top",s.Zs([["n0.3",.56],["n0.62",.7],["n0.85",.82],["n0.7",.86],["n0.3",.7]]),...s.GLASS),s.glow("top",s.Zs([["n0.25",.6],["n0.6",.76],["n0.8",.84]]),.012,"#00ff00",0,1),s.line("top",s.Zs([["f0.35",.3],["n0.5",.22]]),.01,"rgba(0,0,0,.25)")})}},extra:(s,t)=>[...t.mirrors(s,.965,s.zf+.93,.2,.115),{g:t.rbox(1.2,.02,.16,.008,0,.955,s.zT-.1,.12),m:"black"}]},{id:"solgae",name:"\uC194\uAC1C",kind:"\uC2A4\uD3EC\uCE20 \uC138\uB2E8",say:"\uB4B7\uBC14\uD034\uAC00 \uBC00\uACE0 \uC55E\uCF54\uAC00 \uBA3C\uC800 \uB3C8\uB2E4. \uC9C1\uB82C 6\uAE30\uD1B5.",wall:"#6d1f2b",ink:"#f3e4cf",plate:"37\uB098 6060",colors:["#5c1420","#22303f","#c9ccca","#17181a","#a5793b"],flake:.55,body:{L:4.8,W:1.88,H:1.42,wb:2.88,fo:.8,R:.345,tw:.25,sill:.17,roofW:1.12,shoulder:.93,noseLow:.16,tailLow:.24,noseW:.84,tailW:.87,nose:.42,tail:.4,fendF:.02,fendR:.03,flareF:.03,flareR:.045,crown:.045,rim:.76,mid:.99,top:[["n0",.6],["n0.06",.7],["n0.3",.8],["f0.2",.905],["f1",.985],["f1.4",.965],["r-0.6",.985],["r0.3",1.035],["t-0.2",1.03],["t-0.04",.99],["t0",.9]],roof:[["f0.98",.99],["f1.2",1.13],["f1.62",1.365],["f2",1.418],["f2.45",1.41],["r0.0",1.3],["r0.62",1.045]],plateFy:.4,plateRy:.6},wheel:{t:"twin",n:5,w:.13,c:10330790,cal:2379919},skin:{ws:"f1.64",rw:"r-0.12",trim:"black",hood:"n0.2",dlo:[["f1.02",1],["f1.6",1.3],["f2.1",1.36],["r-0.4",1.335],["r0.02",1.21],["r0.26",1.08],["r0.16",1.045],["r-0.7",1.015]],pillars:["f2.12"],doors:[[["f0.84",.95],["f0.76",.55],["f0.84",.26],["f2.0",.24],["f2.1",.6],["f2.12",1]],[["f2.12",.6],["f2.12",.25],["r-0.5",.25],["r-0.38",.6],["r-0.12",.8],["r0.0",1.02]]],handles:[["f1.92",.87],["r-0.36",.885]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.52],[.18,.55],[.56,.64],[.6,.71],[.4,.745],[-.1,.72]],...s.BLK),s.slats("front",[[-.1,.5],[.6,.6],[.6,.74],[-.1,.74]],0,16,"d","rgba(255,255,255,.22)"),s.line("front",[[-.1,.515],[.18,.545],[.57,.635]],.01,...s.CHR),s.fill("front",[[-.1,.2],[.62,.2],[.7,.3],[.5,.35],[-.1,.34]],...s.BLK),s.fill("front",[[.72,.22],[.88,.25],[.86,.42],[.74,.36]],...s.BLK),s.fill("front",[[.6,.655],[.95,.76],[.95,.68],[.66,.605]],...s.GLASS),s.glow("front",[[.63,.648],[.9,.724]],.012,"#00ff00",0),s.glow("front",[[.67,.622],[.92,.69]],.012,"#00ff00",0)}),e("side",()=>{s.fill("side",s.Zs([["n0",.66],["n0.34",.76],["n0.46",.79],["n0.3",.7],["n0",.6]]),...s.GLASS),s.glow("side",s.Zs([["n0.02",.655],["n0.36",.755]]),.012,"#00ff00",0),s.line("side",s.Zs([["f0.4",.8],["f1.6",.835],["r0.2",.86],["t-0.1",.86]]),.02,"rgba(0,0,0,.10)"),s.fill("side",s.Zs([["f0.5",.62],["f0.62",.78],["f0.72",.79],["f0.6",.6]]),...s.BLK),s.fill("side",s.Zs([["t-0.34",.9],["t0",.92],["t0",.78],["t-0.2",.8]]),"#3a0508",[0,.1,0]),s.glow("side",s.Zs([["t-0.3",.885],["t0",.895]]),.02,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.42,.9],[.95,.93],[.95,.77],[.8,.75],[.76,.84],[.42,.85]],"#3a0508",[0,.1,0]),s.glow("back",[[.44,.878],[.9,.9],[.92,.79]],.022,"#ff0000",0),s.fill("back",[[-.1,.24],[.8,.24],[.78,.38],[-.1,.4]],...s.BLK);for(let n of[.5,.64])s.line("back",[[n,.31],[n+.001,.311]],.1,...s.CHR),s.line("back",[[n,.31],[n+.001,.311]],.078,"#050505",[0,.9,0])}),e("top",()=>{s.line("top",s.Zs([["f0.9",.42],["n0.3",.3]]),.012,"rgba(0,0,0,.2)"),s.fill("top",s.Zs([["n0.05",.66],["n0.4",.86],["n0.4",.95],["n0.0",.9]]),...s.GLASS),s.glow("top",s.Zs([["n0.08",.7],["n0.38",.88]]),.012,"#00ff00",0)})}},extra:(s,t)=>[...t.mirrors(s,1.045,s.zf+1.2,.2,.125),{g:t.rbox(1.3,.018,.1,.008,0,1.05,s.zT-.08,.2),m:"black"}]},{id:"gureum",name:"\uAD6C\uB984",kind:"\uB300\uD615 \uC138\uB2E8",say:"\uB178\uBA74\uC774 \uC0AC\uB77C\uC9C4\uB2E4. \uC11C\uB450\uB974\uC9C0 \uC54A\uB294 8\uAE30\uD1B5.",wall:"#d9cdb8",ink:"#24303f",plate:"01\uAC00 1000",colors:["#18222f","#ded6c6","#3b2d28","#0f1011","#6d7f86"],flake:.35,body:{L:5.34,W:1.96,H:1.51,wb:3.24,fo:.88,R:.37,tw:.255,sill:.19,roofW:1.18,shoulder:.945,noseLow:.19,tailLow:.26,noseW:.86,tailW:.86,nose:.38,tail:.5,planExp:2.9,flareF:.012,flareR:.02,crown:.05,rim:.77,mid:.995,top:[["n0",.74],["n0.05",.86],["n0.24",.92],["f0.4",1],["f1.1",1.055],["f1.6",1.03],["r-0.6",1.04],["r0.4",1.065],["t-0.3",1.02],["t-0.05",.95],["t0",.84]],roof:[["f1.06",1.06],["f1.3",1.2],["f1.76",1.455],["f2.2",1.508],["f2.9",1.5],["r0.05",1.4],["r0.6",1.17],["r0.8",1.07]],plateFy:.36,plateRy:.52},wheel:{t:"dish",n:16,w:.1,c:13225424,r:.16,deep:.9},skin:{ws:"f1.8",rw:"r-0.1",trim:"chrome",hood:"n0.16",dlo:[["f1.12",1.075],["f1.72",1.39],["f2.3",1.445],["r-0.5",1.425],["r0.08",1.29],["r0.36",1.13],["r0.22",1.1],["r-1",1.075]],pillars:["f2.32"],doors:[[["f0.9",1],["f0.84",.55],["f0.92",.27],["f2.3",.26],["f2.32",.6],["f2.32",1.05]],[["f2.32",.6],["f2.32",.27],["r-0.52",.27],["r-0.4",.6],["r-0.12",.85],["r0.04",1.08]]],handles:[["f2.12",.91],["r-0.4",.92]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.42],[.44,.42],[.5,.5],[.48,.84],[-.1,.85]],...s.CHR);for(let n=0;n<6;n++){let i=n*.08+.004,r=n%2?0:.012,o=n%2?.012:0;s.fill("front",[[i-.004,.44+r],[i+.076,.44+o],[i+.076,.83-o],[i-.004,.83-r]],n%2?"#4a4036":"#8b7760",[0,.32,.85]);for(let a=1;a<4;a++)s.line("front",[[i,.44+a*.1+r*(1-a/2)],[i+.074,.44+a*.1+o*(1-a/2)]],.004,"rgba(0,0,0,.5)")}s.fill("front",[[.58,.66],[.92,.68],[.92,.83],[.6,.8]],...s.GLASS,0);for(let n=0;n<3;n++)s.glow("front",[[.63+n*.1,.69+n*.004],[.7+n*.1,.693+n*.004],[.7+n*.1,.785+n*.006],[.63+n*.1,.78+n*.006]],0,n===1?"#00b000":"#00ff00",1);s.fill("front",[[-.1,.22],[.8,.22],[.84,.29],[-.1,.31]],...s.BLK),s.line("front",[[.54,.26],[.86,.27]],.012,...s.CHR)}),e("side",()=>{s.fill("side",s.Zs([["n0",.68],["n0.3",.7],["n0.3",.84],["n0",.82]]),...s.GLASS),s.glow("side",s.Zs([["n0.1",.71],["n0.22",.715],["n0.22",.8],["n0.1",.79]]),0,"#00ff00",1),s.line("side",s.Zs([["f0.6",.33],["r-0.55",.33]]),.018,...s.CHR),s.line("side",s.Zs([["n0.4",.86],["f1",.93],["r-0.4",.955],["t-0.3",.93]]),.007,"rgba(255,255,255,.55)",[.6,.25,.5]),s.fill("side",s.Zs([["t-0.2",.93],["t0",.92],["t0",.66],["t-0.12",.66]]),"#3a0508",[0,.1,0]),s.glow("side",s.Zs([["t-0.12",.89],["t-0.06",.69]]),.02,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.66,.92],[.96,.92],[.96,.64],[.76,.64],[.72,.78]],"#3a0508",[0,.1,0]);for(let n=0;n<3;n++)s.glow("back",[[.75+n*.07,.89],[.8+n*.05,.67]],.02,"#ff0000",0);s.line("back",[[-.1,.8],[.68,.8]],.014,...s.CHR),s.fill("back",[[-.1,.26],[.86,.26],[.84,.35],[-.1,.37]],...s.BLK),s.fill("back",[[.52,.285],[.78,.285],[.76,.335],[.54,.335]],...s.CHR)}),e("top",()=>{s.line("top",s.Zs([["f1",0],["n0.2",0]]),.02,"rgba(0,0,0,.18)"),s.fill("top",s.Zs([["f1.86",0],["f1.86",.42],["f2.7",.42],["f2.7",0]]),...s.GLASS)})}},extra:(s,t)=>[...t.mirrors(s,1.115,s.zf+1.32,.215,.14)]},{id:"dambi",name:"\uB2F4\uBE44",kind:"\uC5D4\uC9C4\uC774 \uB4A4\uC5D0 \uC788\uB294 \uC2A4\uD3EC\uCE20\uCE74",say:"\uB4F1 \uB4A4\uC5D0\uC11C \uC6B8\uACE0, \uB4A4\uAFC8\uCE58\uB85C \uB3C8\uB2E4. \uC218\uD3C9\uB300\uD5A5 6\uAE30\uD1B5.",wall:"#c9a227",ink:"#1b1a17",plate:"88\uB2E4 4319",colors:["#d39a13","#e6e3da","#5b2a1e","#20242a","#4f6b58"],flake:.15,body:{L:4.3,W:1.86,H:1.26,wb:2.44,fo:.92,R:.34,tw:.27,sill:.15,roofW:1.08,shoulder:.9,noseLow:.14,tailLow:.24,noseW:.72,tailW:.92,nose:.6,tail:.22,fendF:.05,fendR:.07,flareF:.05,flareR:.085,wasp:.955,crown:.02,rim:.74,gb:.93,roofW2:1,top:[["n0",.46],["n0.08",.56],["n0.45",.66],["f0.1",.76],["f0.7",.855],["f1.1",.85],["r-0.5",.9],["r0.2",.925],["t-0.1",.9],["t0",.83]],roof:[["f0.62",.86],["f0.9",1.03],["f1.24",1.215],["f1.6",1.258],["f2.0",1.235],["r0.1",1.1],["r0.62",.98],["t-0.16",.925]],plateFy:.3,plateRy:.42},wheel:{t:"taper",n:6,w:.16,c:9274217,cal:1842204,r:.35},skin:{ws:"f1.28",rw:"f2.2",noRear:1,trim:"black",hood:"n0.3",dlo:[["f0.7",.885],["f1.2",1.15],["f1.66",1.2],["r-0.5",1.165],["r-0.12",1],["r-0.3",.945]],pillars:[],doors:[[["f0.62",.82],["f0.58",.5],["f0.7",.23],["r-0.62",.23],["r-0.5",.5],["r-0.46",.94]]],handles:[["r-0.66",.82]],draw(s,t,e){e("front",()=>{s.fill("front",[[.44,.5],[.88,.57],[.9,.52],[.48,.455]],...s.GLASS),s.glow("front",[[.47,.482],[.6,.502]],.024,"#00ff00",0),s.glow("front",[[.68,.514],[.82,.536]],.024,"#00ff00",0),s.fill("front",[[-.1,.16],[.4,.16],[.46,.27],[-.1,.27]],...s.BLK),s.fill("front",[[.54,.17],[.84,.19],[.84,.34],[.6,.3]],...s.BLK),s.slats("front",[[.54,.17],[.84,.19],[.84,.34],[.6,.3]],0,5,"h","rgba(255,255,255,.12)")}),e("side",()=>{s.fill("side",s.Zs([["n0.1",.525],["n0.5",.61],["n0.52",.57],["n0.1",.47]]),...s.GLASS),s.glow("side",s.Zs([["n0.16",.52],["n0.42",.575]]),.018,"#00ff00",0),s.fill("side",s.Zs([["r-0.5",.56],["r-0.44",.86],["r-0.3",.88],["r-0.38",.62]]),...s.BLK);for(let n=0;n<5;n++)s.line("side",s.Zs([[`r${-.06+n*.09}`,.985-n*.012],[`r${0+n*.09}`,.945-n*.008]]),.02,"#0b0b0b",[0,.6,0]);s.glow("side",s.Zs([["t-0.16",.78],["t0",.77]]),.02,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.63],[.98,.63],[.98,.82],[-.1,.84]],...s.BLK),s.slats("back",[[-.1,.63],[.6,.63],[.6,.82],[-.1,.84]],0,9,"h","rgba(255,255,255,.2)"),s.glow("back",[[.62,.68],[.95,.68],[.95,.78],[.62,.78]],0,"#500000",1),s.glow("back",[[.64,.705],[.93,.705]],.016,"#ff0000",0),s.glow("back",[[.64,.75],[.93,.75]],.016,"#ff0000",0),s.fill("back",[[-.1,.24],[.84,.24],[.8,.36],[-.1,.36]],...s.BLK);for(let n of[.08,.22])s.line("back",[[n,.3],[n+.001,.3]],.12,...s.CHR),s.line("back",[[n,.3],[n+.001,.3]],.09,"#050505",[0,.9,0])}),e("top",()=>{s.fill("top",s.Zs([["f2.2",-.1],["f2.2",.42],["t-0.2",.52],["t-0.2",-.1]]),...s.BLK);for(let n=0;n<9;n++)s.line("top",s.Zs([[`f${2.3+n*.125}`,0],[`f${2.3+n*.125}`,.4+n*.01]]),.045,"#3a3c3f",[0,.45,.4]);s.fill("top",s.Zs([["n0.22",.5],["n0.55",.82],["n0.5",.88],["n0.18",.6]]),...s.GLASS),s.glow("top",s.Zs([["n0.24",.56],["n0.46",.78]]),.02,"#00ff00",0)})}},extra:(s,t)=>[...t.mirrors(s,.93,s.zf+.84,.18,.115),{g:t.rbox(1.44,.022,.2,.01,0,1,s.zT-.1,.1),m:"paint"},{g:t.rbox(.03,.12,.1,.01,-.5,.94,s.zT-.1),m:"black"},{g:t.rbox(.03,.12,.1,.01,.5,.94,s.zT-.1),m:"black"}]},{id:"salk",name:"\uC0B4\uCFA1\uC774",kind:"\uB124\uBC14\uD034\uAD74\uB9BC \uC65C\uAC74",say:"\uC816\uC740 \uAE38\uB3C4 \uB208\uAE38\uB3C4 \uBC1C\uD1B1\uC744 \uBC15\uACE0 \uB098\uAC04\uB2E4. 5\uAE30\uD1B5 \uD130\uBCF4.",wall:"#5e6b2f",ink:"#efe9d6",plate:"53\uB77C 0405",colors:["#6f7276","#7d8a35","#e4e3df","#1b1d1f","#8b2f1e"],flake:.3,body:{L:4.62,W:1.93,H:1.46,wb:2.78,fo:.88,R:.345,tw:.26,sill:.17,roofW:1.2,shoulder:.93,noseLow:.15,tailLow:.23,noseW:.84,tailW:.9,nose:.42,tail:.3,fendF:.03,fendR:.02,flareF:.085,flareR:.095,wasp:.955,crown:.04,rim:.76,mid:1,top:[["n0",.62],["n0.05",.74],["n0.3",.84],["f0.3",.93],["f0.95",.99],["f1.4",.97],["r0.1",1.03],["t-0.06",1],["t0",.88]],roof:[["f0.92",1],["f1.15",1.15],["f1.55",1.38],["f2",1.448],["r-0.2",1.445],["r0.45",1.39],["r0.72",1.25],["t-0.1",1.03]],plateFy:.42,plateRy:.62},wheel:{t:"taper",n:7,w:.12,c:2829615,cal:12070940,r:.4,m:.7},skin:{ws:"f1.6",rw:"r0.42",trim:"black",hood:"n0.18",dlo:[["f0.98",1.015],["f1.52",1.32],["f2",1.39],["r-0.1",1.385],["r0.4",1.33],["r0.6",1.12],["r0.45",1.07],["r-0.6",1.04]],pillars:["f2.05","r0.06"],doors:[[["f0.82",.95],["f0.78",.55],["f0.86",.26],["f2.0",.25],["f2.05",.6],["f2.05",1.02]],[["f2.05",.6],["f2.06",.26],["r-0.5",.26],["r-0.4",.6],["r-0.1",.86],["r0.04",1.05]]],handles:[["f1.86",.885],["r-0.32",.9]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.36],[.52,.36],[.62,.52],[.5,.66],[-.1,.66]],...s.BLK),s.slats("front",[[-.1,.36],[.62,.36],[.62,.66],[-.1,.66]],0,9,"v","rgba(255,255,255,.13)"),s.line("front",[[-.1,.51],[.6,.51]],.05,"#fff",[1,.4,0]),s.fill("front",[[.7,.2],[.94,.23],[.94,.5],[.76,.44]],...s.BLK),s.fill("front",[[.62,.7],[.96,.77],[.96,.62],[.68,.59]],...s.GLASS);for(let n=0;n<3;n++)s.glow("front",[[.72+n*.075,.71+n*.012],[.69+n*.08,.625]],.015,"#00ff00",0);s.fill("front",[[-.1,.17],[.66,.17],[.66,.24],[-.1,.26]],...s.BLK)}),e("side",()=>{s.fill("side",s.Zs([["n0",.76],["n0.4",.81],["n0.38",.7],["n0",.62]]),...s.GLASS);for(let n=0;n<3;n++)s.glow("side",s.Zs([[`n${.12+n*.09}`,.755+n*.01],[`n${.08+n*.09}`,.665+n*.01]]),.014,"#00ff00",0);s.line("side",s.Zs([["f0.45",.36],["r-0.45",.42]]),.02,"rgba(0,0,0,.16)"),s.fill("side",s.Zs([["f0.42",.64],["f0.5",.74],["f0.74",.75],["f0.7",.66]]),...s.BLK),s.fill("side",s.Zs([["t-0.3",.95],["t0",.95],["t0",.82],["t-0.22",.84]]),"#3a0508",[0,.1,0]);for(let n=0;n<3;n++)s.glow("side",s.Zs([[`t${-.22+n*.08}`,.93],[`t${-.19+n*.08}`,.85]]),.016,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.4,.95],[.97,.96],[.97,.82],[.5,.83]],"#3a0508",[0,.1,0]);for(let n=0;n<5;n++)s.glow("back",[[.5+n*.1,.935],[.55+n*.1,.845]],.018,"#ff0000",0);s.fill("back",[[-.1,.23],[.84,.23],[.9,.36],[.7,.44],[-.1,.44]],...s.BLK);for(let n of[.52,.68])s.line("back",[[n,.32],[n+.001,.32]],.12,"#55585b",[0,.3,1]),s.line("back",[[n,.32],[n+.001,.32]],.09,"#050505",[0,.9,0])}),e("top",()=>{s.fill("top",s.Zs([["f0.2",0],["f0.2",.2],["f0.5",.26],["f0.5",0]]),...s.BLK),s.fill("top",s.Zs([["n0.1",.7],["n0.36",.9],["n0.3",1],["n0.0",.9]]),...s.GLASS)})}},extra:(s,t)=>[...t.mirrors(s,1.06,s.zf+1.14,.21,.135,"black"),{g:t.rbox(1.24,.03,.3,.014,0,1.415,s.zr+.62,.1),m:"paint"},...[-1,1].map(e=>({g:t.tube([[e*.56,1.45,s.zf+1.9],[e*.58,1.49,s.zf+2.1],[e*.58,1.49,s.zr+.1],[e*.56,1.43,s.zr+.35]],.014),m:"black"})),{g:t.rbox(.5,.05,.3,.02,0,.965,s.zf+.36,.09),m:"paint"}]},{id:"goyo",name:"\uACE0\uC694",kind:"\uC804\uAE30 \uC138\uB2E8",say:"\uACC4\uAE30\uD310\uB3C4 \uBC84\uD2BC\uB3C4 \uC5C6\uB2E4. \uBC14\uB78C \uC18C\uB9AC\uB9CC \uB0A8\uB294\uB2E4.",wall:"#e4e5e1",ink:"#3d4a4f",plate:"204\uD638 7788",ev:1,colors:["#e9e8e3","#aebdc4","#3e4a50","#d5b9a4","#17191b"],flake:.25,body:{L:4.7,W:1.87,H:1.44,wb:2.9,fo:.82,R:.345,tw:.24,sill:.17,roofW:1.14,shoulder:.93,noseLow:.18,tailLow:.26,noseW:.72,tailW:.8,nose:.75,tail:.6,planExp:2.2,flareF:.012,flareR:.018,crown:.045,rim:.75,top:[["n0",.56],["n0.08",.67],["n0.4",.79],["f0.2",.89],["f0.75",.965],["f1.4",.955],["r-0.2",1],["r0.5",1.03],["t-0.12",1],["t0",.9]],roof:[["f0.6",.955],["f0.95",1.13],["f1.45",1.355],["f1.95",1.438],["f2.4",1.43],["r-0.05",1.34],["r0.5",1.15],["t-0.22",1.01]],plateFy:.36,plateRy:.5},wheel:{t:"aero",n:6,w:.1,c:14474975,r:.45,m:.3},skin:{ws:"f1.5",rw:"r-0.1",roofGlass:1,flush:1,hood:"n0.34",dlo:[["f0.78",.99],["f1.4",1.27],["f1.95",1.37],["r-0.4",1.34],["r0.12",1.2],["r0.46",1.06],["r0.3",1.03],["r-0.8",.985]],pillars:["f1.98"],doors:[[["f0.72",.92],["f0.68",.55],["f0.78",.26],["f1.95",.25],["f1.98",.6],["f1.98",.98]],[["f1.98",.6],["f1.99",.26],["r-0.54",.26],["r-0.4",.56],["r-0.12",.82],["r-0.02",1]]],handles:[["f1.8",.86],["r-0.4",.875]],draw(s,t,e){e("front",()=>{s.fill("front",[[.42,.565],[.86,.6],[.86,.645],[.42,.61]],...s.GLASS,1),s.glow("front",[[.46,.588],[.82,.62]],.02,"#00ff00",0),s.fill("front",[[-.1,.19],[.62,.19],[.66,.25],[-.1,.27]],...s.BLK,0)}),e("side",()=>{s.fill("side",s.Zs([["n0.05",.61],["n0.36",.675],["n0.36",.72],["n0.05",.655]]),...s.GLASS,1),s.glow("side",s.Zs([["n0.1",.64],["n0.32",.69]]),.018,"#00ff00",0),s.glow("side",s.Zs([["t-0.36",.86],["t0",.855]]),.018,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.4,.83],[.95,.835],[.95,.88],[.4,.875]],"#2a0506",[0,.1,0],1),s.glow("back",[[.45,.853],[.94,.857]],.02,"#ff0000",0),s.fill("back",[[-.1,.26],[.7,.26],[.74,.34],[-.1,.36]],...s.BLK,0)}),e("top",()=>{s.fill("top",s.Zs([["n0.2",.5],["n0.6",.8],["n0.55",.86],["n0.16",.6]]),...s.GLASS,1),s.glow("top",s.Zs([["n0.24",.58],["n0.5",.78]]),.018,"#00ff00",0)})}},extra:(s,t)=>[...t.mirrors(s,1.03,s.zf+.98,.19,.11)]},{id:"dungji",name:"\uB465\uC9C0",kind:"\uAC00\uC871\uC6A9 \uD070 \uCC28",say:"\uB192\uC774 \uC549\uC544 \uBA40\uB9AC \uBCF8\uB2E4. \uBD80\uB4DC\uB7FD\uACE0 \uB4EC\uC9C1\uD558\uB2E4.",wall:"#8fa48a",ink:"#fbf6e9",plate:"312\uBB34 5512",colors:["#6f8474","#efeee9","#37474f","#8c5a3c","#1c1e20"],flake:.3,body:{L:4.92,W:1.95,H:1.75,wb:2.96,fo:.88,R:.375,tw:.25,sill:.25,roofW:1.34,shoulder:.95,noseLow:.24,tailLow:.32,noseW:.86,tailW:.9,nose:.42,tail:.3,planExp:2.9,flareF:.03,flareR:.035,crown:.055,crownR:.06,rim:.74,mid:1,top:[["n0",.82],["n0.05",.96],["n0.3",1.04],["f0.4",1.11],["f0.85",1.15],["f1.4",1.13],["r0.1",1.15],["t-0.05",1.13],["t0",1]],roof:[["f0.82",1.155],["f1.04",1.33],["f1.42",1.63],["f1.85",1.735],["r-0.4",1.75],["r0.5",1.71],["r0.8",1.62],["t-0.06",1.16]],plateFy:.5,plateRy:.86},wheel:{t:"spoke",n:5,w:.26,c:11186355,r:.3},skin:{ws:"f1.46",rw:"r0.68",trim:"chrome",clad:.1,hood:"n0.16",dlo:[["f0.9",1.18],["f1.36",1.55],["f1.8",1.665],["r-0.4",1.68],["r0.42",1.64],["r0.62",1.24],["r0.5",1.19]],pillars:["f1.98","r-0.02"],doors:[[["f0.74",1.1],["f0.7",.66],["f0.76",.36],["f1.95",.35],["f1.98",.7],["f1.98",1.17]],[["f1.98",.7],["f1.98",.36],["r-0.5",.36],["r-0.42",.7],["r-0.1",.94],["r-0.03",1.18]]],handles:[["f1.8",1.02],["r-0.34",1.03]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.62],[.5,.62],[.54,.68],[.54,.84],[.5,.88],[-.1,.88]],...s.BLK);for(let n=0;n<5;n++)for(let i=0;i<9;i++)s.line("front",[[.03+i*.06,.655+n*.048],[.05+i*.06,.655+n*.048]],.014,"#9aa0a3",[0,.25,.9]);for(let n of[.76])s.fill("front",[[.62,n-.09],[.92,n-.08],[.92,n+.11],[.62,n+.1]],...s.GLASS),s.glow("front",[[.66,n-.055],[.87,n-.05],[.87,n+.075],[.66,n+.07]],.016,"#001000",1),s.glow("front",[[.66,n-.055],[.87,n-.05],[.87,n+.075],[.66,n+.07],[.66,n-.055]],.016,"#00ff00",0),s.glow("front",[[.73,n],[.8,n+.003]],.05,"#00e000",0);s.fill("front",[[-.1,.26],[.88,.26],[.88,.4],[.6,.44],[-.1,.44]],...s.MAT)}),e("side",()=>{s.fill("side",s.Zs([["n0",.68],["n0.24",.7],["n0.24",.88],["n0",.87]]),...s.GLASS),s.fill("side",s.Zs([["t-0.2",1.08],["t0",1.08],["t0",.84],["t-0.2",.84]]),"#3a0508",[0,.1,0]),s.glow("side",s.Zs([["t-0.16",1.05],["t0",1.05]]),.014,"#ff0000",0),s.glow("side",s.Zs([["t-0.16",.87],["t0",.87]]),.014,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.62,1.08],[.97,1.08],[.97,.84],[.62,.84]],"#3a0508",[0,.1,0]),s.glow("back",[[.66,1.05],[.95,1.05],[.95,.87],[.66,.87],[.66,1.05]],.018,"#ff0000",0),s.fill("back",[[-.1,.32],[.9,.32],[.9,.48],[-.1,.5]],...s.MAT)})}},extra:(s,t)=>[...t.mirrors(s,1.24,s.zf+1.06,.225,.165),...[-1,1].map(e=>({g:t.tube([[e*.66,1.72,s.zf+1.75],[e*.67,1.785,s.zf+1.95],[e*.67,1.795,s.zr+.2],[e*.66,1.72,s.zr+.45]],.018),m:"chrome"}))]},{id:"bawi",name:"\uBC14\uC704",kind:"\uD5D8\uB85C\uC6A9 \uCC28",say:"\uAE38\uC774 \uB05D\uB098\uB294 \uB370\uC11C \uC2DC\uC791\uD55C\uB2E4. \uBB35\uC9C1\uD55C \uB514\uC824.",wall:"#b5652b",ink:"#1f1a15",plate:"71\uBCF4 8008",colors:["#b8643a","#cbb98f","#4a5a43","#e6e4dc","#23262a"],flake:0,body:{L:4.46,W:1.92,H:1.92,wb:2.68,fo:.72,R:.43,tw:.29,sill:.42,roofW:1.5,shoulder:.97,noseLow:.46,tailLow:.48,noseW:.93,tailW:.95,nose:.16,tail:.12,planExp:3,flareF:.02,flareR:.02,crown:.03,crownR:.03,rim:.6,mid:1,inset:-.04,top:[["n0",1],["n0.03",1.13],["n0.12",1.17],["f0.8",1.215],["f1.1",1.2],["r0",1.2],["t-0.02",1.2],["t0",1.1]],roof:[["f0.74",1.225],["f0.8",1.36],["f1.0",1.82],["f1.16",1.9],["r-0.4",1.92],["r0.5",1.9],["t-0.12",1.86],["t-0.02",1.22]],plateFy:.62,plateRy:.62},wheel:{t:"disc",n:8,w:.08,c:2763564,r:.5,m:.6},skin:{ws:"f1.02",rw:"t-0.13",trim:"black",clad:.09,hood:"n0.08",roofCol:["#ece8dc",[0,.4,0]],dlo:[["f0.92",1.24],["f1.06",1.76],["f1.2",1.82],["r0.62",1.82],["t-0.12",1.8],["t-0.12",1.26]],pillars:["f1.82","r-0.0"],doors:[[["f0.72",1.16],["f0.72",.6],["f0.8",.5],["f1.78",.5],["f1.82",.6],["f1.82",1.24]],[["f1.82",.6],["f1.86",.5],["r-0.52",.5],["r-0.44",.8],["r-0.06",1],["r-0.0",1.24]]],handles:[["f1.68",1.08],["r-0.2",1.08]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.8],[.9,.8],[.9,1.06],[-.1,1.06]],...s.MAT);for(let n of[.87,.93,.99])s.line("front",[[-.1,n],[.52,n]],.022,"#fff",[1,.5,0]);s.fill("front",[[.6,.83],[.86,.83],[.86,1.03],[.6,1.03]],...s.GLASS),s.glow("front",[[.63,.86],[.83,1]],.026,"#00ff00",0),s.glow("front",[[.83,.86],[.63,1]],.026,"#00ff00",0),s.fill("front",[[-.1,.46],[1,.46],[1,.72],[-.1,.74]],...s.MAT)}),e("side",()=>{s.line("side",s.Zs([["f0.5",1.12],["t-0.1",1.12]]),.012,"rgba(0,0,0,.35)"),s.fill("side",s.Zs([["f0.46",.94],["f0.66",.94],["f0.66",1.08],["f0.46",1.08]]),...s.MAT),s.glow("side",s.Zs([["t-0.08",1],["t-0.02",.88]]),.03,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.76,.82],[.93,.82],[.93,1.08],[.76,1.08]],"#3a0508",[0,.1,0]),s.glow("back",[[.79,.85],[.9,1.05]],.026,"#ff0000",0),s.glow("back",[[.9,.85],[.79,1.05]],.026,"#ff0000",0),s.fill("back",[[-.1,.48],[1,.48],[1,.72],[-.1,.72]],...s.MAT)}),e("top",()=>{s.fill("top",s.Zs([["f0.1",.1],["f0.1",.42],["f0.62",.42],["f0.62",.1]]),...s.MAT)})}},extra:(s,t)=>{let e=[...t.mirrors(s,1.36,s.zf+.98,.2,.2,"black",.03)],n=1.99,i=s.zf+1.2,r=s.zT-.16;for(let o of[-1,1])e.push({g:t.tube([[o*.68,n,i],[o*.68,n,(i+r)/2],[o*.68,n,r]],.018),m:"black"});for(let o=0;o<6;o++)e.push({g:t.rbox(1.36,.022,.05,.01,0,n,i+(r-i)*o/5),m:"black"});e.push({g:t.rbox(1.2,.075,.07,.02,0,2.03,i-.05),m:"black"});for(let o=0;o<6;o++)e.push({g:t.rbox(.15,.05,.02,.01,-.475+o*.19,2.03,i-.085),m:"chrome"});return e.push({g:t.rbox(1.86,.16,.16,.03,0,.6,s.zN-.03),m:"black"}),e.push({g:t.tube([[-.36,.6,s.zN-.12],[-.36,.98,s.zN-.1],[.36,.98,s.zN-.1],[.36,.6,s.zN-.12]],.024,30),m:"black"}),e}},{id:"beom",name:"\uBC94",kind:"\uC288\uD37C\uCE74",say:"\uAE68\uC6B0\uC9C0 \uB9D0 \uAC83. 9\uCC9C \uD68C\uC804\uAE4C\uC9C0 \uD3EC\uD6A8\uD558\uB294 10\uAE30\uD1B5.",wall:"#17130f",ink:"#f08a12",plate:"01\uD638 1010",colors:["#e07b0c","#efece4","#2c3a2e","#111214","#a11621"],flake:.25,body:{L:4.58,W:2.03,H:1.15,wb:2.68,fo:1.02,R:.355,tw:.31,sill:.13,roofW:.98,shoulder:.9,noseLow:.12,tailLow:.26,noseW:.8,tailW:.93,nose:.6,tail:.18,fendF:.055,fendR:.06,flareF:.03,flareR:.05,wasp:.94,crown:0,crownR:.03,rim:.78,gb:.9,top:[["n0",.3],["n0.06",.4],["n0.5",.56],["f0.0",.68],["f0.4",.77],["f0.9",.8],["r-0.6",.86],["r0.1",.9],["t-0.1",.86],["t0",.78]],roof:[["f0.24",.73],["f0.6",.89],["f1.12",1.1],["f1.5",1.146],["f1.85",1.12],["r-0.2",1.02],["r0.3",.94],["t-0.24",.89]],plateFy:.22,plateRy:.36},wheel:{t:"twin",n:5,w:.12,c:1842463,cal:15763986,r:.3},skin:{ws:"f1.16",rw:"f1.9",noRear:1,trim:"black",hood:"n0.3",dlo:[["f0.56",.83],["f1.08",1.04],["f1.5",1.085],["f1.86",1.05],["r-0.34",.92],["f1.7",.875]],pillars:[],doors:[[["f0.5",.78],["f0.52",.45],["f0.66",.2],["f1.7",.2],["f1.86",.5],["f1.8",.87]]],handles:[],draw(s,t,e){e("front",()=>{s.fill("front",[[.4,.13],[.95,.15],[.98,.36],[.62,.27]],...s.BLK),s.fill("front",[[-.1,.13],[.34,.13],[.3,.2],[-.1,.2]],...s.BLK);for(let n=0;n<3;n++)s.glow("front",[[.62+n*.1,.4+n*.03],[.74+n*.09,.39+n*.035]],.013,"#00ff00",0)}),e("side",()=>{s.fill("side",s.Zs([["f1.62",.3],["f1.72",.82],["r-0.36",.86],["r-0.44",.55],["r-0.6",.3]]),...s.BLK),s.slats("side",s.Zs([["f1.62",.3],["f1.72",.82],["r-0.36",.86],["r-0.44",.55],["r-0.6",.3]]),0,7,"d","rgba(255,255,255,.12)");for(let n=0;n<6;n++){let i=.62+n*.17;s.fill("side",s.Zs([[`f${i}`,.16],[`f${i+.06}`,.16],[`f${i+.14}`,.33-n%2*.05],[`f${i+.05}`,.27]]),...s.BLK)}s.fill("side",s.Zs([["n0.36",.46],["n0.86",.64],["n0.8",.55],["n0.45",.41]]),...s.GLASS);for(let n=0;n<3;n++)s.glow("side",s.Zs([[`n${.42+n*.12}`,.445+n*.03],[`n${.5+n*.12}`,.51+n*.035]]),.014,"#00ff00",0);s.fill("side",s.Zs([["r0.48",.2],["t0",.24],["t0",.5],["r0.52",.42]]),...s.BLK),s.glow("side",s.Zs([["t-0.2",.76],["t0",.74]]),.014,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.26],[1,.26],[1,.72],[-.1,.76]],...s.BLK),s.slats("back",[[-.1,.5],[1,.5],[1,.7],[-.1,.7]],0,7,"h","rgba(255,255,255,.12)");for(let n=0;n<3;n++)s.glow("back",[[.55+n*.13,.69],[.66+n*.12,.6]],.02,"#ff0000",0);for(let n of[.1,.24])s.line("back",[[n,.55],[n+.001,.55]],.13,"#8d7b5c",[0,.25,1]),s.line("back",[[n,.55],[n+.001,.55]],.1,"#030303",[0,.9,0])}),e("top",()=>{s.fill("top",s.Zs([["f1.92",-.1],["f1.92",.34],["t-0.22",.46],["t-0.22",-.1]]),...s.BLK);for(let n=0;n<5;n++)s.fill("top",s.Zs([[`f${2+n*.26}`,0],[`f${2.12+n*.26}`,0],[`f${2.26+n*.26}`,.38],[`f${2.12+n*.26}`,.38]]),"#fff",[1,.4,0]);s.fill("top",s.Zs([["n0.34",.56],["n0.9",.8],["n0.8",.9],["n0.34",.78]]),...s.GLASS);for(let n=0;n<3;n++)s.glow("top",s.Zs([[`n${.42+n*.14}`,.66+n*.05],[`n${.5+n*.14}`,.8+n*.03]]),.016,"#00ff00",0);s.fill("top",s.Zs([["f0.12",.12],["f-0.3",.2],["f-0.3",.5],["f0.1",.42]]),...s.BLK)})}},extra:(s,t)=>[...t.mirrors(s,.93,s.zf+.7,.19,.1,"black",.08),{g:t.rbox(1.7,.022,.26,.01,0,1.08,s.zT-.14,.12),m:"black"},...[-1,1].map(e=>({g:t.rbox(.025,.22,.2,.01,e*.6,.97,s.zT-.16,.2),m:"black"})),{g:t.rbox(1.76,.02,.2,.008,0,.115,s.zN+.12),m:"black"}]},{id:"dokkaebi",name:"\uB3C4\uAE68\uBE44",kind:"\uC7A5\uB09C\uAFB8\uB7EC\uAE30 \uC804\uAE30\uCC28",say:"\uC804\uAE30\uCC28\uC778\uB370 \uC5D4\uC9C4 \uC18C\uB9AC\uB97C \uD749\uB0B4 \uB0B8\uB2E4. \uBCC0\uC18D\uD558\uB294 \uCC99\uB3C4 \uD55C\uB2E4.",wall:"#2433d6",ink:"#c8ff3e",plate:"66\uD5C8 0666",ev:1,colors:["#2b49e0","#c8ff3e","#f0f0ee","#121318","#d13c8c"],flake:.4,body:{L:4.36,W:1.92,H:1.5,wb:2.76,fo:.78,R:.36,tw:.27,sill:.18,roofW:1.2,shoulder:.93,noseLow:.16,tailLow:.25,noseW:.86,tailW:.92,nose:.4,tail:.24,fendF:.03,fendR:.05,flareF:.07,flareR:.09,wasp:.95,crown:.04,rim:.74,mid:1,top:[["n0",.68],["n0.05",.79],["n0.24",.87],["f0.3",.945],["f0.8",.99],["f1.3",.985],["r-0.1",1.04],["r0.4",1.06],["t-0.06",1.03],["t0",.92]],roof:[["f0.7",.995],["f1.0",1.18],["f1.4",1.41],["f1.85",1.49],["r-0.4",1.475],["r0.22",1.4],["r0.5",1.27],["t-0.12",1.06]],plateFy:.4,plateRy:.5},wheel:{t:"taper",n:5,w:.2,c:1381914,cal:13172542,r:.35,m:.7},skin:{ws:"f1.44",rw:"r0.2",trim:"black",roofCol:["#101114",[0,.2,.1]],flush:1,hood:"n0.16",dlo:[["f0.82",1.02],["f1.36",1.33],["f1.8",1.42],["r-0.4",1.405],["r0.14",1.26],["r0.06",1.12],["r-0.6",1.05]],pillars:["f1.9"],doors:[[["f0.72",.95],["f0.68",.55],["f0.76",.28],["f1.86",.27],["f1.9",.6],["f1.9",1.04]],[["f1.9",.6],["f1.92",.28],["r-0.52",.28],["r-0.42",.6],["r-0.14",.9],["r-0.1",1.08]]],handles:[["f1.72",.9],["r-0.36",.92]],draw(s,t,e){let n=(i,r,o,a,c,l)=>{let h=[];for(let u=0;u<=28;u++){let d=u/28*6.283;h.push([r+Math.cos(d)*a,o+Math.sin(d)*a])}s.glow(i,h,c,l,0)};e("front",()=>{s.fill("front",[[-.1,.62],[.95,.66],[.95,.83],[-.1,.77]],...s.BLK),n("front",.7,.735,.066,.015,"#00ff00"),s.glow("front",[[.7,.7],[.675,.735],[.7,.78],[.722,.735]],0,"#00c000",1,1);for(let i=0;i<6;i++)s.glow("front",[[.05+i*.09,.69],[.07+i*.09,.725]],.01,"#006000",0);s.fill("front",[[-.1,.18],[.6,.18],[.8,.26],[.84,.48],[.7,.44],[.56,.34],[-.1,.34]],...s.BLK),s.line("front",[[-.1,.17],[.86,.17]],.02,"#c8ff3e",[0,.4,0])}),e("side",()=>{s.fill("side",s.Zs([["n0",.83],["n0.36",.83],["n0.3",.7],["n0",.66]]),...s.BLK),s.glow("side",s.Zs([["n0.06",.76],["n0.24",.775]]),.014,"#00ff00",0),s.line("side",s.Zs([["f0.44",.235],["r-0.44",.235]]),.02,"#c8ff3e",[0,.4,0]),s.fill("side",s.Zs([["t-0.24",.99],["t0",.99],["t0",.82],["t-0.2",.82]]),...s.BLK),s.glow("side",s.Zs([["t-0.18",.905],["t0",.905]]),.018,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.8],[.97,.8],[.97,.99],[-.1,.96]],...s.BLK),n("back",.72,.89,.062,.017,"#ff0000"),s.glow("back",[[.72,.85],[.69,.885],[.72,.93],[.745,.885]],0,"#c00000",1,1);for(let i=0;i<5;i++)s.glow("back",[[.05+i*.1,.87],[.07+i*.1,.9]],.01,"#a00000",0);s.fill("back",[[-.1,.25],[.9,.25],[.92,.42],[-.1,.42]],...s.BLK),s.line("back",[[-.1,.24],[.86,.24]],.02,"#c8ff3e",[0,.4,0])}),e("top",()=>{s.fill("top",s.Zs([["f0.1",.2],["f0.5",.24],["f0.46",.42],["f0.14",.34]]),...s.BLK)})}},extra:(s,t)=>{let e=[...t.mirrors(s,1.06,s.zf+1,.2,.125,"black")];for(let n of[-1,1])e.push({g:t.tube([[n*.4,1.4,s.zr+.3],[n*.48,1.47,s.zr+.44],[n*.54,1.53,s.zr+.58]],.03,16,10),m:"black"});return e.push({g:t.rbox(1.24,.028,.3,.012,0,1.43,s.zr+.4,.14),m:"black"}),e}},{id:"mulgyeol",name:"\uBB3C\uACB0",kind:"\uC804\uAE30 \uCFE0\uD398",say:"\uB465\uAE00\uAC8C \uC774\uC5B4\uC9C0\uB294 \uC120. \uD398\uB2EC \uD558\uB098\uB85C \uBB3C \uD750\uB974\uB4EF \uAC04\uB2E4.",wall:"#2d6c78",ink:"#e9f3ea",plate:"129\uD558 3030",ev:1,colors:["#7fb5ae","#e8e6de","#25424a","#c88f73","#1a1d1f"],flake:.45,body:{L:4.76,W:1.93,H:1.55,wb:2.92,fo:.84,R:.375,tw:.25,sill:.21,roofW:1.18,shoulder:.92,noseLow:.2,tailLow:.3,noseW:.78,tailW:.84,nose:.6,tail:.5,fendF:.03,fendR:.045,flareF:.035,flareR:.05,wasp:.96,crown:.04,rim:.76,top:[["n0",.62],["n0.08",.75],["n0.4",.88],["f0.1",.97],["f0.7",1.03],["f1.5",.985],["r-0.6",1],["r0.1",1.075],["r0.6",1.07],["t-0.1",1.01],["t0",.9]],roof:[["f0.6",1.03],["f0.92",1.2],["f1.4",1.44],["f1.85",1.54],["f2.3",1.545],["r0.0",1.43],["r0.5",1.25],["t-0.22",1.06]],plateFy:.4,plateRy:.54},wheel:{t:"turbine",n:7,w:.2,c:11844539,r:.3},skin:{ws:"f1.46",rw:"r-0.02",roofGlass:1,flush:1,hood:"n0.28",dlo:[["f0.8",1.05],["f1.36",1.36],["f1.85",1.475],["r-0.4",1.445],["r0.1",1.29],["r0.36",1.13],["r0.2",1.1],["r-0.6",1.03],["f1.6",1.015]],pillars:["f1.98"],doors:[[["f0.72",.98],["f0.68",.6],["f0.78",.31],["f1.95",.3],["f1.98",.6],["f1.98",1.02]],[["f1.98",.6],["f1.99",.31],["r-0.52",.31],["r-0.4",.6],["r-0.14",.88],["r-0.04",1.05]]],handles:[["f1.8",.92],["r-0.36",.93]],draw(s,t,e){let n=(i,r,o,a,c,l=0,h=40)=>{let u=[];for(let d=0;d<=h;d++){let f=d/h;u.push([i+(r-i)*f,o+Math.sin(f*c*6.283+l)*a])}return u};e("front",()=>{s.fill("front",[[0,.6],[.9,.66],[.92,.735],[0,.67]],...s.GLASS,1),s.glow("front",n(.02,.9,.665,.018,1.5).map(([i,r],o)=>[i,r+i*.035]),.013,"#00ff00",0),s.fill("front",[[-.1,.21],[.7,.21],[.78,.28],[.6,.33],[-.1,.33]],...s.BLK,0)}),e("side",()=>{let i=n(t.zf+.42,t.zr-.42,.4,.035,1);s.fill("side",[[t.zf+.42,.1],...i,[t.zr-.42,.1]],"#1b2426",[0,.4,.1]),s.fill("side",s.Zs([["n0.05",.7],["n0.5",.81],["n0.5",.86],["n0.05",.76]]),...s.GLASS,1),s.glow("side",n(t.zN+.06,t.zN+.48,.73,.01,1).map(([r,o])=>[r,o+(r-t.zN)*.2]),.012,"#00ff00",0),s.glow("side",n(t.zT-.5,t.zT,.9,.012,1),.014,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.84],[.98,.86],[.98,.945],[-.1,.92]],...s.GLASS,0),s.glow("back",n(0,.98,.892,.02,1.5),.016,"#ff0000",0),s.fill("back",[[-.1,.3],[.8,.3],[.84,.42],[-.1,.42]],...s.BLK)}),e("top",()=>{s.fill("top",s.Zs([["n0.24",.56],["n0.75",.84],["n0.68",.9],["n0.2",.66]]),...s.GLASS,1),s.glow("top",s.Zs([["n0.28",.62],["n0.5",.77],["n0.68",.85]]),.013,"#00ff00",0,1)})}},extra:(s,t)=>[...t.mirrors(s,1.1,s.zf+1,.2,.12)]},{id:"baram",name:"\uBC14\uB78C",kind:"\uC9C0\uBD95 \uC5C6\uB294 \uACBD\uB7C9 \uC2A4\uD3EC\uCE20\uCE74",say:"\uAC00\uBCCD\uB2E4. \uBA38\uB9AC \uC704\uB85C \uD558\uB298\uC774 \uC9C0\uB098\uAC04\uB2E4. 4\uAE30\uD1B5 \uC218\uB3D9.",wall:"#a9cfe4",ink:"#b3202a",plate:"46\uB9C8 1989",colors:["#b3202a","#9cc3d6","#f1ecdf","#1f3a2e","#15171a"],flake:0,body:{L:3.96,W:1.73,H:1.21,wb:2.32,fo:.76,R:.31,tw:.2,sill:.17,roofW:1,shoulder:.9,noseLow:.17,tailLow:.28,noseW:.72,tailW:.76,nose:.6,tail:.55,planExp:2.1,fendF:.045,fendR:.05,flareF:.02,flareR:.03,wasp:.96,crown:.045,rim:.7,top:[["n0",.46],["n0.07",.58],["n0.35",.7],["f0.1",.79],["f0.7",.865],["f1.1",.85],["r-0.4",.86],["r0.1",.9],["r0.5",.86],["t-0.1",.77],["t0",.68]],roof:[["f0.72",.87],["f1.1",1.18],["f1.2",1.21],["r0.02",.9]],plateFy:.3,plateRy:.42},wheel:{t:"spoke",n:8,w:.12,c:13817043,r:.3,deep:.6},skin:{open:1,ws:"f1.1",rw:"r-0.1",hood:"n0.3",dlo:null,doors:[[["f0.72",.84],["f0.68",.5],["f0.78",.24],["r-0.62",.24],["r-0.46",.5],["r-0.44",.88]]],handles:[["r-0.6",.78]],trim:"chrome",draw(s,t,e){let n=(i,r,o,a,c,l,h)=>{let u=[];for(let d=0;d<24;d++){let f=d/24*6.283,p=Math.cos(f)*a,m=Math.sin(f)*c;u.push([r+p*Math.cos(l)-m*Math.sin(l),o+p*Math.sin(l)+m*Math.cos(l)])}h(u)};e("front",()=>{s.fill("front",[[-.1,.24],[.26,.24],[.4,.3],[.36,.42],[-.1,.44]],...s.BLK,1),s.line("front",[[-.1,.335],[.37,.335]],.012,...s.CHR),n("front",.66,.56,.115,.066,.3,i=>{s.fill("front",i,...s.GLASS)}),n("front",.66,.56,.062,.046,.3,i=>s.glow("front",i,0,"#00ff00",1)),s.fill("front",[[.52,.22],[.72,.24],[.72,.31],[.54,.29]],...s.BLK,1)}),e("side",()=>{n("side",t.zN+.3,.6,.14,.05,.35,i=>s.fill("side",i,...s.GLASS)),s.line("side",s.Zs([["f0.44",.6],["f0.64",.64]]),.03,...s.BLK),n("side",t.zT-.14,.66,.05,.045,0,i=>s.glow("side",i,0,"#ff0000",1))}),e("back",()=>{n("back",.62,.66,.062,.05,0,i=>{s.fill("back",i,"#3a0508",[0,.1,0]),s.glow("back",i,0,"#ff0000",1)}),n("back",.46,.655,.045,.042,0,i=>{s.fill("back",i,"#3a0508",[0,.1,0]),s.glow("back",i,0,"#900000",1)}),s.fill("back",[[-.1,.28],[.6,.28],[.62,.33],[-.1,.34]],...s.BLK),s.line("back",[[.4,.31],[.401,.31]],.09,...s.CHR),s.line("back",[[.4,.31],[.401,.31]],.065,"#050505",[0,.9,0])}),e("top",()=>{n("top",t.zN+.42,.66,.15,.07,.6,i=>s.fill("top",i,...s.GLASS)),n("top",t.zN+.42,.66,.08,.045,.6,i=>s.glow("top",i,0,"#00ff00",1))})}},extra:(s,t)=>{let e=s.zf+.76,n=.66;return[...t.mirrors(s,.93,s.zf+.92,.15,.1,"chrome"),{g:t.tube([[-n,.87,e],[-n+.05,1.12,e+.27],[-n+.12,1.2,e+.36],[0,1.215,e+.36],[n-.12,1.2,e+.36],[n-.05,1.12,e+.27],[n,.87,e]],.017,60),m:"chrome"},...[-1,1].map(i=>({g:t.tube([[i*.34-.18,.86,s.zr-.14],[i*.34-.16,1.06,s.zr-.16],[i*.34,1.12,s.zr-.17],[i*.34+.16,1.06,s.zr-.16],[i*.34+.18,.86,s.zr-.14]],.022,30),m:"chrome"}))]}}];var On=(s,t,e=28)=>new Ot(s,s,t,e).rotateX(Math.PI/2),ce=(s,t,e,n,i,r=0)=>s.rbox(t,e,.003,.0012,n,i,0,0,0,r),Bl={yuseong:{ey:1.115,ez:.36,top:"#23292a",low:"#2c3536",trim:{t:"carbon",c:0,k:9},acc:"#ff6a3d",amb:"#ff6a3d",roof:"#33383a",seat:"#8d3a22",sleeve:"#20282b",metal:"#8d9294",glassRoof:1,dash:{crest:-.262,edgeY:-.33,trimH:.05,hood:.018,hoodW:.24,tilt:.03,drop:.03,wave:.012,wavePh:1.2},vents:[{x:.36,w:.42,h:.018,n:1,y:-.012},{x:.86,w:.26,h:.018,n:1,y:-.012},{x:-.31,w:.16,h:.018,n:1,y:-.012}],cluster:{t:"panel",style:"comet",w:.4,h:.112,curve:.035,z:-.79,y:-.3},screen:{w:.29,h:.115,x:.4,y:-.385,z:-.66,r:.03,rx:-.3,col:{line:"#ff7a4a",bg:"#07100f"}},wheel:{t:3,R:.178,g:.0172,flat:.82,y:-.34,z:-.5,tilt:.33,split:1,mark:1},gear:"stub",console:{y:-.5,rise:.06,w:.23},mark:s=>[On(.006,.004).translate(.014,.004,0),...[0,1,2].map(t=>ce(s,.03-t*.006,.0022,-.006-t*.002,.009-t*.005,.12))]},solgae:{ey:1.175,ez:.42,top:"#26282b",low:"#4c1a20",trim:{t:"alu",c:"#8c9093",k:2},acc:"#c23a3f",amb:"#ff3b2f",roof:"#3a3d42",seat:"#5a1a20",sleeve:"#a9a8a4",dash:{hood:.05,hoodW:.2,hoodP:5,tilt:.09,trimH:.07},vents:[{x:.3,w:.13,h:.05,n:5},{x:.44,w:.13,h:.05,n:5},{x:-.33,w:.13,h:.05,n:5},{x:1.02,w:.15,h:.05,n:5}],cluster:{t:"dials",w:.32,h:.13,ink:"#f4efe4",needle:"#ff3a24",face:"#0c0c0d",face1:"#1a1b1d",dials:[{x:-.093,y:.002,r:.057,src:"spd",max:280,major:7,minor:4,div:1,fs:.155,label:"km/h"},{x:.093,y:.002,r:.057,src:"rpm",max:8e3,major:8,div:1e3,redFrom:7e3,label:"\xD71000"}],lcd:{w:.052,h:.088,y:0}},screen:{w:.24,h:.125,x:.39,y:-.272,z:-.685,ry:-.3,col:{line:"#ff5b4a",bg:"#121214"}},wheel:{t:3,R:.18,g:.0182,mark:0,split:1},paddle:"black",gear:"lever",console:{x:0},mark:s=>[ce(s,.03,.005,-.012,.004,.45),ce(s,.03,.005,.012,.004,-.45),ce(s,.012,.004,0,-.006)]},gureum:{ey:1.235,ez:.52,top:"#2a3340",low:"#a3947a",trim:{t:"wood",c:"#6a4426",dark:"#26140a",k:1.3,open:1.4,r:.5},acc:"#c8b08a",amb:"#ffd9a0",roof:"#b8ad98",seat:"#a89a80",topT:"leather",sleeve:"#2b3340",metal:"#cfc4ae",dash:{crest:-.265,edgeY:-.32,trimH:.135,hood:.028,hoodW:.25,tilt:0,drop:0,lowY:-.62},vents:[{x:.24,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:.54,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:-.36,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:1.1,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"}],cluster:{t:"dials",w:.36,h:.13,ink:"#2b2620",needle:"#8c2f1c",face:"#efe6d2",face1:"#faf4e6",bg:"#20262e",red:"#8c2f1c",ringM:"metal",rim:.06,dials:[{x:-.108,y:0,r:.056,src:"spd",max:260,major:13,minor:2,skip:2,fs:.15,weight:500},{x:.108,y:0,r:.056,src:"rpm",max:7e3,major:7,minor:2,div:1e3,weight:500,redFrom:6200}],lcd:{w:.075,h:.092,bg:"#20262e",ink:"#f3e8cf"}},screen:{w:.215,h:.115,x:.39,y:-.418,z:-.672,rx:-.12,ry:-.06,r:.006,col:{line:"#e9c488",bg:"#1a212a"}},wheel:{t:2,R:.192,g:.0155,col:"#a99c84",hub:"#a99c84",bump:0,y:-.35,tilt:.45},gear:"knob",console:{w:.28,rise:.12,y:-.56},mark:s=>[On(.009,.003).translate(-.007,0,0),On(.011,.003).translate(.006,.003,0),ce(s,.034,.004,0,-.008)],extra:({add:s,KIT:t,prof:e,E:n,face:i})=>{let r=i(n.x+.39,0,0),o=new ze(.021,.003,10,30);o.translate(r[0],r[1]+.004,r[2]+.01),s("metal",o);let a=On(.02,.006);a.translate(r[0],r[1]+.004,r[2]+.008),s("seat",a),s("black",t.rbox(.0018,.013,.002,8e-4,r[0],r[1]+.009,r[2]+.013),t.rbox(.011,.0018,.002,8e-4,r[0]+.004,r[1]+.004,r[2]+.013))}},dambi:{ey:1.045,ez:.38,top:"#2a2824",low:"#4b3a22",trim:{t:"cloth",c:"#7a6428",k:9},acc:"#d39a13",roof:"#35332f",seat:"#6b5524",seatT:"cloth",sleeve:"#7b2d20",metal:"#c5b48a",dash:{crest:-.25,edgeY:-.285,trimH:.085,hood:.045,hoodW:.17,hoodP:2.4,tilt:0,crestZ:-.9,edgeZ:-.69},vents:[{t:"round",x:.27,r:.032},{t:"round",x:.43,r:.032},{t:"round",x:-.29,r:.032},{t:"round",x:.98,r:.032}],cluster:{t:"dials",w:.33,h:.16,y:-.312,ink:"#f6e6a8",needle:"#fff1c4",face:"#121110",face1:"#1d1b18",ringM:"metal",dials:[{x:0,y:.004,r:.07,src:"rpm",max:9e3,major:9,div:1e3,redFrom:8400,fs:.16,skip:1},{x:-.116,y:-.012,r:.043,src:"spd",max:320,major:8,minor:2,skip:2,fs:.2},{x:.116,y:-.012,r:.043,src:"fuel",max:100,major:4,minor:2,fs:.2,label:"\uAE30\uB984",ly:.45}],lcd:{w:.034,h:.036,y:-.034,bg:"#121110",ink:"#f6e6a8"}},wheel:{t:3,R:.176,g:.0175,y:-.33,z:-.5,tilt:.36,mark:1},paddle:"black",gear:"lever",console:{w:.17,y:-.56,rise:.05},rear:{w:.2,h:.05},mark:s=>[ce(s,.026,.004,0,.006),ce(s,.018,.004,.004,0),ce(s,.01,.004,.008,-.006)]},salk:{ey:1.215,ez:.42,top:"#282b25",low:"#34382e",trim:{t:"alu",c:"#5d6350",k:2},acc:"#cfe36a",amb:"#cfe36a",roof:"#3a3d34",seat:"#3a4030",seatT:"cloth",sleeve:"#9a9586",dash:{hood:.036,hoodW:.23,hoodP:8,trimH:.06,tilt:.05,edgeY:-.31,lowY:-.58},vents:[{x:.29,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:.46,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:-.33,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:.98,w:.16,h:.044,n:7,dir:"v",slant:.35}],cluster:{t:"panel",style:"wideDial",w:.33,h:.13,curve:.004},screen:{w:.235,h:.135,x:.39,y:-.268,z:-.69,ry:-.24,r:.006,col:{line:"#cfe36a",bg:"#11140e"}},wheel:{t:3,R:.18,g:.0178,flat:.86,split:1,mark:1},paddle:"black",gear:"stub",console:{y:-.55},mark:s=>[0,1,2].map(t=>ce(s,.004,.026-t*.004,-.01+t*.01,0,-.3)),extra:({add:s,KIT:t,E:e})=>{s("black",t.rbox(.05,.05,.04,.02,e.x-.36,e.y-.15,e.z-.76,0,.5));let n=new ze(.023,.003,8,26);n.rotateY(.5),n.translate(e.x-.35,e.y-.15,e.z-.738),s("metal",n)}},goyo:{ey:1.2,ez:.44,top:"#8d928d",low:"#a5a79f",topT:"cloth",trim:{t:"wood",c:"#c9b28c",dark:"#8b7350",k:1.2,open:.7,r:.7},acc:"#aab4b4",roof:"#b9b9b2",seat:"#a7a8a1",stitch:0,sleeve:"#968c79",metal:"#c4c8c8",glassRoof:1,line:"low",dash:{crest:-.29,edgeY:-.33,trimH:.07,hood:0,tilt:0,drop:0,crestZ:-.95},vents:[{car:1,x:0,w:1.36,h:.01,n:1,y:-.026}],cluster:{t:"strip"},wheel:{t:"one",R:.18,g:.0172,col:"#8b8f8b",hub:"#a3a59f",sq:2.7,bump:0,y:-.355,stitch:0,markM:"metal"},console:{low:1,y:-.68,rise:.02,w:.2},mark:s=>[ce(s,.03,.003,0,0)]},dungji:{ey:1.49,ez:.36,top:"#3f4a47",low:"#8f8579",topT:"cloth",lowT:"cloth",trim:{t:"wood",c:"#c39a68",dark:"#6b4826",k:1.4,r:.6},acc:"#e6dcc4",amb:"#fff0cf",roof:"#aaa497",seat:"#a89c8e",seatT:"cloth",sleeve:"#7d8f7a",dash:{crest:-.29,edgeY:-.33,trimH:.07,hood:.03,hoodW:.2,drop:0,tilt:0,crestZ:-.98,lowY:-.62},vents:[{x:.28,w:.12,h:.05,n:4,frame:"metal"},{x:.45,w:.12,h:.05,n:4,frame:"metal"},{x:-.35,w:.12,h:.05,n:4,frame:"metal"},{x:1.06,w:.14,h:.05,n:4,frame:"metal"}],cluster:{t:"panel",style:"calm",w:.27,h:.118,curve:0,y:-.325},screen:{w:.23,h:.2,x:.4,y:-.325,z:-.675,r:.03,back:"trim",col:{line:"#8fc98a",bg:"#18211f"}},wheel:{t:3,R:.188,g:.0165,col:"#4a4f4c",hub:"#8f8579",y:-.37,z:-.5,tilt:.52},gear:"knob",console:{y:-.66,w:.26,rise:.05},rear:{w:.25,h:.066},mark:s=>[new ze(.012,.0022,8,24,Math.PI).rotateZ(Math.PI),On(.004,.004).translate(-.004,-.003,0),On(.004,.004).translate(.005,-.003,0)]},bawi:{ey:1.665,ez:.2,top:"#26231f",low:"#3a352e",trim:{t:"paint",c:"#b8643a",k:2},acc:"#d9a066",roof:"#a09b8f",seat:"#7b6a50",seatT:"cloth",sleeve:"#8a4a2a",metal:"#6f7376",pil:.8,dash:{crest:-.27,edgeY:-.285,trimH:.15,crestZ:-.8,edgeZ:-.7,faceZ:-.69,hood:.012,hoodW:.2,hoodP:8,tilt:0,drop:0,lowY:-.6,lowZ:-.68},vents:[{t:"round",x:.25,r:.04,n:4,m:"black"},{t:"round",x:.53,r:.04,n:4,m:"black"},{t:"round",x:-.33,r:.036,n:4,m:"black"},{t:"round",x:1.08,r:.04,n:4,m:"black"}],cluster:{t:"dials",w:.31,h:.13,cy:-.352,ink:"#2a241c",needle:"#c2481c",face:"#e6dcc4",face1:"#f0e8d5",ringM:"black",rim:.09,dials:[{x:-.088,y:0,r:.053,src:"spd",max:200,major:10,minor:2,skip:2,fs:.19,weight:700},{x:.088,y:0,r:.053,src:"rpm",max:5e3,major:5,minor:4,div:1e3,redFrom:4300,fs:.22,weight:700}],lcd:{w:.05,h:.08,bg:"#15130f",ink:"#ffb347"}},screen:{w:.17,h:.12,x:.39,y:-.375,z:-.673,rx:-.03,ry:0,r:.004,col:{line:"#ffb347",bg:"#17130e"}},wheel:{t:3,R:.197,g:.0185,y:-.375,z:-.47,tilt:.55,col:"#1c1b19"},gear:"stick",console:{y:-.72,w:.22,rise:.03},mark:s=>[ce(s,.03,.016,0,-.002),ce(s,.016,.01,-.002,.009)],extra:({add:s,KIT:t,E:e,d:n})=>{let i=e.z-.63,r=e.y-.36;s("low",t.tube([[e.x+.72,r,i-.05],[e.x+.74,r,i],[e.x+.9,r,i+.005],[e.x+.98,r,i],[e.x+1,r,i-.05]],.015,24,10));for(let a of[.16,.62,.68,1.16])for(let c of[.02,-.105]){let l=On(.0065,.008,6);l.translate(e.x+a,e.y-.335+c-.005,e.z-.7),s("metal",l)}let o=new Ze(.03,20,14);o.translate(e.x+.38,e.y-.245,e.z-.8),s("gloss",o),s("black",t.rbox(.07,.02,.05,.008,e.x+.38,e.y-.272,e.z-.8))}},beom:{ey:.935,ez:.2,ex:.34,top:"#25211c",low:"#2f2a24",trim:{t:"carbon",c:0,k:9},acc:"#f08a12",amb:"#ff8a1c",roof:"#2a251f",seat:"#241f1a",sleeve:"#121212",metal:"#8a7a5e",pil:1.15,dash:{crest:-.235,edgeY:-.29,trimH:.055,hood:.026,hoodW:.19,hoodP:6,tilt:.06,drop:.05,crestZ:-.86,edgeZ:-.66,faceZ:-.65,lowZ:-.52,lowY:-.5},vents:[{x:.24,w:.11,h:.036,n:5,dir:"v",slant:-.6},{x:.42,w:.11,h:.036,n:5,dir:"v",slant:-.6},{x:-.3,w:.11,h:.036,n:5,dir:"v",slant:.6},{x:.86,w:.14,h:.036,n:6,dir:"v",slant:-.6}],cluster:{t:"panel",style:"tiger",w:.3,h:.11,curve:.004,z:-.76,y:-.288},wheel:{t:"V",R:.17,g:.0188,flat:.72,flatT:.9,y:-.315,z:-.46,tilt:.24,mark:1},paddle:"trim",gear:0,console:{y:-.4,rise:-.06,w:.26,z0:-.62},rear:{w:.18,h:.045},mark:s=>[ce(s,.004,.022,-.009,0,-.35),ce(s,.004,.028,0,0,0),ce(s,.004,.022,.009,0,.35)],extra:({add:s,KIT:t,E:e})=>{let n=e.x+.34;for(let i=0;i<5;i++){let r=e.z-.5+0,o=e.y-.385;s("metal",t.tube([[n-.09+i*.045,o,r-.03],[n-.09+i*.045,o+.022,r-.018]],.0036,4,8)),s("black",t.rbox(.03,.006,.03,.002,n-.09+i*.045,o-.002,r-.03))}s("acc",t.rbox(.05,.02,.034,.006,n,e.y-.39,e.z-.42))}},dokkaebi:{ey:1.235,ez:.42,top:"#25273a",low:"#2b2f52",trim:{t:"gloss",c:"#2b49e0",k:2},acc:"#c8ff3e",amb:"#7a5cff",roof:"#2c2e40",seat:"#23264a",seatT:"cloth",sleeve:"#c8ff3e",metal:"#8f96c8",dash:{crest:-.275,edgeY:-.32,trimH:.05,hood:.022,hoodW:.21,wave:0,drop:0,tilt:.05},vents:[{t:"round",x:.31,y:-.09,r:.027,m:"acc"},{t:"round",x:.45,y:-.09,r:.027,m:"acc"},{t:"round",x:-.31,y:-.02,r:.027,m:"acc"},{t:"round",x:1.02,y:-.02,r:.027,m:"acc"}],cluster:{t:"panel",style:"flame",w:.34,h:.128,curve:.012,y:-.312,hz:20},screen:{w:.2,h:.14,x:.39,y:-.27,z:-.685,r:.035,back:"trim",col:{line:"#c8ff3e",bg:"#0d0f1c"}},wheel:{t:3,R:.178,g:.0178,flat:.8,col:"#16171f",mark:1},paddle:"acc",gear:"stub",console:{y:-.6,w:.22},mark:s=>[new ze(.011,.0024,8,26),ce(s,.0045,.011,-.008,.015,.4),ce(s,.0045,.011,.008,.015,-.4)]},mulgyeol:{ey:1.29,ez:.42,top:"#1e3336",low:"#97a59d",trim:{t:"cloth",c:"#5f9992",k:9},acc:"#e9f3ea",amb:"#9ff0dc",roof:"#a3aba2",seat:"#a9bfb6",seatT:"cloth",sleeve:"#ab9f8b",glassRoof:1,dash:{crest:-.285,edgeY:-.33,trimH:.085,hood:.014,hoodW:.24,hoodP:2,wave:.024,wavePh:2.6,tilt:0,drop:.02},vents:[{x:.36,w:.5,h:.013,n:1,y:-.02},{x:-.33,w:.14,h:.013,n:1,y:-.02},{x:.98,w:.24,h:.013,n:1,y:-.02}],cluster:{t:"panel",style:"wave",w:.3,h:.108,curve:.016,y:-.312},screen:{w:.155,h:.215,x:.37,y:-.395,z:-.645,rx:-.38,r:.02,col:{line:"#8ff0d6",bg:"#0c1b1d"}},wheel:{t:2,R:.182,g:.0168,col:"#2a4245",hub:"#2a4245",sq:2.3,sqk:.98},gear:"knob",console:{y:-.6,w:.24,rise:.18},mark:s=>[s.tube([[-.016,0,0],[-.008,.005,0],[0,0,0],[.008,-.005,0],[.016,0,0]],.0018,20,6)]},baram:{ey:1.045,ez:.32,ex:.33,top:"#201c19",low:"#5a3420",trim:{t:"paint",c:"#b3202a",k:2},acc:"#e8d9bb",roof:"#333",seat:"#6d3f25",sleeve:"#b5b1a5",metal:"#cfd3d3",dash:{crest:-.25,edgeY:-.27,trimH:.13,hood:.03,hoodW:.16,hoodP:2.4,tilt:0,drop:0,crestZ:-.84,edgeZ:-.67,faceZ:-.67,lowY:-.52,lowZ:-.62},vents:[{t:"round",x:.6,r:.028},{t:"round",x:-.26,r:.028},{t:"round",x:.88,r:.028}],cluster:{t:"dials",w:.3,h:.125,cy:-.335,bg:"#7d1a20",hoodM:"trim",ink:"#23201c",needle:"#b3202a",face:"#efe7d3",face1:"#f8f2e2",ringM:"metal",rim:.08,dials:[{x:-.076,y:0,r:.052,src:"spd",max:220,major:11,minor:2,skip:2,fs:.17,weight:500},{x:.076,y:0,r:.052,src:"rpm",max:8e3,major:8,minor:2,div:1e3,redFrom:7200,weight:500,fs:.19}],lcd:{w:.03,h:.034,bg:"#23201c",ink:"#efe7d3",y:-.03}},wheel:{t:"thin",R:.182,g:.0132,rimM:"wood",col:"#8a4a20",bump:0,y:-.33,z:-.47,tilt:.3,stitch:0,dish:-.012},gear:"stick",console:{y:-.52,w:.17,rise:0},rear:{w:.18,h:.046},mark:s=>[s.tube([[-.016,.004,0],[0,.007,0],[.013,.002,0]],.0016,14,6),s.tube([[-.012,-.004,0],[.002,-.001,0],[.016,-.006,0]],.0016,14,6)],extra:({add:s,KIT:t,E:e,face:n})=>{for(let[i,r]of[[.32,.024],[.4,.024],[.48,.024]]){let o=n(e.x+i,-.095,.004),a=new ze(r,.0032,8,28);a.translate(...o),s("metal",a);let c=On(r,.004);c.translate(...o),s("acc",c),s("black",t.rbox(.0022,r*.8,.003,8e-4,o[0]+r*.2,o[1]+r*.2,o[2]+.004,0,0,-.7))}}}};var H=(s,t,e)=>s<t?t:s>e?e:s,B=(s,t,e)=>s+(t-s)*e,ct=(s,t,e)=>{let n=H((e-s)/(t-s),0,1);return n*n*(3-2*n)},Bt=(s,t,e,n)=>B(s,t,1-Math.exp(-e*n)),Wt=Math.PI*2;function Zt(s){let t=s>>>0||1,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,i)=>n+(i-n)*e(),e.int=(n,i)=>Math.floor(n+(i-n+1)*e()),e.pick=n=>n[Math.floor(e()*n.length)],e.sign=()=>e()<.5?-1:1,e}function ki(s,t){let e=Math.imul(s|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function we(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r);return B(B(ki(e,n),ki(e+1,n),o),B(ki(e,n+1),ki(e+1,n+1),o),a)*2-1}function yn(s,t,e=4){let n=.5,i=0;for(let r=0;r<e;r++)i+=n*we(s,t),s=s*2.03+11.3,t=t*2.03-7.1,n*=.5;return i}function Ni(s){let t=s.length,e=s.map(o=>o[0]),n=s.map(o=>o[1]),i=[],r=[];for(let o=0;o<t-1;o++)i.push((n[o+1]-n[o])/(e[o+1]-e[o]));r[0]=i[0],r[t-1]=i[t-2];for(let o=1;o<t-1;o++)r[o]=i[o-1]*i[o]<=0?0:2*i[o-1]*i[o]/(i[o-1]+i[o]);return o=>{if(o<=e[0])return n[0];if(o>=e[t-1])return n[t-1];let a=0;for(;o>e[a+1];)a++;let c=e[a+1]-e[a],l=(o-e[a])/c,h=l*l,u=h*l;return n[a]*(2*u-3*h+1)+c*r[a]*(u-2*h+l)+n[a+1]*(3*h-2*u)+c*r[a+1]*(u-h)}}var gt=2,ie=96,li={coast:{name:"\uD574\uC548\uAE38",limit:60,lanes:1,laneW:3.5,median:0,shoulder:1.6,lamp:0,maxTurn:.95,traffic:.5,tSpeed:15,y0:24,yMin:11,yMax:46,start:0,seg(s,t){let e=s();if(t.n%9===7)return{len:s.range(150,230),k:0,g:0,tag:"tunnel"};if(t.n%9===3)return{len:s.range(110,170),k:s.sign()/420,g:0,tag:"bridge"};if(e<.25)return{len:s.range(60,150),k:0,g:s.range(-.03,.03)};let n=s.range(55,210);return{len:Math.min(n*s.range(.5,1.15),170),k:1/n,turn:!0,g:s.range(-.045,.045)}},profile(s,t,e,n){let i=yn(t*.012,e*.012,4);if(s>0){let o=ct(0,26+i*10,s);return B(n-.5,-7,o)+i*3*ct(4,14,s)*(1-o)}let r=-s;return n+ct(1.5,9,r)*(3.2+i*3)+ct(8,70,r)*(26+i*22)+ct(50,300,r)*(60+50*i)}},pass:{name:"\uACE0\uAC2F\uAE38",limit:50,lanes:1,laneW:3.3,median:0,shoulder:1.1,lamp:0,maxTurn:1.06,traffic:.3,tSpeed:11,y0:300,yMin:120,yMax:700,seg(s,t){let e=s(),i=(Math.floor(t.s/2600)%2?-1:1)*s.range(.03,.078);if(e<.16)return{len:s.range(50,110),k:0,g:i};if(e<.52){let o=s.range(19,32);return{len:o*s.range(1.5,2.3),k:1/o,turn:!0,g:i*.6,tag:"hair"}}let r=s.range(42,120);return{len:r*s.range(.6,1.1),k:1/r,turn:!0,g:i}},side(s){return we(s*.0011,3.7)>-.1?1:-1},profile(s,t,e,n){let i=yn(t*.014,e*.014,4),r=we(e*.0016,3.7),o=H(r*5,-1,1),a=s*o,c=Math.abs(s),l=ct(.8,7,c)*(2.6+i*2.4)+ct(5,60,c)*(24+i*16)+ct(40,280,c)*(90+70*i),h=-ct(1.5,16,c)*(4+i*2)-ct(8,80,c)*(30+i*14)-ct(60,300,c)*(40-70*i);return n+(a>0?B(0,h,Math.abs(o)):B(0,l,Math.abs(o)))}},highway:{name:"\uACE0\uC18D\uB3C4\uB85C",limit:110,lanes:3,laneW:3.6,median:2.6,shoulder:3.2,lamp:0,maxTurn:.5,traffic:1.5,tSpeed:27,y0:60,yMin:40,yMax:110,seg(s,t){let e=t.n%7;if(e===4)return{len:s.range(520,900),k:0,g:0,tag:"tunnel"};if(e===2)return{len:s.range(260,420),k:s.sign()/2600,g:0,tag:"bridge"};let n=s.range(750,1900);return{len:s.range(240,520),k:s()<.25?0:1/n,turn:!0,g:s.range(-.026,.026)}},profile(s,t,e,n){let i=yn(t*.006,e*.006,4),r=Math.abs(s),o=we(e*.004,s>0?9.1:2.3);return n+ct(1,14,r)*(o*6-1.2)+ct(20,120,r)*(i*20+4)+ct(120,420,r)*(55+80*i)}},city:{name:"\uC2DC\uB0B4",limit:50,lanes:2,laneW:3.2,median:0,shoulder:.6,lamp:32,maxTurn:.34,traffic:1.6,tSpeed:12.5,y0:30,yMin:22,yMax:40,cross:288,seg(s,t){if(s()<.45)return{len:s.range(120,260),k:0,g:s.range(-.012,.012)};let e=s.range(260,620);return{len:s.range(70,150),k:1/e,turn:!0,g:s.range(-.015,.015)}},profile(s,t,e,n){return n+.02}},forest:{name:"\uC232\uAE38",limit:30,lanes:1,laneW:2.75,median:0,shoulder:.5,lamp:0,maxTurn:1,dirt:!0,traffic:0,tSpeed:6,y0:200,yMin:120,yMax:420,seg(s,t){if(s()<.22)return{len:s.range(30,80),k:0,g:s.range(-.07,.07)};let e=s.range(20,85);return{len:e*s.range(.6,1.3),k:1/e,turn:!0,g:s.range(-.09,.09)}},profile(s,t,e,n){let i=yn(t*.02,e*.02,4),r=Math.abs(s),o=we(e*.003,5.1);return n+ct(.3,3.5,r)*(.35+i*.8)+ct(3,30,r)*(i*7+(s>0?o:-o)*9)+ct(30,200,r)*((s>0?o:-o)*40+i*30)}},track:{name:"\uC2DC\uD5D8\uC7A5",limit:0,lanes:2,laneW:4.5,median:0,shoulder:2.5,lamp:0,maxTurn:.1,oneway:!0,traffic:0,tSpeed:0,y0:20,yMin:19,yMax:21,seg(){return{len:2e3,k:0,g:0}},profile(s,t,e,n){let i=Math.abs(s),r=yn(t*.006,e*.006,4);return n-.05+ct(150,420,i)*(24+50*r)}}},Yr=class{constructor(t,e=7){this.id=t,this.c=li[t],this.r=Zt(e*7919+13);let n=this.c;this.half=n.lanes*n.laneW+n.median/2,this.X=[],this.Y=[],this.Z=[],this.T=[],this.K=[],this.G=[],this.zones=[],this.st={n:0,s:0},this.x=0,this.y=n.y0,this.z=60,this.th=0,this.k=0,this.g=0,this.kt=0,this.gt=0,this.left=160,this.turn=1,this.base=0,this.ensure(1500)}get length(){return this.X.length*gt}ensure(t){let e=this.c;for(;this.X.length*gt<t;){if(this.left<=0){let o=e.seg(this.r,this.st);this.st.n++;let a=o.k;if(o.turn){let l=o.len*o.k,h=this.r()<.74?-this.turn:this.turn;this.th*h>0&&Math.abs(this.th)+l>e.maxTurn&&(h=-h);let u=e.maxTurn-this.th*h;l>u&&(o.len=Math.max(u/o.k,12)),a=o.k*h,this.turn=h}else(o.tag==="tunnel"||o.tag==="bridge")&&(a=o.k);this.kt=a,this.left=o.len,this.gt=o.g||0,this.y>e.yMax-6&&this.gt>0&&(this.gt=-this.gt),this.y<e.yMin+6&&this.gt<0&&(this.gt=-this.gt);let c=this.X.length*gt;this.st.s=c,o.tag&&this.zones.push({type:o.tag,s0:o.tag==="hair"?c:c+26,s1:c+o.len,dir:Math.sign(a)})}let n=e.lanes>1?60:Math.max(Math.abs(this.kt),Math.abs(this.k))>.027?10:18,i=this.kt;Math.abs(this.th+this.k*n)>e.maxTurn&&(this.th+this.k*n)*i>0&&(i=0),this.k+=(i-this.k)*(gt/n),this.g+=(this.gt-this.g)*(gt/45),this.X.push(this.x),this.Y.push(this.y),this.Z.push(this.z),this.T.push(this.th),this.K.push(this.k),this.G.push(this.g);let r=this.th+this.k*gt/2;this.x+=Math.sin(r)*gt,this.z-=Math.cos(r)*gt,this.y+=this.g*gt,this.th+=this.k*gt,this.left-=gt}}at(t,e={}){t=Math.max(0,t),this.ensure(t+10);let n=t/gt,i=Math.floor(n),r=n-i;for(let[o,a]of[["x",this.X],["y",this.Y],["z",this.Z],["th",this.T],["k",this.K],["g",this.G]])e[o]=B(a[i],a[i+1],r);return e}pos(t,e,n={}){return this.at(t,n),n.x+=Math.cos(n.th)*e,n.z+=Math.sin(n.th)*e,n}project(t,e,n){let i=H(Math.round(n/gt),1,this.X.length-2),r=1e9,o=i;for(let d=Math.max(0,i-14);d<=Math.min(this.X.length-2,i+14);d++){let f=t-this.X[d],p=e-this.Z[d],m=f*f+p*p;m<r&&(r=m,o=d)}let a=this.T[o],c=t-this.X[o],l=e-this.Z[o],h=c*Math.sin(a)-l*Math.cos(a),u=c*Math.cos(a)+l*Math.sin(a);return{s:o*gt+h,d:u}}zone(t,e){for(let n=this.zones.length-1;n>=0;n--){let i=this.zones[n];if(i.type===e&&t>=i.s0&&t<=i.s1)return i}return null}index(t){let e=0,n=this.Z.length-1;for(;n-e>1;){let i=e+n>>1;this.Z[i]>t?e=i:n=i}return e}height(t,e,n){let i=this.c,r=n===void 0?this.index(e):n,o=Math.abs(t-this.X[r]),a=Math.min(90,Math.ceil(o/gt)+3),c=o>60?4:o>24?2:1,l=1e12,h=r,u=0,d=0;for(let T=Math.max(0,r-a);T<=Math.min(this.X.length-1,r+a);T+=c){let S=t-this.X[T],E=e-this.Z[T],A=S*S+E*E;A<l&&(l=A,h=T);let C=1/(A*A+4);u+=C*this.Y[T],d+=C}let f=u/d,p=this.T[h],m=(t-this.X[h])*Math.cos(p)+(e-this.Z[h])*Math.sin(p)>=0?1:-1,g=Math.sqrt(l),v=this.half+i.shoulder,M=h*gt,x=g-v,y=this.zoneW(M,"tunnel",2)>0;if(x<=(y?2.4:.3)){let T=f-.35,S=this.zoneW(M,"bridge",14);return S>0&&(T-=S*this.bridgeDepth()),T}let w=i.profile(m*x,t,e,f);w=B(f-.35,w,y?1:ct(.2,1.6,x));let _=this.zoneW(M,"bridge",22);_>0&&(w=B(w,Math.min(w,f-this.bridgeDepth()),_*ct(140,40,x)));let b=this.zoneW(M,"tunnel",2);return b>0&&(w=B(w,Math.max(w,f+15+yn(t*.02,e*.02,3)*10),b)),w}bridgeDepth(){return this.id==="coast"?40:22}zoneW(t,e,n){let i=0;for(let r=this.zones.length-1;r>=0;r--){let o=this.zones[r];if(o.type===e){if(o.s1<t-60)break;i=Math.max(i,ct(o.s0-.01,o.s0+n,t)*(1-ct(o.s1-n,o.s1+.01,t)))}}return i}};var yt={uTime:{value:0},uFogA:{value:new st},uFogS:{value:new st},uSun:{value:new I(0,1,0)},uFogD:{value:.001},uWet:{value:0},uSnow:{value:0},uLamp:{value:new Ie(32,8,8.5,0)},uLampC:{value:new st(1,.78,.5)},uLampP:{value:Array.from({length:4},()=>new Ie(0,-100,0,0))},uHLp:{value:new I},uHLf:{value:new I(0,0,-1)},uHLr:{value:new I(1,0,0)},uHL:{value:0},uHLc:{value:new st(1,.97,.9)},uBrake:{value:0},uTunC:{value:new st(1,.8,.52)},uCar:{value:new Ut},uCabin:{value:new Ie(1,1,1.3,-.5)},uTunIn:{value:0},uAmb:{value:new st(0,0,0)}},Ia={dawn:{name:"\uC0C8\uBCBD",sun:[-.85,.09,-.52],sunC:[1,.66,.5],sunI:1.5,top:[.16,.25,.46],mid:[.5,.55,.68],hor:[.93,.74,.66],glow:[1,.55,.35],gnd:[.2,.2,.22],fog:.0021,exp:1.12,env:.75,stars:.1,night:.35,cloud:.5},day:{name:"\uB0AE",sun:[.5,.68,-.38],sunC:[1,.955,.88],sunI:3.6,top:[.13,.32,.68],mid:[.36,.58,.86],hor:[.74,.84,.93],glow:[1,.95,.85],gnd:[.25,.26,.24],fog:85e-5,exp:.92,env:.8,stars:0,night:0,cloud:.48},dusk:{name:"\uD574\uC9C8\uB158",sun:[.36,.115,-.92],sunC:[1,.56,.27],sunI:3,top:[.13,.2,.42],mid:[.52,.42,.52],hor:[1,.6,.35],glow:[1,.42,.14],gnd:[.18,.15,.15],fog:.00125,exp:1,env:.75,stars:.05,night:.3,cloud:.55},night:{name:"\uBC24",sun:[-.4,.6,-.5],sunC:[.5,.62,.95],sunI:.16,top:[.006,.011,.028],mid:[.014,.022,.046],hor:[.04,.05,.08],glow:[.05,.06,.1],gnd:[.008,.009,.012],fog:.0016,exp:1.35,env:1,stars:1,night:1,cloud:.4}},zl={clear:{name:"\uB9D1\uC74C"},rain:{name:"\uBE44"},snow:{name:"\uB208"}},Ol=`
uniform vec3 uFogA, uFogS, uSun; uniform float uFogD;
vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
`,bf=`
varying vec3 vDir; uniform vec3 top,mid,hor,glow,gnd,sunC; uniform float stars,cloud,uTime,overcast,ridge,ridge2,sea,sunDisk; uniform vec3 ridgeC;
${Ol}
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
}`,Mf=new I,wf=new I,Sf=new I,Zr=class{constructor(t){this.renderer=t,this.u={top:{value:new st},mid:{value:new st},hor:{value:new st},glow:{value:new st},gnd:{value:new st},sunC:{value:new st},stars:{value:0},cloud:{value:.5},overcast:{value:0},ridge:{value:1},ridge2:{value:1},sea:{value:0},sunDisk:{value:1},ridgeC:{value:new st(.1,.14,.17)},uTime:yt.uTime,uFogA:yt.uFogA,uFogS:yt.uFogS,uSun:yt.uSun,uFogD:yt.uFogD},this.mat=new Be({uniforms:this.u,side:Wr,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vDir; void main(){ vDir=position; gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:bf}),this.mesh=new ut(new Ze(10,32,24),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.sun=new oi(16777215,3),this.sun.castShadow=!0,this.hemi=new ri(16777215,4478276,.4),this.pm=new Ui(t),this.env=null}shadow(t,e){let n=this.sun.shadow;n.mapSize.set(t,t);let i=n.camera;i.left=i.bottom=-e,i.right=i.top=e,i.near=1,i.far=160,n.bias=-35e-5,n.normalBias=.022,n.radius=2.2,i.updateProjectionMatrix()}set(t,e,n){let i=Ia[t],r=this.u,o=e==="clear"?0:e==="rain"?.92:.86;this.t=i,this.over=o;let a=(c,l)=>c.value.setRGB(l[0],l[1],l[2]);if(a(r.top,i.top),a(r.mid,i.mid),a(r.hor,i.hor),a(r.glow,i.glow),a(r.gnd,i.gnd),a(r.sunC,i.sunC),o){let c=(h,u)=>{let d=h.value,f=d.r*.3+d.g*.5+d.b*.2;d.lerp(new st(f*.94,f*.99,f*1.05),.75).multiplyScalar(u)},l=e==="rain"?.62:.86;c(r.top,l*1.4),c(r.mid,l),c(r.hor,l),r.glow.value.multiplyScalar(.12),c(r.gnd,.9)}n==="city"&&t==="night"&&(r.hor.value.setRGB(.11,.09,.09),r.mid.value.setRGB(.03,.032,.05)),r.stars.value=i.stars*(1-o),r.cloud.value=o?.75:i.cloud,r.overcast.value=o,r.sea.value=n==="coast"?1:0,r.ridge.value=n==="coast"?.5:n==="city"?.75:n==="pass"?1.5:1,r.ridgeC.value.copy(r.mid.value).multiplyScalar(.34),r.sunDisk.value=o?0:t==="night"?3:24,yt.uSun.value.set(...i.sun).normalize(),yt.uFogA.value.copy(r.hor.value).lerp(r.mid.value,.32),yt.uFogS.value.copy(yt.uFogA.value).lerp(r.glow.value,o?0:.62),t==="day"&&!o&&yt.uFogS.value.copy(yt.uFogA.value).multiplyScalar(1.12),yt.uFogD.value=i.fog*(e==="rain"?2.6:e==="snow"?3.6:1)*(n==="forest"?1.7:n==="highway"?.8:1),yt.uWet.value=e==="rain"?1:0,yt.uSnow.value=e==="snow"?1:0,this.sunI=i.sunI*(1-o*.94),this.sun.color.setRGB(...i.sunC),this.sun.intensity=this.sunI,this.sun.castShadow=this.sunI>.4,this.hemi.color.copy(r.mid.value).lerp(r.hor.value,.4),this.hemi.groundColor.copy(r.gnd.value),this.hemi.intensity=t==="night"?1.3:.85,this.night=Math.max(i.night,o*.35),this.exposure=i.exp*(o?1.12:1),this.bakeEnv(i.env)}bakeEnv(t){let e=new tn,n=this.mesh.clone();e.add(n);let i=this.u.sunDisk.value;this.u.sunDisk.value=Math.min(i,6);let r=this.env;this.env=this.pm.fromScene(e,.012,.1,100),this.u.sunDisk.value=i,r&&r.dispose(),this.envI=t}follow(t,e=t){this.mesh.position.copy(t);let n=yt.uSun.value;if(this.sun.castShadow){let i=this.sun.shadow.camera,r=(i.right-i.left)/this.sun.shadow.mapSize.x,o=Mf.set(0,1,0).cross(n).normalize(),a=wf.crossVectors(n,o),c=Math.round(e.dot(o)/r)*r,l=Math.round(e.dot(a)/r)*r,h=e.dot(n);e=Sf.set(0,0,0).addScaledVector(o,c).addScaledVector(a,l).addScaledVector(n,h)}this.sun.position.set(e.x+n.x*80,e.y+n.y*80,e.z+n.z*80),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld()}};function At(s,t={}){return s.fog=!1,s.onBeforeCompile=e=>{for(let r in yt)e.uniforms[r]=yt[r];t.uniforms&&Object.assign(e.uniforms,t.uniforms);let n=[];t.rd&&n.push("#define RD"),t.ird&&n.push("#define IRD"),t.cabin&&n.push("#define CABIN"),t.road&&n.push("#define ROAD"),t.ground&&n.push("#define GROUND"),t.near&&n.push("#define NEARL"),t.retro&&n.push("#define RETRO"),t.snow&&n.push("#define SNOWY"),t.tun&&n.push("#define TUN"),t.define&&n.push(t.define);let i=n.join(`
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
uniform float uTime,uWet,uSnow,uHL,uTunIn; uniform vec4 uLamp; uniform vec3 uLampC,uHLp,uHLf,uHLr,uHLc,uTunC,uAmb; uniform vec4 uLampP[4]; uniform mat4 uCar; uniform vec4 uCabin;
${Ol}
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
  float ao=1.-.55*smoothstep(.42,1.15,uCabin.z>50.?0.:uCabin.z-lp.y); outgoingLight*=mix(1.3*ao,.10,uTunIn);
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
#include <opaque_fragment>`),s.userData.shader=e},s.customProgramCacheKey=()=>JSON.stringify([t.rd,t.ird,t.cabin,t.road,t.ground,t.near,t.retro,t.snow,t.tun,t.define,t.key])+(t.frag||"").length+(t.emis||"").length+(t.vert||"").length+(t.rough||"").length,s}var Cs=new I;function He(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Cs.copy(t),Cs[n]=0,Cs.normalize();let l=.5*o/(o+a),h=1-Cs.angleTo(s)/c;return Math.sign(Cs[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Is=class s extends ye{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new I,l=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new I,g=.5/o;for(let v=0,M=0;v<u.length;v+=3,M+=2)switch(c.fromArray(u,v),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[v+0]=h.x*Math.sign(c.x)+l.x*r,u[v+1]=h.y*Math.sign(c.y)+l.y*r,u[v+2]=h.z*Math.sign(c.z)+l.z*r,d[v+0]=l.x,d[v+1]=l.y,d[v+2]=l.z,Math.floor(v/p)){case 0:m.set(1,0,0),f[M+0]=He(m,l,"z","y",r,n),f[M+1]=1-He(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),f[M+0]=1-He(m,l,"z","y",r,n),f[M+1]=1-He(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),f[M+0]=1-He(m,l,"x","z",r,t),f[M+1]=He(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),f[M+0]=1-He(m,l,"x","z",r,t),f[M+1]=1-He(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),f[M+0]=1-He(m,l,"x","y",r,t),f[M+1]=1-He(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),f[M+0]=He(m,l,"x","y",r,t),f[M+1]=1-He(m,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};function $e(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new xt,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Hl(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let m=0;m<o[h].length;++m)f.push(o[h][m][d]);let p=Hl(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Hl(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new kt(o,e,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let m=h.getComponent(d,p);a.setComponent(d+u,p,m)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var Se="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif";function se(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function ee(s,t={}){let e=new ps(s);return e.colorSpace=t.linear?Li:xe,e.anisotropy=t.aniso||4,t.repeat&&(e.wrapS=e.wrapT=Si),e}function ci(s,t,e,n={}){let i=new Ti(s,t,e,Xr);return i.colorSpace=n.srgb?xe:Li,i.wrapS=i.wrapT=n.clamp?jn:Si,i.magFilter=mn,i.minFilter=Gr,i.generateMipmaps=!0,i.anisotropy=n.aniso||8,i.needsUpdate=!0,i}function Bi(s,t,e){let n=Array.from({length:t*t},()=>e()),i=new Float32Array(s*s);for(let r=0;r<s;r++)for(let o=0;o<s;o++){let a=o/s*t,c=r/s*t,l=Math.floor(a),h=Math.floor(c),u=a-l,d=c-h;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=(p,m)=>n[m%t*t+p%t];i[r*s+o]=B(B(f(l,h),f(l+1,h),u),B(f(l,h+1),f(l+1,h+1),u),d)}return i}function $r(s,t,e){let n=new Uint8Array(t*t*4),i=(r,o)=>s[(o+t)%t*t+(r+t)%t];for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=(i(o-1,r)-i(o+1,r))*e,c=(i(o,r-1)-i(o,r+1))*e,l=Math.hypot(a,c,1),h=(r*t+o)*4;n[h]=(a/l*.5+.5)*255,n[h+1]=(c/l*.5+.5)*255,n[h+2]=(1/l*.5+.5)*255,n[h+3]=255}return n}function Vl(){let t=Zt(5),e=Bi(256,128,t),n=Bi(256,32,t),i=Bi(256,6,t),r=new Float32Array(256*256),o=new Uint8Array(256*256*4);for(let a=0;a<256*256;a++){let c=t();r[a]=e[a]*.6+c*.5+n[a]*.2;let l=108+(e[a]-.5)*30+(c-.5)*30+(n[a]-.5)*14+(i[a]-.5)*14+(c>.99?34:0);o[a*4]=l,o[a*4+1]=l,o[a*4+2]=l*1.015,o[a*4+3]=255}return{map:ci(o,256,256,{srgb:!0,aniso:8}),normalMap:ci($r(r,256,.7),256,256)}}function Wl(){let t=Zt(9),e=Bi(256,100,t),n=Bi(256,24,t),i=Bi(256,5,t),r=new Float32Array(256*256),o=new Uint8Array(256*256*4);for(let a=0;a<256*256;a++){r[a]=e[a]*.7+n[a]*.8;let c=128+(e[a]-.5)*110+(n[a]-.5)*60+(i[a]-.5)*30;o[a*4]=H(c,0,255),o[a*4+1]=H(c*1,0,255),o[a*4+2]=H(c*.95,0,255),o[a*4+3]=255}return{map:ci(o,256,256,{srgb:!0}),normalMap:ci($r(r,256,1.6),256,256)}}function Gl(s=1){let e=Zt(21),n=new Float32Array(256*256).fill(9),i=[];for(let c=0;c<900;c++)i.push([e()*256,e()*256]);let r=16,o={};for(let c of i){let l=Math.floor(c[0]/r)+","+Math.floor(c[1]/r);(o[l]=o[l]||[]).push(c)}let a=256/r;for(let c=0;c<256;c++)for(let l=0;l<256;l++){let h=99,u=99,d=Math.floor(l/r),f=Math.floor(c/r);for(let p=-1;p<2;p++)for(let m=-1;m<2;m++)for(let g of o[(d+m+a)%a+","+(f+p+a)%a]||[]){let v=Math.abs(g[0]-l),M=Math.abs(g[1]-c);v>256/2&&(v=256-v),M>256/2&&(M=256-M);let x=Math.hypot(v,M);x<h?(u=h,h=x):x<u&&(u=x)}n[c*256+l]=Math.min((u-h)/3,1)+e()*.08}return ci($r(n,256,1.4*s),256,256)}function Xl(){let t=Zt(4),e=new Float32Array(16384);for(let n=0;n<128;n++)for(let i=0;i<128;i++){let r=i%8,o=n%8,a=(Math.floor(i/8)+Math.floor(n/8))%2;e[n*128+i]=Math.sin(a?(r+.5)/8*3.14:(o+.5)/8*3.14)+t()*.35}return ci($r(e,128,1.3),128,128)}function ql(s,t,e=1,n=1){let[i,r]=se(512,256),o=Zt(e);r.fillStyle=s,r.fillRect(0,0,512,256);for(let a=0;a<230;a++){let c=o()*256,l=o()*.22+.03;r.strokeStyle=o()<.72?t:"#fff3da",r.globalAlpha=o()<.72?l:l*.35,r.lineWidth=o()*1.8+.3,r.beginPath();let h=o()*9,u=o()*5+1;for(let d=0;d<=512;d+=16)r.lineTo(d,c+Math.sin(d/512*6.28+h)*u+Math.sin(d/256*6.28+c*.03)*3);r.stroke()}r.globalAlpha=.5*n,r.strokeStyle=t;for(let a=0;a<700;a++){let c=o()*512,l=o()*256;r.lineWidth=.6,r.beginPath(),r.moveTo(c,l),r.lineTo(c+4+o()*14,l),r.stroke()}return r.globalAlpha=1,ee(i,{repeat:!0})}function Yl(){let[s,t]=se(64,64);t.fillStyle="#0c0d0f",t.fillRect(0,0,64,64);for(let e=0;e<8;e++)for(let n=0;n<8;n++){let i=(n+e)%4<2,r=i?t.createLinearGradient(n*8,0,n*8+8,0):t.createLinearGradient(0,e*8,0,e*8+8);r.addColorStop(0,"#15171a"),r.addColorStop(.5,i?"#3a3e44":"#25282d"),r.addColorStop(1,"#101214"),t.fillStyle=r,t.fillRect(n*8,e*8,8,8)}return ee(s,{repeat:!0})}function Zl(){let[t,e]=se(1024,512),n=Zt(77),i=(f,p,m)=>{e.save(),e.translate(f*256,p*256),e.beginPath(),e.rect(2,2,252,252),e.clip(),m(),e.restore()},r=(f,p,m,g,v,M)=>{e.save(),e.translate(f,p),e.rotate(v),e.fillStyle=M,e.beginPath(),e.moveTo(-m,0),e.quadraticCurveTo(0,-g,m,0),e.quadraticCurveTo(0,g,-m,0),e.fill(),e.restore()},o=(f,p=0)=>`rgb(${H(f*.94+p,0,255)|0},${H(f,0,255)|0},${H(f*.72,0,255)|0})`;i(0,0,()=>{e.strokeStyle="rgb(66,56,44)";for(let f=0;f<16;f++){let p=n()*6.28,m=40+n()*70;e.lineWidth=2.4,e.beginPath(),e.moveTo(128,134),e.quadraticCurveTo(128+Math.cos(p)*m*.5+n()*12,134+Math.sin(p)*m*.5,128+Math.cos(p)*m,134+Math.sin(p)*m),e.stroke()}for(let f=0;f<3;f++)for(let p=0;p<420;p++){let m=n()*6.28,g=Math.pow(n(),.55)*116*(.72+.28*Math.sin(m*5+1)),v=128+Math.cos(m)*g,M=128+Math.sin(m)*g*.92;r(v,M,5+n()*5,3.4+n()*3,n()*6.28,o(70+f*42+(128-M)*.32+n()*46,n()*12))}}),i(1,0,()=>{for(let f=0;f<15;f++){let p=-.1+f/14*3.34+(n()-.5)*.2,m=70+n()*52,g=Math.cos(p)*m,v=-Math.sin(p)*m*.86+40;e.strokeStyle="rgb(80,62,46)",e.lineWidth=2.2,e.beginPath(),e.moveTo(128,168),e.lineTo(128+g,128+v),e.stroke();for(let M=0;M<90;M++){let x=.2+n()*.85,y=128+g*x,w=168+(v-40)*x,_=p+(n()-.5)*2.6,b=11+n()*13;e.strokeStyle=o(64+n()*86+(128-w)*.25,0),e.lineWidth=1.3,e.beginPath(),e.moveTo(y,w),e.lineTo(y+Math.cos(_)*b,w-Math.sin(_)*b),e.stroke()}}}),i(2,0,()=>{e.strokeStyle="rgb(74,62,50)",e.lineWidth=9,e.beginPath(),e.moveTo(128,256),e.lineTo(128,130),e.stroke(),e.lineWidth=4;for(let p=0;p<7;p++)e.beginPath(),e.moveTo(128,190-p*9),e.lineTo(128+(p%2?1:-1)*(36+n()*26),140-p*11),e.stroke();let f=[];for(let p=0;p<15;p++){let m=n()*6.28,g=Math.sqrt(n());f.push([128+Math.cos(m)*g*68,100+Math.sin(m)*g*62,26+n()*20])}f.sort((p,m)=>m[1]-p[1]);for(let[p,m,g]of f)for(let v=0;v<230;v++){let M=n()*6.28,x=Math.pow(n(),.6)*g,y=p+Math.cos(M)*x,w=m+Math.sin(M)*x;r(y,w,2.6+n()*2.6,2+n()*1.6,n()*6.28,o(66+(m+g-w)/g*46+(128-m)*.34+n()*40,n()*10))}}),i(3,0,()=>{e.strokeStyle="rgb(78,60,46)",e.lineWidth=6,e.beginPath(),e.moveTo(128,256),e.lineTo(128,20),e.stroke();for(let f=0;f<26;f++){let p=226-f*8.3,m=(1-f/27)*78*(.8+n()*.35)+4;for(let g=0;g<120;g++){let v=(n()-.5)*2,M=128+v*m,x=p+Math.abs(v)*m*.34-n()*8;e.strokeStyle=o(48+(1-Math.abs(v))*26+n()*62,0),e.lineWidth=1.5,e.beginPath(),e.moveTo(M,x),e.lineTo(M+(v>0?1:-1)*(3+n()*7),x+3+n()*5),e.stroke()}}}),i(0,1,()=>{for(let f=0;f<260;f++){let p=14+n()*228,m=60+n()*165*(1-Math.abs(p-128)/190),g=(n()-.5)*60;e.strokeStyle=o(74+n()*118,8+n()*26),e.lineWidth=1.6+n()*2.2,e.beginPath(),e.moveTo(p,256),e.quadraticCurveTo(p+g*.2,256-m*.6,p+g,256-m),e.stroke()}}),i(1,1,()=>{for(let f=0;f<60;f++){let p=40+n()*176,m=130+n()*105,g=(n()-.3)*70;e.strokeStyle=`rgb(${150+n()*50|0},${132+n()*40|0},${88+n()*30|0})`,e.lineWidth=1.8,e.beginPath(),e.moveTo(p,256),e.quadraticCurveTo(p,256-m*.7,p+g,256-m),e.stroke();for(let v=0;v<24;v++){let M=n();e.strokeStyle=`rgba(${220+n()*35|0},${206+n()*30|0},${176+n()*30|0},.9)`,e.lineWidth=1.5;let x=p+g*(.72+M*.32),y=256-m*(.8+M*.22);e.beginPath(),e.moveTo(x,y),e.lineTo(x+4+n()*12,y+3+n()*9),e.stroke()}}}),i(2,1,()=>{for(let f=0;f<3;f++)for(let p=0;p<520;p++){let m=n()*3.3-.08,g=Math.pow(n(),.5)*(88+22*Math.sin(m*6)),v=128+Math.cos(m)*g*1.08,M=246-Math.sin(m)*g*1.35;r(v,M,4+n()*4,2.6+n()*2.4,n()*6.28,o(58+f*36+(250-M)*.3+n()*42,n()*10))}}),i(3,1,()=>{let f=(p,m,g,v,M)=>{if(v<6)return;let x=p+Math.cos(g)*v,y=m-Math.sin(g)*v;e.strokeStyle=`rgb(${88+n()*24|0},${76+n()*20|0},${66+n()*16|0})`,e.lineWidth=M,e.beginPath(),e.moveTo(p,m),e.lineTo(x,y),e.stroke();let w=M>5?3:2;for(let _=0;_<w;_++)f(x,y,g+(n()-.5)*1.25,v*(.66+n()*.2),M*.66)};f(128,256,1.57,54,9)});let a=e.getImageData(0,0,256*4,256*2),c=a.data,l=[];for(let f=0;f<2;f++)for(let p=0;p<4;p++){let m=0,g=0,v=0,M=0;for(let x=0;x<256;x+=3)for(let y=0;y<256;y+=3){let w=((f*256+x)*256*4+p*256+y)*4;c[w+3]>200&&(m+=c[w],g+=c[w+1],v+=c[w+2],M++)}l.push([m/M,g/M,v/M])}let h=new Uint8Array(c.length),u=256*4,d=256*2;for(let f=0;f<d;f++)for(let p=0;p<u;p++){let m=(f*u+p)*4,g=((d-1-f)*u+p)*4,v=l[(f>=256?4:0)+Math.floor(p/256)],M=c[m+3]/255;for(let x=0;x<3;x++)h[g+x]=B(v[x],c[m+x],M>.02?1:0);h[g+3]=c[m+3]}return ci(h,u,d,{srgb:!0,clamp:!0,aniso:2})}function $l(){let[s,t]=se(64,64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.12,"rgba(255,255,255,.62)"),e.addColorStop(.35,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),ee(s)}var Rt={W:2048,H:1024,side:[0,0,1536,560],top:[0,568,1536,448],front:[1544,0,500,500],back:[1544,512,500,500]};function Ps(s){let t=-s.wb/2,e=s.wb/2,n=t-s.fo,i=n+s.L,r=s.W/2,o={b:s,zf:t,zr:e,zN:n,zT:i,w2:r},a=m=>typeof m=="string"?{n,t:i,f:t,r:e}[m[0]]+parseFloat(m.slice(1)||0):m;o.top=Ni(s.top.map(([m,g])=>[a(m),g])),o.roof=Ni(s.roof.map(([m,g])=>[a(m),g])),o.gz0=a(s.roof[0][0]),o.gz1=a(s.roof[s.roof.length-1][0]);let c=s.nose||.5,l=s.tail||.35,h=s.noseW||.8,u=s.tailW||.86,d=s.planExp||2.4;o.w=m=>{let g=1;m<n+c&&(g=B(h,1,Math.pow(1-Math.pow(1-H((m-n)/c,0,1),d),1/d))),m>i-l&&(g=Math.min(g,B(u,1,Math.pow(1-Math.pow(1-H((i-m)/l,0,1),d),1/d))));let v=B(1,s.wasp||1,Math.exp(-Math.pow((m-(t+e)/2)/.75,2)));return r*g*v};let f=s.noseLow||.24,p=s.tailLow||.3;return o.arch=s.R*1.09,o.bot=m=>{let g=s.sill;g=B(g,f,1-ct(n,t-o.arch*.9,m)),g=B(g,p,ct(e+o.arch*.9,i,m));for(let v of[t,e]){let M=Math.abs(m-v);M<o.arch&&(g=Math.max(g,s.R+Math.sqrt(o.arch*o.arch-M*M)-0))}return g},o.flare=m=>(s.flareF??.03)*Math.exp(-Math.pow((m-t)/(s.R*1.5),2))+(s.flareR??.04)*Math.exp(-Math.pow((m-e)/(s.R*1.6),2)),o.fend=m=>(s.fendF||0)*Math.exp(-Math.pow((m-t)/.55,2))+(s.fendR||0)*Math.exp(-Math.pow((m-e)/.6,2)),o}var tc=(s,t)=>{let e=s.length-1,n=t*e,i=Math.min(Math.floor(n),e-1),r=n-i,o=f=>s[H(f,0,e)],a=Ef(1-r)/6,c=(3*r*r*r-6*r*r+4)/6,l=(-3*r*r*r+3*r*r+3*r+1)/6,h=r*r*r/6,u=i===0?[2*s[0][0]-s[1][0],2*s[0][1]-s[1][1]]:o(i-1),d=i===e-1?[2*s[e][0]-s[e-1][0],2*s[e][1]-s[e-1][1]]:o(i+2);return[a*u[0]+c*o(i)[0]+l*o(i+1)[0]+h*d[0],a*u[1]+c*o(i)[1]+l*o(i+1)[1]+h*d[1]]},Ef=s=>s*s*s;function zi(s,t,e){let n=s.b,i=s.w(t),r=s.bot(t),o=Math.max(s.top(t),r+.03),a=o-r,c=s.flare(t),l=s.fend(t),h=n.shoulder||.93,u=f=>r+a*f,d=n.crown??.035;return tc([[i*.93,r],[i*.985+c*.7,u(.1)],[i+c,u(.36)],[i*(n.mid||.985)+c*.8,u(.62)],[i*B(1,h,.35)+c*.6,u(.86)+l*.5],[i*h*.97+c*.2,o+l*1.1],[i*.66,o+d*.35+l*.35],[i*.33,o+d*.85],[0,o+d]],e)}function _n(s,t,e){let n=s.b,i=s.top(t)+(n.crown??.035)*.2,r=Math.max(s.roof(t),i+.004),o=r-i,a=s.w(t)*(n.shoulder||.93)*(n.gb||.95),c=n.H-s.top(0),l=B(a,n.roofW/2,H(o/c,0,1)),h=H(o/.3,0,1),u=(n.crownR??.05)*H(o/.4,0,1);return tc([[a,i],[B(a,l,.4),i+(o-u)*.42],[B(a,l,.86),i+(o-u)*.86],[l-.05*h,i+o-u*.8],[l*.62,r-u*.22],[l*.3,r],[0,r]],e)}var Pa=(s,t,e,n,i)=>{t[e*2]=(Rt[s][0]+H(n,.004,.996)*Rt[s][2])/Rt.W,t[e*2+1]=1-(Rt[s][1]+H(i,.007,.993)*Rt[s][3])/Rt.H},ec=(s,t,e,n,i,r,o)=>{i=Math.abs(i),t==="side"?Pa(t,e,n,(o-s.zN)/s.b.L,1-r/2.05):t==="top"?Pa(t,e,n,(o-s.zN)/s.b.L,i/1.1):Pa(t,e,n,i/1.1,1-r/2.05)};function Kl(s,t,e,n,i){let r=n+1,o=e.length,a=new Float32Array(o*r*3),c=[];e.forEach((x,y)=>{for(let w=0;w<=n;w++){let _=t(s,x,w/n);a.set([_[0],_[1],x],(y*r+w)*3)}});for(let x=0;x<o-1;x++)for(let y=0;y<n;y++){let w=x*r+y;c.push(w,w+1,w+r,w+1,w+r+1,w+r)}let l=new xt;l.setAttribute("position",new kt(a,3)),l.setIndex(c),l.computeVertexNormals();let h=l.attributes.normal;for(let x=0;x<o;x++){let y=x*r+n,w=h.getY(y),_=h.getZ(y),b=Math.hypot(w,_)||1;h.setXYZ(y,0,w/b,_/b)}let u=(x,y)=>{let w=[0,0,0];for(let b of[x*r+y,x*r+y+1,(x+1)*r+y,(x+1)*r+y+1])w[0]+=h.getX(b),w[1]+=h.getY(b),w[2]+=h.getZ(b);let _=Math.hypot(...w)||1;return w.map(b=>b/_)},d=0;for(;e[d]<(e[0]+e[o-1])/2;)d++;let f=0;for(;f<n&&u(d,f)[1]<.62;)f++;let p=e.map((x,y)=>{if(y>=o-1||t!==zi)return 0;let w=0,_=0;for(let b=1;b<f;b++){let T=u(y,b);w+=Math.abs(T[0]),_+=Math.abs(T[2])}return _>w?y<o/2?1:2:0}),m=[],g=[],v=[];for(let x of[1,-1])for(let y=0;y<o-1;y++)for(let w=0;w<n;w++){if(i&&!i((e[y]+e[y+1])/2,(w+.5)/n))continue;let _=u(y,w),b=w>=f?"top":"side";p[y]?b=_[1]>.5?"top":p[y]===1?"front":"back":b==="top"&&_[1]<.42&&t===zi&&(b=_[2]<0?"front":"back");let T=y*r+w,S=x>0?[T,T+1,T+r,T+1,T+r+1,T+r]:[T,T+r,T+1,T+1,T+r,T+r+1];for(let E of S){let A=a[E*3],C=a[E*3+1],P=a[E*3+2];m.push(A*x,C,P),g.push(h.getX(E)*x,h.getY(E),h.getZ(E)),ec(s,b,v,v.length/2,A,C,P)}}let M=new xt;return M.setAttribute("position",new lt(m,3)),M.setAttribute("normal",new lt(g,3)),M.setAttribute("uv",new lt(v,2)),M}function Tf(s,t,e){let n=s.toNonIndexed(),i=n.attributes.position,r=new Float32Array(i.count*2);for(let o=0;o<i.count;o++)ec(t,e,r,o,i.getX(o),i.getY(o),i.getZ(o));return n.setAttribute("uv",new kt(r,2)),n}function Af(s,t,e=0){let n=e?.5:1,i=()=>{let[E,A]=se(Rt.W*n,Rt.H*n);return A.scale(n,n),[E,A]},[r,o]=i(),[a,c]=i(),[l,h]=i(),u=t.b,d=u.L,f=2.05;o.fillStyle="#fff",o.fillRect(0,0,Rt.W,Rt.H),c.fillStyle="rgb(255,60,30)",c.fillRect(0,0,Rt.W,Rt.H),h.fillStyle="#000",h.fillRect(0,0,Rt.W,Rt.H);let p={side:(E,A)=>[Rt.side[0]+(E-t.zN)/d*Rt.side[2],Rt.side[1]+(1-A/f)*Rt.side[3]],top:(E,A)=>[Rt.top[0]+(E-t.zN)/d*Rt.top[2],Rt.top[1]+A/1.1*Rt.top[3]],front:(E,A)=>[Rt.front[0]+E/1.1*Rt.front[2],Rt.front[1]+(1-A/f)*Rt.front[3]],back:(E,A)=>[Rt.back[0]+E/1.1*Rt.back[2],Rt.back[1]+(1-A/f)*Rt.back[3]]},m={side:Rt.side[2]/d,top:Rt.top[2]/d,front:Rt.front[2]/1.1,back:Rt.back[2]/1.1},g=(E,A)=>{let C=Rt[E];for(let P of[o,c,h])P.save(),P.beginPath(),P.rect(...C),P.clip();A();for(let P of[o,c,h])P.restore()},v=(E,A,C,P,L)=>{E.beginPath();let F=C.map(D=>p[A](D[0],D[1]));if(L){let D=F.length,N=(O,G)=>[(O[0]+G[0])/2,(O[1]+G[1])/2];if(P){let O=N(F[D-1],F[0]);E.moveTo(...O);for(let G=0;G<D;G++)E.quadraticCurveTo(...F[G],...N(F[G],F[(G+1)%D]))}else{E.moveTo(...F[0]);for(let O=1;O<D-1;O++)E.quadraticCurveTo(...F[O],...O===D-2?F[D-1]:N(F[O],F[O+1]))}}else F.forEach((D,N)=>N?E.lineTo(...D):E.moveTo(...D));P&&E.closePath()},M={fill(E,A,C,P,L=0){v(o,E,A,1,L),o.fillStyle=C,o.fill(),v(c,E,A,1,L),c.fillStyle=`rgb(${P[0]*255},${P[1]*255},${P[2]*255})`,c.fill(),v(h,E,A,1,L),h.fillStyle="#000",h.fill()},line(E,A,C,P,L,F=0){for(let[D,N]of[[o,P],[c,L&&`rgb(${L[0]*255},${L[1]*255},${L[2]*255})`]])N&&(v(D,E,A,0,F),D.lineWidth=C*m[E],D.lineCap="round",D.lineJoin="round",D.strokeStyle=N,D.stroke())},glow(E,A,C,P,L,F=0){v(h,E,A,L,F),L&&(h.fillStyle=P,h.fill()),C&&(h.lineWidth=C*m[E],h.lineCap="round",h.lineJoin="round",h.strokeStyle=P,h.stroke())},cut(E,A,C=0){M.line(E,A,.014,"rgba(12,12,14,.35)",null,C),M.line(E,A,.006,"rgba(5,5,6,.95)",[.1,.9,0],C)},slats(E,A,C,P,L,F){o.save(),v(o,E,A,1,C),o.clip();let D=A.map(tt=>p[E](...tt)),N=Math.min(...D.map(tt=>tt[0])),O=Math.max(...D.map(tt=>tt[0])),G=Math.min(...D.map(tt=>tt[1])),nt=Math.max(...D.map(tt=>tt[1]));o.strokeStyle=F,o.lineWidth=2;for(let tt=1;tt<P;tt++){let K=tt/P;o.beginPath(),L==="h"?(o.moveTo(N,B(G,nt,K)),o.lineTo(O,B(G,nt,K))):L==="v"?(o.moveTo(B(N,O,K),G),o.lineTo(B(N,O,K),nt)):(o.moveTo(B(N-(nt-G),O,K),nt),o.lineTo(B(N,O+(nt-G),K),G)),o.stroke()}o.restore()},x:o,o:c,e:h,V:p,sc:m},x=["#0a0d10",[0,.06,0]],y=["#0c0d0e",[0,.35,.1]],w=["#17181a",[0,.85,0]],_=["#d9dde0",[0,.16,1]];Object.assign(M,{GLASS:x,BLK:y,MAT:w,CHR:_});let b=E=>typeof E=="string"?{n:t.zN,t:t.zT,f:t.zf,r:t.zr}[E[0]]+parseFloat(E.slice(1)||0):E,T=E=>E.map(([A,C])=>[b(A),C]);M.Zs=T,M.tz=b;let S=s.skin;return g("top",()=>{let E=t.gz0,A=t.gz1,C=b(S.ws||0),P=b(S.rw||0),L=u.roofW/2,F=O=>{let G=H((O-E)/(C-E),0,1);return B(t.w(E)*(u.shoulder||.93)*(u.gb||.95)-.1,L-.09,G)},D=O=>{let G=H((A-O)/(A-P),0,1);return B(t.w(A)*(u.shoulder||.93)*(u.gb||.95)-.16,L-.13,G)};if(!S.open){let O=[];for(let nt=0;nt<=8;nt++){let tt=B(E+.02,C,nt/8);O.push([tt,F(tt)])}M.fill("top",[[E-.03,-.1],[E-.03,F(E)+.02],...O,[C+.02,-.1]],...y),M.fill("top",[[E+.05,-.1],...O.slice(1).map(([nt,tt])=>[nt-0,tt-.035]),[C-.03,-.1]],...x);let G=[];for(let nt=0;nt<=8;nt++){let tt=B(P,A-.02,nt/8);G.push([tt,D(tt)])}S.noRear||(M.fill("top",[[P-.02,-.1],...G,[A+.02,-.1]],...y),M.fill("top",[[P+.03,-.1],...G.map(([nt,tt])=>[nt+0,tt-.035]),[A-.06,-.1]],...x)),S.roofGlass&&M.fill("top",[[C+.05,-.1],[C+.05,L-.13],[P-.06,L-.14],[P-.06,-.1]],...x),S.roofCol&&M.fill("top",[[C+.02,-.1],[C+.02,L+.1],[P-.02,L+.1],[P-.02,-.1]],...S.roofCol)}let N=b(S.hood||"n0.25");M.cut("top",[[E-.04,0],[E-.05,t.w(E)*.8],[B(E,N,.5),t.w(B(E,N,.5))*.8],[N+.12,t.w(N)*.72],[N,0]],1),M.cut("top",[[A+.05,0],[A+.05,t.w(A)*.74],[t.zT-.12,t.w(t.zT-.12)*.76],[t.zT-.05,0]])}),g("side",()=>{if(S.clad){let A=[];for(let C=0;C<=240;C++){let P=B(t.zN,t.zT,C/240),L=Math.min(Math.abs(P-t.zf),Math.abs(P-t.zr));A.push([P,t.bot(P)+(L<t.arch?.05:S.clad)])}M.fill("side",[[t.zN-.1,0],...A,[t.zT+.1,0]],...w);for(let C of[t.zf,t.zr]){let P=[];for(let L=0;L<=24;L++){let F=Math.PI*L/24;P.push([C+Math.cos(F)*(t.arch+.055+S.clad*.12),u.R+Math.sin(F)*(t.arch+.055+S.clad*.12)])}M.fill("side",[[C+t.arch+.1,0],...P,[C-t.arch-.1,0]],...w)}}else{let E=[];for(let A=0;A<=240;A++){let C=B(t.zN,t.zT,A/240),P=Math.min(Math.abs(C-t.zf),Math.abs(C-t.zr));E.push([C,t.bot(C)+(P<t.arch?.012:.045)])}M.fill("side",[[t.zN-.1,0],...E,[t.zT+.1,0]],...y)}if(S.dlo&&!S.open){let E=T(S.dlo);S.trim&&M.line("side",[...E,E[0],E[1]],.045,S.trim==="chrome"?_[0]:y[0],S.trim==="chrome"?_[1]:y[1],0),M.fill("side",E,...y);let A=E.reduce((P,L)=>P+L[0],0)/E.length,C=E.reduce((P,L)=>P+L[1],0)/E.length;M.fill("side",E.map(([P,L])=>[P+H(A-P,-.03,.03),L+H(C-L,-.022,.022)]),...x);for(let P of S.pillars||[]){let L=b(P);M.fill("side",[[L-.035,.6],[L-.005,2],[L+.05,2],[L+.03,.6]],...y)}}for(let E of S.doors||[])M.cut("side",T(E),1);for(let[E,A]of S.handles||[]){let C=b(E);S.flush?(M.line("side",[[C-.09,A],[C+.09,A]],.03,"rgba(0,0,0,.35)"),M.line("side",[[C-.085,A],[C+.085,A]],.018,"#e9e9e9")):(M.line("side",[[C-.08,A-.012],[C+.08,A-.012]],.034,"rgba(0,0,0,.45)"),M.line("side",[[C-.09,A],[C+.09,A]],.02,...S.trim==="chrome"?_:["#fff"]))}}),S.draw(M,t,g),{map:ee(r,{aniso:8}),orm:ee(a,{linear:1,aniso:8}),em:ee(l,{linear:1})}}function La(s,t,e={}){let n={uPaint:{value:new st(t)},uFlake:{value:e.flake||0},uOrm:{value:s.orm},uEm:{value:s.em},uHead:{value:0},uTail:{value:0},uTurn:{value:new Y}},i=At(new Nn({map:s.map,roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1,shadowSide:Xt}),{near:1,key:"paint",uniforms:n,fHead:"uniform vec3 uPaint; uniform float uFlake,uHead,uTail; uniform vec2 uTurn; uniform sampler2D uOrm,uEm; vec4 gO; varying float vSide;",vHead:"varying float vSide;",vert:"vSide=position.x;",frag:"gO=texture2D(uOrm,vMapUv); { vec3 pc=uPaint; float fl=nh(floor(vMapUv*3000.)); pc*=1.+uFlake*(fl-.4)*.16; diffuseColor.rgb*=mix(vec3(1.),pc,smoothstep(0.,.3,gO.r)); }",rough:"roughnessFactor=mix(gO.g,.34,gO.r);",emis:"metalnessFactor=mix(gO.b,uFlake*.55,gO.r); { vec3 q=texture2D(uEm,vMapUv).rgb; totalEmissiveRadiance+=q.g*vec3(1.,.97,.92)*uHead+q.r*vec3(1.,.035,.02)*uTail+q.b*vec3(1.,.36,.02)*(vSide<0.?uTurn.x:uTurn.y); }"});return i.userData.u=n,i}function Oi(s,t=0){let e=Ps(s.body),n=s.body,i=[],r=t?26:74,o=_=>i.push(_);for(let _=0;_<=r;_++){let b=_/r;o(B(e.zN,e.zT,b))}for(let _=1;_<(t?4:12);_++){let b=Math.pow(_/(t?4:12),2)*.32;o(e.zN+b),o(e.zT-b)}for(let _ of[e.zf,e.zr])for(let b=0;b<=(t?6:16);b++)o(_-e.arch*Math.cos(Math.PI*b/(t?6:16))*.9999);i.sort((_,b)=>_-b);let a=i.filter((_,b)=>!b||_-i[b-1]>.0015),c=t?9:26,l=e.gz0,h=e.gz1,u=[];u.push(Kl(e,zi,a,c,s.skin.open?(_,b)=>!(_>l+.02&&_<h-.02&&zi(e,_,b)[0]<e.w(_)*.86):(_,b)=>!(_>l+.1&&_<h-.12&&zi(e,_,b)[0]<_n(e,_,0)[0]-.012)));for(let[_,b]of[[e.zN,1],[e.zT,-1]]){let T=[],S=[];for(let L=0;L<=c;L++)T.push(zi(e,_,L/c));let E=[],A=[],C=8;for(let L=0;L<=c;L++)for(let F=-C;F<=C;F++){let D=T[L];E.push(D[0]*F/C,D[1],_-b*.045*(1-Math.pow(Math.abs(F/C),3))*Math.sin(Math.PI*H(L/c,0,1)))}for(let L=0;L<c;L++)for(let F=0;F<2*C;F++){let D=L*(2*C+1)+F,N=D+1,O=D+2*C+1,G=O+1;b>0?A.push(D,O,N,N,O,G):A.push(D,N,O,N,G,O)}let P=new xt;P.setAttribute("position",new lt(E,3)),P.setIndex(A),P.computeVertexNormals(),u.push(Tf(P,e,b>0?"front":"back"))}if(!s.skin.open){let _=[];for(let b=0;b<=(t?16:46);b++)_.push(B(l,h,b/(t?16:46)));u.push(Kl(e,_n,_,t?7:20))}let d=new Lt,f=$e(u.map(_=>{for(let b in _.attributes)["position","normal","uv"].includes(b)||_.deleteAttribute(b);return _})),p=Af(s,e,t),m=La(p,s.colors[0],{flake:s.flake??.5}),g=new ut(f,m);g.castShadow=!0,g.receiveShadow=!t,d.add(g);let v=At(new vt({color:723724,roughness:.95}),{near:1,key:"dark"}),M=[];for(let _ of[e.zf,e.zr]){let b=new Ot(e.arch*.975,e.arch*.975,n.W*.76,t?10:20,1,!1);b.rotateZ(Math.PI/2),b.translate(0,n.R,_),M.push(b.toNonIndexed())}{let _=new ye(n.W*.84,.1,n.L*.86);_.translate(0,n.sill+.08,(e.zN+e.zT)/2),M.push(_.toNonIndexed())}let x=new ut($e(M),v);x.castShadow=!0,d.add(x),d.userData={S:e,mat:m,mesh:g,dark:v,wheels:[],tx:p,well:x};let y={paint:[],black:[],chrome:[]};for(let _ of s.extra?s.extra(e,ft):[])y[_.m||"black"].push(_.g.index?_.g.toNonIndexed():_.g);for(let _ in y)if(y[_].length){let b=_==="paint"?If(s,m):_==="chrome"?Rf():Cf(),T=new ut($e(y[_].map(S=>{for(let E in S.attributes)["position","normal","uv"].includes(E)||S.deleteAttribute(E);return S})),b);T.castShadow=!0,T.userData.kind=_,d.add(T),(d.userData.extra=d.userData.extra||[]).push(T)}let w=Lf(s,t);for(let[_,b]of[[-1,e.zf],[1,e.zf],[-1,e.zr],[1,e.zr]]){let T=new Lt,S=new Lt;S.add(...w.map(E=>E.clone())),_<0&&(S.rotation.y=Math.PI),T.add(S),T.position.set(_*(n.W/2-n.tw/2-(n.inset??.015)),n.R,b),T.userData.spin=S,d.add(T),d.userData.wheels.push(T)}if(!t)for(let[_,b,T]of[[e.zN-.052+(n.plateF||0),Math.PI,n.plateFy??.36],[e.zT+.052-(n.plateR||0),0,n.plateRy??.55]]){let S=new ut(new te(.52,.11),Pf(s.plate,s.ev));S.position.set(0,T,_),S.rotation.y=b,d.add(S)}return d}var jl,Ql,Rf=()=>jl||(jl=At(new vt({color:14672870,roughness:.16,metalness:1}),{near:1,key:"chr"})),Cf=()=>Ql||(Ql=At(new vt({color:1184532,roughness:.42,metalness:.1}),{near:1,key:"blk"}));function If(s,t){let e=At(new Nn({color:s.colors[0],roughness:.34,metalness:(s.flake??.5)*.55,clearcoat:1,clearcoatRoughness:.05}),{near:1,key:"pext"});return t.userData.ext=e,e}var ft={rbox(s,t,e,n,i,r,o,a=0,c=0,l=0){let h=new Is(s,t,e,3,Math.min(n,s/2,t/2,e/2)*.98);return h.applyMatrix4(new Ut().makeRotationFromEuler(new Pe(a,c,l))),h.translate(i,r,o),h},tube(s,t,e=24,n=8){return new Ts(new Ci(s.map(r=>new I(...r))),e,t,n)},mirrors(s,t,e,n=.2,i=.13,r="paint",o=.02){let a=[];s.mir={x:s.w(e)+o+n*.42,y:t,z:e,w:n,h:i};for(let c of[-1,1]){let l=c*(s.w(e)+o+n*.42),h=new Ze(1,18,12),u=h.attributes.position;for(let d=0;d<u.count;d++){let f=u.getX(d),p=u.getY(d),m=u.getZ(d),g=v=>Math.sign(v)*Math.pow(Math.abs(v),.7);u.setXYZ(d,g(f)*n/2,g(p)*i/2,m>0?.02:m*.11)}h.computeVertexNormals(),h.translate(l,t,e),a.push({g:h,m:r}),a.push({g:ft.rbox(.12,.03,.06,.012,c*(s.w(e)+o-.02),t-i*.42,e-.01),m:"black"})}return a}};function Pf(s,t){let[e,n]=se(520,110);return n.fillStyle=t?"#b9dcf5":"#f4f4f0",n.fillRect(0,0,520,110),n.strokeStyle="#222",n.lineWidth=4,n.strokeRect(5,5,510,100),n.fillStyle="#15181c",n.font=`800 82px ${Se}`,n.textAlign="center",n.textBaseline="middle",n.fillText(s||"12\uAC00 3456",260,59,470),At(new vt({map:ee(e),roughness:.6}),{near:1,key:"plate"})}function Lf(s,t=0){let e=s.body,n=e.R,i=e.tw,r=n*(e.rim||.74),o=s.wheel,a=t?18:48,c=b=>{let T=new ii(b.map(S=>new Y(S[0],S[1])),a);return T.rotateZ(-Math.PI/2),T},l=i/2,h=c([[r*.98,-l*.82],[r*1.05,-l*.98],[n*.93,-l*1.02],[n*.985,-l*.86],[n,-l*.55],[n,l*.55],[n*.985,l*.86],[n*.93,l*1.02],[r*1.05,l*.98],[r*.98,l*.82]]),u=c([[r*.88,-l*.8],[r*.93,0],[r*.95,l*.72],[r*.985,l*.86],[r,l*.8]]),d=[],f=[],p=(b,T)=>(T?f:d).push(b.index?b.toNonIndexed():b);p(u);let m=l*.62,g=(b,T,S,E,A,C,P,L=.03)=>{let F=new ye(1,1,1,1,1,3),D=F.attributes.position;for(let N=0;N<D.count;N++){let O=D.getZ(N)+.5,G=B(T,S,O);D.setXYZ(N,B(C,P,O*O)+D.getX(N)*L,D.getY(N)*G*(D.getX(N)>0?.72:1),B(E,A,O))}return F.computeVertexNormals(),F.rotateX(b),F};if(o.t==="disc"||o.t==="aero"){p(c([[.001,m*.9],[r*.35,m*.98],[r*.8,m*1.05],[r*.93,m*.95]]));for(let b=0;b<o.n;b++)p(g(b/o.n*Wt,o.w*n*.6,o.w*n,r*.42,r*.9,m*1.02,m*1.06,.012),o.t==="disc"?0:1)}else for(let b=0;b<o.n;b++){let T=b/o.n*Wt;if(o.t==="twin")p(g(T-.1,o.w*n*.6,o.w*n*.55,r*.16,r*.95,m*.75,m*1.15)),p(g(T+.1,o.w*n*.6,o.w*n*.55,r*.16,r*.95,m*.75,m*1.15));else if(o.t==="turbine"){let S=g(0,o.w*n,o.w*n*1.3,r*.2,r*.94,m*.9,m*1,.02);S.rotateX(T);let E=S.attributes.position;for(let A=0;A<E.count;A++){let C=E.getY(A),P=E.getZ(A),L=Math.hypot(C,P),F=L/r*.55,D=Math.cos(F),N=Math.sin(F);E.setY(A,C*D-P*N),E.setZ(A,C*N+P*D)}S.computeVertexNormals(),p(S)}else p(g(T,o.w*n*(o.t==="taper"?1.5:1),o.w*n*(o.t==="taper"?.6:1),r*.14,r*.95,m*(o.deep??.8),m*1.12,.035))}p(c([[.001,m*1.06],[r*.13,m*1.02],[r*.17,m*.7]]));{let b=c([[r*.3,-l*.1],[r*.78,-l*.1],[r*.78,l*.06],[r*.3,l*.06]]);p(b,1)}let v=b=>$e(b.map(T=>{for(let S in T.attributes)["position","normal","uv"].includes(S)||T.deleteAttribute(S);return T})),M=(b,T,S,E)=>At(new vt({color:b,roughness:T,metalness:S,side:Xt}),{near:1,key:E}),x=new ut(h.toNonIndexed(),M(1315861,.88,0,"tire")),y=new ut(v(d),M(o.c||12041409,o.r??.28,o.m??.95,"rim")),w=new ut(v(f),M(4869199,.5,.8,"disc"));x.castShadow=!0;let _=[x,y,w];if(!t&&o.cal){let b=new Is(i*.4,r*.34,r*.62,2,.015);b.translate(l*.1,0,-r*.6),_.push(new ut(b,M(o.cal,.35,.1,"cal")))}return _}var Jr=class{constructor(t){this.r=t;let e=this.scene=new tn,n=new Ui(t),i=new tn;i.background=new st(.1,.1,.105);let r=(p,m,g,v,M,x)=>{let y=new ut(new te(p,m),new ve({color:new st(x,x,x),side:Xt}));y.position.set(g,v,M),y.lookAt(0,0,0),i.add(y)};r(9,2.4,0,6,.5,9),r(1.2,7,-7,2.6,2,5),r(1.2,7,7,2.6,2,4),r(7,1,0,2.6,8,3);let o=new ut(new te(40,40).rotateX(-Math.PI/2),new ve({color:new st(.22,.22,.22)}));o.position.y=-1.2,i.add(o),this.env=n.fromScene(i,.02).texture,e.environment=this.env,e.environmentIntensity=1,this.key=new oi(16777215,1.5),this.key.position.set(-3,9,5),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),Object.assign(this.key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:22}),this.key.shadow.radius=9,this.key.shadow.blurSamples=16,this.key.shadow.bias=-6e-4,this.key.shadow.intensity=.75,e.add(this.key,new ri(16777215,8947848,.5));let a=5,c=[],l=[],h=14,u=60,d=[[46,0]];for(let p=0;p<=h;p++){let m=p/h*Math.PI/2;d.push([-4.6-Math.sin(m)*a,a-Math.cos(m)*a])}d.push([-9.6,30]),d.forEach(([p,m])=>c.push(-u,m,p,u,m,p));for(let p=0;p<d.length-1;p++)l.push(p*2,p*2+1,p*2+2,p*2+1,p*2+3,p*2+2);let f=new xt;f.setAttribute("position",new lt(c,3)),f.setIndex(l),f.computeVertexNormals(),this.wall=new ut(f,new vt({roughness:.95,envMapIntensity:.55})),this.wall.receiveShadow=!0,e.add(this.wall);{let[p,m]=se(256,256),g=m.createRadialGradient(128,128,20,128,128,126);g.addColorStop(0,"rgba(0,0,0,.62)"),g.addColorStop(.55,"rgba(0,0,0,.34)"),g.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=g,m.fillRect(0,0,256,256),this.ao=new ut(new te(3.1,6.3).rotateX(-Math.PI/2),new ve({map:ee(p),transparent:!0,depthWrite:!1,toneMapped:!1})),this.ao.position.y=.006}this.txt=new ut(new te(1,1),new ve({transparent:!0,depthWrite:!1})),this.txt.position.set(0,3.1,-4.5),e.add(this.txt),this.turn=new Lt,e.add(this.turn),this.turn.add(this.ao),this.cam=new Un(26,1,.1,120),this.yaw=.62,this.yawT=.62,this.lift=0,this.cache=new Map,this.wc=new st,this.slide=0}name(t){let[e,n]=se(2048,900);n.fillStyle=t.ink,n.textAlign="center",n.textBaseline="middle";let i=t.name.length,r=i>2?640:820;n.font=`400 ${r}px 'Gasoek One','Pretendard',sans-serif`;let o=n.measureText(t.name),a=o.actualBoundingBoxAscent,c=o.actualBoundingBoxDescent;this.txtH=a+c,this.txtR=(o.actualBoundingBoxLeft+o.actualBoundingBoxRight)/this.txtH,n.fillText(t.name,1024,450+(a-c)/2),this.txt.material.map&&this.txt.material.map.dispose(),this.txt.material.map=ee(e,{aniso:8}),this.txt.material.needsUpdate=!0}show(t,e,n=0){let i=this.cache.get(t.id);if(!i&&(i=Oi(t),this.cache.set(t.id,i),this.cache.size>4)){let o=[...this.cache.keys()].find(c=>c!==t.id&&c!==this.id),a=this.cache.get(o);this.cache.delete(o),a.traverse(c=>{c.geometry&&c.geometry.dispose();let l=c.material;if(l){l.map&&l.map.dispose();let h=l.userData.u;h&&h.uOrm&&(h.uOrm.value.dispose(),h.uEm.value.dispose()),l.dispose()}})}this.car&&this.car!==i&&this.turn.remove(this.car),this.car=i,this.id=t.id,this.spec=t,this.turn.add(i),this.paint(e);let r=i.userData.mat.userData.u;r.uHead.value=2.2,r.uTail.value=1.2,this.name(t),this.wall.material.color.set(t.wall),this.wc.set(t.wall),this.scene.background=this.wc.clone(),this.slide=n*9,this.ao.scale.set(t.body.W/1.9,1,t.body.L/4.8),this.ao.position.z=(i.userData.S.zN+i.userData.S.zT)/2,this.turn.position.z=0}paint(t){let e=this.car.userData.mat;e.userData.u.uPaint.value.set(t),e.userData.ext&&e.userData.ext.color.set(t)}size(t,e,n){this.w=t,this.h=e,this.bottom=n;let i=t/e;this.cam.aspect=i,this.cam.updateProjectionMatrix()}tick(t,e){this.yaw=Bt(this.yaw,this.yawT+Math.sin(e*.22)*.06,6,t),this.slide=Bt(this.slide,0,7,t);let n=this.w/this.h,i=n<.9;this.turn.rotation.y=-Math.PI+this.yaw,this.turn.position.x=this.slide;let r=i?40:26;this.cam.fov!==r&&(this.cam.fov=r,this.cam.updateProjectionMatrix());let o=Math.tan(r*Math.PI/360),a=(this.h-this.bottom)/this.h,c=i?5.3:6.4,l=Math.max(c/(2*o*n),(i?4.4:2.95)/(2*o*Math.max(a,.4))),h=1.5+this.lift,u=1-2*a*(i?.72:.74),d=Math.atan2(.62-h,l)-Math.atan(u*o);this.cam.position.set(0,h,l),this.cam.rotation.set(d,0,0);let f=l+4.5,p=2*o*f,m=Math.min(p*a*(i?.36:.5),2*o*n*f*.92/this.txtR),g=m*2048/this.txtH;this.txt.scale.set(g,g*900/2048,1);let v=1-2*a*(i?.33:.36);if(this.txt.position.y=h+f*Math.tan(d+Math.atan(v*o)),this.car)for(let M of this.car.userData.wheels)M.userData.spin.rotation.x=this.slide*1.2}};var Fe=I;var Da=4.6,Ee=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.r=[],this.i=[]}v(t,e,n,i,r,o,a,c,l,h){return this.p.push(t,e,n),this.n.push(i,r,o),this.u.push(a,c),l&&this.r.push(l[0],l[1],l[2]||0,l[3]||0),h&&this.c.push(h[0],h[1],h[2]),this.p.length/3-1}q(t,e,n,i){this.i.push(t,e,n,e,i,n)}make(){let t=new xt;return t.setAttribute("position",new lt(this.p,3)),t.setAttribute("normal",new lt(this.n,3)),t.setAttribute("uv",new lt(this.u,2)),this.r.length&&t.setAttribute("aRd",new lt(this.r,4)),this.c.length&&t.setAttribute("color",new lt(this.c,3)),t.setIndex(this.i),t}get empty(){return!this.i.length}},Df=s=>`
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
  float cr=abs(ns(vRd.xy*vec2(.9,.33)+20.)-.5); asp*=1.-.42*(1.-smoothstep(.0,.012+aa*.2,cr))*smoothstep(.5,.75,ns(vRd.xy*.07+9.));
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
diffuseColor.rgb=asp;`,Ff=`
vec3 bn=abs(vBn); float u=bn.x>.5?vBp.z:vBp.x, v=vBp.y; float seed=vBi.w; float W=bn.x>.5?vBi.z:vBi.x, H=vBi.y;
float st=floor(fract(seed*7.31)*4.); if(seed>=2.) st=4.;
float fh=st==4.?2.9:3.5; float cw=st==0.?1.6:st==2.?2.4:st==4.?3.6:2.7;
float n=max(floor(W/cw),1.); cw=W/n; vec2 id=vec2(floor((u+W*.5)/cw),floor(v/fh)); vec2 f=vec2(fract((u+W*.5)/cw)*cw,fract(v/fh)*fh);
vec3 wall; float hs=fract(seed*13.7);
if(st==4.) wall=mix(vec3(.62,.61,.58),vec3(.70,.66,.58),hs); else if(hs<.2) wall=vec3(.36,.20,.15); else if(hs<.4) wall=vec3(.52,.49,.44); else if(hs<.6) wall=vec3(.30,.31,.33); else if(hs<.8) wall=vec3(.58,.55,.52); else wall=vec3(.44,.38,.31);
float px=fwidth(u)*.7+.01, py=fwidth(v)*.7+.01; vec4 r=st==0.?vec4(.05,.12,cw-.05,fh-.5):st==1.?vec4(.55,1.,cw-.55,2.7):st==2.?vec4(.0,1.1,cw,2.6):st==4.?vec4(.35,.95,cw-.35,2.45):vec4(.4,.9,cw-.4,2.9);
float win=smoothstep(r.x-px,r.x+px,f.x)*smoothstep(r.z+px,r.z-px,f.x)*smoothstep(r.y-py,r.y+py,f.y)*smoothstep(r.w+py,r.w-py,f.y);
float fade=smoothstep(3.2,1.1,fwidth(v)); 
float ground=step(v,3.6)*(st==4.?0.:1.); float top=step(H-.7,v);
win*=(1.-ground)*(1.-top)*step(bn.y,.5);
float mull=1.-smoothstep(.03,.03+px,abs(f.x-cw*.5)); 
float grime=ns(vec2(u*.5,v*.12))*.25+ns(vec2(u*3.,v*.4))*.12; wall*=1.05-grime;
if(st==1.||st==3.){ vec2 t=fract(vec2(u,v)/vec2(.3,.1)); wall*=mix(1.,.86+.14*step(.08,t.x)*step(.12,t.y),smoothstep(.12,.02,px)); }
wall*=mix(1.,.72,smoothstep(.18+py,.0,f.y)*(1.-ground)*.6);
float lid=nh(id+seed*37.); float lit=step(1.-uB.x*(st==0.?.46:st==4.?.42:.34),lid);
vec3 lc=mix(vec3(1.,.72,.42),vec3(.86,.94,1.),step(.62,nh(id.yx+seed*11.)))*(.5+.8*nh(id+3.3));
float cur=ns(vec2(f.x*2.+id.x*7.,id.y*3.)); lc*=mix(.55,1.15,cur)*mix(1.,.72,smoothstep(1.2,2.6,f.y));
vec3 glass=vec3(.035,.045,.05)*(1.+.6*nh(id+9.));
diffuseColor.rgb=mix(wall,glass*(1.-mull*.5),win*mix(.8,1.,fade)); gRough=mix(.9,.07+.2*nh(id+5.),win); gEm=lc*win*lit*uB.y;
if(ground>0.&&bn.y<.5){ float q=fract((u+W*.5)/W*max(floor(W/5.),1.)); float gl=step(.04,q)*step(q,.96)*step(.35,v)*step(v,2.75); float sh=nh(vec2(floor((u+W*.5)/W*max(floor(W/5.),1.)),seed*91.));
  diffuseColor.rgb=mix(wall*.6,vec3(.05),gl); gRough=mix(.8,.1,gl); vec3 wc=mix(vec3(1.,.8,.55),vec3(.8,.92,1.),step(.6,sh)); gEm=gl*wc*step(.24,sh)*uB.z*(.35+.65*ns(vec2(u*1.8,v*1.4)+seed*20.))*smoothstep(3.2,1.,v); }
if(bn.y>.5){ diffuseColor.rgb=vec3(.23,.25,.22); gEm=vec3(0.); }
{ float gw=exp(-v*.22)*uB.x; gEm+=diffuseColor.rgb*uLampC*gw*.16; }
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.83,.88),uSnow*max(step(.5,bn.y)*.9,.0));`,Kr=class{constructor(t,e){this.scene=t,this.renderer=e,this.chunks=new Map,this.queue=[],this.root=new Lt,t.add(this.root);let n=Vl(),i=Wl();this.tx={as:n,gr:i,fol:Zl(),glow:$l()},this.uB={value:new Fe(0,0,0)},this.dummy=new ne,this.common()}common(){let t=this.tx.fol,e="float gRough=1.,gRetro=0.,gWetK=.5,gFlat=0.; vec3 gEm=vec3(0.);";this.head=e,this.fol=At(new vt({map:t,side:Xt,alphaTest:.42,roughness:1,metalness:0,envMapIntensity:.75}),{ird:1,key:"fol",normal:"normal=normalize(vNormal);",vert:"float sway=uTime*1.3+instanceMatrix[3].x*.7+instanceMatrix[3].z*.5; transformed.x+=sin(sway+position.y)*.018*position.y; transformed.z+=cos(sway*.8+position.x)*.012*position.y;",vHead:"uniform float uTime;",frag:"diffuseColor.rgb*=1.5; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.82,.87),uSnow*smoothstep(.0,.8,normalize(vWn).y+.25)*.75);",out:"outgoingLight+=gA*directionalLights[0].color*pow(max(dot(-gV,uSun),0.),3.)*.09*(1.-vRd.w);"}),this.trunk=At(new vt({color:5917244,roughness:1,envMapIntensity:.5}),{ird:1,key:"trunk"}),this.steel=At(new vt({color:12172994,roughness:.48,metalness:.75,side:Xt}),{rd:1,key:"steel"}),this.conc=At(new vt({color:11052704,roughness:.92,side:Xt,map:this.tx.gr.map}),{rd:1,tun:1,key:"conc",frag:"diffuseColor.rgb*=3.6; diffuseColor.rgb*=1.-.3*ns(vWp.xz*.6+vWp.y*.4)*smoothstep(.3,.9,ns(vWp.xz*.15)+.2); diffuseColor.rgb*=1.-uWet*.25;"}),this.prop=At(new vt({vertexColors:!1,roughness:.7,metalness:.1}),{ird:1,key:"prop"}),this.wire=new Ai({color:1382427,transparent:!0,opacity:.55,fog:!1}),this.pointMat=new Be({transparent:!0,depthWrite:!1,blending:pa,uniforms:{map:{value:this.tx.glow},k:{value:400},uFogD:yt.uFogD,gain:{value:1}},vertexShader:"attribute vec4 aC; varying vec3 vC; uniform float k,uFogD; void main(){ vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; float d=-m.z; vC=aC.rgb*exp(-pow(d*uFogD*.8,1.35)); gl_PointSize=clamp(aC.a*k/max(d,.5),1.5,220.); }",fragmentShader:`uniform sampler2D map; uniform float gain; varying vec3 vC; void main(){ float a=texture2D(map,gl_PointCoord).a; a*=a; gl_FragColor=vec4(vC*a*gain,1.);
#include <colorspace_fragment>
}`}),this.portalMat=this.conc,this.buildSigns(),this.geos()}buildSigns(){let[t,e]=se(1024,512);e.textAlign="center",e.textBaseline="middle";let n=(h,u,d,f,p)=>{e.save(),e.translate(h*128,u*128),p(d*128,f*128),e.restore()};[30,50,60,110].forEach((h,u)=>n(u,0,1,1,()=>{e.fillStyle="#c9201f",e.beginPath(),e.arc(64,64,62,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(64,64,48,0,7),e.fill(),e.fillStyle="#111",e.font=`700 ${h>99?46:60}px ${Se}`,e.fillText(h,64,68)})),[1,-1].forEach((h,u)=>n(4+u,0,1,1,()=>{e.lineJoin="round",e.beginPath(),e.moveTo(64,10),e.lineTo(122,114),e.lineTo(6,114),e.closePath(),e.lineWidth=12,e.strokeStyle="#c9201f",e.fillStyle="#f6c21c",e.stroke(),e.fill(),e.strokeStyle="#111",e.lineWidth=9,e.beginPath(),e.moveTo(64-h*12,100),e.bezierCurveTo(64-h*12,72,64+h*14,76,64+h*12,48),e.stroke(),e.fillStyle="#111",e.beginPath(),e.moveTo(64+h*12,36),e.lineTo(64+h*12+12,54),e.lineTo(64+h*12-12,54),e.fill()})),[1,-1].forEach((h,u)=>n(6+u,0,1,1,()=>{e.fillStyle="#f3bd17",e.fillRect(14,2,100,124),e.fillStyle="#141414",e.beginPath();let d=f=>64+h*f;e.moveTo(d(-30),10),e.lineTo(d(4),10),e.lineTo(d(38),64),e.lineTo(d(4),118),e.lineTo(d(-30),118),e.lineTo(d(4),64),e.fill()}));let i=(h,u,d,f,p)=>n(h,u,4,1.5,(m,g)=>{e.fillStyle="#0b6b41",e.fillRect(0,0,m,g),e.strokeStyle="#fff",e.lineWidth=5,e.strokeRect(8,8,m-16,g-16),e.fillStyle="#fff",e.textAlign="left",e.font=`700 66px ${Se}`,e.fillText(d[0],40,62),e.fillText(f[0],40,134),e.textAlign="right",e.fillText(d[1],m-92,62),e.fillText(f[1],m-92,134),e.font=`600 34px ${Se}`,e.fillText("km",m-34,72),e.fillText("km",m-34,144)});i(0,1,["\uC2E0\uD0C4\uC9C4","8"],["\uB300\uC804","19"]),i(4,1,["\uC138\uC885","27"],["\uCC9C\uC548","58"]),i(0,2.5,["\uD68C\uB355\uBD84\uAE30\uC810","3"],["\uC11C\uB300\uC804","14"]),i(4,2.5,["\uD310\uAD50","121"],["\uC11C\uC6B8","138"]),this.signTex=ee(t,{aniso:8}),this.sign=At(new vt({map:this.signTex,roughness:.5,side:Xt,alphaTest:.5}),{rd:1,retro:1,key:"sign",out:"if(!gl_FrontFacing) outgoingLight=vec3(.18)*(.2+outgoingLight.g*.5);"});let[r,o]=se(1024,1024),a=Zt(3);o.textAlign="center",o.textBaseline="middle";let c=["\uB9DB\uB098\uBD84\uC2DD","\uBCC4\uBE5B\uC57D\uAD6D","\uC624\uB298\uAF43\uC9D1","\uB2EC\uD33D\uC774\uCC45\uBC29","\uB3D9\uB124\uBE75\uC9D1","\uCCAD\uCD98\uD3EC\uCC28","24\uC2DC\uB9C8\uD2B8","\uD55C\uC194\uCE58\uACFC","\uBBF8\uC18C\uC548\uACFC","\uAC00\uC628\uB178\uB798\uBC29","\uC0C8\uBCBD\uAD6D\uBC25","\uC740\uD558\uC138\uD0C1","\uACE8\uBAA9\uCEE4\uD53C","\uBC14\uB978\uD55C\uC758\uC6D0","\uD558\uB298\uB3C5\uC11C\uC2E4","\uC61B\uB0A0\uD1B5\uB2ED","\uD574\uBB3C\uCE7C\uAD6D\uC218","\uC2A4\uD130\uB514\uCE74\uD398","\uD55C\uBE5B\uD0DC\uAD8C\uB3C4","\uC18C\uB9AC\uD53C\uC544\uB178","\uD070\uAE38\uBD80\uB3D9\uC0B0","\uB9CC\uB450\uC9D1","\uB2F9\uAD6C\uC7A5","\uBCFC\uB9C1\uC7A5","\uACE0\uAE30\uAD7D\uB294\uC9D1","\uCC38\uC0C8\uBC29\uC557\uAC04","\uB450\uBD80\uB9C8\uC744","\uB2E8\uACE8\uBBF8\uC6A9\uC2E4","\uB77C\uBA74\uC5F0\uAD6C\uC18C","\uCD08\uBC25\uC9D1","\uC804\uACE8\uC9D1","\uB728\uAC1C\uBC29"],l=[["#1b3f8f","#fff"],["#c62a2a","#fff"],["#f3efe4","#23211d"],["#0f6b52","#fff"],["#f2b51d","#231a06"],["#23262b","#ffd36b"],["#e8612c","#fff"],["#fff","#c2262e"],["#5b2a86","#fff"],["#111417","#7fe3ff"]];c.forEach((h,u)=>{let d=u%4*256,f=Math.floor(u/4)*64,p=l[u%l.length];o.fillStyle=p[0],o.fillRect(d,f,256,64),o.fillStyle=p[1],o.font=`800 ${h.length>5?40:46}px ${Se}`,o.fillText(h,d+128,f+34,236)});for(let h=0;h<16;h++){let u=c[(h*5+2)%32],d=l[(h*3+1)%l.length],f=h*64;o.fillStyle=d[0],o.fillRect(f,512,64,256),o.fillStyle=d[1];let p=u.length,m=Math.min(48,236/p);o.font=`800 ${m}px ${Se}`,[...u].forEach((g,v)=>o.fillText(g,f+32,640+(v-(p-1)/2)*m*1.05))}this.shopTex=ee(r,{aniso:4}),this.shop=At(new vt({map:this.shopTex,roughness:.5,side:Xt}),{rd:1,key:"shop",uniforms:{uB:this.uB},fHead:"uniform vec3 uB;",out:"outgoingLight+=gA*uB.z*1.25*vRd.w;"})}geos(){let t=(d,f,p,m,g,v,M,x,y)=>{let w=M%4/4+.004,_=M<4?.504:.004,b=.242,T=.492,S=new Pe(g,v,0,"YXZ"),E=d.p.length/3;for(let[A,C]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let P=new Fe(A*p/2,C*m/2,0).applyEuler(S).add(f),L=P.clone().sub(x);L.y+=y,L.normalize(),d.v(P.x,P.y,P.z,L.x,L.y,L.z,w+(A+1)/2*b,_+(C+1)/2*T)}d.q(E,E+1,E+2,E+3)},e=Zt(12),n=this.g={},i=(d,f,p,m)=>{let g=new Ee,v=new Fe(0,m-p*.25,0);for(let M=0;M<d;M++){let x=e()*Wt,y=e(),w=Math.sqrt(1-Math.pow(y*2-1,2))*(.55+e()*.42);t(g,new Fe(Math.cos(x)*w*f,m+(y-.5)*p,Math.sin(x)*w*f),2.5+e()*1.3,2.5+e()*1.3,(e()-.5)*1.3,e()*Wt,0,v,.4)}return g.make()};n.broad=i(30,2.7,4.6,5.1),n.broad2=i(24,2.2,5.6,5.9);let r=new Ee;{let d=new Fe(0,6,0);for(let f=0;f<7;f++){let p=e()*Wt,m=5.2+f*.72,g=4-Math.floor(f/3);for(let v=0;v<g;v++){let M=p+v/g*Wt,x=(2.1-f*.18)*(.6+e()*.5);t(r,new Fe(Math.cos(M)*x,m+e()*.4,Math.sin(M)*x),3,1.9,-.75+e()*.5,Math.PI/2-M,1,d,.5)}}}n.pine=r.make();let o=new Ee;{let d=new Fe(0,3,0);for(let f=0;f<11;f++){let p=1.6+f*.95,m=3*(1-f/12.5),g=e()*Wt;for(let v=0;v<4;v++){let M=g+v/4*Wt;t(o,new Fe(Math.cos(M)*m*.42,p,Math.sin(M)*m*.42),m*1.15,m*.95,-.5,Math.PI/2-M,1,d,.35)}}}n.con=o.make();let a=(d,f,p)=>{let m=new Ee,g=new Fe(0,p*.3,0);for(let v of[0,Math.PI/2])t(m,new Fe(0,p/2,0),f,p,0,v,d,g,.6);return m.make()};n.farB=a(2,7.6,8.4),n.farC=a(3,6,12.4),n.bare=a(7,7.4,8.4),n.grass=a(4,.85,.5),n.reed=a(5,1.3,1.9),n.bush=a(6,2.1,1.5);let c=new Ot(.1,.2,5.4,7,1);c.translate(0,2.7,0),n.trunk=c;let l=new ye(1,1,1);l.translate(0,.5,0),n.box=l;let h=new Ot(.5,.5,1,10,1);h.translate(0,.5,0),n.cyl=h;let u=new Ot(.03,.17,.7,14,1);u.translate(0,.37,0),n.cone=u}start(t,e){this.clear(),this.road=new Yr(t,e),this.id=t;let n=this.c=this.road.c,i=t==="city"?3:t==="highway"?2:t==="track"?4:1,r=this.tx.as;if(this.roadMat&&(this.roadMat.dispose(),this.landMat.dispose()),this.roadMat=At(new vt({map:r.map,normalMap:r.normalMap,normalScale:new Y(.55,.55),roughness:.93,metalness:0,envMapIntensity:.9}),{rd:1,tun:1,road:1,key:"road"+t,define:`#define CLASS ${i}
${n.dirt?`#define DIRT
`:""}${t==="city"?`#define WALK
`:""}`,fHead:this.head,frag:Df(n),rough:"roughnessFactor=gRough;",normal:"normal=normalize(mix(normal,normalize(vNormal),clamp(gFlat*.94+uSnow*.5,0.,1.)));",out:`outgoingLight+=gRetro*headLight(vec3(0.,1.,0.),gV,1.,gA)*2.2;
{ if(uWet>0.){ // \uC816\uC740 \uB178\uBA74\uC5D0 \uBE44\uCE58\uB294 \uBD88\uBE5B
 vec3 R=reflect(-gV,mix(gN,vec3(0.,1.,0.),.9)); for(int i=0;i<4;i++){ vec4 P=uLampP[i]; if(P.w<=0.) continue; vec3 L=normalize(P.xyz-vWp); float m=pow(max(dot(normalize(vec3(R.x,R.y*.22,R.z)),normalize(vec3(L.x,L.y*.22,L.z))),0.),900.); outgoingLight+=uLampC*m*(.25+gFlat)*2.2*(1.-gRough); } } }`}),this.landMat=At(new vt({map:this.tx.gr.map,normalMap:this.tx.gr.normalMap,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.7}),{rd:1,ground:1,key:"land",frag:"diffuseColor.rgb*=4.4; { float b=ns(vWp.xz*.35)*.5+ns(vWp.xz*1.7)*.3+ns(vWp.xz*.06)*.4; diffuseColor.rgb*=.62+b*.72; } diffuseColor.rgb*=1.-uWet*.3; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.83,.88),uSnow*smoothstep(.45,.8,normalize(vWn).y)*.95);"}),this.bMat||(this.bMat=At(new vt({color:16777215,roughness:.9,metalness:0}),{key:"bld",vHead:"attribute vec4 iB; flat varying vec4 vBi; varying vec3 vBp,vBn;",vert:"vBi=iB; vBp=position*vec3(iB.x,iB.y,iB.z); vBn=normal;",uniforms:{uB:this.uB},fHead:this.head+"flat varying vec4 vBi; varying vec3 vBp,vBn; uniform vec3 uB;",frag:Ff,rough:"roughnessFactor=gRough;",emis:"totalEmissiveRadiance+=gEm;"})),!this.sea){this.seaMat=new Be({uniforms:{...yt,hor:{value:new st},top:{value:new st},sunC:{value:new st}},vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vW; uniform float uTime,uWet; uniform vec3 hor,top,sunC; uniform vec3 uFogA,uFogS,uSun; uniform float uFogD;
          vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
          float h1(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
          float wv(vec2 p){ float t=uTime*.7; return n2(p*.09+t*.12)*1.2+n2(p*.31+vec2(t*.3,-t*.2))*.5+n2(p*.95-t*.5)*.22+n2(p*2.7+t)*.08; }
          void main(){ vec3 v=cameraPosition-vW; float d=length(v); v/=d; float e=.35+d*.004; vec2 p=mod(vW.xz,4096.); float a=wv(p),b=wv(p+vec2(e,0.)),c=wv(p+vec2(0.,e)); float k=1.1/(1.+d*.006); vec3 n=normalize(vec3((a-b)/e*k,1.,(a-c)/e*k));
            float fr=.02+.98*pow(1.-max(dot(n,v),0.),5.); vec3 r=reflect(-v,n); r.y=abs(r.y); vec3 sky=mix(hor,top,smoothstep(0.,.55,r.y)); vec3 deep=mix(vec3(.012,.06,.075),top*.12,.35)*(hor.g*1.6+.05);
            vec3 col=mix(deep,sky,fr); float s=max(dot(r,uSun),0.); col+=sunC*(pow(s,420.)*9.+pow(s,60.)*.5)*(1.-uWet); float ff=1.-exp(-pow(d*uFogD*.8,1.35)); col=mix(col,fogColor(-v),ff); gl_FragColor=vec4(col,1.);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`});let o=new te(1,1);o.rotateX(-Math.PI/2),this.sea=new ut(o,this.seaMat),this.sea.scale.set(9e3,1,9e3),this.sea.position.y=0,this.sea.frustumCulled=!1,this.scene.add(this.sea)}this.sea.visible=t==="coast",this.ahead=t==="highway"?1150:t==="pass"?760:t==="forest"?480:t==="city"?720:960,this.behind=140}light(t,e){let n=t.night,i=e==="night"?1:n,r=this.id==="city";if(yt.uLamp.value.set(this.c.lamp||32,this.road.half+this.c.shoulder-.6+0,8.6,r?e==="night"?36:n>.25?13:0:0),this.uB.value.set(e==="night"?1:n*.9,e==="night"?1.35:n*1.6,e==="night"?1.25:.3+n),this.pointMat.uniforms.gain.value=e==="night"?1:n>.25?.75:0,this.sea.visible){let o=this.seaMat.uniforms;o.hor.value.copy(t.u.hor.value),o.top.value.copy(t.u.mid.value),o.sunC.value.copy(t.u.sunC.value).multiplyScalar(t.over?0:e==="night"?.5:1)}}clear(){for(let[,t]of this.chunks)this.drop(t);this.chunks.clear(),this.job=null}drop(t){this.root.remove(t.g),t.g.traverse(e=>{if(e.isInstancedMesh&&e.geometry.userData.part){let n=e.geometry;n.index=null;for(let i in n.attributes)n.attributes[i].isInstancedBufferAttribute||delete n.attributes[i];n.dispose()}e.userData.own&&e.geometry&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()})}update(t,e=3){let n=Math.max(0,Math.floor((t-this.behind)/ie)),i=Math.floor((t+this.ahead)/ie);for(let[o,a]of this.chunks)(o<n||o>i+1)&&(this.drop(a),this.chunks.delete(o));let r=performance.now();for(;performance.now()-r<e;){if(!this.job){let o=-1;for(let c=n;c<=i;c++)if(!this.chunks.has(c)){o=c;break}if(o<0)return!0;let a={k:o,g:new Lt,pts:[],sig:null};this.chunks.set(o,a),this.job=this.build(a)}this.job.next().done&&(this.job=null)}return!1}surf(t,e,n=this._o||(this._o={})){this.road.at(t,n);let i=this.c.lanes>1?H(n.k*14,-.05,.05):H(n.k*1.6,-.055,.055),r=n.y-e*i;return this.id==="city"&&Math.abs(e)>this.road.half+this.c.shoulder&&(r+=.15),n.sy=r,n.bank=i,n}add(t,e,n,i={}){let r=new ut(e,n);return r.userData.own=!0,r.castShadow=!!i.cast,r.receiveShadow=i.recv!==!1,r.position.copy(t.o),t.g.add(r),r}inst(t,e,n,i,r={}){if(!i.length)return;let o=new kn(e,n,i.length),a=this.dummy,c=new Float32Array(i.length*4),l=r.b?new Float32Array(i.length*4):null;i.forEach((u,d)=>{a.position.set(u.x-t.o.x,u.y-t.o.y,u.z-t.o.z),a.rotation.set(u.rx||0,u.ry||0,u.rz||0,"YXZ"),u.sc?a.scale.set(u.sc[0],u.sc[1],u.sc[2]):a.scale.setScalar(u.s||1),a.updateMatrix(),o.setMatrixAt(d,a.matrix),u.c&&o.setColorAt(d,Uf.setRGB(u.c[0],u.c[1],u.c[2])),c.set([u.d||0,u.ls||0,u.h||0,u.t||0],d*4),l&&l.set(u.b,d*4)});let h=new xt;h.userData.part=1,h.index=e.index;for(let u in e.attributes)h.setAttribute(u,e.attributes[u]);return h.setAttribute("iRd",new xn(c,4)),l&&h.setAttribute("iB",new xn(l,4)),o.geometry=h,o.position.copy(t.o),o.castShadow=!!r.cast,o.receiveShadow=r.recv!==!1,t.g.add(o),o}*build(t){let e=this.road,n=this.c,i=this.id,r=t.k*ie,o=ie/gt,a=Zt(t.k*7717+31+i.length*97),c=e.half,l=c+n.shoulder,h=i==="city";e.ensure(r+ie*3);let u=r/gt;t.o=new Fe(e.X[u],e.Y[u],e.Z[u]),t.s0=r;let d=t.o,f=w=>e.zone(w,"tunnel")?1:0,p=h&&t.k%3===1;t.cross=p;let m=[];for(let w=0;w<=o;w++){let _=this.surf(r+w*gt,0,{});_.ct=Math.cos(_.th),_.st=Math.sin(_.th),_.t=f(r+w*gt),m.push(_)}let g=(w,_,b)=>{let T=m[w];return[T.x+T.ct*_-d.x,T.y-_*T.bank+b-d.y,T.z+T.st*_-d.z]},v=(w,_,b,T,S,E,A=0,C=0,P=o,L=.5)=>{let F,D;for(let N=C;N<=P;N++){let O=m[N],G=g(N,_,b),nt=g(N,T,S),tt=O.ct*E[0],K=O.st*E[0],It=E[1],Nt=N*gt,zt=A==="nt"?0:O.t,$t=typeof A=="number"?A:0,Q=w.v(...G,tt,It,K,(_+b)*L,Nt*L,[_,Nt,$t||b,zt]),Kt=w.v(...nt,tt,It,K,(T+S)*L,Nt*L,[T,Nt,$t||S,zt]);N>C&&w.q(F,D,Q,Kt),F=Q,D=Kt}},M=new Ee,x=p?-.02:-1e-4,y=n.lanes>1?[-l,-c,-c/2,0,c/2,c,l]:[-l,-c,0,c,l];for(let w=0;w<y.length-1;w++)v(M,y[w],0,y[w+1],0,[0,1],x);if(h){let w=p?[[0,19],[29,o]]:[[0,o]];for(let[_,b]of w)for(let T of[-1,1]){let S=(E,A,C,P,L)=>T>0?v(M,E,A,C,P,L,x,_,b):v(M,-C,P,-E,A,[-L[0],L[1]],x,_,b);S(l,0,l+.02,.15,[-1,.3]),S(l+.02,.15,l+Da,.17,[0,1]),S(l+Da,.17,l+90,.1,[0,1])}if(p)for(let _ of[-1,1]){let b=[l,l+30,l+70,l+170];for(let T=0;T<3;T++){let S=M.p.length/3;for(let[E,A]of[[38,19],[58,29]])for(let C of[b[T],b[T+1]]){let P=g(A,_*C,0);M.v(...P,0,1,0,C*.25,E*.25,[_*C,E,.02,0])}_>0?M.q(S,S+1,S+2,S+3):M.q(S+1,S,S+3,S+2)}}}else v(M,l,0,l+1.1,-.9,[.6,.8],x),v(M,-l-1.1,-.9,-l,0,[-.6,.8],x);if(this.add(t,M.make(),this.roadMat),yield,!h){let w=[0,3,6,9,12,16,20,25,31,38,47,58,72,90,115,150,200,270,370,520],_=[...w.slice(1).map(D=>-D).reverse(),...w],b=new Ee,T=n.lanes>1?4:2,S=o/T,E=l+5,A=_.length,C=[],P=[],L=Math.cos(1.2);for(let D=0;D<=S;D++){let N=u+D*T,O=e.X[N],G=e.Z[N];for(let nt=0;nt<A;nt++){let tt=O+_[nt]*B(1,1.6,H(Math.abs(e.T[N]),0,1)),K=e.height(tt,G,N);C.push([tt,K,G])}D%6===5&&(yield)}let F=(D,N)=>C[H(D,0,S)*A+H(N,0,A-1)];for(let D=0;D<=S;D++)for(let N=0;N<A;N++){let O=F(D,N),G=F(D,N-1),nt=F(D,N+1),tt=F(D-1,N),K=F(D+1,N),It=new Fe(nt[0]-G[0],nt[1]-G[1],nt[2]-G[2]),Nt=new Fe(K[0]-tt[0],K[1]-tt[1],K[2]-tt[2]),zt=It.cross(Nt).normalize();zt.y<0&&zt.negate();let $t=_[N]*Math.max(Math.cos(e.T[u+D*T]),.35);b.v(O[0]-d.x,O[1]-d.y,O[2]-d.z,zt.x,zt.y,zt.z,(O[0]-d.x)*.42,(O[2]-d.z)*.42,[$t,D*T*gt,0,0],this.landColor(O,zt.y,Math.abs(_[N])-l))}for(let D=0;D<S;D++)for(let N=0;N<A-1;N++){let O=D*A+N,G=r+D*T*gt,nt=G+T*gt;Math.abs(_[N])<E+7&&Math.abs(_[N+1])<E+7&&(f(G)!==f(nt)||e.zones.some(K=>K.type==="tunnel"&&(K.s0>=G-4&&K.s0<=nt+2||K.s1>=G-2&&K.s1<=nt+4)))||b.i.push(O,O+1,O+A,O+1,O+A+1,O+A)}this.add(t,b.make(),this.landMat),yield}if(this.rails(t,m,g,v,r,o,l,c),yield,h?yield*this.town(t,a,m,g,r,l,p):yield*this.plants(t,a,r,l),this.furniture(t,a,m,g,r,l,c,p),t.pts.length){let w=new xt;w.setAttribute("position",new lt(t.pts.flatMap(b=>b.slice(0,3)),3)),w.setAttribute("aC",new lt(t.pts.flatMap(b=>b.slice(3,7)),4));let _=new vn(w,this.pointMat);_.userData.own=!0,_.position.copy(d),_.renderOrder=5,t.g.add(_),t.points=_}this.root.add(t.g),t.ready=!0}landColor(t,e,n){let i=yn(t[0]*.03,t[2]*.03,3),r=this.id,o=t[1],a,c=[.3,.275,.24];r==="pass"?(a=i>0?[.3,.2,.07]:[.22,.19,.07],c=[.27,.25,.23]):r==="coast"?a=[.17+i*.08,.2+i*.04,.065]:r==="forest"?a=i>.05?[.13,.125,.045]:[.17,.125,.07]:r==="track"?a=[.16,.2,.07]:a=[.17+i*.07,.19+i*.03,.07],n<1.6&&(a=a.map((h,u)=>B([.27,.23,.17][u],h,ct(0,1.6,n))));let l=1-ct(.62,.8,e+i*.12);return a=a.map((h,u)=>B(h,c[u]*(.9+i*.5),l)),r==="coast"&&o<3.5&&(a=a.map((h,u)=>B([.36,.32,.25][u],h,ct(1,3.5,o)))),a.map(h=>Math.max(h,.01))}rails(t,e,n,i,r,o,a,c){let l=this.road,h=this.id,u=new Ee,d=new Ee,f=[],p=(g,v)=>{let M=r+g*gt,x=e[g];if(l.zone(M,"tunnel"))return!1;if(l.zone(M,"bridge"))return"b";if(h==="coast")return v>0;if(h==="highway")return!0;if(h==="pass"){let y=a+14,w=x.x+x.ct*y*v,_=x.z+x.st*y*v;return l.height(w,_,l.index(_))<x.y-2.5}return!1};if(h==="city"||h==="forest"||h==="track")return;for(let g of[-1,1]){let v=-1,M=null,x=y=>{if(v<0||y<=v)return;let w=g*(a-.18);if(M==="b"){for(let[_,b,T,S,E]of[[0,0,.06,.75,[-1,.2]],[.06,.75,.36,.75,[0,1]],[.36,.75,.36,-1.3,[1,0]]])i(d,w+g*_,b,w+g*T,S,[E[0]*g,E[1]],0,v,y);for(let _ of[.95,1.2])i(u,w+g*.2,_,w+g*.2,_+.07,[-g,0],0,v,y)}else{let _=[[.1,.82],[0,.76],[0,.68],[.08,.62],[0,.56],[0,.48],[.1,.42]];for(let b=0;b<6;b++)i(u,w+g*_[b][0],_[b][1],w+g*_[b+1][0],_[b+1][1],[-g*.9,b%3===0?.5:b%3===2?-.4:0],0,v,y);for(let b=v;b<=y;b+=2){let T=n(b,w+g*.17,-.3);f.push({x:T[0]+t.o.x,y:T[1]+t.o.y,z:T[2]+t.o.z,sc:[.13,1.1,.13],c:[.55,.57,.58],d:w,ls:b*gt})}}v=-1};for(let y=0;y<=o;y++){let w=p(y,g);w!==(v<0?!1:M)&&(x(y),w&&(v=y,M=w))}x(o)}if(h==="highway"){for(let v of[-1,1])for(let[M,x,y,w,_]of[[.32,0,.12,.35,[1,.5]],[.12,.35,.08,1.05,[1,.1]],[.08,1.05,0,1.05,[0,1]]])i(d,v*M,x,v*y,w,[_[0]*v,_[1]]);if(we(t.k*.21,8.8)>.12&&!l.zone(r,"tunnel")&&!l.zone(r+ie,"tunnel")&&!l.zone(r+48,"tunnel")&&!l.zone(r+48,"bridge")){let v=new Ee;for(let[M,x]of[[0,2],[2,4.6]])i(v,a+.35,M,a+.35,x,[-1,0]);this.wallMat||(this.wallMat=At(new vt({color:16777215,roughness:.4,metalness:.1,side:Xt,transparent:!0}),{rd:1,key:"nw",fHead:"float gA2=1.;",frag:"float pz=fract(vRd.y/4.); float h=vRd.z; float fr=step(pz,.03)+step(.97,pz)+step(abs(h-2.),.06)+step(4.5,h); if(h<2.){ diffuseColor.rgb=mix(vec3(.17,.27,.25),vec3(.3,.42,.38),step(.5,fract(h*4.))); } else { diffuseColor.rgb=vec3(.42,.52,.54); diffuseColor.a=.34; } if(fr>0.){ diffuseColor.rgb=vec3(.42,.44,.45); diffuseColor.a=1.; }"})),this.add(t,v.make(),this.wallMat,{cast:!0})}}u.empty||this.add(t,u.make(),this.steel,{cast:!0}),d.empty||this.add(t,d.make(),this.conc,{cast:!0}),this.inst(t,this.g.box,this.prop,f,{cast:!0});for(let g of l.zones){if(g.type!=="tunnel"||g.s1<r||g.s0>r+ie)continue;let v=Math.max(0,Math.ceil((g.s0-r)/gt)),M=Math.min(o,Math.floor((g.s1-r)/gt)),x=a+.9,y=Math.min(5.6+x*.12,7.6),w=16;if(M>v){let _=new Ee;for(let b=0;b<w;b++){let T=D=>{let N=Math.PI*(D/w);return[Math.cos(N)*x,D===0||D===w?-.9:Math.pow(Math.sin(N),.62)*y-.05]},[S,E]=T(b),[A,C]=T(b+1),P=Math.hypot(A-S,C-E),L,F;for(let D=v;D<=M;D+=1){let N=n(D,S,E+S*e[D].bank),O=n(D,A,C+A*e[D].bank),G=(C-E)/P,nt=-(A-S)/P,tt=-1,K=[e[D].ct*G*tt,-nt*tt*-1,e[D].st*G*tt],It=_.v(...N,K[0],K[1],K[2],b/w,D*gt/6,[S,D*gt,E,1]),Nt=_.v(...O,K[0],K[1],K[2],(b+1)/w,D*gt/6,[A,D*gt,C,1]);D>v&&_.q(L,F,It,Nt),L=It,F=Nt}}this.tunMat||(this.tunMat=At(new vt({color:12104356,roughness:.75,side:Xt}),{rd:1,tun:1,key:"tunnel",uniforms:{},fHead:"vec3 gEm=vec3(0.);",frag:"float h=vRd.z,s=vRd.y; float jt=smoothstep(.02,.0,abs(fract(s/6.)-.5)-.485); diffuseColor.rgb*=.8+.25*ns(vec2(s*.4,h)); diffuseColor.rgb*=1.-.35*(1.-smoothstep(.0,.03,abs(fract(s/6.)))); if(h<2.6) diffuseColor.rgb=mix(vec3(.62,.62,.58),vec3(.5,.52,.5),step(.5,fract(h*1.2)))*(.85+.2*ns(vec2(s*.7,h*3.))); float strip=smoothstep(.16,.10,abs(h-TH))*step(fract(s/6.),.62); gEm=strip*uTunC*9.; { float g=exp(-abs(h-TH)*1.2)*(.5+.5*smoothstep(.62,.0,abs(fract(s/6.)-.31))); diffuseColor.rgb*=.55+g*1.5; }",emis:"totalEmissiveRadiance+=gEm;",define:`#define TH ${(y*.86).toFixed(2)}`})),this.tunMat.userData.th=y,this.add(t,_.make(),this.tunMat,{recv:!1})}for(let[_,b]of[[g.s0,-1],[g.s1,1]])if(_>=r&&_<r+ie){let T=this.surf(_,0,{}),S=new Ii,E=x+9,A=y+6.5;S.moveTo(-E,-4),S.lineTo(E,-4),S.lineTo(E,A-2.5),S.lineTo(E-4,A),S.lineTo(-E+4,A),S.lineTo(-E,A-2.5),S.closePath();let C=new ei;for(let O=0;O<=24;O++){let G=Math.PI*O/24;C.lineTo(Math.cos(G)*x,Math.pow(Math.sin(G),.62)*y)}C.lineTo(-x,-3),C.lineTo(x,-3),S.holes.push(C);let P=new Es(S,{depth:1.1,bevelEnabled:!1,curveSegments:8}),L=P.attributes.position.count,F=new Float32Array(L*4);for(let O=0;O<L;O++)F.set([P.attributes.position.getX(O),_-r,P.attributes.position.getY(O),0],O*4);P.setAttribute("aRd",new kt(F,4));let D=P.attributes.uv;for(let O=0;O<D.count;O++)D.setXY(O,D.getX(O)*.2,D.getY(O)*.2);let N=new ut(P,this.conc);N.userData.own=!0,N.castShadow=N.receiveShadow=!0,N.position.set(T.x+(b<0,0),T.y,T.z),N.rotation.y=-T.th,N.position.x-=Math.sin(T.th)*(b<0?0:-1.1)*-1*0,t.g.add(N)}}let m=[];for(let g=0;g<o;g+=16){let v=r+g*gt;if(l.zoneW(v,"bridge",20)>.4)for(let x of h==="highway"?[-1,1]:[0]){let y=n(g,x*c*.55,-46);m.push({x:y[0]+t.o.x,y:y[1]+t.o.y,z:y[2]+t.o.z,sc:[h==="highway"?3.4:3,45,2],ry:-e[g].th,c:[.5,.49,.47]})}}this.inst(t,this.g.box,this.prop,m,{cast:!0})}*plants(t,e,n,i){let r=this.road,o=this.id,a={broad:[],broad2:[],pine:[],con:[],farB:[],farC:[],grass:[],reed:[],bush:[],bare:[]},c=[],l={},h=(p,m,g,v,M)=>{r.pos(m,g,l);let x=r.index(l.z),y=r.height(l.x,l.z,x),w=1e9;for(let b=Math.max(0,x-40);b<x+40;b+=2){let T=l.x-r.X[b],S=l.z-r.Z[b];w=Math.min(w,T*T+S*S)}if(Math.sqrt(w)<i+(p==="grass"?.15:p==="bush"||p==="reed"?.9:2)||o==="coast"&&y<2.5||r.zone(m,"tunnel")&&Math.abs(g)<i+14||r.zoneW(m,"bridge",10)>.3&&Math.abs(g)<i+4)return null;let _={x:l.x,y:y-.08,z:l.z,s:v,ry:e()*Wt,c:M,d:g,ls:m-n};return a[p].push(_),_},u={coast:{n:150,near:12,k:["pine","broad","pine"],far:["farB","farC"]},pass:{n:400,near:26,k:["broad","broad2","con"],far:["farB","farB","farC"]},highway:{n:150,near:5,k:["broad","pine"],far:["farB","farC","farB"]},forest:{n:190,near:62,k:["con","broad2","con","broad"],far:["farC","farB"]},track:{n:14,near:0,k:["broad"],far:["farB","farC"]}}[o],d=()=>{let p=e();if(o==="pass")return p<.3?[1.5,.62,.22]:p<.52?[1.55,1,.25]:p<.7?[1.3,.42,.2]:p<.85?[1.05,.85,.35]:[.8,.85,.5];let m=.72+e()*.4;return o==="forest"?[m*.75,m*.92,m*.6]:[m*.88,m,m*.68]},f=p=>{let m=.7+e()*.35;return p==="pine"?[m*.85,m,m*.7]:[m*.72,m*.92,m*.72]};for(let p=0;p<u.near;p++){let m=e.pick(u.k),g=e.sign(),v=n+e()*ie,M=g*(i+(o==="forest"?2:3.2)+Math.pow(e(),1.4)*(o==="highway"?30:22)),x=h(m,v,M,.8+e()*.6,m==="pine"||m==="con"?f(m):d());x&&c.push({...x,sc:[x.s*1,x.s*(m==="pine"?1.25:m==="con"?1.5:1),x.s],s:void 0,c:m==="pine"?[1.35,.85,.6]:[.9,.9,.9]}),p%16===15&&(yield)}for(let p=0;p<u.n;p++){let m=e.pick(u.far),g=e.sign(),v=e(),M=22+v*v*(o==="track"?340:190);o==="track"&&M<150||(h(m,n+e()*ie,g*(i+M),.85+e()*.7,(m==="farC"?f(m):d()).map(x=>x*.7)),p%20===19&&(yield))}if(o!=="track"){let p=o==="pass"?[1.35,1,.5]:o==="coast"?[.95,1,.5]:[.75,.95,.42],m=o==="highway"?90:210;for(let g=0;g<m;g++){let v=.7+e()*.5;h("grass",n+e()*ie,e.sign()*(i+.3+Math.pow(e(),1.7)*9),.7+e()*1,p.map(M=>M*v)),g%30===29&&(yield)}for(let g=0;g<26;g++)h((o==="pass"||o==="coast")&&e()<.55?"reed":"bush",n+e()*ie,e.sign()*(i+1+e()*8),.6+e()*.7,o==="pass"&&e()<.5?[1.3,.8,.35]:[.8,.95,.55])}for(let p in a)this.inst(t,this.g[p],this.fol,a[p],{cast:p!=="grass"&&!p.startsWith("far"),recv:!0});if(this.inst(t,this.g.trunk,this.trunk,c,{cast:!0}),yield,o==="highway"&&ki(t.k,5)>.55&&!r.zone(n+48,"tunnel")&&!r.zone(n,"tunnel")&&!r.zone(n+95,"tunnel")){let p=[],m=e.sign(),g=e.int(3,6),v=e.range(40,74);for(let M=0;M<g;M++){let x=n+e()*ie,y=m*(i+60+e()*120);r.pos(x,y,l);let w=r.height(l.x,l.z,r.index(l.z)),_=v*(.9+e()*.2);p.push({x:l.x,y:w-3,z:l.z,ry:e.pick([.3,.35,1.8]),sc:[34,_,12],b:[34,_,12,2+e()]})}this.inst(t,this.g.box,this.bMat,p,{b:1})}}*town(t,e,n,i,r,o,a){let c=[],l=[],h=new Ee,u=t.o,d=o+Da,f=this.road,p=(x,y,w,_,b,T,S,E)=>{let A=this.surf(H(x,0,1e9),0,{}),C=Math.cos(A.th),P=Math.sin(A.th),L=A.x+C*y-u.x,F=A.y+w-u.y,D=A.z+P*y-u.z,N=-A.th+T,O=Math.cos(N),G=-Math.sin(N),nt=Math.sin(N),tt=Math.cos(N),K=h.p.length/3;for(let[It,Nt]of[[-1,-1],[1,-1],[-1,1],[1,1]])h.v(L+O*It*_/2,F+Nt*b/2,D+G*It*_/2,nt,0,tt,It<0?S[0]:S[2],Nt<0?S[1]:S[3],[y,x-r,w,E]);h.q(K,K+1,K+2,K+3)},m=x=>{let y=x%4/4,w=1-(Math.floor(x/4)+1)/16;return[y+.002,w+.001,y+.248,w+.0615]},g=x=>[x/16+.001,.251,(x+1)/16-.001,.499];for(let x of[-1,1]){let y=e()*3;for(;y<ie-5;){let w=e.range(9,21),_=y+w/2;if(a&&_+w/2>34&&_-w/2<62&&y<62){y=62;continue}if(y+w>ie)break;let b=e()<.2,T=3.6+3.5*(b?e.int(9,17):e.int(2,7)),S=e.range(12,18),E=x*(d+S/2+e()*.8),A=this.surf(r+_,0,{}),C=.02+e()*.96,P=A.x+Math.cos(A.th)*E,L=A.z+Math.sin(A.th)*E;c.push({x:P,y:A.y,z:L,ry:-A.th,sc:[S,T,w],b:[S,T,w,C]}),e()<.7&&l.push({x:P,y:A.y+T,z:L,ry:-A.th,sc:[S*.35,2.6,w*.4],c:[.5,.5,.48]}),e()<.5&&l.push({x:P+2,y:A.y+T,z:L+1,cyl:1,sc:[2,2.2,2],c:e()<.5?[.12,.3,.6]:[.8,.62,.1]});let F=x*(Math.abs(E)-S/2-.12),D=x>0?-Math.PI/2:Math.PI/2,N=Math.max(1,Math.round(w/6.5));for(let O=0;O<N;O++)p(r+y+(O+.5)*w/N,F,3.35,w/N-.35,Math.min((w/N-.35)/4,1.25),D,m(e.int(0,31)),e()<.85?1:.1);if(e()<.75){let O=e.int(1,3);for(let G=0;G<O;G++)p(r+y+.6+G*.05,x*(Math.abs(F)-.75),6.2+G*3.6+e(),1.05,3.3,0,g(e.int(0,15)),e()<.85?1:.15)}T>14&&e()<.5&&p(r+_,F,T-1.6,Math.min(w*.8,9),2,D,m(e.int(0,31)),1),y+=w+(e()<.25?e.range(1.5,4):.4),c.length%3===0&&(yield)}for(let w=0;w<3;w++){let _=e()*ie,b=x*(d+40+e()*90),T=e.range(26,78),S=this.surf(r+_,0,{});if(a&&Math.abs(_-48)<24)continue;let E=e()<.55,A=E?34:e.range(18,30),C=E?13:A;c.push({x:S.x+Math.cos(S.th)*b,y:S.y,z:S.z+Math.sin(S.th)*b,ry:-S.th,sc:[C,T,A],b:[C,T,A,E?2+e()*.9:.02+e()*.9]})}if(a)for(let w of[-1,1])for(let _=0;_<4;_++){let b=e.range(12,18),T=x*(d+24+_*19),S=this.surf(r+48,0,{}),E=w*(6.5+3+8),A=3.6+3.5*e.int(2,9);c.push({x:S.x+Math.cos(S.th)*T+Math.sin(S.th)*E,y:S.y,z:S.z+Math.sin(S.th)*T-Math.cos(S.th)*E,ry:-S.th,sc:[b,A,13],b:[b,A,13,.02+e()*.9]})}}this.inst(t,this.g.box,this.bMat,c,{b:1,cast:!0}),this.inst(t,this.g.box,this.prop,l.filter(x=>!x.cyl)),this.inst(t,this.g.cyl,this.prop,l.filter(x=>x.cyl)),this.add(t,h.make(),this.shop),yield;let v=[],M=[];for(let x of[-1,1])for(let y=0;y<6;y++){let w=y*16+8;if(a&&w>26&&w<70)continue;let _=i(w/gt,x*(o+1),.1),b=.8+e()*.3,T=.62+e()*.14,S={x:_[0]+u.x,y:_[1]+u.y,z:_[2]+u.z,s:T,ry:e()*Wt,c:[1.5*b,1.12*b,.28*b],d:x*(o+1),ls:w,h:4};v.push(S),M.push({...S,s:void 0,sc:[T,T,T],h:1.5})}this.inst(t,this.g.broad2,this.fol,v,{cast:!0}),this.inst(t,this.g.trunk,this.trunk,M,{cast:!0})}furniture(t,e,n,i,r,o,a,c){let l=this.id,h=t.o,u=[],d=[],f=this.road,p=new Ee,m=x=>({x:x[0]+h.x,y:x[1]+h.y,z:x[2]+h.z}),g=(x,y,w,_,b,T,S=0)=>{let E=i(x,y,w),A=-n[x].th+S,C=Math.cos(A),P=-Math.sin(A),L=Math.sin(A),F=Math.cos(A),D=p.p.length/3;for(let[N,O]of[[-1,-1],[1,-1],[-1,1],[1,1]])p.v(E[0]+C*N*_/2,E[1]+O*b/2,E[2]+P*N*_/2,L,0,F,N<0?T[0]:T[2],O<0?T[1]:T[3],[y,x*gt,w,0]);p.q(D,D+1,D+2,D+3)},v=(x,y,w=1,_=1)=>[(x*128+1)/1024,1-((y+_)*128-1)/512,((x+w)*128-1)/1024,1-(y*128+1)/512],M=(x,y,w,_=.08,b=[.55,.57,.58])=>d.push({...m(i(x,y,-.4)),sc:[_,w+.4,_],c:b,d:y,ls:x*gt,h:2});if(l==="city"){for(let x of[-1,1])for(let y=0;y<3;y++){let w=y*32+(x<0?16:0),_=w/gt,b=x*(o+.55);M(_,b,8.7,.16,[.22,.24,.26]);let T=i(_,x*(o-.55),8.65);u.push({...m(T),sc:[2.3,.09,.1],ry:-n[_].th,c:[.22,.24,.26]},{...m(i(_,x*(o-1.1),8.56)),sc:[.95,.1,.3],ry:-n[_].th,c:[.5,.5,.5]});let S=i(_,x*(o-1.1),8.5);t.pts.push([...S,2.6,1.9,1.15,2.2])}if(c){t.sig=[];for(let x of[1,-1]){let y=x>0?31:17,w=x*(o+.6);M(y,w,6.2,.2,[.75,.72,.2].map(b=>b*.5));let _=6.6;u.push({...m(i(y,w-x*_/2,5.95)),sc:[_,.13,.13],ry:-n[y].th,c:[.4,.4,.38]});for(let b of[2.6,5.8]){u.push({...m(i(y,w-x*b,5.55)),sc:[1.5,.44,.24],ry:-n[y].th,c:[.05,.05,.055]});let T=t.pts.length;for(let S=0;S<3;S++){let E=i(y,w-x*b+x*(S-1)*-.46*-1,5.77);t.pts.push([E[0]-Math.sin(n[y].th)*x*.16,E[1],E[2]+Math.cos(n[y].th)*x*.16,0,0,0,.9])}t.sig.push(T)}}}}else if(l!=="track"&&l!=="forest"){let x={coast:2,pass:1,highway:3}[l];t.k%9===2&&!f.zone(r+20,"tunnel")&&(M(10,o+.5,2.6),g(10,o+.5,2.6,.75,.75,v(x,0)));for(let y of f.zones)if(y.type==="hair"||l==="coast"){if(y.type!=="hair")continue;for(let _=Math.max(r,y.s0+6);_<Math.min(r+ie,y.s1+8);_+=7){let b=Math.round((_-r)/gt);if(b>47)break;let T=-y.dir,S=T*(o+.35);M(b,S,1.3,.06),g(b,S,1.35,.55,.65,v(y.dir>0?6:7,0),T*-.35)}let w=y.s0-34;if(w>=r&&w<r+ie){let _=Math.round((w-r)/gt);M(Math.min(_,47),o+.5,2.3),g(Math.min(_,47),o+.5,2.35,.85,.8,v(y.dir>0?4:5,0))}}if(l==="highway"&&t.k%9===4&&!f.zone(r+40,"tunnel")){let w=Math.floor(t.k/9)%4;for(let _ of[o+.7,0])M(20,_,7.4,.32);u.push({...m(i(20,o/2+.3,7.2)),sc:[o+1.2,.35,.3],ry:-n[20].th,c:[.5,.52,.53]}),g(20,o*.62,7.3,6.4,2.4,[v(w%2*4,1,4,1.5),v(w%2*4,2.5,4,1.5)][w>>1])}if(l==="coast"||l==="pass"){let y=[],w=-(o+2.6),_=null;for(let b of[0,48,96]){let T=r+b;if(f.zoneW(T,"tunnel",1)>0||f.zoneW(T,"bridge",1)>0){_=null;continue}let S=b/gt,E=i(S,w,0),A=f.height(E[0]+h.x,E[2]+h.z,f.index(E[2]+h.z))-h.y;b<96&&(d.push({x:E[0]+h.x,y:A+h.y-.4,z:E[2]+h.z,sc:[.3,9.4,.3],c:[.62,.61,.58],d:w,ls:b,h:3}),u.push({x:E[0]+h.x,y:A+h.y+8.3,z:E[2]+h.z,sc:[1.8,.1,.1],ry:-n[S].th,c:[.4,.4,.4]}));let C=[E[0],A+8.45,E[2],n[S].ct,n[S].st];if(_)for(let P of[-.8,0,.8])for(let L=0;L<10;L++)for(let F of[L/10,(L+1)/10])y.push(B(_[0]+_[3]*P,C[0]+C[3]*P,F),B(_[1],C[1],F)-Math.sin(F*3.14)*.9-(P===0?-.1:0),B(_[2]+_[4]*P,C[2]+C[4]*P,F));_=C}if(y.length){let b=new xt;b.setAttribute("position",new lt(y,3));let T=new ti(b,this.wire);T.userData.own=!0,T.position.copy(h),t.g.add(T)}}if(l!=="highway")for(let y=0;y<48;y+=12)for(let w of[-1,1]){if(f.zone(r+y*gt,"tunnel"))continue;let _=w*(o+.02);u.push({...m(i(y,_,0)),sc:[.1,.95,.05],ry:-n[y].th,c:[.8,.8,.78],d:_,ls:y*gt});let b=i(y,_-w*.02,.84);t.pts.push([b[0],b[1],b[2],(w>0,.5),w>0?.42:.1,.05,.12])}}l==="track"&&this.trackProps&&this.trackProps(t,i,n,r,u,d,m,g),this.inst(t,this.g.box,this.prop,u,{cast:!0}),this.inst(t,this.g.cyl,this.prop,d,{cast:!0}),p.empty||this.add(t,p.make(),this.sign,{cast:!0})}signal(t,e){let n=(e+t*7.3)%30;return n<16?"g":n<19?"y":"r"}signals(t){if(this.id==="city")for(let[e,n]of this.chunks){if(!n.sig||!n.points)continue;let i=this.signal(e,t);if(n.sigNow===i)continue;n.sigNow=i;let r=n.points.geometry.attributes.aC,o=[i==="r"?[2.6,.12,.06]:[.05,0,0],i==="y"?[2.4,1.3,.1]:[.04,.02,0],i==="g"?[.1,2.2,1.1]:[0,.03,.01]];for(let a of n.sig)for(let c=0;c<3;c++)r.setXYZ(a+c,...o[c]),r.setW(a+c,i==="ryg"[c]?.95:.4);r.needsUpdate=!0}}lamps(t,e){let n=yt.uLampP.value,i=this.c.lamp,r={},o=yt.uLamp.value.w;for(let c=0;c<4;c++)n[c].w=0;let a=this.road.zone(t,"tunnel")||this.road.zone(t+14,"tunnel");if(a){let c=Math.round(t/12);for(let l=0;l<4;l++){let h=(c+(l>>1))*12;if(h<a.s0||h>a.s1)continue;this.surf(h,(l%2?1:-1)*this.road.half*.75,r);let u=l%2?1:-1,d=u*this.road.half*.7;n[l].set(r.x+Math.cos(r.th)*d,r.y+5.6,r.z+Math.sin(r.th)*d,9)}yt.uLampC.value.setRGB(1,.76,.46);return}if(yt.uLampC.value.setRGB(1,.76,.48),i&&o>0){let c=Math.floor((t+6)/(i/2));for(let l=0;l<4;l++){let h=c+l-1,u=h*i/2,d=h%2?-1:1,f=d*(this.road.half+this.c.shoulder-1.1);u<0||(this.surf(u,0,r),n[l].set(r.x+Math.cos(r.th)*f,r.y+8.5,r.z+Math.sin(r.th)*f,o*.9))}}}},Uf=new st;var nc={yuseong:{ev:1,m:2180,f:.49,a:.6,P:560,F:20500,vmax:262,grip:1.12,cd:.52,cl:.25,roll:1.5,pitch:1.3,soft:.35,buzz:.5,quick:1.12,regen:2.4,range:480},solgae:{m:1610,f:.505,a:1,P:300,T:510,red:7e3,idle:720,gears:[4.7,3.13,2.1,1.67,1.29,1,.84,.67],fd:3.15,vmax:252,grip:1.03,cd:.6,cl:.05,roll:2.4,pitch:2,soft:.45,buzz:.55,quick:1.1,shift:.14},gureum:{m:2240,f:.52,a:1,P:370,T:710,red:6200,idle:560,gears:[4.7,3,2.1,1.6,1.25,1,.82,.64],fd:2.9,vmax:250,grip:.96,cd:.62,cl:0,roll:3.4,pitch:3,soft:1,buzz:.12,quick:.84,shift:.32},dambi:{m:1470,f:.385,a:1,P:330,T:480,red:8500,idle:850,gears:[3.9,2.3,1.65,1.3,1.08,.88,.7],fd:3.75,vmax:302,grip:1.12,cd:.62,cl:.45,roll:1.4,pitch:1.7,soft:.2,buzz:.9,quick:1.2,shift:.07},salk:{m:1690,f:.55,a:.45,P:300,T:520,red:7e3,idle:800,gears:[3.56,2.52,1.68,1.02,.79,.76,.63],fd:4.1,vmax:250,grip:1.06,wet:1.12,snow:1.35,cd:.7,cl:.12,roll:2.1,pitch:1.9,soft:.42,buzz:.6,quick:1.05,shift:.09,turbo:1},goyo:{ev:1,m:1790,f:.48,a:1,P:210,F:9300,vmax:201,grip:.95,cd:.45,cl:0,roll:2.6,pitch:2.1,soft:.6,buzz:.28,quick:1,regen:2.7,range:540},dungji:{m:2020,f:.55,a:.4,P:185,T:420,red:6e3,idle:680,gears:[5,3.2,2.1,1.7,1.27,1,.85,.65],fd:3.4,vmax:200,grip:.92,wet:1.04,snow:1.15,cd:.86,cl:0,roll:4,pitch:3,soft:.85,buzz:.22,quick:.86,shift:.26},bawi:{m:2160,f:.52,a:.5,P:150,T:500,red:4400,idle:700,gears:[4.7,3,2.1,1.6,1.28,1,.8,.65],fd:4.1,vmax:172,grip:.84,wet:1.05,snow:1.35,dirt:1.32,cd:1.35,cl:0,roll:5.4,pitch:4.2,soft:1.15,buzz:1,quick:.74,shift:.32,tall:1},beom:{m:1480,f:.42,a:.68,P:470,T:600,red:8800,idle:950,gears:[3.13,2.18,1.63,1.28,1.03,.84,.69],fd:4.5,vmax:325,grip:1.22,cd:.72,cl:.95,roll:.9,pitch:1,soft:.1,buzz:1.25,quick:1.32,shift:.05},dokkaebi:{ev:1,m:1980,f:.5,a:.62,P:440,F:16800,vmax:260,grip:1.08,cd:.7,cl:.2,roll:2,pitch:1.9,soft:.35,buzz:.7,quick:1.18,regen:3.2,range:390,fake:{red:8e3,idle:1e3,steps:[48,82,118,156,200,250]}},mulgyeol:{ev:1,m:2080,f:.5,a:.55,P:310,F:12600,vmax:210,grip:1,cd:.52,cl:.05,roll:2.3,pitch:1.7,soft:.55,buzz:.35,quick:1,regen:3.4,range:510},baram:{m:990,f:.5,a:1,P:118,T:188,red:7500,idle:850,gears:[3.6,2.1,1.45,1.08,.84,.68],fd:3.9,vmax:214,grip:.98,cd:.6,cl:0,roll:3.2,pitch:2.4,soft:.45,buzz:1.05,quick:1.16,shift:.24,manual:1}},Hn=9.81,kf=(s,t)=>{let e=t/s.red,n=s.turbo||s.tall?ct(.06,.3,e)*(1-.32*ct(.72,1.02,e)):B(.62,1,ct(.05,.6,e))*(1-.2*ct(.82,1.02,e));return Math.min(s.T*n,s.P*1e3/(t*.10472+1))*(t>s.red?0:1)},jr=class{constructor(t,e){this.spec=t,this.d=e,this.R=t.body.R,this.wb=t.body.wb,this.a=this.wb*(1-e.f),this.b=this.wb*e.f,this.h=t.body.H*.36,this.Iz=e.m*this.a*this.b*1.08,this.width=t.body.W,this.reset(0,0,0)}reset(t,e,n,i=0){Object.assign(this,{x:t,z:e,yaw:n,vx:i,vy:0,r:0,st:0,ax:0,ay:0,gear:1,rpm:this.d.idle||0,shiftT:0,thr:0,brk:0,pitch:0,pitchV:0,rollA:0,rollV:0,heave:0,heaveV:0,slip:0,spin:0,kwF:0,boost:0,split:this.d.a,soc:82,limitCut:0,ev:[],dist:this.dist||0,bump:0,wheelRot:0,lat:0})}mu(t){let e=this.d,n=e.grip;return t.rain&&(n*=.74*(e.wet||1)),t.snow&&(n*=.4*(e.snow||1)),t.dirt&&(n*=.66*(e.dirt||1)),t.off&&(n*=.62*(e.dirt||1)),n}step(t,e,n){let i=this.d,r=4,o=t/r,a=e.assist??1,c=this.mu(n);this.ev.length=0,this.thr=Bt(this.thr,e.thr,e.thr>this.thr?14:22,t),this.brk=Bt(this.brk,e.brk,16,t);let l=Math.max(this.vx,0),h=.56,u=Math.atan(this.wb*c*Hn*(a>.5?.98:1.25)/(l*l+5))+.022,d=Math.min(h,u*(a?1:1.5)+(l<8?.2:0));this.dmax=d;let f=H(e.steer,-1,1)*d+(e.ff||0),p=(e.analog?9:4.4)*i.quick;this.st+=H(f-this.st,-p*t*Math.max(d,.05)*1.4-.002,p*t*Math.max(d,.05)*1.4+.002),this.st=H(this.st,-h,h);let m=0;for(let A=0;A<r;A++){let C=this.vx,P=Math.abs(C),L=0,F=this.thr;this.limitCut>0&&(F*=.1,this.limitCut-=o);let D=e.reverse&&C<2.5;if(n.go===!1&&(F=0),i.ev){let W=P*3.6/i.vmax;L=F*Math.min(i.F,i.P*1e3/Math.max(P,3))*(W>1?0:1),D&&(L=-this.thr*3600*(C>-6?1:0)),F<.04&&C>.4&&!D&&(L-=i.m*i.regen*.62*ct(.3,5,C)*(1-ct(20,60,C)*.55)),m=L*C/1e3}else{let W=i.gears[this.gear-1]*i.fd,V=P/this.R,z=V*W*9.549;this.shiftT>0&&(this.shiftT-=o,F*=.12);let $=this.gear===1?Math.max(z,i.idle+F*(i.turbo?2300:1700)*(1-ct(2,9,P))):Math.max(z,i.idle);this.rpm+=($-this.rpm)*Math.min(1,o*(this.shiftT>0?18:40)),i.turbo&&(this.boost+=(F*ct(.15,.4,this.rpm/i.red)-this.boost)*o*3.2);let Z=i.turbo?.55+.45*this.boost:1;L=F*kf(i,this.rpm)*Z*W*.9/this.R,D?L=-this.thr*4200*(C>-6?1:0):this.gear>0&&C>1&&(L-=(1-F)*(.045*i.T*(.35+this.rpm/i.red))*W/this.R),this.rpm>i.red*.995&&this.limitCut<=0&&(this.limitCut=.045,this.ev.push("limit")),m=L*C/1e3,P*3.6>i.vmax&&(L=Math.min(L,0))}let N=this.brk*i.m*Hn*1.18*Math.min(1,c+.12),O=i.m*Hn,G=i.m*this.ax*this.h/this.wb,nt=i.cl*.6*C*C,tt=Math.max(O*i.f-G+nt*.45,300),K=Math.max(O*(1-i.f)+G+nt*.55,300),It=c*Math.pow(tt/(O*i.f),-.12),Nt=c*Math.pow(K/(O*(1-i.f)),-.12)*1.04,zt=i.a;i.a<.9&&i.a>.1&&(zt=H(i.a+(Math.abs(this.slipF||0)>.09?.15:0)-(this.spinR||0)*.3,.2,.85)),this.split=zt;let $t=L*(1-zt),Q=L*zt,Kt=Math.sign(C)||0,re=P<.35;re||($t-=Kt*N*.62,Q-=Kt*N*.38);let ge=It*tt,wn=Nt*K,le=a>.3?.9:1;this.spinR=Math.max(0,Math.abs(Q)/wn-1),this.spinF=Math.max(0,Math.abs($t)/ge-1);let he=Math.max(this.spinR,this.spinF);$t=H($t,-ge*(a?.93:.8),ge*le),Q=H(Q,-wn*(a?.93:.8),wn*le),this.spin=B(this.spin,he>0?1:0,.1);let q=Math.max(P,2.2),j=Math.atan2(this.vy+this.a*this.r,q)*(Kt||1)-this.st*(Kt||1)*(Kt||1),et=Math.atan2(this.vy-this.b*this.r,q)*(Kt||1);this.slipF=j,this.slipR=et;let at=(W,V,z,$,Z,Et)=>{let dt=Math.sqrt(Math.max(.06,1-Math.pow($/Z,2)*.92));return-z*V*dt*Math.sin(1.42*Math.atan(Et*W))},rt=at(j,tt,It,$t,ge,13.5),St=at(et,K,Nt,Q,wn,15.5),pt=.5*1.2*i.cd*C*P+i.m*Hn*(n.off?.16:n.dirt?.026:n.snow?.022:.011)*(re?C*3:Kt),Dt=Math.cos(this.st),Ft=Math.sin(this.st),Vt=$t*Dt+Q-rt*Ft-pt-i.m*Hn*(n.grade||0),oe=rt*Dt+St+$t*Ft+i.m*Hn*(n.bank||0),Ae=Vt/i.m,jt=oe/i.m,Ke=this.a*(rt*Dt+$t*Ft)-this.b*St;if(a>.3){let W=this.st*C/(this.wb+.0024*C*C*this.wb*.4),V=H(this.r-W,-1.2,1.2);(Math.abs(et)>.055||Math.abs(V)>.18)&&(Ke-=V*i.m*3.6*a)}let on=C+(Ae+this.vy*this.r)*o;re&&this.brk>.1?(this.vx*=.6,Math.abs(this.vx)<.03&&(this.vx=0)):this.brk>.05&&on*C<0?this.vx=0:this.vx=on,this.vy+=(jt-C*this.r)*o,this.r+=Ke/this.Iz*o;let R=ct(4.5,1.2,P);R>0&&(this.vy=B(this.vy,this.vx*Math.tan(this.st)*this.b/this.wb,R*.5),this.r=B(this.r,this.vx*Math.tan(this.st)/this.wb,R*.5)),this.ax=B(this.ax,Ae,.08),this.ay=B(this.ay,jt,.08),this.yaw+=this.r*o;let U=Math.sin(this.yaw),k=Math.cos(this.yaw);this.x+=(this.vx*U+this.vy*k)*o,this.z+=(-this.vx*k+this.vy*U)*o,this.dist+=P*o,this.wheelRot+=this.vx/this.R*o}this.lat=Math.max(Math.abs(this.slipF),Math.abs(this.slipR));let g=this.vx*3.6;if(i.ev)if(this.kwF=Bt(this.kwF,H(m/i.P,-.35,1),9,t),this.soc=Math.max(3,this.soc-Math.max(m,m*.7)*t/3600/(i.range*.17)*100),i.fake){let A=i.fake,C=0;for(;C<A.steps.length-1&&g>A.steps[C]*(.62+.38*this.thr);)C++;C+1!==this.gear&&(C+1>this.gear?this.ev.push("up"):this.ev.push("down"),this.gear=C+1,this.limitCut=.05);let P=C?A.steps[C-1]:0,L=H((g-P*.55)/(A.steps[C]*1-P*.55),0,1.04);this.rpm=Bt(this.rpm,B(C?A.red*.42:A.idle,A.red,L)*(.9+.1*this.thr),12,t)}else this.rpm=Math.abs(this.vx)*90;else if(this.kwF=Bt(this.kwF,H(m/i.P,0,1),9,t),this.soc=Math.max(4,this.soc-Math.max(m,4)*t/3600*.16),this.sinceUp=(this.sinceUp||0)+t,this.sinceDn=(this.sinceDn||0)+t,this.shiftT<=0&&!e.reverse){let A=i.gears.length,C=F=>Math.abs(this.vx)/this.R*i.gears[F-1]*i.fd*9.549,P=B(.36,.975,Math.pow(this.thr,1.2))*i.red,L=B(.2,.62,this.thr)*i.red;this.gear<A&&C(this.gear)>P&&(this.thr>.05||C(this.gear)>i.red*.8)&&(this.sinceDn>.9||C(this.gear)>i.red*.94)?(this.sinceUp=0,this.gear++,this.shiftT=i.shift,this.ev.push("up")):this.gear>1&&C(this.gear)<L&&C(this.gear-1)<i.red*.9&&(this.sinceUp>1.5||this.thr>.9||C(this.gear)<i.red*.12)&&(this.sinceDn=0,this.gear--,this.shiftT=i.shift*.8,this.ev.push("down"))}let v=Math.abs(this.vx),M=n.s||0,x=(n.dirt?2.6:n.off?2.8:n.city?.9:.75)*(n.snow?1.3:1),y=x*(.35+i.buzz*.65)*ct(.5,12,v),w=we(M*.09,1.3)*.5+we(M*.31,7.7)*.3,_=we(M*1.7,3.1)*.12,b=w*.03*x*(.5+i.soft)+_*.03*y,T=B(15,7.2,Math.min(i.soft,1)),S=B(.55,.26,Math.min(i.soft,1)),E=(A,C,P)=>{let L=(P-this[A])*T*T-this[C]*2*S*T;this[C]+=L*t,this[A]+=this[C]*t};for(let A=0;A<1;A++)E("pitch","pitchV",H(-this.ax/Hn,-1.3,1.3)*i.pitch*.01745+we(M*.13,21)*.006*x*(.4+i.soft)),E("rollA","rollV",H(this.ay/Hn,-1.5,1.5)*i.roll*.01745+we(M*.11,41)*.006*x*(.4+i.soft)),E("heave","heaveV",b);return this.bump=_*y,Math.abs(this.ax)<.02&&(this.ax*=.9),this}};function Qr(s,t,e,n,i=2.4,r=140){let o=99,a={};for(let c=0;c<r;c+=6){s.at(t+c,a);let l=Math.abs(a.k),h=Math.sqrt(n/Math.max(l,4e-4));o=Math.min(o,Math.sqrt(h*h+2*i*Math.max(0,c-e*.35)))}return o}var Fa=["#e8e8e6","#dcdedf","#1a1c1f","#2b2e33","#8b9096","#5c6268","#22324a","#6e1f22","#d8d2c4","#3c4a42"],to=class{constructor(t,e){this.scene=t,this.w=e,this.list=[],this.kinds=[],this.r=Zt(99),this.o={},this.root=new Lt,t.add(this.root);let n=new xt;this.N=84,n.setAttribute("position",new kt(new Float32Array(this.N*3),3)),n.setAttribute("aC",new kt(new Float32Array(this.N*4),4)),this.pts=new vn(n,e.pointMat),this.pts.frustumCulled=!1,this.pts.renderOrder=6,t.add(this.pts)}prepare(){if(!this.kinds.length){for(let t of["solgae","dungji","goyo","salk","gureum","mulgyeol"]){let e=pe.find(i=>i.id===t),n=Oi(e,1);this.kinds.push(this.bake(n,e))}this.kinds.push(this.truck())}}bake(t,e){t.updateMatrixWorld(!0);let n=t.userData.mesh,i=[];t.traverse(a=>{if(!a.isMesh||a===n)return;let c=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let d in c.attributes)["position","normal"].includes(d)||c.deleteAttribute(d);c.applyMatrix4(a.matrixWorld);let l=a.material.color||new st(.1,.1,.1),h=c.attributes.position.count,u=new Float32Array(h*3);for(let d=0;d<h;d++)u.set([l.r,l.g,l.b],d*3);c.setAttribute("color",new kt(u,3)),i.push(c)});let r=$e(i),o=Fa.slice(0,6).map((a,c)=>La(t.userData.tx,Fa[(c*3+e.id.length)%Fa.length],{flake:.3}));return{body:n.geometry,rest:r,mats:o,L:e.body.L,W:e.body.W,y:.66,hw:e.body.W*.38}}truck(){let t=ft.rbox,e=[],n=(i,r)=>{i=i.toNonIndexed&&i.index?i.toNonIndexed():i;for(let l in i.attributes)["position","normal"].includes(l)||i.deleteAttribute(l);let o=i.attributes.position.count,a=new Float32Array(o*3),c=new st(r);for(let l=0;l<o;l++)a.set([c.r,c.g,c.b],l*3);i.setAttribute("color",new kt(a,3)),e.push(i)};n(t(2.3,2.5,5.2,.05,0,2.05,1.2),"#dfe3e4"),n(t(2.32,.3,5.22,.02,0,1.5,1.2),"#2a6f8f"),n(t(2.15,1.75,1.7,.22,0,1.45,-2.55),"#e9ebea"),n(t(1.95,.72,.1,.05,0,1.78,-3.38),"#101418"),n(t(2.17,.5,.7,.05,0,1.78,-2.7),"#101418"),n(t(2.2,.35,.2,.05,0,.62,-3.4),"#333"),n(t(1.6,.3,6.4,.05,0,.6,.2),"#1a1a1a");for(let i of[-2.5,1.9,2.95])for(let r of[-1,1]){let o=new Ot(.44,.44,.34,18).rotateZ(Math.PI/2).translate(r*.92,.44,i);n(o,"#151515")}return{body:null,rest:$e(e),L:7.2,W:2.35,y:.75,hw:.95,slow:.86,truck:1}}reset(t,e,n){for(let r of this.list)this.root.remove(r.g);if(this.list=[],this.n=t,!t){this.pts.visible=!1;return}this.prepare(),this.pts.visible=!0,this.rest||(this.rest=At(new vt({vertexColors:!0,roughness:.55,metalness:.15}),{near:1,key:"trest"}));let i=this.w.c;for(let r=0;r<t;r++){let o=this.r,a=this.kinds[o()<(n==="highway"?.2:.08)?6:o.int(0,5)],c=new Lt,l=null;if(a.body){l=o.pick(a.mats);let p=new ut(a.body,l);p.castShadow=!0,c.add(p)}let h=new ut(a.rest,this.rest);h.castShadow=!0,c.add(h),this.root.add(c);let u=r%5<(i.lanes>1?3:2)?1:-1,d=i.lanes>1?o.int(a.truck?i.lanes-1:0,i.lanes-1):0,f={g:c,k:a,mat:l,dir:u,lane:d,v:i.tSpeed,s:0,d:0,f:.86+o()*.24,brake:0};this.place(f,e+(u>0?60+r*(i.lanes>1?34:80):130+r*70),1),this.list.push(f)}}laneD(t){let e=this.w.c;return t.dir*(e.median/2+(t.lane+.5)*e.laneW)}place(t,e){for(let n=0;n<8&&this.list.some(i=>i!==t&&i.dir===t.dir&&i.lane===t.lane&&Math.abs(i.s-e)<22);n++)e+=26;t.s=Math.max(8,e),t.d=this.laneD(t),t.v=this.w.c.tSpeed*t.f*(t.k.slow||1)}update(t,e,n){if(!this.n)return;let i=this.w,r=i.c,o=i.road,a=this.o,c=this.pts.geometry.attributes.position,l=this.pts.geometry.attributes.aC,h=null,u=0,d=i.pointMat.uniforms.gain.value>.4;for(let f of this.list){(f.dir>0?f.s<e.s-130||f.s>e.s+i.ahead-60:f.s<e.s-110)&&this.place(f,f.dir>0?f.s<e.s?e.s+i.ahead-160-this.r()*120:e.s+90+this.r()*100:e.s+i.ahead-130-this.r()*150);let p=Math.min(r.tSpeed*f.f*(f.k.slow||1),f.dir>0?Qr(o,f.s,f.v,2.6,1.8,70):99,f.dir<0?Math.sqrt(2.6/Math.max(4e-4,Math.abs(o.at(f.s,a).k))):99),m=H((p-f.v)*.9,-3.2,1.7),g=(E,A,C)=>{let P=(E-f.s)*f.dir-C;if(P<-1||P>70)return;let L=3.5+f.v*1.25;m=Math.min(m,H((P-L)*.35+(A-f.v)*.9,-8,1.7))};for(let E of this.list)E!==f&&E.dir===f.dir&&E.lane===f.lane&&g(E.s,E.v,(E.k.L+f.k.L)/2);if(Math.abs(e.d-f.d)<1.9&&g(e.s,e.v*(f.dir>0?1:-1),2.4+f.k.L/2),i.id==="city"){let E=this.stop(f.s,f.dir,n);if(E<60){let A=E-f.k.L/2;A>-3&&(m=Math.min(m,H((A-1-f.v*1)*.4-f.v*.2,-6,1.7))),A<1.2&&A>-3&&(f.v=0,m=0)}}f.v=Math.max(0,f.v+m*t),f.brake=Bt(f.brake,m<-.6||f.v<.3?1:0,10,t),f.s+=f.v*f.dir*t,f.s<6&&(f.s=6),i.surf(f.s,f.d,a);let v=Math.cos(a.th),M=Math.sin(a.th);if(f.x=a.x+v*f.d,f.z=a.z+M*f.d,f.g.position.set(f.x,a.sy,f.z),f.g.rotation.set(a.g*(f.dir>0?1:-1),-a.th+(f.dir<0?Math.PI:0),-a.bank*f.dir*-1,"YXZ"),f.mat){let E=f.mat.userData.u;E.uHead.value=d?1.6:.5,E.uTail.value=Math.max(E.uTail.value*.8,(d?.5:.12)+f.brake*1.6)}let x=f.s-e.s,y=f.d-e.d,w=Math.hypot(x,y),_=Math.abs(e.v-f.v*f.dir);f.g.visible=w<700,(!h||w<h.dist)&&(h={dist:w,rel:_,side:f.dir,x:H(y/4,-1,1),c:f,ds:x,dd:y});let b=M*f.dir,T=-v*f.dir,S=(e.x-f.x)*b+(e.z-f.z)*T;for(let E of[-1,1]){let A=S>0,C=f.k,P=A?C.L/2+.05:-C.L/2-.05,L=E*C.hw;if(u>=this.N)break;if(c.setXYZ(u,f.x+b*P+v*L,a.sy+(A?C.y:C.y+.16),f.z+T*P+M*L),!d)l.setXYZW(u,0,0,0,.1);else if(A){let F=Math.pow(H(S/(w+.01),0,1),6);l.setXYZW(u,2.2*F+.3,2.1*F+.28,1.9*F+.25,.9+F*1.6)}else l.setXYZW(u,.9+f.brake*1.7,.05,.03,.8+f.brake*.5);u++,d&&u<this.N&&ic.value>.5&&(c.setXYZ(u,c.getX(u-1),a.sy-0-.25,c.getZ(u-1)),l.setXYZW(u,l.getX(u-1)*.32,l.getY(u-1)*.32,l.getZ(u-1)*.32,1.5),u++)}}for(;u<this.N;u++)l.setXYZW(u,0,0,0,.01);return c.needsUpdate=l.needsUpdate=!0,this.near=h,h}stop(t,e,n){let r=Math.floor(t/96);for(let o=0;o<4;o++){let a=r+o*e;if((a%3+3)%3!==1)continue;let c=a*96+(e>0?28.4:67.6),l=(c-t)*e;if(!(l<-3))return this.w.signal(a,n)==="g"?999:l}return 999}leader(t,e=1.7){let n=null;for(let i of this.list){let r=i.s-t.s-i.k.L/2-t.halfL;r>-2&&r<120&&Math.abs(i.d-t.d)<e&&i.dir>0&&(!n||r<n.g)&&(n={g:r,v:i.v,c:i})}return n}hit(t){for(let e of this.list)if(Math.abs(e.s-t.s)<(e.k.L/2+t.halfL)*.96&&Math.abs(e.d-t.d)<(e.k.W/2+t.halfW)*.94)return e;return null}},ic={value:0},sc=s=>ic=s;var eo=class{constructor(t){let n=Zt(8),i=new Float32Array(1500*6),r=new Float32Array(1500*2);for(let l=0;l<1500;l++){let h=n(),u=n(),d=n();i.set([h,u,d,h,u,d],l*6),r.set([0,1],l*2)}let o=new xt;o.setAttribute("position",new kt(i,3)),o.setAttribute("aE",new kt(r,1)),this.u={off:{value:new I},vel:{value:new I},cam:{value:new I},box:{value:new I(34,16,34)},col:{value:new st},a:{value:.35},inn:{value:1.6}},this.rain=new ti(o,new Be({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:"attribute float aE; uniform vec3 off,vel,cam,box; uniform float inn; varying float vA; void main(){ vec3 p=mod(position*box-off,box)-box*.5; p+=vel*aE*.028; float r=length(p.xz); vA=(1.-aE*.8)*smoothstep(17.,9.,r)*smoothstep(inn*.8,inn*1.6,r); gl_Position=projectionMatrix*viewMatrix*vec4(p+cam,1.); }",fragmentShader:`uniform vec3 col; uniform float a; varying float vA; void main(){ gl_FragColor=vec4(col,a*vA);
#include <colorspace_fragment>
}`})),this.rain.frustumCulled=!1,this.rain.renderOrder=7;let a=new xt,c=new Float32Array(1400*3);for(let l=0;l<c.length;l++)c[l]=n();a.setAttribute("position",new kt(c,3)),this.snow=new vn(a,new Be({uniforms:{...this.u,k:{value:600},t:yt.uTime},transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 off,cam,box; uniform float k,t,inn; varying float vA; void main(){ vec3 p=mod(position*box-off+vec3(sin(t+position.y*30.)*.4,0.,cos(t*.8+position.x*30.)*.4),box)-box*.5; float r=length(p.xz); vA=smoothstep(17.,8.,r)*smoothstep(inn*.8,inn*1.6,r); vec4 m=viewMatrix*vec4(p+cam,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(k*.035/max(-m.z,.3),1.2,14.); }",fragmentShader:`uniform vec3 col; varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(col,smoothstep(.5,.15,d)*vA*.9);
#include <colorspace_fragment>
}`})),this.snow.frustumCulled=!1,this.snow.renderOrder=7,t.add(this.rain,this.snow),this.rain.visible=this.snow.visible=!1}update(t,e,n,i,r,o){if(this.rain.visible=i==="rain"&&!o,this.snow.visible=i==="snow"&&!o,i==="clear")return;let a=i==="rain"?13:1.6,c=this.u,l=c.box.value;c.cam.value.copy(e),this.fall=((this.fall||0)-a*t)%l.y,c.off.value.set(e.x%l.x,e.y%l.y-this.fall,e.z%l.z),c.vel.value.set(-n.x,-a,-n.z),c.col.value.setScalar(B(.32,.8,r)),c.a.value=B(.2,.34,r)}};function rc(s){let t=Ps(s.body),e=s.body,n=s.skin,i=P=>({n:t.zN,t:t.zT,f:t.zf,r:t.zr})[P[0]]+parseFloat(P.slice(1)),r=t.gz0+.03,o=i(n.ws)+.03,a=[],c=[],l=[],h=26,u=16,d=t.w(t.gz0)*(e.shoulder||.93)*(e.gb||.95)-.05,f=e.roofW/2-.03,p=(P,L)=>{let F=9,D=0;for(let N=0;N<=40;N++){let O=_n(t,P,N/40),G=Math.abs(O[0]-L);G<F&&(F=G,D=O[1])}return D};for(let P=0;P<=u;P++){let L=P/u,F=B(r,o,L),D=0;for(let N=0;N<=h;N++){let O=(N/h-.5)*2,G=O*B(d,f,L);a.push(G,p(F,Math.abs(G))-.012,F+0),c.push(G,L)}}for(let P=0;P<u;P++)for(let L=0;L<h;L++){let F=P*(h+1)+L,D=F+h+1;l.push(F,F+1,D,F+1,D+1,D)}let m=new I(0,p(r,0),r),g=new I(0,p(o,0),o),v=m.distanceTo(g);for(let P=1;P<c.length;P+=2)c[P]*=v;let M=new xt;M.setAttribute("position",new lt(a,3)),M.setAttribute("uv",new lt(c,2)),M.setIndex(l),M.computeVertexNormals();let x=-(s.cab.ex??.36),y=Math.min(.62,v*.86),w={uTime:yt.uTime,wet:{value:0},spd:{value:0},wp:{value:0},wpDir:{value:1},L:{value:y},P1:{value:new Y(x+.3,-.035)},P2:{value:new Y(x+.3+.62,-.035)},sky:{value:new st(.7,.8,.9)},gnd:{value:new st(.1,.1,.1)},lamp:{value:new st(0,0,0)},since:{value:new Y(9,9)},snow:{value:0},tun:yt.uTunIn,glare:{value:0}},_=new ut(M,new Be({uniforms:w,transparent:!0,depthWrite:!1,side:Xt,vertexShader:"varying vec2 vU; varying vec3 vN,vV; void main(){ vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-p.xyz; gl_Position=projectionMatrix*p; }",fragmentShader:`varying vec2 vU; varying vec3 vN,vV; uniform float uTime,wet,spd,wp,wpDir,L,snow,tun,glare; uniform vec2 P1,P2,since; uniform vec3 sky,gnd,lamp;
    float h(vec2 p){ p=fract(p*vec2(233.34,851.73)); p+=dot(p,p+23.45); return fract(p.x*p.y); }
    vec3 dropl(vec2 p,float sz,float seed,float age){ vec2 g=p/sz; vec2 id=floor(g); vec2 f=fract(g)-.5; float r=h(id+seed); float per=2.5+r*5.; float t=uTime/per+r*9.; float k=floor(t); float rr=h(id+seed+k*1.7); vec2 o=(vec2(h(id+k+3.),h(id+k*2.+7.))-.5)*.62; float born=fract(t)*per; float vis=step(.32,rr)*smoothstep(0.,.05,min(born,age)); float R=(.10+.22*rr)*smoothstep(0.,.3,min(born,age)+.12); vec2 q=(f-o)*vec2(1.,.86); float d=length(q); float a=smoothstep(R,R*.72,d)*vis; return vec3(q/R,a); }
    void main(){ if(wet<=0.) discard;
      // \uC640\uC774\uD37C\uAC00 \uC9C0\uB098\uAC04 \uB4A4\uB85C \uC5BC\uB9C8\uB098 \uB410\uB098
      float age=9.; for(int i=0;i<2;i++){ vec2 q=vU-(i==0?P1:P2); float r=length(q), a=atan(q.y,-q.x); float A=a/2.45; if(r<L&&r>.05&&A>0.&&A<1.){ float s=wpDir>0.?(wp>=A?(wp-A)*.55:9.+since.x):(wp<=A?(A-wp)*.55:9.+since.x); if(wp<=0.001) s=since.x+A*.55; age=min(age,s); } }
      vec2 p=vU; p.y-=uTime*.002*spd; vec4 c=vec4(0.); vec3 V=normalize(vV);
      for(int i=0;i<3;i++){ float sz=i==0?.030:i==1?.017:.0095; vec3 d=dropl(p+float(i)*3.7,sz,float(i)*11.,age); if(d.z>0.){ vec2 n=d.xy; float up=-n.y; vec3 col=mix(gnd,sky,smoothstep(-.75,.55,up)); col=mix(col,sky*1.15,smoothstep(.62,.95,length(n-vec2(-.25,.35)))*.0); col+=lamp*pow(max(0.,1.-length(n-vec2(.2,.35))*2.),2.); col*=1.-.35*smoothstep(.6,1.,length(n)); float a=d.z*(i==2?.55:.78); c=mix(c,vec4(col,1.),a*(1.-c.a*.3)); c.a=max(c.a,a); } }
      // \uD750\uB974\uB294 \uBB3C\uAE38
      { float x=vU.x*34.; float id=floor(x); float r=h(vec2(id,5.)); float w=sin(vU.y*22.+r*30.)*.22; float l=smoothstep(.16,.04,abs(fract(x)-.5+w)); float y=fract(vU.y*.9-uTime*(.10+.5*r)*(.2+spd*.03)+r); float a=l*smoothstep(.0,.08,y)*smoothstep(.45,.1,y)*step(.62,r)*smoothstep(.4,1.4,age)*.5; c=mix(c,vec4(mix(gnd,sky,.72),1.),a); c.a=max(c.a,a); }
      float film=(1.-smoothstep(0.,.35,age))*.10; c.rgb=mix(sky*.8,c.rgb,step(.01,c.a)); c.a=max(c.a,film); if(snow>.5){ c.rgb=vec3(.85,.88,.92)*sky*1.2; c.a*=.5; }
      gl_FragColor=vec4(c.rgb,c.a*wet);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));_.renderOrder=8,_.frustumCulled=!1;let b=new Lt;b.add(_);let T=At(new vt({color:789517,roughness:.6}),{near:1,key:"wiper"}),S=new Lt,E=g.clone().sub(m).normalize(),A=new I(1,0,0).cross(E).normalize();A.y<0&&A.negate(),S.matrixAutoUpdate=!1,S.matrix.makeBasis(new I(1,0,0),E,new I(1,0,0).cross(E)).setPosition(m.clone().addScaledVector(A,.03)),b.add(S);let C=[w.P1.value,w.P2.value].map(P=>{let L=new Lt,F=new ye(y*.94,.012,.012).translate(-y*.53,0,0),D=new ye(y*.5,.018,.014).translate(-y*.25,.006,.006);return L.add(new ut(F,T),new ut(D,T)),L.position.set(P.x,P.y,0),S.add(L),L});if(s.skin.open){let P=new ut(M,new vt({color:10070704,transparent:!0,opacity:.035,roughness:.05,side:Xt,depthWrite:!1}));P.renderOrder=4,b.add(P)}return b.userData={u:w,W:C,t:0,len:y},b}function oc(s,t,e,n,i,r,o){let a=s.userData,c=a.u,l=e==="rain"?1:e==="snow"?.8:0;c.wet.value=l,c.snow.value=e==="snow"?1:0,c.spd.value=n;let h=l>0;if(a.W.forEach(u=>u.visible=!0),h){let u=e==="snow"?1.8:B(.9,.15,H(n/30,0,1)),d=.62,f=d*2+u;a.t+=t,a.t>f&&(a.t-=f,o&&o());let p=a.t,m=c.wp.value;p<d?(c.wp.value=.5-.5*Math.cos(Math.PI*p/d),c.wpDir.value=1,c.since.value.x=u*0+0,c.since.value.x=f-d):p<d*2?(c.wp.value=.5+.5*Math.cos(Math.PI*(p-d)/d),c.wpDir.value=-1,c.since.value.x=0):(c.wp.value=0,c.wpDir.value=1,c.since.value.x=p-d*2)}else c.wp.value=0;for(let u of a.W)u.rotation.z=-c.wp.value*2.45-.03;c.sky.value.copy(r.u.hor.value).multiplyScalar(i>.8?1.4:.95),c.gnd.value.copy(r.u.gnd.value).multiplyScalar(.55),c.lamp.value.setRGB(1,.75,.45).multiplyScalar(i>.5?.9:0)}function ac(){let s=new Lt,t=[[0,0],[.027,0],[.0275,.003],[.037,.088],[.0385,.09],[.0385,.093],[.0365,.093]].map(o=>new Y(...o)),e=new ut(new ii(t,36),At(new vt({color:"#d9d2c3",roughness:.8,side:Xt,envMapIntensity:.6}),{cabin:1,key:"cup"})),n=new ut(new Ot(.0352,.0312,.04,36,1,!0).translate(0,.05,0),At(new vt({color:"#a5673a",roughness:.9,envMapIntensity:.5}),{cabin:1,key:"cup"}));e.castShadow=!0;let i=new ut(new ms(.0345,32).rotateX(-Math.PI/2),At(new vt({color:"#3a1c0c",roughness:.12,envMapIntensity:1}),{cabin:1,key:"cup"}));i.position.y=.08;let r=new ut(new Ot(.046,.048,.006,32),At(new vt({color:"#151515",roughness:1}),{cabin:1,key:"cup"}));return s.add(e,n,i,r),s.userData={liq:i,fill:1,tx:0,tz:0,vx:0,vz:0},s}function lc(s,t,e,n){let i=s.userData,r=3,o=t/r,a=0;for(let d=0;d<r;d++)i.vx+=((-n/9.81-i.tx)*17*17-2*.13*17*i.vx)*o,i.vz+=((e/9.81-i.tz)*17*17-2*.13*17*i.vz)*o,i.tx+=i.vx*o,i.tz+=i.vz*o;let c=Math.hypot(i.tx,i.tz),l=.5+(1-i.fill)*2.3;c>l&&(a=(c-l)*t*.95,i.fill=Math.max(0,i.fill-a));let h=Math.min(1,.9/Math.max(c,.01));i.liq.rotation.set(Math.atan(i.tz*h),0,-Math.atan(i.tx*h),"XZY"),i.liq.position.y=.012+.071*i.fill;let u=.0268+.0082*i.fill;return i.liq.scale.setScalar(u/.0345*.98),a}var Ua=(s,t,e,n,i)=>{let r=e[0]-t[0],o=e[1]-t[1],a=e[2]-t[2],c=s[0]-t[0],l=s[1]-t[1],h=s[2]-t[2],u=H((c*r+l*o+h*a)/(r*r+o*o+a*a),0,1);return Math.hypot(c-r*u,l-o*u,h-a*u)-B(n,i,u)},Hi=(s,t,e)=>{let n=H(.5+.5*(t-s)/e,0,1);return B(t,s,n)-e*n*(1-n)};function Nf(s){let t=[[.031,.01,.98],[.0105,.0104,1.03],[-.0105,.01,1],[-.0305,.0088,.9]],e=t.map(([r,o,a])=>{let c=s+o;return[[[c+.013,r*.92,.016],[c+.006,r,-s*.9-.004],o*1.18,o*1.12],[[c+.006,r,-s*.9-.004],[.004,r*1.02-.001,-(s+o*.9)*a],o*1.1,o],[[.004,r*1.02-.001,-(s+o*.9)*a],[-(s+o*.45),r*1.02-.002,-s*.55],o,o*.84]]}),n=[[[s+.0225,.026,.022],[s+.026,-.027,.026],.0165,.0168],[[s+.022,.012,.031],[s+.032,-.036,.044],.015,.019],[[s+.026,-.03,.036],[s+.043,-.056,.088],.0195,.0212],[[s+.037,-.02,.034],[s+.049,-.056,.092],.0165,.0215],[[s+.046,-.056,.088],[s+.062,-.078,.15],.0235,.027]],i=[[[s+.022,-.014,.041],[s+.004,.014,.036],.0145,.0125],[[s+.004,.014,.036],[-.003,.043,s+.0095],.0125,.0098]];return r=>{let o=9;for(let l of n)o=Hi(o,Ua(r,...l),.012);let a=9;for(let l of e){let h=9;for(let u of l)h=Hi(h,Ua(r,...u),.004);a=Hi(a,h,.0022)}o=Hi(o,a,.0065);let c=9;for(let l of i)c=Hi(c,Ua(r,...l),.006);return Hi(o,c,.006)}}function Bf(s,t,e,n){let i=[0,1,2].map(p=>Math.ceil((e[p]-t[p])/n)+1),[r,o,a]=i,c=new Float32Array(r*o*a),l=new Int32Array(r*o*a).fill(-1),h=(p,m,g)=>(g*o+m)*r+p,u=[],d=[];for(let p=0;p<a;p++)for(let m=0;m<o;m++)for(let g=0;g<r;g++)c[h(g,m,p)]=s([t[0]+g*n,t[1]+m*n,t[2]+p*n]);for(let p=0;p<a-1;p++)for(let m=0;m<o-1;m++)for(let g=0;g<r-1;g++){let v=0,M=0,x=0,y=0,w=[];for(let b=0;b<8;b++)w.push(c[h(g+(b&1),m+(b>>1&1),p+(b>>2))]);let _=0;for(let b of w)b<0&&_++;if(!(!_||_===8)){for(let[b,T]of zf){let S=w[b],E=w[T];if(S<0==E<0)continue;let A=S/(S-E);M+=B(b&1,T&1,A),x+=B(b>>1&1,T>>1&1,A),y+=B(b>>2,T>>2,A),v++}l[h(g,m,p)]=u.length/3,u.push(t[0]+(g+M/v)*n,t[1]+(m+x/v)*n,t[2]+(p+y/v)*n)}}for(let p=1;p<a-1;p++)for(let m=1;m<o-1;m++)for(let g=1;g<r-1;g++){let v=c[h(g,m,p)];for(let[M,x,y]of[[[1,0,0],[0,1,0],[0,0,1]],[[0,1,0],[0,0,1],[1,0,0]],[[0,0,1],[1,0,0],[0,1,0]]]){let w=c[h(g+M[0],m+M[1],p+M[2])];if(v<0==w<0)continue;let _=(A,C)=>l[h(g-x[0]*A-y[0]*C,m-x[1]*A-y[1]*C,p-x[2]*A-y[2]*C)],b=_(0,0),T=_(1,0),S=_(1,1),E=_(0,1);b<0||T<0||S<0||E<0||(v<0?d.push(b,T,S,b,S,E):d.push(b,S,T,b,E,S))}}let f=new xt;return f.setAttribute("position",new lt(u,3)),f.setIndex(d),f.computeVertexNormals(),f}var zf=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],ka={};function Of(s){let t=s.toFixed(4);if(ka[t])return ka[t];let e=Nf(s),n=Bf(e,[-.045,-.12,-.05],[.12,.07,.165],.0036);n.deleteAttribute("uv");let i=n.attributes.position,r=new Float32Array(i.count*3);for(let o=0;o<i.count;o++){let a=i.getX(o),c=i.getY(o),l=i.getZ(o),h=Math.exp(-Math.pow((a-s-.024)/.012,2)-Math.pow((l-.004)/.016,2))*.6+Math.exp(-Math.pow((l+s+.012)/.01,2))*.35,u=Math.abs(Math.sin((c+.0205)/.0205*Math.PI));r.set([.47+h*.05,.265-h*.05,.175-h*.04].map(d=>d*B(1,.92,(1-u)*(l<.01?1:0))),o*3)}return n.setAttribute("color",new kt(r,3)),ka[t]=n}function cc(s){let t=At(new Nn({vertexColors:!0,roughness:.6,sheen:.12,sheenColor:new st(.9,.35,.22),sheenRoughness:.5,envMapIntensity:.4}),{cabin:1,key:"skin",normal:"vec3 q=vWp*0.+vHp*900.; normal=normalize(normal+(vec3(ns(q.xy),ns(q.yz),ns(q.zx))-.5)*.10);",vHead:"varying vec3 vHp;",vert:"vHp=position;",fHead:"varying vec3 vHp;"}),e=At(new vt({color:s.sleeve,roughness:.95,envMapIntensity:.35,normalMap:s.cloth,normalScale:new Y(.6,.6),side:Xt}),{cabin:1,key:"sleeve"}),n=Of(s.grip),i=[];for(let r of[-1,1]){let o=new Lt,a=new ut(n,t);a.castShadow=a.receiveShadow=!0,o.add(a),r<0&&(a.scale.x=-1);let c=22,l=20,h=[],u=[],d=[];for(let m=0;m<=c;m++){let g=m/c,v=B(.034,.062,Math.pow(g,.8))+(m===0?-.004:0)+(m>0&&m<3?.002:0);for(let M=0;M<=l;M++){let x=M/l*Math.PI*2,y=1+.045*Math.sin(g*34+Math.sin(x*2)*1.7)*Math.exp(-g*2.2)+.03*Math.sin(g*13+x*3);h.push(Math.cos(x)*v*y*1.08,Math.sin(x)*v*y,g*.36-.012),d.push(M/l*3,g*5)}}for(let m=0;m<c;m++)for(let g=0;g<l;g++){let v=m*(l+1)+g;u.push(v,v+1,v+l+1,v+1,v+l+2,v+l+1)}let f=new xt;f.setAttribute("position",new lt(h,3)),f.setAttribute("uv",new lt(d,2)),f.setIndex(u),f.computeVertexNormals();let p=new ut(f,e);p.castShadow=p.receiveShadow=!0,i.push({s:r,h:o,sl:p,wrist:new I(r*(s.grip+.0555),-.0705,.127)})}return i}var no=Math.PI*.75,Ds=Math.PI*2.25,hc=(s,t)=>B(no,Ds,H(s/t,0,1.02));function uc(s,t,e,n,i){let r=i.ink||"#e9ebe8",o=i.red||"#e2412c";s.save(),s.translate(t,e);let a=s.createRadialGradient(0,0,n*.2,0,0,n);a.addColorStop(0,i.bg1||"#191b1d"),a.addColorStop(1,i.bg||"#0b0c0d"),s.fillStyle=a,s.beginPath(),s.arc(0,0,n,0,Wt),s.fill(),i.ring&&(s.strokeStyle=i.ring,s.lineWidth=n*.02,s.beginPath(),s.arc(0,0,n*.6,0,Wt),s.stroke());let c=i.major,l=i.minor||5;for(let h=0;h<=c*l;h++){let u=h/(c*l),d=B(no,Ds,u),f=h%l===0,p=i.redFrom&&u*i.max>=i.redFrom-1e-6;s.strokeStyle=p?o:r,s.globalAlpha=f?1:.6,s.lineWidth=n*(f?.022:.01);let m=Math.cos(d),g=Math.sin(d),v=f?i.tick||.8:.86;s.beginPath(),s.moveTo(m*n*.93,g*n*.93),s.lineTo(m*n*v,g*n*v),s.stroke()}s.globalAlpha=1,i.redFrom&&(s.strokeStyle=o,s.lineWidth=n*.03,s.beginPath(),s.arc(0,0,n*.935,B(no,Ds,i.redFrom/i.max),Ds),s.stroke()),s.fillStyle=r,s.textAlign="center",s.textBaseline="middle",s.font=`${i.weight||600} ${n*(i.fs||.17)}px ${Se}`;for(let h=0;h<=c;h++){if(i.skip&&h%i.skip)continue;let u=B(no,Ds,h/c),d=(i.tick||.8)-.155;s.fillText(Math.round(i.max/c*h/(i.div||1)),Math.cos(u)*n*d,Math.sin(u)*n*d)}i.label&&(s.font=`500 ${n*.1}px ${Se}`,s.globalAlpha=.75,s.fillText(i.label,0,n*(i.ly??.42)),s.globalAlpha=1),s.restore()}var Mt=(s,t,e,n,i,r=600,o="center")=>{s.font=`${r} ${i}px ${Se}`,s.textAlign=o,s.textBaseline="middle",s.fillText(t,e,n)};var Hf=(s,t,e,n,i,r)=>{s.beginPath(),s.roundRect?s.roundRect(t,e,n,i,r):s.rect(t,e,n,i)};function fc(s,t,e,n,i,r,o=.5,a=.86,c=.55){let l=n.path;!l||l.length<2||(s.save(),s.beginPath(),l.forEach((h,u)=>{let d=t*o+h[0]*c*e/260,f=e*a-h[1]*c*e/260;u?s.lineTo(d,f):s.moveTo(d,f)}),s.lineJoin=s.lineCap="round",s.lineWidth=r*1.8,s.strokeStyle="rgba(255,255,255,.14)",s.stroke(),s.lineWidth=r,s.strokeStyle=i,s.stroke(),s.restore())}var Ls=(s,t,e,n,i)=>{i&&(s.fillStyle="#d02a22",s.beginPath(),s.arc(t,e,n,0,Wt),s.fill(),s.fillStyle="#fff",s.beginPath(),s.arc(t,e,n*.76,0,Wt),s.fill(),s.fillStyle="#111",Mt(s,i,t,e+n*.05,n*(i>99?.72:.9),800))},Vn=(s,t,e,n,i)=>{if(!(!i.blink||!i.blinkOn)){s.fillStyle="#41e07a";for(let r of[-1,1])if(i.blink===r||i.blink===2){let o=r<0?t*.06:t*.94;s.beginPath(),s.moveTo(o+r*n,e),s.lineTo(o,e-n),s.lineTo(o,e-n*.45),s.lineTo(o-r*n,e-n*.45),s.lineTo(o-r*n,e+n*.45),s.lineTo(o,e+n*.45),s.lineTo(o,e+n),s.fill()}}},io={comet(s,t,e,n){s.fillStyle="#05090a",s.fillRect(0,0,t,e);let i=H(n.kwF,-.35,1),r=t*.5,o=u=>e*(.86-.12*Math.sin(u*Math.PI)),a=u=>t*(.12+.76*u);s.lineCap="round",s.strokeStyle="rgba(255,255,255,.12)",s.lineWidth=5,s.beginPath();for(let u=0;u<=40;u++)s.lineTo(a(u/40),o(u/40));s.stroke();let c=.26,l=c+i*(1-c),h=26;for(let u=0;u<h;u++){let d=B(c,l,u/h),f=B(c,l,(u+1)/h);s.strokeStyle=i>=0?`rgba(255,${130-u*2},${80-u},${.15+.85*u/h})`:`rgba(110,235,190,${.2+.8*u/h})`,s.lineWidth=3+7*u/h,s.beginPath(),s.moveTo(a(d),o(d)),s.lineTo(a(f),o(f)),s.stroke()}s.fillStyle="#fff",s.beginPath(),s.arc(a(l),o(l),8,0,Wt),s.fill(),s.fillStyle="#f4f6f4",Mt(s,n.spd,r,e*.42,e*.46,600),s.fillStyle="rgba(255,255,255,.55)",Mt(s,"km/h",r,e*.68,e*.075,500),s.fillStyle="#ff8a5c",Mt(s,n.gear,t*.24,e*.42,e*.17,700),s.fillStyle="rgba(255,255,255,.7)",Mt(s,`${n.soc}%`,t*.76,e*.36,e*.105,600),Mt(s,`${n.range} km`,t*.76,e*.5,e*.075,500),Ls(s,t*.88,e*.42,e*.085,n.limit),Vn(s,t,e*.13,15,n)},wideDial(s,t,e,n){s.fillStyle="#0a0b0a",s.fillRect(0,0,t,e);let i=t/2,r=e*.6,o=e*.5,a=28,c=H(n.rpm/n.red,0,1.08);for(let l=0;l<a;l++){let h=l/(a-1),u=Math.PI*(1+h),d=h<=c,f=h>.86;s.save(),s.translate(i,r+26),s.rotate(u),s.fillStyle=d?f?"#ff4b2e":"#e9efb0":"rgba(255,255,255,.10)",s.fillRect(o*1.02,-5,40,10),s.restore()}s.fillStyle="#f2f4e6",Mt(s,n.spd,i,r-4,e*.38,700),Mt(s,n.gear,i,r+e*.27,e*.14,700),s.fillStyle="rgba(255,255,255,.6)",Mt(s,"\uD130\uBCF4",t*.15,e*.3,e*.085,500),Mt(s,"\uC55E\uB4A4 \uD798",t*.85,e*.3,e*.085,500),s.fillStyle="rgba(255,255,255,.12)",s.fillRect(t*.07,e*.42,t*.16,14),s.fillRect(t*.77,e*.42,t*.16,14),s.fillStyle="#cfe36a",s.fillRect(t*.07,e*.42,t*.16*H(n.boost,0,1),14),s.fillRect(t*.77,e*.42,t*.16*H(n.split,0,1),14),s.fillStyle="#f2f4e6",Mt(s,`${(n.boost*1.4).toFixed(1)}`,t*.15,e*.6,e*.13,600),Mt(s,`${Math.round((1-n.split)*100)}:${Math.round(n.split*100)}`,t*.85,e*.6,e*.13,600),Ls(s,t*.27,e*.82,e*.075,n.limit),Vn(s,t,e*.13,15,n)},calm(s,t,e,n){s.fillStyle="#10181a",s.fillRect(0,0,t,e),s.fillStyle="#f0f2ec",Mt(s,n.spd,t*.24,e*.5,e*.5,600),s.fillStyle="rgba(240,242,236,.6)",Mt(s,"km/h",t*.24,e*.82,e*.09,500),fc(s,t,e,n,"#9fc79a",9,.56,.82,.5),s.fillStyle="#f0f2ec",s.beginPath(),s.moveTo(t*.56,e*.72),s.lineTo(t*.56+11,e*.86),s.lineTo(t*.56-11,e*.86),s.fill(),s.fillStyle="rgba(240,242,236,.85)",Mt(s,n.gear,t*.84,e*.36,e*.2,600),Mt(s,`${n.range} km`,t*.84,e*.62,e*.1,500),Ls(s,t*.42,e*.24,e*.1,n.limit),Vn(s,t,e*.12,15,n)},tiger(s,t,e,n){s.fillStyle="#080706",s.fillRect(0,0,t,e);let i=34,r=H(n.rpm/n.red,0,1.06);for(let o=0;o<i;o++){let a=o/(i-1),c=t*(.05+.9*a),l=e*(.18+.26*a*a),h=a<=r;s.fillStyle=h?a>.88?"#ff2f1c":a>.7?"#ffb01f":"#f08a12":"rgba(240,138,18,.13)",s.beginPath(),s.moveTo(c,e*.06),s.lineTo(c+16,e*.06),s.lineTo(c+4,e*.06+l),s.lineTo(c-6,e*.06+l),s.fill()}r>.96&&n.blinkFast&&(s.fillStyle="rgba(255,60,30,.35)",s.fillRect(0,0,t,e)),s.fillStyle="#fff3df",Mt(s,n.gear,t*.5,e*.72,e*.46,800),Mt(s,n.spd,t*.2,e*.74,e*.3,700),s.fillStyle="rgba(255,243,223,.55)",Mt(s,"km/h",t*.335,e*.8,e*.09,500),s.fillStyle="#fff3df",Mt(s,(n.rpm/1e3).toFixed(1),t*.77,e*.74,e*.24,700),s.fillStyle="rgba(255,243,223,.55)",Mt(s,"\xD71000",t*.885,e*.78,e*.09,500),Vn(s,t,e*.55,14,n)},flame(s,t,e,n){s.fillStyle="#070812",s.fillRect(0,0,t,e);let i=H(n.kwF,0,1),r=t/2,o=e*.6,a=n.t;for(let c=3;c>=0;c--){let l=e*(.26+.1*c)*(.7+i*.55);s.fillStyle=["#e8ffd0","#8dffb8","#2f8dff","#2433d6"][c],s.globalAlpha=[.95,.7,.55,.45][c]*(.35+.65*i),s.beginPath();for(let h=0;h<=40;h++){let u=h/40*Wt,d=Math.max(0,-Math.sin(u)),f=Math.sin(u*5+a*9+c)*.12+Math.sin(u*9-a*13+c*2)*.07,p=l*(.78+d*(.5+f*2));s.lineTo(r+Math.cos(u)*p*.8,o+Math.sin(u)*p*.78)}s.fill()}s.globalAlpha=1,s.fillStyle="#05060c",s.beginPath(),s.arc(r,o,e*.27,0,Wt),s.fill(),s.fillStyle="#fff",Mt(s,n.spd,r,o,e*.3,800),s.fillStyle="#c8ff3e",Mt(s,n.gear,t*.2,e*.5,e*.34,800),s.fillStyle="rgba(255,255,255,.6)",Mt(s,"\uD749\uB0B4 \uBCC0\uC18D",t*.2,e*.78,e*.085,500),s.fillStyle="#fff",Mt(s,`${Math.round(n.rpm/100)*100}`,t*.8,e*.46,e*.17,700),s.fillStyle="rgba(255,255,255,.6)",Mt(s,"rpm(\uAC00\uC9DC)",t*.8,e*.65,e*.085,500),Vn(s,t,e*.13,15,n)},wave(s,t,e,n){s.fillStyle="#0a1a1c",s.fillRect(0,0,t,e);let i=H(Math.abs(n.kwF),0,1);for(let r=0;r<4;r++){s.strokeStyle=n.kwF>=0?`rgba(180,235,220,${.75-r*.17})`:`rgba(140,255,170,${.75-r*.17})`,s.lineWidth=4-r*.7,s.beginPath();for(let o=0;o<=60;o++){let a=o/60;s.lineTo(a*t,e*.76+Math.sin(a*9+n.t*(1.2+r*.2)+r)*e*(.02+i*.13)*Math.sin(a*Math.PI)+r*5)}s.stroke()}s.fillStyle="#effaf4",Mt(s,n.spd,t*.5,e*.38,e*.48,500),s.fillStyle="rgba(239,250,244,.6)",Mt(s,"km/h",t*.655,e*.5,e*.08,500,"left"),s.fillStyle="#effaf4",Mt(s,n.gear,t*.2,e*.36,e*.15,600),Mt(s,`${n.soc}%`,t*.84,e*.3,e*.11,500),Ls(s,t*.32,e*.36,e*.085,n.limit),Vn(s,t,e*.12,14,n)},lcd(s,t,e,n){s.fillStyle=n.lcdBg||"#0a0b0c",s.fillRect(0,0,t,e),s.fillStyle=n.lcdInk||"#f0ece2",Mt(s,n.gear,t*.5,e*.27,e*.36,700),Mt(s,n.spd,t*.5,e*.62,e*.24,600),s.globalAlpha=.6,Mt(s,`${n.odo} km`,t*.5,e*.86,e*.115,500),s.globalAlpha=1,Vn(s,t,e*.14,15,n)},strip(s,t,e,n){s.clearRect(0,0,t,e),s.fillStyle="#0b0e0f",s.fillRect(0,0,t,e),s.fillStyle="#f3f6f4",Mt(s,n.spd,t*.255,e*.52,e*.74,500),s.fillStyle="rgba(243,246,244,.5)",Mt(s,n.gear,t*.17,e*.52,e*.42,500),Mt(s,`${n.soc}%`,t*.345,e*.54,e*.36,500),s.fillStyle="rgba(255,255,255,.16)",s.fillRect(t*.42,e*.48,t*.34,4);let i=n.kwF;s.fillStyle=i>=0?"#f3f6f4":"#7ddf9a",s.fillRect(t*.505,e*.44,t*.25*H(i,-.34,1),8),n.limit&&Ls(s,t*.81,e*.5,e*.32,n.limit),Vn(s,t,e*.5,15,n)}},dc={map(s,t,e,n,i){s.fillStyle=i.bg,s.fillRect(0,0,t,e),s.strokeStyle=i.grid,s.lineWidth=2;let r=n.odoM%80/80*46;for(let o=-1;o<9;o++)s.beginPath(),s.moveTo(0,o*46+r),s.lineTo(t,o*46+r-20),s.stroke();for(let o=0;o<6;o++)s.beginPath(),s.moveTo(o*t/5,0),s.lineTo(o*t/5-26,e),s.stroke();fc(s,t,e,n,i.line,13,.56,.8,.85),s.fillStyle=i.ink,s.beginPath(),s.moveTo(t*.56,e*.7),s.lineTo(t*.56+15,e*.85),s.lineTo(t*.56,e*.81),s.lineTo(t*.56-15,e*.85),s.fill(),s.fillStyle=i.card,Hf(s,14,14,t*.36,e*.3,14),s.fill(),s.fillStyle=i.ink,Mt(s,n.place,28,14+e*.095,e*.095,700,"left"),s.globalAlpha=.65,Mt(s,n.next,28,14+e*.21,e*.07,500,"left"),s.globalAlpha=1,Mt(s,n.clock,t-20,14+e*.06,e*.085,600,"right"),s.globalAlpha=.65,Mt(s,n.temp,t-20,14+e*.16,e*.065,500,"right"),s.globalAlpha=1}};var Vi=I,Fs=null,Vf=()=>Fs||(Fs={leather:Gl(),fabric:Xl(),carbon:Yl()},Fs.leather.repeat.set(3,3),Fs.fabric.repeat.set(7,7),Fs),Wi=s=>{s=s.index?s.toNonIndexed():s;for(let t in s.attributes)["position","normal","uv"].includes(t)||s.deleteAttribute(t);return s.attributes.uv||s.setAttribute("uv",new kt(new Float32Array(s.attributes.position.count*2),2)),s};function be(s,t=5,e=!1){let n=s[0].length,i=[],r=[],o=[];s.forEach((c,l)=>{let h=0;c.forEach((u,d)=>{d&&(h+=Math.hypot(u[0]-c[d-1][0],u[1]-c[d-1][1],u[2]-c[d-1][2])),i.push(...u),r.push((Math.abs(s[s.length-1][0][0]-s[0][0][0])>.3?u[0]:u[2])*t,h*t)})});for(let c=0;c<s.length-1;c++)for(let l=0;l<n-1;l++){let h=c*n+l,u=h+1,d=h+n,f=d+1;e?o.push(h,d,u,u,d,f):o.push(h,u,d,u,f,d)}let a=new xt;return a.setAttribute("position",new lt(i,3)),a.setAttribute("uv",new lt(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function Na(s,t,e=120,n=14){let i=[],r=[],o=[],a=[];for(let u=0;u<e;u++)a.push(s(u/e*Wt));let c=0;for(let u=0;u<=e;u++){let d=a[(u-1+e)%e],f=a[(u+1)%e],p=a[u%e],m=f[0]-d[0],g=f[1]-d[1],v=Math.hypot(m,g),M=g/v,x=-m/v,y=t(u/e*Wt);u&&(c+=Math.hypot(p[0]-a[u-1][0],p[1]-a[u-1][1]));for(let w=0;w<=n;w++){let _=w/n*Wt,b=Math.cos(_)*y[0],T=Math.sin(_)*y[1];i.push(p[0]+M*b,p[1]+x*b,T),r.push(c*9,w/n*1.1)}}for(let u=0;u<e;u++)for(let d=0;d<n;d++){let f=u*(n+1)+d;o.push(f,f+n+1,f+1,f+1,f+n+1,f+n+2)}let l=new xt;l.setAttribute("position",new lt(i,3)),l.setAttribute("uv",new lt(r,2)),l.setIndex(o),l.computeVertexNormals();let h=l.attributes.normal;for(let u=0;u<=n;u++){let d=u,f=e*(n+1)+u;for(let p of["X","Y","Z"]){let m=(h["get"+p](d)+h["get"+p](f))/2;h["set"+p](d,m),h["set"+p](f,m)}}return l}function pc(s,t){let e=s.body,n=Ps(e),i=s.cab;s.extra&&s.extra(n,ft);let r=s.skin,o=Vf(),a=R=>typeof R=="string"?{n:n.zN,t:n.zT,f:n.zf,r:n.zr}[R[0]]+parseFloat(R.slice(1)||0):R,c=!!r.open,l=a(r.ws),h=a(r.rw),u=e.W/2,d=-(i.ex??.36),f=i.ey,p=i.ez??l+.42,m=n.gz0,g=new Vi(d,f,p),v=new Lt,M={},x=(R,...U)=>{(M[R]=M[R]||[]).push(...U.map(Wi))},y=(R,U={})=>At(new vt({envMapIntensity:.8,roughness:.8,side:Xt,...R}),{cabin:1,key:"cab"+(U.key||""),...U}),w=(R,U,k={})=>{let W=R==="cloth"?o.fabric:o.leather;return y(R==="wood"?{map:ql(U,k.dark||"#2a160b",3,k.open??1),roughness:k.r??.42,envMapIntensity:.7}:R==="alu"?{color:U,roughness:.34,metalness:.9,envMapIntensity:.8}:R==="carbon"?{map:o.carbon,roughness:.25,envMapIntensity:.9}:R==="gloss"?{color:U,roughness:.12,envMapIntensity:.9}:R==="paint"?{color:U,roughness:.3,metalness:.15,envMapIntensity:.8}:{color:U,normalMap:W,normalScale:new Y(R==="cloth"?.9:.35,R==="cloth"?.9:.35),roughness:R==="cloth"?1:k.r??.62})},_={top:w(i.topT||"leather",i.top,{r:.78}),low:w(i.lowT||"leather",i.low),trim:w(i.trim.t,i.trim.c,i.trim),seat:w(i.seatT||"leather",i.seat||i.low),roof:y({color:i.roof||"#c9c5bb",normalMap:o.fabric,normalScale:new Y(.3,.3),roughness:1,envMapIntensity:.3}),black:y({color:"#111214",roughness:.5}),gloss:y({color:"#060708",roughness:.1,envMapIntensity:.8}),metal:y({color:i.metal||"#b9bdbf",roughness:.26,metalness:1,envMapIntensity:.9}),acc:y({color:i.acc,roughness:.6}),carpet:y({color:"#141414",roughness:1,envMapIntensity:.1})},b={value:0};_.amb=At(new ve({color:"#000"}),{key:"amb"}),_.amb.onBeforeCompile=null,_.amb=new ve({color:i.amb||"#ffffff",toneMapped:!0});let T=new st(i.amb||"#fff"),S={crest:-.255,crestZ:-.98,edgeZ:-.7,edgeY:-.3,trimH:.075,faceZ:-.685,lowY:-.56,lowZ:-.62,kneeY:-.8,kneeZ:-.8,hood:.03,hoodW:.21,hoodX:0,wave:0,tilt:.05,drop:.02,...i.dash},E=R=>{let U=n.w(m)*(e.shoulder||.93)*(e.gb||.95),k=.13*Math.pow(Math.abs(R)/U,2);return[m+.09+k,n.top(m)+.004-k*.02]},A=u-.115,C=R=>{let U=R-d-S.hoodX,k=S.hood*Math.exp(-Math.pow(Math.abs(U)/S.hoodW,S.hoodP||3.4)),W=S.wave?Math.sin(R/u*3.4+S.wavePh)*S.wave:0,V=H((R-d)/(u-d),0,1),z=-S.tilt*ct(.12,.42,R-d)*(1-ct(.62,.9,R-d))*-1,$=ct(A-.12,A,Math.abs(R)),[Z,Et]=E(R),dt=-S.drop*V+W,J=S.edgeZ-k*.35+z-V*.03,_t=f+S.crest+k+dt,mt=Math.max(p+S.crestZ-k*.6,Z+.12);return{A:[[Z,Math.min(Et,_t-.004)],[B(Z,mt,.45),B(Et,_t,.72)],[mt,_t-.006],[B(mt,p+J,.55),_t],[p+J-.03,f+S.edgeY+k+dt+.024+Math.max(0,S.crest-S.edgeY)*.35],[p+J-.006,f+S.edgeY+k+dt+.012],[p+J,f+S.edgeY+k+dt-.006],[p+J-.012,f+S.edgeY+dt+k-.022],[p+S.faceZ+z-.02-V*.03-k*.9,f+S.edgeY+dt-.03]],B:[[p+S.faceZ+z-.02-V*.03-k*.9,f+S.edgeY+dt-.03],[p+S.faceZ+z-.015-V*.03-k*.5,f+S.edgeY+dt-.03-S.trimH*.5],[p+S.faceZ+z-.02-V*.03,f+S.edgeY+dt-.03-S.trimH]],C:[[p+S.faceZ+z+.004-V*.03,f+S.edgeY+dt-.032-S.trimH],[p+S.faceZ+z+.022-V*.03,f+S.edgeY+dt-.05-S.trimH],[p+B(S.faceZ,S.lowZ,.6)+z-V*.03,f+B(S.edgeY-.05-S.trimH,S.lowY,.55)],[p+S.lowZ-V*.03,f+S.lowY],[p+S.lowZ-.03-V*.03,f+S.lowY-.05],[p+S.kneeZ,f+S.kneeY]]}},P=64,L=Array.from({length:P+1},(R,U)=>B(-A,A,U/P)),F=(R,U)=>{let k=[0];for(let z=1;z<R.length;z++)k.push(k[z-1]+Math.hypot(R[z][0]-R[z-1][0],R[z][1]-R[z-1][1])+1e-4);let W=Ni(R.map((z,$)=>[k[$],z[0]])),V=Ni(R.map((z,$)=>[k[$],z[1]]));return Array.from({length:U+1},(z,$)=>{let Z=k[k.length-1]*$/U;return[W(Z),V(Z)]})},D=L.map(R=>C(R)),N=(R,U)=>D.map((k,W)=>F(k[R],U).map(([V,z])=>[L[W],z,V]));x(i.dashTop||"top",be(N("A",26),5)),x("trim",be(N("B",6),i.trim.k||2)),x("low",be(N("C",14),5));let O=(R,U,k,W=-A+.01,V=A-.01,z=60)=>x(k,ft.tube(Array.from({length:30},($,Z)=>{let Et=B(W,V,Z/29),dt=R(C(Et));return[Et,dt[1],dt[0]]}),U,z,6));i.stitch!==0&&O(R=>[R.A[5][0]+.004,R.A[5][1]+.008],.0012,"acc"),O(R=>[R.B[2][0]+.004,R.B[2][1]+.002],.0022,i.line||"metal"),i.amb&&O(R=>[R.B[0][0]+.006,R.B[0][1]-.003],.0022,"amb");let G=(R,U,k=0)=>{let W=C(R),V=f+S.edgeY+U,z=B(W.B[0][0],W.B[2][0],H((W.B[0][1]-V)/(W.B[0][1]-W.B[2][1]+1e-4),0,1));return[R,V,z+k]};for(let R of i.vents||[]){let U=R.car?R.x:d+R.x,k=R.y!==void 0?G(U,R.y,.004):G(U,-.03-S.trimH/2,.004);if(R.t==="round"){let W=new ze(R.r,R.r*.13,10,32);W.translate(...k),x(R.m||"metal",W);let V=new Ot(R.r*.94,R.r*.94,.02,28);V.rotateX(Math.PI/2),V.translate(k[0],k[1],k[2]-.012),x("black",V);for(let $=0;$<(R.n||3);$++){let Z=ft.rbox(R.r*1.8*Math.sqrt(1-Math.pow((($+.5)/(R.n||3)-.5)*1.8,2)),R.r*.09,.02,.002,k[0],k[1]+(($+.5)/(R.n||3)-.5)*R.r*1.8,k[2]+.002,.35);x("gloss",Z)}let z=new Ot(R.r*.16,R.r*.2,.016,14);z.rotateX(Math.PI/2),z.translate(k[0],k[1],k[2]+.006),x(R.m||"metal",z)}else{x("black",ft.rbox(R.w,R.h,.03,.006,k[0],k[1],k[2]-.01));let W=R.n||3;for(let V=0;V<W;V++)x(R.m||"gloss",R.dir==="v"?ft.rbox(.004,R.h*.9,.016,.001,k[0]+((V+.5)/W-.5)*R.w,k[1],k[2]+.004,0,.3,R.slant||0):ft.rbox(R.w*.96,.0045,.018,.001,k[0],k[1]+((V+.5)/W-.5)*R.h,k[2]+.004,.3));R.frame&&x(R.frame,ft.rbox(R.w+.012,.004,.02,.001,k[0],k[1]+R.h/2+.003,k[2]+.002),ft.rbox(R.w+.012,.004,.02,.001,k[0],k[1]-R.h/2-.003,k[2]+.002))}}let nt=[],tt=[],K=i.cluster||{},It=(R,U=1,k={})=>{let W=new ve({map:R,transparent:!!k.alpha,toneMapped:!1});return W.color.setScalar(U),W},Nt=Math.max(i.cluster?.z??-.69,-.69,S.edgeZ-S.hood*.35+.014,S.faceZ+.012),zt=i.cluster?.cy??-.286,$t=[];if(K.t==="panel"){let R=K.w||.34,U=K.h||.125,k=1024,W=Math.round(1024*U/R),[V,z]=se(k,W),$=ee(V,{aniso:4}),Z=new te(R,U,20,1),Et=Z.attributes.position;$.generateMipmaps=!1,$.minFilter=mn;for(let J=0;J<Et.count;J++)Et.setZ(J,Math.pow(Et.getX(J)/(R/2),2)*(K.curve??.02));let dt=new ut(Z,It($));if($t.push(dt.material),dt.position.set(d+(K.x||0),f+zt,p+Nt),dt.rotation.x=-.3,v.add(dt),nt.push({x:z,w:k,h:W,t:$,f:io[K.style],hz:K.hz||15}),K.frame!==0){let J=[];for(let mt=0;mt<=24;mt++){let Pt=(mt/24-.5)*(R+.02),Yt=Math.pow(Pt/(R/2),2)*(K.curve??.02),We=Math.min(1,(R/2+.01-Math.abs(Pt))/.012),ue=U/2+.01-(1-Math.sqrt(1-Math.pow(1-We,2)))*.012;J.push([[Pt,ue,Yt-.03],[Pt,ue,Yt-.002],[Pt,ue-.003,Yt-.0012],[Pt,.003-ue,Yt-.0012],[Pt,-ue,Yt-.002],[Pt,-ue,Yt-.03]])}let _t=Wi(be(J,5));_t.rotateX(-.3),_t.translate(d+(K.x||0),f+zt,p+Nt),x("gloss",_t)}}if(K.t==="dials"){let R=K.w||.36,U=K.h||.15,k=1024,W=Math.round(1024*U/R),[V,z]=se(k,W);z.fillStyle=K.bg||"#0c0c0d",z.fillRect(0,0,k,W);let $=k/R,Z=new Lt;Z.position.set(d,f+zt,p+Nt),Z.rotation.x=-.3,v.add(Z);{let J=R/2+.012,_t=U/2+.01,mt=[],Pt=3.2;for(let ue=0;ue<=30;ue++){let Os=Math.PI*(-.12+1.24*ue/30),Ki=Math.cos(Os),hi=Math.sin(Os),an=Math.pow(Math.pow(Math.abs(Ki),Pt)+Math.pow(Math.abs(hi),Pt),-1/Pt),Sn=Ki*an*J,ui=hi*an*_t;mt.push([[Sn*.99,ui*.99,-.03],[Sn,ui,0],[Sn*1.02,ui*1.03,.055],[Sn*1.035,ui*1.07,.06],[Sn*1.05,ui*1.1,.05],[Sn*1.05,ui*1.1,-.09]])}let Yt=Wi(be(mt,6));Yt.applyMatrix4(new Ut().makeRotationX(-.3).setPosition(d,f+zt,p+Nt)),x(K.hoodM||"top",Yt);let We=ft.rbox(R+.02,U+.016,.02,.03,0,0,-.014);We.applyMatrix4(new Ut().makeRotationX(-.3).setPosition(d,f+zt,p+Nt)),x("black",We)}for(let J of K.dials){uc(z,k/2+J.x*$,W/2-J.y*$,J.r*$,{bg:K.face,bg1:K.face1,ink:K.ink,red:K.red,...J});let _t=new ze(J.r*1.02,J.r*(K.rim??.045),10,48),mt=new ut(_t,_[K.ringM||"metal"]);mt.position.set(J.x,J.y,.004),Z.add(mt);let Pt=J.r*(J.len||.86),Yt=new xt;Yt.setAttribute("position",new lt([-Pt*.2,-J.r*.032,0,-Pt*.2,J.r*.032,0,Pt,J.r*.009,0,Pt,-J.r*.009,0],3)),Yt.setIndex([0,2,1,0,3,2]);let We=new ut(Yt,new ve({color:K.needle||"#ff5a2a",side:Xt,toneMapped:!1}));We.position.set(J.x,J.y,.006),Z.add(We);let ue=new ut(new Ot(J.r*.09,J.r*.11,.006,18).rotateX(Math.PI/2),_.black);ue.position.set(J.x,J.y,.007),Z.add(ue),tt.push({m:We,src:J.src,max:J.max})}K.text&&(z.fillStyle=K.ink||"#ddd",z.font=`500 ${W*.06}px ${Se}`,z.textAlign="center",z.fillText(K.text,k/2,W*.95));let Et=It(ee(V,{aniso:8}),.5),dt=new ut(new te(R,U),Et);if(Z.add(dt),v.userData.face=Et,K.lcd){let J=K.lcd,[_t,mt]=se(256,Math.round(256*J.h/J.w)),Pt=ee(_t),Yt=new ut(new te(J.w,J.h),It(Pt));$t.push(Yt.material),Yt.position.set(J.x||0,J.y||0,.003),Z.add(Yt),nt.push({x:mt,w:256,h:_t.height,t:Pt,f:io.lcd,hz:10,ex:{lcdInk:J.ink,lcdBg:J.bg}})}}if(K.t==="strip"){let[k,W]=se(2048,60),V=ee(k),z=p+S.crestZ-.06,$=new ut(new te(1.16,.034),It(V));$t.push($.material),$.position.set(0,f+S.crest+.022,z),$.rotation.x=-.2,v.add($),x("gloss",ft.rbox(1.16+.03,.034+.014,.012,.006,0,f+S.crest+.021,z-.008,-.2)),nt.push({x:W,w:2048,h:60,t:V,f:io.strip,hz:12})}if(i.screen){let R=i.screen,U=640,k=Math.round(640*R.h/R.w),[W,V]=se(U,k),z=ee(W),$=new Lt;z.generateMipmaps=!1,z.minFilter=mn;let Z=It(z);$t.push(Z);let Et=new ut(new te(R.w,R.h),Z);Et.position.z=.0085;let dt=new ut(ft.rbox(R.w+.016,R.h+.016,.014,R.r||.012,0,0,0),_.gloss);if(dt.castShadow=!0,$.add(Et,dt),R.back){let J=new ut(ft.rbox(R.w+.02,R.h+.02,.01,R.r||.012,0,0,-.006),_[R.back]);$.add(J)}$.position.set(d+R.x,f+R.y,p+R.z),$.rotation.set(R.rx??-.14,R.ry??-.2,0,"YXZ"),v.add($),nt.push({x:V,w:U,h:k,t:z,f:(J,_t,mt,Pt)=>dc.map(J,_t,mt,Pt,{bg:"#10171a",grid:"rgba(255,255,255,.07)",line:"#4fb2ff",ink:"#fff",card:"rgba(0,0,0,.45)",...R.col}),hz:4})}let Q={R:.183,g:.0165,y:-.335,z:-.515,tilt:.4,t:3,...i.wheel},Kt=new Lt,re=new Lt;Kt.position.set(d,f+Q.y,p+Q.z),Kt.rotation.x=-Q.tilt,Kt.add(re),v.add(Kt);let ge=R=>{let U=Q.R,k=Math.cos(R),W=Math.sin(R);if(Q.sq){let $=Q.sq;U=Q.R*Math.pow(Math.pow(Math.abs(k),$)+Math.pow(Math.abs(W),$),-1/$)*(Q.sqk||.95)}let V=k*U,z=W*U;if(Q.flat&&z<-Q.R*Q.flat){let $=-Q.R*Q.flat-z;z=-Q.R*Q.flat-$*.12}return Q.flatT&&z>Q.R*Q.flatT&&(z=Q.R*Q.flatT+(z-Q.R*Q.flatT)*.15),[V,z]},wn=R=>{let U=Q.bump===0?0:Math.exp(-Math.pow((Math.abs(Math.atan2(Math.sin(R),Math.abs(Math.cos(R))))-.42)/.17,2));return[Q.g*(1+.13*U),Q.g*(1.1+.1*U)]},le={rim:_[Q.rimM||"black"],hub:_[Q.hubM||"black"]};Q.rimM||(le.rim=y({color:Q.col||"#17181a",normalMap:o.leather,normalScale:new Y(.3,.3),roughness:.6,envMapIntensity:.5})),Q.rimM==="wood"&&(le.rim=w("wood",Q.col||"#6b3517",{r:.25,dark:"#2c1207"})),Q.hubM||(le.hub=y({color:Q.hub||Q.col||"#17181a",normalMap:o.leather,normalScale:new Y(.2,.2),roughness:.66}));let he={rim:[],hub:[],metal:[],gloss:[],acc:[],trim:[]},q=(R,...U)=>he[R].push(...U.map(Wi));if(q("rim",Na(ge,wn)),Q.stitch!==0&&q("acc",Na(R=>{let U=ge(R),k=Math.hypot(...U);return[U[0]*(k-Q.g*1.02)/k,U[1]*(k-Q.g*1.02)/k]},()=>[.0011,.0016],120,5)),Q.mark){let R=[];for(let z=0;z<3;z++)R.push(Na(ge,()=>[Q.g*1.03,Q.g*1.13],120,12));let U=R[0],k=U.attributes.position,W=[],V=U.index.array;for(let z=0;z<V.length;z+=3){let $=Math.atan2(k.getY(V[z]),k.getX(V[z]));Math.abs($-Math.PI/2)<.05&&W.push(V[z],V[z+1],V[z+2])}U.setIndex(W),q("acc",U)}let j=(R,U,k,W="hub",V=.045,z=0)=>{let Z=[],Et=[],dt=ge(R),J=Math.hypot(...dt)-Q.g*.6,_t=Math.cos(R),mt=Math.sin(R);for(let Pt=0;Pt<=10;Pt++){let Yt=Pt/10,We=B(V,J,Yt),ue=B(U,k,Yt)+U*.25*Math.pow(Math.abs(Yt*2-1),3),Os=B(-.026+(Q.dish||0),-.004,ct(0,1,Yt)),Ki=[];for(let hi=0;hi<=6;hi++){let an=(hi/6-.5)*2,Sn=Os+.007*(1-an*an*an*an);Ki.push([_t*We-mt*an*ue/2+z*-mt,mt*We+_t*an*ue/2+z*_t,Sn])}Z.push(Ki)}q(W,be(Z,6))},et=(R,U,k,W="hub",V=-.018)=>q(W,ft.rbox(R,U,.045,k,0,0,V+(Q.dish||0)));if(Q.t===3&&(et(.128,.112,.045),j(.06,.05,.034),j(Math.PI-.06,.05,.034),j(-Math.PI/2,Q.split?.02:.05,.03,Q.low||"hub"),q("gloss",ft.rbox(.042,.036,.012,.008,.086,.002,-.006),ft.rbox(.042,.036,.012,.008,-.086,.002,-.006)),q("metal",ft.rbox(.004,.03,.016,.002,.066,.002,-.004),ft.rbox(.004,.03,.016,.002,-.066,.002,-.004))),Q.t===2&&(et(.17,.084,.036),j(-.03,.046,.04),j(Math.PI+.03,.046,.04),q("metal",ft.rbox(.28,.004,.014,.002,0,.037,-.006+(Q.dish||0)*.5)),q("gloss",ft.rbox(.03,.026,.01,.006,.108,-.002,-.004),ft.rbox(.03,.026,.01,.006,-.108,-.002,-.004))),Q.t==="thin"){let R=new Ot(.036,.042,.03,32);R.rotateX(Math.PI/2),R.translate(0,0,-.03+(Q.dish||0)),q("hub",R);for(let U of[0,Math.PI,-Math.PI/2]){let k=[],W=Q.R-Q.g*.4;for(let V of[-1,1])for(let z of[0]);j(U,.034,.022,"metal",.034);for(let V=0;V<3;V++){let z=B(.07,W-.03,V/2),$=new Ot(.0065-V*.001,.0065-V*.001,.003,14);$.rotateX(Math.PI/2),$.translate(Math.cos(U)*z,Math.sin(U)*z,B(-.018,.002,V/2)+.004+(Q.dish||0)*(1-V/2)),q("gloss",$)}}}if(Q.t==="V"){et(.12,.1,.03),j(.22,.032,.026,"trim"),j(Math.PI-.22,.032,.026,"trim"),j(-.5,.03,.024),j(Math.PI+.5,.03,.024);for(let R of[-1,1])q("acc",ft.rbox(.024,.024,.014,.012,R*.074,-.03,-.002))}Q.t==="one"&&(et(.19,.07,.035),j(-.1,.05,.05),j(Math.PI+.1,.05,.05));{let R=i.mark(ft).map(U=>(U.translate(0,0,.0065+(Q.dish||0)),U));q(Q.markM||"metal",...R)}for(let R in he)if(he[R].length){let U=new ut($e(he[R]),le[R]||_[R]);U.castShadow=U.receiveShadow=!0,re.add(U)}{let R=new Ot(.036,.05,.22,20);R.rotateX(Math.PI/2-Q.tilt),R.translate(d,f+Q.y-.052,p+Q.z-.13),x("black",R);for(let U of[-1,1])x("black",ft.tube([[d+U*.03,f+Q.y-.02,p+Q.z-.07],[d+U*.1,f+Q.y+.015,p+Q.z-.075],[d+U*.165,f+Q.y+.03,p+Q.z-.07]],.0062,12,8))}if(i.paddle)for(let R of[-1,1]){let U=ft.rbox(.03,.075,.005,.004,R*.135,.034,-.04,0,0,R*-.2),k=new ut(Wi(U),_[i.paddle]);re.add(k)}let at=(R,U)=>{let k=9,W=0;for(let V=0;V<=40;V++){let z=_n(n,R,V/40),$=Math.abs(z[0]-U);$<k&&(k=$,W=z[1])}return W},rt=e.roofW/2,St=c?0:1,pt=(R,U,k,W,V)=>{for(let z of[-1,1]){let Z=[];for(let Et=0;Et<=14;Et++){let dt=Et/14,J=B(R,U,dt),_t=k(dt),mt=at(J,_t),Pt=W(dt);Z.push([[z*(_t+.012),mt-.012,J-.02],[z*(_t-Pt*.55),mt-.012,J+0],[z*(_t-Pt*.72),mt-.032,J+.02],[z*(_t-Pt*.35),mt-.05,J+.055],[z*(_t+.02),mt-.04,J+.075]])}x(V,be(Z,4))}},Dt=n.w(m)*(e.shoulder||.93)*(e.gb||.95)-.035;if(St&&pt(m+.06,l+.02,R=>B(Dt,rt+.02,R),R=>B(.066,.06,R)*(i.pil||1),"roof"),!c){let R=[],U=Math.max(h,p+.5);for(let W=0;W<=14;W++){let V=B(l-.01,U,W/14),z=[];for(let $=0;$<=20;$++){let Z=($/20-.5)*2,Et=Z*(rt+.03),dt=at(V,Math.abs(Et))-.035-.02*Math.pow(Math.abs(Z),6)-0;z.push([Et,dt,V])}R.push(z)}if(!i.glassRoof)x("roof",be(R,4));else{let W=R.slice(0,4);x("roof",be(W,4))}let k=[];for(let W=0;W<=20;W++){let V=(W/20-.5)*2,z=V*(rt+.03),$=at(l,Math.abs(z));k.push([[z,$-.008,l-.045],[z,$-.045,l-.03],[z,$-.052,l+.02],[z,$-.036,l+.06]])}x("roof",be(k,4));for(let W of[-1,1]){let V=W*.31,z=at(l+.05,.3)-.05;x("roof",ft.rbox(.36,.014,.13,.006,V,z,l+.065,.1))}}let Ft=p+.52,Vt=16;for(let R of[-1,1]){let U=[[],[],[]];for(let z=0;z<=Vt;z++){let $=z/Vt,Z=B(m+.16,Ft,$),Et=c?[n.w(Z)*.87,n.top(Z)+.01]:_n(n,Z,0),dt=Et[0]-.012,J=Et[1]+.006+(i.sill||0),_t=ct(0,.3,$),mt=Pt=>R*(dt-Pt);U[0].push([[mt(-.018),J-.002,Z],[mt(.02),J+.004,Z],[mt(.05),J-.006,Z],[mt(.062),J-.03,Z],[mt(.066),J-.1,Z]]),U[1].push([[mt(.066),J-.1,Z],[mt(.074),J-.14,Z],[mt(.07),J-.18,Z]]),U[2].push([[mt(.07),J-.182,Z],[mt(.085),J-.21,Z],[mt(.085+.055*_t),J-.245,Z],[mt(.085+.06*_t),J-.285,Z],[mt(.07),J-.33,Z],[mt(.06),J-.6,Z],[mt(.03),J-.78,Z]])}x("top",be(U[0],5)),x("trim",be(U[1],i.trim.k||2)),x("low",be(U[2],5));let k=p-.28,W=c?n.w(k)*.87:_n(n,k,0)[0],V=n.top(k);x("metal",ft.rbox(.014,.022,.12,.006,R*(W-.084),V-.13,k)),i.amb&&x("amb",ft.tube(Array.from({length:10},(z,$)=>{let Z=B(m+.3,Ft,$/9);return[R*((c?n.w(Z)*.87:_n(n,Z,0)[0])-.012-.0755),n.top(Z)-.095,Z]}),.002,24,5))}if(!c)for(let R of[-1,1]){let U=p+.24;x("roof",ft.rbox(.05,.75,.14,.02,R*(n.w(U)*.9-.06),n.top(U)+.24,U+.06,0,0,R*.16))}{let R={w:.2,y:-.62,z0:-.72,z1:.42,...i.console},U=d+.36+(R.x||0),k=[];for(let Z=0;Z<=14;Z++){let Et=Z/14,dt=p+B(R.z0,R.z1,Et),J=f+R.y+(R.rise||.14)*Math.pow(1-Et,2.4)-0,_t=R.w/2;k.push([[U-_t-.02,f-1.05,dt],[U-_t-.008,J-.05,dt],[U-_t,J-.012,dt],[U-_t+.014,J,dt],[U+_t-.014,J,dt],[U+_t,J-.012,dt],[U+_t+.008,J-.05,dt],[U+_t+.02,f-1.05,dt]])}x(R.low?"carpet":"low",be(k,4));let W=k.map(Z=>[[Z[3][0]+.006,Z[3][1]+.0022,Z[3][2]],[Z[4][0]-.006,Z[4][1]+.0022,Z[4][2]]]);x("trim",be(W,i.trim.k||2)),v.userData.cup=new Vi(U+.045,f+R.y+.035,p-.3);let V=U-.045,z=p-.44,$=f+R.y+(R.rise||.14)*Math.pow(1-H((z-p-R.z0)/(R.z1-R.z0),0,1),2.4);if(i.gear==="stick"){x("black",ft.tube([[V,$,z],[V+.004,$+.08,z+.012]],.0055,6,8));let Z=new Ze(.023,20,16);Z.translate(V+.004,$+.098,z+.014),x("trim",Z);let Et=new gs(.045,.05,20,1,!0);Et.translate(V,$+.02,z),x("seat",Et)}else if(i.gear==="lever")x("metal",ft.rbox(.02,.06,.02,.008,V,$+.03,z)),x("low",ft.rbox(.05,.034,.075,.016,V,$+.07,z+.008,.18)),x("metal",ft.rbox(.052,.005,.05,.002,V,$+.075,z+.004,.18));else if(i.gear==="knob"){let Z=new Ot(.031,.034,.024,40);Z.translate(V,$+.012,z),x("metal",Z);let Et=new Ot(.026,.026,.004,32);Et.translate(V,$+.026,z),x("gloss",Et)}else i.gear==="stub"&&x("gloss",ft.rbox(.024,.032,.05,.009,V,$+.014,z,.25))}for(let R of[0,1]){let U=R?d+.74:d,k=f-.68,W=p+0;R&&x("seat",ft.rbox(.5,.16,.52,.06,U,k,W-.08,.12),ft.rbox(.46,.64,.15,.06,U,k+.36,W+.24,.24),ft.rbox(.1,.12,.5,.04,U-.22,k+.05,W-.08,.12),ft.rbox(.1,.12,.5,.04,U+.22,k+.05,W-.08,.12),ft.rbox(.25,.16,.09,.04,U,k+.76,W+.36,.2))}x("carpet",Wi(new ye(e.W*.9,.04,2.2)).translate(0,Math.max(e.sill+.1,f-1.12),p-.1));{let R=new te(e.W*.92,.9);R.translate(0,f-.75,p+S.kneeZ-.22),x("carpet",R)}i.extra&&i.extra({add:x,KIT:ft,E:g,S:n,prof:C,face:G,V:Vi,d:S,b:e});let oe=(R,U,k,W)=>{let V=new te(R,U,8,1),z=V.attributes.position,$=V.attributes.uv;for(let Z=0;Z<$.count;Z++)$.setXY(Z,B(k[0],k[1],$.getX(Z)),B(k[2],k[3],$.getY(Z)));return new ut(V,new ve({map:t,toneMapped:!1,color:new st(W,W,W)}))};{let R={w:.225,h:.058,...i.rear},U=new Lt,k=c?n.roof(l+.05)-.06:at(l,0)-.095,W=l-(c?0:.055);U.add(new ut(ft.rbox(R.w+.016,R.h+.016,.022,.012,0,0,-.008),_.black));let V=oe(R.w,R.h,[.98,.02,.3,.72],.86);V.position.z=.0045,U.add(V),U.position.set(0,k,W),U.lookAt(new Vi(d*.75,f,p)),v.add(U),x("black",ft.rbox(.02,.05,.03,.006,0,k+.045,W-.018))}if(n.mir)for(let R of[-1,1]){let U=n.mir,k=oe(U.w*.84,U.h*.78,R<0?[1,.62,.22,.8]:[.38,0,.22,.8],.8);k.position.set(R*U.x,U.y,U.z+.037),k.rotation.y=R*-.18,v.add(k)}for(let R in M){let U=new ut($e(M[R]),_[R]);U.castShadow=R!=="amb"&&R!=="carpet",U.receiveShadow=R!=="amb",v.add(U)}let Ae=cc({grip:Q.g*1.06,sleeve:i.sleeve||"#3a4a5c",cloth:o.fabric}),jt=new Lt;Kt.add(jt);let Ke=Q.hand??.1;for(let R of Ae){let U=R.s>0?Ke:Math.PI-Ke,k=ge(U);R.h.position.set(k[0],k[1],0),R.h.rotation.z=R.s>0?Ke:-Ke,jt.add(R.h),v.add(R.sl)}v.traverse(R=>{R.isMesh&&(R.frustumCulled=!1)});let on={spin:re,handG:jt,H:Ae,dyn:nt,needles:tt,tiltG:Kt,E:g,dayMats:$t,amb:_.amb,ambCol:T,S:n,hoodY:f,roofY:c?99:e.H-.06,half:rt,wsZ:l,open:c,v1:new Vi,v2:new Vi,last:nt.map(()=>-9),acc:_.acc};return v.userData.st=on,on.cup=v.userData.cup,on.face=v.userData.face,v}function mc(s,t,e){let n=s.userData.st;n.spin.rotation.z=-t.wheel;let i=H(t.wheel,-.72,.72);n.handG.rotation.z=-i,n.tiltG.updateMatrix(),n.handG.updateMatrix();for(let c of n.H){c.h.updateMatrix();let l=n.v1.copy(c.wrist).applyMatrix4(c.h.matrix).applyMatrix4(n.handG.matrix).applyMatrix4(n.tiltG.matrix),h=n.v2.set(n.E.x+c.s*.34,n.E.y-.7,n.E.z-.06);c.sl.position.copy(l),c.sl.lookAt(h)}for(let c of n.needles){let l=c.src==="rpm"?t.rpm:c.src==="spd"?t.kmh:c.src==="fuel"?t.soc:c.src==="temp"?55:c.src==="g"?50+t.roll*900:c.src==="kw"?30+H(t.kwF,-.35,1)*100:c.src==="boost"?t.boost*100:0;c.m.rotation.z=-hc(l,c.max)}let r=B(1,.78,e);for(let c of n.dayMats)c.color.setScalar(r);n.face&&n.face.color.setScalar(B(t.lit,.95,e)),n.amb.color.copy(n.ambCol).multiplyScalar(B(.12,.95,e));let o=-1,a=1;if(n.dyn.forEach((c,l)=>{let h=(t.t-n.last[l])*c.hz;h>=a&&(a=h,o=l)}),o>=0){let c=n.dyn[o];n.last[o]=t.t,c.f(c.x,c.w,c.h,c.ex?{...t,...c.ex}:t),c.t.needsUpdate=!0}}var Xi=I;sc(yt.uWet);var ro=["seat","hood","back"],Gi=()=>new Promise(s=>typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>setTimeout(s,0)):setTimeout(s,0)),so=class{constructor(t,e){this.r=t,this.snd=e,this.scene=new tn,this.sky=new Zr(t);let n=this.sky;this.scene.add(n.mesh,n.sun,n.sun.target,n.hemi),this.world=new Kr(this.scene,t),this.traffic=new to(this.scene,this.world),this.wx=new eo(this.scene),this.cam=new Un(66,1,.045,3600),this.cam.rotation.order="YXZ",this.car3=new Lt,this.car3.rotation.order="YXZ",this.scene.add(this.car3),this.mt=new fs(640,220,{samples:0}),this.mt.texture.generateMipmaps=!1,this.mc=new Un(30,640/220,.4,700),this.mc.rotation.order="YXZ",this.view="seat",this.look={x:0,y:0,tx:0,ty:0},this.t=0,this.frame=0,this.o={},this.o2={},this.inp={thr:0,brk:0,steer:0,assist:1},this.auto=!1,this.setQ(2),this.trackKit()}setQ(t){this.q=t,this.sky.shadow(t>1?2048:1024,t>1?24:18),this.sky.sun.shadow.map&&(this.sky.sun.shadow.map.dispose(),this.sky.sun.shadow.map=null),this.mirEvery=t>1?2:3}trackKit(){let t=this.world.g,e=new kn(t.cone,new vt({color:"#f05a1a",roughness:.7}),24);e.count=0,e.castShadow=!0,e.frustumCulled=!1;let n=new kn(t.box,new vt({color:"#1c1c1c",roughness:.9}),24);n.count=0,n.frustumCulled=!1,this.scene.add(e,n),this.cones={m:e,b:n,list:[]}}async load(t,e,n,i=()=>{}){this.ready=!1,t.drive=nc[t.id],this.spec=t,this.opt=n,this.mode=n.road==="track"?"test":n.mode;let r=n.mode==="free"&&n.road!=="track"?n.seed||1+Math.floor(Math.random()*900):7;if(this.body&&(this.car3.remove(this.body,this.cab,this.glass),this.dispose(this.cab),this.dispose(this.glass),this.dispose(this.body)),this.cup&&(this.cup=null),i(.1),await Gi(),this.body=Oi(t),this.paint(e),i(.25),await Gi(),this.cab=pc(t,this.mt.texture),i(.45),await Gi(),this.glass=rc(t),this.car3.add(this.body,this.cab,this.glass),this.cst=this.cab.userData.st,this.mode==="coffee"){this.cup=ac();let l=this.cst.E,h=t.cab.dash||{};this.cup.position.set(l.x+.27,l.y+(h.crest??-.255)+.004,l.z+(h.crestZ??-.98)+.1),this.cab.add(this.cup)}this.world.start(n.road,r),i(.55),await Gi(),this.sky.set(n.time,n.wea,n.road),this.world.light(this.sky,n.time),this.scene.environment=this.sky.env.texture,this.scene.environmentIntensity=this.sky.envI,this.scene.background=null,this.c=new jr(t,t.drive),this.c.dist=0;let o=this.world.c;this.lane=o.lanes>1?o.lanes-1:0,n.road==="track"&&(this.lane=0),this.s=n.road==="track"?60:70,this.put(this.s);let a=0;for(;!this.world.update(this.s,24);)i(.55+.35*Math.min(1,++a/24)),await Gi();let c={coast:6,pass:4,highway:12,city:13,forest:0,track:0}[n.road];this.traffic.reset(this.mode==="time"?0:this.q>1?c:Math.ceil(c*.7),this.s,n.road),i(.94),await Gi(),this.exp=this.sky.exposure,this.tun=0,this.run={t:0,state:"go",off:0,hits:0,from:this.s,top:0,smoothA:0},(this.mode==="time"||this.mode==="coffee")&&(this.run.len=this.mode==="time"?3e3:2400,this.run.state="ready",this.run.wait=0),this.mode==="test"&&this.testStart(),this.look.x=this.look.y=this.look.tx=this.look.ty=0,this.cs=0,this.auto=!1,this.wheel=0,this.blink=0,this.head={x:0,y:0,z:0,yaw:0},this.stuck=0,this.rec=0,this.update(1e-4,!0),this.r.compile(this.scene,this.cam),i(1),this.ready=!0}dispose(t){t&&t.traverse(e=>{e.geometry&&e.geometry.dispose();let n=e.material;if(n){n.map&&n.map!==this.mt.texture&&n.map.image&&n.map.image.width!==64&&n.map.dispose();let i=n.userData.u;i&&i.uOrm&&(i.uOrm.value.dispose(),i.uEm.value.dispose()),n.dispose()}})}paint(t){let e=this.body.userData.mat;e.userData.u.uPaint.value.set(t),e.userData.ext&&e.userData.ext.color.set(t)}size(t,e){this.w=t,this.h=e,this.world.pointMat.uniforms.k.value=e*this.r.getPixelRatio()*.9,this.wx.snow.material.uniforms.k.value=e*this.r.getPixelRatio()}laneD(t=this.lane){let e=this.world.c;return e.oneway?(t+.5)*e.laneW:e.dirt?.25:e.median/2+(t+.5)*e.laneW}put(t){let e=this.world.surf(t,0,{}),n=this.laneD();this.c.reset(e.x+Math.cos(e.th)*n,e.z+Math.sin(e.th)*n,e.th),this.s=t,this.d=n}rescue(){this.put(Math.max(this.s,30)),this.stuck=0,this.rec=1}pilot(t,e){let n=this.c,i=this.world,r=i.c,o=Math.max(n.vx,0),a=7+o*.55,c=this.mode==="time"?n.mu(this.env)*6.6:this.mode==="coffee"?1.5:2.6,l=this.mode==="time"?99:(r.limit||100)/3.6*(this.mode==="coffee"?.92:.98),h=Math.min(l,Qr(i.road,this.s,o,c,this.mode==="time"?4.5:1.7,60+o*5)),u=this.pst(),d=this.traffic.n?this.traffic.leader(u):null,f=H((h-o)*.7,-4,2.2);if(d){let S=4+o*1.3;if(f=Math.min(f,H((d.g-S)*.3+(d.v-o)*.85,-7,2)),r.lanes>1&&d.v<l*.86&&d.g<60&&!this.swap){let E=this.lane>0?this.lane-1:this.lane+1,A=this.laneD(E);this.traffic.list.some(C=>C.dir>0&&Math.abs(C.d-A)<1.4&&C.s-this.s>-26&&C.s-this.s<46)||(this.blink=E<this.lane?-1:1,this.swap=1.4,this.next=E)}}if(this.swap>0&&(this.swap-=e,this.swap<=0&&(this.lane=this.next,this.swap=0,this.unblink=2.4)),this.unblink>0&&(this.unblink-=e,this.unblink<=0&&(this.blink=0)),i.id==="city"){let S=this.traffic.stop(this.s,1,this.t);if(S<70){let E=S-u.halfL-.6;f=Math.min(f,E<.6?-4:H(-(o*o)/(2*E)+(E>o*o/5?2.4:0),-6,2))}}let p=i.road.pos(this.s+a,this.laneD(),this.o2),m=p.x-n.x,g=p.z-n.z,v=Math.sin(n.yaw),M=Math.cos(n.yaw),x=m*v-g*M,y=m*M+g*v,w=Math.atan2(2*n.wb*y,x*x+y*y)*(1+o*o*.0011);t.steer=H(w/Math.max(n.dmax||.1,.02),-1,1),t.ff=0,t.analog=1;let _=i.road.at(this.s+4,this.o2).g*9.81,b=Math.min(n.d.ev?n.d.F/n.d.m:n.d.T*.72*n.d.gears[n.gear-1]*n.d.fd*.9/n.R/n.d.m,n.d.P*1e3/Math.max(o,6)/n.d.m),T=f+_+.12+o*o*4e-4;if(n.d.ev&&T<0){t.thr=0;let S=n.d.regen*.62*ct(.3,5,o);t.brk=H((-T-S)/10,0,1),-T<S&&(t.thr=H(1- -T/Math.max(S,.1),0,1)*.06)}else T>0?this.pi=H((this.pi||0)+(f-n.ax)*e*(f>n.ax?.35:.8)/Math.max(b/4,.6),0,.8):this.pi=0,t.thr=T>0?H(T/b+this.pi,0,this.mode==="time"?1:.8):0,t.brk=T<-.25?H(-T/10.5,0,1):0;o<.3&&f<.1&&(t.thr=0,t.brk=.4),t.reverse=!1}pst(){return{s:this.s,d:this.d,v:this.c.vx,x:this.c.x,z:this.c.z,halfL:this.spec.body.L/2,halfW:this.spec.body.W/2}}update(t,e){let n=this.c,i=this.world,r=i.c,o=i.road,a={...this.inp};t=Math.min(t,.05),this.t+=t,this.frame++;let c=this.run,l=this.opt.wea,h=this.env=this.env||{},u=o.half+r.shoulder,d=Math.abs(this.d)>u+.2,f=o.zone(this.s,"tunnel");Object.assign(h,{rain:l==="rain"&&!f,snow:l==="snow"&&!f,dirt:!!r.dirt,off:d&&i.id!=="city",city:i.id==="city",s:this.s,go:c.state!=="ready"&&c.state!=="count"}),i.surf(this.s,this.d,this.o);let p=n.yaw-this.o.th;if(h.grade=this.o.g*Math.cos(p),h.bank=this.o.bank,this.auto&&c.state!=="done")this.pilot(a,t);else{c.state==="done"&&(a.thr=0,a.brk=.35),a.brk>.3&&n.vx<.4&&a.thr<.05&&c.state!=="done"?(this.cs+=t,(this.cs>.45||n.vx<-.2)&&(a.reverse=!0,a.thr=a.brk,a.brk=0)):n.vx<-.3&&a.thr>.05?(a.brk=1,a.thr=0):this.cs=0;let w=a.help??1;if(w>0&&n.vx>3){let _=o.at(this.s+4+n.vx*.32,this.o2).k,b=Math.cos(p)>0?1:-1,T=Math.sin(this.o2.th-n.yaw),S=Math.min(1,Math.abs(a.steer)*1.4),E=B(1,.55,S),A=o.half+r.shoulder*.4-this.spec.body.W/2,C=r.lanes>1&&r.oneway?.6:(r.dirt,-A),P=this.d>A?A-this.d:this.d<C?C-this.d:0;this.hold=Math.abs(a.steer)>.9?Math.min(1,(this.hold||0)+t*1.6):Math.max(0,(this.hold||0)-t*4),a.steer*=B(1,.5+.38*this.hold,H((n.vx-5)/12,0,1)),a.ff=(Math.atan(n.wb*_*(1+n.vx*n.vx*.0011))*.9+H(T,-.35,.35)*B(.3,.1,S)+H(P,-1,1)*.03)*w*E*b*(d?.4:1)}}a.assist=a.assist??1,e||n.step(t,a,h),this.lastInp=a;let m=o.project(n.x,n.z,this.s);this.s=Math.max(m.s,2),this.d=m.d,o.ensure(this.s+1600),e||i.update(this.s,2.2),i.surf(this.s,this.d,this.o);let g=this.o;h.scrape=!1;{let w=this.spec.body.W/2,_=o.zone(this.s,"bridge"),T=f||_||i.id==="highway"||i.id==="coast"&&this.d>0||i.id==="city"||i.id==="pass"&&this.railAt()?u-.18-w+(i.id==="city"?.5:0):u+(i.id==="track"?60:5.5),S=-T;i.id==="highway"&&(S=.4+w),i.id==="coast"&&!f&&!_&&(S=-(u+3.2));let E=this.d>T?this.d-T:this.d<S?this.d-S:0;if(E){let A=Math.cos(g.th),C=Math.sin(g.th),P=(n.vx*Math.sin(n.yaw)+n.vy*Math.cos(n.yaw))*A+(-n.vx*Math.cos(n.yaw)+n.vy*Math.sin(n.yaw))*C;if(n.x-=A*E,n.z-=C*E,P*E>0){let L=Math.abs(P),F=n.vx*Math.sin(n.yaw)+n.vy*Math.cos(n.yaw)-A*P*1.25,D=-n.vx*Math.cos(n.yaw)+n.vy*Math.sin(n.yaw)-C*P*1.25;n.vx=F*Math.sin(n.yaw)-D*Math.cos(n.yaw),n.vy=F*Math.cos(n.yaw)+D*Math.sin(n.yaw),n.vx*=1-Math.min(.5,L*.03),n.r+=H(-p*2.4,-1.2,1.2)*.5,L>1.4&&!this.hitCd&&(this.snd.hit("crash",H(L/9,.15,1)),this.shake=H(L*.012,.01,.09),c.hits++,this.hitCd=.4)}h.scrape=Math.abs(n.vx)>3}}this.hitCd=Math.max(0,(this.hitCd||0)-t)||0;let v=this.pst(),M=this.traffic.n?this.traffic.update(t,v,this.t):null;if(M&&M.dist<12){let w=this.traffic.hit(v);if(w&&!this.hitCd){let _=n.vx-w.v*w.dir;Math.abs(_)>.8&&(this.snd.hit("crash",H(Math.abs(_)/14,.2,1)),this.shake=H(Math.abs(_)*.008,.01,.1),c.hits++);let b=w.s>this.s?1:-1;if(Math.abs(w.s-this.s)>2.4)n.vx=w.dir>0?w.v-b*1.2:-1.5,w.v=Math.max(0,w.v+(w.dir>0?_*.4:0));else{let T=this.d>w.d?1:-1;n.vy+=T*2.2,n.vx*=.92}this.hitCd=.5}}let x=d&&i.id!=="city"?Math.max(g.sy-.6,o.height(n.x,n.z))+.02:g.sy;this.y=e?x:Bt(this.y,x,d?12:40,t);let y=this.car3;y.position.set(n.x,this.y+n.heave*.5,n.z),y.rotation.set(Math.atan(g.g)*Math.cos(p)-n.pitch,-n.yaw,n.rollA-Math.atan(g.bank)*Math.cos(p)),y.updateMatrixWorld(!0),this.modes(t,n,M),this.camera(t,n,p),this.lights(t,n,f),this.cabin(t,n,a,h,M),i.lamps(this.s,t),this.frame%8===0&&i.signals(this.t),yt.uTime.value=this.t,c.top=Math.max(c.top,n.vx*3.6),d&&Math.abs(n.vx)<2||Math.cos(p)<-.2||h.scrape&&Math.abs(n.vx)<1?this.stuck+=t:this.stuck=0}railAt(){let t=Math.floor(this.s/8);if(this._rk===t+(this.d>0?.5:0))return this._rv;this._rk=t+(this.d>0?.5:0);let e=this.world.road,n=e.at(this.s,{}),i=(e.half+this.world.c.shoulder+14)*Math.sign(this.d),r=n.x+Math.cos(n.th)*i,o=n.z+Math.sin(n.th)*i;return this._rv=e.height(r,o)<n.y-2.5}lights(t,e,n){let i=this.sky.night,r=i>.2||n||this.sky.over>0?1:0,o=this.body.userData.S,a=Gf.set(0,0,-1).transformDirection(this.car3.matrixWorld),c=Xf.set(1,0,0).transformDirection(this.car3.matrixWorld);this.hl=Bt(this.hl??r,r,6,t),yt.uHL.value=this.hl*(i>.8?1.15:n?.5:.45),yt.uHLp.value.set(0,.68,o.zN+.05).applyMatrix4(this.car3.matrixWorld),yt.uHLf.value.copy(a),yt.uHLr.value.copy(c);let l=this.body.userData.mat.userData.u;l.uHead.value=.5+this.hl*2,l.uTail.value=this.hl*.55+e.brk*2.2,yt.uBrake.value=e.brk;let h=n?ct(n.s0-4,n.s0+10,this.s)*(1-ct(n.s1-10,n.s1+2,this.s)):0;this.tun=Bt(this.tun,h,7,t),yt.uTunIn.value=this.tun;let u=this.opt.time==="day"?1.5:this.opt.time==="night"?1:1.3,d=this.sky.exposure*B(1,u,h);this.exp=Bt(this.exp,d,d>this.exp?1:1.5,t),this.r.toneMappingExposure=this.exp;let f=yt.uCar.value.copy(this.car3.matrixWorld).invert(),p=this.cst;yt.uCabin.value.set(p.half,p.open?0:1,p.roofY,p.wsZ);let m=(e.brk>.1&&i>.8,0);yt.uAmb.value.setRGB(.01+m,.012,.016).multiplyScalar(i>.5?1.1:0)}cabin(t,e,n,i,r){let o=this.view==="seat",a=H(e.st/.56,-1,1)*2.3+H(e.st*22,-1,1)*.42;if(this.wheel=Bt(this.wheel||0,a,16,t),this.blink){let l=this.t%.72<.36;l!==this.bk&&(this.bk=l,this.snd.hit(l?"tick":"tock"))}this.cab.visible=o,this.glass.visible=o;let c=e.vx*3.6;if(o){if(this.frame%5===0||!this.path){this.path=[];let u=this.world.road,d=Math.sin(e.yaw),f=Math.cos(e.yaw);for(let v=0;v<26;v++){u.at(this.s+v*14,this.o2);let M=this.o2.x-e.x,x=this.o2.z-e.z;this.path.push([M*f+x*d,M*d-x*f])}let p=null;for(let v=20;v<700;v+=20){let M=u.at(this.s+v,this.o2).k;if(Math.abs(M)>(this.world.c.lanes>1?9e-4:.008)){p=[v,M>0?"\uC624\uB978\uCABD":"\uC67C\uCABD"];break}}this.nextT=this.world.id==="track"?"\uACE7\uC740 \uAE38":p?`${p[0]} m \uC55E ${p[1]}`:"\uD55C\uB3D9\uC548 \uACE7\uC740 \uAE38";let m=new Date,g=m.getHours();this.clock=`${g<12?"\uC624\uC804":"\uC624\uD6C4"} ${g%12||12}:${String(m.getMinutes()).padStart(2,"0")}`}let l=e.d,h=this.sky.night>.5?.9:.72;mc(this.cab,{wheel:this.wheel,spd:Math.round(Math.abs(c)),kmh:Math.abs(c),rpm:e.rpm,red:l.red||l.fake&&l.fake.red||8e3,gear:e.vx<-.2||n.reverse?"R":l.ev?l.fake?String(e.gear):"D":Math.abs(c)<.5&&e.thr<.05?l.manual?"N":"D":String(e.gear),kwF:e.kwF,soc:Math.round(e.soc),range:Math.round((l.range||620)*e.soc/100),limit:this.world.c.limit,odo:((this.km||0)+e.dist/1e3).toFixed(1),odoM:e.dist,t:this.t,path:this.path,place:this.world.c.name,next:this.nextT,clock:this.clock,temp:this.opt.wea==="snow"?"-3\xB0":this.opt.wea==="rain"?"13\xB0":this.opt.time==="night"?"9\xB0":"18\xB0",boost:e.boost,split:e.split,lit:h,roll:e.rollA,blink:this.blink,blinkOn:this.t%.72<.36,blinkFast:this.t%.12<.06},this.sky.night>.8?1:this.sky.night*.7+this.tun*.5),oc(this.glass,t,this.env.rain||this.env.snow?this.opt.wea:"clear",e.vx,this.sky.night,this.sky,()=>this.snd.hit("wipe"))}if(this.cup){let l=e.ax+9.81*-this.o.g*.25,h=lc(this.cup,t,e.ax+e.bump*30,e.ay+e.bump*18);this.spill=h>0?.5:Math.max(0,(this.spill||0)-t)}this.snd.update(t,e,{open:this.cst.open,outside:!o,tunnel:this.tun>.4,city:i.city,dirt:i.dirt,off:0,rain:this.opt.wea==="rain"&&!this.world.road.zone(this.s,"tunnel"),snow:i.snow,scrape:i.scrape,pass:r&&r.dist<26&&(r.side<0||r.rel>5)?r:null,...i.off?{dirt:!0}:{}})}camera(t,e,n){let i=this.look,r=this.cam,o=this.w/this.h,a=o<1;i.x=Bt(i.x,i.tx,12,t),i.y=Bt(i.y,i.ty,12,t),this.shake=Math.max(0,(this.shake||0)-t*.12);let c=this.shake,l=e.bump,h=this.fov||1,u=a?H(2*Math.atan(Math.tan(.36)/o)*57.3,62,84):o>1.9?58:B(74,62,H((o-1)/.8,0,1)),d=H(e.vx/60,0,1);r.parent!==null&&this.view==="back"&&this.scene.attach(r);let f=u*h+d*5;if(this.view==="seat"){r.parent!==this.car3&&this.car3.add(r);let g=this.cst.E,v=this.head;v.x=Bt(v.x,H(-e.ay*.0045,-.035,.035),5,t),v.z=Bt(v.z,H(e.ax*.0055,-.05,.05),5,t),v.y=Bt(v.y,-e.heave*.35+l*.1,18,t),v.yaw=Bt(v.yaw,H(e.st*.55+e.r*.1,-.24,.24),3.4,t),r.position.set(g.x+v.x+Math.sin(i.x)*.1+(Math.random()-.5)*c*.5,g.y+v.y+(Math.random()-.5)*c*.5,g.z+v.z-Math.abs(Math.sin(i.x))*.06);let M=a?-.2:o>1.9?-.13:-.16;r.rotation.set(M+i.y+e.pitch*.55+l*.012,-v.yaw-i.x,-e.rollA*.55)}else if(this.view==="hood"){r.parent!==this.car3&&this.car3.add(r);let g=this.body.userData.S;r.position.set(0,Math.max(g.top(g.gz0-.25)+.16,.98)-e.heave*.3,g.gz0-.28),r.rotation.set(-.045+i.y,-i.x,-e.rollA*.4),f=(a?u:60)+d*7}else{r.parent!==this.scene&&this.scene.attach(r),this.cy=Wf(this.cy,e.yaw);let g=e.yaw+Math.atan2(e.vy,Math.max(e.vx,6))*.5-this.cy;g=Math.atan2(Math.sin(g),Math.cos(g)),this.cy+=g*(1-Math.exp(-5.5*t));let v=this.cy+i.x,M=(a?7.4:5.9)+this.spec.body.L*.1+d*.8,x=1.75+this.spec.body.H*.24+i.y*-3;r.position.set(e.x-Math.sin(v)*M,this.y+x,e.z+Math.cos(v)*M);let y=this.world.id==="city"||this.world.id==="track"?this.y:this.world.road.height(r.position.x,r.position.z);r.position.y=Math.max(r.position.y,y+.7),r.lookAt(e.x+Math.sin(e.yaw)*2.5,this.y+1,e.z-Math.cos(e.yaw)*2.5),f=(a?64:52)+d*8;for(let[w,_]of this.body.userData.wheels.entries())_.userData.spin.rotation.x=-e.wheelRot,w<2&&(_.rotation.y=-e.st)}this.view!=="back"&&(this.cy=e.yaw),(Math.abs(r.fov-f)>.05||r.aspect!==o)&&(r.fov=f,r.aspect=o,r.updateProjectionMatrix()),r.updateMatrixWorld(!0),Ba.setFromMatrixPosition(r.matrixWorld),gc.set(Math.sin(e.yaw),0,-Math.cos(e.yaw));let p=this.sky.sun.shadow.camera.right;this.sky.follow(Ba,xc.copy(this.car3.position).addScaledVector(gc,p*.55));let m=qf.set(e.vx*Math.sin(e.yaw),0,-e.vx*Math.cos(e.yaw));this.wx.update(t,Ba,m,this.opt.wea,1-this.sky.night,this.tun>.3),this.wx.u.inn.value=this.view==="seat"?this.cst.open?1.3:1.9:.4,this.world.sea.visible&&this.world.sea.position.set(e.x,0,e.z)}modes(t,e,n){let i=this.run,r=this.mode;if(i.t+=t,r!=="free"){if(r==="test")return this.test(t,e);i.state==="ready"?(i.wait+=t,i.wait>.8&&(i.state="count",i.n=3,i.wait=0,this.snd.hit("beep"))):i.state==="count"?(i.wait+=t,i.wait>.85&&(i.wait=0,i.n--,i.n>0?this.snd.hit("beep"):(i.state="go",i.time=0,i.from=this.s,this.snd.hit("go")))):i.state==="go"&&(i.time+=t,i.prog=H((this.s-i.from)/i.len,0,1),i.jerk=Bt(i.jerk||0,Math.hypot(e.ax,e.ay),3,t),i.prog>=1?this.finish({time:i.time,cup:this.cup?this.cup.userData.fill:null}):r==="coffee"&&this.cup.userData.fill<.02&&this.finish({time:i.time,cup:0}))}}finish(t){let e=this.run;e.state!=="done"&&(e.state="done",t.hits=e.hits,e.res=t,this.snd.hit("done"),this.onDone&&this.onDone(t))}testStart(){let t=this.run;t.state="count",t.n=3,t.wait=-.6,t.stage=0,t.res={},this.setCones([])}setCones(t){let e=this.cones,n=this.world.dummy;e.list=t.map(i=>({...i,hit:0,v:0})),e.m.count=e.b.count=t.length,this.coneSync()}coneSync(){let t=this.cones,e=this.world.dummy;t.list.forEach((n,i)=>{e.position.set(n.x,n.y+n.h0||n.y,n.z),e.position.y=n.y+(n.h||0),e.rotation.set(n.rx||0,0,n.rz||0),e.scale.setScalar(1),e.updateMatrix(),t.m.setMatrixAt(i,e.matrix),e.scale.set(.38,.035,.38),e.updateMatrix(),t.b.setMatrixAt(i,e.matrix)}),t.m.instanceMatrix.needsUpdate=t.b.instanceMatrix.needsUpdate=!0}test(t,e){let n=this.run,i=e.vx*3.6;if(n.state==="count"){n.wait+=t,n.wait>.85?(n.wait=0,n.n--,n.n>0?this.snd.hit("beep"):(n.state="go",n.stage=1,n.time=0,n.move=0,this.snd.hit("go"))):n.n===3&&n.wait<0&&n.wait+t>=0&&this.snd.hit("beep");return}if(n.state==="go"){if(n.stage===1)e.vx>.15&&(n.time+=t),i>=100&&(n.res.acc=n.time,n.stage=2,n.b0=null,this.snd.hit("done"));else if(n.stage===2)if(e.brk>.25&&n.b0===null&&(n.b0=e.dist,n.bv=e.vx),n.b0!==null&&e.vx<.25){n.res.brk=(e.dist-n.b0)*Math.pow(27.78/Math.max(n.bv,5),2),n.stage=3,n.wait=0;let r=[],o=this.s+60;for(let a=0;a<10;a++){let c=this.world.road.pos(o+a*20,4.5,{});r.push({x:c.x,y:this.world.surf(o+a*20,4.5,{}).sy,z:c.z,s:o+a*20})}this.setCones(r),n.s0=o-12,n.s1=o+180+8,n.on=!1,n.time=0,n.miss=0,n.side=0,this.snd.hit("chime")}else n.b0!==null&&e.brk<.05&&e.vx>3&&(n.b0=null);else if(n.stage===3){!n.on&&this.s>n.s0&&(n.on=!0,n.time=0,n.gi=0),n.on&&(n.time+=t);let r=this.cones,o=this.spec.body.W/2,a=this.spec.body.L/2,c=Math.sin(e.yaw),l=-Math.cos(e.yaw),h=!1;for(let u of r.list)if(u.hit)u.hit<2&&(u.vy-=9.8*t,u.h=Math.max(0,(u.h||0)+u.vy*t),u.x+=u.vx*t,u.z+=u.vz*t,u.rx=(u.rx||0)+t*7,u.h<=0&&u.vy<0&&(u.vy*=-.3,u.vx*=.6,u.vz*=.6,Math.abs(u.vx)+Math.abs(u.vz)<.6&&(u.hit=2,u.rx=1.45)),h=!0);else{let d=u.x-e.x,f=u.z-e.z,p=d*c+f*l,m=d*-l+f*c;Math.abs(p)<a+.1&&Math.abs(m)<o+.12&&(u.hit=1,u.vx=c*e.vx*.8+-l*Math.sign(m)*2,u.vz=l*e.vx*.8+c*Math.sign(m)*2,u.vy=2.6,n.miss++,this.snd.hit("bump",.7))}for(h&&this.coneSync();n.on&&n.gi<r.list.length&&this.s>r.list[n.gi].s;){let u=this.d>4.5?1:-1;n.side&&u===n.side&&n.miss++,n.side=u,n.gi++}this.s>n.s1&&(n.res.sla=n.time+n.miss*1,n.res.miss=n.miss,this.finish(n.res))}}}render(){let t=this.r;if(this.view==="seat"&&this.frame%this.mirEvery===0){let n=xc.set(0,this.cst.E.y+.06,this.body.userData.S.zT*.55).applyMatrix4(this.car3.matrixWorld);this.mc.position.copy(n),this.mc.rotation.set(-.02,Math.PI-this.c.yaw,0),this.mc.updateMatrixWorld(!0),this.car3.visible=!1;let i=t.shadowMap.autoUpdate,r=this.wx.rain.visible,o=this.wx.snow.visible;t.shadowMap.autoUpdate=!1,this.wx.rain.visible=this.wx.snow.visible=!1;let a=this.sky.mesh.position.clone();this.sky.mesh.position.copy(n),this.sky.mesh.updateMatrixWorld(),t.setRenderTarget(this.mt),t.render(this.scene,this.mc),t.setRenderTarget(null),this.sky.mesh.position.copy(a),t.shadowMap.autoUpdate=i,this.car3.visible=!0,this.wx.rain.visible=r,this.wx.snow.visible=o}t.render(this.scene,this.cam)}},Wf=(s,t)=>s===void 0?t:s,Gf=new Xi,Xf=new Xi,Ba=new Xi,gc=new Xi,xc=new Xi,qf=new Xi;var qi=s=>Array.from({length:s},(t,e)=>e*720/s),Yf={solgae:{fire:qi(6),jit:.05,tau:1.5,pipe:.0052,fb:.32,body:[[118,3,.9],[310,4,.75],[920,3,.35],[2100,2,.12]],drive:1.6,air:.1,vol:.62,ins:2300,bank:.06},gureum:{fire:[0,90,180,270,360,450,540,630],jit:.04,tau:2.6,pipe:.0082,fb:.28,body:[[72,3,1.1],[160,3,.5],[420,2,.15]],drive:1.1,air:.05,vol:.34,ins:620,bank:.22,br:700},dambi:{fire:qi(6),jit:.09,tau:1.15,pipe:.0034,fb:.42,body:[[210,5,.8],[520,6,1],[1350,5,.75],[2900,3,.35]],drive:2.3,air:.17,vol:.72,ins:5200,bank:.12,rattle:.14,br:2600},salk:{fire:[0,144,288,432,576],jit:.1,tau:1.5,pipe:.0058,fb:.4,body:[[95,3,.9],[265,5,1],[700,4,.55],[1700,3,.2]],drive:2,air:.12,vol:.64,ins:2800,bank:.16,turbo:1},dungji:{fire:qi(4),jit:.05,tau:1.9,pipe:.0066,fb:.22,body:[[92,2.4,.8],[240,3,.45],[610,2,.16]],drive:1.2,air:.07,vol:.4,ins:900,bank:.05,br:1e3},bawi:{fire:qi(4),jit:.16,tau:1,pipe:.0074,fb:.3,body:[[84,3,1.1],[205,3,.8],[1150,6,.6],[2300,6,.45]],drive:2.6,air:.16,vol:.6,ins:1700,bank:.12,rattle:.5,br:2100},beom:{fire:[0,54,144,198,288,342,432,486,576,630],jit:.07,tau:.85,pipe:.0027,fb:.5,body:[[260,4,.7],[640,6,1],[1500,6,1.1],[3300,4,.6]],drive:3,air:.15,vol:.86,ins:9e3,bank:.16,pop:1,br:3400},baram:{fire:qi(4),jit:.07,tau:1.35,pipe:.0044,fb:.38,body:[[150,3,.8],[390,5,.9],[980,4,.5],[2400,3,.25]],drive:2.2,air:.16,vol:.62,ins:12e3,bank:.06,rattle:.12,br:2300},dokkaebi:{fire:qi(4),jit:.13,tau:1.5,pipe:.0061,fb:.46,body:[[88,4,1],[230,5,.9],[760,6,.8],[1900,5,.4]],drive:3.2,air:.12,vol:.55,ins:4200,bank:.2,pop:1,ev:1,whine:.35},yuseong:{ev:1,whine:1,tones:[[8,.5],[16.2,.22],[24.3,.15],[3,.4]],hum:[55,82.5,110.3],ins:1500,vol:.5},goyo:{ev:1,whine:.4,tones:[[9,.5],[18.1,.14]],hum:null,ins:1150,vol:.3},mulgyeol:{ev:1,whine:.6,tones:[[6,.5],[12.1,.3],[30.2,.06]],hum:[98,147],ins:1300,vol:.36}};function Zf(s,t,e,n,i,r=1,o=1.1){let a=120/n,c=Math.max(8,Math.round(o/a)),l=Math.round(c*a*s),h=new Float32Array(l),u=Zt(r*97+Math.round(n)),d=t.tau*(.55+.45*(1200/(n+700)))/1e3,f=t.fire.map(()=>1+(u()-.5)*t.bank*2.2),p=Math.min(l,Math.round(s*d*9));for(let b=0;b<c;b++)t.fire.forEach((T,S)=>{let E=(b+T/720)*a+(u()-.5)*t.jit*.0011,A=Math.round(E*s),C=f[S]*(1+(u()-.5)*t.jit*2)*B(.42,1,i),P=t.rattle||0;for(let L=0;L<p;L++){let F=L/s/d,D=F*Math.exp(1-F),N=D*Math.cos(F*1.7)+(u()-.5)*D*(t.air+(1-i)*.05)*2.4,O=P&&F<1.4?(u()-.5)*P*Math.exp(-F*3.2)*1.8:0;h[(A+L+l)%l]+=(N+O)*C}});let m=0;for(let b=0;b<l;b++)m+=h[b];m/=l;for(let b=0;b<l;b++)h[b]-=m;let g=Math.round(t.pipe*s),v=new Float32Array(l),M=0;for(let b=0;b<2;b++)for(let T=0;T<l;T++){let S=v[(T-g+l)%l];M+=(S-M)*.42,v[T]=h[T]-M*t.fb}let x=new Float32Array(l);for(let b=0;b<l;b++)x[b]=v[b]*.3;for(let[b,T,S]of t.body){let E=2*Math.PI*Math.min(b,s*.45)/s,A=Math.sin(E)/(2*T),C=1+A,P=A/C,L=-2*Math.cos(E)/C,F=(1-A)/C,D=0,N=0,O=0,G=0;for(let nt=0;nt<2;nt++)for(let tt=0;tt<l;tt++){let K=P*(v[tt]-N)-L*O-F*G;N=D,D=v[tt],G=O,O=K,nt&&(x[tt]+=K*S*2.6*B(b>600?.35:.8,1,i))}}{let b=(t.br||1500)*B(.55,1,i)*(.75+.5*n/e),T=1-Math.exp(-6.283*b/s),S=0,E=0;for(let A=0;A<2;A++)for(let C=0;C<l;C++)S+=(x[C]-S)*T,E+=(S-E)*T,A?x[C]=E*.85+S*.15:C<0&&(x[C]=0)}let y=0;for(let b=0;b<l;b++)y+=x[b]*x[b];y=Math.sqrt(y/l)||1;let w=t.drive*B(.55,1,i)/(y*2.4),_=0;for(let b=0;b<l;b++)x[b]=Math.tanh(x[b]*w),_=Math.max(_,Math.abs(x[b]));for(let b=0;b<l;b++)x[b]*=.8/_;return x}function vc(s,t,e){let n=Math.round(s*t),i=new Float32Array(n),r=Zt(77),o=0,a=0,c=0;for(let h=0;h<n;h++){let u=r()*2-1;e==="pink"?(o=.997*o+u*.029,a=.985*a+u*.032,c=.95*c+u*.048,i[h]=(o+a+c+u*.02)*2.2):i[h]=u}let l=Math.round(s*.1);for(let h=0;h<l;h++){let u=h/l;i[h]=i[h]*Math.sqrt(u)+i[n-l+h]*Math.sqrt(1-u)}return i.subarray(0,n-l)}function yc(s,t,e,n,i,r,o){let a=Math.round(s*t),c=new Float32Array(a),l=Zt(n);for(let h=0;h<e*t;h++){let u=Math.floor(l()*a),d=i*Math.pow(r/i,l()),f=Math.pow(l(),2.6)*.9+.05,p=o*(.5+l()),m=Math.round(s*p*5);for(let g=0;g<m;g++){let v=g/s;c[(u+g)%a]+=f*Math.exp(-v/p)*(Math.sin(6.283*d*v)*.6+(l()-.5)*.9*Math.exp(-v/p*2))}}return c}var oo=class{constructor(){this.on=!0,this.vol=.9,this.mixV={engine:1,road:1,rain:1}}async start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"}),n=e.sampleRate;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}this.out=e.createGain(),this.out.gain.value=this.on?this.vol:0;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=3.5,i.attack.value=.004,i.release.value=.18,this.out.connect(i),i.connect(e.destination),this.ext=e.createBiquadFilter(),this.ext.type="lowpass",this.ext.frequency.value=2500,this.ext.Q.value=.4,this.ext.connect(this.out),this.rev=e.createConvolver();let r=Math.round(n*1.9),o=e.createBuffer(2,r,n);for(let h=0;h<2;h++){let u=o.getChannelData(h),d=Zt(5+h),f=0;for(let p=0;p<r;p++){let m=p/n;f+=(d()*2-1-f)*B(.75,.12,Math.min(1,m*1.1)),u[p]=f*Math.exp(-m*3.1)*(p<n*.012?0:1)}}this.rev.buffer=o,this.revG=e.createGain(),this.revG.gain.value=0,this.rev.connect(this.revG),this.revG.connect(this.out),this.eng=e.createGain(),this.eng.connect(this.ext),this.eng.connect(this.rev);let a=(h,u,d,f,p)=>{let m=e.createBuffer(1,h.length,n);m.copyToChannel(h,0);let g=e.createBufferSource();g.buffer=m,g.loop=!0;let v=e.createGain();v.gain.value=0;let M=g;if(d){let x=e.createBiquadFilter();x.type=d,x.frequency.value=f,x.Q.value=p||.7,g.connect(x),M=x,v.fil=x}return M.connect(v),v.connect(u),g.start(0,Math.random()*1.5),v.src=g,v},c=vc(n,3.1,"pink"),l=vc(n,2.3,"w");this.white=l,this.sr=n,this.roadLo=a(c,this.out,"lowpass",260,.8),this.roadHi=a(c,this.ext,"bandpass",820,.7),this.wind=a(l,this.out,"bandpass",620,.5),this.windHi=a(l,this.ext,"highpass",2600,.4),this.sq=a(l,this.ext,"bandpass",1050,14),this.sq2=a(l,this.ext,"bandpass",1480,16),this.scr=a(l,this.ext,"bandpass",2300,1.2),this.grav=a(yc(n,2.6,420,3,500,3600,.004),this.ext),this.rain=a(yc(n,3.3,520,9,900,5200,.0045),this.out),this.rainB=a(c,this.out,"bandpass",1900,.5),this.spray=a(l,this.ext,"highpass",3e3,.5),this.boost=a(l,this.out,"bandpass",2800,9),this.pass=a(c,this.out,"bandpass",500,.6),this.pan=e.createStereoPanner?e.createStereoPanner():null,this.pan&&(this.pass.disconnect(),this.pass.connect(this.pan),this.pan.connect(this.out)),this.amb=a(c,this.out,"lowpass",180,.5),this.ready=!0,this.pend&&this.car(this.pend),e.state!=="running"&&e.resume()}car(t){if(this.pend=t,!this.ready)return;let e=this.ctx,n=Yf[t.id],i=t.drive;if(this.cur===t.id)return;this.cur=t.id;let r=this.voices||[];for(let a of r){a.g.gain.setTargetAtTime(0,e.currentTime,.05);try{a.s.stop(e.currentTime+.3)}catch{}}this.voices=[],this.sp=n,this.dr=i.fake||i,this.ext.frequency.setTargetAtTime(n.ins,e.currentTime,.05),this.extF=n.ins;let o=this.tok={};if(n.fire){let a=this.dr.red,c=this.dr.idle,l=[c,B(c,a,.2),B(c,a,.45),B(c,a,.72),a*.98],h=[];for(let d of[1,0])l.forEach((f,p)=>h.push([f,d,p]));let u=()=>{if(this.tok!==o||!h.length)return;let[d,f,p]=h.shift(),m=Zf(this.sr,n,a,d,f,p+1),g=e.createBuffer(1,m.length,this.sr);g.copyToChannel(m,0);let v=e.createBufferSource();v.buffer=g,v.loop=!0;let M=e.createGain();M.gain.value=0,v.connect(M),M.connect(this.eng),v.start(),this.voices.push({s:v,g:M,rpm:d,load:f,i:p,refs:l}),setTimeout(u,8)};u()}if(n.ev){for(let[a,c]of n.tones||[[8,.4],[16.1,.15]]){let l=e.createOscillator();l.type=a>20?"triangle":"sine";let h=e.createGain();h.gain.value=0,l.connect(h),h.connect(this.out),l.start(),this.voices.push({s:l,g:h,tone:a,a:c})}for(let[a,c]of(n.hum||[]).entries()){let l=e.createOscillator();l.type="triangle",l.frequency.value=c;let h=e.createGain();h.gain.value=0,l.connect(h),h.connect(this.out),l.start(),this.voices.push({s:l,g:h,hum:c,j:a})}}}hit(t,e=1){if(!this.ready||!this.on)return;let n=this.ctx,i=n.currentTime,r=(a,c,l,h,u="bandpass",d=this.out,f)=>{let p=n.createBuffer(1,Math.round(this.sr*h),this.sr);p.copyToChannel(this.white.subarray(0,p.length),0);let m=n.createBufferSource();m.buffer=p;let g=n.createBiquadFilter();g.type=u,g.frequency.setValueAtTime(a,i),f&&g.frequency.exponentialRampToValueAtTime(f,i+h),g.Q.value=c;let v=n.createGain();v.gain.setValueAtTime(l*e,i),v.gain.exponentialRampToValueAtTime(1e-4,i+h),m.connect(g),g.connect(v),v.connect(d),m.start()},o=(a,c,l,h="sine",u,d=0)=>{let f=n.createOscillator();f.type=h,f.frequency.setValueAtTime(a,i+d),u&&f.frequency.exponentialRampToValueAtTime(u,i+d+l);let p=n.createGain();p.gain.setValueAtTime(1e-4,i+d),p.gain.linearRampToValueAtTime(c*e,i+d+.004),p.gain.exponentialRampToValueAtTime(1e-4,i+d+l),f.connect(p),p.connect(this.out),f.start(i+d),f.stop(i+d+l+.02)};if(t==="tick")r(2600,6,.22,.018),o(1350,.05,.02);else if(t==="tock")r(1700,6,.2,.02),o(900,.05,.022);else if(t==="horn")for(let a of[392,494]){let c=n.createOscillator();c.type="sawtooth",c.frequency.value=a*(this.hornK||1);let l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=2100;let h=n.createGain();h.gain.setValueAtTime(0,i),h.gain.linearRampToValueAtTime(.12,i+.015),h.gain.setValueAtTime(.12,i+.32),h.gain.linearRampToValueAtTime(0,i+.4),c.connect(l),l.connect(h),h.connect(this.out),c.start(),c.stop(i+.42)}else if(t==="bump")o(62,.5,.16,"sine",38),r(300,.8,.35,.09,"lowpass");else if(t==="crash")r(900,.5,.9,.34,"lowpass",this.out,200),o(90,.6,.25,"triangle",40),r(3200,2,.25,.22);else if(t==="shift")o(95,.16,.06,"sine",60),r(1300,2,.05,.03);else if(t==="pop")for(let a=0;a<3;a++)setTimeout(()=>r(420+Math.random()*500,1.2,.5,.05,"bandpass",this.ext),30+a*(45+Math.random()*60));else t==="blow"?r(3800,1.5,.16,.24,"bandpass",this.out,1500):t==="wipe"?r(620,1.2,.07,.34,"bandpass",this.out,1050):t==="door"?(o(74,.75,.16,"sine",48),r(420,.8,.4,.07,"lowpass"),r(2400,3,.08,.03)):t==="chime"?(o(659,.07,.7),o(988,.055,.9,"sine",0,.13)):t==="beep"?o(1480,.07,.07,"square"):t==="go"?o(1760,.09,.35,"square"):t==="done"&&(o(784,.08,.5),o(988,.08,.5,"sine",0,.12),o(1318,.08,.9,"sine",0,.24))}update(t,e,n){if(!this.ready||!this.sp)return;let i=this.ctx,r=i.currentTime,o=this.sp,a=Math.abs(e.vx),c=a*3.6,l=(S,E,A=.05)=>S.gain.setTargetAtTime(Math.max(0,E),r,A),h=this.mixV,u=n.open?1:0,d=n.outside?1:0,f=d?14e3:B(o.ins,o.ins*1.5,e.thr);Math.abs(f-this.extF)>40&&(this.extF=f,this.ext.frequency.setTargetAtTime(f,r,.12)),l(this.revG,n.tunnel?.85*(u||d?1.4:.8):n.city?.08:0,.18);let p=n.off?0:1,m=H(e.shiftT>0?.1:e.limitCut>0?0:e.thr,0,1);this.load=Bt(this.load||0,m,16,t);let g=Math.max(e.rpm,1),v=H((g-this.dr.idle||0)/(this.dr.red-this.dr.idle||1),0,1.1);for(let S of this.voices||[])if(S.refs){let E=S.refs,A=0,C=S.i;if(g<=E[0])A=C===0?1:0;else if(g>=E[4])A=C===4?1:0;else{let L=0;for(;g>E[L+1];)L++;let F=(g-E[L])/(E[L+1]-E[L]);C===L?A=Math.cos(F*1.5708):C===L+1&&(A=Math.sin(F*1.5708))}A*=S.load?Math.sqrt(this.load):Math.sqrt(1-this.load)*.8;let P=o.ev?ct(0,6,c):1;l(S.g,A*o.vol*h.engine*p*P*B(.42,1,Math.max(v,this.load*.55))*(d?1.15:1),.03),S.s.playbackRate.setTargetAtTime(g/S.rpm*(1+Math.sin(r*31+C)*.0016),r,.02)}else if(S.tone){let E=a/2.2*S.tone*2+20;S.s.frequency.setTargetAtTime(Math.min(E,9e3),r,.03);let A=.25+.75*Math.abs(e.kwF);l(S.g,S.a*o.whine*.075*A*ct(1,14,a)*(1-ct(2600,7e3,E)*.75)*h.engine*p)}else S.hum&&(S.s.frequency.setTargetAtTime(S.hum*(1+a*.0052)*(1+e.thr*.02),r,.1),l(S.g,.05*o.vol*(.25+Math.max(0,e.kwF)*1.3)*ct(0,5,a)*h.engine*p,.12));let M=B(1,.35,H((e.d.soft-.2)/1,0,1))*(.55+e.d.buzz*.5),x=n.dirt?1.5:n.snow?.6:n.tunnel?1.35:1,y=Math.pow(a/28,1.35);l(this.roadLo,.62*y*M*x*h.road),l(this.roadHi,.34*y*M*x*h.road*(d?1.6:1)),this.roadHi.fil.frequency.setTargetAtTime((n.snow?420:760)+a*7,r,.1);let w=.75+.25*Math.sin(r*.9)+.18*Math.sin(r*2.3+1),_=Math.pow(a/34,2.1);l(this.wind,.085*_*w*(u||d?3.4:e.d.ev?.85:.8)*h.road,.1),this.wind.fil.frequency.setTargetAtTime(420+a*14,r,.1),l(this.windHi,.05*_*w*(u||d?2.4:.7)*h.road,.1);let b=!n.dirt&&!n.snow?ct(.085,.2,e.lat)*ct(4,10,a)*(n.rain?.35:1)+e.spin*ct(1,6,a)*.35*(n.rain?.3:1):0;l(this.sq,1.5*b,.05),l(this.sq2,.9*b,.06),this.sq.fil.frequency.setTargetAtTime(900+a*9+e.lat*500,r,.05),this.sq2.fil.frequency.setTargetAtTime(1300+a*12+e.lat*700,r,.05),l(this.scr,n.scrape?.25:0,.03),l(this.grav,(n.dirt||n.off?.55:0)*ct(.6,14,a)*h.road);let T=n.rain&&!n.tunnel?1:0;if(l(this.rain,.34*T*(d?.5:1)*(1+a*.008)*h.rain,.25),l(this.rainB,.1*T*(1+a*.02)*h.rain,.25),l(this.spray,(n.rain?.085:0)*ct(4,26,a)*h.rain),l(this.boost,o.turbo?.12*e.boost*e.boost:0),o.turbo&&this.boost.fil.frequency.setTargetAtTime(1500+e.boost*3200*(.4+v),r,.06),l(this.amb,(n.city?.18:.05)*(u||d?1.6:.7)*h.road,.4),n.pass){let S=n.pass;l(this.pass,H(6/(S.dist+3),0,1)*ct(4,26,S.rel)*.75*(u||d?1.5:.8),.04),this.pass.fil.frequency.setTargetAtTime(420+S.rel*9*(S.side>0?1:.8),r,.05),this.pan&&this.pan.pan.setTargetAtTime(H(S.x,-1,1),r,.03)}else l(this.pass,0,.1);for(let S of e.ev)S==="up"&&(this.hit("shift",o.ev?.7:1),o.pop&&e.thr>.6&&this.hit("pop",.5),o.turbo&&this.wasB>.4&&this.hit("blow",.6)),S==="down"&&o.pop&&this.hit("pop",.35);o.turbo&&this.wasT>.5&&e.thr<.25&&e.boost>.45?(this.hit("blow"),this.wasT=0):this.wasT=Math.max(e.thr,(this.wasT||0)-t),this.wasB=e.boost,o.pop&&this.wasL>.7&&e.thr<.2&&v>.55?(this.hit("pop",.8),this.wasL=0):this.wasL=Math.max(e.thr,(this.wasL||0)-t*2)}set(t){this.on=t,this.ctx&&this.out.gain.setTargetAtTime(t?this.vol:0,this.ctx.currentTime,.05)}quiet(t){this.ctx&&this.out.gain.setTargetAtTime(t||!this.on?0:this.vol,this.ctx.currentTime,.12)}idle(t){this.ready&&this.update(t,$f,{off:1})}},$f={vx:0,thr:0,rpm:0,kwF:0,lat:0,spin:0,boost:0,shiftT:0,limitCut:0,ev:[],d:{soft:.5,buzz:0}};for(let s of pe)s.cab=Bl[s.id];var ot=(s,t=document)=>t.querySelector(s),rn=(s,t=document)=>[...t.querySelectorAll(s)],Mn=document.body,Sc="unjeonseok.v1",Zi=/[?&]touch\b/.test(location.search)||matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches,X=Object.assign({car:"yuseong",color:{},road:"coast",time:"dusk",wea:"clear",mode:"free",view:"seat",steer:"drag",fov:1,pic:"auto",vol:.9,snd:!0,help:!0,best:{},lab:{},seen:0,km:{}},(()=>{try{return JSON.parse(localStorage.getItem(Sc))||{}}catch{return{}}})());pe.some(s=>s.id===X.car)||(X.car="yuseong");li[X.road]||(X.road="coast");var Te=()=>{try{localStorage.setItem(Sc,JSON.stringify(X))}catch{}},Jf={free:"\uADF8\uB0E5 \uB2EC\uB9AC\uAE30",time:"\uAE30\uB85D \uC7AC\uAE30",coffee:"\uCEE4\uD53C \uC548 \uC3DF\uAE30"},mo=()=>pe.find(s=>s.id===X.car),za=(s=mo())=>X.color[s.id]||s.colors[0],lo=s=>{let t=Math.floor(s/60),e=s-t*60;return t?`${t}\uBD84 ${e.toFixed(1).padStart(4,"0")}\uCD08`:`${e.toFixed(1)}\uCD08`},_c=s=>[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)),Oa=s=>{let t=s.map(e=>(e/=255,e<=.04045?e/12.92:((e+.055)/1.055)**2.4));return t[0]*.2126+t[1]*.7152+t[2]*.0722},Kf=(s,t)=>{let e=Oa(s),n=Oa(t);return(Math.max(e,n)+.05)/(Math.min(e,n)+.05)};function jf(s,t){let e=_c(s),n=_c(t),i=Oa(e)>.2?0:255;for(let r=0;r<24&&Kf(e,n)<7;r++)n=n.map(o=>Math.round(o+(i-o)*.12));return`rgb(${n})`}function Ya(s){let t=document.documentElement.style;t.setProperty("--wall",s.wall),t.setProperty("--ink",s.ink),t.setProperty("--on",jf(s.ink,s.wall)),ot("meta[name=theme-color]").content=s.wall}var Ue,Ve,ht,qt=new oo,Jt="boot",bn=0,sn=0,nn=1,Je=!1,Ns=0;qt.vol=X.vol;qt.on=X.snd;function Qf(){let s=Math.min(devicePixelRatio||1,2),t=X.pic==="high"?5e6:Zi?17e5:26e5;return Math.min(s,Math.sqrt(t/Math.max(1,bn*sn)))*(X.pic==="low"?.68:X.pic==="high"?1:nn)}function Xn(){if(bn=innerWidth,sn=innerHeight,!Ue)return;Ue.setPixelRatio(Jt==="garage"||Jt==="boot"?Math.min(devicePixelRatio||1,2,Math.sqrt(4e6/(bn*sn))):Qf()),Ue.setSize(bn,sn,!1);let s=ot("#panel").offsetHeight||260;(Jt==="garage"||Jt==="boot")&&(document.documentElement.style.setProperty("--ph",s+"px"),Ve&&Ve.size(bn,sn,s)),ht&&ht.size(bn,sn)}function Ec(){return X.pic==="low"||X.pic==="auto"&&nn<.7?1:2}var en={n:0,t:0,calm:0};function td(s){if(X.pic!=="auto"||!Je||document.hidden||s>.25||(en.n++,en.t+=s,en.n<50))return;let t=en.t/en.n*1e3;en.n=en.t=0,t>21.5&&nn>.55?(nn=Math.max(.55,nn*(t>30?.8:.9)),en.calm=0,nn<.7&&ht.q>1&&ht.setQ(1),Xn()):t<17.6&&nn<1&&++en.calm>14&&(en.calm=-20,nn=Math.min(1,nn*1.06),Xn())}function co(s){Jt=s,Mn.dataset.screen=s;for(let t of["garage","road","load","hud"])ot("#"+t).hidden=t!==s;for(let t of rn("dialog"))t.open&&t.close();ot("#gl").style.visibility=s==="road"||s==="load"?"hidden":"",s!=="hud"&&(Je=!1,qt.quiet(!0),po(!1)),s==="garage"&&(Ue.toneMappingExposure=1,Ue.shadowMap.autoUpdate=!0),Xn()}var Ha=0;function Za(){Ha<1&&(Ha=1,history.pushState({d:1},""))}addEventListener("popstate",()=>{Ha=0,Jt==="hud"?(Za(),Je?me.pause():ot("#settings").open?ot("#settings").close():me.resume()):Jt==="road"&&zs()});function zs(s=0){let t=mo();Ya(t),co("garage"),ot("#kind").textContent=t.kind,ot("#say").textContent=t.say,rn("#names button").forEach(r=>r.setAttribute("aria-current",r.dataset.id===t.id));let e=ot("#names [aria-current=true]"),n=ot("#names");n.scrollTo({left:e.offsetLeft-n.clientWidth/2+e.offsetWidth/2,behavior:s?"smooth":"auto"}),ot("#colors").replaceChildren(...t.colors.map((r,o)=>{let a=document.createElement("button");return a.style.setProperty("--c",r),a.innerHTML="<i></i>",a.setAttribute("aria-label",`${o+1}\uBC88\uC9F8 \uC0C9`),a.setAttribute("aria-pressed",r===za()),a.onclick=()=>{X.color[t.id]=r,Te(),Ve.paint(r),rn("#colors button").forEach(c=>c.setAttribute("aria-pressed",c===a))},a})),Ve.show(t,za(),s),Xn()}function Tc(s,t){let e=pe.findIndex(i=>i.id===X.car),n=pe.findIndex(i=>i.id===s);X.car=s,Te(),zs(t||Math.sign(n-e)||1)}var ho=s=>{let t=pe.findIndex(e=>e.id===X.car);Tc(pe[(t+s+pe.length)%pe.length].id,s)};{let s=ot("#stage"),t=null;s.addEventListener("pointerdown",n=>{n.target.closest("button")||(t={x:n.clientX,y:n.clientY,a:Ve.yawT,l:Ve.lift},s.setPointerCapture(n.pointerId))}),s.addEventListener("pointermove",n=>{t&&(Ve.yawT=t.a+(n.clientX-t.x)*.0085,Ve.lift=H(t.l+(n.clientY-t.y)*.006,-.7,2.2))});let e=()=>{t=null};s.addEventListener("pointerup",e),s.addEventListener("pointercancel",e)}var ed={dawn:"#ffb59a",day:"#ffd34d",dusk:"#ff9d57",night:"#9db8ff"},ao=0;function nd(){let s=`./road/${X.road}-${X.time}.webp`,t=rn("#photo img"),e=t[ao],n=t[1-ao];e.getAttribute("src")!==s&&(n.onload=()=>{n.getAttribute("src")===`./road/${X.road}-${X.time}.webp`&&(n.classList.add("show"),e.classList.remove("show"),ao=1-ao)},n.src=s,n.complete&&n.naturalWidth&&n.onload())}function Yi(){let s=X.road==="track";rn("#roads button").forEach(n=>n.setAttribute("aria-current",n.dataset.id===X.road));for(let[n,i]of[["times","time"],["weas","wea"],["modes","mode"]])rn(`#${n} button`).forEach(r=>r.setAttribute("aria-pressed",r.dataset.id===X[i]));ot("#modes").style.visibility=s?"hidden":"",ot("#road").style.setProperty("--pick",ed[X.time]);let t=X.lab[X.car],e=X.best[`${X.mode}.${X.road}`];ot("#best").textContent=s?"\uCD9C\uBC1C \uAC00\uC18D, \uAE09\uC81C\uB3D9, \uACE0\uAE54 \uD53C\uD558\uAE30\uB97C \uCC28\uB840\uB85C \uC7BD\uB2C8\uB2E4.":X.mode==="time"?`3 km\uB97C \uB2EC\uB9BD\uB2C8\uB2E4.${e?` \uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D ${lo(e.v)}, ${uo(e.car)}`:""}`:X.mode==="coffee"?`2.4 km\uB97C \uCEE4\uD53C\uB97C \uB4E4\uACE0 \uAC11\uB2C8\uB2E4.${e?` \uAC00\uC7A5 \uB9CE\uC774 \uB0A8\uAE34 \uAE30\uB85D ${e.v}%, ${uo(e.car)}`:""}`:"",nd()}var uo=s=>(pe.find(t=>t.id===s)||{}).name||"";function Va(){Za(),co("road"),Yi()}async function Wa(s){Za();let t=mo();Ya(t),ot("#loadName").textContent=t.name;let e=ot("#loadBar");e.style.transform="scaleX(.02)",co("load"),qt.start(),qt.set(X.snd),qt.quiet(!0),await new Promise(n=>setTimeout(n,60)),ht||(ht=new so(Ue,qt),ht.onDone=ad,ht.onNote=Bs),ht.setQ(Ec()),ht.size(bn,sn),await ht.load(t,za(),{road:X.road,time:X.time,wea:X.wea,mode:X.mode},n=>{e.style.transform=`scaleX(${n})`}),ht.km=1200+pe.indexOf(t)*3711+(X.km[t.id]||0),ht.view=X.view,ht.fov=X.fov,qt.car(t),Ns=performance.now(),co("hud"),id(),Je=!0,qt.quiet(!1),qt.set(X.snd),po(!0),X.seen<2&&od()}function id(){Ct.clear(),ot("#count").textContent="",ot("#tip").hidden=!0,ot("#back").hidden=!0,ot("#stat").hidden=ht.mode==="free",ot("[data-act=auto]").hidden=ht.mode==="test",ks=0,Ga="",$i(!1),Rc(),Ac()}function Ac(){ot("#arrows").hidden=X.steer!=="button"}function Rc(){ot("#speed").hidden=ht.view==="seat"}function $i(s){ht&&(ht.auto=s,ot("[data-act=auto]").setAttribute("aria-pressed",s))}var ks=0,Ga="";function Bs(s,t=2.6){ot("#tip").textContent=s,ot("#tip").hidden=!1,ks=t}var sd={1:"\uB05D\uAE4C\uC9C0 \uBC1F\uC544 100\uAE4C\uC9C0",2:"\uBE0C\uB808\uC774\uD06C\uB97C \uB05D\uAE4C\uC9C0",3:"\uACE0\uAE54 \uC0AC\uC774\uB97C \uBC88\uAC08\uC544 \uC9C0\uB098\uAE30"},bc=0;function rd(s){let t=ht,e=t.run;ks>0&&(ks-=s,ks<=0&&(ot("#tip").hidden=!0));let n=e.state==="count"&&e.wait>=0?String(e.n):e.state==="go"&&t.mode!=="free"&&(e.time||0)<.7&&!(t.mode==="test"&&e.stage>1)?"\uCD9C\uBC1C":"";if(n!==Ga&&(Ga=n,ot("#count").innerHTML=n?`<span>${n}</span>`:""),t.mode==="time"||t.mode==="coffee"){let i=t.cup?Math.round(t.cup.userData.fill*100):0;Us(ot("#stat b"),t.mode==="time"?(e.time||0).toFixed(1):`\uCEE4\uD53C ${i}%`),Us(ot("#stat span"),t.mode==="time"?"":(e.time||0).toFixed(0)+"\uCD08"),ot("#stat s").style.transform=`scaleX(${e.prog||0})`,ot("#stat i").hidden=!1}if(t.mode==="test"){ot("#stat i").hidden=!0;let i=e.stage||0;Us(ot("#stat b"),i===2?e.b0!=null?`${(t.c.dist-e.b0).toFixed(1)} m`:"":i?`${(e.time||0).toFixed(2)}`:""),Us(ot("#stat span"),sd[i]||""),i!==bc&&(bc=i,i===2&&Bs(`0\uC5D0\uC11C 100\uAE4C\uC9C0 ${e.res.acc.toFixed(2)}\uCD08`,2.2),i===3&&Bs(`\uBA48\uCD94\uB294 \uB370 ${e.res.brk.toFixed(1)} m`,2.6))}ot("#back").hidden=!(t.stuck>2.2&&e.state!=="done"),t.view!=="seat"&&Us(ot("#speed b"),String(Math.round(Math.abs(t.c.vx*3.6)))),Ji+=s,Mn.classList.toggle("idle",Ji>4)}var Us=(s,t)=>{s.textContent!==t&&(s.textContent=t)},Ji=0;function od(){X.seen++,Te();let s=ot("#hint");s.innerHTML=qn?'<p class="h3">\uD654\uC0B4\uD45C\uB098 WASD\uB85C \uC6B4\uC804, C \uBCF4\uB294 \uC790\uB9AC, P \uB9E1\uAE30\uAE30, H \uACBD\uC801</p>':`<p class="h1">${{drag:"\uC774\uCABD\uC744 \uC606\uC73C\uB85C \uBC00\uBA74 \uD578\uB4E4",tilt:"\uD734\uB300\uD3F0\uC744 \uAE30\uC6B8\uC774\uBA74 \uD578\uB4E4",button:"\uD654\uC0B4\uD45C\uB85C \uD578\uB4E4"}[X.steer]}</p><p class="h2">\uAC00\uC18D</p>`,!qn&&X.steer==="button"&&(ot(".h1",s).style.bottom="calc(var(--b) + 116px)"),s.hidden=!1,s.style.opacity=1,setTimeout(()=>{s.style.opacity=0,setTimeout(()=>{s.hidden=!0},500)},5200)}function ad(s){let t=ht,e=t.spec,n=t.mode;X.km[e.id]=(X.km[e.id]||0)+t.c.dist/1e3;let i="",r="",o=`${n}.${X.road}`,a=X.best[o];if(n==="time"){let c=!a||s.time<a.v;c&&(X.best[o]={v:Math.round(s.time*10)/10,car:e.id}),i=c?"\uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D":"\uB3C4\uCC29",r=`<div class="big">${lo(s.time)}</div><p>${li[X.road].name} 3 km, ${e.name}</p>${c?"":`<p>\uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D\uC740 ${lo(a.v)}, ${uo(a.car)}</p>`}<p>\uAC00\uC7A5 \uBE68\uB790\uC744 \uB54C ${Math.round(t.run.top)} km/h${s.hits?`, \uBD80\uB52A\uD798 ${s.hits}\uBC88`:""}</p>`}else if(n==="coffee"){let c=Math.round((s.cup||0)*100),l=c>0&&(!a||c>a.v);l&&(X.best[o]={v:c,car:e.id}),i=c<=2?"\uBE48 \uCEF5":c>97?"\uD55C \uBC29\uC6B8\uB3C4":"\uB3C4\uCC29",r=`<div class="big">${c}%</div><p>${c<=2?"\uCEE4\uD53C\uB97C \uB2E4 \uC3DF\uC558\uC5B4\uC694. \uAD7D\uC774 \uC55E\uC5D0\uC11C \uBBF8\uB9AC \uB2A6\uCDB0 \uBCF4\uC138\uC694.":c>97?"\uAC70\uC758 \uADF8\uB300\uB85C \uB4E4\uACE0 \uC654\uC5B4\uC694.":"\uB0A8\uC558\uC5B4\uC694. \uCD9C\uBC1C\uACFC \uBA48\uCDA4\uC774 \uBD80\uB4DC\uB7EC\uC6B8\uC218\uB85D \uB35C \uC3DF\uC544\uC694."}</p><p>${li[X.road].name}, ${e.name}, ${lo(s.time)}</p>${a&&!l?`<p>\uAC00\uC7A5 \uB9CE\uC774 \uB0A8\uAE34 \uAE30\uB85D\uC740 ${a.v}%, ${uo(a.car)}</p>`:""}`}else{let c=X.lab[e.id]=X.lab[e.id]||{};for(let h of["acc","brk","sla"])(c[h]===void 0||s[h]<c[h])&&(c[h]=Math.round(s[h]*100)/100);i=`${e.name} \uC2DC\uD5D8 \uACB0\uACFC`;let l=pe.filter(h=>X.lab[h.id]).map(h=>{let u=h.id===e.id?s:X.lab[h.id];return[h,u]}).sort((h,u)=>h[1].acc-u[1].acc);r=`<div class="wrap"><table><tr><th></th><th>0\uC5D0\uC11C 100</th><th>\uAE09\uC81C\uB3D9</th><th>\uACE0\uAE54</th></tr>${l.map(([h,u])=>`<tr class="${h.id===e.id?"me":""}"><td>${h.name}</td><td>${u.acc.toFixed(2)}\uCD08</td><td>${u.brk.toFixed(1)} m</td><td>${u.sla.toFixed(1)}\uCD08</td></tr>`).join("")}</table></div>${s.miss?`<p>\uACE0\uAE54\uC744 ${s.miss}\uBC88 \uB193\uCE58\uAC70\uB098 \uAC74\uB4DC\uB824 1\uCD08\uC529 \uB354\uD588\uC5B4\uC694.</p>`:""}${l.length<2?"<p>\uB2E4\uB978 \uCC28\uB85C\uB3C4 \uC7AC\uBA74 \uC5EC\uAE30\uC5D0\uC11C \uACAC\uC904 \uC218 \uC788\uC5B4\uC694.</p>":""}`}Te(),ot("#result h2").textContent=i,ot("#result .body").innerHTML=r,setTimeout(()=>{Jt==="hud"&&ht.run.state==="done"&&(ot("#result").showModal(),Ct.clear())},n==="coffee"&&!s.cup?900:1500)}var ld=[["steer","\uD734\uB300\uD3F0 \uD578\uB4E4",[["drag","\uBC00\uAE30"],["tilt","\uAE30\uC6B8\uC774\uAE30"],["button","\uB2E8\uCD94"]]],["help","\uC6B4\uC804 \uB3C4\uC6C0",[["true","\uCF1C\uAE30"],["false","\uB044\uAE30"]]],["fov","\uC2DC\uC57C",[["0.88","\uC881\uAC8C"],["1","\uBCF4\uD1B5"],["1.12","\uB113\uAC8C"]]],["pic","\uADF8\uB9BC",[["low","\uAC00\uBCCD\uAC8C"],["auto","\uC790\uB3D9"],["high","\uC120\uBA85\uD558\uAC8C"]]]];function cd(){let s=ot("#settings .body");s.innerHTML=ld.filter(t=>t[0]!=="steer"||Zi).map(([t,e,n])=>`<div class="set"><b>${e}</b><div class="seg" role="group" aria-label="${e}">${n.map(([i,r])=>`<button class="sg" data-k="${t}" data-v="${i}" aria-pressed="${String(X[t])===i}">${r}</button>`).join("")}</div></div>`).join("")+`<div class="set"><b>\uC18C\uB9AC \uD06C\uAE30</b><input type="range" min="0" max="1" step="0.05" value="${X.snd?X.vol:0}" aria-label="\uC18C\uB9AC \uD06C\uAE30"></div><div class="set"><b>\uC870\uC791</b><dl class="how">${(Zi?[["\uD578\uB4E4 \uB450\uB4DC\uB9AC\uAE30","\uACBD\uC801"],["\uD654\uBA74 \uC704\uCABD \uBC00\uAE30","\uB458\uB7EC\uBCF4\uAE30"],["\uBA48\uCD98 \uB4A4 \uBE0C\uB808\uC774\uD06C","\uD6C4\uC9C4"],["\uB9E1\uAE30\uAE30","\uC54C\uC544\uC11C \uC6B4\uC804, \uD654\uBA74\uB9CC \uAC10\uC0C1"]]:[["\uD654\uC0B4\uD45C, WASD","\uC6B4\uC804"],["\uC2A4\uD398\uC774\uC2A4","\uBE0C\uB808\uC774\uD06C"],["\uB9C8\uC6B0\uC2A4\uB85C \uB04C\uAE30","\uB458\uB7EC\uBCF4\uAE30"],["C","\uBCF4\uB294 \uC790\uB9AC"],["P","\uB9E1\uAE30\uAE30"],["H","\uACBD\uC801"],["Q, E","\uAE5C\uBE61\uC774"],["R","\uAE38\uB85C \uB3CC\uC544\uAC00\uAE30"],["Esc","\uBA48\uCDA4"]]).map(([t,e])=>`<dt>${t}</dt><dd>${e}</dd>`).join("")}</dl></div>`,s.onclick=async t=>{let e=t.target.closest(".sg");if(!e)return;let n=e.dataset.k,i=e.dataset.v;if(n==="steer"&&i==="tilt"&&!await qa()){Bs("\uAE30\uC6B8\uAE30\uB97C \uC4F8 \uC218 \uC5C6\uC5B4\uC694");return}X[n]=n==="fov"?+i:n==="help"?i==="true":i,Te(),rn(".sg",e.parentNode).forEach(r=>r.setAttribute("aria-pressed",r===e)),n==="fov"&&ht&&(ht.fov=X.fov),n==="pic"&&(nn=1,ht&&ht.setQ(Ec()),Xn(),Jt==="hud"&&ht.render()),n==="steer"&&(Ac(),Ct.zero=null)},ot("input",s).oninput=t=>{X.vol=+t.target.value,X.snd=X.vol>0,qt.vol=X.vol,(Je||Jt==="garage")&&qt.set(X.snd),$a(),Te()},ot("#settings").showModal(),ot("#settings").scrollTop=0}var $a=()=>Mn.classList.toggle("mute",!X.snd),qn=!Zi,Gn={},Ct={gas:0,brk:0,left:0,right:0,st:0,drag:null,look:null,tilt:0,zero:null,clear(){this.gas=this.brk=this.left=this.right=this.st=0,this.drag=this.look=null;for(let s in Gn)Gn[s]=0;rn(".down").forEach(s=>s.classList.remove("down")),ht&&(ht.look.tx=ht.look.ty=0)}};Mn.classList.toggle("keys",qn);var Xa=s=>{qn!==s&&(qn=s,Mn.classList.toggle("keys",s))};async function qa(){try{return typeof DeviceOrientationEvent>"u"||DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=="granted"?!1:(Ct.tiltOn||(Ct.tiltOn=1,addEventListener("deviceorientation",s=>{if(s.beta===null)return;let t=(screen.orientation&&screen.orientation.angle)??window.orientation??0;Ct.tilt=t===90?s.beta:t===270||t===-90?-s.beta:t===180?-s.gamma:s.gamma})),!0)}catch{return!1}}{let s=ot("#pad");s.addEventListener("pointerdown",e=>{Ji=0;let n=e.pointerType!=="mouse";n&&Xa(!1),s.setPointerCapture(e.pointerId);let i={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),m:0};n&&X.steer==="drag"&&e.clientY>sn*.42&&!Ct.drag?Ct.drag=i:Ct.look||(Ct.look=i)}),s.addEventListener("pointermove",e=>{let n=Ct.drag,i=Ct.look;if(n&&n.id===e.pointerId){let r=H(bn*.2,70,150),o=(e.clientX-n.x)/r;Math.abs(o)>1&&(n.x=e.clientX-Math.sign(o)*r,o=Math.sign(o)),n.m=Math.max(n.m,Math.abs(e.clientX-n.x)),n.v=Math.sign(o)*Math.pow(Math.abs(o),1.35),ht.auto&&Math.abs(o)>.3&&$i(!1)}else i&&i.id===e.pointerId&&(i.m=Math.max(i.m,Math.hypot(e.clientX-i.x,e.clientY-i.y)),i.m>6&&(ht.look.tx=H((e.clientX-i.x)/Math.min(bn,900)*(qn?3.2:-3.4),-2.5,2.5),ht.look.ty=H((i.y-e.clientY)/sn*(qn?1.2:-1.2),-.7,.45)))});let t=e=>{for(let n of["drag","look"]){let i=Ct[n];i&&i.id===e.pointerId&&(e.type==="pointerup"&&i.m<9&&performance.now()-i.t<280&&i.y>sn*.5&&qt.hit("horn"),Ct[n]=null,n==="look"&&(ht.look.tx=ht.look.ty=0))}};s.addEventListener("pointerup",t),s.addEventListener("pointercancel",t);for(let e of rn("[data-hold]")){let n=e.dataset.hold,i=o=>{o.preventDefault(),Ji=0,Xa(o.pointerType==="mouse"&&!Zi);try{e.setPointerCapture(o.pointerId)}catch{}Ct[n]=1,e.classList.add("down"),ht.auto&&$i(!1)},r=()=>{Ct[n]=0,e.classList.remove("down")};e.addEventListener("pointerdown",i),e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("lostpointercapture",r),e.addEventListener("contextmenu",o=>o.preventDefault())}document.addEventListener("gesturestart",e=>e.preventDefault()),document.addEventListener("dblclick",e=>e.preventDefault()),document.addEventListener("contextmenu",e=>e.preventDefault())}var fo={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",Space:"d"};addEventListener("keydown",s=>{if(s.ctrlKey||s.metaKey||s.altKey)return;let t=s.code;if(ot("dialog[open]")){(t==="Escape"||t==="KeyP"&&ot("#pause").open)&&(s.preventDefault(),ot("#settings").open?ot("#settings").close():ot("#pause").open&&me.resume());return}if(Jt==="garage"){t==="ArrowLeft"?ho(-1):t==="ArrowRight"?ho(1):t==="Enter"&&s.target===Mn&&Va();return}if(Jt==="road"){let e=Object.keys(li),n=e.indexOf(X.road);t==="Escape"?zs():t==="ArrowDown"||t==="ArrowUp"?(X.road=e[(n+(t==="ArrowDown"?1:-1)+e.length)%e.length],Te(),Yi(),s.preventDefault()):t==="Enter"&&s.target===Mn&&Wa();return}if(Jt==="hud"){if(Ji=0,Xa(!0),fo[t]){s.preventDefault(),t==="Space"&&document.activeElement!==Mn&&document.activeElement.blur(),Gn[fo[t]]=1,ht.auto&&!s.repeat&&$i(!1);return}s.repeat||(t==="KeyC"?me.view():t==="KeyP"?me.auto():t==="KeyH"?qt.hit("horn"):t==="KeyR"?me.rescue():t==="Escape"?(s.preventDefault(),me.pause()):t==="KeyQ"?ht.blink=ht.blink===-1?0:-1:t==="KeyE"?ht.blink=ht.blink===1?0:1:t==="KeyM"&&me.sound())}});addEventListener("keyup",s=>{fo[s.code]&&(Gn[fo[s.code]]=0)});addEventListener("blur",()=>{Jt==="hud"&&Ct.clear()});var Mc=[];function Cc(){let s=navigator.getGamepads&&[...navigator.getGamepads()].find(r=>r&&r.mapping==="standard");if(!s)return null;let t=s.buttons.map(r=>r.pressed),e=r=>t[r]&&!Mc[r];Jt==="hud"&&(e(3)&&me.view(),e(2)&&me.auto(),e(1)&&qt.hit("horn"),e(9)&&(Je?me.pause():me.resume())),Mc=t;let n=s.axes[0],i=Math.abs(s.axes[2])>.15?s.axes[2]:0;return{st:Math.abs(n)>.08?Math.sign(n)*Math.pow((Math.abs(n)-.08)/.92,1.5):0,gas:s.buttons[7].value,brk:s.buttons[6].value,look:i}}function hd(s){let t=ht.inp,e=Cc(),n=0,i=1;if(Ct.drag)n=Ct.drag.v||0;else if(X.steer==="tilt"&&Ct.tiltOn&&!qn){let o=Math.abs(Ct.tilt)<60?Ct.tilt:0;n=Math.abs(o)<1.5?0:H((o-Math.sign(o)*1.5)/24,-1,1),n=Math.sign(n)*Math.pow(Math.abs(n),1.2)}let r=(Gn.r||Ct.right?1:0)-(Gn.l||Ct.left?1:0);Ct.kx=Bt(Ct.kx||0,r,r?r*(Ct.kx||0)<0?9:4:10,s),(r||Math.abs(Ct.kx)>.02)&&(n=Ct.kx,i=1),e&&Math.abs(e.st)>.01&&(n=e.st),t.steer=n,t.analog=i,t.thr=Math.max(Gn.u||0,Ct.gas,e?e.gas:0),t.brk=Math.max(Gn.d||0,Ct.brk,e?e.brk:0),t.assist=X.help?1:0,t.help=X.help?1:0,e&&e.look?ht.look.tx=e.look*2:e&&e.look===0&&Ct.gpL&&(ht.look.tx=0),Ct.gpL=e&&e.look,ht.auto&&e&&(e.gas>.2||e.brk>.2||Math.abs(e.st)>.3)&&$i(!1)}var Ic=0,me={prev:()=>ho(-1),next:()=>ho(1),road:Va,roads:()=>{ht&&wc(),Va()},garage:()=>{Jt==="hud"&&wc(),zs()},start:()=>Wa(),again:()=>Wa(!0),sound(){X.snd=!X.snd,X.snd&&X.vol<.05&&(X.vol=qt.vol=.9),qt.start(),qt.set(X.snd),Je||qt.quiet(!0),$a(),Te()},settings:cd,close:()=>ot("#settings").close(),pause(){Jt!=="hud"||!Je||ht.run.state==="done"||(Je=!1,Ic=performance.now(),qt.quiet(!0),Ct.clear(),po(!1),ot("#pause").showModal())},resume(){ot("#pause").open&&ot("#pause").close(),Jt==="hud"&&(qt.start(),qt.quiet(!1),Ns=performance.now(),Je=!0,po(!0))},view(){ht.view=X.view=ro[(ro.indexOf(ht.view)+1)%ro.length],Te(),Rc()},auto(){if(ht.mode==="test"){Bs("\uC2DC\uD5D8\uC7A5\uC5D0\uC11C\uB294 \uC9C1\uC811 \uC6B4\uC804\uD574\uC694");return}$i(!ht.auto)},rescue(){ht.rescue(),ot("#back").hidden=!0}};function wc(){ht&&ht.c&&ht.run&&ht.run.state!=="done"&&(X.km[ht.spec.id]=(X.km[ht.spec.id]||0)+ht.c.dist/1e3,Te())}document.addEventListener("click",s=>{let t=s.target.closest("[data-act]");t&&(Ji=0,me[t.dataset.act](),Jt==="hud"&&s.detail&&t.blur())});ot("#pause").addEventListener("cancel",s=>{s.preventDefault(),performance.now()-Ic>300&&me.resume()});ot("#result").addEventListener("cancel",s=>s.preventDefault());for(let s of rn("dialog"))s.addEventListener("pointerdown",t=>{if(t.target!==s||s.id==="result")return;let e=s.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&(s.id==="pause"?me.resume():s.close())});document.addEventListener("visibilitychange",()=>{document.hidden&&(me.pause(),qt.quiet(!0))});var Wn=null;async function po(s){try{s&&navigator.wakeLock&&!Wn?(Wn=await navigator.wakeLock.request("screen"),Wn.addEventListener("release",()=>{Wn=null})):!s&&Wn&&(Wn.release(),Wn=null)}catch{Wn=null}}function Pc(s){requestAnimationFrame(Pc);let t=Math.min((s-Ns)/1e3,.3);if(Ns=s,!(document.hidden||!(t>0))){if(Jt==="garage")Ve.tick(Math.min(t,.05),s/1e3),Ue.render(Ve.scene,Ve.cam);else if(Jt==="hud")if(Je){hd(t);let e=Math.min(t,.1);for(;e>1e-4;){let n=Math.min(e,.034);ht.update(n),e-=n}rd(t),ht.render(),td(t)}else Cc()}}async function ud(){$a(),Ya(mo());let s=(e,n,i)=>ot("#"+e).replaceChildren(...Object.entries(n).map(([r,o])=>{let a=document.createElement("button");return a.textContent=o.name||o,a.dataset.id=r,a.onclick=()=>i(r),a}));s("names",Object.fromEntries(pe.map(e=>[e.id,e.name])),e=>Tc(e)),s("roads",li,e=>{X.road=e,Te(),Yi()}),s("times",Ia,e=>{X.time=e,Te(),Yi()}),s("weas",zl,e=>{X.wea=e,Te(),Yi()}),s("modes",Jf,e=>{X.mode=e,Te(),Yi()});try{await Promise.race([Promise.all([document.fonts.load("400 40px 'Gasoek One'","\uC720\uC131"),document.fonts.load("600 16px Pretendard","\uC720\uC131")]),new Promise(e=>setTimeout(e,2500))])}catch{}let t=ot("#gl");try{Ue=new qr({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{ot("#nogl").hidden=!1,Mn.dataset.nogl=1;return}Ue.shadowMap.enabled=!0,Ue.shadowMap.type=da,Ue.toneMapping=Ma,Ue.info.autoReset=!0,t.addEventListener("webglcontextlost",e=>{e.preventDefault(),location.reload()}),Ve=new Jr(Ue),zs(),Ns=performance.now(),requestAnimationFrame(Pc),addEventListener("resize",Xn),addEventListener("orientationchange",()=>{setTimeout(Xn,80),setTimeout(Xn,420)}),X.steer==="tilt"&&Zi&&!(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)?qa():X.steer==="tilt"&&document.addEventListener("click",()=>qa(),{once:!0})}ud();"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{});window.__drive={S:X,get game(){return ht}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
