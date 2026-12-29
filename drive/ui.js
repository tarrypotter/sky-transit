var Oa=2;var Fr=0,Zi=1,qt=2;var xa=1,Os=2;var ya=100;var va=204,_a=205;var Ha=0,Va=1,Wa=2,bs=3,Ga=4,Xa=5,qa=6,Ya=7,jl=0;var Za=4;var $a=300;var zi=1e3,ai=1001,ba=1002,Ma=1003;var Mn=1006;var co=1008;var Ja=1009;var Ka=1015,ho=1016;var uo=1023;var Ql=1028;var Ms=2300,Ur=2301,Dr=2302,wa=2400,Sa=2401,Ea=2402;var tc=0;var $i="",Ae="srgb",Ta="srgb-linear",Aa="linear",kr="srgb";var oi=7680;var Ra=519;var Ca=35044;var zn=2e3,Nr=2001;var On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wo=Math.PI/180,Ia=180/Math.PI;function Ji(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Me[s&255]+Me[s>>8&255]+Me[s>>16&255]+Me[s>>24&255]+"-"+Me[t&255]+Me[t>>8&255]+"-"+Me[t>>16&15|64]+Me[t>>24&255]+"-"+Me[e&63|128]+Me[e>>8&255]+"-"+Me[e>>16&255]+Me[e>>24&255]+Me[n&255]+Me[n>>8&255]+Me[n>>16&255]+Me[n>>24&255]).toLowerCase()}function Tt(s,t,e){return Math.max(t,Math.min(e,s))}function ch(s,t){return(s%t+t)%t}function Go(s,t,e){return(1-e)*s+e*t}function hs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Pe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Y=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Tt(this.x,t.x,e.x),this.y=Tt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Tt(this.x,t,e),this.y=Tt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Tt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=m;return}if(u!==m||c!==d||l!==f||h!==p){let y=1-a,b=c*d+l*f+h*p+u*m,g=b>=0?1:-1,x=1-b*b;if(x>Number.EPSILON){let S=Math.sqrt(x),M=Math.atan2(S,b*g);y=Math.sin(y*M)/S,a=Math.sin(a*M)/S}let v=a*g;if(c=c*y+d*v,l=l*y+f*v,h=h*y+p*v,u=u*y+m*v,y===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-a*f,t[e+2]=l*p+h*f+a*d-c*u,t[e+3]=h*p-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Tt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Tt(this.x,t.x,e.x),this.y=Tt(this.y,t.y,e.y),this.z=Tt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Tt(this.x,t,e),this.y=Tt(this.y,t,e),this.z=Tt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xo.copy(this).projectOnVector(t),this.sub(Xo)}reflect(t){return this.sub(Xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Tt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xo=new P,bl=new wn,St=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=i[0],y=i[3],b=i[6],g=i[1],x=i[4],v=i[7],S=i[2],M=i[5],_=i[8];return r[0]=o*m+a*g+c*S,r[3]=o*y+a*x+c*M,r[6]=o*b+a*v+c*_,r[1]=l*m+h*g+u*S,r[4]=l*y+h*x+u*M,r[7]=l*b+h*v+u*_,r[2]=d*m+f*g+p*S,r[5]=d*y+f*x+p*M,r[8]=d*b+f*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(i*l-h*n)*m,t[2]=(a*n-i*o)*m,t[3]=d*m,t[4]=(h*e-i*c)*m,t[5]=(i*r-a*e)*m,t[6]=f*m,t[7]=(n*c-l*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qo.makeScale(t,e)),this}rotate(t){return this.premultiply(qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qo=new St;function ec(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var Ml={};function La(s){s in Ml||(Ml[s]=!0,console.warn(s))}var wl=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sl=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hh(){let s={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===kr&&(i.r=bn(i.r),i.g=bn(i.g),i.b=bn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kr&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$i?Aa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return La("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return La("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ta]:{primaries:t,whitePoint:n,transfer:Aa,toXYZ:wl,fromXYZ:Sl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:wl,fromXYZ:Sl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),s}var qe=hh();function bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Bi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ai,Br=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ai===void 0&&(Ai=Pa("canvas")),Ai.width=t.width,Ai.height=t.height;let i=Ai.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ai}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=bn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bn(e[n]/255)*255):e[n]=bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},uh=0,ws=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Yo(i[o].image)):r.push(Yo(i[o]))}else r=Yo(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Br.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fh=0,Zo=new P,en=class s extends On{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ai,i=ai,r=Mn,o=co,a=uo,c=Ja,l=s.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=Ji(),this.name="",this.source=new ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zo).x}get height(){return this.source.getSize(Zo).y}get depth(){return this.source.getSize(Zo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$a)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=$a;en.DEFAULT_ANISOTROPY=1;var ze=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],m=c[2],y=c[6],b=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(p-y)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(p+y)<.1&&Math.abs(l+f+b-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,v=(f+1)/2,S=(b+1)/2,M=(h+d)/4,_=(u+m)/4,T=(p+y)/4;return x>v&&x>S?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=M/n,r=_/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=M/i,r=T/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=_/r,i=T/r),this.set(n,i,r,e),this}let g=Math.sqrt((y-p)*(y-p)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(y-p)/g,this.y=(u-m)/g,this.z=(d-h)/g,this.w=Math.acos((l+f+b-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Tt(this.x,t.x,e.x),this.y=Tt(this.y,t.y,e.y),this.z=Tt(this.z,t.z,e.z),this.w=Tt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Tt(this.x,t,e),this.y=Tt(this.y,t,e),this.z=Tt(this.z,t,e),this.w=Tt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zr=class extends On{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new en(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ws(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends zr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}};var un=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,je):je.fromBufferAttribute(r,o),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),lr.subVectors(this.max,us),Ri.subVectors(t.a,us),Ci.subVectors(t.b,us),Ii.subVectors(t.c,us),Ln.subVectors(Ci,Ri),Dn.subVectors(Ii,Ci),ni.subVectors(Ri,Ii);let e=[0,-Ln.z,Ln.y,0,-Dn.z,Dn.y,0,-ni.z,ni.y,Ln.z,0,-Ln.x,Dn.z,0,-Dn.x,ni.z,0,-ni.x,-Ln.y,Ln.x,0,-Dn.y,Dn.x,0,-ni.y,ni.x,0];return!$o(e,Ri,Ci,Ii,lr)||(e=[1,0,0,0,1,0,0,0,1],!$o(e,Ri,Ci,Ii,lr))?!1:(cr.crossVectors(Ln,Dn),e=[cr.x,cr.y,cr.z],$o(e,Ri,Ci,Ii,lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mn=[new P,new P,new P,new P,new P,new P,new P,new P],je=new P,ar=new un,Ri=new P,Ci=new P,Ii=new P,Ln=new P,Dn=new P,ni=new P,us=new P,lr=new P,cr=new P,ii=new P;function $o(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ii.fromArray(s,r);let a=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),c=t.dot(ii),l=e.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var dh=new un,fs=new P,Jo=new P,fn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);let e=fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(Jo)),this.expandByPoint(fs.copy(t.center).sub(Jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gn=new P,Ko=new P,hr=new P,kn=new P,jo=new P,ur=new P,Qo=new P,Oi=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ko.copy(t).add(e).multiplyScalar(.5),hr.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(Ko);let r=t.distanceTo(e)*.5,o=-this.direction.dot(hr),a=kn.dot(this.direction),c=-kn.dot(hr),l=kn.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let m=1/h;u*=m,d*=m,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ko).addScaledVector(hr,d),f}intersectSphere(t,e){gn.subVectors(t.center,this.origin);let n=gn.dot(this.direction),i=gn.dot(gn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,n,i,r){jo.subVectors(e,t),ur.subVectors(n,t),Qo.crossVectors(jo,ur);let o=this.direction.dot(Qo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,t);let c=a*this.direction.dot(ur.crossVectors(kn,ur));if(c<0)return null;let l=a*this.direction.dot(jo.cross(kn));if(l<0||c+l>o)return null;let h=-a*kn.dot(Qo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,d,f,p,m,y){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,d,f,p,m,y)}set(t,e,n,i,r,o,a,c,l,h,u,d,f,p,m,y){let b=this.elements;return b[0]=t,b[4]=e,b[8]=n,b[12]=i,b[1]=r,b[5]=o,b[9]=a,b[13]=c,b[2]=l,b[6]=h,b[10]=u,b[14]=d,b[3]=f,b[7]=p,b[11]=m,b[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Pi.setFromMatrixColumn(t,0).length(),r=1/Pi.setFromMatrixColumn(t,1).length(),o=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,m=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-m*l,e[9]=-a*c,e[2]=m-d*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,m=l*u;e[0]=d+m*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=m+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,m=l*u;e[0]=d-m*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=m-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,m=a*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+m,e[1]=c*u,e[5]=m*l+d,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,p=a*c,m=a*l;e[0]=c*h,e[4]=m-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-m*u}else if(t.order==="XZY"){let d=o*c,f=o*l,p=a*c,m=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+m,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ph,t,mh)}lookAt(t,e,n){let i=this.elements;return Ne.subVectors(t,e),Ne.lengthSq()===0&&(Ne.z=1),Ne.normalize(),Fn.crossVectors(n,Ne),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Ne.x+=1e-4:Ne.z+=1e-4,Ne.normalize(),Fn.crossVectors(n,Ne)),Fn.normalize(),fr.crossVectors(Ne,Fn),i[0]=Fn.x,i[4]=fr.x,i[8]=Ne.x,i[1]=Fn.y,i[5]=fr.y,i[9]=Ne.y,i[2]=Fn.z,i[6]=fr.z,i[10]=Ne.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],y=n[10],b=n[14],g=n[3],x=n[7],v=n[11],S=n[15],M=i[0],_=i[4],T=i[8],w=i[12],E=i[1],A=i[5],R=i[9],I=i[13],L=i[2],k=i[6],D=i[10],F=i[14],U=i[3],H=i[7],J=i[11],et=i[15];return r[0]=o*M+a*E+c*L+l*U,r[4]=o*_+a*A+c*k+l*H,r[8]=o*T+a*R+c*D+l*J,r[12]=o*w+a*I+c*F+l*et,r[1]=h*M+u*E+d*L+f*U,r[5]=h*_+u*A+d*k+f*H,r[9]=h*T+u*R+d*D+f*J,r[13]=h*w+u*I+d*F+f*et,r[2]=p*M+m*E+y*L+b*U,r[6]=p*_+m*A+y*k+b*H,r[10]=p*T+m*R+y*D+b*J,r[14]=p*w+m*I+y*F+b*et,r[3]=g*M+x*E+v*L+S*U,r[7]=g*_+x*A+v*k+S*H,r[11]=g*T+x*R+v*D+S*J,r[15]=g*w+x*I+v*F+S*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],m=t[7],y=t[11],b=t[15];return p*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+m*(+e*c*f-e*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+y*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+b*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],m=t[13],y=t[14],b=t[15],g=u*y*l-m*d*l+m*c*f-a*y*f-u*c*b+a*d*b,x=p*d*l-h*y*l-p*c*f+o*y*f+h*c*b-o*d*b,v=h*m*l-p*u*l+p*a*f-o*m*f-h*a*b+o*u*b,S=p*u*c-h*m*c-p*a*d+o*m*d+h*a*y-o*u*y,M=e*g+n*x+i*v+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/M;return t[0]=g*_,t[1]=(m*d*r-u*y*r-m*i*f+n*y*f+u*i*b-n*d*b)*_,t[2]=(a*y*r-m*c*r+m*i*l-n*y*l-a*i*b+n*c*b)*_,t[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*_,t[4]=x*_,t[5]=(h*y*r-p*d*r+p*i*f-e*y*f-h*i*b+e*d*b)*_,t[6]=(p*c*r-o*y*r-p*i*l+e*y*l+o*i*b-e*c*b)*_,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*f+e*c*f)*_,t[8]=v*_,t[9]=(p*u*r-h*m*r-p*n*f+e*m*f+h*n*b-e*u*b)*_,t[10]=(o*m*r-p*a*r+p*n*l-e*m*l-o*n*b+e*a*b)*_,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*_,t[12]=S*_,t[13]=(h*m*i-p*u*i+p*n*d-e*m*d-h*n*y+e*u*y)*_,t[14]=(p*a*i-o*m*i-p*n*c+e*m*c+o*n*y-e*a*y)*_,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*_,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,m=o*h,y=o*u,b=a*u,g=c*l,x=c*h,v=c*u,S=n.x,M=n.y,_=n.z;return i[0]=(1-(m+b))*S,i[1]=(f+v)*S,i[2]=(p-x)*S,i[3]=0,i[4]=(f-v)*M,i[5]=(1-(d+b))*M,i[6]=(y+g)*M,i[7]=0,i[8]=(p+x)*_,i[9]=(y-g)*_,i[10]=(1-(d+m))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Pi.set(i[0],i[1],i[2]).length(),o=Pi.set(i[4],i[5],i[6]).length(),a=Pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Qe.copy(this);let l=1/r,h=1/o,u=1/a;return Qe.elements[0]*=l,Qe.elements[1]*=l,Qe.elements[2]*=l,Qe.elements[4]*=h,Qe.elements[5]*=h,Qe.elements[6]*=h,Qe.elements[8]*=u,Qe.elements[9]*=u,Qe.elements[10]*=u,e.setFromRotationMatrix(Qe),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=zn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,m;if(c)p=r/(o-r),m=o*r/(o-r);else if(a===zn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Nr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=zn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,m;if(c)p=1/(o-r),m=o/(o-r);else if(a===zn)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Nr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pi=new P,Qe=new Ut,ph=new P(0,0,0),mh=new P(1,1,1),Fn=new P,fr=new P,Ne=new P,El=new Ut,Tl=new wn,Oe=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return El.makeRotationFromQuaternion(t),this.setFromRotationMatrix(El,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oe.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gh=0,Al=new P,Li=new wn,xn=new Ut,dr=new P,ds=new P,xh=new P,yh=new wn,Rl=new P(1,0,0),Cl=new P(0,1,0),Il=new P(0,0,1),Pl={type:"added"},vh={type:"removed"},Di={type:"childadded",child:null},ta={type:"childremoved",child:null},fe=class s extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new Oe,n=new wn,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new St}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(Rl,t)}rotateY(t){return this.rotateOnAxis(Cl,t)}rotateZ(t){return this.rotateOnAxis(Il,t)}translateOnAxis(t,e){return Al.copy(t).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rl,t)}translateY(t){return this.translateOnAxis(Cl,t)}translateZ(t){return this.translateOnAxis(Il,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dr.copy(t):dr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(ds,dr,this.up):xn.lookAt(dr,ds,this.up),this.quaternion.setFromRotationMatrix(xn),i&&(xn.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(xn),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pl),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vh),ta.child=t,this.dispatchEvent(ta),ta.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pl),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,xh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,yh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};fe.DEFAULT_UP=new P(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new P,yn=new P,ea=new P,vn=new P,ki=new P,Fi=new P,Ll=new P,na=new P,ia=new P,sa=new P,ra=new ze,oa=new ze,aa=new ze,Bn=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),tn.subVectors(t,e),i.cross(tn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){tn.subVectors(i,e),yn.subVectors(n,e),ea.subVectors(t,e);let o=tn.dot(tn),a=tn.dot(yn),c=tn.dot(ea),l=yn.dot(yn),h=yn.dot(ea),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vn.x),c.addScaledVector(o,vn.y),c.addScaledVector(a,vn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return ra.setScalar(0),oa.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(t,e),oa.fromBufferAttribute(t,n),aa.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ra,r.x),o.addScaledVector(oa,r.y),o.addScaledVector(aa,r.z),o}static isFrontFacing(t,e,n,i){return tn.subVectors(n,e),yn.subVectors(t,e),tn.cross(yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),tn.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ki.subVectors(i,n),Fi.subVectors(r,n),na.subVectors(t,n);let c=ki.dot(na),l=Fi.dot(na);if(c<=0&&l<=0)return e.copy(n);ia.subVectors(t,i);let h=ki.dot(ia),u=Fi.dot(ia);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ki,o);sa.subVectors(t,r);let f=ki.dot(sa),p=Fi.dot(sa);if(p>=0&&f<=p)return e.copy(r);let m=f*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Fi,a);let y=h*p-f*u;if(y<=0&&u-h>=0&&f-p>=0)return Ll.subVectors(r,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(Ll,a);let b=1/(y+m+d);return o=m*b,a=d*b,e.copy(n).addScaledVector(ki,o).addScaledVector(Fi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},pr={h:0,s:0,l:0};function la(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=qe.workingColorSpace){return this.r=t,this.g=e,this.b=n,qe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=qe.workingColorSpace){if(t=ch(t,1),e=Tt(e,0,1),n=Tt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=la(o,r,t+1/3),this.g=la(o,r,t),this.b=la(o,r,t-1/3)}return qe.colorSpaceToWorking(this,i),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=nc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}copyLinearToSRGB(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return qe.workingToColorSpace(we.copy(this),t),Math.round(Tt(we.r*255,0,255))*65536+Math.round(Tt(we.g*255,0,255))*256+Math.round(Tt(we.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qe.workingColorSpace){qe.workingToColorSpace(we.copy(this),e);let n=we.r,i=we.g,r=we.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=qe.workingColorSpace){return qe.workingToColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=Ae){qe.workingToColorSpace(we.copy(this),t);let e=we.r,n=we.g,i=we.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(pr);let n=Go(Un.h,pr.h,e),i=Go(Un.s,pr.s,e),r=Go(Un.l,pr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},we=new ot;ot.NAMES=nc;var _h=0,Vn=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=xa,this.side=Fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=va,this.blendDst=_a,this.blendEquation=ya,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ra,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xa&&(n.blending=this.blending),this.side!==Fr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==va&&(n.blendSrc=this.blendSrc),this.blendDst!==_a&&(n.blendDst=this.blendDst),this.blendEquation!==ya&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ra&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ge=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var le=new P,mr=new Y,bh=0,Ft=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ca,this.updateRanges=[],this.gpuType=Ka,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mr.fromBufferAttribute(this,e),mr.applyMatrix3(t),this.setXY(e,mr.x,mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix3(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix4(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyNormalMatrix(t),this.setXYZ(e,le.x,le.y,le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.transformDirection(t),this.setXYZ(e,le.x,le.y,le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),i=Pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),i=Pe(i,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ca&&(t.usage=this.usage),t}};var Hr=class extends Ft{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vr=class extends Ft{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var at=class extends Ft{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mh=0,Xe=new Ut,ca=new fe,Ui=new P,Be=new un,ps=new un,me=new P,dt=class s extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ec(t)?Vr:Hr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,n){return Xe.makeTranslation(t,e,n),this.applyMatrix4(Xe),this}scale(t,e,n){return Xe.makeScale(t,e,n),this.applyMatrix4(Xe),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(me.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(me),me.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(me)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(me.addVectors(Be.min,ps.min),Be.expandByPoint(me),me.addVectors(Be.max,ps.max),Be.expandByPoint(me)):(Be.expandByPoint(ps.min),Be.expandByPoint(ps.max))}Be.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)me.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(me));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)me.fromBufferAttribute(a,l),c&&(Ui.fromBufferAttribute(t,l),me.add(Ui)),i=Math.max(i,n.distanceToSquared(me))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new P,c[T]=new P;let l=new P,h=new P,u=new P,d=new Y,f=new Y,p=new Y,m=new P,y=new P;function b(T,w,E){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,E),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,E),h.sub(l),u.sub(l),f.sub(d),p.sub(d);let A=1/(f.x*p.y-p.x*f.y);isFinite(A)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(A),y.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(A),a[T].add(m),a[w].add(m),a[E].add(m),c[T].add(y),c[w].add(y),c[E].add(y))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let T=0,w=g.length;T<w;++T){let E=g[T],A=E.start,R=E.count;for(let I=A,L=A+R;I<L;I+=3)b(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let x=new P,v=new P,S=new P,M=new P;function _(T){S.fromBufferAttribute(i,T),M.copy(S);let w=a[T];x.copy(w),x.sub(S.multiplyScalar(S.dot(w))).normalize(),v.crossVectors(M,w);let A=v.dot(c[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,A)}for(let T=0,w=g.length;T<w;++T){let E=g[T],A=E.start,R=E.count;for(let I=A,L=A+R;I<L;I+=3)_(t.getX(I+0)),_(t.getX(I+1)),_(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),m=t.getX(d+1),y=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,y),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)me.fromBufferAttribute(t,e),me.normalize(),t.setXYZ(e,me.x,me.y,me.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let m=0,y=c.length;m<y;m++){a.isInterleavedBufferAttribute?f=c[m]*a.data.stride+a.offset:f=c[m]*h;for(let b=0;b<h;b++)d[p++]=l[f++]}return new Ft(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dl=new Ut,si=new Oi,gr=new fn,kl=new P,xr=new P,yr=new P,vr=new P,ha=new P,_r=new P,Fl=new P,br=new P,lt=class extends fe{constructor(t=new dt,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){_r.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ha.fromBufferAttribute(u,t),o?_r.addScaledVector(ha,h):_r.addScaledVector(ha.sub(e),h))}e.add(_r)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(r),si.copy(t.ray).recast(t.near),!(gr.containsPoint(si.origin)===!1&&(si.intersectSphere(gr,kl)===null||si.origin.distanceToSquared(kl)>(t.far-t.near)**2))&&(Dl.copy(r).invert(),si.copy(t.ray).applyMatrix4(Dl),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let y=d[p],b=o[y.materialIndex],g=Math.max(y.start,f.start),x=Math.min(a.count,Math.min(y.start+y.count,f.start+f.count));for(let v=g,S=x;v<S;v+=3){let M=a.getX(v),_=a.getX(v+1),T=a.getX(v+2);i=Mr(this,b,t,n,l,h,u,M,_,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let y=p,b=m;y<b;y+=3){let g=a.getX(y),x=a.getX(y+1),v=a.getX(y+2);i=Mr(this,o,t,n,l,h,u,g,x,v),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let y=d[p],b=o[y.materialIndex],g=Math.max(y.start,f.start),x=Math.min(c.count,Math.min(y.start+y.count,f.start+f.count));for(let v=g,S=x;v<S;v+=3){let M=v,_=v+1,T=v+2;i=Mr(this,b,t,n,l,h,u,M,_,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let y=p,b=m;y<b;y+=3){let g=y,x=y+1,v=y+2;i=Mr(this,o,t,n,l,h,u,g,x,v),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}}};function wh(s,t,e,n,i,r,o,a){let c;if(t.side===Zi?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Fr,a),c===null)return null;br.copy(a),br.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(br);return l<e.near||l>e.far?null:{distance:l,point:br.clone(),object:s}}function Mr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,xr),s.getVertexPosition(c,yr),s.getVertexPosition(l,vr);let h=wh(s,t,e,n,xr,yr,vr,Fl);if(h){let u=new P;Bn.getBarycoord(Fl,xr,yr,vr,u),i&&(h.uv=Bn.getInterpolatedAttribute(i,a,c,l,u,new Y)),r&&(h.uv1=Bn.getInterpolatedAttribute(r,a,c,l,u,new Y)),o&&(h.normal=Bn.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};Bn.getNormal(xr,yr,vr,d.normal),h.face=d,h.barycoord=u}return h}var xe=class s extends dt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function p(m,y,b,g,x,v,S,M,_,T,w){let E=v/_,A=S/T,R=v/2,I=S/2,L=M/2,k=_+1,D=T+1,F=0,U=0,H=new P;for(let J=0;J<D;J++){let et=J*A-I;for(let it=0;it<k;it++){let mt=it*E-R;H[m]=mt*g,H[y]=et*x,H[b]=L,l.push(H.x,H.y,H.z),H[m]=0,H[y]=0,H[b]=M>0?1:-1,h.push(H.x,H.y,H.z),u.push(it/_),u.push(1-J/T),F+=1}}for(let J=0;J<T;J++)for(let et=0;et<_;et++){let it=d+et+k*J,mt=d+et+k*(J+1),Ht=d+(et+1)+k*(J+1),Nt=d+(et+1)+k*J;c.push(it,mt,Nt),c.push(mt,Ht,Nt),U+=6}a.addGroup(f,U,w),f+=U,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ja(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Re(s){let t={};for(let e=0;e<s.length;e++){let n=ja(s[e]);for(let i in n)t[i]=n[i]}return t}function Sh(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}var Eh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Th=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eh,this.fragmentShader=Th,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ja(t.uniforms),this.uniformsGroups=Sh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ss=class extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=new P,Ul=new Y,Nl=new Y,Wn=class extends Ss{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z)}getViewSize(t,e){return this.getViewBounds(t,Ul,Nl),e.subVectors(Nl,Ul)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pt=class extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ye=class extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oe,this.environmentIntensity=1,this.environmentRotation=new Oe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Hi=class extends en{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Ma,h=Ma,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class extends Ft{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ni=new Ut,Bl=new Ut,wr=[],zl=new un,Ah=new Ut,ms=new lt,gs=new fn,Sn=class extends lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ah)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),zl.copy(t.boundingBox).applyMatrix4(Ni),this.boundingBox.union(zl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),gs.copy(t.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),t.ray.intersectsSphere(gs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ni),Bl.multiplyMatrices(n,Ni),ms.matrixWorld=Bl,ms.raycast(t,wr);for(let o=0,a=wr.length;o<a;o++){let c=wr[o];c.instanceId=r,c.object=this,e.push(c)}wr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(i*this.count),i,this.count,Ql,Ka));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ua=new P,Rh=new P,Ch=new St,_n=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ua.subVectors(n,e).cross(Rh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ua),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ch.getNormalMatrix(t),i=this.coplanarPoint(ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ri=new fn,Ih=new Y(.5,.5),Sr=new P,Wr=class{constructor(t=new _n,e=new _n,n=new _n,i=new _n,r=new _n,o=new _n){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],m=r[9],y=r[10],b=r[11],g=r[12],x=r[13],v=r[14],S=r[15];if(i[0].setComponents(l-o,f-h,b-p,S-g).normalize(),i[1].setComponents(l+o,f+h,b+p,S+g).normalize(),i[2].setComponents(l+a,f+u,b+m,S+x).normalize(),i[3].setComponents(l-a,f-u,b-m,S-x).normalize(),n)i[4].setComponents(c,d,y,v).normalize(),i[5].setComponents(l-c,f-d,b-y,S-v).normalize();else if(i[4].setComponents(l-c,f-d,b-y,S-v).normalize(),e===zn)i[5].setComponents(l+c,f+d,b+y,S+v).normalize();else if(e===Nr)i[5].setComponents(c,d,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){ri.center.set(0,0,0);let e=Ih.distanceTo(t.center);return ri.radius=.7071067811865476+e,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Sr.x=i.normal.x>0?t.max.x:t.min.x,Sr.y=i.normal.y>0?t.max.y:t.min.y,Sr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vi=class extends Vn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gr=new P,Xr=new P,Ol=new Ut,xs=new Oi,Er=new fn,fa=new P,Hl=new P,qr=class extends fe{constructor(t=new dt,e=new Vi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Gr.fromBufferAttribute(e,i-1),Xr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Gr.distanceTo(Xr);t.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(i),Er.radius+=r,t.ray.intersectsSphere(Er)===!1)return;Ol.copy(i).invert(),xs.copy(t.ray).applyMatrix4(Ol);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,y=p-1;m<y;m+=l){let b=h.getX(m),g=h.getX(m+1),x=Tr(this,t,xs,c,b,g,m);x&&e.push(x)}if(this.isLineLoop){let m=h.getX(p-1),y=h.getX(f),b=Tr(this,t,xs,c,m,y,p-1);b&&e.push(b)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=f,y=p-1;m<y;m+=l){let b=Tr(this,t,xs,c,m,m+1,m);b&&e.push(b)}if(this.isLineLoop){let m=Tr(this,t,xs,c,p-1,f,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tr(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Gr.fromBufferAttribute(a,i),Xr.fromBufferAttribute(a,r),e.distanceSqToSegment(Gr,Xr,fa,Hl)>n)return;fa.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(fa);if(!(l<t.near||l>t.far))return{distance:l,point:Hl.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Vl=new P,Wl=new P,ci=class extends qr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Vl.fromBufferAttribute(e,i),Wl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Vl.distanceTo(Wl);t.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Yr=class extends Vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gl=new Ut,Da=new Oi,Ar=new fn,Rr=new P,En=class extends fe{constructor(t=new dt,e=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(i),Ar.radius+=r,t.ray.intersectsSphere(Ar)===!1)return;Gl.copy(i).invert(),Da.copy(t.ray).applyMatrix4(Gl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,m=f;p<m;p++){let y=l.getX(p);Rr.fromBufferAttribute(u,y),Xl(Rr,y,c,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,m=f;p<m;p++)Rr.fromBufferAttribute(u,p),Xl(Rr,p,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xl(s,t,e,n,i,r,o){let a=Da.distanceSqToPoint(s);if(a<e){let c=new P;Da.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Es=class extends en{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class s extends dt{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,m=i+1,y=new P,b=new P;for(let g=0;g<=p;g++){let x=0,v=0,S=0,M=0;if(g<=n){let w=g/n,E=w*Math.PI/2;v=-h-t*Math.cos(E),S=t*Math.sin(E),M=-t*Math.cos(E),x=w*u}else if(g<=n+r){let w=(g-n)/r;v=-h+w*e,S=t,M=0,x=u+w*d}else{let w=(g-n-r)/n,E=w*Math.PI/2;v=h+t*Math.sin(E),S=t*Math.cos(E),M=t*Math.sin(E),x=u+d+w*u}let _=Math.max(0,Math.min(1,x/f)),T=0;g===0?T=.5/i:g===p&&(T=-.5/i);for(let w=0;w<=i;w++){let E=w/i,A=E*Math.PI*2,R=Math.sin(A),I=Math.cos(A);b.x=-S*I,b.y=v,b.z=S*R,a.push(b.x,b.y,b.z),y.set(-S*I,M,S*R),y.normalize(),c.push(y.x,y.y,y.z),l.push(E+T,_)}if(g>0){let w=(g-1)*m;for(let E=0;E<i;E++){let A=w+E,R=w+E+1,I=g*m+E,L=g*m+E+1;o.push(A,R,I),o.push(R,L,I)}}}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ts=class s extends dt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new P,h=new Y;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wt=class s extends dt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,m=[],y=n/2,b=0;g(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function g(){let v=new P,S=new P,M=0,_=(e-t)/n;for(let T=0;T<=r;T++){let w=[],E=T/r,A=E*(e-t)+t;for(let R=0;R<=i;R++){let I=R/i,L=I*c+a,k=Math.sin(L),D=Math.cos(L);S.x=A*k,S.y=-E*n+y,S.z=A*D,u.push(S.x,S.y,S.z),v.set(k,_,D).normalize(),d.push(v.x,v.y,v.z),f.push(I,1-E),w.push(p++)}m.push(w)}for(let T=0;T<i;T++)for(let w=0;w<r;w++){let E=m[w][T],A=m[w+1][T],R=m[w+1][T+1],I=m[w][T+1];(t>0||w!==0)&&(h.push(E,A,I),M+=3),(e>0||w!==r-1)&&(h.push(A,R,I),M+=3)}l.addGroup(b,M,0),b+=M}function x(v){let S=p,M=new Y,_=new P,T=0,w=v===!0?t:e,E=v===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,y*E,0),d.push(0,E,0),f.push(.5,.5),p++;let A=p;for(let R=0;R<=i;R++){let L=R/i*c+a,k=Math.cos(L),D=Math.sin(L);_.x=w*D,_.y=y*E,_.z=w*k,u.push(_.x,_.y,_.z),d.push(0,E,0),M.x=k*.5+.5,M.y=D*.5*E+.5,f.push(M.x,M.y),p++}for(let R=0;R<i;R++){let I=S+R,L=A+R;v===!0?h.push(L,L+1,I):h.push(L+1,L,I),T+=3}l.addGroup(b,T,v===!0?1:2),b+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},As=class s extends Wt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zr=class s extends dt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(g){let x=new P,v=new P,S=new P;for(let M=0;M<e.length;M+=3)f(e[M+0],x),f(e[M+1],v),f(e[M+2],S),c(x,v,S,g)}function c(g,x,v,S){let M=S+1,_=[];for(let T=0;T<=M;T++){_[T]=[];let w=g.clone().lerp(v,T/M),E=x.clone().lerp(v,T/M),A=M-T;for(let R=0;R<=A;R++)R===0&&T===M?_[T][R]=w:_[T][R]=w.clone().lerp(E,R/A)}for(let T=0;T<M;T++)for(let w=0;w<2*(M-T)-1;w++){let E=Math.floor(w/2);w%2===0?(d(_[T][E+1]),d(_[T+1][E]),d(_[T][E])):(d(_[T][E+1]),d(_[T+1][E+1]),d(_[T+1][E]))}}function l(g){let x=new P;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(g),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let g=new P;for(let x=0;x<r.length;x+=3){g.x=r[x+0],g.y=r[x+1],g.z=r[x+2];let v=y(g)/2/Math.PI+.5,S=b(g)/Math.PI+.5;o.push(v,1-S)}p(),u()}function u(){for(let g=0;g<o.length;g+=6){let x=o[g+0],v=o[g+2],S=o[g+4],M=Math.max(x,v,S),_=Math.min(x,v,S);M>.9&&_<.1&&(x<.2&&(o[g+0]+=1),v<.2&&(o[g+2]+=1),S<.2&&(o[g+4]+=1))}}function d(g){r.push(g.x,g.y,g.z)}function f(g,x){let v=g*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function p(){let g=new P,x=new P,v=new P,S=new P,M=new Y,_=new Y,T=new Y;for(let w=0,E=0;w<r.length;w+=9,E+=6){g.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),M.set(o[E+0],o[E+1]),_.set(o[E+2],o[E+3]),T.set(o[E+4],o[E+5]),S.copy(g).add(x).add(v).divideScalar(3);let A=y(S);m(M,E+0,g,A),m(_,E+2,x,A),m(T,E+4,v,A)}}function m(g,x,v,S){S<0&&g.x===1&&(o[x]=g.x-1),v.x===0&&v.z===0&&(o[x]=S/2/Math.PI+.5)}function y(g){return Math.atan2(g.z,-g.x)}function b(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var He=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new Y:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],r=[],o=[],a=new P,c=new Ut;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Tt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Tt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Wi=class extends He{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Y){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$r=class extends Wi{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qa(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Cr=new P,da=new Qa,pa=new Qa,ma=new Qa,Gi=class extends He{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Cr.subVectors(i[0],i[1]).add(i[0]),l=Cr);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Cr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Cr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f);m<1e-4&&(m=1),p<1e-4&&(p=m),y<1e-4&&(y=m),da.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,m,y),pa.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,m,y),ma.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,m,y)}else this.curveType==="catmullrom"&&(da.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),pa.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ma.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(da.calc(c),pa.calc(c),ma.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ql(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Ph(s,t){let e=1-s;return e*e*t}function Lh(s,t){return 2*(1-s)*s*t}function Dh(s,t){return s*s*t}function vs(s,t,e,n){return Ph(s,t)+Lh(s,e)+Dh(s,n)}function kh(s,t){let e=1-s;return e*e*e*t}function Fh(s,t){let e=1-s;return 3*e*e*s*t}function Uh(s,t){return 3*(1-s)*s*s*t}function Nh(s,t){return s*s*s*t}function _s(s,t,e,n,i){return kh(s,t)+Fh(s,e)+Uh(s,n)+Nh(s,i)}var Rs=class extends He{constructor(t=new Y,e=new Y,n=new Y,i=new Y){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Y){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_s(t,i.x,r.x,o.x,a.x),_s(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jr=class extends He{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_s(t,i.x,r.x,o.x,a.x),_s(t,i.y,r.y,o.y,a.y),_s(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cs=class extends He{constructor(t=new Y,e=new Y){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends He{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Is=class extends He{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(vs(t,i.x,r.x,o.x),vs(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ps=class extends He{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(vs(t,i.x,r.x,o.x),vs(t,i.y,r.y,o.y),vs(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ls=class extends He{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Y){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(ql(a,c.x,l.x,h.x,u.x),ql(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Y().fromArray(i))}return this}},jr=Object.freeze({__proto__:null,ArcCurve:$r,CatmullRomCurve3:Gi,CubicBezierCurve:Rs,CubicBezierCurve3:Jr,EllipseCurve:Wi,LineCurve:Cs,LineCurve3:Kr,QuadraticBezierCurve:Is,QuadraticBezierCurve3:Ps,SplineCurve:Ls}),Qr=class extends He{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new jr[i.type]().fromJSON(i))}return this}},ui=class extends Qr{constructor(t){super(),this.type="Path",this.currentPoint=new Y,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Cs(this.currentPoint.clone(),new Y(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Is(this.currentPoint.clone(),new Y(t,e),new Y(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Rs(this.currentPoint.clone(),new Y(t,e),new Y(n,i),new Y(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ls(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new Wi(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fi=class extends ui{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ui().fromJSON(i))}return this}};function Bh(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=ic(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Wh(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ds(r,o,e,a,c,l,0),o}function ic(s,t,e,n,i){let r;if(i===t0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Yl(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Yl(o/n|0,s[o],s[o+1],r);return r&&Xi(r,r.next)&&(Fs(r),r=r.next),r}function di(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Xi(e,e.next)||Jt(e.prev,e,e.next)===0)){if(Fs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ds(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Zh(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Oh(s,n,i,r):zh(s)){t.push(c.i,s.i,l.i),Fs(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Hh(di(s),t),Ds(s,t,e,n,i,r,2)):o===2&&Vh(s,t,e,n,i,r):Ds(di(s),t,e,n,i,r,1);break}}}function zh(s){let t=s.prev,e=s,n=s.next;if(Jt(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),d=Math.max(i,r,o),f=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ys(i,a,r,c,o,l,p.x,p.y)&&Jt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Oh(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Jt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,c,l),p=Math.min(h,u,d),m=Math.max(a,c,l),y=Math.max(h,u,d),b=ka(f,p,t,e,n),g=ka(m,y,t,e,n),x=s.prevZ,v=s.nextZ;for(;x&&x.z>=b&&v&&v.z<=g;){if(x.x>=f&&x.x<=m&&x.y>=p&&x.y<=y&&x!==i&&x!==o&&ys(a,h,c,u,l,d,x.x,x.y)&&Jt(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=m&&v.y>=p&&v.y<=y&&v!==i&&v!==o&&ys(a,h,c,u,l,d,v.x,v.y)&&Jt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=b;){if(x.x>=f&&x.x<=m&&x.y>=p&&x.y<=y&&x!==i&&x!==o&&ys(a,h,c,u,l,d,x.x,x.y)&&Jt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=y&&v!==i&&v!==o&&ys(a,h,c,u,l,d,v.x,v.y)&&Jt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Hh(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Xi(n,i)&&rc(n,e,e.next,i)&&ks(n,i)&&ks(i,n)&&(t.push(n.i,e.i,i.i),Fs(e),Fs(e.next),e=s=i),e=e.next}while(e!==s);return di(e)}function Vh(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kh(o,a)){let c=oc(o,a);o=di(o,o.next),c=di(c,c.next),Ds(o,t,e,n,i,r,0),Ds(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Wh(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=ic(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Jh(l))}i.sort(Gh);for(let r=0;r<i.length;r++)e=Xh(i[r],e);return e}function Gh(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Xh(s,t){let e=qh(s,t);if(!e)return t;let n=oc(e,s);return di(n,n.next),di(e,e.next)}function qh(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Xi(s,e))return e;do{if(Xi(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&sc(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);ks(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Yh(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Yh(s,t){return Jt(s.prev,s,t.prev)<0&&Jt(t.next,s,s.next)<0}function Zh(s,t,e,n){let i=s;do i.z===0&&(i.z=ka(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,$h(i)}function $h(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function ka(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Jh(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function sc(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function ys(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&sc(s,t,e,n,i,r,o,a)}function Kh(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!jh(s,t)&&(ks(s,t)&&ks(t,s)&&Qh(s,t)&&(Jt(s.prev,s,t.prev)||Jt(s,t.prev,t))||Xi(s,t)&&Jt(s.prev,s,s.next)>0&&Jt(t.prev,t,t.next)>0)}function Jt(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Xi(s,t){return s.x===t.x&&s.y===t.y}function rc(s,t,e,n){let i=Pr(Jt(s,t,e)),r=Pr(Jt(s,t,n)),o=Pr(Jt(e,n,s)),a=Pr(Jt(e,n,t));return!!(i!==r&&o!==a||i===0&&Ir(s,e,t)||r===0&&Ir(s,n,t)||o===0&&Ir(e,s,n)||a===0&&Ir(e,t,n))}function Ir(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Pr(s){return s>0?1:s<0?-1:0}function jh(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&rc(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ks(s,t){return Jt(s.prev,s,s.next)<0?Jt(s,t,s.next)>=0&&Jt(s,s.prev,t)>=0:Jt(s,t,s.prev)<0||Jt(s,s.next,t)<0}function Qh(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function oc(s,t){let e=Fa(s.i,s.x,s.y),n=Fa(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Yl(s,t,e,n){let i=Fa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Fa(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function t0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ua=class{static triangulate(t,e,n=2){return Bh(t,e,n)}},li=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Zl(t),$l(n,t);let o=t.length;e.forEach(Zl);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,$l(n,e[c]);let a=Ua.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Zl(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function $l(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var qi=class s extends dt{constructor(t=new fi([new Y(.5,.5),new Y(-.5,.5),new Y(-.5,-.5),new Y(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,b=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:e0,x,v=!1,S,M,_,T;b&&(x=b.getSpacedPoints(h),v=!0,d=!1,S=b.computeFrenetFrames(h,!1),M=new P,_=new P,T=new P),d||(y=0,f=0,p=0,m=0);let w=a.extractPoints(l),E=w.shape,A=w.holes;if(!li.isClockWise(E)){E=E.reverse();for(let Z=0,nt=A.length;Z<nt;Z++){let rt=A[Z];li.isClockWise(rt)&&(A[Z]=rt.reverse())}}function I(Z){let rt=10000000000000001e-36,ut=Z[0];for(let ht=1;ht<=Z.length;ht++){let Rt=ht%Z.length,vt=Z[Rt],Bt=vt.x-ut.x,zt=vt.y-ut.y,$t=Bt*Bt+zt*zt,pe=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(ut.x),Math.abs(ut.y)),Ue=rt*pe*pe;if($t<=Ue){Z.splice(Rt,1),ht--;continue}ut=vt}}I(E),A.forEach(I);let L=A.length,k=E;for(let Z=0;Z<L;Z++){let nt=A[Z];E=E.concat(nt)}function D(Z,nt,rt){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(nt,rt)}let F=E.length;function U(Z,nt,rt){let ut,ht,Rt,vt=Z.x-nt.x,Bt=Z.y-nt.y,zt=rt.x-Z.x,$t=rt.y-Z.y,pe=vt*vt+Bt*Bt,Ue=vt*$t-Bt*zt;if(Math.abs(Ue)>Number.EPSILON){let ae=Math.sqrt(pe),hn=Math.sqrt(zt*zt+$t*$t),dn=nt.x-Bt/ae,C=nt.y+vt/ae,N=rt.x-$t/hn,z=rt.y+zt/hn,X=((N-dn)*$t-(z-C)*zt)/(vt*$t-Bt*zt);ut=dn+vt*X-Z.x,ht=C+Bt*X-Z.y;let G=ut*ut+ht*ht;if(G<=2)return new Y(ut,ht);Rt=Math.sqrt(G/2)}else{let ae=!1;vt>Number.EPSILON?zt>Number.EPSILON&&(ae=!0):vt<-Number.EPSILON?zt<-Number.EPSILON&&(ae=!0):Math.sign(Bt)===Math.sign($t)&&(ae=!0),ae?(ut=-Bt,ht=vt,Rt=Math.sqrt(pe)):(ut=vt,ht=Bt,Rt=Math.sqrt(pe/2))}return new Y(ut/Rt,ht/Rt)}let H=[];for(let Z=0,nt=k.length,rt=nt-1,ut=Z+1;Z<nt;Z++,rt++,ut++)rt===nt&&(rt=0),ut===nt&&(ut=0),H[Z]=U(k[Z],k[rt],k[ut]);let J=[],et,it=H.concat();for(let Z=0,nt=L;Z<nt;Z++){let rt=A[Z];et=[];for(let ut=0,ht=rt.length,Rt=ht-1,vt=ut+1;ut<ht;ut++,Rt++,vt++)Rt===ht&&(Rt=0),vt===ht&&(vt=0),et[ut]=U(rt[ut],rt[Rt],rt[vt]);J.push(et),it=it.concat(et)}let mt;if(y===0)mt=li.triangulateShape(k,A);else{let Z=[],nt=[];for(let rt=0;rt<y;rt++){let ut=rt/y,ht=f*Math.cos(ut*Math.PI/2),Rt=p*Math.sin(ut*Math.PI/2)+m;for(let vt=0,Bt=k.length;vt<Bt;vt++){let zt=D(k[vt],H[vt],Rt);Gt(zt.x,zt.y,-ht),ut===0&&Z.push(zt)}for(let vt=0,Bt=L;vt<Bt;vt++){let zt=A[vt];et=J[vt];let $t=[];for(let pe=0,Ue=zt.length;pe<Ue;pe++){let ae=D(zt[pe],et[pe],Rt);Gt(ae.x,ae.y,-ht),ut===0&&$t.push(ae)}ut===0&&nt.push($t)}}mt=li.triangulateShape(Z,nt)}let Ht=mt.length,Nt=p+m;for(let Z=0;Z<F;Z++){let nt=d?D(E[Z],it[Z],Nt):E[Z];v?(_.copy(S.normals[0]).multiplyScalar(nt.x),M.copy(S.binormals[0]).multiplyScalar(nt.y),T.copy(x[0]).add(_).add(M),Gt(T.x,T.y,T.z)):Gt(nt.x,nt.y,0)}for(let Z=1;Z<=h;Z++)for(let nt=0;nt<F;nt++){let rt=d?D(E[nt],it[nt],Nt):E[nt];v?(_.copy(S.normals[Z]).multiplyScalar(rt.x),M.copy(S.binormals[Z]).multiplyScalar(rt.y),T.copy(x[Z]).add(_).add(M),Gt(T.x,T.y,T.z)):Gt(rt.x,rt.y,u/h*Z)}for(let Z=y-1;Z>=0;Z--){let nt=Z/y,rt=f*Math.cos(nt*Math.PI/2),ut=p*Math.sin(nt*Math.PI/2)+m;for(let ht=0,Rt=k.length;ht<Rt;ht++){let vt=D(k[ht],H[ht],ut);Gt(vt.x,vt.y,u+rt)}for(let ht=0,Rt=A.length;ht<Rt;ht++){let vt=A[ht];et=J[ht];for(let Bt=0,zt=vt.length;Bt<zt;Bt++){let $t=D(vt[Bt],et[Bt],ut);v?Gt($t.x,$t.y+x[h-1].y,x[h-1].x+rt):Gt($t.x,$t.y,u+rt)}}}Dt(),K();function Dt(){let Z=i.length/3;if(d){let nt=0,rt=F*nt;for(let ut=0;ut<Ht;ut++){let ht=mt[ut];ye(ht[2]+rt,ht[1]+rt,ht[0]+rt)}nt=h+y*2,rt=F*nt;for(let ut=0;ut<Ht;ut++){let ht=mt[ut];ye(ht[0]+rt,ht[1]+rt,ht[2]+rt)}}else{for(let nt=0;nt<Ht;nt++){let rt=mt[nt];ye(rt[2],rt[1],rt[0])}for(let nt=0;nt<Ht;nt++){let rt=mt[nt];ye(rt[0]+F*h,rt[1]+F*h,rt[2]+F*h)}}n.addGroup(Z,i.length/3-Z,0)}function K(){let Z=i.length/3,nt=0;Qt(k,nt),nt+=k.length;for(let rt=0,ut=A.length;rt<ut;rt++){let ht=A[rt];Qt(ht,nt),nt+=ht.length}n.addGroup(Z,i.length/3-Z,1)}function Qt(Z,nt){let rt=Z.length;for(;--rt>=0;){let ut=rt,ht=rt-1;ht<0&&(ht=Z.length-1);for(let Rt=0,vt=h+y*2;Rt<vt;Rt++){let Bt=F*Rt,zt=F*(Rt+1),$t=nt+ut+Bt,pe=nt+ht+Bt,Ue=nt+ht+zt,ae=nt+ut+zt;Fe($t,pe,Ue,ae)}}}function Gt(Z,nt,rt){c.push(Z),c.push(nt),c.push(rt)}function ye(Z,nt,rt){ne(Z),ne(nt),ne(rt);let ut=i.length/3,ht=g.generateTopUV(n,i,ut-3,ut-2,ut-1);ue(ht[0]),ue(ht[1]),ue(ht[2])}function Fe(Z,nt,rt,ut){ne(Z),ne(nt),ne(ut),ne(nt),ne(rt),ne(ut);let ht=i.length/3,Rt=g.generateSideWallUV(n,i,ht-6,ht-3,ht-2,ht-1);ue(Rt[0]),ue(Rt[1]),ue(Rt[3]),ue(Rt[1]),ue(Rt[2]),ue(Rt[3])}function ne(Z){i.push(c[Z*3+0]),i.push(c[Z*3+1]),i.push(c[Z*3+2])}function ue(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return n0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new jr[i.type]().fromJSON(i)),new s(n,t.options)}},e0={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new Y(r,o),new Y(a,c),new Y(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],m=t[r*3],y=t[r*3+1],b=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Y(o,1-c),new Y(l,1-u),new Y(d,1-p),new Y(m,1-b)]:[new Y(a,1-c),new Y(h,1-u),new Y(f,1-p),new Y(y,1-b)]}};function n0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Us=class s extends Zr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},pi=class s extends dt{constructor(t=[new Y(0,-.5),new Y(.5,0),new Y(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Tt(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new P,d=new Y,f=new P,p=new P,m=new P,y=0,b=0;for(let g=0;g<=t.length-1;g++)switch(g){case 0:y=t[g+1].x-t[g].x,b=t[g+1].y-t[g].y,f.x=b*1,f.y=-y,f.z=b*0,m.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:y=t[g+1].x-t[g].x,b=t[g+1].y-t[g].y,f.x=b*1,f.y=-y,f.z=b*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),c.push(f.x,f.y,f.z),m.copy(p)}for(let g=0;g<=e;g++){let x=n+g*h*i,v=Math.sin(x),S=Math.cos(x);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*v,u.y=t[M].y,u.z=t[M].x*S,o.push(u.x,u.y,u.z),d.x=g/e,d.y=M/(t.length-1),a.push(d.x,d.y);let _=c[3*M+0]*v,T=c[3*M+1],w=c[3*M+0]*S;l.push(_,T,w)}}for(let g=0;g<e;g++)for(let x=0;x<t.length-1;x++){let v=x+g*t.length,S=v,M=v+t.length,_=v+t.length+1,T=v+1;r.push(S,M,T),r.push(_,T,M)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Kt=class s extends dt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],p=[],m=[],y=[];for(let b=0;b<h;b++){let g=b*d-o;for(let x=0;x<l;x++){let v=x*u-r;p.push(v,-g,0),m.push(0,0,1),y.push(x/a),y.push(1-b/c)}}for(let b=0;b<c;b++)for(let g=0;g<a;g++){let x=g+l*b,v=g+l*(b+1),S=g+1+l*(b+1),M=g+1+l*b;f.push(x,v,M),f.push(v,S,M)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(m,3)),this.setAttribute("uv",new at(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var sn=class s extends dt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,d=new P,f=[],p=[],m=[],y=[];for(let b=0;b<=n;b++){let g=[],x=b/n,v=0;b===0&&o===0?v=.5/e:b===n&&c===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let M=S/e;u.x=-t*Math.cos(i+M*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+M*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),y.push(M+v,1-x),g.push(l++)}h.push(g)}for(let b=0;b<n;b++)for(let g=0;g<e;g++){let x=h[b][g+1],v=h[b][g],S=h[b+1][g],M=h[b+1][g+1];(b!==0||o>0)&&f.push(x,v,M),(b!==n-1||c<Math.PI)&&f.push(v,S,M)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(m,3)),this.setAttribute("uv",new at(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ze=class s extends dt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let m=p/i*r,y=f/n*Math.PI*2;u.x=(t+e*Math.cos(y))*Math.cos(m),u.y=(t+e*Math.cos(y))*Math.sin(m),u.z=e*Math.sin(y),a.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let m=(i+1)*f+p-1,y=(i+1)*(f-1)+p-1,b=(i+1)*(f-1)+p,g=(i+1)*f+p;o.push(m,y,g),o.push(y,b,g)}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ns=class s extends dt{constructor(t=new Ps(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new Y,h=new P,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function m(){for(let x=0;x<e;x++)y(x);y(r===!1?e:0),g(),b()}function y(x){h=t.getPointAt(x/e,h);let v=o.normals[x],S=o.binormals[x];for(let M=0;M<=i;M++){let _=M/i*Math.PI*2,T=Math.sin(_),w=-Math.cos(_);c.x=w*v.x+T*S.x,c.y=w*v.y+T*S.y,c.z=w*v.z+T*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function b(){for(let x=1;x<=e;x++)for(let v=1;v<=i;v++){let S=(i+1)*(x-1)+(v-1),M=(i+1)*x+(v-1),_=(i+1)*x+v,T=(i+1)*(x-1)+v;p.push(S,M,T),p.push(M,_,T)}}function g(){for(let x=0;x<=e;x++)for(let v=0;v<=i;v++)l.x=x/e,l.y=v/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new jr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var xt=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gn=class extends xt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Y(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Lr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function i0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var mi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},to=class extends mi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wa,endingEnd:wa}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sa:r=t,a=2*e-n;break;case Ea:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sa:o=t,c=2*n-e;break;case Ea:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),m=p*p,y=m*p,b=-d*y+2*d*m-d*p,g=(1+d)*y+(-1.5-2*d)*m+(-.5+d)*p+1,x=(-1-f)*y+(1.5+f)*m+.5*p,v=f*y-f*m;for(let S=0;S!==a;++S)r[S]=b*o[h+S]+g*o[l+S]+x*o[c+S]+v*o[u+S];return r}},eo=class extends mi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},no=class extends mi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ve=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(e,this.TimeBufferType),this.values=Lr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new to(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ms:e=this.InterpolantFactoryMethodDiscrete;break;case Ur:e=this.InterpolantFactoryMethodLinear;break;case Dr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Ur;case this.InterpolantFactoryMethodSmooth:return Dr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&i0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Dr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[d+p]||m!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Ve.prototype.ValueTypeName="";Ve.prototype.TimeBufferType=Float32Array;Ve.prototype.ValueBufferType=Float32Array;Ve.prototype.DefaultInterpolation=Ur;var Xn=class extends Ve{constructor(t,e,n){super(t,e,n)}};Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=Ms;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Ve{constructor(t,e,n,i){super(t,e,n,i)}};io.prototype.ValueTypeName="color";var so=class extends Ve{constructor(t,e,n,i){super(t,e,n,i)}};so.prototype.ValueTypeName="number";var ro=class extends mi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)wn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Bs=class extends Ve{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ro(this.times,this.values,this.getValueSize(),t)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends Ve{constructor(t,e,n){super(t,e,n)}};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=Ms;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends Ve{constructor(t,e,n,i){super(t,e,n,i)}};oo.prototype.ValueTypeName="vector";var ao=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ac=new ao,lo=class{constructor(t){this.manager=t!==void 0?t:ac,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=class extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},gi=class extends zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ga=new Ut,Jl=new P,Kl=new P,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y(512,512),this.mapType=Ja,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new Y(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jl),Kl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kl),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yi=class extends Ss{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ba=class extends Na{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new Ba}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var tl="\\[\\]\\.:\\/",s0=new RegExp("["+tl+"]","g"),el="[^"+tl+"]",r0="[^"+tl.replace("\\.","")+"]",o0=/((?:WC+[\/:])*)/.source.replace("WC",el),a0=/(WCOD+)?/.source.replace("WCOD",r0),l0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",el),c0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",el),h0=new RegExp("^"+o0+a0+l0+c0+"$"),u0=["material","materials","bones","map"],za=class{constructor(t,e,n){let i=n||Xt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xt=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(s0,"")}static parseTrackName(t){let e=h0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);u0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=za;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ep=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,v0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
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
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E0=`#ifdef USE_BATCHING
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
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I0=`#ifdef USE_IRIDESCENCE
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
#endif`,P0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,H0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V0=`vec3 transformedNormal = objectNormal;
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
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,su=`#ifdef USE_GRADIENTMAP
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
}`,ru=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ou=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,au=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lu=`uniform bool receiveShadow;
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
#endif`,cu=`#ifdef USE_ENVMAP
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
#endif`,hu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pu=`PhysicalMaterial material;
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
#endif`,mu=`struct PhysicalMaterial {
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
}`,gu=`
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
#endif`,xu=`#if defined( RE_IndirectDiffuse )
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
#endif`,yu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_u=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Su=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tu=`#if defined( USE_POINTS_UV )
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
#endif`,Au=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ru=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lu=`#ifdef USE_MORPHTARGETS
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
#endif`,Du=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ku=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zu=`#ifdef USE_NORMALMAP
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
#endif`,Ou=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$u=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ju=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ku=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ju=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ef=`float getShadowMask() {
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
}`,nf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sf=`#ifdef USE_SKINNING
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
#endif`,rf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,of=`#ifdef USE_SKINNING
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
#endif`,af=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uf=`#ifdef USE_TRANSMISSION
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
#endif`,ff=`#ifdef USE_TRANSMISSION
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yf=`uniform sampler2D t2D;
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_f=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wf=`#include <common>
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
}`,Sf=`#if DEPTH_PACKING == 3200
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
}`,Ef=`#define DISTANCE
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
}`,Tf=`#define DISTANCE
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
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`uniform float scale;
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
}`,If=`uniform vec3 diffuse;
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
}`,Pf=`#include <common>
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
}`,Lf=`uniform vec3 diffuse;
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
}`,Df=`#define LAMBERT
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
}`,kf=`#define LAMBERT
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
}`,Ff=`#define MATCAP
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
}`,Uf=`#define MATCAP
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
}`,Nf=`#define NORMAL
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
}`,Bf=`#define NORMAL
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
}`,zf=`#define PHONG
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
}`,Of=`#define PHONG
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
}`,Hf=`#define STANDARD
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
}`,Vf=`#define STANDARD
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
}`,Wf=`#define TOON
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
}`,Gf=`#define TOON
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
}`,Xf=`uniform float size;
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
}`,qf=`uniform vec3 diffuse;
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
}`,Yf=`#include <common>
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
}`,Zf=`uniform vec3 color;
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
}`,$f=`uniform float rotation;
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
}`,Jf=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:x0,alphahash_pars_fragment:y0,alphamap_fragment:v0,alphamap_pars_fragment:_0,alphatest_fragment:b0,alphatest_pars_fragment:M0,aomap_fragment:w0,aomap_pars_fragment:S0,batching_pars_vertex:E0,batching_vertex:T0,begin_vertex:A0,beginnormal_vertex:R0,bsdfs:C0,iridescence_fragment:I0,bumpmap_pars_fragment:P0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:F0,color_fragment:U0,color_pars_fragment:N0,color_pars_vertex:B0,color_vertex:z0,common:O0,cube_uv_reflection_fragment:H0,defaultnormal_vertex:V0,displacementmap_pars_vertex:W0,displacementmap_vertex:G0,emissivemap_fragment:X0,emissivemap_pars_fragment:q0,colorspace_fragment:Y0,colorspace_pars_fragment:Z0,envmap_fragment:$0,envmap_common_pars_fragment:J0,envmap_pars_fragment:K0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:cu,envmap_vertex:Q0,fog_vertex:tu,fog_pars_vertex:eu,fog_fragment:nu,fog_pars_fragment:iu,gradientmap_pars_fragment:su,lightmap_pars_fragment:ru,lights_lambert_fragment:ou,lights_lambert_pars_fragment:au,lights_pars_begin:lu,lights_toon_fragment:hu,lights_toon_pars_fragment:uu,lights_phong_fragment:fu,lights_phong_pars_fragment:du,lights_physical_fragment:pu,lights_physical_pars_fragment:mu,lights_fragment_begin:gu,lights_fragment_maps:xu,lights_fragment_end:yu,logdepthbuf_fragment:vu,logdepthbuf_pars_fragment:_u,logdepthbuf_pars_vertex:bu,logdepthbuf_vertex:Mu,map_fragment:wu,map_pars_fragment:Su,map_particle_fragment:Eu,map_particle_pars_fragment:Tu,metalnessmap_fragment:Au,metalnessmap_pars_fragment:Ru,morphinstance_vertex:Cu,morphcolor_vertex:Iu,morphnormal_vertex:Pu,morphtarget_pars_vertex:Lu,morphtarget_vertex:Du,normal_fragment_begin:ku,normal_fragment_maps:Fu,normal_pars_fragment:Uu,normal_pars_vertex:Nu,normal_vertex:Bu,normalmap_pars_fragment:zu,clearcoat_normal_fragment_begin:Ou,clearcoat_normal_fragment_maps:Hu,clearcoat_pars_fragment:Vu,iridescence_pars_fragment:Wu,opaque_fragment:Gu,packing:Xu,premultiplied_alpha_fragment:qu,project_vertex:Yu,dithering_fragment:Zu,dithering_pars_fragment:$u,roughnessmap_fragment:Ju,roughnessmap_pars_fragment:Ku,shadowmap_pars_fragment:ju,shadowmap_pars_vertex:Qu,shadowmap_vertex:tf,shadowmask_pars_fragment:ef,skinbase_vertex:nf,skinning_pars_vertex:sf,skinning_vertex:rf,skinnormal_vertex:of,specularmap_fragment:af,specularmap_pars_fragment:lf,tonemapping_fragment:cf,tonemapping_pars_fragment:hf,transmission_fragment:uf,transmission_pars_fragment:ff,uv_pars_fragment:df,uv_pars_vertex:pf,uv_vertex:mf,worldpos_vertex:gf,background_vert:xf,background_frag:yf,backgroundCube_vert:vf,backgroundCube_frag:_f,cube_vert:bf,cube_frag:Mf,depth_vert:wf,depth_frag:Sf,distanceRGBA_vert:Ef,distanceRGBA_frag:Tf,equirect_vert:Af,equirect_frag:Rf,linedashed_vert:Cf,linedashed_frag:If,meshbasic_vert:Pf,meshbasic_frag:Lf,meshlambert_vert:Df,meshlambert_frag:kf,meshmatcap_vert:Ff,meshmatcap_frag:Uf,meshnormal_vert:Nf,meshnormal_frag:Bf,meshphong_vert:zf,meshphong_frag:Of,meshphysical_vert:Hf,meshphysical_frag:Vf,meshtoon_vert:Wf,meshtoon_frag:Gf,points_vert:Xf,points_frag:qf,shadow_vert:Yf,shadow_frag:Zf,sprite_vert:$f,sprite_frag:Jf},ct={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},lc={basic:{uniforms:Re([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:Re([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new ot(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:Re([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:Re([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:Re([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new ot(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:Re([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:Re([ct.points,ct.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:Re([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:Re([ct.common,ct.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:Re([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:Re([ct.sprite,ct.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:Re([ct.common,ct.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:Re([ct.lights,ct.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};lc.physical={uniforms:Re([lc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var yi=(1+Math.sqrt(5))/2,Ki=1/yi,ry=[new P(-yi,Ki,0),new P(yi,Ki,0),new P(-Ki,0,yi),new P(Ki,0,yi),new P(0,yi,-Ki),new P(0,yi,Ki),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];var oy=new Float32Array(16),ay=new Float32Array(9),ly=new Float32Array(4);var cy={[Ha]:Va,[Wa]:qa,[Ga]:Ya,[bs]:Xa,[Va]:Ha,[qa]:Wa,[Ya]:Ga,[Xa]:bs};var fo=class{constructor(t){this.domElement=t.canvas,this.shadowMap={},this.info={render:{},memory:{},autoReset:!0},this.capabilities={getMaxAnisotropy:()=>8,isWebGL2:!0,maxSamples:4},this.pr=1,this.toneMappingExposure=1,this.extensions={get:()=>null,has:()=>!1}}setPixelRatio(t){this.pr=t}getPixelRatio(){return this.pr}setSize(t,e){this.w=t,this.h=e}render(t,e){t.updateMatrixWorld(),e.updateMatrixWorld()}setRenderTarget(){}getRenderTarget(){return null}compile(){return new Set}clear(){}setClearColor(){}initTexture(){}getContext(){return{}}},ji=class{fromScene(){return{texture:new en,dispose(){}}}fromCubemap(){return this.fromScene()}fromEquirectangular(){return this.fromScene()}compileCubemapShader(){}compileEquirectangularShader(){}dispose(){}};var Se=[{id:"yuseong",name:"PERSEID",kind:"\uD50C\uB798\uADF8\uC2ED \uC804\uAE30 \uC2A4\uD3EC\uCE20 \uC138\uB2E8",say:"\uC18C\uB9AC \uC5C6\uC774 \uBC00\uC5B4\uBD99\uC774\uACE0, \uB0AE\uAC8C \uAE54\uB824 \uB3C8\uB2E4.",wall:"#0e4a4f",ink:"#ff6a3d",plate:"158\uD5C8 2021",ev:1,colors:["#c8431f","#d9dcd8","#10383d","#141619","#8a93a0"],flake:.6,body:{L:4.94,W:1.98,H:1.36,wb:2.92,fo:.92,R:.365,tw:.27,sill:.17,roofW:1.14,shoulder:.915,noseLow:.15,tailLow:.24,noseW:.74,tailW:.82,nose:.75,tail:.5,fendF:.055,fendR:.05,flareF:.035,flareR:.06,wasp:.965,crown:.02,rim:.77,gb:.94,top:[["n0",.5],["n0.1",.6],["n0.5",.72],["f0.1",.795],["f0.75",.885],["r-0.9",.905],["r0.1",.945],["r0.6",.93],["t-0.12",.89],["t0",.8]],roof:[["f0.42",.86],["f0.8",1.03],["f1.35",1.25],["f1.85",1.352],["f2.2",1.36],["r-0.35",1.3],["r0.25",1.13],["r0.72",.945]],plateFy:.3,plateRy:.42,plateF:.02},wheel:{t:"turbine",n:10,w:.15,c:3422268,cal:15317321,r:.34,m:.8},skin:{ws:"f1.42",rw:"r-0.25",roofGlass:1,flush:1,hood:"n0.32",dlo:[["f0.78",.935],["f1.42",1.235],["f1.95",1.29],["r-0.55",1.255],["r0.02",1.13],["r0.3",1],["r0.12",.965],["r-1",.925]],pillars:["f1.93"],doors:[[["f0.62",.86],["f0.6",.5],["f0.72",.24],["f1.9",.24],["f1.93",.6],["f1.93",.92]],[["f1.93",.6],["f1.95",.25],["r-0.62",.25],["r-0.42",.5],["r-0.2",.72],["r-0.12",.94]]],handles:[["f1.76",.79],["r-0.5",.815]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.17],[.5,.17],[.66,.24],[.6,.31],[-.1,.29]],...s.BLK),s.slats("front",[[-.1,.17],[.6,.17],[.6,.3],[-.1,.3]],0,5,"h","rgba(255,255,255,.10)"),s.fill("front",[[.71,.22],[.84,.25],[.86,.47],[.78,.45]],...s.BLK),s.fill("front",[[.32,.555],[.6,.585],[.99,.73],[.99,.645],[.7,.535],[.5,.515]],...s.GLASS),s.glow("front",[[.34,.55],[.6,.572],[.97,.7]],.012,"#00ff00",0,1),s.glow("front",[[.64,.548],[.72,.56],[.78,.6],[.7,.585]],.004,"#00ff00",1),s.line("front",[[0,.5],[.32,.52]],.007,"rgba(0,0,0,.55)")}),e("side",()=>{s.fill("side",s.Zs([["n0.05",.56],["n0.35",.655],["n0.62",.735],["n0.5",.64],["n0.2",.545]]),...s.GLASS),s.glow("side",s.Zs([["n0.08",.6],["n0.35",.68],["n0.6",.728]]),.011,"#00ff00",0,1),s.glow("side",s.Zs([["n0.62",.733],["n0.9",.77]]),.006,"#0000ff",0),s.fill("side",s.Zs([["f0.52",.32],["f0.6",.7],["f0.55",.72],["f0.44",.4]]),...s.BLK),s.glow("side",s.Zs([["t-0.55",.875],["t-0.2",.85],["t0",.79]]),.014,"#ff0000",0,1),s.fill("side",s.Zs([["r0.55",.17],["t0.1",.2],["t0.1",.42],["r0.7",.32]]),...s.BLK)}),e("back",()=>{s.fill("back",[[-.1,.735],[.5,.745],[.96,.83],[.98,.78],[.55,.695],[-.1,.68]],...s.GLASS),s.glow("back",[[-.1,.708],[.3,.712],[.6,.735],[.99,.808]],.015,"#ff0000",0,1),s.glow("back",[[.72,.74],[.98,.79]],.012,"#ff00ff",0),s.fill("back",[[-.1,.24],[.8,.24],[.86,.36],[.6,.5],[-.1,.5]],...s.BLK);for(let n=0;n<5;n++)s.line("back",[[.1+n*.13,.24],[.09+n*.115,.34]],.012,"#26282b",[0,.5,.2])}),e("top",()=>{s.fill("top",s.Zs([["n0.3",.56],["n0.62",.7],["n0.85",.82],["n0.7",.86],["n0.3",.7]]),...s.GLASS),s.glow("top",s.Zs([["n0.25",.6],["n0.6",.76],["n0.8",.84]]),.012,"#00ff00",0,1),s.line("top",s.Zs([["f0.35",.3],["n0.5",.22]]),.01,"rgba(0,0,0,.25)")})}},extra:(s,t)=>[...t.mirrors(s,.965,s.zf+.93,.2,.115),{g:t.rbox(1.2,.02,.16,.008,0,.955,s.zT-.1,.12),m:"black"}]},{id:"solgae",name:"KESTRA",kind:"\uD6C4\uB95C \uC2A4\uD3EC\uCE20 \uC138\uB2E8",say:"\uB4B7\uBC14\uD034\uAC00 \uBC00\uACE0 \uC55E\uCF54\uAC00 \uBA3C\uC800 \uB3C8\uB2E4. \uC9C1\uB82C 6\uAE30\uD1B5.",wall:"#6d1f2b",ink:"#f3e4cf",plate:"37\uB098 6060",colors:["#5c1420","#22303f","#c9ccca","#17181a","#a5793b"],flake:.55,body:{L:4.8,W:1.88,H:1.42,wb:2.88,fo:.8,R:.345,tw:.25,sill:.17,roofW:1.12,shoulder:.93,noseLow:.16,tailLow:.24,noseW:.84,tailW:.87,nose:.42,tail:.4,fendF:.02,fendR:.03,flareF:.03,flareR:.045,crown:.045,rim:.76,mid:.99,top:[["n0",.6],["n0.06",.7],["n0.3",.8],["f0.2",.905],["f1",.985],["f1.4",.965],["r-0.6",.985],["r0.3",1.035],["t-0.2",1.03],["t-0.04",.99],["t0",.9]],roof:[["f0.98",.99],["f1.2",1.13],["f1.62",1.365],["f2",1.418],["f2.45",1.41],["r0.0",1.3],["r0.62",1.045]],plateFy:.4,plateRy:.6},wheel:{t:"twin",n:5,w:.13,c:10330790,cal:2379919},skin:{ws:"f1.64",rw:"r-0.12",trim:"black",hood:"n0.2",dlo:[["f1.02",1],["f1.6",1.3],["f2.1",1.36],["r-0.4",1.335],["r0.02",1.21],["r0.26",1.08],["r0.16",1.045],["r-0.7",1.015]],pillars:["f2.12"],doors:[[["f0.84",.95],["f0.76",.55],["f0.84",.26],["f2.0",.24],["f2.1",.6],["f2.12",1]],[["f2.12",.6],["f2.12",.25],["r-0.5",.25],["r-0.38",.6],["r-0.12",.8],["r0.0",1.02]]],handles:[["f1.92",.87],["r-0.36",.885]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.52],[.18,.55],[.56,.64],[.6,.71],[.4,.745],[-.1,.72]],...s.BLK),s.slats("front",[[-.1,.5],[.6,.6],[.6,.74],[-.1,.74]],0,16,"d","rgba(255,255,255,.22)"),s.line("front",[[-.1,.515],[.18,.545],[.57,.635]],.01,...s.CHR),s.fill("front",[[-.1,.2],[.62,.2],[.7,.3],[.5,.35],[-.1,.34]],...s.BLK),s.fill("front",[[.72,.22],[.88,.25],[.86,.42],[.74,.36]],...s.BLK),s.fill("front",[[.6,.655],[.95,.76],[.95,.68],[.66,.605]],...s.GLASS),s.glow("front",[[.63,.648],[.9,.724]],.012,"#00ff00",0),s.glow("front",[[.67,.622],[.92,.69]],.012,"#00ff00",0)}),e("side",()=>{s.fill("side",s.Zs([["n0",.66],["n0.34",.76],["n0.46",.79],["n0.3",.7],["n0",.6]]),...s.GLASS),s.glow("side",s.Zs([["n0.02",.655],["n0.36",.755]]),.012,"#00ff00",0),s.line("side",s.Zs([["f0.4",.8],["f1.6",.835],["r0.2",.86],["t-0.1",.86]]),.02,"rgba(0,0,0,.10)"),s.fill("side",s.Zs([["f0.5",.62],["f0.62",.78],["f0.72",.79],["f0.6",.6]]),...s.BLK),s.fill("side",s.Zs([["t-0.34",.9],["t0",.92],["t0",.78],["t-0.2",.8]]),"#3a0508",[0,.1,0]),s.glow("side",s.Zs([["t-0.3",.885],["t0",.895]]),.02,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.42,.9],[.95,.93],[.95,.77],[.8,.75],[.76,.84],[.42,.85]],"#3a0508",[0,.1,0]),s.glow("back",[[.44,.878],[.9,.9],[.92,.79]],.022,"#ff0000",0),s.fill("back",[[-.1,.24],[.8,.24],[.78,.38],[-.1,.4]],...s.BLK);for(let n of[.5,.64])s.line("back",[[n,.31],[n+.001,.311]],.1,...s.CHR),s.line("back",[[n,.31],[n+.001,.311]],.078,"#050505",[0,.9,0])}),e("top",()=>{s.line("top",s.Zs([["f0.9",.42],["n0.3",.3]]),.012,"rgba(0,0,0,.2)"),s.fill("top",s.Zs([["n0.05",.66],["n0.4",.86],["n0.4",.95],["n0.0",.9]]),...s.GLASS),s.glow("top",s.Zs([["n0.08",.7],["n0.38",.88]]),.012,"#00ff00",0)})}},extra:(s,t)=>[...t.mirrors(s,1.045,s.zf+1.2,.2,.125),{g:t.rbox(1.3,.018,.1,.008,0,1.05,s.zT-.08,.2),m:"black"}]},{id:"gureum",name:"AURELION",kind:"\uD50C\uB798\uADF8\uC2ED \uC138\uB2E8",say:"\uAC70\uCE5C \uB178\uBA74\uC744 \uC9C0\uC6B4\uB2E4. \uC11C\uB450\uB974\uC9C0 \uC54A\uB294 8\uAE30\uD1B5.",wall:"#d9cdb8",ink:"#24303f",plate:"01\uAC00 1000",colors:["#18222f","#ded6c6","#3b2d28","#0f1011","#6d7f86"],flake:.35,body:{L:5.34,W:1.96,H:1.51,wb:3.24,fo:.88,R:.37,tw:.255,sill:.19,roofW:1.18,shoulder:.945,noseLow:.19,tailLow:.26,noseW:.86,tailW:.86,nose:.38,tail:.5,planExp:2.9,flareF:.012,flareR:.02,crown:.05,rim:.77,mid:.995,top:[["n0",.74],["n0.05",.86],["n0.24",.92],["f0.4",1],["f1.1",1.055],["f1.6",1.03],["r-0.6",1.04],["r0.4",1.065],["t-0.3",1.02],["t-0.05",.95],["t0",.84]],roof:[["f1.06",1.06],["f1.3",1.2],["f1.76",1.455],["f2.2",1.508],["f2.9",1.5],["r0.05",1.4],["r0.6",1.17],["r0.8",1.07]],plateFy:.36,plateRy:.52},wheel:{t:"dish",n:16,w:.1,c:13225424,r:.16,deep:.9},skin:{ws:"f1.8",rw:"r-0.1",trim:"chrome",hood:"n0.16",dlo:[["f1.12",1.075],["f1.72",1.39],["f2.3",1.445],["r-0.5",1.425],["r0.08",1.29],["r0.36",1.13],["r0.22",1.1],["r-1",1.075]],pillars:["f2.32"],doors:[[["f0.9",1],["f0.84",.55],["f0.92",.27],["f2.3",.26],["f2.32",.6],["f2.32",1.05]],[["f2.32",.6],["f2.32",.27],["r-0.52",.27],["r-0.4",.6],["r-0.12",.85],["r0.04",1.08]]],handles:[["f2.12",.91],["r-0.4",.92]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.42],[.44,.42],[.5,.5],[.48,.84],[-.1,.85]],...s.CHR);for(let n=0;n<6;n++){let i=n*.08+.004,r=n%2?0:.012,o=n%2?.012:0;s.fill("front",[[i-.004,.44+r],[i+.076,.44+o],[i+.076,.83-o],[i-.004,.83-r]],n%2?"#4a4036":"#8b7760",[0,.32,.85]);for(let a=1;a<4;a++)s.line("front",[[i,.44+a*.1+r*(1-a/2)],[i+.074,.44+a*.1+o*(1-a/2)]],.004,"rgba(0,0,0,.5)")}s.fill("front",[[.58,.66],[.92,.68],[.92,.83],[.6,.8]],...s.GLASS,0);for(let n=0;n<3;n++)s.glow("front",[[.63+n*.1,.69+n*.004],[.7+n*.1,.693+n*.004],[.7+n*.1,.785+n*.006],[.63+n*.1,.78+n*.006]],0,n===1?"#00b000":"#00ff00",1);s.fill("front",[[-.1,.22],[.8,.22],[.84,.29],[-.1,.31]],...s.BLK),s.line("front",[[.54,.26],[.86,.27]],.012,...s.CHR)}),e("side",()=>{s.fill("side",s.Zs([["n0",.68],["n0.3",.7],["n0.3",.84],["n0",.82]]),...s.GLASS),s.glow("side",s.Zs([["n0.1",.71],["n0.22",.715],["n0.22",.8],["n0.1",.79]]),0,"#00ff00",1),s.line("side",s.Zs([["f0.6",.33],["r-0.55",.33]]),.018,...s.CHR),s.line("side",s.Zs([["n0.4",.86],["f1",.93],["r-0.4",.955],["t-0.3",.93]]),.007,"rgba(255,255,255,.55)",[.6,.25,.5]),s.fill("side",s.Zs([["t-0.2",.93],["t0",.92],["t0",.66],["t-0.12",.66]]),"#3a0508",[0,.1,0]),s.glow("side",s.Zs([["t-0.12",.89],["t-0.06",.69]]),.02,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.66,.92],[.96,.92],[.96,.64],[.76,.64],[.72,.78]],"#3a0508",[0,.1,0]);for(let n=0;n<3;n++)s.glow("back",[[.75+n*.07,.89],[.8+n*.05,.67]],.02,"#ff0000",0);s.line("back",[[-.1,.8],[.68,.8]],.014,...s.CHR),s.fill("back",[[-.1,.26],[.86,.26],[.84,.35],[-.1,.37]],...s.BLK),s.fill("back",[[.52,.285],[.78,.285],[.76,.335],[.54,.335]],...s.CHR)}),e("top",()=>{s.line("top",s.Zs([["f1",0],["n0.2",0]]),.02,"rgba(0,0,0,.18)"),s.fill("top",s.Zs([["f1.86",0],["f1.86",.42],["f2.7",.42],["f2.7",0]]),...s.GLASS)})}},extra:(s,t)=>[...t.mirrors(s,1.115,s.zf+1.32,.215,.14)]},{id:"dambi",name:"HEXAR",kind:"\uB9AC\uC5B4 \uC5D4\uC9C4 \uC2A4\uD3EC\uCE20\uCE74",say:"\uC5D4\uC9C4\uC774 \uB4F1 \uB4A4\uC5D0 \uC788\uB2E4. 8,500 \uD68C\uC804\uAE4C\uC9C0 \uB3C4\uB294 \uC218\uD3C9\uB300\uD5A5 6\uAE30\uD1B5.",wall:"#c9a227",ink:"#1b1a17",plate:"88\uB2E4 4319",colors:["#d39a13","#e6e3da","#5b2a1e","#20242a","#4f6b58"],flake:.15,body:{L:4.3,W:1.86,H:1.26,wb:2.44,fo:.92,R:.34,tw:.27,sill:.15,roofW:1.08,shoulder:.9,noseLow:.14,tailLow:.24,noseW:.72,tailW:.92,nose:.6,tail:.22,fendF:.05,fendR:.07,flareF:.05,flareR:.085,wasp:.955,crown:.02,rim:.74,gb:.93,roofW2:1,top:[["n0",.46],["n0.08",.56],["n0.45",.66],["f0.1",.76],["f0.7",.855],["f1.1",.85],["r-0.5",.9],["r0.2",.925],["t-0.1",.9],["t0",.83]],roof:[["f0.62",.86],["f0.9",1.03],["f1.24",1.215],["f1.6",1.258],["f2.0",1.235],["r0.1",1.1],["r0.62",.98],["t-0.16",.925]],plateFy:.3,plateRy:.42},wheel:{t:"taper",n:6,w:.16,c:9274217,cal:1842204,r:.35},skin:{ws:"f1.28",rw:"f2.2",noRear:1,trim:"black",hood:"n0.3",dlo:[["f0.7",.885],["f1.2",1.15],["f1.66",1.2],["r-0.5",1.165],["r-0.12",1],["r-0.3",.945]],pillars:[],doors:[[["f0.62",.82],["f0.58",.5],["f0.7",.23],["r-0.62",.23],["r-0.5",.5],["r-0.46",.94]]],handles:[["r-0.66",.82]],draw(s,t,e){e("front",()=>{s.fill("front",[[.44,.5],[.88,.57],[.9,.52],[.48,.455]],...s.GLASS),s.glow("front",[[.47,.482],[.6,.502]],.024,"#00ff00",0),s.glow("front",[[.68,.514],[.82,.536]],.024,"#00ff00",0),s.fill("front",[[-.1,.16],[.4,.16],[.46,.27],[-.1,.27]],...s.BLK),s.fill("front",[[.54,.17],[.84,.19],[.84,.34],[.6,.3]],...s.BLK),s.slats("front",[[.54,.17],[.84,.19],[.84,.34],[.6,.3]],0,5,"h","rgba(255,255,255,.12)")}),e("side",()=>{s.fill("side",s.Zs([["n0.1",.525],["n0.5",.61],["n0.52",.57],["n0.1",.47]]),...s.GLASS),s.glow("side",s.Zs([["n0.16",.52],["n0.42",.575]]),.018,"#00ff00",0),s.fill("side",s.Zs([["r-0.5",.56],["r-0.44",.86],["r-0.3",.88],["r-0.38",.62]]),...s.BLK);for(let n=0;n<5;n++)s.line("side",s.Zs([[`r${-.06+n*.09}`,.985-n*.012],[`r${0+n*.09}`,.945-n*.008]]),.02,"#0b0b0b",[0,.6,0]);s.glow("side",s.Zs([["t-0.16",.78],["t0",.77]]),.02,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.63],[.98,.63],[.98,.82],[-.1,.84]],...s.BLK),s.slats("back",[[-.1,.63],[.6,.63],[.6,.82],[-.1,.84]],0,9,"h","rgba(255,255,255,.2)"),s.glow("back",[[.62,.68],[.95,.68],[.95,.78],[.62,.78]],0,"#500000",1),s.glow("back",[[.64,.705],[.93,.705]],.016,"#ff0000",0),s.glow("back",[[.64,.75],[.93,.75]],.016,"#ff0000",0),s.fill("back",[[-.1,.24],[.84,.24],[.8,.36],[-.1,.36]],...s.BLK);for(let n of[.08,.22])s.line("back",[[n,.3],[n+.001,.3]],.12,...s.CHR),s.line("back",[[n,.3],[n+.001,.3]],.09,"#050505",[0,.9,0])}),e("top",()=>{s.fill("top",s.Zs([["f2.2",-.1],["f2.2",.42],["t-0.2",.52],["t-0.2",-.1]]),...s.BLK);for(let n=0;n<9;n++)s.line("top",s.Zs([[`f${2.3+n*.125}`,0],[`f${2.3+n*.125}`,.4+n*.01]]),.045,"#3a3c3f",[0,.45,.4]);s.fill("top",s.Zs([["n0.22",.5],["n0.55",.82],["n0.5",.88],["n0.18",.6]]),...s.GLASS),s.glow("top",s.Zs([["n0.24",.56],["n0.46",.78]]),.02,"#00ff00",0)})}},extra:(s,t)=>[...t.mirrors(s,.93,s.zf+.84,.18,.115),{g:t.rbox(1.44,.022,.2,.01,0,1,s.zT-.1,.1),m:"paint"},{g:t.rbox(.03,.12,.1,.01,-.5,.94,s.zT-.1),m:"black"},{g:t.rbox(.03,.12,.1,.01,.5,.94,s.zT-.1),m:"black"}]},{id:"salk",name:"NORDVAR",kind:"\uC0AC\uB95C\uAD6C\uB3D9 \uC65C\uAC74",say:"\uC816\uC740 \uAE38\uACFC \uB208\uAE38\uC5D0\uC11C \uB354 \uBE60\uB974\uB2E4. 5\uAE30\uD1B5 \uD130\uBCF4.",wall:"#5e6b2f",ink:"#efe9d6",plate:"53\uB77C 0405",colors:["#6f7276","#7d8a35","#e4e3df","#1b1d1f","#8b2f1e"],flake:.3,body:{L:4.62,W:1.93,H:1.46,wb:2.78,fo:.88,R:.345,tw:.26,sill:.17,roofW:1.2,shoulder:.93,noseLow:.15,tailLow:.23,noseW:.84,tailW:.9,nose:.42,tail:.3,fendF:.03,fendR:.02,flareF:.085,flareR:.095,wasp:.955,crown:.04,rim:.76,mid:1,top:[["n0",.62],["n0.05",.74],["n0.3",.84],["f0.3",.93],["f0.95",.99],["f1.4",.97],["r0.1",1.03],["t-0.06",1],["t0",.88]],roof:[["f0.92",1],["f1.15",1.15],["f1.55",1.38],["f2",1.448],["r-0.2",1.445],["r0.45",1.39],["r0.72",1.25],["t-0.1",1.03]],plateFy:.42,plateRy:.62},wheel:{t:"taper",n:7,w:.12,c:2829615,cal:12070940,r:.4,m:.7},skin:{ws:"f1.6",rw:"r0.42",trim:"black",hood:"n0.18",dlo:[["f0.98",1.015],["f1.52",1.32],["f2",1.39],["r-0.1",1.385],["r0.4",1.33],["r0.6",1.12],["r0.45",1.07],["r-0.6",1.04]],pillars:["f2.05","r0.06"],doors:[[["f0.82",.95],["f0.78",.55],["f0.86",.26],["f2.0",.25],["f2.05",.6],["f2.05",1.02]],[["f2.05",.6],["f2.06",.26],["r-0.5",.26],["r-0.4",.6],["r-0.1",.86],["r0.04",1.05]]],handles:[["f1.86",.885],["r-0.32",.9]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.36],[.52,.36],[.62,.52],[.5,.66],[-.1,.66]],...s.BLK),s.slats("front",[[-.1,.36],[.62,.36],[.62,.66],[-.1,.66]],0,9,"v","rgba(255,255,255,.13)"),s.line("front",[[-.1,.51],[.6,.51]],.05,"#fff",[1,.4,0]),s.fill("front",[[.7,.2],[.94,.23],[.94,.5],[.76,.44]],...s.BLK),s.fill("front",[[.62,.7],[.96,.77],[.96,.62],[.68,.59]],...s.GLASS);for(let n=0;n<3;n++)s.glow("front",[[.72+n*.075,.71+n*.012],[.69+n*.08,.625]],.015,"#00ff00",0);s.fill("front",[[-.1,.17],[.66,.17],[.66,.24],[-.1,.26]],...s.BLK)}),e("side",()=>{s.fill("side",s.Zs([["n0",.76],["n0.4",.81],["n0.38",.7],["n0",.62]]),...s.GLASS);for(let n=0;n<3;n++)s.glow("side",s.Zs([[`n${.12+n*.09}`,.755+n*.01],[`n${.08+n*.09}`,.665+n*.01]]),.014,"#00ff00",0);s.line("side",s.Zs([["f0.45",.36],["r-0.45",.42]]),.02,"rgba(0,0,0,.16)"),s.fill("side",s.Zs([["f0.42",.64],["f0.5",.74],["f0.74",.75],["f0.7",.66]]),...s.BLK),s.fill("side",s.Zs([["t-0.3",.95],["t0",.95],["t0",.82],["t-0.22",.84]]),"#3a0508",[0,.1,0]);for(let n=0;n<3;n++)s.glow("side",s.Zs([[`t${-.22+n*.08}`,.93],[`t${-.19+n*.08}`,.85]]),.016,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.4,.95],[.97,.96],[.97,.82],[.5,.83]],"#3a0508",[0,.1,0]);for(let n=0;n<5;n++)s.glow("back",[[.5+n*.1,.935],[.55+n*.1,.845]],.018,"#ff0000",0);s.fill("back",[[-.1,.23],[.84,.23],[.9,.36],[.7,.44],[-.1,.44]],...s.BLK);for(let n of[.52,.68])s.line("back",[[n,.32],[n+.001,.32]],.12,"#55585b",[0,.3,1]),s.line("back",[[n,.32],[n+.001,.32]],.09,"#050505",[0,.9,0])}),e("top",()=>{s.fill("top",s.Zs([["f0.2",0],["f0.2",.2],["f0.5",.26],["f0.5",0]]),...s.BLK),s.fill("top",s.Zs([["n0.1",.7],["n0.36",.9],["n0.3",1],["n0.0",.9]]),...s.GLASS)})}},extra:(s,t)=>[...t.mirrors(s,1.06,s.zf+1.14,.21,.135,"black"),{g:t.rbox(1.24,.03,.3,.014,0,1.415,s.zr+.62,.1),m:"paint"},...[-1,1].map(e=>({g:t.tube([[e*.56,1.45,s.zf+1.9],[e*.58,1.49,s.zf+2.1],[e*.58,1.49,s.zr+.1],[e*.56,1.43,s.zr+.35]],.014),m:"black"})),{g:t.rbox(.5,.05,.3,.02,0,.965,s.zf+.36,.09),m:"paint"}]},{id:"goyo",name:"SOLACE",kind:"\uBBF8\uB2C8\uBA40 \uC804\uAE30 \uC138\uB2E8",say:"\uACC4\uAE30\uD310\uB3C4 \uBC84\uD2BC\uB3C4 \uC5C6\uB2E4. \uBC14\uB78C \uC18C\uB9AC\uB9CC \uB0A8\uB294\uB2E4.",wall:"#e4e5e1",ink:"#3d4a4f",plate:"204\uD638 7788",ev:1,colors:["#e9e8e3","#aebdc4","#3e4a50","#d5b9a4","#17191b"],flake:.25,body:{L:4.7,W:1.87,H:1.44,wb:2.9,fo:.82,R:.345,tw:.24,sill:.17,roofW:1.14,shoulder:.93,noseLow:.18,tailLow:.26,noseW:.72,tailW:.8,nose:.75,tail:.6,planExp:2.2,flareF:.012,flareR:.018,crown:.045,rim:.75,top:[["n0",.56],["n0.08",.67],["n0.4",.79],["f0.2",.89],["f0.75",.965],["f1.4",.955],["r-0.2",1],["r0.5",1.03],["t-0.12",1],["t0",.9]],roof:[["f0.6",.955],["f0.95",1.13],["f1.45",1.355],["f1.95",1.438],["f2.4",1.43],["r-0.05",1.34],["r0.5",1.15],["t-0.22",1.01]],plateFy:.36,plateRy:.5},wheel:{t:"aero",n:6,w:.1,c:14474975,r:.45,m:.3},skin:{ws:"f1.5",rw:"r-0.1",roofGlass:1,flush:1,hood:"n0.34",dlo:[["f0.78",.99],["f1.4",1.27],["f1.95",1.37],["r-0.4",1.34],["r0.12",1.2],["r0.46",1.06],["r0.3",1.03],["r-0.8",.985]],pillars:["f1.98"],doors:[[["f0.72",.92],["f0.68",.55],["f0.78",.26],["f1.95",.25],["f1.98",.6],["f1.98",.98]],[["f1.98",.6],["f1.99",.26],["r-0.54",.26],["r-0.4",.56],["r-0.12",.82],["r-0.02",1]]],handles:[["f1.8",.86],["r-0.4",.875]],draw(s,t,e){e("front",()=>{s.fill("front",[[.42,.565],[.86,.6],[.86,.645],[.42,.61]],...s.GLASS,1),s.glow("front",[[.46,.588],[.82,.62]],.02,"#00ff00",0),s.fill("front",[[-.1,.19],[.62,.19],[.66,.25],[-.1,.27]],...s.BLK,0)}),e("side",()=>{s.fill("side",s.Zs([["n0.05",.61],["n0.36",.675],["n0.36",.72],["n0.05",.655]]),...s.GLASS,1),s.glow("side",s.Zs([["n0.1",.64],["n0.32",.69]]),.018,"#00ff00",0),s.glow("side",s.Zs([["t-0.36",.86],["t0",.855]]),.018,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.4,.83],[.95,.835],[.95,.88],[.4,.875]],"#2a0506",[0,.1,0],1),s.glow("back",[[.45,.853],[.94,.857]],.02,"#ff0000",0),s.fill("back",[[-.1,.26],[.7,.26],[.74,.34],[-.1,.36]],...s.BLK,0)}),e("top",()=>{s.fill("top",s.Zs([["n0.2",.5],["n0.6",.8],["n0.55",.86],["n0.16",.6]]),...s.GLASS,1),s.glow("top",s.Zs([["n0.24",.58],["n0.5",.78]]),.018,"#00ff00",0)})}},extra:(s,t)=>[...t.mirrors(s,1.03,s.zf+.98,.19,.11)]},{id:"dungji",name:"HARBOR 7",kind:"7\uC778\uC2B9 SUV",say:"\uB192\uC774 \uC549\uC544 \uBA40\uB9AC \uBCF8\uB2E4. \uBD80\uB4DC\uB7FD\uACE0 \uB4E0\uB4E0\uD558\uB2E4.",wall:"#8fa48a",ink:"#fbf6e9",plate:"312\uBB34 5512",colors:["#6f8474","#efeee9","#37474f","#8c5a3c","#1c1e20"],flake:.3,body:{L:4.92,W:1.95,H:1.75,wb:2.96,fo:.88,R:.375,tw:.25,sill:.25,roofW:1.34,shoulder:.95,noseLow:.24,tailLow:.32,noseW:.86,tailW:.9,nose:.42,tail:.3,planExp:2.9,flareF:.03,flareR:.035,crown:.055,crownR:.06,rim:.74,mid:1,top:[["n0",.82],["n0.05",.96],["n0.3",1.04],["f0.4",1.11],["f0.85",1.15],["f1.4",1.13],["r0.1",1.15],["t-0.05",1.13],["t0",1]],roof:[["f0.82",1.155],["f1.04",1.33],["f1.42",1.63],["f1.85",1.735],["r-0.4",1.75],["r0.5",1.71],["r0.8",1.62],["t-0.06",1.16]],plateFy:.5,plateRy:.86},wheel:{t:"spoke",n:5,w:.26,c:11186355,r:.3},skin:{ws:"f1.46",rw:"r0.68",trim:"chrome",clad:.1,hood:"n0.16",dlo:[["f0.9",1.18],["f1.36",1.55],["f1.8",1.665],["r-0.4",1.68],["r0.42",1.64],["r0.62",1.24],["r0.5",1.19]],pillars:["f1.98","r-0.02"],doors:[[["f0.74",1.1],["f0.7",.66],["f0.76",.36],["f1.95",.35],["f1.98",.7],["f1.98",1.17]],[["f1.98",.7],["f1.98",.36],["r-0.5",.36],["r-0.42",.7],["r-0.1",.94],["r-0.03",1.18]]],handles:[["f1.8",1.02],["r-0.34",1.03]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.62],[.5,.62],[.54,.68],[.54,.84],[.5,.88],[-.1,.88]],...s.BLK);for(let n=0;n<5;n++)for(let i=0;i<9;i++)s.line("front",[[.03+i*.06,.655+n*.048],[.05+i*.06,.655+n*.048]],.014,"#9aa0a3",[0,.25,.9]);for(let n of[.76])s.fill("front",[[.62,n-.09],[.92,n-.08],[.92,n+.11],[.62,n+.1]],...s.GLASS),s.glow("front",[[.66,n-.055],[.87,n-.05],[.87,n+.075],[.66,n+.07]],.016,"#001000",1),s.glow("front",[[.66,n-.055],[.87,n-.05],[.87,n+.075],[.66,n+.07],[.66,n-.055]],.016,"#00ff00",0),s.glow("front",[[.73,n],[.8,n+.003]],.05,"#00e000",0);s.fill("front",[[-.1,.26],[.88,.26],[.88,.4],[.6,.44],[-.1,.44]],...s.MAT)}),e("side",()=>{s.fill("side",s.Zs([["n0",.68],["n0.24",.7],["n0.24",.88],["n0",.87]]),...s.GLASS),s.fill("side",s.Zs([["t-0.2",1.08],["t0",1.08],["t0",.84],["t-0.2",.84]]),"#3a0508",[0,.1,0]),s.glow("side",s.Zs([["t-0.16",1.05],["t0",1.05]]),.014,"#ff0000",0),s.glow("side",s.Zs([["t-0.16",.87],["t0",.87]]),.014,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.62,1.08],[.97,1.08],[.97,.84],[.62,.84]],"#3a0508",[0,.1,0]),s.glow("back",[[.66,1.05],[.95,1.05],[.95,.87],[.66,.87],[.66,1.05]],.018,"#ff0000",0),s.fill("back",[[-.1,.32],[.9,.32],[.9,.48],[-.1,.5]],...s.MAT)})}},extra:(s,t)=>[...t.mirrors(s,1.24,s.zf+1.06,.225,.165),...[-1,1].map(e=>({g:t.tube([[e*.66,1.72,s.zf+1.75],[e*.67,1.785,s.zf+1.95],[e*.67,1.795,s.zr+.2],[e*.66,1.72,s.zr+.45]],.018),m:"chrome"}))]},{id:"bawi",name:"CRAGG",kind:"\uC815\uD1B5 \uC624\uD504\uB85C\uB354",say:"\uD3EC\uC7A5\uB3C4\uB85C\uAC00 \uB05D\uB098\uB294 \uACF3\uC5D0\uC11C \uC2DC\uC791\uD55C\uB2E4. \uBB35\uC9C1\uD55C \uB514\uC824.",wall:"#b5652b",ink:"#1f1a15",plate:"71\uBCF4 8008",colors:["#b8643a","#cbb98f","#4a5a43","#e6e4dc","#23262a"],flake:0,body:{L:4.46,W:1.92,H:1.92,wb:2.68,fo:.72,R:.43,tw:.29,sill:.42,roofW:1.5,shoulder:.97,noseLow:.46,tailLow:.48,noseW:.93,tailW:.95,nose:.16,tail:.12,planExp:3,flareF:.02,flareR:.02,crown:.03,crownR:.03,rim:.6,mid:1,inset:-.04,top:[["n0",1],["n0.03",1.13],["n0.12",1.17],["f0.8",1.215],["f1.1",1.2],["r0",1.2],["t-0.02",1.2],["t0",1.1]],roof:[["f0.74",1.225],["f0.8",1.36],["f1.0",1.82],["f1.16",1.9],["r-0.4",1.92],["r0.5",1.9],["t-0.12",1.86],["t-0.02",1.22]],plateFy:.62,plateRy:.62},wheel:{t:"disc",n:8,w:.08,c:2763564,r:.5,m:.6},skin:{ws:"f1.02",rw:"t-0.13",trim:"black",clad:.09,hood:"n0.08",roofCol:["#ece8dc",[0,.4,0]],dlo:[["f0.92",1.24],["f1.06",1.76],["f1.2",1.82],["r0.62",1.82],["t-0.12",1.8],["t-0.12",1.26]],pillars:["f1.82","r-0.0"],doors:[[["f0.72",1.16],["f0.72",.6],["f0.8",.5],["f1.78",.5],["f1.82",.6],["f1.82",1.24]],[["f1.82",.6],["f1.86",.5],["r-0.52",.5],["r-0.44",.8],["r-0.06",1],["r-0.0",1.24]]],handles:[["f1.68",1.08],["r-0.2",1.08]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.8],[.9,.8],[.9,1.06],[-.1,1.06]],...s.MAT);for(let n of[.87,.93,.99])s.line("front",[[-.1,n],[.52,n]],.022,"#fff",[1,.5,0]);s.fill("front",[[.6,.83],[.86,.83],[.86,1.03],[.6,1.03]],...s.GLASS),s.glow("front",[[.63,.86],[.83,1]],.026,"#00ff00",0),s.glow("front",[[.83,.86],[.63,1]],.026,"#00ff00",0),s.fill("front",[[-.1,.46],[1,.46],[1,.72],[-.1,.74]],...s.MAT)}),e("side",()=>{s.line("side",s.Zs([["f0.5",1.12],["t-0.1",1.12]]),.012,"rgba(0,0,0,.35)"),s.fill("side",s.Zs([["f0.46",.94],["f0.66",.94],["f0.66",1.08],["f0.46",1.08]]),...s.MAT),s.glow("side",s.Zs([["t-0.08",1],["t-0.02",.88]]),.03,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.76,.82],[.93,.82],[.93,1.08],[.76,1.08]],"#3a0508",[0,.1,0]),s.glow("back",[[.79,.85],[.9,1.05]],.026,"#ff0000",0),s.glow("back",[[.9,.85],[.79,1.05]],.026,"#ff0000",0),s.fill("back",[[-.1,.48],[1,.48],[1,.72],[-.1,.72]],...s.MAT)}),e("top",()=>{s.fill("top",s.Zs([["f0.1",.1],["f0.1",.42],["f0.62",.42],["f0.62",.1]]),...s.MAT)})}},extra:(s,t)=>{let e=[...t.mirrors(s,1.36,s.zf+.98,.2,.2,"black",.03)],n=1.99,i=s.zf+1.2,r=s.zT-.16;for(let o of[-1,1])e.push({g:t.tube([[o*.68,n,i],[o*.68,n,(i+r)/2],[o*.68,n,r]],.018),m:"black"});for(let o=0;o<6;o++)e.push({g:t.rbox(1.36,.022,.05,.01,0,n,i+(r-i)*o/5),m:"black"});e.push({g:t.rbox(1.2,.075,.07,.02,0,2.03,i-.05),m:"black"});for(let o=0;o<6;o++)e.push({g:t.rbox(.15,.05,.02,.01,-.475+o*.19,2.03,i-.085),m:"chrome"});return e.push({g:t.rbox(1.86,.16,.16,.03,0,.6,s.zN-.03),m:"black"}),e.push({g:t.tube([[-.36,.6,s.zN-.12],[-.36,.98,s.zN-.1],[.36,.98,s.zN-.1],[.36,.6,s.zN-.12]],.024,30),m:"black"}),e}},{id:"beom",name:"RAGNA X10",kind:"V10 \uC288\uD37C\uCE74",say:"8,800 \uD68C\uC804\uAE4C\uC9C0 \uC62C\uB77C\uAC00\uB294 \uC790\uC5F0\uD761\uAE30 10\uAE30\uD1B5.",wall:"#17130f",ink:"#f08a12",plate:"01\uD638 1010",colors:["#e07b0c","#efece4","#2c3a2e","#111214","#a11621"],flake:.25,body:{L:4.58,W:2.03,H:1.15,wb:2.68,fo:1.02,R:.355,tw:.31,sill:.13,roofW:.98,shoulder:.9,noseLow:.12,tailLow:.26,noseW:.8,tailW:.93,nose:.6,tail:.18,fendF:.055,fendR:.06,flareF:.03,flareR:.05,wasp:.94,crown:0,crownR:.03,rim:.78,gb:.9,top:[["n0",.3],["n0.06",.4],["n0.5",.56],["f0.0",.68],["f0.4",.77],["f0.9",.8],["r-0.6",.86],["r0.1",.9],["t-0.1",.86],["t0",.78]],roof:[["f0.24",.73],["f0.6",.89],["f1.12",1.1],["f1.5",1.146],["f1.85",1.12],["r-0.2",1.02],["r0.3",.94],["t-0.24",.89]],plateFy:.22,plateRy:.36},wheel:{t:"twin",n:5,w:.12,c:1842463,cal:15763986,r:.3},skin:{ws:"f1.16",rw:"f1.9",noRear:1,trim:"black",hood:"n0.3",dlo:[["f0.56",.83],["f1.08",1.04],["f1.5",1.085],["f1.86",1.05],["r-0.34",.92],["f1.7",.875]],pillars:[],doors:[[["f0.5",.78],["f0.52",.45],["f0.66",.2],["f1.7",.2],["f1.86",.5],["f1.8",.87]]],handles:[],draw(s,t,e){e("front",()=>{s.fill("front",[[.4,.13],[.95,.15],[.98,.36],[.62,.27]],...s.BLK),s.fill("front",[[-.1,.13],[.34,.13],[.3,.2],[-.1,.2]],...s.BLK);for(let n=0;n<3;n++)s.glow("front",[[.62+n*.1,.4+n*.03],[.74+n*.09,.39+n*.035]],.013,"#00ff00",0)}),e("side",()=>{s.fill("side",s.Zs([["f1.62",.3],["f1.72",.82],["r-0.36",.86],["r-0.44",.55],["r-0.6",.3]]),...s.BLK),s.slats("side",s.Zs([["f1.62",.3],["f1.72",.82],["r-0.36",.86],["r-0.44",.55],["r-0.6",.3]]),0,7,"d","rgba(255,255,255,.12)");for(let n=0;n<6;n++){let i=.62+n*.17;s.fill("side",s.Zs([[`f${i}`,.16],[`f${i+.06}`,.16],[`f${i+.14}`,.33-n%2*.05],[`f${i+.05}`,.27]]),...s.BLK)}s.fill("side",s.Zs([["n0.36",.46],["n0.86",.64],["n0.8",.55],["n0.45",.41]]),...s.GLASS);for(let n=0;n<3;n++)s.glow("side",s.Zs([[`n${.42+n*.12}`,.445+n*.03],[`n${.5+n*.12}`,.51+n*.035]]),.014,"#00ff00",0);s.fill("side",s.Zs([["r0.48",.2],["t0",.24],["t0",.5],["r0.52",.42]]),...s.BLK),s.glow("side",s.Zs([["t-0.2",.76],["t0",.74]]),.014,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.26],[1,.26],[1,.72],[-.1,.76]],...s.BLK),s.slats("back",[[-.1,.5],[1,.5],[1,.7],[-.1,.7]],0,7,"h","rgba(255,255,255,.12)");for(let n=0;n<3;n++)s.glow("back",[[.55+n*.13,.69],[.66+n*.12,.6]],.02,"#ff0000",0);for(let n of[.1,.24])s.line("back",[[n,.55],[n+.001,.55]],.13,"#8d7b5c",[0,.25,1]),s.line("back",[[n,.55],[n+.001,.55]],.1,"#030303",[0,.9,0])}),e("top",()=>{s.fill("top",s.Zs([["f1.92",-.1],["f1.92",.34],["t-0.22",.46],["t-0.22",-.1]]),...s.BLK);for(let n=0;n<5;n++)s.fill("top",s.Zs([[`f${2+n*.26}`,0],[`f${2.12+n*.26}`,0],[`f${2.26+n*.26}`,.38],[`f${2.12+n*.26}`,.38]]),"#fff",[1,.4,0]);s.fill("top",s.Zs([["n0.34",.56],["n0.9",.8],["n0.8",.9],["n0.34",.78]]),...s.GLASS);for(let n=0;n<3;n++)s.glow("top",s.Zs([[`n${.42+n*.14}`,.66+n*.05],[`n${.5+n*.14}`,.8+n*.03]]),.016,"#00ff00",0);s.fill("top",s.Zs([["f0.12",.12],["f-0.3",.2],["f-0.3",.5],["f0.1",.42]]),...s.BLK)})}},extra:(s,t)=>[...t.mirrors(s,.93,s.zf+.7,.19,.1,"black",.08),{g:t.rbox(1.7,.022,.26,.01,0,1.08,s.zT-.14,.12),m:"black"},...[-1,1].map(e=>({g:t.rbox(.025,.22,.2,.01,e*.6,.97,s.zT-.16,.2),m:"black"})),{g:t.rbox(1.76,.02,.2,.008,0,.115,s.zN+.12),m:"black"}]},{id:"dokkaebi",name:"GLITCH",kind:"\uACE0\uC131\uB2A5 \uC804\uAE30 \uD574\uCE58\uBC31",say:"\uC804\uAE30\uCC28\uC778\uB370 \uC5D4\uC9C4 \uC18C\uB9AC\uC640 \uBCC0\uC18D \uCDA9\uACA9\uAE4C\uC9C0 \uD749\uB0B4 \uB0B8\uB2E4.",wall:"#2433d6",ink:"#c8ff3e",plate:"66\uD5C8 0666",ev:1,colors:["#2b49e0","#c8ff3e","#f0f0ee","#121318","#d13c8c"],flake:.4,body:{L:4.36,W:1.92,H:1.5,wb:2.76,fo:.78,R:.36,tw:.27,sill:.18,roofW:1.2,shoulder:.93,noseLow:.16,tailLow:.25,noseW:.86,tailW:.92,nose:.4,tail:.24,fendF:.03,fendR:.05,flareF:.07,flareR:.09,wasp:.95,crown:.04,rim:.74,mid:1,top:[["n0",.68],["n0.05",.79],["n0.24",.87],["f0.3",.945],["f0.8",.99],["f1.3",.985],["r-0.1",1.04],["r0.4",1.06],["t-0.06",1.03],["t0",.92]],roof:[["f0.7",.995],["f1.0",1.18],["f1.4",1.41],["f1.85",1.49],["r-0.4",1.475],["r0.22",1.4],["r0.5",1.27],["t-0.12",1.06]],plateFy:.4,plateRy:.5},wheel:{t:"taper",n:5,w:.2,c:1381914,cal:13172542,r:.35,m:.7},skin:{ws:"f1.44",rw:"r0.2",trim:"black",roofCol:["#101114",[0,.2,.1]],flush:1,hood:"n0.16",dlo:[["f0.82",1.02],["f1.36",1.33],["f1.8",1.42],["r-0.4",1.405],["r0.14",1.26],["r0.06",1.12],["r-0.6",1.05]],pillars:["f1.9"],doors:[[["f0.72",.95],["f0.68",.55],["f0.76",.28],["f1.86",.27],["f1.9",.6],["f1.9",1.04]],[["f1.9",.6],["f1.92",.28],["r-0.52",.28],["r-0.42",.6],["r-0.14",.9],["r-0.1",1.08]]],handles:[["f1.72",.9],["r-0.36",.92]],draw(s,t,e){let n=(i,r,o,a,c,l)=>{let h=[];for(let u=0;u<=28;u++){let d=u/28*6.283;h.push([r+Math.cos(d)*a,o+Math.sin(d)*a])}s.glow(i,h,c,l,0)};e("front",()=>{s.fill("front",[[-.1,.62],[.95,.66],[.95,.83],[-.1,.77]],...s.BLK),n("front",.7,.735,.066,.015,"#00ff00"),s.glow("front",[[.7,.7],[.675,.735],[.7,.78],[.722,.735]],0,"#00c000",1,1);for(let i=0;i<6;i++)s.glow("front",[[.05+i*.09,.69],[.07+i*.09,.725]],.01,"#006000",0);s.fill("front",[[-.1,.18],[.6,.18],[.8,.26],[.84,.48],[.7,.44],[.56,.34],[-.1,.34]],...s.BLK),s.line("front",[[-.1,.17],[.86,.17]],.02,"#c8ff3e",[0,.4,0])}),e("side",()=>{s.fill("side",s.Zs([["n0",.83],["n0.36",.83],["n0.3",.7],["n0",.66]]),...s.BLK),s.glow("side",s.Zs([["n0.06",.76],["n0.24",.775]]),.014,"#00ff00",0),s.line("side",s.Zs([["f0.44",.235],["r-0.44",.235]]),.02,"#c8ff3e",[0,.4,0]),s.fill("side",s.Zs([["t-0.24",.99],["t0",.99],["t0",.82],["t-0.2",.82]]),...s.BLK),s.glow("side",s.Zs([["t-0.18",.905],["t0",.905]]),.018,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.8],[.97,.8],[.97,.99],[-.1,.96]],...s.BLK),n("back",.72,.89,.062,.017,"#ff0000"),s.glow("back",[[.72,.85],[.69,.885],[.72,.93],[.745,.885]],0,"#c00000",1,1);for(let i=0;i<5;i++)s.glow("back",[[.05+i*.1,.87],[.07+i*.1,.9]],.01,"#a00000",0);s.fill("back",[[-.1,.25],[.9,.25],[.92,.42],[-.1,.42]],...s.BLK),s.line("back",[[-.1,.24],[.86,.24]],.02,"#c8ff3e",[0,.4,0])}),e("top",()=>{s.fill("top",s.Zs([["f0.1",.2],["f0.5",.24],["f0.46",.42],["f0.14",.34]]),...s.BLK)})}},extra:(s,t)=>{let e=[...t.mirrors(s,1.06,s.zf+1,.2,.125,"black")];for(let n of[-1,1])e.push({g:t.tube([[n*.4,1.4,s.zr+.3],[n*.48,1.47,s.zr+.44],[n*.54,1.53,s.zr+.58]],.03,16,10),m:"black"});return e.push({g:t.rbox(1.24,.028,.3,.012,0,1.43,s.zr+.4,.14),m:"black"}),e}},{id:"mulgyeol",name:"UNDINE",kind:"\uC804\uAE30 \uADF8\uB79C\uB4DC \uD22C\uC5B4\uB7EC",say:"\uD398\uB2EC \uD558\uB098\uB85C \uAC00\uACE0 \uC120\uB2E4. \uBA40\uB9AC \uAC08\uC218\uB85D \uD3B8\uD558\uB2E4.",wall:"#2d6c78",ink:"#e9f3ea",plate:"129\uD558 3030",ev:1,colors:["#7fb5ae","#e8e6de","#25424a","#c88f73","#1a1d1f"],flake:.45,body:{L:4.76,W:1.93,H:1.55,wb:2.92,fo:.84,R:.375,tw:.25,sill:.21,roofW:1.18,shoulder:.92,noseLow:.2,tailLow:.3,noseW:.78,tailW:.84,nose:.6,tail:.5,fendF:.03,fendR:.045,flareF:.035,flareR:.05,wasp:.96,crown:.04,rim:.76,top:[["n0",.62],["n0.08",.75],["n0.4",.88],["f0.1",.97],["f0.7",1.03],["f1.5",.985],["r-0.6",1],["r0.1",1.075],["r0.6",1.07],["t-0.1",1.01],["t0",.9]],roof:[["f0.6",1.03],["f0.92",1.2],["f1.4",1.44],["f1.85",1.54],["f2.3",1.545],["r0.0",1.43],["r0.5",1.25],["t-0.22",1.06]],plateFy:.4,plateRy:.54},wheel:{t:"turbine",n:7,w:.2,c:11844539,r:.3},skin:{ws:"f1.46",rw:"r-0.02",roofGlass:1,flush:1,hood:"n0.28",dlo:[["f0.8",1.05],["f1.36",1.36],["f1.85",1.475],["r-0.4",1.445],["r0.1",1.29],["r0.36",1.13],["r0.2",1.1],["r-0.6",1.03],["f1.6",1.015]],pillars:["f1.98"],doors:[[["f0.72",.98],["f0.68",.6],["f0.78",.31],["f1.95",.3],["f1.98",.6],["f1.98",1.02]],[["f1.98",.6],["f1.99",.31],["r-0.52",.31],["r-0.4",.6],["r-0.14",.88],["r-0.04",1.05]]],handles:[["f1.8",.92],["r-0.36",.93]],draw(s,t,e){let n=(i,r,o,a,c,l=0,h=40)=>{let u=[];for(let d=0;d<=h;d++){let f=d/h;u.push([i+(r-i)*f,o+Math.sin(f*c*6.283+l)*a])}return u};e("front",()=>{s.fill("front",[[0,.6],[.9,.66],[.92,.735],[0,.67]],...s.GLASS,1),s.glow("front",n(.02,.9,.665,.018,1.5).map(([i,r],o)=>[i,r+i*.035]),.013,"#00ff00",0),s.fill("front",[[-.1,.21],[.7,.21],[.78,.28],[.6,.33],[-.1,.33]],...s.BLK,0)}),e("side",()=>{let i=n(t.zf+.42,t.zr-.42,.4,.035,1);s.fill("side",[[t.zf+.42,.1],...i,[t.zr-.42,.1]],"#1b2426",[0,.4,.1]),s.fill("side",s.Zs([["n0.05",.7],["n0.5",.81],["n0.5",.86],["n0.05",.76]]),...s.GLASS,1),s.glow("side",n(t.zN+.06,t.zN+.48,.73,.01,1).map(([r,o])=>[r,o+(r-t.zN)*.2]),.012,"#00ff00",0),s.glow("side",n(t.zT-.5,t.zT,.9,.012,1),.014,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.84],[.98,.86],[.98,.945],[-.1,.92]],...s.GLASS,0),s.glow("back",n(0,.98,.892,.02,1.5),.016,"#ff0000",0),s.fill("back",[[-.1,.3],[.8,.3],[.84,.42],[-.1,.42]],...s.BLK)}),e("top",()=>{s.fill("top",s.Zs([["n0.24",.56],["n0.75",.84],["n0.68",.9],["n0.2",.66]]),...s.GLASS,1),s.glow("top",s.Zs([["n0.28",.62],["n0.5",.77],["n0.68",.85]]),.013,"#00ff00",0,1)})}},extra:(s,t)=>[...t.mirrors(s,1.1,s.zf+1,.2,.12)]},{id:"baram",name:"WISP",kind:"\uACBD\uB7C9 \uB85C\uB4DC\uC2A4\uD130",say:"990 kg. \uC9C0\uBD95\uC744 \uC5F4\uACE0 \uC190\uC73C\uB85C \uBCC0\uC18D\uD55C\uB2E4. 4\uAE30\uD1B5 \uC218\uB3D9.",wall:"#a9cfe4",ink:"#b3202a",plate:"46\uB9C8 1989",colors:["#b3202a","#9cc3d6","#f1ecdf","#1f3a2e","#15171a"],flake:0,body:{L:3.96,W:1.73,H:1.21,wb:2.32,fo:.76,R:.31,tw:.2,sill:.17,roofW:1,shoulder:.9,noseLow:.17,tailLow:.28,noseW:.72,tailW:.76,nose:.6,tail:.55,planExp:2.1,fendF:.045,fendR:.05,flareF:.02,flareR:.03,wasp:.96,crown:.045,rim:.7,top:[["n0",.46],["n0.07",.58],["n0.35",.7],["f0.1",.79],["f0.7",.865],["f1.1",.85],["r-0.4",.86],["r0.1",.9],["r0.5",.86],["t-0.1",.77],["t0",.68]],roof:[["f0.72",.87],["f1.1",1.18],["f1.2",1.21],["r0.02",.9]],plateFy:.3,plateRy:.42},wheel:{t:"spoke",n:8,w:.12,c:13817043,r:.3,deep:.6},skin:{open:1,ws:"f1.1",rw:"r-0.1",hood:"n0.3",dlo:null,doors:[[["f0.72",.84],["f0.68",.5],["f0.78",.24],["r-0.62",.24],["r-0.46",.5],["r-0.44",.88]]],handles:[["r-0.6",.78]],trim:"chrome",draw(s,t,e){let n=(i,r,o,a,c,l,h)=>{let u=[];for(let d=0;d<24;d++){let f=d/24*6.283,p=Math.cos(f)*a,m=Math.sin(f)*c;u.push([r+p*Math.cos(l)-m*Math.sin(l),o+p*Math.sin(l)+m*Math.cos(l)])}h(u)};e("front",()=>{s.fill("front",[[-.1,.24],[.26,.24],[.4,.3],[.36,.42],[-.1,.44]],...s.BLK,1),s.line("front",[[-.1,.335],[.37,.335]],.012,...s.CHR),n("front",.66,.56,.115,.066,.3,i=>{s.fill("front",i,...s.GLASS)}),n("front",.66,.56,.062,.046,.3,i=>s.glow("front",i,0,"#00ff00",1)),s.fill("front",[[.52,.22],[.72,.24],[.72,.31],[.54,.29]],...s.BLK,1)}),e("side",()=>{n("side",t.zN+.3,.6,.14,.05,.35,i=>s.fill("side",i,...s.GLASS)),s.line("side",s.Zs([["f0.44",.6],["f0.64",.64]]),.03,...s.BLK),n("side",t.zT-.14,.66,.05,.045,0,i=>s.glow("side",i,0,"#ff0000",1))}),e("back",()=>{n("back",.62,.66,.062,.05,0,i=>{s.fill("back",i,"#3a0508",[0,.1,0]),s.glow("back",i,0,"#ff0000",1)}),n("back",.46,.655,.045,.042,0,i=>{s.fill("back",i,"#3a0508",[0,.1,0]),s.glow("back",i,0,"#900000",1)}),s.fill("back",[[-.1,.28],[.6,.28],[.62,.33],[-.1,.34]],...s.BLK),s.line("back",[[.4,.31],[.401,.31]],.09,...s.CHR),s.line("back",[[.4,.31],[.401,.31]],.065,"#050505",[0,.9,0])}),e("top",()=>{n("top",t.zN+.42,.66,.15,.07,.6,i=>s.fill("top",i,...s.GLASS)),n("top",t.zN+.42,.66,.08,.045,.6,i=>s.glow("top",i,0,"#00ff00",1))})}},extra:(s,t)=>{let e=s.zf+.76,n=.66;return[...t.mirrors(s,.93,s.zf+.92,.15,.1,"chrome"),{g:t.tube([[-n,.87,e],[-n+.05,1.12,e+.27],[-n+.12,1.2,e+.36],[0,1.215,e+.36],[n-.12,1.2,e+.36],[n-.05,1.12,e+.27],[n,.87,e]],.017,60),m:"chrome"},...[-1,1].map(i=>({g:t.tube([[i*.34-.18,.86,s.zr-.14],[i*.34-.16,1.06,s.zr-.16],[i*.34,1.12,s.zr-.17],[i*.34+.16,1.06,s.zr-.16],[i*.34+.18,.86,s.zr-.14]],.022,30),m:"chrome"}))]}}];var Yn=(s,t,e=28)=>new Wt(s,s,t,e).rotateX(Math.PI/2),ie=(s,t,e,n,i,r=0)=>s.rbox(t,e,.003,.0012,n,i,0,0,0,r),cc={yuseong:{ey:1.115,ez:.36,top:"#23292a",low:"#2c3536",trim:{t:"carbon",c:0,k:9},acc:"#ff6a3d",amb:"#ff6a3d",roof:"#33383a",seat:"#8d3a22",sleeve:"#20282b",metal:"#8d9294",glassRoof:1,dash:{crest:-.262,edgeY:-.33,trimH:.05,hood:.018,hoodW:.24,tilt:.03,drop:.03,wave:.012,wavePh:1.2},vents:[{x:.36,w:.42,h:.018,n:1,y:-.012},{x:.86,w:.26,h:.018,n:1,y:-.012},{x:-.31,w:.16,h:.018,n:1,y:-.012}],cluster:{t:"panel",style:"comet",w:.4,h:.112,curve:.035,z:-.79,y:-.3},screen:{w:.29,h:.115,x:.4,y:-.385,z:-.66,r:.03,rx:-.3,col:{line:"#ff7a4a",bg:"#07100f"}},wheel:{t:3,R:.178,g:.0172,flat:.82,y:-.34,z:-.5,tilt:.33,split:1,mark:1},gear:"stub",console:{y:-.5,rise:.06,w:.23},mark:s=>[Yn(.006,.004).translate(.014,.004,0),...[0,1,2].map(t=>ie(s,.03-t*.006,.0022,-.006-t*.002,.009-t*.005,.12))]},solgae:{ey:1.175,ez:.42,top:"#26282b",low:"#4c1a20",trim:{t:"alu",c:"#8c9093",k:2},acc:"#c23a3f",amb:"#ff3b2f",roof:"#3a3d42",seat:"#5a1a20",sleeve:"#a9a8a4",dash:{hood:.05,hoodW:.2,hoodP:5,tilt:.09,trimH:.07},vents:[{x:.3,w:.13,h:.05,n:5},{x:.44,w:.13,h:.05,n:5},{x:-.33,w:.13,h:.05,n:5},{x:1.02,w:.15,h:.05,n:5}],cluster:{t:"dials",w:.32,h:.13,ink:"#f4efe4",needle:"#ff3a24",face:"#0c0c0d",face1:"#1a1b1d",dials:[{x:-.093,y:.002,r:.057,src:"spd",max:280,major:7,minor:4,div:1,fs:.155,label:"km/h"},{x:.093,y:.002,r:.057,src:"rpm",max:8e3,major:8,div:1e3,redFrom:7e3,label:"\xD71000"}],lcd:{w:.052,h:.088,y:0}},screen:{w:.24,h:.125,x:.39,y:-.272,z:-.685,ry:-.3,col:{line:"#ff5b4a",bg:"#121214"}},wheel:{t:3,R:.18,g:.0182,mark:0,split:1},paddle:"black",gear:"lever",console:{x:0},mark:s=>[ie(s,.03,.005,-.012,.004,.45),ie(s,.03,.005,.012,.004,-.45),ie(s,.012,.004,0,-.006)]},gureum:{ey:1.235,ez:.52,top:"#2a3340",low:"#a3947a",trim:{t:"wood",c:"#6a4426",dark:"#26140a",k:1.3,open:1.4,r:.5},acc:"#c8b08a",amb:"#ffd9a0",roof:"#b8ad98",seat:"#a89a80",topT:"leather",sleeve:"#2b3340",metal:"#cfc4ae",dash:{crest:-.265,edgeY:-.32,trimH:.135,hood:.028,hoodW:.25,tilt:0,drop:0,lowY:-.62},vents:[{x:.24,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:.54,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:-.36,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:1.1,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"}],cluster:{t:"dials",w:.36,h:.13,ink:"#2b2620",needle:"#8c2f1c",face:"#efe6d2",face1:"#faf4e6",bg:"#20262e",red:"#8c2f1c",ringM:"metal",rim:.06,dials:[{x:-.108,y:0,r:.056,src:"spd",max:260,major:13,minor:2,skip:2,fs:.15,weight:500},{x:.108,y:0,r:.056,src:"rpm",max:7e3,major:7,minor:2,div:1e3,weight:500,redFrom:6200}],lcd:{w:.075,h:.092,bg:"#20262e",ink:"#f3e8cf"}},screen:{w:.215,h:.115,x:.39,y:-.418,z:-.672,rx:-.12,ry:-.06,r:.006,col:{line:"#e9c488",bg:"#1a212a"}},wheel:{t:2,R:.192,g:.0155,col:"#a99c84",hub:"#a99c84",bump:0,y:-.35,tilt:.45},gear:"knob",console:{w:.28,rise:.12,y:-.56},mark:s=>[Yn(.009,.003).translate(-.007,0,0),Yn(.011,.003).translate(.006,.003,0),ie(s,.034,.004,0,-.008)],extra:({add:s,KIT:t,prof:e,E:n,face:i})=>{let r=i(n.x+.39,0,0),o=new Ze(.021,.003,10,30);o.translate(r[0],r[1]+.004,r[2]+.01),s("metal",o);let a=Yn(.02,.006);a.translate(r[0],r[1]+.004,r[2]+.008),s("seat",a),s("black",t.rbox(.0018,.013,.002,8e-4,r[0],r[1]+.009,r[2]+.013),t.rbox(.011,.0018,.002,8e-4,r[0]+.004,r[1]+.004,r[2]+.013))}},dambi:{ey:1.045,ez:.38,top:"#2a2824",low:"#4b3a22",trim:{t:"cloth",c:"#7a6428",k:9},acc:"#d39a13",roof:"#35332f",seat:"#6b5524",seatT:"cloth",sleeve:"#7b2d20",metal:"#c5b48a",dash:{crest:-.25,edgeY:-.285,trimH:.085,hood:.045,hoodW:.17,hoodP:2.4,tilt:0,crestZ:-.9,edgeZ:-.69},vents:[{t:"round",x:.27,r:.032},{t:"round",x:.43,r:.032},{t:"round",x:-.29,r:.032},{t:"round",x:.98,r:.032}],cluster:{t:"dials",w:.33,h:.16,y:-.312,ink:"#f6e6a8",needle:"#fff1c4",face:"#121110",face1:"#1d1b18",ringM:"metal",dials:[{x:0,y:.004,r:.07,src:"rpm",max:9e3,major:9,div:1e3,redFrom:8400,fs:.16,skip:1},{x:-.116,y:-.012,r:.043,src:"spd",max:320,major:8,minor:2,skip:2,fs:.2},{x:.116,y:-.012,r:.043,src:"fuel",max:100,major:4,minor:2,fs:.2,label:"\uAE30\uB984",ly:.45}],lcd:{w:.034,h:.036,y:-.034,bg:"#121110",ink:"#f6e6a8"}},wheel:{t:3,R:.176,g:.0175,y:-.33,z:-.5,tilt:.36,mark:1},paddle:"black",gear:"lever",console:{w:.17,y:-.56,rise:.05},rear:{w:.2,h:.05},mark:s=>[ie(s,.026,.004,0,.006),ie(s,.018,.004,.004,0),ie(s,.01,.004,.008,-.006)]},salk:{ey:1.215,ez:.42,top:"#282b25",low:"#34382e",trim:{t:"alu",c:"#5d6350",k:2},acc:"#cfe36a",amb:"#cfe36a",roof:"#3a3d34",seat:"#3a4030",seatT:"cloth",sleeve:"#9a9586",dash:{hood:.036,hoodW:.23,hoodP:8,trimH:.06,tilt:.05,edgeY:-.31,lowY:-.58},vents:[{x:.29,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:.46,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:-.33,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:.98,w:.16,h:.044,n:7,dir:"v",slant:.35}],cluster:{t:"panel",style:"wideDial",w:.33,h:.13,curve:.004},screen:{w:.235,h:.135,x:.39,y:-.268,z:-.69,ry:-.24,r:.006,col:{line:"#cfe36a",bg:"#11140e"}},wheel:{t:3,R:.18,g:.0178,flat:.86,split:1,mark:1},paddle:"black",gear:"stub",console:{y:-.55},mark:s=>[0,1,2].map(t=>ie(s,.004,.026-t*.004,-.01+t*.01,0,-.3)),extra:({add:s,KIT:t,E:e})=>{s("black",t.rbox(.05,.05,.04,.02,e.x-.36,e.y-.15,e.z-.76,0,.5));let n=new Ze(.023,.003,8,26);n.rotateY(.5),n.translate(e.x-.35,e.y-.15,e.z-.738),s("metal",n)}},goyo:{ey:1.2,ez:.44,top:"#8d928d",low:"#a5a79f",topT:"cloth",trim:{t:"wood",c:"#c9b28c",dark:"#8b7350",k:1.2,open:.7,r:.7},acc:"#aab4b4",roof:"#b9b9b2",seat:"#a7a8a1",stitch:0,sleeve:"#968c79",metal:"#c4c8c8",glassRoof:1,line:"low",dash:{crest:-.29,edgeY:-.33,trimH:.07,hood:0,tilt:0,drop:0,crestZ:-.95},vents:[{car:1,x:0,w:1.36,h:.01,n:1,y:-.026}],cluster:{t:"strip"},wheel:{t:"one",R:.18,g:.0172,col:"#8b8f8b",hub:"#a3a59f",sq:2.7,bump:0,y:-.355,stitch:0,markM:"metal"},console:{low:1,y:-.68,rise:.02,w:.2},mark:s=>[ie(s,.03,.003,0,0)]},dungji:{ey:1.49,ez:.36,top:"#3f4a47",low:"#8f8579",topT:"cloth",lowT:"cloth",trim:{t:"wood",c:"#c39a68",dark:"#6b4826",k:1.4,r:.6},acc:"#e6dcc4",amb:"#fff0cf",roof:"#aaa497",seat:"#a89c8e",seatT:"cloth",sleeve:"#7d8f7a",dash:{crest:-.29,edgeY:-.33,trimH:.07,hood:.03,hoodW:.2,drop:0,tilt:0,crestZ:-.98,lowY:-.62},vents:[{x:.28,w:.12,h:.05,n:4,frame:"metal"},{x:.45,w:.12,h:.05,n:4,frame:"metal"},{x:-.35,w:.12,h:.05,n:4,frame:"metal"},{x:1.06,w:.14,h:.05,n:4,frame:"metal"}],cluster:{t:"panel",style:"calm",w:.27,h:.118,curve:0,cy:-.322},screen:{w:.23,h:.2,x:.4,y:-.325,z:-.675,r:.03,back:"trim",col:{line:"#8fc98a",bg:"#18211f"}},wheel:{t:3,R:.188,g:.0165,col:"#4a4f4c",hub:"#8f8579",y:-.37,z:-.5,tilt:.52},gear:"knob",console:{y:-.66,w:.26,rise:.05},rear:{w:.25,h:.066},mark:s=>[new Ze(.012,.0022,8,24,Math.PI).rotateZ(Math.PI),Yn(.004,.004).translate(-.004,-.003,0),Yn(.004,.004).translate(.005,-.003,0)]},bawi:{ey:1.665,ez:.2,top:"#26231f",low:"#3a352e",trim:{t:"paint",c:"#b8643a",k:2},acc:"#d9a066",roof:"#a09b8f",seat:"#7b6a50",seatT:"cloth",sleeve:"#8a4a2a",metal:"#6f7376",pil:.8,dash:{crest:-.27,edgeY:-.285,trimH:.15,crestZ:-.8,edgeZ:-.7,faceZ:-.69,hood:.012,hoodW:.2,hoodP:8,tilt:0,drop:0,lowY:-.6,lowZ:-.68},vents:[{t:"round",x:.25,r:.04,n:4,m:"black"},{t:"round",x:.53,r:.04,n:4,m:"black"},{t:"round",x:-.33,r:.036,n:4,m:"black"},{t:"round",x:1.08,r:.04,n:4,m:"black"}],cluster:{t:"dials",w:.31,h:.13,cy:-.362,z:-.61,ink:"#2a241c",needle:"#c2481c",face:"#e6dcc4",face1:"#f0e8d5",ringM:"black",rim:.09,dials:[{x:-.088,y:0,r:.053,src:"spd",max:200,major:10,minor:2,skip:2,fs:.19,weight:700},{x:.088,y:0,r:.053,src:"rpm",max:5e3,major:5,minor:4,div:1e3,redFrom:4300,fs:.22,weight:700}],lcd:{w:.05,h:.08,bg:"#15130f",ink:"#ffb347"}},screen:{w:.17,h:.12,x:.39,y:-.375,z:-.673,rx:-.03,ry:0,r:.004,col:{line:"#ffb347",bg:"#17130e"}},wheel:{t:3,R:.197,g:.0185,y:-.375,z:-.47,tilt:.55,col:"#1c1b19"},gear:"stick",console:{y:-.72,w:.22,rise:.03},mark:s=>[ie(s,.03,.016,0,-.002),ie(s,.016,.01,-.002,.009)],extra:({add:s,KIT:t,E:e,d:n})=>{let i=e.z-.63,r=e.y-.36;s("low",t.tube([[e.x+.72,r,i-.05],[e.x+.74,r,i],[e.x+.9,r,i+.005],[e.x+.98,r,i],[e.x+1,r,i-.05]],.015,24,10));for(let a of[.16,.62,.68,1.16])for(let c of[.02,-.105]){let l=Yn(.0065,.008,6);l.translate(e.x+a,e.y-.335+c-.005,e.z-.7),s("metal",l)}let o=new sn(.03,20,14);o.translate(e.x+.38,e.y-.245,e.z-.8),s("gloss",o),s("black",t.rbox(.07,.02,.05,.008,e.x+.38,e.y-.272,e.z-.8))}},beom:{ey:.935,ez:.2,ex:.34,top:"#25211c",low:"#2f2a24",trim:{t:"carbon",c:0,k:9},acc:"#f08a12",amb:"#ff8a1c",roof:"#2a251f",seat:"#241f1a",sleeve:"#121212",metal:"#8a7a5e",pil:1.15,dash:{crest:-.235,edgeY:-.29,trimH:.055,hood:.026,hoodW:.19,hoodP:6,tilt:.06,drop:.05,crestZ:-.86,edgeZ:-.66,faceZ:-.65,lowZ:-.52,lowY:-.5},vents:[{x:.24,w:.11,h:.036,n:5,dir:"v",slant:-.6},{x:.42,w:.11,h:.036,n:5,dir:"v",slant:-.6},{x:-.3,w:.11,h:.036,n:5,dir:"v",slant:.6},{x:.86,w:.14,h:.036,n:6,dir:"v",slant:-.6}],cluster:{t:"panel",style:"tiger",w:.3,h:.11,curve:.004,z:-.76,y:-.288},wheel:{t:"V",R:.17,g:.0188,flat:.72,flatT:.9,y:-.315,z:-.46,tilt:.24,mark:1},paddle:"trim",gear:0,console:{y:-.4,rise:-.06,w:.26,z0:-.62},rear:{w:.18,h:.045},mark:s=>[ie(s,.004,.022,-.009,0,-.35),ie(s,.004,.028,0,0,0),ie(s,.004,.022,.009,0,.35)],extra:({add:s,KIT:t,E:e})=>{let n=e.x+.34;for(let i=0;i<5;i++){let r=e.z-.5+0,o=e.y-.385;s("metal",t.tube([[n-.09+i*.045,o,r-.03],[n-.09+i*.045,o+.022,r-.018]],.0036,4,8)),s("black",t.rbox(.03,.006,.03,.002,n-.09+i*.045,o-.002,r-.03))}s("acc",t.rbox(.05,.02,.034,.006,n,e.y-.39,e.z-.42))}},dokkaebi:{ey:1.235,ez:.42,top:"#25273a",low:"#2b2f52",trim:{t:"gloss",c:"#2b49e0",k:2},acc:"#c8ff3e",amb:"#7a5cff",roof:"#2c2e40",seat:"#23264a",seatT:"cloth",sleeve:"#c8ff3e",metal:"#8f96c8",dash:{crest:-.275,edgeY:-.32,trimH:.05,hood:.022,hoodW:.21,wave:0,drop:0,tilt:.05},vents:[{t:"round",x:.31,y:-.09,r:.027,m:"acc"},{t:"round",x:.45,y:-.09,r:.027,m:"acc"},{t:"round",x:-.31,y:-.02,r:.027,m:"acc"},{t:"round",x:1.02,y:-.02,r:.027,m:"acc"}],cluster:{t:"panel",style:"flame",w:.34,h:.128,curve:.012,y:-.312,hz:20},screen:{w:.2,h:.14,x:.39,y:-.27,z:-.685,r:.035,back:"trim",col:{line:"#c8ff3e",bg:"#0d0f1c"}},wheel:{t:3,R:.178,g:.0178,flat:.8,col:"#16171f",mark:1},paddle:"acc",gear:"stub",console:{y:-.6,w:.22},mark:s=>[new Ze(.011,.0024,8,26),ie(s,.0045,.011,-.008,.015,.4),ie(s,.0045,.011,.008,.015,-.4)]},mulgyeol:{ey:1.29,ez:.42,top:"#1e3336",low:"#97a59d",trim:{t:"cloth",c:"#5f9992",k:9},acc:"#e9f3ea",amb:"#9ff0dc",roof:"#a3aba2",seat:"#a9bfb6",seatT:"cloth",sleeve:"#ab9f8b",glassRoof:1,dash:{crest:-.285,edgeY:-.33,trimH:.085,hood:.014,hoodW:.24,hoodP:2,wave:.024,wavePh:2.6,tilt:0,drop:.02},vents:[{x:.36,w:.5,h:.013,n:1,y:-.02},{x:-.33,w:.14,h:.013,n:1,y:-.02},{x:.98,w:.24,h:.013,n:1,y:-.02}],cluster:{t:"panel",style:"wave",w:.3,h:.108,curve:.016,y:-.312},screen:{w:.155,h:.215,x:.37,y:-.395,z:-.645,rx:-.38,r:.02,col:{line:"#8ff0d6",bg:"#0c1b1d"}},wheel:{t:2,R:.182,g:.0168,col:"#2a4245",hub:"#2a4245",sq:2.3,sqk:.98},gear:"knob",console:{y:-.6,w:.24,rise:.18},mark:s=>[s.tube([[-.016,0,0],[-.008,.005,0],[0,0,0],[.008,-.005,0],[.016,0,0]],.0018,20,6)]},baram:{ey:1.045,ez:.32,ex:.33,top:"#201c19",low:"#5a3420",trim:{t:"paint",c:"#b3202a",k:2},acc:"#e8d9bb",roof:"#333",seat:"#6d3f25",sleeve:"#b5b1a5",metal:"#cfd3d3",dash:{crest:-.25,edgeY:-.27,trimH:.13,hood:.03,hoodW:.16,hoodP:2.4,tilt:0,drop:0,crestZ:-.84,edgeZ:-.67,faceZ:-.67,lowY:-.52,lowZ:-.62},vents:[{t:"round",x:.6,r:.028},{t:"round",x:-.26,r:.028},{t:"round",x:.88,r:.028}],cluster:{t:"dials",w:.3,h:.125,cy:-.335,bg:"#7d1a20",hoodM:"trim",ink:"#23201c",needle:"#b3202a",face:"#efe7d3",face1:"#f8f2e2",ringM:"metal",rim:.08,dials:[{x:-.076,y:0,r:.052,src:"spd",max:220,major:11,minor:2,skip:2,fs:.17,weight:500},{x:.076,y:0,r:.052,src:"rpm",max:8e3,major:8,minor:2,div:1e3,redFrom:7200,weight:500,fs:.19}],lcd:{w:.03,h:.034,bg:"#23201c",ink:"#efe7d3",y:-.03}},wheel:{t:"thin",R:.182,g:.0132,rimM:"wood",col:"#8a4a20",bump:0,y:-.33,z:-.47,tilt:.3,stitch:0,dish:-.012},gear:"stick",console:{y:-.52,w:.17,rise:0},rear:{w:.18,h:.046},mark:s=>[ie(s,.02,.0032,-.0105,0,-1.25),ie(s,.013,.0032,-.0037,-.0032,1.25),ie(s,.013,.0032,.0037,-.0032,-1.25),ie(s,.02,.0032,.0105,0,1.25)],extra:({add:s,KIT:t,E:e,face:n})=>{for(let[i,r]of[[.32,.024],[.4,.024],[.48,.024]]){let o=n(e.x+i,-.095,.004),a=new Ze(r,.0032,8,28);a.translate(...o),s("metal",a);let c=Yn(r,.004);c.translate(...o),s("acc",c),s("black",t.rbox(.0022,r*.8,.003,8e-4,o[0]+r*.2,o[1]+r*.2,o[2]+.004,0,0,-.7))}}}};var O=(s,t,e)=>s<t?t:s>e?e:s,B=(s,t,e)=>s+(t-s)*e,q=(s,t,e)=>{let n=O((e-s)/(t-s),0,1);return n*n*(3-2*n)},Vt=(s,t,e,n)=>B(s,t,1-Math.exp(-e*n)),Ot=Math.PI*2;function ee(s){let t=s>>>0||1,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,i)=>n+(i-n)*e(),e.int=(n,i)=>Math.floor(n+(i-n+1)*e()),e.pick=n=>n[Math.floor(e()*n.length)],e.sign=()=>e()<.5?-1:1,e}function Zn(s,t){let e=Math.imul(s|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Ee(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r);return B(B(Zn(e,n),Zn(e+1,n),o),B(Zn(e,n+1),Zn(e+1,n+1),o),a)*2-1}function se(s,t,e=4){let n=.5,i=0;for(let r=0;r<e;r++)i+=n*Ee(s,t),s=s*2.03+11.3,t=t*2.03-7.1,n*=.5;return i}function Qi(s){let t=s.length,e=s.map(o=>o[0]),n=s.map(o=>o[1]),i=[],r=[];for(let o=0;o<t-1;o++)i.push((n[o+1]-n[o])/(e[o+1]-e[o]));r[0]=i[0],r[t-1]=i[t-2];for(let o=1;o<t-1;o++)r[o]=i[o-1]*i[o]<=0?0:2*i[o-1]*i[o]/(i[o-1]+i[o]);return o=>{if(o<=e[0])return n[0];if(o>=e[t-1])return n[t-1];let a=0;for(;o>e[a+1];)a++;let c=e[a+1]-e[a],l=(o-e[a])/c,h=l*l,u=h*l;return n[a]*(2*u-3*h+1)+c*r[a]*(u-2*h+l)+n[a+1]*(3*h-2*u)+c*r[a+1]*(u-h)}}var ft=2,yt=96,rn={coast:{name:"\uD574\uC548\uAE38",limit:60,lanes:1,laneW:3.5,median:0,shoulder:1.6,lamp:0,maxTurn:.95,traffic:.5,tSpeed:15,y0:24,yMin:11,yMax:46,start:0,seg(s,t){let e=s();if(t.n%9===7)return{len:s.range(150,230),k:0,g:0,tag:"tunnel"};if(t.n%9===3)return{len:s.range(110,170),k:s.sign()/420,g:0,tag:"bridge"};if(e<.25)return{len:s.range(60,150),k:0,g:s.range(-.03,.03)};let n=s.range(55,210);return{len:Math.min(n*s.range(.5,1.15),170),k:1/n,turn:!0,g:s.range(-.045,.045)}},profile(s,t,e,n){let i=se(t*.012,e*.012,4);if(s>0){let o=q(0,26+i*10,s);return B(n-.5,-7,o)+i*3*q(4,14,s)*(1-o)}let r=-s;return n+q(1.5,9,r)*(3.2+i*3)+q(8,70,r)*(26+i*22)+q(50,300,r)*(60+50*i)}},pass:{name:"\uACE0\uAC2F\uAE38",limit:50,lanes:1,laneW:3.3,median:0,shoulder:1.1,lamp:0,maxTurn:1.06,traffic:.3,tSpeed:11,y0:300,yMin:120,yMax:700,seg(s,t){let e=s(),i=(Math.floor(t.s/2600)%2?-1:1)*s.range(.03,.078);if(e<.16)return{len:s.range(50,110),k:0,g:i};if(e<.52){let o=s.range(19,32);return{len:o*s.range(1.5,2.3),k:1/o,turn:!0,g:i*.6,tag:"hair"}}let r=s.range(42,120);return{len:r*s.range(.6,1.1),k:1/r,turn:!0,g:i}},side(s){return Ee(s*.0011,3.7)>-.1?1:-1},profile(s,t,e,n){let i=se(t*.014,e*.014,4),r=Ee(e*.0016,3.7),o=O(r*5,-1,1),a=s*o,c=Math.abs(s),l=q(.8,7,c)*(2.6+i*2.4)+q(5,60,c)*(24+i*16)+q(40,280,c)*(90+70*i),h=-q(1.5,16,c)*(4+i*2)-q(8,80,c)*(30+i*14)-q(60,300,c)*(40-70*i);return n+(a>0?B(0,h,Math.abs(o)):B(0,l,Math.abs(o)))}},highway:{name:"\uACE0\uC18D\uB3C4\uB85C",limit:110,lanes:3,laneW:3.6,median:2.6,shoulder:3.2,lamp:0,maxTurn:.5,traffic:1.5,tSpeed:27,y0:60,yMin:40,yMax:110,seg(s,t){let e=t.n%7;if(e===4)return{len:s.range(520,900),k:0,g:0,tag:"tunnel"};if(e===2)return{len:s.range(260,420),k:s.sign()/2600,g:0,tag:"bridge"};let n=s.range(750,1900);return{len:s.range(240,520),k:s()<.25?0:1/n,turn:!0,g:s.range(-.026,.026)}},profile(s,t,e,n){let i=se(t*.006,e*.006,4),r=Math.abs(s),o=Ee(e*.004,s>0?9.1:2.3);return n+q(1,14,r)*(o*6-1.2)+q(20,120,r)*(i*20+4)+q(120,420,r)*(55+80*i)}},city:{name:"\uC2DC\uB0B4",limit:50,lanes:2,laneW:3.2,median:0,shoulder:.6,lamp:32,maxTurn:.34,traffic:1.6,tSpeed:12.5,y0:30,yMin:22,yMax:40,cross:288,seg(s,t){if(s()<.45)return{len:s.range(120,260),k:0,g:s.range(-.012,.012)};let e=s.range(260,620);return{len:s.range(70,150),k:1/e,turn:!0,g:s.range(-.015,.015)}},profile(s,t,e,n){return n+.02}},forest:{name:"\uC232\uAE38",limit:30,lanes:1,laneW:2.75,median:0,shoulder:.5,lamp:0,maxTurn:1,dirt:!0,traffic:0,tSpeed:6,y0:200,yMin:120,yMax:420,seg(s,t){if(s()<.22)return{len:s.range(30,80),k:0,g:s.range(-.07,.07)};let e=s.range(20,85);return{len:e*s.range(.6,1.3),k:1/e,turn:!0,g:s.range(-.09,.09)}},profile(s,t,e,n){let i=se(t*.02,e*.02,4),r=Math.abs(s),o=Ee(e*.003,5.1);return n+q(.3,3.5,r)*(.35+i*.8)+q(3,30,r)*(i*7+(s>0?o:-o)*9)+q(30,200,r)*((s>0?o:-o)*40+i*30)}},desert:{name:"\uC0AC\uB9C9 \uD611\uACE1",kind:"desert",limit:80,lanes:1,laneW:3.6,median:0,shoulder:1.8,lamp:0,maxTurn:.8,cls:1,traffic:.4,ridge:.8,ridgeC:[.34,.16,.1],fog:.75,cars:4,tSpeed:20,y0:220,yMin:170,yMax:300,seg(s){if(s()<.32)return{len:s.range(140,380),k:0,g:s.range(-.045,.045)};let t=s.range(110,420);return{len:Math.min(t*s.range(.45,1),260),k:1/t,turn:!0,g:s.range(-.05,.05)}},profile(s,t,e,n){let i=Math.abs(s),r=se(t*.011,e*.011,4),o=se(t*.0036+7,e*.0036,3),a=q(.05,.42,Ee(e*.0021,11.3)),c=B(46,7,a),l=q(c,c+9,i+r*16)*q(-.16,-.02,o+a*.4),h=q(c+26,c+38,i+r*26)*q(-.05,.1,o+a*.25),u=q(c+80,c+98,i+r*44)*q(.02,.16,o+a*.12);return n+q(.5,9,i)*(r*1.6-.5)+l*(15+r*7)+h*(22+r*9)+u*(36+r*16)}},snow:{name:"\uC124\uC0B0",kind:"pass",snowy:1,limit:50,lanes:1,laneW:3.5,median:0,shoulder:1.3,lamp:0,maxTurn:1.02,cls:1,traffic:.3,ridge:2.1,ridgeC:[.5,.56,.66],fog:1,cars:3,tSpeed:11,y0:1500,yMin:1250,yMax:2100,seg(s,t){let e=s(),n=Math.floor(t.s/2200)%2?-1:1,i=n*s.range(.025,.065);if(t.n%11===6)return{len:s.range(120,190),k:0,g:0,tag:"tunnel"};if(e<.24)return{len:s.range(70,170),k:0,g:i};if(e<.44){let o=s.range(24,38);return{len:o*s.range(1.4,2.1),k:1/o,turn:!0,g:i*.6,tag:"hair"}}let r=s.range(60,190);return{len:Math.min(r*s.range(.6,1.1),170),k:1/r,turn:!0,g:i}},profile(s,t,e,n){let i=se(t*.012,e*.012,5),r=Ee(e*.0013,21.7),o=O(r*5,-1,1),a=s*o,c=Math.abs(s),l=1-Math.abs(se(t*.004+3,e*.004,4))*2,h=q(1,9,c)*(2.4+i*2)+q(7,70,c)*(30+i*18)+q(60,340,c)*(150+130*l),u=-q(1.5,18,c)*(4+i*2)-q(9,90,c)*(36+i*14)-q(70,220,c)*30+q(230,500,c)*(170+150*l);return n+(a>0?B(0,u,Math.abs(o)):B(0,h,Math.abs(o)))}},bridge:{name:"\uBC14\uB2E4 \uB2E4\uB9AC",kind:"bridge",sea:1,deep:[.01,.105,.115],limit:90,lanes:2,laneW:3.5,median:2.2,shoulder:2.4,lamp:32,maxTurn:.5,cls:2,rails:1,traffic:1,ridge:.45,fog:.75,cars:10,tSpeed:22,y0:26,yMin:20,yMax:44,seg(s){let t=s.range(700,2200);return{len:s.range(260,560),k:s()<.3?0:1/t,turn:!0,g:s.range(-.022,.022)}},profile(s,t,e){let n=Math.abs(s),i=se(t*.0052+3,e*.0052,4);return-9+q(90,210,n)*q(.1,.4,i)*(30+i*70)}},blossom:{name:"\uBC9A\uAF43\uAE38",kind:"country",petal:1,limit:50,lanes:1,laneW:3.2,median:0,shoulder:.9,lamp:0,maxTurn:.85,cls:1,traffic:.4,ridge:.8,fog:1.1,cars:5,tSpeed:11,y0:60,yMin:40,yMax:95,seg(s){if(s()<.3)return{len:s.range(90,220),k:0,g:s.range(-.02,.02)};let t=s.range(75,260);return{len:Math.min(t*s.range(.5,1.1),190),k:1/t,turn:!0,g:s.range(-.03,.03)}},profile(s,t,e,n){let i=Math.abs(s),r=se(t*.01,e*.01,4),o=s>0?-1:1;return n+q(1,8,i)*(r*1.2+o*.5)+q(14,60,i)*(o>0?6+r*10:-3.5+r*2)+q(70,300,i)*(34+60*r+o*14)}},express:{name:"\uACE0\uAC00\uB3C4\uB85C",kind:"express",limit:80,lanes:3,laneW:3.4,median:1.4,shoulder:1.6,lamp:32,maxTurn:.55,cls:2,rails:1,glow:1,traffic:1.6,ridge:.75,fog:1,cars:14,tSpeed:20,y0:40,yMin:32,yMax:54,drop:15,seg(s){let t=s.range(300,900);return{len:s.range(150,340),k:s()<.25?0:1/t,turn:!0,g:s.range(-.03,.03)}},profile(s,t,e,n){return n-15}},field:{name:"\uC720\uCC44\uAF43\uAE38",kind:"field",sea:1,deep:[.01,.085,.12],limit:60,lanes:1,laneW:3.3,median:0,shoulder:1,lamp:0,maxTurn:.75,cls:1,traffic:.4,ridge:.35,fog:.8,cars:5,tSpeed:14,y0:26,yMin:18,yMax:44,seg(s){if(s()<.3)return{len:s.range(100,260),k:0,g:s.range(-.025,.025)};let t=s.range(95,330);return{len:Math.min(t*s.range(.5,1.05),210),k:1/t,turn:!0,g:s.range(-.035,.035)}},profile(s,t,e,n){let i=Math.abs(s),r=se(t*.008,e*.008,4);if(s>0){let a=q(95,190,i+r*60);return B(n-.3+r*2.2*q(2,30,i)-q(10,95,i)*7,-7,a)}let o=se(t*.0024+9,e*.0024,2);return n+r*2.4*q(2,30,i)+q(20,160,i)*(6+r*6)+q(120,420,i)*q(0,.35,o)*130}},track:{name:"\uC2DC\uD5D8\uC7A5",limit:0,lanes:2,laneW:4.5,median:0,shoulder:2.5,lamp:0,maxTurn:.1,oneway:!0,traffic:0,tSpeed:0,y0:20,yMin:19,yMax:21,seg(){return{len:2e3,k:0,g:0}},profile(s,t,e,n){let i=Math.abs(s),r=se(t*.006,e*.006,4);return n-.05+q(150,420,i)*(24+50*r)}}};for(let s in rn)rn[s].id=s;var $n=s=>({median:0,lamp:0,traffic:1,y0:0,ridge:.8,fog:1,real:1,...s}),hc=[$n({key:"r0",kind:"city",limit:30,lanes:1,laneW:3.2,shoulder:.6,lamp:32,cls:3,tSpeed:8.5}),$n({key:"r1",kind:"city",limit:50,lanes:2,laneW:3.2,shoulder:.6,lamp:32,cls:3,tSpeed:12}),$n({key:"r2",kind:"city",limit:50,lanes:3,laneW:3.2,shoulder:.6,lamp:32,cls:3,tSpeed:13.5}),$n({key:"r3",kind:"highway",limit:70,lanes:2,laneW:3.4,median:1.6,shoulder:1.8,cls:2,tSpeed:18}),$n({key:"r4",kind:"highway",limit:80,lanes:3,laneW:3.4,median:1.8,shoulder:1.8,lamp:32,cls:2,tSpeed:20}),$n({key:"r5",kind:"highway",limit:100,lanes:2,laneW:3.6,median:2.4,shoulder:2.8,cls:2,tSpeed:26}),$n({key:"r6",kind:"highway",limit:100,lanes:3,laneW:3.6,median:2.4,shoulder:2.8,cls:2,tSpeed:26}),$n({key:"r7",kind:"ramp",limit:50,lanes:1,laneW:3.9,shoulder:1.8,cls:4,oneway:!0,tSpeed:13})];for(let s of hc)s.half=s.lanes*s.laneW+s.median/2;var Hs=[-520,-300,-160,-80,-35,35,80,160,300,520],Vs=class{constructor(t){this.map=t,this.id="real",this.end=t.len-30;let e=Math.floor(t.len/ft)+40,n=d=>{let f=0;return d.map(p=>f+=p)},i=n(t.h),r=n(t.y),o=(d,f,p)=>{let m=d.length-1,y=d[O(f-1,0,m)],b=d[O(f,0,m)],g=d[O(f+1,0,m)],x=d[O(f+2,0,m)];return b+.5*p*(g-y+p*(2*y-5*b+4*g-x+p*(3*(b-g)+x-y)))};this.X=new Float32Array(e),this.Y=new Float32Array(e),this.Z=new Float32Array(e),this.T=new Float32Array(e),this.K=new Float32Array(e),this.G=new Float32Array(e);let a=0,c=0;for(let d=0;d<e;d++){let f=d/4,p=Math.floor(f),m=d/8,y=Math.floor(m);this.T[d]=o(i,p,f-p)/1e3,this.Y[d]=o(r,y,m-y)/10}for(let d=0;d<e;d++){let f=Math.min(d+1,e-1),p=Math.max(d-1,0);this.K[d]=(this.T[f]-this.T[p])/((f-p)*ft),this.G[d]=(this.Y[f]-this.Y[p])/((f-p)*ft),this.X[d]=a,this.Z[d]=c;let m=(this.T[d]+this.T[f])/2;a+=Math.sin(m)*ft,c-=Math.cos(m)*ft}this.zones=t.z.map(([d,f,p])=>({type:d,s0:f,s1:p,dir:0})),this.xs=new Set(t.x),this.wet=new Set(t.w),this.bi=[];let l=0;for(let d of t.c)this.bi.push(l),l+=d;this.bi.push(l);let h=atob(t.b),u=new Uint8Array(h.length);for(let d=0;d<h.length;d++)u[d]=h.charCodeAt(d);this.B=new Int16Array(u.buffer),this.c=this.prof(0),this.half=this.c.half}ensure(){}get length(){return this.X.length*ft}prof(t){return hc[this.map.p[O(Math.floor(t/yt),0,this.map.p.length-1)]]}edge(t){let e=Math.floor(t/yt),n=t-e*yt,i=this.prof(t),r=a=>a.half+a.shoulder,o=r(i);return n<30?o=B((r(this.prof(t-yt))+o)/2,o,q(0,30,n)):n>yt-30&&(o=B(o,(r(this.prof(t+yt))+o)/2,q(yt-30,yt,n))),o}name(t){let e="";for(let[n,i]of this.map.r){if(n>t)break;e=i}return e}next(t){for(let[e,n,i]of this.map.t)if(e>t+5)return{m:e-t,dir:n,name:i};return null}ground(t,e){let n=this.map.g,i=O(t/yt,0,this.map.p.length-.001),r=Math.floor(i),o=i-r,a=(h,u)=>n[h*10+u]/2,c=h=>B(a(r,h),a(r+1,h),o);if(e<=Hs[0])return c(0);if(e>=Hs[9])return c(9);let l=0;for(;Hs[l+1]<e;)l++;return B(c(l),c(l+1),q(Hs[l],Hs[l+1],e))}side(t,e){return this.map.u[O(t,0,this.map.p.length-1)*2+(e>0?1:0)]}bridgeDepth(){return 8}};for(let s of["at","pos","project","zone","index","zoneW","height"])Vs.prototype[s]=function(...t){return Ws.prototype[s].apply(this,t)};var Ws=class{constructor(t,e=7){this.c=rn[t],this.id=this.c.kind||t,this.r=ee(e*7919+13);let n=this.c;this.half=n.lanes*n.laneW+n.median/2,this.X=[],this.Y=[],this.Z=[],this.T=[],this.K=[],this.G=[],this.zones=[],this.st={n:0,s:0},this.x=0,this.y=n.y0,this.z=60,this.th=0,this.k=0,this.g=0,this.kt=0,this.gt=0,this.left=160,this.turn=1,this.base=0,this.ensure(1500)}get length(){return this.X.length*ft}ensure(t){let e=this.c;for(;this.X.length*ft<t;){if(this.left<=0){let o=e.seg(this.r,this.st);this.st.n++;let a=o.k;if(o.turn){let l=o.len*o.k,h=this.r()<.74?-this.turn:this.turn;this.th*h>0&&Math.abs(this.th)+l>e.maxTurn&&(h=-h);let u=e.maxTurn-this.th*h;l>u&&(o.len=Math.max(u/o.k,12)),a=o.k*h,this.turn=h}else(o.tag==="tunnel"||o.tag==="bridge")&&(a=o.k);this.kt=a,this.left=o.len,this.gt=o.g||0,this.y>e.yMax-6&&this.gt>0&&(this.gt=-this.gt),this.y<e.yMin+6&&this.gt<0&&(this.gt=-this.gt);let c=this.X.length*ft;this.st.s=c,o.tag&&this.zones.push({type:o.tag,s0:o.tag==="hair"?c:c+26,s1:c+o.len,dir:Math.sign(a)})}let n=e.lanes>1?60:Math.max(Math.abs(this.kt),Math.abs(this.k))>.027?10:18,i=this.kt;Math.abs(this.th+this.k*n)>e.maxTurn&&(this.th+this.k*n)*i>0&&(i=0),this.k+=(i-this.k)*(ft/n),this.g+=(this.gt-this.g)*(ft/45),this.X.push(this.x),this.Y.push(this.y),this.Z.push(this.z),this.T.push(this.th),this.K.push(this.k),this.G.push(this.g);let r=this.th+this.k*ft/2;this.x+=Math.sin(r)*ft,this.z-=Math.cos(r)*ft,this.y+=this.g*ft,this.th+=this.k*ft,this.left-=ft}}at(t,e={}){t=O(t,0,this.map?this.length-6:1e9),this.ensure(t+10);let n=t/ft,i=Math.floor(n),r=n-i;for(let[o,a]of[["x",this.X],["y",this.Y],["z",this.Z],["th",this.T],["k",this.K],["g",this.G]])e[o]=B(a[i],a[i+1],r);return e}pos(t,e,n={}){return this.at(t,n),n.x+=Math.cos(n.th)*e,n.z+=Math.sin(n.th)*e,n}project(t,e,n){let i=O(Math.round(n/ft),1,this.X.length-2),r=1e9,o=i;for(let d=Math.max(0,i-14);d<=Math.min(this.X.length-2,i+14);d++){let f=t-this.X[d],p=e-this.Z[d],m=f*f+p*p;m<r&&(r=m,o=d)}let a=this.T[o],c=t-this.X[o],l=e-this.Z[o],h=c*Math.sin(a)-l*Math.cos(a),u=c*Math.cos(a)+l*Math.sin(a);return{s:o*ft+h,d:u}}zone(t,e){for(let n=this.zones.length-1;n>=0;n--){let i=this.zones[n];if(i.type===e&&t>=i.s0&&t<=i.s1)return i}return null}index(t){let e=0,n=this.Z.length-1;for(;n-e>1;){let i=e+n>>1;this.Z[i]>t?e=i:n=i}return e}height(t,e,n){let i=this.c,r=n===void 0?this.index(e):n,o=Math.abs(t-this.X[r]),a=Math.min(90,Math.ceil(o/ft)+3),c=o>60?4:o>24?2:1,l=1e12,h=r,u=0,d=0;for(let w=Math.max(0,r-a);w<=Math.min(this.X.length-1,r+a);w+=c){let E=t-this.X[w],A=e-this.Z[w],R=E*E+A*A;R<l&&(l=R,h=w);let I=1/(R*R+4);u+=I*this.Y[w],d+=I}let f=u/d,p=this.T[h],m=(t-this.X[h])*Math.cos(p)+(e-this.Z[h])*Math.sin(p)>=0?1:-1,y=Math.sqrt(l),b=h*ft,g=this.map?this.prof(b):null,x=g?this.edge(b)+(g.kind==="city"?4.6:0):this.half+i.shoulder,v=y-x,S=this.zoneW(b,"tunnel",2)>0;if(v<=(S?2.4:.3)){let w=f-.35,E=this.zoneW(b,"bridge",14);return E>0&&(w-=E*this.bridgeDepth()),w}let M=g?f+q(1,34,v)*this.ground(b,m*y)+(g.kind==="city"?.1:q(1,9,v)*(se(t*.02,e*.02,3)*2-.4)):i.profile(m*v,t,e,f);g&&this.wet.has(Math.floor(b/yt))&&(M=Math.min(M,f-11*q(0,12,v))),M=B(f-.35,M,S?1:q(.2,1.6,v));let _=this.zoneW(b,"bridge",22);_>0&&(M=B(M,Math.min(M,f-this.bridgeDepth()),_*q(140,40,v)));let T=this.zoneW(b,"tunnel",2);return T>0&&(M=B(M,Math.max(M,f+15+se(t*.02,e*.02,3)*10),T)),M}bridgeDepth(){return this.id==="coast"?40:22}zoneW(t,e,n){let i=0;for(let r=this.zones.length-1;r>=0;r--){let o=this.zones[r];if(o.type===e){if(o.s1<t-60)break;i=Math.max(i,q(o.s0-.01,o.s0+n,t)*(1-q(o.s1-n,o.s1+.01,t)))}}return i}};var bt={uTime:{value:0},uFogA:{value:new ot},uFogS:{value:new ot},uSun:{value:new P(0,1,0)},uFogD:{value:.001},uWet:{value:0},uSnow:{value:0},uSnowy:{value:0},uLamp:{value:new ze(32,8,8.5,0)},uLampC:{value:new ot(1,.78,.5)},uLampP:{value:Array.from({length:4},()=>new ze(0,-100,0,0))},uHLp:{value:new P},uHLf:{value:new P(0,0,-1)},uHLr:{value:new P(1,0,0)},uHL:{value:0},uHLc:{value:new ot(1,.97,.9)},uBrake:{value:0},uTunC:{value:new ot(1,.8,.52)},uCar:{value:new Ut},uCabin:{value:new ze(1,1,1.3,-.5)},uTunIn:{value:0},uAmb:{value:new ot(0,0,0)}},nl={dawn:{name:"\uC0C8\uBCBD",sun:[-.85,.09,-.52],sunC:[1,.66,.5],sunI:1.5,top:[.16,.25,.46],mid:[.5,.55,.68],hor:[.93,.74,.66],glow:[1,.55,.35],gnd:[.2,.2,.22],fog:.0021,exp:1.12,env:.75,stars:.1,night:.35,cloud:.5},day:{name:"\uB0AE",sun:[.5,.68,-.38],sunC:[1,.955,.88],sunI:3.6,top:[.13,.32,.68],mid:[.36,.58,.86],hor:[.74,.84,.93],glow:[1,.95,.85],gnd:[.25,.26,.24],fog:85e-5,exp:.92,env:.8,stars:0,night:0,cloud:.48},dusk:{name:"\uD574\uC9C8\uB158",sun:[.36,.115,-.92],sunC:[1,.56,.27],sunI:3,top:[.13,.2,.42],mid:[.52,.42,.52],hor:[1,.6,.35],glow:[1,.42,.14],gnd:[.18,.15,.15],fog:.00125,exp:1,env:.75,stars:.05,night:.3,cloud:.55},night:{name:"\uBC24",sun:[-.4,.6,-.5],sunC:[.5,.62,.95],sunI:.16,top:[.006,.011,.028],mid:[.014,.022,.046],hor:[.04,.05,.08],glow:[.05,.06,.1],gnd:[.008,.009,.012],fog:.0016,exp:1.35,env:1,stars:1,night:1,cloud:.4}},uc={clear:{name:"\uB9D1\uC74C"},rain:{name:"\uBE44"},snow:{name:"\uB208"}},fc=`
uniform vec3 uFogA, uFogS, uSun; uniform float uFogD;
vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
`,jf=`
varying vec3 vDir; uniform vec3 top,mid,hor,glow,gnd,sunC; uniform float stars,cloud,uTime,overcast,ridge,ridge2,sea,sunDisk; uniform vec3 ridgeC;
${fc}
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
}`,Qf=new P,td=new P,ed=new P,po=class{constructor(t){this.renderer=t,this.u={top:{value:new ot},mid:{value:new ot},hor:{value:new ot},glow:{value:new ot},gnd:{value:new ot},sunC:{value:new ot},stars:{value:0},cloud:{value:.5},overcast:{value:0},ridge:{value:1},ridge2:{value:1},sea:{value:0},sunDisk:{value:1},ridgeC:{value:new ot(.1,.14,.17)},uTime:bt.uTime,uFogA:bt.uFogA,uFogS:bt.uFogS,uSun:bt.uSun,uFogD:bt.uFogD},this.mat=new Le({uniforms:this.u,side:Zi,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vDir; void main(){ vDir=position; gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:jf}),this.mesh=new lt(new sn(10,32,24),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.sun=new xi(16777215,3),this.sun.castShadow=!0,this.hemi=new gi(16777215,4478276,.4),this.pm=new ji(t),this.env=null}shadow(t,e){let n=this.sun.shadow;n.mapSize.set(t,t);let i=n.camera;i.left=i.bottom=-e,i.right=i.top=e,i.near=1,i.far=160,n.bias=-35e-5,n.normalBias=.022,n.radius=2.2,i.updateProjectionMatrix()}set(t,e,n){let i=nl[t],r=this.u,o=e==="clear"?0:e==="rain"?.92:.86;this.t=i,this.over=o;let a=(l,h)=>l.value.setRGB(h[0],h[1],h[2]);if(a(r.top,i.top),a(r.mid,i.mid),a(r.hor,i.hor),a(r.glow,i.glow),a(r.gnd,i.gnd),a(r.sunC,i.sunC),o){let l=(u,d)=>{let f=u.value,p=f.r*.3+f.g*.5+f.b*.2;f.lerp(new ot(p*.94,p*.99,p*1.05),.75).multiplyScalar(d)},h=e==="rain"?.62:.86;l(r.top,h*1.4),l(r.mid,h),l(r.hor,h),r.glow.value.multiplyScalar(.12),l(r.gnd,.9)}let c=rn[n]||{ridge:.8,fog:1};if((n==="city"||c.glow)&&t==="night"&&(r.hor.value.setRGB(.11,.09,.09),r.mid.value.setRGB(.03,.032,.05)),r.stars.value=i.stars*(1-o),r.cloud.value=o?.75:i.cloud,r.overcast.value=o,r.sea.value=n==="coast"||c.sea?1:0,r.ridge.value=c.ridge?c.ridge:n==="coast"?.5:n==="city"?.75:n==="pass"?1.5:1,r.ridgeC.value.copy(r.mid.value).multiplyScalar(.34),c.ridgeC){let l=t==="night"?.05:t==="day"?.8:.5;r.ridgeC.value.setRGB(c.ridgeC[0]*l,c.ridgeC[1]*l,c.ridgeC[2]*l)}r.sunDisk.value=o?0:t==="night"?3:24,bt.uSun.value.set(...i.sun).normalize(),bt.uFogA.value.copy(r.hor.value).lerp(r.mid.value,.32),bt.uFogS.value.copy(bt.uFogA.value).lerp(r.glow.value,o?0:.62),t==="day"&&!o&&bt.uFogS.value.copy(bt.uFogA.value).multiplyScalar(1.12),bt.uFogD.value=i.fog*(e==="rain"?2.6:e==="snow"?3.6:1)*(c.fog?c.fog:n==="forest"?1.7:n==="highway"?.8:1),bt.uWet.value=e==="rain"?1:0,bt.uSnow.value=e==="snow"?1:0,bt.uSnowy.value=e==="snow"||c.snowy?1:0,this.sunI=i.sunI*(1-o*.94),this.sun.color.setRGB(...i.sunC),this.sun.intensity=this.sunI,this.sun.castShadow=this.sunI>.4,this.hemi.color.copy(r.mid.value).lerp(r.hor.value,.4),this.hemi.groundColor.copy(r.gnd.value),this.hemi.intensity=t==="night"?1.3:.85,this.night=Math.max(i.night,o*.35),this.exposure=i.exp*(o?1.12:1),this.bakeEnv(i.env)}bakeEnv(t){let e=new Ye,n=this.mesh.clone();e.add(n);let i=this.u.sunDisk.value;this.u.sunDisk.value=Math.min(i,6);let r=this.env;this.env=this.pm.fromScene(e,.012,.1,100),this.u.sunDisk.value=i,r&&r.dispose(),this.envI=t}follow(t,e=t){this.mesh.position.copy(t);let n=bt.uSun.value;if(this.sun.castShadow){let i=this.sun.shadow.camera,r=(i.right-i.left)/this.sun.shadow.mapSize.x,o=Qf.set(0,1,0).cross(n).normalize(),a=td.crossVectors(n,o),c=Math.round(e.dot(o)/r)*r,l=Math.round(e.dot(a)/r)*r,h=e.dot(n);e=ed.set(0,0,0).addScaledVector(o,c).addScaledVector(a,l).addScaledVector(n,h)}this.sun.position.set(e.x+n.x*80,e.y+n.y*80,e.z+n.z*80),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld()}};function At(s,t={}){return s.fog=!1,s.onBeforeCompile=e=>{for(let r in bt)e.uniforms[r]=bt[r];t.uniforms&&Object.assign(e.uniforms,t.uniforms);let n=[];t.rd&&n.push("#define RD"),t.ird&&n.push("#define IRD"),t.cabin&&n.push("#define CABIN"),t.road&&n.push("#define ROAD"),t.ground&&n.push("#define GROUND"),t.near&&n.push("#define NEARL"),t.retro&&n.push("#define RETRO"),t.snow&&n.push("#define SNOWY"),t.tun&&n.push("#define TUN"),t.define&&n.push(t.define);let i=n.join(`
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
${fc}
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
#include <opaque_fragment>`),s.userData.shader=e},s.customProgramCacheKey=()=>JSON.stringify([t.rd,t.ird,t.cabin,t.road,t.ground,t.near,t.retro,t.snow,t.tun,t.define,t.key])+(t.frag||"").length+(t.emis||"").length+(t.vert||"").length+(t.rough||"").length,s}var Gs=new P;function $e(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Gs.copy(t),Gs[n]=0,Gs.normalize();let l=.5*o/(o+a),h=1-Gs.angleTo(s)/c;return Math.sign(Gs[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Xs=class s extends xe{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new P,l=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new P,y=.5/o;for(let b=0,g=0;b<u.length;b+=3,g+=2)switch(c.fromArray(u,b),l.copy(c),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),u[b+0]=h.x*Math.sign(c.x)+l.x*r,u[b+1]=h.y*Math.sign(c.y)+l.y*r,u[b+2]=h.z*Math.sign(c.z)+l.z*r,d[b+0]=l.x,d[b+1]=l.y,d[b+2]=l.z,Math.floor(b/p)){case 0:m.set(1,0,0),f[g+0]=$e(m,l,"z","y",r,n),f[g+1]=1-$e(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),f[g+0]=1-$e(m,l,"z","y",r,n),f[g+1]=1-$e(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),f[g+0]=1-$e(m,l,"x","z",r,t),f[g+1]=$e(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),f[g+0]=1-$e(m,l,"x","z",r,t),f[g+1]=1-$e(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),f[g+0]=1-$e(m,l,"x","y",r,t),f[g+1]=1-$e(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),f[g+0]=$e(m,l,"x","y",r,t),f[g+1]=1-$e(m,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};function De(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new dt,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=dc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let m=0;m<o[h].length;++m)f.push(o[h][m][d]);let p=dc(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function dc(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ft(o,e,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let m=h.getComponent(d,p);a.setComponent(d+u,p,m)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var de="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif";function re(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function jt(s,t={}){let e=new Es(s);return e.colorSpace=t.linear?$i:Ae,e.anisotropy=t.aniso||4,t.repeat&&(e.wrapS=e.wrapT=zi),e}function _i(s){return s.onUpdate=()=>{let t=s.image;t&&t.width>1&&!_i.keep&&(s.onUpdate=null,t.width=t.height=1)},s}function vi(s,t,e,n={}){let i=new Hi(s,t,e,uo);return i.colorSpace=n.srgb?Ae:$i,i.wrapS=i.wrapT=n.clamp?ai:zi,i.magFilter=Mn,i.minFilter=co,i.generateMipmaps=!0,i.anisotropy=n.aniso||8,i.needsUpdate=!0,i}function ts(s,t,e){let n=Array.from({length:t*t},()=>e()),i=new Float32Array(s*s);for(let r=0;r<s;r++)for(let o=0;o<s;o++){let a=o/s*t,c=r/s*t,l=Math.floor(a),h=Math.floor(c),u=a-l,d=c-h;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=(p,m)=>n[m%t*t+p%t];i[r*s+o]=B(B(f(l,h),f(l+1,h),u),B(f(l,h+1),f(l+1,h+1),u),d)}return i}function mo(s,t,e){let n=new Uint8Array(t*t*4),i=(r,o)=>s[(o+t)%t*t+(r+t)%t];for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=(i(o-1,r)-i(o+1,r))*e,c=(i(o,r-1)-i(o,r+1))*e,l=Math.hypot(a,c,1),h=(r*t+o)*4;n[h]=(a/l*.5+.5)*255,n[h+1]=(c/l*.5+.5)*255,n[h+2]=(1/l*.5+.5)*255,n[h+3]=255}return n}function pc(){let t=ee(5),e=ts(256,128,t),n=ts(256,32,t),i=ts(256,6,t),r=new Float32Array(256*256),o=new Uint8Array(256*256*4);for(let a=0;a<256*256;a++){let c=t();r[a]=e[a]*.6+c*.5+n[a]*.2;let l=108+(e[a]-.5)*30+(c-.5)*30+(n[a]-.5)*14+(i[a]-.5)*14+(c>.99?34:0);o[a*4]=l,o[a*4+1]=l,o[a*4+2]=l*1.015,o[a*4+3]=255}return{map:vi(o,256,256,{srgb:!0,aniso:8}),normalMap:vi(mo(r,256,.7),256,256)}}function mc(){let t=ee(9),e=ts(256,100,t),n=ts(256,24,t),i=ts(256,5,t),r=new Float32Array(256*256),o=new Uint8Array(256*256*4);for(let a=0;a<256*256;a++){r[a]=e[a]*.7+n[a]*.8;let c=128+(e[a]-.5)*110+(n[a]-.5)*60+(i[a]-.5)*30;o[a*4]=O(c,0,255),o[a*4+1]=O(c*1,0,255),o[a*4+2]=O(c*.95,0,255),o[a*4+3]=255}return{map:vi(o,256,256,{srgb:!0}),normalMap:vi(mo(r,256,1.6),256,256)}}function gc(s=1){let e=ee(21),n=new Float32Array(256*256).fill(9),i=[];for(let c=0;c<900;c++)i.push([e()*256,e()*256]);let r=16,o={};for(let c of i){let l=Math.floor(c[0]/r)+","+Math.floor(c[1]/r);(o[l]=o[l]||[]).push(c)}let a=256/r;for(let c=0;c<256;c++)for(let l=0;l<256;l++){let h=99,u=99,d=Math.floor(l/r),f=Math.floor(c/r);for(let p=-1;p<2;p++)for(let m=-1;m<2;m++)for(let y of o[(d+m+a)%a+","+(f+p+a)%a]||[]){let b=Math.abs(y[0]-l),g=Math.abs(y[1]-c);b>256/2&&(b=256-b),g>256/2&&(g=256-g);let x=Math.hypot(b,g);x<h?(u=h,h=x):x<u&&(u=x)}n[c*256+l]=Math.min((u-h)/3,1)+e()*.08}return vi(mo(n,256,1.4*s),256,256)}function xc(){let t=ee(4),e=new Float32Array(16384);for(let n=0;n<128;n++)for(let i=0;i<128;i++){let r=i%8,o=n%8,a=(Math.floor(i/8)+Math.floor(n/8))%2;e[n*128+i]=Math.sin(a?(r+.5)/8*3.14:(o+.5)/8*3.14)+t()*.35}return vi(mo(e,128,1.3),128,128)}function yc(s,t,e=1,n=1){let[i,r]=re(512,256),o=ee(e);r.fillStyle=s,r.fillRect(0,0,512,256);for(let a=0;a<230;a++){let c=o()*256,l=o()*.22+.03;r.strokeStyle=o()<.72?t:"#fff3da",r.globalAlpha=o()<.72?l:l*.35,r.lineWidth=o()*1.8+.3,r.beginPath();let h=o()*9,u=o()*5+1;for(let d=0;d<=512;d+=16)r.lineTo(d,c+Math.sin(d/512*6.28+h)*u+Math.sin(d/256*6.28+c*.03)*3);r.stroke()}r.globalAlpha=.5*n,r.strokeStyle=t;for(let a=0;a<700;a++){let c=o()*512,l=o()*256;r.lineWidth=.6,r.beginPath(),r.moveTo(c,l),r.lineTo(c+4+o()*14,l),r.stroke()}return r.globalAlpha=1,jt(i,{repeat:!0})}function vc(){let[s,t]=re(64,64);t.fillStyle="#0c0d0f",t.fillRect(0,0,64,64);for(let e=0;e<8;e++)for(let n=0;n<8;n++){let i=(n+e)%4<2,r=i?t.createLinearGradient(n*8,0,n*8+8,0):t.createLinearGradient(0,e*8,0,e*8+8);r.addColorStop(0,"#15171a"),r.addColorStop(.5,i?"#3a3e44":"#25282d"),r.addColorStop(1,"#101214"),t.fillStyle=r,t.fillRect(n*8,e*8,8,8)}return jt(s,{repeat:!0})}function _c(){let[t,e]=re(1024,512),n=ee(77),i=(f,p,m)=>{e.save(),e.translate(f*256,p*256),e.beginPath(),e.rect(2,2,252,252),e.clip(),m(),e.restore()},r=(f,p,m,y,b,g)=>{e.save(),e.translate(f,p),e.rotate(b),e.fillStyle=g,e.beginPath(),e.moveTo(-m,0),e.quadraticCurveTo(0,-y,m,0),e.quadraticCurveTo(0,y,-m,0),e.fill(),e.restore()},o=(f,p=0)=>`rgb(${O(f*.94+p,0,255)|0},${O(f,0,255)|0},${O(f*.72,0,255)|0})`;i(0,0,()=>{e.strokeStyle="rgb(66,56,44)";for(let f=0;f<16;f++){let p=n()*6.28,m=40+n()*70;e.lineWidth=2.4,e.beginPath(),e.moveTo(128,134),e.quadraticCurveTo(128+Math.cos(p)*m*.5+n()*12,134+Math.sin(p)*m*.5,128+Math.cos(p)*m,134+Math.sin(p)*m),e.stroke()}for(let f=0;f<3;f++)for(let p=0;p<420;p++){let m=n()*6.28,y=Math.pow(n(),.55)*116*(.72+.28*Math.sin(m*5+1)),b=128+Math.cos(m)*y,g=128+Math.sin(m)*y*.92;r(b,g,5+n()*5,3.4+n()*3,n()*6.28,o(70+f*42+(128-g)*.32+n()*46,n()*12))}}),i(1,0,()=>{for(let f=0;f<15;f++){let p=-.1+f/14*3.34+(n()-.5)*.2,m=70+n()*52,y=Math.cos(p)*m,b=-Math.sin(p)*m*.86+40;e.strokeStyle="rgb(80,62,46)",e.lineWidth=2.2,e.beginPath(),e.moveTo(128,168),e.lineTo(128+y,128+b),e.stroke();for(let g=0;g<90;g++){let x=.2+n()*.85,v=128+y*x,S=168+(b-40)*x,M=p+(n()-.5)*2.6,_=11+n()*13;e.strokeStyle=o(64+n()*86+(128-S)*.25,0),e.lineWidth=1.3,e.beginPath(),e.moveTo(v,S),e.lineTo(v+Math.cos(M)*_,S-Math.sin(M)*_),e.stroke()}}}),i(2,0,()=>{e.strokeStyle="rgb(74,62,50)",e.lineWidth=9,e.beginPath(),e.moveTo(128,256),e.lineTo(128,130),e.stroke(),e.lineWidth=4;for(let p=0;p<7;p++)e.beginPath(),e.moveTo(128,190-p*9),e.lineTo(128+(p%2?1:-1)*(36+n()*26),140-p*11),e.stroke();let f=[];for(let p=0;p<15;p++){let m=n()*6.28,y=Math.sqrt(n());f.push([128+Math.cos(m)*y*68,100+Math.sin(m)*y*62,26+n()*20])}f.sort((p,m)=>m[1]-p[1]);for(let[p,m,y]of f)for(let b=0;b<230;b++){let g=n()*6.28,x=Math.pow(n(),.6)*y,v=p+Math.cos(g)*x,S=m+Math.sin(g)*x;r(v,S,2.6+n()*2.6,2+n()*1.6,n()*6.28,o(66+(m+y-S)/y*46+(128-m)*.34+n()*40,n()*10))}}),i(3,0,()=>{e.strokeStyle="rgb(78,60,46)",e.lineWidth=6,e.beginPath(),e.moveTo(128,256),e.lineTo(128,20),e.stroke();for(let f=0;f<26;f++){let p=226-f*8.3,m=(1-f/27)*78*(.8+n()*.35)+4;for(let y=0;y<120;y++){let b=(n()-.5)*2,g=128+b*m,x=p+Math.abs(b)*m*.34-n()*8;e.strokeStyle=o(48+(1-Math.abs(b))*26+n()*62,0),e.lineWidth=1.5,e.beginPath(),e.moveTo(g,x),e.lineTo(g+(b>0?1:-1)*(3+n()*7),x+3+n()*5),e.stroke()}}}),i(0,1,()=>{for(let f=0;f<260;f++){let p=14+n()*228,m=60+n()*165*(1-Math.abs(p-128)/190),y=(n()-.5)*60;e.strokeStyle=o(74+n()*118,8+n()*26),e.lineWidth=1.6+n()*2.2,e.beginPath(),e.moveTo(p,256),e.quadraticCurveTo(p+y*.2,256-m*.6,p+y,256-m),e.stroke()}}),i(1,1,()=>{for(let f=0;f<60;f++){let p=40+n()*176,m=130+n()*105,y=(n()-.3)*70;e.strokeStyle=`rgb(${150+n()*50|0},${132+n()*40|0},${88+n()*30|0})`,e.lineWidth=1.8,e.beginPath(),e.moveTo(p,256),e.quadraticCurveTo(p,256-m*.7,p+y,256-m),e.stroke();for(let b=0;b<24;b++){let g=n();e.strokeStyle=`rgba(${220+n()*35|0},${206+n()*30|0},${176+n()*30|0},.9)`,e.lineWidth=1.5;let x=p+y*(.72+g*.32),v=256-m*(.8+g*.22);e.beginPath(),e.moveTo(x,v),e.lineTo(x+4+n()*12,v+3+n()*9),e.stroke()}}}),i(2,1,()=>{for(let f=0;f<3;f++)for(let p=0;p<520;p++){let m=n()*3.3-.08,y=Math.pow(n(),.5)*(88+22*Math.sin(m*6)),b=128+Math.cos(m)*y*1.08,g=246-Math.sin(m)*y*1.35;r(b,g,4+n()*4,2.6+n()*2.4,n()*6.28,o(58+f*36+(250-g)*.3+n()*42,n()*10))}}),i(3,1,()=>{let f=(p,m,y,b,g)=>{if(b<6)return;let x=p+Math.cos(y)*b,v=m-Math.sin(y)*b;e.strokeStyle=`rgb(${88+n()*24|0},${76+n()*20|0},${66+n()*16|0})`,e.lineWidth=g,e.beginPath(),e.moveTo(p,m),e.lineTo(x,v),e.stroke();let S=g>5?3:2;for(let M=0;M<S;M++)f(x,v,y+(n()-.5)*1.25,b*(.66+n()*.2),g*.66)};f(128,256,1.57,54,9)});let a=e.getImageData(0,0,256*4,256*2),c=a.data,l=[];for(let f=0;f<2;f++)for(let p=0;p<4;p++){let m=0,y=0,b=0,g=0;for(let x=0;x<256;x+=3)for(let v=0;v<256;v+=3){let S=((f*256+x)*256*4+p*256+v)*4;c[S+3]>200&&(m+=c[S],y+=c[S+1],b+=c[S+2],g++)}l.push([m/g,y/g,b/g])}let h=new Uint8Array(c.length),u=256*4,d=256*2;for(let f=0;f<d;f++)for(let p=0;p<u;p++){let m=(f*u+p)*4,y=((d-1-f)*u+p)*4,b=l[(f>=256?4:0)+Math.floor(p/256)],g=c[m+3]/255;for(let x=0;x<3;x++)h[y+x]=B(b[x],c[m+x],g>.02?1:0);h[y+3]=c[m+3]}return vi(h,u,d,{srgb:!0,clamp:!0,aniso:2})}function bc(){let[s,t]=re(64,64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.12,"rgba(255,255,255,.62)"),e.addColorStop(.35,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),jt(s)}var Lt={W:2048,H:1024,side:[0,0,1536,560],top:[0,568,1536,448],front:[1544,0,500,500],back:[1544,512,500,500]};function Ys(s){let t=-s.wb/2,e=s.wb/2,n=t-s.fo,i=n+s.L,r=s.W/2,o={b:s,zf:t,zr:e,zN:n,zT:i,w2:r},a=m=>typeof m=="string"?{n,t:i,f:t,r:e}[m[0]]+parseFloat(m.slice(1)||0):m;o.top=Qi(s.top.map(([m,y])=>[a(m),y])),o.roof=Qi(s.roof.map(([m,y])=>[a(m),y])),o.gz0=a(s.roof[0][0]),o.gz1=a(s.roof[s.roof.length-1][0]);let c=s.nose||.5,l=s.tail||.35,h=s.noseW||.8,u=s.tailW||.86,d=s.planExp||2.4;o.w=m=>{let y=1;m<n+c&&(y=B(h,1,Math.pow(1-Math.pow(1-O((m-n)/c,0,1),d),1/d))),m>i-l&&(y=Math.min(y,B(u,1,Math.pow(1-Math.pow(1-O((i-m)/l,0,1),d),1/d))));let b=B(1,s.wasp||1,Math.exp(-Math.pow((m-(t+e)/2)/.75,2)));return r*y*b};let f=s.noseLow||.24,p=s.tailLow||.3;return o.arch=s.R*1.09,o.bot=m=>{let y=s.sill;y=B(y,f,1-q(n,t-o.arch*.9,m)),y=B(y,p,q(e+o.arch*.9,i,m));for(let b of[t,e]){let g=Math.abs(m-b);g<o.arch&&(y=Math.max(y,s.R+Math.sqrt(o.arch*o.arch-g*g)-0))}return y},o.flare=m=>(s.flareF??.03)*Math.exp(-Math.pow((m-t)/(s.R*1.5),2))+(s.flareR??.04)*Math.exp(-Math.pow((m-e)/(s.R*1.6),2)),o.fend=m=>(s.fendF||0)*Math.exp(-Math.pow((m-t)/.55,2))+(s.fendR||0)*Math.exp(-Math.pow((m-e)/.6,2)),o}var Tc=(s,t)=>{let e=s.length-1,n=t*e,i=Math.min(Math.floor(n),e-1),r=n-i,o=f=>s[O(f,0,e)],a=nd(1-r)/6,c=(3*r*r*r-6*r*r+4)/6,l=(-3*r*r*r+3*r*r+3*r+1)/6,h=r*r*r/6,u=i===0?[2*s[0][0]-s[1][0],2*s[0][1]-s[1][1]]:o(i-1),d=i===e-1?[2*s[e][0]-s[e-1][0],2*s[e][1]-s[e-1][1]]:o(i+2);return[a*u[0]+c*o(i)[0]+l*o(i+1)[0]+h*d[0],a*u[1]+c*o(i)[1]+l*o(i+1)[1]+h*d[1]]},nd=s=>s*s*s;function bi(s,t,e){let n=s.b,i=s.w(t),r=s.bot(t),o=Math.max(s.top(t),r+.03),a=o-r,c=s.flare(t),l=s.fend(t),h=n.shoulder||.93,u=f=>r+a*f,d=n.crown??.035;return Tc([[i*.93,r],[i*.985+c*.7,u(.1)],[i+c,u(.36)],[i*(n.mid||.985)+c*.8,u(.62)],[i*B(1,h,.35)+c*.6,u(.86)+l*.5],[i*h*.97+c*.2,o+l*1.1],[i*.66,o+d*.35+l*.35],[i*.33,o+d*.85],[0,o+d]],e)}function Tn(s,t,e){let n=s.b,i=s.top(t)+(n.crown??.035)*.2,r=Math.max(s.roof(t),i+.004),o=r-i,a=s.w(t)*(n.shoulder||.93)*(n.gb||.95),c=n.H-s.top(0),l=B(a,n.roofW/2,O(o/c,0,1)),h=O(o/.3,0,1),u=(n.crownR??.05)*O(o/.4,0,1);return Tc([[a,i],[B(a,l,.4),i+(o-u)*.42],[B(a,l,.86),i+(o-u)*.86],[l-.05*h,i+o-u*.8],[l*.62,r-u*.22],[l*.3,r],[0,r]],e)}var il=(s,t,e,n,i)=>{t[e*2]=(Lt[s][0]+O(n,.004,.996)*Lt[s][2])/Lt.W,t[e*2+1]=1-(Lt[s][1]+O(i,.007,.993)*Lt[s][3])/Lt.H},Ac=(s,t,e,n,i,r,o)=>{i=Math.abs(i),t==="side"?il(t,e,n,(o-s.zN)/s.b.L,1-r/2.05):t==="top"?il(t,e,n,(o-s.zN)/s.b.L,i/1.1):il(t,e,n,i/1.1,1-r/2.05)};function wc(s,t,e,n,i){let r=n+1,o=e.length,a=new Float32Array(o*r*3),c=[];e.forEach((x,v)=>{for(let S=0;S<=n;S++){let M=t(s,x,S/n);a.set([M[0],M[1],x],(v*r+S)*3)}});for(let x=0;x<o-1;x++)for(let v=0;v<n;v++){let S=x*r+v;c.push(S,S+1,S+r,S+1,S+r+1,S+r)}let l=new dt;l.setAttribute("position",new Ft(a,3)),l.setIndex(c),l.computeVertexNormals();let h=l.attributes.normal;for(let x=0;x<o;x++){let v=x*r+n,S=h.getY(v),M=h.getZ(v),_=Math.hypot(S,M)||1;h.setXYZ(v,0,S/_,M/_)}let u=(x,v)=>{let S=[0,0,0];for(let _ of[x*r+v,x*r+v+1,(x+1)*r+v,(x+1)*r+v+1])S[0]+=h.getX(_),S[1]+=h.getY(_),S[2]+=h.getZ(_);let M=Math.hypot(...S)||1;return S.map(_=>_/M)},d=0;for(;e[d]<(e[0]+e[o-1])/2;)d++;let f=0;for(;f<n&&u(d,f)[1]<.62;)f++;let p=e.map((x,v)=>{if(v>=o-1||t!==bi)return 0;let S=0,M=0;for(let _=1;_<f;_++){let T=u(v,_);S+=Math.abs(T[0]),M+=Math.abs(T[2])}return M>S?v<o/2?1:2:0}),m=[],y=[],b=[];for(let x of[1,-1])for(let v=0;v<o-1;v++)for(let S=0;S<n;S++){if(i&&!i((e[v]+e[v+1])/2,(S+.5)/n))continue;let M=u(v,S),_=S>=f?"top":"side";p[v]?_=M[1]>.5?"top":p[v]===1?"front":"back":_==="top"&&M[1]<.42&&t===bi&&(_=M[2]<0?"front":"back");let T=v*r+S,w=x>0?[T,T+1,T+r,T+1,T+r+1,T+r]:[T,T+r,T+1,T+1,T+r,T+r+1];for(let E of w){let A=a[E*3],R=a[E*3+1],I=a[E*3+2];m.push(A*x,R,I),y.push(h.getX(E)*x,h.getY(E),h.getZ(E)),Ac(s,_,b,b.length/2,A,R,I)}}let g=new dt;return g.setAttribute("position",new at(m,3)),g.setAttribute("normal",new at(y,3)),g.setAttribute("uv",new at(b,2)),g}function id(s,t,e){let n=s.toNonIndexed(),i=n.attributes.position,r=new Float32Array(i.count*2);for(let o=0;o<i.count;o++)Ac(t,e,r,o,i.getX(o),i.getY(o),i.getZ(o));return n.setAttribute("uv",new Ft(r,2)),n}function qs(s,t,e=0){let n=e?.5:1,i=E=>{let[A,R]=re(Lt.W*E,Lt.H*E);return R.scale(E,E),[A,R]},[r,o]=i(n),[a,c]=i(n*(qs.lite?.5:1)),[l,h]=i(n*(qs.lite?.5:1)),u=t.b,d=u.L,f=2.05;o.fillStyle="#fff",o.fillRect(0,0,Lt.W,Lt.H),c.fillStyle="rgb(255,60,30)",c.fillRect(0,0,Lt.W,Lt.H),h.fillStyle="#000",h.fillRect(0,0,Lt.W,Lt.H);let p={side:(E,A)=>[Lt.side[0]+(E-t.zN)/d*Lt.side[2],Lt.side[1]+(1-A/f)*Lt.side[3]],top:(E,A)=>[Lt.top[0]+(E-t.zN)/d*Lt.top[2],Lt.top[1]+A/1.1*Lt.top[3]],front:(E,A)=>[Lt.front[0]+E/1.1*Lt.front[2],Lt.front[1]+(1-A/f)*Lt.front[3]],back:(E,A)=>[Lt.back[0]+E/1.1*Lt.back[2],Lt.back[1]+(1-A/f)*Lt.back[3]]},m={side:Lt.side[2]/d,top:Lt.top[2]/d,front:Lt.front[2]/1.1,back:Lt.back[2]/1.1},y=(E,A)=>{let R=Lt[E];for(let I of[o,c,h])I.save(),I.beginPath(),I.rect(...R),I.clip();A();for(let I of[o,c,h])I.restore()},b=(E,A,R,I,L)=>{E.beginPath();let k=R.map(D=>p[A](D[0],D[1]));if(L){let D=k.length,F=(U,H)=>[(U[0]+H[0])/2,(U[1]+H[1])/2];if(I){let U=F(k[D-1],k[0]);E.moveTo(...U);for(let H=0;H<D;H++)E.quadraticCurveTo(...k[H],...F(k[H],k[(H+1)%D]))}else{E.moveTo(...k[0]);for(let U=1;U<D-1;U++)E.quadraticCurveTo(...k[U],...U===D-2?k[D-1]:F(k[U],k[U+1]))}}else k.forEach((D,F)=>F?E.lineTo(...D):E.moveTo(...D));I&&E.closePath()},g={fill(E,A,R,I,L=0){b(o,E,A,1,L),o.fillStyle=R,o.fill(),b(c,E,A,1,L),c.fillStyle=`rgb(${I[0]*255},${I[1]*255},${I[2]*255})`,c.fill(),b(h,E,A,1,L),h.fillStyle="#000",h.fill()},line(E,A,R,I,L,k=0){for(let[D,F]of[[o,I],[c,L&&`rgb(${L[0]*255},${L[1]*255},${L[2]*255})`]])F&&(b(D,E,A,0,k),D.lineWidth=R*m[E],D.lineCap="round",D.lineJoin="round",D.strokeStyle=F,D.stroke())},glow(E,A,R,I,L,k=0){b(h,E,A,L,k),L&&(h.fillStyle=I,h.fill()),R&&(h.lineWidth=R*m[E],h.lineCap="round",h.lineJoin="round",h.strokeStyle=I,h.stroke())},cut(E,A,R=0){g.line(E,A,.014,"rgba(12,12,14,.35)",null,R),g.line(E,A,.006,"rgba(5,5,6,.95)",[.1,.9,0],R)},slats(E,A,R,I,L,k){o.save(),b(o,E,A,1,R),o.clip();let D=A.map(et=>p[E](...et)),F=Math.min(...D.map(et=>et[0])),U=Math.max(...D.map(et=>et[0])),H=Math.min(...D.map(et=>et[1])),J=Math.max(...D.map(et=>et[1]));o.strokeStyle=k,o.lineWidth=2;for(let et=1;et<I;et++){let it=et/I;o.beginPath(),L==="h"?(o.moveTo(F,B(H,J,it)),o.lineTo(U,B(H,J,it))):L==="v"?(o.moveTo(B(F,U,it),H),o.lineTo(B(F,U,it),J)):(o.moveTo(B(F-(J-H),U,it),J),o.lineTo(B(F,U+(J-H),it),H)),o.stroke()}o.restore()},x:o,o:c,e:h,V:p,sc:m},x=["#0a0d10",[0,.06,0]],v=["#0c0d0e",[0,.35,.1]],S=["#17181a",[0,.85,0]],M=["#d9dde0",[0,.16,1]];Object.assign(g,{GLASS:x,BLK:v,MAT:S,CHR:M});let _=E=>typeof E=="string"?{n:t.zN,t:t.zT,f:t.zf,r:t.zr}[E[0]]+parseFloat(E.slice(1)||0):E,T=E=>E.map(([A,R])=>[_(A),R]);g.Zs=T,g.tz=_;let w=s.skin;return y("top",()=>{let E=t.gz0,A=t.gz1,R=_(w.ws||0),I=_(w.rw||0),L=u.roofW/2,k=U=>{let H=O((U-E)/(R-E),0,1);return B(t.w(E)*(u.shoulder||.93)*(u.gb||.95)-.1,L-.09,H)},D=U=>{let H=O((A-U)/(A-I),0,1);return B(t.w(A)*(u.shoulder||.93)*(u.gb||.95)-.16,L-.13,H)};if(!w.open){let U=[];for(let J=0;J<=8;J++){let et=B(E+.02,R,J/8);U.push([et,k(et)])}g.fill("top",[[E-.03,-.1],[E-.03,k(E)+.02],...U,[R+.02,-.1]],...v),g.fill("top",[[E+.05,-.1],...U.slice(1).map(([J,et])=>[J-0,et-.035]),[R-.03,-.1]],...x);let H=[];for(let J=0;J<=8;J++){let et=B(I,A-.02,J/8);H.push([et,D(et)])}w.noRear||(g.fill("top",[[I-.02,-.1],...H,[A+.02,-.1]],...v),g.fill("top",[[I+.03,-.1],...H.map(([J,et])=>[J+0,et-.035]),[A-.06,-.1]],...x)),w.roofGlass&&g.fill("top",[[R+.05,-.1],[R+.05,L-.13],[I-.06,L-.14],[I-.06,-.1]],...x),w.roofCol&&g.fill("top",[[R+.02,-.1],[R+.02,L+.1],[I-.02,L+.1],[I-.02,-.1]],...w.roofCol)}let F=_(w.hood||"n0.25");g.cut("top",[[E-.04,0],[E-.05,t.w(E)*.8],[B(E,F,.5),t.w(B(E,F,.5))*.8],[F+.12,t.w(F)*.72],[F,0]],1),g.cut("top",[[A+.05,0],[A+.05,t.w(A)*.74],[t.zT-.12,t.w(t.zT-.12)*.76],[t.zT-.05,0]])}),y("side",()=>{if(w.clad){let A=[];for(let R=0;R<=240;R++){let I=B(t.zN,t.zT,R/240),L=Math.min(Math.abs(I-t.zf),Math.abs(I-t.zr));A.push([I,t.bot(I)+(L<t.arch?.05:w.clad)])}g.fill("side",[[t.zN-.1,0],...A,[t.zT+.1,0]],...S);for(let R of[t.zf,t.zr]){let I=[];for(let L=0;L<=24;L++){let k=Math.PI*L/24;I.push([R+Math.cos(k)*(t.arch+.055+w.clad*.12),u.R+Math.sin(k)*(t.arch+.055+w.clad*.12)])}g.fill("side",[[R+t.arch+.1,0],...I,[R-t.arch-.1,0]],...S)}}else{let E=[];for(let A=0;A<=240;A++){let R=B(t.zN,t.zT,A/240),I=Math.min(Math.abs(R-t.zf),Math.abs(R-t.zr));E.push([R,t.bot(R)+(I<t.arch?.012:.045)])}g.fill("side",[[t.zN-.1,0],...E,[t.zT+.1,0]],...v)}if(w.dlo&&!w.open){let E=T(w.dlo);w.trim&&g.line("side",[...E,E[0],E[1]],.045,w.trim==="chrome"?M[0]:v[0],w.trim==="chrome"?M[1]:v[1],0),g.fill("side",E,...v);let A=E.reduce((I,L)=>I+L[0],0)/E.length,R=E.reduce((I,L)=>I+L[1],0)/E.length;g.fill("side",E.map(([I,L])=>[I+O(A-I,-.03,.03),L+O(R-L,-.022,.022)]),...x);for(let I of w.pillars||[]){let L=_(I);g.fill("side",[[L-.035,.6],[L-.005,2],[L+.05,2],[L+.03,.6]],...v)}}for(let E of w.doors||[])g.cut("side",T(E),1);for(let[E,A]of w.handles||[]){let R=_(E);w.flush?(g.line("side",[[R-.09,A],[R+.09,A]],.03,"rgba(0,0,0,.35)"),g.line("side",[[R-.085,A],[R+.085,A]],.018,"#e9e9e9")):(g.line("side",[[R-.08,A-.012],[R+.08,A-.012]],.034,"rgba(0,0,0,.45)"),g.line("side",[[R-.09,A],[R+.09,A]],.02,...w.trim==="chrome"?M:["#fff"]))}}),w.draw(g,t,y),{map:_i(jt(r,{aniso:8})),orm:_i(jt(a,{linear:1,aniso:4})),em:_i(jt(l,{linear:1}))}}function sl(s,t,e={}){let n={uPaint:{value:new ot(t)},uFlake:{value:e.flake||0},uOrm:{value:s.orm},uEm:{value:s.em},uHead:{value:0},uTail:{value:0},uTurn:{value:new Y}},i=At(new Gn({map:s.map,roughness:1,metalness:1,clearcoat:.8,clearcoatRoughness:.09,envMapIntensity:1,shadowSide:qt}),{near:1,key:"paint",uniforms:n,fHead:"uniform vec3 uPaint; uniform float uFlake,uHead,uTail; uniform vec2 uTurn; uniform sampler2D uOrm,uEm; vec4 gO; varying float vSide;",vHead:"varying float vSide;",vert:"vSide=position.x;",frag:"gO=texture2D(uOrm,vMapUv); { vec3 pc=uPaint; float fl=nh(floor(vMapUv*3000.)); pc*=1.+uFlake*(fl-.4)*.16; diffuseColor.rgb*=mix(vec3(1.),pc,smoothstep(0.,.3,gO.r)); }",rough:"roughnessFactor=mix(gO.g,.34,gO.r);",emis:"metalnessFactor=mix(gO.b,uFlake*.55,gO.r); { vec3 q=texture2D(uEm,vMapUv).rgb; totalEmissiveRadiance+=q.g*vec3(1.,.97,.92)*uHead+q.r*vec3(1.,.035,.02)*uTail+q.b*vec3(1.,.36,.02)*(vSide<0.?uTurn.x:uTurn.y); }"});return i.userData.u=n,i}function es(s,t=0){let e=Ys(s.body),n=s.body,i=[],r=t?26:74,o=M=>i.push(M);for(let M=0;M<=r;M++){let _=M/r;o(B(e.zN,e.zT,_))}for(let M=1;M<(t?4:12);M++){let _=Math.pow(M/(t?4:12),2)*.32;o(e.zN+_),o(e.zT-_)}for(let M of[e.zf,e.zr])for(let _=0;_<=(t?6:16);_++)o(M-e.arch*Math.cos(Math.PI*_/(t?6:16))*.9999);i.sort((M,_)=>M-_);let a=i.filter((M,_)=>!_||M-i[_-1]>.0015),c=t?9:26,l=e.gz0,h=e.gz1,u=[];u.push(wc(e,bi,a,c,s.skin.open?(M,_)=>!(M>l+.02&&M<h-.02&&bi(e,M,_)[0]<e.w(M)*.86):(M,_)=>!(M>l+.1&&M<h-.12&&bi(e,M,_)[0]<Tn(e,M,0)[0]-.012)));for(let[M,_]of[[e.zN,1],[e.zT,-1]]){let T=[],w=[];for(let L=0;L<=c;L++)T.push(bi(e,M,L/c));let E=[],A=[],R=8;for(let L=0;L<=c;L++)for(let k=-R;k<=R;k++){let D=T[L];E.push(D[0]*k/R,D[1],M-_*.045*(1-Math.pow(Math.abs(k/R),3))*Math.sin(Math.PI*O(L/c,0,1)))}for(let L=0;L<c;L++)for(let k=0;k<2*R;k++){let D=L*(2*R+1)+k,F=D+1,U=D+2*R+1,H=U+1;_>0?A.push(D,U,F,F,U,H):A.push(D,F,U,F,H,U)}let I=new dt;I.setAttribute("position",new at(E,3)),I.setIndex(A),I.computeVertexNormals(),u.push(id(I,e,_>0?"front":"back"))}if(!s.skin.open){let M=[];for(let _=0;_<=(t?16:46);_++)M.push(B(l,h,_/(t?16:46)));u.push(wc(e,Tn,M,t?7:20))}let d=new Pt,f=De(u.map(M=>{for(let _ in M.attributes)["position","normal","uv"].includes(_)||M.deleteAttribute(_);return M})),p=qs(s,e,t),m=sl(p,s.colors[0],{flake:s.flake??.5}),y=new lt(f,m);if(y.castShadow=!0,y.receiveShadow=!t,d.add(y),!t){let M=f.attributes.position,_=f.index?f.index.array:Uint32Array.from({length:M.count},(D,F)=>F),T=[];for(let D=0;D<_.length;D+=3){let F=1;for(let U=0;U<3;U++){let H=_[D+U];(M.getZ(H)>l+.12||M.getY(H)<n.H*.42)&&(F=0)}F&&T.push(_[D],_[D+1],_[D+2])}let w=new dt;w.setAttribute("position",M),w.setIndex(T);let E=new lt(w,new ge({color:2303016,side:Zi,fog:!1}));d.add(E);let A=[],R=[],I=l-.12,L=20;for(let D of[-1,1]){let F=A.length/3;for(let U=0;U<=L;U++){let H=bi(e,I,U/L);if(A.push(H[0]*D*.995,H[1]-.004,I,H[0]*D*.995,Math.min(H[1]-.004,.3),I),U<L){let J=F+U*2;R.push(J,J+1,J+2,J+1,J+3,J+2)}}}let k=new dt;k.setAttribute("position",new at(A,3)),k.setIndex(R),d.add(new lt(k,new ge({color:2303016,side:qt,fog:!1})))}let b=At(new xt({color:723724,roughness:.95}),{near:1,key:"dark"}),g=[];for(let M of[e.zf,e.zr]){let _=new Wt(e.arch*.975,e.arch*.975,n.W*.76,t?10:20,1,!1);_.rotateZ(Math.PI/2),_.translate(0,n.R,M),g.push(_.toNonIndexed())}{let M=new xe(n.W*.84,.1,n.L*.86);M.translate(0,n.sill+.08,(e.zN+e.zT)/2),g.push(M.toNonIndexed())}let x=new lt(De(g),b);x.castShadow=!0,d.add(x),d.userData={S:e,mat:m,mesh:y,dark:b,wheels:[],tx:p,well:x};let v={paint:[],black:[],chrome:[]};for(let M of s.extra?s.extra(e,pt):[])v[M.m||"black"].push(M.g.index?M.g.toNonIndexed():M.g);for(let M in v)if(v[M].length){let _=M==="paint"?od(s,m):M==="chrome"?sd():rd(),T=new lt(De(v[M].map(w=>{for(let E in w.attributes)["position","normal","uv"].includes(E)||w.deleteAttribute(E);return w})),_);T.castShadow=!0,T.userData.kind=M,d.add(T),(d.userData.extra=d.userData.extra||[]).push(T)}let S=ld(s,t);for(let[M,_]of[[-1,e.zf],[1,e.zf],[-1,e.zr],[1,e.zr]]){let T=new Pt,w=new Pt;w.add(...S.map(E=>E.clone())),M<0&&(w.rotation.y=Math.PI),T.add(w),T.position.set(M*(n.W/2-n.tw/2-(n.inset??.015)),n.R,_),T.userData.spin=w,d.add(T),d.userData.wheels.push(T)}if(!t)for(let[M,_,T]of[[e.zN-.052+(n.plateF||0),Math.PI,n.plateFy??.36],[e.zT+.052-(n.plateR||0),0,n.plateRy??.55]]){let w=new lt(new Kt(.52,.11),ad(s.plate,s.ev));w.position.set(0,T,M),w.rotation.y=_,d.add(w)}return d}var Sc,Ec,sd=()=>Sc||(Sc=At(new xt({color:14672870,roughness:.16,metalness:1}),{near:1,key:"chr"})),rd=()=>Ec||(Ec=At(new xt({color:1184532,roughness:.42,metalness:.1}),{near:1,key:"blk"}));function od(s,t){let e=At(new Gn({color:s.colors[0],roughness:.34,metalness:(s.flake??.5)*.55,clearcoat:1,clearcoatRoughness:.05}),{near:1,key:"pext"});return t.userData.ext=e,e}var pt={rbox(s,t,e,n,i,r,o,a=0,c=0,l=0){let h=new Xs(s,t,e,3,Math.min(n,s/2,t/2,e/2)*.98);return h.applyMatrix4(new Ut().makeRotationFromEuler(new Oe(a,c,l))),h.translate(i,r,o),h},tube(s,t,e=24,n=8){return new Ns(new Gi(s.map(r=>new P(...r))),e,t,n)},mirrors(s,t,e,n=.2,i=.13,r="paint",o=.02){let a=[];s.mir={x:s.w(e)+o+n*.42,y:t,z:e,w:n,h:i};for(let c of[-1,1]){let l=c*(s.w(e)+o+n*.42),h=new sn(1,18,12),u=h.attributes.position;for(let d=0;d<u.count;d++){let f=u.getX(d),p=u.getY(d),m=u.getZ(d),y=b=>Math.sign(b)*Math.pow(Math.abs(b),.7);u.setXYZ(d,y(f)*n/2,y(p)*i/2,m>0?.02:m*.11)}h.computeVertexNormals(),h.translate(l,t,e),a.push({g:h,m:r}),a.push({g:pt.rbox(.12,.03,.06,.012,c*(s.w(e)+o-.02),t-i*.42,e-.01),m:"black"})}return a}};function ad(s,t){let[e,n]=re(520,110);return n.fillStyle=t?"#b9dcf5":"#f4f4f0",n.fillRect(0,0,520,110),n.strokeStyle="#222",n.lineWidth=4,n.strokeRect(5,5,510,100),n.fillStyle="#15181c",n.font=`800 82px ${de}`,n.textAlign="center",n.textBaseline="middle",n.fillText(s||"12\uAC00 3456",260,59,470),At(new xt({map:jt(e),roughness:.6}),{near:1,key:"plate"})}function ld(s,t=0){let e=s.body,n=e.R,i=e.tw,r=n*(e.rim||.74),o=s.wheel,a=t?18:48,c=_=>{let T=new pi(_.map(w=>new Y(w[0],w[1])),a);return T.rotateZ(-Math.PI/2),T},l=i/2,h=c([[r*.98,-l*.82],[r*1.05,-l*.98],[n*.93,-l*1.02],[n*.985,-l*.86],[n,-l*.55],[n,l*.55],[n*.985,l*.86],[n*.93,l*1.02],[r*1.05,l*.98],[r*.98,l*.82]]),u=c([[r*.88,-l*.8],[r*.93,0],[r*.95,l*.72],[r*.985,l*.86],[r,l*.8]]),d=[],f=[],p=(_,T)=>(T?f:d).push(_.index?_.toNonIndexed():_);p(u);let m=l*.62,y=(_,T,w,E,A,R,I,L=.03)=>{let k=new xe(1,1,1,1,1,3),D=k.attributes.position;for(let F=0;F<D.count;F++){let U=D.getZ(F)+.5,H=B(T,w,U);D.setXYZ(F,B(R,I,U*U)+D.getX(F)*L,D.getY(F)*H*(D.getX(F)>0?.72:1),B(E,A,U))}return k.computeVertexNormals(),k.rotateX(_),k};if(o.t==="disc"||o.t==="aero"){p(c([[.001,m*.9],[r*.35,m*.98],[r*.8,m*1.05],[r*.93,m*.95]]));for(let _=0;_<o.n;_++)p(y(_/o.n*Ot,o.w*n*.6,o.w*n,r*.42,r*.9,m*1.02,m*1.06,.012),o.t==="disc"?0:1)}else for(let _=0;_<o.n;_++){let T=_/o.n*Ot;if(o.t==="twin")p(y(T-.1,o.w*n*.6,o.w*n*.55,r*.16,r*.95,m*.75,m*1.15)),p(y(T+.1,o.w*n*.6,o.w*n*.55,r*.16,r*.95,m*.75,m*1.15));else if(o.t==="turbine"){let w=y(0,o.w*n,o.w*n*1.3,r*.2,r*.94,m*.9,m*1,.02);w.rotateX(T);let E=w.attributes.position;for(let A=0;A<E.count;A++){let R=E.getY(A),I=E.getZ(A),L=Math.hypot(R,I),k=L/r*.55,D=Math.cos(k),F=Math.sin(k);E.setY(A,R*D-I*F),E.setZ(A,R*F+I*D)}w.computeVertexNormals(),p(w)}else p(y(T,o.w*n*(o.t==="taper"?1.5:1),o.w*n*(o.t==="taper"?.6:1),r*.14,r*.95,m*(o.deep??.8),m*1.12,.035))}p(c([[.001,m*1.06],[r*.13,m*1.02],[r*.17,m*.7]]));{let _=c([[r*.3,-l*.1],[r*.78,-l*.1],[r*.78,l*.06],[r*.3,l*.06]]);p(_,1)}let b=_=>De(_.map(T=>{for(let w in T.attributes)["position","normal","uv"].includes(w)||T.deleteAttribute(w);return T})),g=(_,T,w,E)=>At(new xt({color:_,roughness:T,metalness:w,side:qt}),{near:1,key:E}),x=new lt(h.toNonIndexed(),g(1315861,.88,0,"tire")),v=new lt(b(d),g(o.c||12041409,o.r??.28,o.m??.95,"rim")),S=new lt(b(f),g(4869199,.5,.8,"disc"));x.castShadow=!0;let M=[x,v,S];if(!t&&o.cal){let _=new Xs(i*.4,r*.34,r*.62,2,.015);_.translate(l*.1,0,-r*.6),M.push(new lt(_,g(o.cal,.35,.1,"cal")))}return M}var go=class{constructor(t){this.w=this.h=1,this.r=t;let e=this.scene=new Ye,n=new ji(t),i=new Ye;i.background=new ot(.1,.1,.105);let r=(p,m,y,b,g,x)=>{let v=new lt(new Kt(p,m),new ge({color:new ot(x,x,x),side:qt}));v.position.set(y,b,g),v.lookAt(0,0,0),i.add(v)};r(9,2.4,0,6,.5,9),r(1.2,7,-7,2.6,2,5),r(1.2,7,7,2.6,2,4),r(7,1,0,2.6,8,3);let o=new lt(new Kt(40,40).rotateX(-Math.PI/2),new ge({color:new ot(.22,.22,.22)}));o.position.y=-1.2,i.add(o),this.env=n.fromScene(i,.02).texture,e.environment=this.env,e.environmentIntensity=1,this.key=new xi(16777215,1.5),this.key.position.set(-3,9,5),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),Object.assign(this.key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:22}),this.key.shadow.radius=9,this.key.shadow.blurSamples=16,this.key.shadow.bias=-6e-4,this.key.shadow.intensity=.75,e.add(this.key,new gi(16777215,8947848,.5));let a=5,c=[],l=[],h=14,u=60,d=[[46,0]];for(let p=0;p<=h;p++){let m=p/h*Math.PI/2;d.push([-4.6-Math.sin(m)*a,a-Math.cos(m)*a])}d.push([-9.6,30]),d.forEach(([p,m])=>c.push(-u,m,p,u,m,p));for(let p=0;p<d.length-1;p++)l.push(p*2,p*2+1,p*2+2,p*2+1,p*2+3,p*2+2);let f=new dt;f.setAttribute("position",new at(c,3)),f.setIndex(l),f.computeVertexNormals(),this.wall=new lt(f,new xt({roughness:.95,envMapIntensity:.55})),this.wall.receiveShadow=!0,e.add(this.wall);{let[p,m]=re(256,256),y=m.createRadialGradient(128,128,20,128,128,126);y.addColorStop(0,"rgba(0,0,0,.62)"),y.addColorStop(.55,"rgba(0,0,0,.34)"),y.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=y,m.fillRect(0,0,256,256),this.ao=new lt(new Kt(3.1,6.3).rotateX(-Math.PI/2),new ge({map:jt(p),transparent:!0,depthWrite:!1,toneMapped:!1})),this.ao.position.y=.006}this.txt=new lt(new Kt(1,1),new ge({transparent:!0,depthWrite:!1})),this.txt.position.set(0,3.1,-4.5),e.add(this.txt),this.turn=new Pt,e.add(this.turn),this.turn.add(this.ao),this.cam=new Wn(26,1,.1,120),this.yaw=.62,this.yawT=.62,this.lift=0,this.cache=new Map,this.wc=new ot,this.slide=0}name(t){let e=this.h>this.w,n=e?"Plate Narrow":"Plate";this.plate=n;let[i,r]=re(2048,900);r.fillStyle=t.ink,r.textAlign="center",r.textBaseline="alphabetic";let o=700,a=()=>(r.font=`italic 900 ${o}px '${n}','Arial Black',sans-serif`,r.measureText(t.name)),c=a(),l=c.actualBoundingBoxLeft+c.actualBoundingBoxRight;o=Math.min(1080,o*1960/l),c=a();let h=c.actualBoundingBoxAscent,u=c.actualBoundingBoxDescent;this.txtH=h+u,this.txtR=(c.actualBoundingBoxLeft+c.actualBoundingBoxRight)/this.txtH,r.fillText(t.name,1024+(c.actualBoundingBoxLeft-c.actualBoundingBoxRight)/2,450+(h-u)/2),this.txt.material.map&&this.txt.material.map.dispose(),this.txt.material.map=_i(jt(i,{aniso:8})),this.txt.material.needsUpdate=!0}show(t,e,n=0){let i=this.cache.get(t.id);if(!i)for(i=es(t),this.cache.set(t.id,i);this.cache.size>(this.keep||4);){let o=[...this.cache.keys()].find(a=>a!==t.id&&a!==this.id)??[...this.cache.keys()].find(a=>a!==t.id);this.drop(o)}this.car&&this.car!==i&&this.turn.remove(this.car),this.car=i,this.id=t.id,this.spec=t,this.turn.add(i),this.paint(e);let r=i.userData.mat.userData.u;r.uHead.value=2.2,r.uTail.value=1.2,this.name(t),this.wall.material.color.set(t.wall),this.wc.set(t.wall),this.scene.background=this.wc.clone(),this.slide=n*9,this.ao.scale.set(t.body.W/1.9,1,t.body.L/4.8),this.ao.position.z=(i.userData.S.zN+i.userData.S.zT)/2,this.turn.position.z=0}trim(){let t=this.keep;this.keep=1;for(let e of[...this.cache.keys()])e!==this.id&&this.drop(e);this.keep=t}drop(t){let e=this.cache.get(t);e&&(this.cache.delete(t),e===this.car&&this.turn.remove(e),e.traverse(n=>{n.geometry&&n.geometry.dispose();let i=n.material;if(i){i.map&&i.map.dispose();let r=i.userData.u;r&&r.uOrm&&(r.uOrm.value.dispose(),r.uEm.value.dispose()),i.dispose()}}))}paint(t){let e=this.car.userData.mat;e.userData.u.uPaint.value.set(t),e.userData.ext&&e.userData.ext.color.set(t)}size(t,e,n){this.w=t,this.h=e,this.spec&&this.plate!==(e>t?"Plate Narrow":"Plate")&&this.name(this.spec),this.bottom=n;let i=t/e;this.cam.aspect=i,this.cam.updateProjectionMatrix()}tick(t,e){this.yaw=Vt(this.yaw,this.yawT+Math.sin(e*.22)*.06,6,t),this.slide=Vt(this.slide,0,7,t);let n=this.w/this.h,i=n<.9;this.turn.rotation.y=-Math.PI+this.yaw,this.turn.position.x=this.slide;let r=i?40:26;this.cam.fov!==r&&(this.cam.fov=r,this.cam.updateProjectionMatrix());let o=Math.tan(r*Math.PI/360),a=(this.h-this.bottom)/this.h,c=i?5.3:6.4,l=Math.max(c/(2*o*n),(i?4.4:2.95)/(2*o*Math.max(a,.4))),h=1.5+this.lift,u=1-2*a*(i?.72:.74),d=Math.atan2(.62-h,l)-Math.atan(u*o);this.cam.position.set(0,h,l),this.cam.rotation.set(d,0,0);let f=l+4.5,p=2*o*f,m=Math.min(p*a*(i?.4:.52),2*o*n*f*.92/this.txtR),y=m*2048/this.txtH;this.txt.scale.set(y,y*900/2048,1);let b=1-2*a*(i?.33:.36);if(this.txt.position.y=h+f*Math.tan(d+Math.atan(b*o)),this.car)for(let g of this.car.userData.wheels)g.userData.spin.rotation.x=this.slide*1.2}};var cd="varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",hd=`varying vec2 vU; uniform sampler2D t; uniform vec2 px; uniform float first,ex; vec3 s(vec2 o){ return min(texture2D(t,vU+o*px).rgb,vec3(14.)); }
float w(vec3 c){ return first>.5?1./(1.+max(c.r,max(c.g,c.b))*ex):1.; }
void main(){ vec3 a=s(vec2(0.)),b=s(vec2(-1.,-1.)),c=s(vec2(1.,-1.)),d=s(vec2(-1.,1.)),e=s(vec2(1.,1.)); float wa=w(a)*4.,wb=w(b),wc=w(c),wd=w(d),we=w(e); vec3 q=(a*wa+b*wb+c*wc+d*wd+e*we)/(wa+wb+wc+wd+we);
 if(first>.5){ float l=max(q.r,max(q.g,q.b))*ex; q*=smoothstep(.75,2.6,l); } gl_FragColor=vec4(max(q,vec3(0.)),1.); }`,ud="varying vec2 vU; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=texture2D(t,vU+vec2(-px.x,0.)).rgb+texture2D(t,vU+vec2(px.x,0.)).rgb+texture2D(t,vU+vec2(0.,-px.y)).rgb+texture2D(t,vU+vec2(0.,px.y)).rgb; c=c*.125+texture2D(t,vU).rgb*.5; gl_FragColor=vec4(c*k,1.); }",fd=`varying vec2 vU; uniform sampler2D t,g; uniform vec2 px,size; uniform float bloom,vig,sharp,uT,con,sat; uniform vec3 sh,hi;
float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
void main(){ vec3 c=texture2D(t,vU).rgb;
 if(sharp>0.){ vec3 a=texture2D(t,vU+vec2(px.x,0.)).rgb+texture2D(t,vU-vec2(px.x,0.)).rgb+texture2D(t,vU+vec2(0.,px.y)).rgb+texture2D(t,vU-vec2(0.,px.y)).rgb; a*=.25; vec3 d=c-a; float m=max(c.g,a.g)+.04; c+=clamp(d,-m*.22,m*.22)*sharp; }
 c=max(c,vec3(0.))+texture2D(g,vU).rgb*bloom; vec2 v=(vU-.5)*vec2(min(size.x/size.y,1.5),min(size.y/size.x,1.5)); c*=1.-vig*smoothstep(.12,.85,dot(v,v)*1.6);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 vec3 q=gl_FragColor.rgb; float l=dot(q,vec3(.2126,.7152,.0722)); q=mix(vec3(l),q,sat); q*=mix(sh,hi,smoothstep(.0,.55,l)); q=pow(max(q,vec3(0.)),vec3(mix(.86,1.,smoothstep(.0,.22,l)))); q=mix(q,q*q*(3.-2.*q)*1.02,con); gl_FragColor.rgb=max(q,vec3(0.));
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(h(gl_FragCoord.xy+fract(uT)*61.)-.5)*.012;
}`,xo=class{static ok(t){return t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float")}constructor(t,e=4){this.r=t,this.samples=e,this.cam=new Yi(-1,1,1,-1,0,1),this.scene=new Ye;let n=new dt;n.setAttribute("position",new at([-1,-1,0,3,-1,0,-1,3,0],3)),this.tri=new lt(n),this.tri.frustumCulled=!1,this.scene.add(this.tri),this.scene.matrixWorldAutoUpdate=!1;let i=(o,a,c={})=>new Le({vertexShader:cd,fragmentShader:o,uniforms:Object.fromEntries(Object.entries(a).map(([l,h])=>[l,{value:h}])),depthTest:!1,depthWrite:!1,toneMapped:!1,...c}),r=()=>new Y;this.down=i(hd,{t:null,px:r(),first:0,ex:1}),this.up=i(ud,{t:null,px:r(),k:1},{blending:Os,transparent:!0}),this.last=i(fd,{t:null,g:null,px:r(),size:r(),bloom:.42,vig:.2,sharp:0,uT:0,con:.14,sat:1.08,sh:new P(1,1,1),hi:new P(1,1,1)},{toneMapped:!0}),this.rt=new Hn(4,4,{type:ho,samples:e}),this.rt.texture.generateMipmaps=!1,this.mips=[];for(let o=0;o<5;o++){let a=new Hn(4,4,{type:ho,depthBuffer:!1});a.texture.generateMipmaps=!1,this.mips.push(a)}this.w=this.h=0}size(){let t=this.r.getDrawingBufferSize(dd),e=Math.max(8,t.x),n=Math.max(8,t.y);e===this.w&&n===this.h||(this.w=e,this.h=n,this.rt.setSize(e,n),this.mips.forEach((i,r)=>i.setSize(Math.max(2,e>>r+1),Math.max(2,n>>r+1))))}pass(t,e){this.tri.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}begin(){this.size(),this.r.setRenderTarget(this.rt)}end(t={}){let e=this.r,n=this.down.uniforms,i=this.up.uniforms,r=this.last.uniforms,o=e.autoClear,a=e.shadowMap.autoUpdate;e.autoClear=!1,e.shadowMap.autoUpdate=!1,n.ex.value=e.toneMappingExposure;let c=this.rt;this.mips.forEach((l,h)=>{n.t.value=c.texture,n.px.value.set(1/c.width,1/c.height),n.first.value=h?0:1,this.pass(this.down,l),c=l});for(let l=this.mips.length-1;l>0;l--){let h=this.mips[l],u=this.mips[l-1];i.t.value=h.texture,i.px.value.set(1/h.width,1/h.height),i.k.value=.9,this.pass(this.up,u)}r.t.value=this.rt.texture,r.g.value=this.mips[0].texture,r.px.value.set(1/this.w,1/this.h),r.size.value.set(this.w,this.h),r.uT.value=(r.uT.value+.137)%1;for(let l in t)if(t[l]!==void 0){let h=r[l];h.value&&h.value.isVector3?h.value.set(...t[l]):h.value=t[l]}this.pass(this.last,null),e.autoClear=o,e.shadowMap.autoUpdate=a}dispose(){this.rt.dispose(),this.mips.forEach(t=>t.dispose())}},dd=new Y;async function yo(s,t,e,n=1e4){let i=s.compile(t,e),r=performance.now();for(;i.size&&performance.now()-r<n;){for(let o of i){let a=s.properties.get(o).currentProgram;(!a||a.isReady())&&i.delete(o)}i.size&&await new Promise(o=>setTimeout(o,12))}}var Ge=P,pd=Ut,ns=4.6,ve=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.r=[],this.i=[]}v(t,e,n,i,r,o,a,c,l,h){return this.p.push(t,e,n),this.n.push(i,r,o),this.u.push(a,c),l&&this.r.push(l[0],l[1],l[2]||0,l[3]||0),h&&this.c.push(h[0],h[1],h[2]),this.p.length/3-1}q(t,e,n,i){this.i.push(t,e,n,e,i,n)}make(){let t=new dt;return t.setAttribute("position",new at(this.p,3)),t.setAttribute("normal",new at(this.n,3)),t.setAttribute("uv",new at(this.u,2)),this.r.length&&t.setAttribute("aRd",new at(this.r,4)),this.c.length&&t.setAttribute("color",new at(this.c,3)),t.setIndex(this.i),t}get empty(){return!this.i.length}},md=s=>`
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
diffuseColor.rgb=asp;`,gd=`
vec3 bn=abs(vBn); float u=bn.x>.5?vBp.z:vBp.x, v=vBp.y; float seed=floor(vBi.w*1024.+.5)/1024.; float W=floor((bn.x>.5?vBi.z:vBi.x)*32.+.5)/32., H=vBi.y;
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
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.83,.88),uSnow*max(step(.5,bn.y)*.9,.0));`,vo=class{constructor(t,e){this.scene=t,this.renderer=e,this.chunks=new Map,this.queue=[],this.root=new Pt,t.add(this.root);let n=pc(),i=mc();this.tx={as:n,gr:i,fol:_c(),glow:bc()},this.uB={value:new Ge(0,0,0)},this.spin=[],this.mats=new Map,this.dummy=new fe,this.common()}common(){let t=this.tx.fol,e="float gRough=1.,gRetro=0.,gWetK=.5,gFlat=0.; vec3 gEm=vec3(0.);";this.head=e,this.fol=At(new xt({map:t,side:qt,alphaTest:.42,roughness:1,metalness:0,envMapIntensity:.75}),{ird:1,key:"fol",normal:"normal=normalize(vNormal);",vert:"float sway=uTime*1.3+instanceMatrix[3].x*.7+instanceMatrix[3].z*.5; transformed.x+=sin(sway+position.y)*.018*position.y; transformed.z+=cos(sway*.8+position.x)*.012*position.y;",vHead:"uniform float uTime;",frag:"diffuseColor.rgb*=1.5; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.82,.87),uSnowy*clamp(.22+.55*smoothstep(-.35,.75,normalize(vWn).y)+(ns(vWp.xz*2.3+vWp.y*3.1)-.5)*.75,0.,.86));",out:"outgoingLight+=gA*directionalLights[0].color*pow(max(dot(-gV,uSun),0.),3.)*.09*(1.-vRd.w);"}),this.trunk=At(new xt({color:5917244,roughness:1,envMapIntensity:.5}),{ird:1,key:"trunk"}),this.steel=At(new xt({color:12172994,roughness:.48,metalness:.75,side:qt}),{rd:1,key:"steel"}),this.conc=At(new xt({color:11052704,roughness:.92,side:qt,map:this.tx.gr.map}),{rd:1,tun:1,key:"conc",frag:"diffuseColor.rgb=vec3(.40,.385,.36)*(.86+diffuseColor.g*1.1); diffuseColor.rgb*=.9+.2*ns(vRd.yz*vec2(.5,2.)); diffuseColor.rgb*=1.-.55*smoothstep(.02,.0,abs(fract(vRd.y/6.)-.5)-.485+.5)*0.; diffuseColor.rgb*=1.-.22*ns(vWp.xz*.6+vWp.y*.4)*smoothstep(.3,.9,ns(vWp.xz*.15)+.2); diffuseColor.rgb*=1.-uWet*.25;"}),this.prop=At(new xt({vertexColors:!1,roughness:.7,metalness:.1}),{ird:1,key:"prop"}),this.wire=new Vi({color:1382427,transparent:!0,opacity:.55,fog:!1}),this.pointMat=new Le({transparent:!0,depthWrite:!1,blending:Os,uniforms:{map:{value:this.tx.glow},k:{value:400},uFogD:bt.uFogD,gain:{value:1}},vertexShader:"attribute vec4 aC; varying vec3 vC; uniform float k,uFogD; void main(){ vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; float d=-m.z; vC=aC.rgb*exp(-pow(d*uFogD*.8,1.35)); gl_PointSize=clamp(aC.a*k/max(d,.5),1.5,220.); }",fragmentShader:`uniform sampler2D map; uniform float gain; varying vec3 vC; void main(){ float a=texture2D(map,gl_PointCoord).a; a*=a; gl_FragColor=vec4(vC*a*gain,1.);
#include <colorspace_fragment>
}`}),this.portalMat=this.conc,this.buildSigns(),this.geos()}buildSigns(){let[t,e]=re(1024,512);e.textAlign="center",e.textBaseline="middle";let n=(h,u,d,f,p)=>{e.save(),e.translate(h*128,u*128),p(d*128,f*128),e.restore()};[30,50,60,110].forEach((h,u)=>n(u,0,1,1,()=>{e.fillStyle="#c9201f",e.beginPath(),e.arc(64,64,62,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(64,64,48,0,7),e.fill(),e.fillStyle="#111",e.font=`700 ${h>99?46:60}px ${de}`,e.fillText(h,64,68)})),[1,-1].forEach((h,u)=>n(4+u,0,1,1,()=>{e.lineJoin="round",e.beginPath(),e.moveTo(64,10),e.lineTo(122,114),e.lineTo(6,114),e.closePath(),e.lineWidth=12,e.strokeStyle="#c9201f",e.fillStyle="#f6c21c",e.stroke(),e.fill(),e.strokeStyle="#111",e.lineWidth=9,e.beginPath(),e.moveTo(64-h*12,100),e.bezierCurveTo(64-h*12,72,64+h*14,76,64+h*12,48),e.stroke(),e.fillStyle="#111",e.beginPath(),e.moveTo(64+h*12,36),e.lineTo(64+h*12+12,54),e.lineTo(64+h*12-12,54),e.fill()})),[1,-1].forEach((h,u)=>n(6+u,0,1,1,()=>{e.fillStyle="#f3bd17",e.fillRect(14,2,100,124),e.fillStyle="#141414",e.beginPath();let d=f=>64+h*f;e.moveTo(d(-30),10),e.lineTo(d(4),10),e.lineTo(d(38),64),e.lineTo(d(4),118),e.lineTo(d(-30),118),e.lineTo(d(4),64),e.fill()}));let i=(h,u,d,f,p)=>n(h,u,4,1.5,(m,y)=>{e.fillStyle="#0b6b41",e.fillRect(0,0,m,y),e.strokeStyle="#fff",e.lineWidth=5,e.strokeRect(8,8,m-16,y-16),e.fillStyle="#fff",e.textAlign="left",e.font=`700 66px ${de}`,e.fillText(d[0],40,62),e.fillText(f[0],40,134),e.textAlign="right",e.fillText(d[1],m-92,62),e.fillText(f[1],m-92,134),e.font=`600 34px ${de}`,e.fillText("km",m-34,72),e.fillText("km",m-34,144)});[80,90,70,100].forEach((h,u)=>n(u,1,1,1,()=>{e.fillStyle="#c9201f",e.beginPath(),e.arc(64,64,62,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(64,64,48,0,7),e.fill(),e.fillStyle="#111",e.font=`700 ${h>99?46:60}px ${de}`,e.fillText(h,64,68)})),i(4,1,["\uC2E0\uD0C4\uC9C4","8"],["\uB300\uC804","19"]),i(0,2.5,["\uD68C\uB355\uBD84\uAE30\uC810","3"],["\uC11C\uB300\uC804","14"]),i(4,2.5,["\uD310\uAD50","121"],["\uC11C\uC6B8","138"]),this.signTex=jt(t,{aniso:8}),this.sign=At(new xt({map:this.signTex,roughness:.5,side:qt,alphaTest:.5}),{rd:1,retro:1,key:"sign",out:"if(!gl_FrontFacing) outgoingLight=vec3(.18)*(.2+outgoingLight.g*.5);"});let[r,o]=re(1024,1024),a=ee(3);o.textAlign="center",o.textBaseline="middle";let c=["\uB9DB\uB098\uBD84\uC2DD","\uBCC4\uBE5B\uC57D\uAD6D","\uC624\uB298\uAF43\uC9D1","\uB2EC\uD33D\uC774\uCC45\uBC29","\uB3D9\uB124\uBE75\uC9D1","\uCCAD\uCD98\uD3EC\uCC28","24\uC2DC\uB9C8\uD2B8","\uD55C\uC194\uCE58\uACFC","\uBBF8\uC18C\uC548\uACFC","\uAC00\uC628\uB178\uB798\uBC29","\uC0C8\uBCBD\uAD6D\uBC25","\uC740\uD558\uC138\uD0C1","\uACE8\uBAA9\uCEE4\uD53C","\uBC14\uB978\uD55C\uC758\uC6D0","\uD558\uB298\uB3C5\uC11C\uC2E4","\uC61B\uB0A0\uD1B5\uB2ED","\uD574\uBB3C\uCE7C\uAD6D\uC218","\uC2A4\uD130\uB514\uCE74\uD398","\uD55C\uBE5B\uD0DC\uAD8C\uB3C4","\uC18C\uB9AC\uD53C\uC544\uB178","\uD070\uAE38\uBD80\uB3D9\uC0B0","\uB9CC\uB450\uC9D1","\uB2F9\uAD6C\uC7A5","\uBCFC\uB9C1\uC7A5","\uACE0\uAE30\uAD7D\uB294\uC9D1","\uCC38\uC0C8\uBC29\uC557\uAC04","\uB450\uBD80\uB9C8\uC744","\uB2E8\uACE8\uBBF8\uC6A9\uC2E4","\uB77C\uBA74\uC5F0\uAD6C\uC18C","\uCD08\uBC25\uC9D1","\uC804\uACE8\uC9D1","\uB728\uAC1C\uBC29"],l=[["#1b3f8f","#fff"],["#c62a2a","#fff"],["#f3efe4","#23211d"],["#0f6b52","#fff"],["#f2b51d","#231a06"],["#23262b","#ffd36b"],["#e8612c","#fff"],["#fff","#c2262e"],["#5b2a86","#fff"],["#111417","#7fe3ff"]];c.forEach((h,u)=>{let d=u%4*256,f=Math.floor(u/4)*64,p=l[u%l.length];o.fillStyle=p[0],o.fillRect(d,f,256,64),o.fillStyle=p[1],o.font=`800 ${h.length>5?40:46}px ${de}`,o.fillText(h,d+128,f+34,236)});for(let h=0;h<16;h++){let u=c[(h*5+2)%32],d=l[(h*3+1)%l.length],f=h*64;o.fillStyle=d[0],o.fillRect(f,512,64,256),o.fillStyle=d[1];let p=u.length,m=Math.min(48,236/p);o.font=`800 ${m}px ${de}`,[...u].forEach((y,b)=>o.fillText(y,f+32,640+(b-(p-1)/2)*m*1.05))}this.shopTex=jt(r,{aniso:4}),this.shop=At(new xt({map:this.shopTex,roughness:.5,side:qt}),{rd:1,key:"shop",uniforms:{uB:this.uB},fHead:"uniform vec3 uB;",out:"outgoingLight+=gA*uB.z*1.25*vRd.w;"})}geos(){let t=(g,x,v,S,M,_,T,w,E)=>{let A=T%4/4+.004,R=T<4?.504:.004,I=.242,L=.492,k=new Oe(M,_,0,"YXZ"),D=g.p.length/3;for(let[F,U]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let H=new Ge(F*v/2,U*S/2,0).applyEuler(k).add(x),J=H.clone().sub(w);J.y+=E,J.normalize(),g.v(H.x,H.y,H.z,J.x,J.y,J.z,A+(F+1)/2*I,R+(U+1)/2*L)}g.q(D,D+1,D+2,D+3)},e=ee(12),n=this.g={},i=(g,x,v,S)=>{let M=new ve,_=new Ge(0,S-v*.25,0);for(let T=0;T<g;T++){let w=e()*Ot,E=e(),A=Math.sqrt(1-Math.pow(E*2-1,2))*(.55+e()*.42);t(M,new Ge(Math.cos(w)*A*x,S+(E-.5)*v,Math.sin(w)*A*x),2.5+e()*1.3,2.5+e()*1.3,(e()-.5)*1.3,e()*Ot,0,_,.4)}return M.make()};n.broad=i(30,2.7,4.6,5.1),n.broad2=i(24,2.2,5.6,5.9);let r=new ve;{let g=new Ge(0,6,0);for(let x=0;x<7;x++){let v=e()*Ot,S=5.2+x*.72,M=4-Math.floor(x/3);for(let _=0;_<M;_++){let T=v+_/M*Ot,w=(2.1-x*.18)*(.6+e()*.5);t(r,new Ge(Math.cos(T)*w,S+e()*.4,Math.sin(T)*w),3,1.9,-.75+e()*.5,Math.PI/2-T,1,g,.5)}}}n.pine=r.make();let o=new ve;{let g=new Ge(0,3,0);for(let x=0;x<11;x++){let v=1.6+x*.95,S=3*(1-x/12.5),M=e()*Ot;for(let _=0;_<4;_++){let T=M+_/4*Ot;t(o,new Ge(Math.cos(T)*S*.42,v,Math.sin(T)*S*.42),S*1.15,S*.95,-.5,Math.PI/2-T,1,g,.35)}}}n.con=o.make();let a=(g,x,v)=>{let S=new ve,M=new Ge(0,v*.3,0);for(let _ of[0,Math.PI/2])t(S,new Ge(0,v/2,0),x,v,0,_,g,M,.6);return S.make()};n.farB=a(2,7.6,8.4),n.farC=a(3,6,12.4),n.bare=a(7,7.4,8.4),n.grass=a(4,.85,.5),n.reed=a(5,1.3,1.9),n.bush=a(6,2.1,1.5);let c=new Wt(.1,.2,5.4,7,1);c.translate(0,2.7,0),n.trunk=c;let l=new xe(1,1,1);l.translate(0,.5,0),n.box=l;let h=new Wt(.5,.5,1,10,1);h.translate(0,.5,0),n.cyl=h;let u=new Wt(.03,.17,.7,14,1);u.translate(0,.37,0),n.cone=u;let d=(g,x,v,S,M,_=9)=>{let T=new hi(S,M,3,_),w=T.attributes.position;for(let E=0;E<w.count;E++){let A=Math.atan2(w.getZ(E),w.getX(E)),R=1+.1*Math.cos(A*_);w.setX(E,w.getX(E)*R),w.setZ(E,w.getZ(E)*R)}return T.computeVertexNormals(),T.translate(g,x,v),T},f=(g,x,v,S)=>{let M=new hi(S,v,3,8);return M.rotateZ(Math.PI/2),M.translate(g,x,0),M};n.cactus=De([d(0,1.9,0,.26,3.6),f(.45,2,.55,.17),d(.8,2.55,0,.17,.95),f(-.4,1.5,.5,.16),d(-.72,2.15,0,.16,1.1)]);let p=new Us(1,1),m=p.attributes.position;for(let g=0;g<m.count;g++){let x=.78+.4*Zn(Math.round(m.getX(g)*50),Math.round(m.getY(g)*50+m.getZ(g)*131));m.setXYZ(g,m.getX(g)*x,m.getY(g)*x,m.getZ(g)*x)}p.computeVertexNormals(),p.setIndex([...Array(m.count).keys()]),n.rock=p;let y=new Wt(1.05,2,1,14,1);y.translate(0,.5,0),n.tower=y;let b=new hi(1.5,5.5,4,12);b.rotateX(Math.PI/2),n.nacelle=b,n.blades=De([0,1,2].map(g=>{let x=new xe(1,30,.35,1,8,1),v=x.attributes.position;for(let S=0;S<v.count;S++){let M=(v.getY(S)+15)/30,_=(.9+1.5*q(0,.16,M))*(1-M*.78);v.setX(S,v.getX(S)*_+.2),v.setY(S,M*30+.8)}return x.computeVertexNormals(),x.rotateZ(g*Ot/3),x})),this.white=At(new xt({color:14672612,roughness:.5}),{key:"white"})}surface(t,e,n){let i=t+(e.key||"");if(this.mats.has(i))return this.mats.get(i);let r=this.asphalt(t+(e.key||""),e,n);return this.mats.set(i,r),r}enter(t){this.c!==t&&(this.c=t,this.id=t.kind,this.road.c=t,this.road.half=t.half,this.roadMat=this.surface("real",t,t.kind))}here(t){this.road.map&&(this.now=this.road.prof(t),this.enter(this.now))}isCross(t){return this.road.map?this.road.xs.has(t):this.id==="city"&&(t%3+3)%3===1}asphalt(t,e,n){let i=e.cls?e.cls:n==="city"?3:n==="highway"?2:n==="track"?4:1,r=this.tx.as;return At(new xt({map:r.map,normalMap:r.normalMap,normalScale:new Y(.55,.55),roughness:.93,metalness:0,envMapIntensity:.9}),{rd:1,tun:1,road:1,key:"road"+t,define:`#define CLASS ${i}
${e.dirt?`#define DIRT
`:""}${n==="city"?`#define WALK
`:""}`,fHead:this.head,frag:md(e),rough:"roughnessFactor=gRough;",normal:"normal=normalize(mix(normal,normalize(vNormal),clamp(gFlat*.94+uSnow*.5,0.,1.)));",out:`outgoingLight+=gRetro*headLight(vec3(0.,1.,0.),gV,1.,gA)*2.2;
{ if(uWet>0.){ // \uC816\uC740 \uB178\uBA74\uC5D0 \uBE44\uCE58\uB294 \uBD88\uBE5B
 vec3 R=reflect(-gV,mix(gN,vec3(0.,1.,0.),.9)); for(int i=0;i<4;i++){ vec4 P=uLampP[i]; if(P.w<=0.) continue; vec3 L=normalize(P.xyz-vWp); float m=pow(max(dot(normalize(vec3(R.x,R.y*.22,R.z)),normalize(vec3(L.x,L.y*.22,L.z))),0.),900.); outgoingLight+=uLampC*m*(.25+gFlat)*2.2*(1.-gRough); } } }`})}start(t,e,n){this.clear(),this.spin.length=0;for(let o of this.mats.values())o.dispose();this.mats.clear(),this.landMat&&this.landMat.dispose(),this.road=n?new Vs(n):new Ws(t,e);let i=t,r=this.c=this.now=this.road.c;if(t=this.id=n?r.kind:this.road.id,this.roadMat=this.surface(n?"real":i,r,t),this.landMat=At(new xt({map:this.tx.gr.map,normalMap:this.tx.gr.normalMap,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.7}),{rd:1,ground:1,key:"land",frag:"diffuseColor.rgb*=4.4; { float b=ns(vWp.xz*.35)*.5+ns(vWp.xz*1.7)*.3+ns(vWp.xz*.06)*.4; diffuseColor.rgb*=.62+b*.72; } diffuseColor.rgb*=1.-uWet*.3; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.83,.88),uSnowy*smoothstep(.45,.8,normalize(vWn).y)*.95);"}),this.bMat||(this.bMat=At(new xt({color:16777215,roughness:.9,metalness:0}),{key:"bld",vHead:"attribute vec4 iB; varying vec4 vBi; varying vec3 vBp,vBn;",vert:"vBi=iB; vBp=position*vec3(iB.x,iB.y,iB.z); vBn=normal;",uniforms:{uB:this.uB},fHead:this.head+"varying vec4 vBi; varying vec3 vBp,vBn; uniform vec3 uB;",frag:gd,rough:"roughnessFactor=gRough;",emis:"totalEmissiveRadiance+=gEm;"})),!this.sea){this.seaMat=new Le({uniforms:{...bt,hor:{value:new ot},top:{value:new ot},sunC:{value:new ot},deepC:{value:new ot}},vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vW; uniform float uTime,uWet; uniform vec3 hor,top,sunC,deepC; uniform vec3 uFogA,uFogS,uSun; uniform float uFogD;
          vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
          float h1(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
          float wv(vec2 p){ float t=uTime*.7; return n2(p*.09+t*.12)*1.2+n2(p*.31+vec2(t*.3,-t*.2))*.5+n2(p*.95-t*.5)*.22+n2(p*2.7+t)*.08; }
          void main(){ vec3 v=cameraPosition-vW; float d=length(v); v/=d; float e=.35+d*.004; vec2 p=mod(vW.xz,4096.); float a=wv(p),b=wv(p+vec2(e,0.)),c=wv(p+vec2(0.,e)); float k=1.1/(1.+d*.006); vec3 n=normalize(vec3((a-b)/e*k,1.,(a-c)/e*k));
            float fr=.02+.98*pow(1.-max(dot(n,v),0.),5.); vec3 r=reflect(-v,n); r.y=abs(r.y); vec3 sky=mix(hor,top,smoothstep(0.,.55,r.y)); vec3 deep=mix(deepC,top*.12,.3)*(hor.g*1.6+.05);
            vec3 col=mix(deep,sky,fr); float s=max(dot(r,uSun),0.); col+=sunC*(pow(s,420.)*9.+pow(s,60.)*.5)*(1.-uWet); float ff=1.-exp(-pow(d*uFogD*.8,1.35)); col=mix(col,fogColor(-v),ff); gl_FragColor=vec4(col,1.);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`});let o=new Kt(1,1);o.rotateX(-Math.PI/2),this.sea=new lt(o,this.seaMat),this.sea.scale.set(9e3,1,9e3),this.sea.position.y=0,this.sea.frustumCulled=!1,this.scene.add(this.sea)}this.sea.visible=t==="coast"||!!r.sea,this.seaMat.uniforms.deepC.value.setRGB(...r.deep||[.012,.06,.075]),this.ahead=t==="highway"||t==="bridge"?1150:t==="pass"?760:t==="forest"?480:t==="city"&&!n?720:960,this.behind=140,this.far&&(this.ahead=Math.min(this.ahead,this.far))}light(t,e){let n=t.night,i=e==="night"?1:n,r=this.id==="city"||this.c.lamp>0;if(bt.uLamp.value.set(this.c.lamp||32,this.road.half+this.c.shoulder-.6+0,8.6,r?e==="night"?36:n>.25?13:0:0),this.uB.value.set(e==="night"?1:n*.9,e==="night"?1.35:n*1.6,e==="night"?1.25:.3+n),this.pointMat.uniforms.gain.value=e==="night"?1:n>.25?.75:0,this.sea.visible){let o=this.seaMat.uniforms;o.hor.value.copy(t.u.hor.value),o.top.value.copy(t.u.mid.value),o.sunC.value.copy(t.u.sunC.value).multiplyScalar(t.over?0:e==="night"?.5:1)}}clear(){for(let[,t]of this.chunks)this.drop(t);this.chunks.clear(),this.job=null}drop(t){this.root.remove(t.g),t.spin&&(this.spin=this.spin.filter(e=>!t.spin.includes(e))),t.g.traverse(e=>{if(e.isInstancedMesh&&e.geometry.userData.part){let n=e.geometry;n.index=null;for(let i in n.attributes)n.attributes[i].isInstancedBufferAttribute||delete n.attributes[i];n.dispose()}e.userData.own&&e.geometry&&e.geometry.dispose(),e.userData.mat&&(e.material.map.dispose(),e.material.dispose()),e.isInstancedMesh&&e.dispose()})}update(t,e=3){let n=Math.max(0,Math.floor((t-this.behind)/yt)),i=Math.floor((t+this.ahead)/yt);for(let[o,a]of this.chunks)(o<n||o>i+1)&&(this.drop(a),this.chunks.delete(o));let r=performance.now();for(;performance.now()-r<e;){if(!this.job){let o=-1;for(let c=n;c<=i;c++)if(!this.chunks.has(c)){o=c;break}if(o<0)return!0;let a={k:o,g:new Pt,pts:[],sig:null};if(this.road.map&&o>=this.road.map.p.length)return!0;this.chunks.set(o,a),this.job=this.build(a),this.jobK=o}this.road.map&&this.enter(this.road.prof(this.jobK*yt+1)),this.job.next().done&&(this.job=null),this.road.map&&this.enter(this.now)}return!1}surf(t,e,n=this._o||(this._o={})){this.road.at(t,n);let i=this.road.map?this.road.prof(t):null,r=i?O(n.k*(i.kind==="city"?.4:5),-.04,.04):this.c.lanes>1?O(n.k*14,-.05,.05):O(n.k*1.6,-.055,.055),o=n.y-e*r;return(i?i.kind==="city"&&Math.abs(e)>this.road.edge(t):this.id==="city"&&Math.abs(e)>this.road.half+this.c.shoulder)&&(o+=.15),n.sy=o,n.bank=r,n}tunM(t){this.tuns||(this.tuns=new Map);let e=t.toFixed(1);return this.tunMat=this.tuns.get(e),this.tunMat||this.tuns.set(e,this.tunMat=At(new xt({color:12104356,roughness:.75,side:qt}),{rd:1,tun:1,key:"tunnel"+e,uniforms:{},fHead:"vec3 gEm=vec3(0.);",frag:"float h=vRd.z,s=vRd.y; float jt=smoothstep(.02,.0,abs(fract(s/6.)-.5)-.485); diffuseColor.rgb*=.8+.25*ns(vec2(s*.4,h)); diffuseColor.rgb*=1.-.35*(1.-smoothstep(.0,.03,abs(fract(s/6.)))); if(h<2.6) diffuseColor.rgb=mix(vec3(.62,.62,.58),vec3(.5,.52,.5),step(.5,fract(h*1.2)))*(.85+.2*ns(vec2(s*.7,h*3.))); float strip=smoothstep(.16,.10,abs(h-TH))*step(fract(s/6.),.62); gEm=strip*uTunC*9.; { float g=exp(-abs(h-TH)*1.2)*(.5+.5*smoothstep(.62,.0,abs(fract(s/6.)-.31))); diffuseColor.rgb*=.55+g*1.5; }",emis:"totalEmissiveRadiance+=gEm;",define:`#define TH ${(t*.86).toFixed(2)}`})),this.tunMat}wallM(){return this.wallMat||(this.wallMat=At(new xt({color:16777215,roughness:.4,metalness:.1,side:qt,transparent:!0}),{rd:1,key:"nw",fHead:"float gA2=1.;",frag:"float pz=fract(vRd.y/4.); float h=vRd.z; float fr=step(pz,.03)+step(.97,pz)+step(abs(h-2.),.06)+step(4.5,h); if(h<2.){ diffuseColor.rgb=mix(vec3(.17,.27,.25),vec3(.3,.42,.38),step(.5,fract(h*4.))); } else { diffuseColor.rgb=vec3(.42,.52,.54); diffuseColor.a=.34; } if(fr>0.){ diffuseColor.rgb=vec3(.42,.44,.45); diffuseColor.a=1.; }"})),this.wallMat}stoneM(){return this.stoneMat||(this.stoneMat=At(new xt({color:16777215,roughness:.95,map:this.tx.gr.map}),{rd:1,key:"stone",frag:"vec2 q=vRd.yz*vec2(2.6,3.4); q.x+=floor(q.y)*.5+ns(vRd.yz*3.)*.7; vec2 f=fract(q); float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y)); float t=nh(floor(q)); diffuseColor.rgb=mix(vec3(.045,.045,.048),vec3(.13,.125,.12),t)*(.5+diffuseColor.g*2.2)*smoothstep(.0,.16,e+.03); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.83,.88),uSnow*step(.8,normalize(vWn).y));"})),this.stoneMat}samples(){let t=new Pt,e=this.road.map,n=this.id,i=h=>Math.min(5.6+((e?h.half:this.road.half)+h.shoulder+.9)*.12,7.6),r=(h={})=>{let u=new Kt(.004,.004),d=4,f=(p,m)=>new Float32Array(d*p).fill(m);return u.setAttribute("aRd",new Ft(f(4,0),4)),h.c&&u.setAttribute("color",new Ft(f(3,.1),3)),h.i&&(u.setAttribute("iRd",new nn(new Float32Array(4),4)),u.setAttribute("iB",new nn(new Float32Array([1,1,1,.5]),4))),u},o=[this.steel,this.conc,this.sign],a=[[this.fol,1],[this.trunk,1],[this.prop,1]],c=e?[...new Set(e.p)].map(h=>this.road.prof(e.p.indexOf(h)*yt+1)):[this.c];for(let h of c)o.push(this.surface(e?"real":h.id,h,h.kind||n));if((e||n!=="pass"&&n!=="forest"&&n!=="desert")&&(o.push(this.shop),a.push([this.bMat,0])),e||["coast","highway","pass"].includes(n))for(let h of new Set(c.map(i)))o.push(this.tunM(h));(e||n==="highway"||n==="express")&&o.push(this.wallM()),n==="field"&&o.push(this.stoneM(),this.white);let l=h=>{h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,t.add(h)};for(let h of o)l(new lt(r(),h));l(new lt(r({c:1}),this.landMat)),e&&e.w.length&&l(new lt(r(),this.seaMat));for(let[h,u]of a){let d=new Sn(r({i:1}),h,1);d.setMatrixAt(0,new pd),u&&d.setColorAt(0,Rc.setRGB(1,1,1)),l(d)}return t}add(t,e,n,i={}){let r=new lt(e,n);return r.userData.own=!0,r.castShadow=!!i.cast,r.receiveShadow=i.recv!==!1,r.position.copy(t.o),t.g.add(r),r}inst(t,e,n,i,r={}){if(!i.length)return;let o=new Sn(e,n,i.length),a=this.dummy,c=new Float32Array(i.length*4),l=r.b?new Float32Array(i.length*4):null;i.forEach((u,d)=>{a.position.set(u.x-t.o.x,u.y-t.o.y,u.z-t.o.z),a.rotation.set(u.rx||0,u.ry||0,u.rz||0,"YXZ"),u.sc?a.scale.set(u.sc[0],u.sc[1],u.sc[2]):a.scale.setScalar(u.s||1),a.updateMatrix(),o.setMatrixAt(d,a.matrix),u.c&&o.setColorAt(d,Rc.setRGB(u.c[0],u.c[1],u.c[2])),c.set([u.d||0,u.ls||0,u.h||0,u.t||0],d*4),l&&l.set(u.b,d*4)});let h=new dt;h.userData.part=1,h.index=e.index;for(let u in e.attributes)h.setAttribute(u,e.attributes[u]);if(h.setAttribute("iRd",new nn(c,4)),l)for(let u=0;u<l.length;u++)l[u]=u%4===3?Math.round(l[u]*1024)/1024:Math.round(l[u]*32)/32;return l&&h.setAttribute("iB",new nn(l,4)),o.geometry=h,o.position.copy(t.o),o.castShadow=!!r.cast,o.receiveShadow=r.recv!==!1,t.g.add(o),o}*build(t){let e=this.road,n=this.c,i=this.id,r=t.k*yt,o=yt/ft,a=ee(t.k*7717+31+i.length*97),c=e.half,l=c+n.shoulder,h=i==="city";e.ensure(r+yt*3);let u=r/ft;t.o=new Ge(e.X[u],e.Y[u],e.Z[u]),t.s0=r;let d=t.o,f=M=>e.zone(M,"tunnel")?1:0,p=h&&this.isCross(t.k),m=!!e.map;t.cross=p;let y=[];for(let M=0;M<=o;M++){let _=this.surf(r+M*ft,0,{});_.ct=Math.cos(_.th),_.st=Math.sin(_.th),_.t=f(r+M*ft),_.e=m?e.edge(r+M*ft):l,y.push(_)}let b=(M,_,T)=>{let w=y[M];return w.e!==l&&(_=Math.abs(_)<=l?_*w.e/l:_+Math.sign(_)*(w.e-l)),[w.x+w.ct*_-d.x,w.y-_*w.bank+T-d.y,w.z+w.st*_-d.z]},g=(M,_,T,w,E,A,R=0,I=0,L=o,k=.5)=>{let D,F;for(let U=I;U<=L;U++){let H=y[U],J=b(U,_,T),et=b(U,w,E),it=H.ct*A[0],mt=H.st*A[0],Ht=A[1],Nt=U*ft,Dt=R==="nt"?0:H.t,K=typeof R=="number"?R:0,Qt=M.v(...J,it,Ht,mt,(_+T)*k,Nt*k,[_,Nt,K||T,Dt]),Gt=M.v(...et,it,Ht,mt,(w+E)*k,Nt*k,[w,Nt,K||E,Dt]);U>I&&M.q(D,F,Qt,Gt),D=Qt,F=Gt}},x=new ve,v=p?-.02:-1e-4,S=n.lanes>1?[-l,-c,-c/2,0,c/2,c,l]:[-l,-c,0,c,l];for(let M=0;M<S.length-1;M++)g(x,S[M],0,S[M+1],0,[0,1],v);if(h){let M=p?[[0,19],[29,o]]:[[0,o]];for(let[_,T]of M)for(let w of[-1,1]){let E=(A,R,I,L,k)=>w>0?g(x,A,R,I,L,k,v,_,T):g(x,-I,L,-A,R,[-k[0],k[1]],v,_,T);E(l,0,l+.02,.15,[-1,.3]),E(l+.02,.15,l+ns,.17,[0,1]),m?E(l+ns,.17,l+ns+.4,-.6,[.7,.7]):E(l+ns,.17,l+90,.1,[0,1])}if(p)for(let _ of[-1,1]){let T=m?[l,l+8,l+22,l+44]:[l,l+30,l+70,l+170];for(let w=0;w<3;w++){let E=x.p.length/3;for(let[A,R]of[[38,19],[58,29]])for(let I of[T[w],T[w+1]]){let L=b(R,_*I,0);x.v(...L,0,1,0,I*.25,A*.25,[_*I,A,.02,0])}_>0?x.q(E,E+1,E+2,E+3):x.q(E+1,E,E+3,E+2)}}}else g(x,l,0,l+1.1,-.9,[.6,.8],v),g(x,-l-1.1,-.9,-l,0,[-.6,.8],v);if(this.add(t,x.make(),this.roadMat),yield,!h||m){let M=[0,3,6,9,12,16,20,25,31,38,47,58,72,90,115,150,200,270,370,520],_=[...M.slice(1).map(F=>-F).reverse(),...M],T=new ve,w=n.lanes>1?4:2,E=o/w,A=l+(h?9:5),R=_.length,I=[],L=[],k=Math.cos(1.2);for(let F=0;F<=E;F++){let U=u+F*w,H=e.X[U],J=e.Z[U];for(let et=0;et<R;et++){let it=H+_[et]*B(1,1.6,O(Math.abs(e.T[U]),0,1)),mt=e.height(it,J,U);I.push([it,mt,J])}F%6===5&&(yield)}let D=(F,U)=>I[O(F,0,E)*R+O(U,0,R-1)];for(let F=0;F<=E;F++)for(let U=0;U<R;U++){let H=D(F,U),J=D(F,U-1),et=D(F,U+1),it=D(F-1,U),mt=D(F+1,U),Ht=new Ge(et[0]-J[0],et[1]-J[1],et[2]-J[2]),Nt=new Ge(mt[0]-it[0],mt[1]-it[1],mt[2]-it[2]),Dt=Ht.cross(Nt).normalize();Dt.y<0&&Dt.negate();let K=_[U]*Math.max(Math.cos(e.T[u+F*w]),.35);T.v(H[0]-d.x,H[1]-d.y,H[2]-d.z,Dt.x,Dt.y,Dt.z,(H[0]-d.x)*.42,(H[2]-d.z)*.42,[K,F*w*ft,0,0],this.landColor(H,Dt.y,Math.abs(_[U])-l,_[U],t.k))}for(let F=0;F<E;F++)for(let U=0;U<R-1;U++){let H=F*R+U,J=r+F*w*ft,et=J+w*ft;Math.abs(_[U])<A+7&&Math.abs(_[U+1])<A+7&&(f(J)!==f(et)||e.zones.some(mt=>mt.type==="tunnel"&&(mt.s0>=J-4&&mt.s0<=et+2||mt.s1>=J-2&&mt.s1<=et+4)))||T.i.push(H,H+1,H+R,H+1,H+R+1,H+R)}this.add(t,T.make(),this.landMat),yield}if(this.rails(t,y,b,g,r,o,l,c),yield,m?(yield*this.real(t,a,y,b,r,l,p),yield*this.plants(t,a,r,l)):i==="express"?yield*this.skyline(t,a,r,l):h?yield*this.town(t,a,y,b,r,l,p):yield*this.plants(t,a,r,l),this.furniture(t,a,y,b,r,l,c,p),t.pts.length){let M=new dt;M.setAttribute("position",new at(t.pts.flatMap(T=>T.slice(0,3)),3)),M.setAttribute("aC",new at(t.pts.flatMap(T=>T.slice(3,7)),4));let _=new En(M,this.pointMat);_.userData.own=!0,_.position.copy(d),_.renderOrder=5,t.g.add(_),t.points=_}this.root.add(t.g),t.ready=!0}landColor(t,e,n,i=0,r=0){let o=se(t[0]*.03,t[2]*.03,3),a=this.id,c=t[1],l,h=[.3,.275,.24];if(a==="pass")l=o>0?[.3,.2,.07]:[.22,.19,.07],h=[.27,.25,.23];else if(a==="coast")l=[.17+o*.08,.2+o*.04,.065];else if(a==="forest")l=o>.05?[.13,.125,.045]:[.17,.125,.07];else if(a==="track")l=[.16,.2,.07];else if(a==="desert"){l=[.4+o*.1,.225+o*.05,.115];let d=c*.23+o*1.6,f=d-Math.floor(d),p=Zn(Math.floor(d),3);h=p<.25?[.5,.33,.21]:p<.6?[.4,.165,.085]:p<.85?[.31,.115,.065]:[.46,.22,.12],h=h.map(m=>m*(.82+.3*f))}else if(a==="field"){l=[.15+o*.06,.21+o*.04,.06];let d=se(t[0]*.012+5,t[2]*.012,2);n>3&&n<90&&d>-.12?l=[.62,.47,.03]:n<90&&d<-.3&&(l=[.16,.115,.075]),h=[.1,.1,.1]}else a==="country"?(l=[.16+o*.06,.22+o*.03,.07],n<9&&(l=[.3+o*.1,.24,.17])):a==="express"?l=[.13,.135,.13]:a==="bridge"?l=[.12+o*.05,.19,.06]:l=[.17+o*.07,.19+o*.03,.07];if(n<1.6&&(l=l.map((d,f)=>B([.27,.23,.17][f],d,q(0,1.6,n)))),this.road.map){let d=this.road.side(r,i),f=se(t[0]*.016,t[2]*.016,2);h=[.24,.21,.17],l=d==="b"?f>.12?[.15,.17,.07]:[.185+o*.05,.18+o*.05,.165]:d==="a"?f>.05?[.24,.26,.08]:f>-.12?[.17,.235,.06]:[.25,.185,.11]:d==="f"?[.12,.14,.05]:[.15+o*.05,.21,.065]}this.c.snowy&&(l=[.34,.33,.31],h=[.2,.205,.22]);let u=1-q(.62,.8,e+o*.12);return l=l.map((d,f)=>B(d,h[f]*(.9+o*.5),u)),(a==="coast"||this.c.sea)&&c<3.5&&(l=l.map((d,f)=>B([.36,.32,.25][f],d,q(1,3.5,c)))),l.map(d=>Math.max(d,.01))}rails(t,e,n,i,r,o,a,c){let l=this.road,h=this.id,u=new ve,d=new ve,f=[],p=(y,b)=>{let g=r+y*ft,x=e[y];if(l.zone(g,"tunnel"))return!1;if(l.zone(g,"bridge"))return h==="city"?!1:"b";if(this.c.rails)return"b";if(h==="coast")return b>0;if(h==="highway"||h==="ramp")return!0;if(h==="pass"){let v=a+14,S=x.x+x.ct*v*b,M=x.z+x.st*v*b;return l.height(S,M,l.index(M))<x.y-2.5}return!1};if(h==="city"||h==="forest"||h==="track")return;h==="field"&&this.stone(t,n,i,o,a);for(let y of[-1,1]){let b=-1,g=null,x=v=>{if(b<0||v<=b)return;let S=y*(a-.18);if(g==="b"){let M=h==="bridge"?.42:.75;for(let[_,T,w,E,A]of[[0,0,.06,M,[-1,.2]],[.06,M,.36,M,[0,1]],[.36,M,.36,-1.3,[1,0]]])i(d,S+y*_,T,S+y*w,E,[A[0]*y,A[1]],0,b,v);for(let _ of h==="bridge"?[.62,.84,1.06]:[.95,1.2])i(u,S+y*.2,_,S+y*.2,_+.07,[-y,0],0,b,v)}else{let M=[[.1,.82],[0,.76],[0,.68],[.08,.62],[0,.56],[0,.48],[.1,.42]];for(let _=0;_<6;_++)i(u,S+y*M[_][0],M[_][1],S+y*M[_+1][0],M[_+1][1],[-y*.9,_%3===0?.5:_%3===2?-.4:0],0,b,v);for(let _=b;_<=v;_+=2){let T=n(_,S+y*.17,-.3);f.push({x:T[0]+t.o.x,y:T[1]+t.o.y,z:T[2]+t.o.z,sc:[.13,1.1,.13],c:[.55,.57,.58],d:S,ls:_*ft})}}b=-1};for(let v=0;v<=o;v++){let S=p(v,y);S!==(b<0?!1:g)&&(x(v),S&&(b=v,g=S))}x(o)}if(h==="highway"||this.c.rails){for(let b of[-1,1])for(let[g,x,v,S,M]of[[.32,0,.12,.35,[1,.5]],[.12,.35,.08,1.05,[1,.1]],[.08,1.05,0,1.05,[0,1]]])i(d,b*g,x,b*v,S,[M[0]*b,M[1]]);let y=Ee(t.k*.21,8.8);if((l.map?l.side(t.k,1)==="b":y>.12)&&h!=="bridge"&&!l.zone(r,"tunnel")&&!l.zone(r+yt,"tunnel")&&!l.zone(r+48,"tunnel")&&!l.zone(r+48,"bridge")){let b=new ve;for(let[g,x]of[[0,2],[2,4.6]])i(b,a+.35,g,a+.35,x,[-1,0]);this.wallM(),this.add(t,b.make(),this.wallMat,{cast:!0})}}u.empty||this.add(t,u.make(),this.steel,{cast:!0}),d.empty||this.add(t,d.make(),this.conc,{cast:!0}),this.inst(t,this.g.box,this.prop,f,{cast:!0});for(let y of l.zones){if(y.type!=="tunnel"||y.s1<r||y.s0>r+yt)continue;let b=Math.max(0,Math.ceil((y.s0-r)/ft)),g=Math.min(o,Math.floor((y.s1-r)/ft)),x=a+.9,v=Math.min(5.6+x*.12,7.6),S=16;if(g>b){let M=new ve;for(let _=0;_<S;_++){let T=D=>{let F=Math.PI*(D/S);return[Math.cos(F)*x,D===0||D===S?-.9:Math.pow(Math.sin(F),.62)*v-.05]},[w,E]=T(_),[A,R]=T(_+1),I=Math.hypot(A-w,R-E),L,k;for(let D=b;D<=g;D+=1){let F=n(D,w,E+w*e[D].bank),U=n(D,A,R+A*e[D].bank),H=(R-E)/I,J=-(A-w)/I,et=-1,it=[e[D].ct*H*et,-J*et*-1,e[D].st*H*et],mt=M.v(...F,it[0],it[1],it[2],_/S,D*ft/6,[w,D*ft,E,1]),Ht=M.v(...U,it[0],it[1],it[2],(_+1)/S,D*ft/6,[A,D*ft,R,1]);D>b&&M.q(L,k,mt,Ht),L=mt,k=Ht}}this.tunM(v),this.tunMat.userData.th=v,this.add(t,M.make(),this.tunMat,{recv:!1})}for(let[M,_]of[[y.s0,-1],[y.s1,1]])if(M>=r&&M<r+yt){let T=this.surf(M,0,{}),w=new fi,E=x+9,A=v+6.5;w.moveTo(-E,-4),w.lineTo(E,-4),w.lineTo(E,A-2.5),w.lineTo(E-4,A),w.lineTo(-E+4,A),w.lineTo(-E,A-2.5),w.closePath();let R=new ui;for(let U=0;U<=24;U++){let H=Math.PI*U/24;R.lineTo(Math.cos(H)*x,Math.pow(Math.sin(H),.62)*v)}R.lineTo(-x,-3),R.lineTo(x,-3),w.holes.push(R);let I=new qi(w,{depth:1.1,bevelEnabled:!1,curveSegments:8}),L=I.attributes.position.count,k=new Float32Array(L*4);for(let U=0;U<L;U++)k.set([I.attributes.position.getX(U),M-r,I.attributes.position.getY(U),0],U*4);I.setAttribute("aRd",new Ft(k,4));let D=I.attributes.uv;for(let U=0;U<D.count;U++)D.setXY(U,D.getX(U)*.2,D.getY(U)*.2);let F=new lt(I,this.conc);F.userData.own=!0,F.castShadow=F.receiveShadow=!0,F.position.set(T.x+(_<0,0),T.y,T.z),F.rotation.y=-T.th,F.position.x-=Math.sin(T.th)*(_<0?0:-1.1)*-1*0,t.g.add(F)}}let m=[];for(let y=0;y<o;y+=16){let b=r+y*ft;if((this.c.rails?1:l.zoneW(b,"bridge",20))>.4)for(let x of h==="highway"||this.c.rails?[-1,1]:[0]){let v=n(y,x*c*.55,-46);m.push({x:v[0]+t.o.x,y:v[1]+t.o.y,z:v[2]+t.o.z,sc:[h==="highway"||this.c.rails?3.4:3,45,2],ry:-e[y].th,c:[.5,.49,.47]})}}this.inst(t,this.g.box,this.prop,m,{cast:!0})}*plants(t,e,n,i){let r=this.road,o=this.id,a={broad:[],broad2:[],pine:[],con:[],farB:[],farC:[],grass:[],reed:[],bush:[],bare:[]},c=[],l={},h=(g,x,v,S,M)=>{if(t.lots&&t.lots.some(A=>Math.abs(x-n-A[0])<A[2]/2+2&&Math.abs(v-A[1])<A[3]/2+2))return null;r.pos(x,v,l);let _=r.index(l.z),T=r.height(l.x,l.z,_),w=1e9;for(let A=Math.max(0,_-40);A<_+40;A+=2){let R=l.x-r.X[A],I=l.z-r.Z[A];w=Math.min(w,R*R+I*I)}if(Math.sqrt(w)<i+(g==="grass"?.15:g==="bush"||g==="reed"?.9:2)||(o==="coast"||this.c.sea)&&T<2.5||r.zone(x,"tunnel")&&Math.abs(v)<i+14||r.zoneW(x,"bridge",10)>.3&&Math.abs(v)<i+4)return null;let E={x:l.x,y:T-.08,z:l.z,s:S,ry:e()*Ot,c:M,d:v,ls:x-n};return a[g].push(E),E},u={coast:{n:150,near:12,k:["pine","broad","pine"],far:["farB","farC"]},pass:{n:400,near:26,k:["broad","broad2","con"],far:["farB","farB","farC"]},highway:{n:150,near:5,k:["broad","pine"],far:["farB","farC","farB"]},forest:{n:190,near:62,k:["con","broad2","con","broad"],far:["farC","farB"]},track:{n:14,near:0,k:["broad"],far:["farB","farC"]},desert:{n:0,near:0,k:["broad"],far:["farB"]},bridge:{n:60,near:0,k:["broad"],far:["farB","farC"]},country:{n:170,near:0,k:["broad"],far:["farB","farB","farC"]},field:{n:40,near:3,k:["pine"],far:["farB"]}}[o]||{n:0,near:0,k:["broad","pine","broad2"],far:["farB","farC","farB"]},d=this.c.snowy,f=r.map,p=()=>e.sign(),m=1;if(f){let g={f:1,p:.6,a:.22,b:.1,w:0},x=g[r.side(t.k,-1)],v=g[r.side(t.k,1)],S=o==="city";Object.assign(u,{k:["broad","pine","broad2"],far:["farB","farC","farB"],n:Math.round(150*(x+v)),near:Math.round((S?9:14)*(x+v))}),m=x+v,p=()=>e()*(x+v)<x?-1:1}d&&Object.assign(u,{k:["con"],far:["farC"],n:330,near:34});let y=()=>{let g=e();if(o==="country"&&g<.35){let v=.85+e()*.3;return[2.3*v,1.15*v,1.6*v]}if(o==="pass")return g<.3?[1.5,.62,.22]:g<.52?[1.55,1,.25]:g<.7?[1.3,.42,.2]:g<.85?[1.05,.85,.35]:[.8,.85,.5];let x=.72+e()*.4;return o==="forest"?[x*.75,x*.92,x*.6]:[x*.88,x,x*.68]},b=g=>{let x=.7+e()*.35;return g==="pine"?[x*.85,x,x*.7]:[x*.72,x*.92,x*.72]};for(let g=0;g<u.near;g++){let x=e.pick(u.k),v=p(),S=n+e()*yt,M=v*(i+(o==="forest"?2:f&&o==="city"?6.5:3.2)+Math.pow(e(),1.4)*(o==="highway"?30:22)),_=h(x,S,M,.8+e()*.6,x==="pine"||x==="con"?b(x):y());_&&c.push({..._,sc:[_.s*1,_.s*(x==="pine"?1.25:x==="con"?1.5:1),_.s],s:void 0,c:x==="pine"?[1.35,.85,.6]:[.9,.9,.9]}),g%16===15&&(yield)}for(let g=0;g<u.n;g++){let x=e.pick(u.far),v=p(),S=e(),M=22+S*S*(o==="track"?340:190);o==="track"&&M<150||(h(x,n+e()*yt,v*(i+M),.85+e()*.7,(x==="farC"?b(x):y()).map(_=>_*.7)),g%20===19&&(yield))}if((o==="desert"||o==="field"||o==="country")&&(yield*this.special(t,e,n,i,h,c,a)),o!=="track"&&o!=="bridge"&&!d&&!(f&&o==="city")){let g=o==="pass"?[1.35,1,.5]:o==="coast"?[.95,1,.5]:o==="desert"?[1.5,1.05,.5]:[.75,.95,.42],x=o==="highway"?90:o==="desert"?70:210;for(let v=0;v<x;v++){let S=.7+e()*.5;h("grass",n+e()*yt,e.sign()*(i+.3+Math.pow(e(),1.7)*9),.7+e()*1,g.map(M=>M*S)),v%30===29&&(yield)}for(let v=0;v<26;v++)h(o==="desert"?"bush":(o==="pass"||o==="coast")&&e()<.55?"reed":"bush",n+e()*yt,e.sign()*(i+1+e()*8),.6+e()*.7,o==="desert"?[1,.85,.5]:o==="pass"&&e()<.5?[1.3,.8,.35]:[.8,.95,.55])}for(let g in a)this.inst(t,this.g[g],this.fol,a[g],{cast:g!=="grass"&&!g.startsWith("far"),recv:!0});if(this.inst(t,this.g.trunk,this.trunk,c,{cast:!0}),yield,o==="highway"&&!f&&Zn(t.k,5)>.55&&!r.zone(n+48,"tunnel")&&!r.zone(n,"tunnel")&&!r.zone(n+95,"tunnel")){let g=[],x=e.sign(),v=e.int(3,6),S=e.range(40,74);for(let M=0;M<v;M++){let _=n+e()*yt,T=x*(i+60+e()*120);r.pos(_,T,l);let w=r.height(l.x,l.z,r.index(l.z)),E=S*(.9+e()*.2);g.push({x:l.x,y:w-3,z:l.z,ry:e.pick([.3,.35,1.8]),sc:[34,E,12],b:[34,E,12,2+e()]})}this.inst(t,this.g.box,this.bMat,g,{b:1})}}*special(t,e,n,i,r,o,a){let c=this.road,l=this.id,h={},u=this.g,d=(f,p)=>(c.pos(f,p,h),{x:h.x,y:c.height(h.x,h.z,c.index(h.z)),z:h.z,d:p,ls:f-n});if(l==="desert"){let f=[],p=[];for(let m=0;m<15;m++){let y=d(n+e()*yt,e.sign()*(i+4+Math.pow(e(),1.5)*60)),b=.75+e()*.75,g=.85+e()*.3;y.y-c.at(y.ls+n,h).y>9||f.push({...y,y:y.y-.1,ry:e()*Ot,sc:[b,b*(.8+e()*.5),b],c:[.17*g,.235*g,.1*g],h:2})}for(let m=0;m<26;m++){let y=d(n+e()*yt,e.sign()*(i+1.6+Math.pow(e(),1.8)*46)),b=.25+Math.pow(e(),3)*2.6,g=.8+e()*.4;p.push({...y,y:y.y-b*.25,ry:e()*Ot,rx:e()*.6,sc:[b*(.8+e()*.7),b*(.6+e()*.5),b],c:[.4*g,.19*g,.1*g]})}this.inst(t,u.cactus,this.prop,f,{cast:!0}),this.inst(t,u.rock,this.prop,p,{cast:!0}),yield}else if(l==="country"){for(let p of[-1,1])for(let m=0;m<12;m++){let y=.86+e()*.28,b=r("broad",n+(m+.5+(e()-.5)*.3)*yt/12,p*(i+2.5+e()*.9),.86+e()*.26,[2.35*y,1.12*y,1.62*y]);b&&o.push({...b,sc:[b.s*1.1,b.s*.86,b.s*1.1],s:void 0,c:[.55,.45,.45]}),m%4===3&&(yield)}for(let p=0;p<26;p++){let m=.8+e()*.3;r("bush",n+e()*yt,e.sign()*(i+6+e()*26),.7+e()*.8,e()<.4?[2.2*m,1.75*m,.3*m]:[.75*m,.95*m,.5*m])}}else{let f=(m,y)=>se(m*.012+5,y*.012,2),p=0;for(let m=0;m<1500&&p<620;m++){let y=e(),b=e.sign()*(i+1.5+y*y*44),g=n+e()*yt;if(c.pos(g,b,h),f(h.x,h.z)<-.1)continue;let x=.82+e()*.36;r("grass",g,b,1.35+e()*.7,[3.3*x,2.55*x,.22*x])&&p++,m%60===59&&(yield)}if(t.k%3===1){let m=-(i+70+e()*120),y=d(n+48,m),b=62+e()*14;this.inst(t,u.tower,this.prop,[{...y,y:y.y-1,sc:[1,b,1],c:[.86,.87,.88]}]);let g=new Pt;g.position.set(y.x,y.y-1+b,y.z),g.rotation.y=.5+e()*.5;let x=new lt(u.nacelle,this.white),v=new lt(u.blades,this.white);v.position.z=3.4,v.rotation.z=e()*Ot,g.add(x,v),t.g.add(g),(t.spin=t.spin||[]).push(v),this.spin.push(v)}}}stone(t,e,n,i,r){this.stoneM();let o=new ve;for(let a of[-1,1]){let c=a*(r+.75);n(o,c,-.7,c+a*.04,.62,[-a,.1]),n(o,c+a*.04,.62,c+a*.42,.62,[0,1]),n(o,c+a*.42,.62,c+a*.46,-.9,[a,.1])}this.add(t,o.make(),this.stoneMat,{cast:!0})}*real(t,e,n,i,r,o,a){let c=this.road,l=this.id,h=t.o,u=[],d=[],f=new ve,p={},m=c.B,y=l==="city";t.lots=[];let b=v=>{let S=v%4/4,M=1-(Math.floor(v/4)+1)/16;return[S+.002,M+.001,S+.248,M+.0615]},g=[];for(let v=c.bi[t.k]*7,S=c.bi[t.k+1]*7;v<S;v+=7)g.push([m[v]/4,m[v+1]/4,m[v+2]/4,m[v+3]/4,m[v+4]/4,m[v+5]/1e3,m[v+6]]);if(y){for(let v of[-1,1])if(c.side(t.k,v)==="b")for(let S=e()*4;S<yt-8;){let M=e.range(9,17),_=e.range(9,14),T=S+M/2,w=v*(o+ns+1+_/2+e()*1.5);S+=M+e.range(.6,3.5),!g.some(E=>Math.sign(E[1])===v&&Math.abs(E[0]-T)<(E[2]+M)/2+.8&&Math.abs(E[1])-E[3]/2<o+34)&&g.push([T,w,M,_,e.pick([6.6,7,10.1,10.6,13.7,17.2]),0,0])}}let x=0;for(let[v,S,M,_,T,w,E]of g){let A=Math.sign(S);if(a&&Math.abs(v-48)<9+M/2&&Math.abs(S)<o+44||c.zone(r+v,"tunnel")&&Math.abs(S)-_/2<o+9)continue;c.pos(r+v,S,p);let R=c.height(p.x,p.z,c.index(p.z)),I=-(p.th+w),L=E===1?2+e()*.9:.02+e()*.96;if(t.lots.push([v,S,M,_]),E===3){d.push({x:p.x,y:R-.5,z:p.z,ry:I,sc:[_,3.6,M],c:[.72,.76,.78]});continue}u.push({x:p.x,y:R-1.6,z:p.z,ry:I,sc:[_,T+1.6,M],b:[_,T+1.6,M,L]}),T>9&&e()<.75&&d.push({x:p.x,y:R+T,z:p.z,ry:I,sc:[_*(E===1?.7:.35),E===1?3:2.5,E===1?Math.min(6,M*.3):M*.35],c:[.46,.46,.45]}),E!==1&&T<20&&e()<.35&&d.push({x:p.x+1.5,y:R+T,z:p.z+1,cyl:1,sc:[1.9,2,1.9],c:e()<.5?[.12,.3,.6]:[.8,.62,.1]});let k=Math.abs(S)-_/2-o;if(y&&k<17&&E===0&&T>5&&Math.abs(w)<.4){let D=Math.max(1,Math.round(M/6.5)),F=I+(A>0?-Math.PI/2:Math.PI/2),U=Math.cos(F),H=-Math.sin(F),J=Math.sin(F),et=Math.cos(F),it=p.x+J*(_/2+.14)-h.x,mt=p.z+et*(_/2+.14)-h.z,Ht=(Nt,Dt,K,Qt,Gt,ye)=>{let Fe=f.p.length/3;for(let[ne,ue]of[[-1,-1],[1,-1],[-1,1],[1,1]])f.v(it+U*(Nt+ne*K/2),R+Dt+ue*Qt/2-h.y,mt+H*(Nt+ne*K/2),J,0,et,ne<0?Gt[0]:Gt[2],ue<0?Gt[1]:Gt[3],[S,v,Dt,ye]);f.q(Fe,Fe+1,Fe+2,Fe+3)};for(let Nt=0;Nt<D;Nt++)if(e()<.85){let Dt=M/D-.5;Ht((Nt+.5)*M/D-M/2,3.5,Dt,Math.min(Dt/4,1.2),b(e.int(0,31)),e()<.85?1:.1)}T>12&&e()<.6&&Ht(0,T-1.7,Math.min(M*.7,9),Math.min(M*.7,9)/4,b(e.int(0,31)),1)}++x%5===0&&(yield)}if(this.inst(t,this.g.box,this.bMat,u,{b:1,cast:!0}),this.inst(t,this.g.box,this.prop,d.filter(v=>!v.cyl)),this.inst(t,this.g.cyl,this.prop,d.filter(v=>v.cyl)),f.empty||this.add(t,f.make(),this.shop),yield,y){let v=[],S=[];for(let M of[-1,1])for(let _=0;_<7;_++){let T=_*13.6+6;if(a&&T>24&&T<72||c.zone(r+T,"tunnel")||c.zone(r+T,"bridge"))continue;let w=i(Math.round(T/ft),M*(o+1.1),.1),E=.8+e()*.35,A=.6+e()*.16,R={x:w[0]+h.x,y:w[1]+h.y,z:w[2]+h.z,s:A,ry:e()*Ot,c:e()<.25?[1.25*E,1.05*E,.34*E]:[.72*E,.92*E,.44*E],d:M*(o+1),ls:T,h:4};v.push(R),S.push({...R,s:void 0,sc:[A,A,A],h:1.5,c:[.9,.9,.9]})}this.inst(t,this.g.broad2,this.fol,v,{cast:!0}),this.inst(t,this.g.trunk,this.trunk,S,{cast:!0})}if(c.wet.has(t.k)){let v=n[24],S=new Kt(1300,yt+60);S.rotateX(-Math.PI/2);let M=new lt(S,this.seaMat);M.userData.own=!0,M.position.set(v.x,v.y-9.2,v.z),M.rotation.y=-v.th,t.g.add(M)}t.k===c.map.p.length-2&&c.map.goal&&this.goal(t,n,o,c.map.goal)}goal(t,e,n,i){let r=e[34],o=n+19,a=new Pt,c=(d,f={})=>At(new xt({color:d,roughness:.7,...f}),{key:"goal"}),l=(d,f,p,m,y,b,g)=>{let x=new lt(new xe(d,f,p),g);return x.position.set(m,y+f/2,b),x.castShadow=x.receiveShadow=!0,x.userData.own=!0,a.add(x),x};a.position.set(r.x+r.ct*o,r.y-.1,r.z+r.st*o),a.rotation.y=-r.th-Math.PI/2;let h=c("#ece8df"),u=c("#23282c",{roughness:.15});if(i==="church"){l(22,9,16,0,0,-2,h);let d=new fi;d.moveTo(-11.6,0),d.lineTo(0,6.4),d.lineTo(11.6,0),d.closePath();let f=new lt(new qi(d,{depth:17,bevelEnabled:!1}),c("#7b8790"));f.position.set(0,9,-10.5),f.castShadow=!0,f.userData.own=!0,a.add(f),l(5,19,5,-8.5,0,7,h);let p=c("#fff6df",{emissive:"#ffdca0",emissiveIntensity:1.6});l(.4,4,.4,-8.5,19,7,p),l(2.4,.4,.4,-8.5,21.4,7,p);for(let m=0;m<4;m++)l(1.5,5,.2,-2+m*3.2,1.6,6.05,u);l(4,3.4,.3,2.8,0,6.1,u)}else{l(20,4.6,12,0,0,0,c("#d9d2c4")),l(20.6,1.1,12.6,0,4.4,0,c("#b8482a")),l(13,2.6,.2,-2,.9,6.05,u),l(.5,10,.5,13,0,6,c("#4a4f52"));let[d,f]=re(256,256);f.fillStyle="#b8482a",f.fillRect(0,0,256,256),f.fillStyle="#fff",f.textAlign="center",f.textBaseline="middle",f.font=`900 130px ${de}`,f.fillText("DT",128,112),f.font=`700 44px ${de}`,f.fillText("\uB4DC\uB77C\uC774\uBE0C\uC2A4\uB8E8",128,206);let p=c("#fff",{map:jt(d),emissive:"#fff",emissiveIntensity:.35,emissiveMap:jt(d)}),m=new lt(new xe(4,4,.4),p);m.position.set(13,11.4,6),m.userData.own=!0,a.add(m)}t.g.add(a)}guide(t,e,n,i,r,o,a,c){let l=this.road.map,h=this.id==="highway";for(let[u,d,f]of l.t){let p=u-(h?330:170);if(p<i||p>=i+yt||this.road.zone(p,"tunnel"))continue;let m=O(Math.round((p-i)/ft),1,46);a(m,r+.7,h?7.4:6.6,.28);let y=Math.min(r*.62,7.5);c.push({...o(e(m,r+.7-y/2,(h?7.4:6.6)-.1)),sc:[y,.22,.22],ry:-n[m].th,c:[.5,.52,.53]});let[b,g]=re(512,224);g.fillStyle=h?"#0b6b41":"#17519b",g.fillRect(0,0,512,224),g.strokeStyle="#fff",g.lineWidth=7,g.strokeRect(9,9,494,206),g.fillStyle="#fff",g.textAlign="left",g.textBaseline="middle";let x=f.length>6?54:72;g.font=`700 ${x}px ${de}`,g.fillText(f,150,90,330),g.font=`600 42px ${de}`,g.fillText(`${Math.round((u-p)/10)*10} m`,152,164),g.lineWidth=17,g.lineCap="round",g.lineJoin="round",g.beginPath(),d?(g.moveTo(75-d*26,176),g.lineTo(75-d*26,96),g.lineTo(75+d*26,96),g.moveTo(75+d*6,72),g.lineTo(75+d*32,96),g.lineTo(75+d*6,120)):(g.moveTo(75,176),g.lineTo(75,56),g.moveTo(49,84),g.lineTo(75,52),g.lineTo(101,84)),g.stroke();let v=h?5.6:4.4,S=new Kt(v,v*224/512),M=new lt(S,At(new xt({map:jt(b,{aniso:8}),roughness:.5,side:qt}),{retro:1,key:"guide",out:"if(!gl_FrontFacing) outgoingLight=vec3(.18)*(.2+outgoingLight.g*.5);"})),_=e(m,r*.62,(h?7.4:6.6)-.2);M.userData.own=!0,M.userData.mat=!0,M.position.set(_[0]+t.o.x,_[1]+t.o.y,_[2]+t.o.z+.2),M.rotation.y=-n[m].th,t.g.add(M)}}*skyline(t,e,n,i){let r=[],o=[],a=[],c={},h=new ve,u=t.o;for(let d of[-1,1]){let f=e()*6;for(;f<yt-6;){let p=e.range(16,34),m=e.range(16,30),y=e()<.35?e.range(60,118):e.range(24,58),b=d*(i+9+e()*10+m/2),g=this.surf(n+Math.min(f+p/2,yt),0,{}),x=g.x+Math.cos(g.th)*b,v=g.z+Math.sin(g.th)*b,S=e()<.2;if(r.push({x,y:g.y+-15.4,z:v,ry:-g.th,sc:[m,y,p],b:[m,y,p,S?2+e()*.9:.02+e()*.95]}),e()<.6&&o.push({x,y:g.y+-15.4+y,z:v,ry:-g.th,sc:[m*.4,3.4,p*.4],c:[.4,.41,.42]}),y>26&&e()<.5){let M=b-d*(m/2+.15),_=Math.min(y+-15.4-3,e.range(7,16)),T=-g.th+(d>0?-Math.PI/2:Math.PI/2),w=Math.min(p*.8,15),E=w/4,A=e.int(0,31),R=[A%4/4+.002,1-(Math.floor(A/4)+1)/16+.001,A%4/4+.248,1-Math.floor(A/4)/16-.001],I=g.x+Math.cos(g.th)*M-u.x,L=g.z+Math.sin(g.th)*M-u.z,k=g.y+_-u.y,D=h.p.length/3;for(let[F,U]of[[-1,-1],[1,-1],[-1,1],[1,1]])h.v(I+Math.cos(T)*F*w/2,k+U*E/2,L-Math.sin(T)*F*w/2,Math.sin(T),0,Math.cos(T),F<0?R[0]:R[2],U<0?R[1]:R[3],[M,f,_,1]);h.q(D,D+1,D+2,D+3)}f+=p+e.range(2,9)}for(let p=0;p<6;p++){let m=d*(i+55+e()*190),y=e.range(30,150)*(.6+e()*.6),b=e.range(20,36),g=this.surf(n+e()*yt,0,{});r.push({x:g.x+Math.cos(g.th)*m,y:g.y+-15.4,z:g.z+Math.sin(g.th)*m,ry:-g.th,sc:[b,y,b*.9],b:[b,y,b*.9,e()<.35?2+e()*.9:.02+e()*.95]})}yield}this.inst(t,this.g.box,this.bMat,r,{b:1}),this.inst(t,this.g.box,this.prop,o),h.empty||this.add(t,h.make(),this.shop),yield;for(let d=0;d<26;d++){let f=.8+e()*.4;this.road.pos(n+e()*yt,e.sign()*(i+5+e()*5),c),a.push({x:c.x,y:c.y+-15.4,z:c.z,s:1.3+e()*.6,ry:e()*Ot,c:[.55*f,.75*f,.42*f],d:20,ls:0,h:4})}this.inst(t,this.g.broad2,this.fol,a)}pylon(t,e,n,i,r,o){let c=Math.floor((t.k+2.5)/5)*5,l=c*yt+48,h=74,u=t.o,d=m=>[m[0]+u.x,m[1]+u.y,m[2]+u.z],f=[.8,.81,.82];if(c<1)return;if(t.k===c)for(let m of[-1,1]){let y=d(e(24,m*(r+1.6),-40)),b=.055*m;if(o.push({x:y[0],y:y[1],z:y[2],ry:-n[24].th,rz:b,sc:[2.6,h+42,4],c:f}),m>0)for(let g of[-3.4,34,60]){let x=d(e(24,0,g));o.push({x:x[0],y:x[1],z:x[2],ry:-n[24].th,sc:[2*(r+1.6-Math.max(0,g)*.055)+1,g<0?2.6:2.2,3],c:f})}}let p=this.surf(l,0,{});for(let m of[-1,1])for(let y=6;y<yt;y+=12){let b=i+y-l,g=Math.abs(b);if(g<16||g>206)continue;let x=Math.round(y/ft),v=d(e(x,m*(r+.5),.6)),S=30+(g-16)/190*42,M=m*(r+1.6-S*.055),_=[p.x+Math.cos(p.th)*M,p.y+S,p.z+Math.sin(p.th)*M],T=_[0]-v[0],w=_[1]-v[1],E=_[2]-v[2],A=Math.hypot(T,w,E);o.push({x:v[0],y:v[1],z:v[2],ry:Math.atan2(T,E),rx:Math.acos(w/A),sc:[.13,A,.13],c:[.86,.87,.88]})}t.k===c&&t.pts.push([...e(24,r+1,h),3,.2,.15,1.6],[...e(24,-r-1,h),3,.2,.15,1.6])}*town(t,e,n,i,r,o,a){let c=[],l=[],h=new ve,u=t.o,d=o+ns,f=this.road,p=(x,v,S,M,_,T,w,E)=>{let A=this.surf(O(x,0,1e9),0,{}),R=Math.cos(A.th),I=Math.sin(A.th),L=A.x+R*v-u.x,k=A.y+S-u.y,D=A.z+I*v-u.z,F=-A.th+T,U=Math.cos(F),H=-Math.sin(F),J=Math.sin(F),et=Math.cos(F),it=h.p.length/3;for(let[mt,Ht]of[[-1,-1],[1,-1],[-1,1],[1,1]])h.v(L+U*mt*M/2,k+Ht*_/2,D+H*mt*M/2,J,0,et,mt<0?w[0]:w[2],Ht<0?w[1]:w[3],[v,x-r,S,E]);h.q(it,it+1,it+2,it+3)},m=x=>{let v=x%4/4,S=1-(Math.floor(x/4)+1)/16;return[v+.002,S+.001,v+.248,S+.0615]},y=x=>[x/16+.001,.251,(x+1)/16-.001,.499];for(let x of[-1,1]){let v=e()*3;for(;v<yt-5;){let S=e.range(9,21),M=v+S/2;if(a&&M+S/2>34&&M-S/2<62&&v<62){v=62;continue}if(v+S>yt)break;let _=e()<.2,T=3.6+3.5*(_?e.int(9,17):e.int(2,7)),w=e.range(12,18),E=x*(d+w/2+e()*.8),A=this.surf(r+M,0,{}),R=.02+e()*.96,I=A.x+Math.cos(A.th)*E,L=A.z+Math.sin(A.th)*E;c.push({x:I,y:A.y,z:L,ry:-A.th,sc:[w,T,S],b:[w,T,S,R]}),e()<.7&&l.push({x:I,y:A.y+T,z:L,ry:-A.th,sc:[w*.35,2.6,S*.4],c:[.5,.5,.48]}),e()<.5&&l.push({x:I+2,y:A.y+T,z:L+1,cyl:1,sc:[2,2.2,2],c:e()<.5?[.12,.3,.6]:[.8,.62,.1]});let k=x*(Math.abs(E)-w/2-.12),D=x>0?-Math.PI/2:Math.PI/2,F=Math.max(1,Math.round(S/6.5));for(let U=0;U<F;U++)p(r+v+(U+.5)*S/F,k,3.35,S/F-.35,Math.min((S/F-.35)/4,1.25),D,m(e.int(0,31)),e()<.85?1:.1);if(e()<.75){let U=e.int(1,3);for(let H=0;H<U;H++)p(r+v+.6+H*.05,x*(Math.abs(k)-.75),6.2+H*3.6+e(),1.05,3.3,0,y(e.int(0,15)),e()<.85?1:.15)}T>14&&e()<.5&&p(r+M,k,T-1.6,Math.min(S*.8,9),2,D,m(e.int(0,31)),1),v+=S+(e()<.25?e.range(1.5,4):.4),c.length%3===0&&(yield)}for(let S=0;S<3;S++){let M=e()*yt,_=x*(d+40+e()*90),T=e.range(26,78),w=this.surf(r+M,0,{});if(a&&Math.abs(M-48)<24)continue;let E=e()<.55,A=E?34:e.range(18,30),R=E?13:A;c.push({x:w.x+Math.cos(w.th)*_,y:w.y,z:w.z+Math.sin(w.th)*_,ry:-w.th,sc:[R,T,A],b:[R,T,A,E?2+e()*.9:.02+e()*.9]})}if(a)for(let S of[-1,1])for(let M=0;M<4;M++){let _=e.range(12,18),T=x*(d+24+M*19),w=this.surf(r+48,0,{}),E=S*(6.5+3+8),A=3.6+3.5*e.int(2,9);c.push({x:w.x+Math.cos(w.th)*T+Math.sin(w.th)*E,y:w.y,z:w.z+Math.sin(w.th)*T-Math.cos(w.th)*E,ry:-w.th,sc:[_,A,13],b:[_,A,13,.02+e()*.9]})}}this.inst(t,this.g.box,this.bMat,c,{b:1,cast:!0}),this.inst(t,this.g.box,this.prop,l.filter(x=>!x.cyl)),this.inst(t,this.g.cyl,this.prop,l.filter(x=>x.cyl)),this.add(t,h.make(),this.shop),yield;let b=[],g=[];for(let x of[-1,1])for(let v=0;v<6;v++){let S=v*16+8;if(a&&S>26&&S<70)continue;let M=i(S/ft,x*(o+1),.1),_=.8+e()*.3,T=.62+e()*.14,w={x:M[0]+u.x,y:M[1]+u.y,z:M[2]+u.z,s:T,ry:e()*Ot,c:[1.5*_,1.12*_,.28*_],d:x*(o+1),ls:S,h:4};b.push(w),g.push({...w,s:void 0,sc:[T,T,T],h:1.5})}this.inst(t,this.g.broad2,this.fol,b,{cast:!0}),this.inst(t,this.g.trunk,this.trunk,g,{cast:!0})}furniture(t,e,n,i,r,o,a,c){let l=this.id,h=this.c,u=t.o,d=[],f=[],p=this.road,m=new ve;l==="bridge"&&this.pylon(t,i,n,r,o,d);let y=v=>({x:v[0]+u.x,y:v[1]+u.y,z:v[2]+u.z}),b=(v,S,M,_,T,w,E=0)=>{let A=i(v,S,M),R=-n[v].th+E,I=Math.cos(R),L=-Math.sin(R),k=Math.sin(R),D=Math.cos(R),F=m.p.length/3;for(let[U,H]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.v(A[0]+I*U*_/2,A[1]+H*T/2,A[2]+L*U*_/2,k,0,D,U<0?w[0]:w[2],H<0?w[1]:w[3],[S,v*ft,M,0]);m.q(F,F+1,F+2,F+3)},g=(v,S,M=1,_=1)=>[(v*128+1)/1024,1-((S+_)*128-1)/512,((v+M)*128-1)/1024,1-(S*128+1)/512],x=(v,S,M,_=.08,T=[.55,.57,.58])=>f.push({...y(i(v,S,-.4)),sc:[_,M+.4,_],c:T,d:S,ls:v*ft,h:2});if(l==="city"||h.lamp){for(let v of[-1,1])for(let S=0;S<3;S++){let M=S*32+(v<0?16:0),_=M/ft,T=v*(o+.55);x(_,T,8.7,.16,[.22,.24,.26]);let w=i(_,v*(o-.55),8.65);d.push({...y(w),sc:[2.3,.09,.1],ry:-n[_].th,c:[.22,.24,.26]},{...y(i(_,v*(o-1.1),8.56)),sc:[.95,.1,.3],ry:-n[_].th,c:[.5,.5,.5]});let E=i(_,v*(o-1.1),8.5);t.pts.push([...E,2.6,1.9,1.15,2.2])}if(c){t.sig=[];for(let v of[1,-1]){let S=v>0?31:17,M=v*(o+.6);x(S,M,6.2,.2,[.75,.72,.2].map(T=>T*.5));let _=6.6;d.push({...y(i(S,M-v*_/2,5.95)),sc:[_,.13,.13],ry:-n[S].th,c:[.4,.4,.38]});for(let T of[2.6,5.8]){d.push({...y(i(S,M-v*T,5.55)),sc:[1.5,.44,.24],ry:-n[S].th,c:[.05,.05,.055]});let w=t.pts.length;for(let E=0;E<3;E++){let A=i(S,M-v*T+v*(E-1)*-.46*-1,5.77);t.pts.push([A[0]-Math.sin(n[S].th)*v*.16,A[1],A[2]+Math.cos(n[S].th)*v*.16,0,0,0,.9])}t.sig.push(w)}}}}if(l!=="city"&&l!=="track"&&l!=="forest"){let v={30:0,50:1,60:2,110:3,80:8,90:9,70:10,100:11}[h.limit];t.k%9===2&&!p.zone(r+20,"tunnel")&&(x(10,o+.5,2.6),b(10,o+.5,2.6,.75,.75,v>7?g(v-8,1):g(v,0)));for(let S of p.zones)if(S.type==="hair"||l==="coast"){if(S.type!=="hair")continue;for(let _=Math.max(r,S.s0+6);_<Math.min(r+yt,S.s1+8);_+=7){let T=Math.round((_-r)/ft);if(T>47)break;let w=-S.dir,E=w*(o+.35);x(T,E,1.3,.06),b(T,E,1.35,.55,.65,g(S.dir>0?6:7,0),w*-.35)}let M=S.s0-34;if(M>=r&&M<r+yt){let _=Math.round((M-r)/ft);x(Math.min(_,47),o+.5,2.3),b(Math.min(_,47),o+.5,2.35,.85,.8,g(S.dir>0?4:5,0))}}if((l==="highway"||h.rails)&&!p.map&&t.k%9===4&&!p.zone(r+40,"tunnel")){let M=Math.floor(t.k/9)%4;for(let _ of[o+.7,0])x(20,_,7.4,.32);d.push({...y(i(20,o/2+.3,7.2)),sc:[o+1.2,.35,.3],ry:-n[20].th,c:[.5,.52,.53]}),b(20,o*.62,7.3,6.4,2.4,[g(4,1,4,1.5),g(M%2*4,2.5,4,1.5)][M&1])}if(l==="coast"||l==="pass"&&!h.snowy||l==="desert"){let S=[],M=-(o+2.6),_=null;for(let T of[0,48,96]){let w=r+T;if(p.zoneW(w,"tunnel",1)>0||p.zoneW(w,"bridge",1)>0){_=null;continue}let E=T/ft,A=i(E,M,0),R=p.height(A[0]+u.x,A[2]+u.z,p.index(A[2]+u.z))-u.y;T<96&&(f.push({x:A[0]+u.x,y:R+u.y-.4,z:A[2]+u.z,sc:[.3,9.4,.3],c:[.62,.61,.58],d:M,ls:T,h:3}),d.push({x:A[0]+u.x,y:R+u.y+8.3,z:A[2]+u.z,sc:[1.8,.1,.1],ry:-n[E].th,c:[.4,.4,.4]}));let I=[A[0],R+8.45,A[2],n[E].ct,n[E].st];if(_)for(let L of[-.8,0,.8])for(let k=0;k<10;k++)for(let D of[k/10,(k+1)/10])S.push(B(_[0]+_[3]*L,I[0]+I[3]*L,D),B(_[1],I[1],D)-Math.sin(D*3.14)*.9-(L===0?-.1:0),B(_[2]+_[4]*L,I[2]+I[4]*L,D));_=I}if(S.length){let T=new dt;T.setAttribute("position",new at(S,3));let w=new ci(T,this.wire);w.userData.own=!0,w.position.copy(u),t.g.add(w)}}if(l!=="highway"&&l!=="ramp"&&!h.rails)for(let S=0;S<48;S+=12)for(let M of[-1,1]){if(p.zone(r+S*ft,"tunnel"))continue;let _=M*(o+.02);d.push({...y(i(S,_,0)),sc:[.1,.95,.05],ry:-n[S].th,c:[.8,.8,.78],d:_,ls:S*ft});let T=i(S,_-M*.02,.84);t.pts.push([T[0],T[1],T[2],(M>0,.5),M>0?.42:.1,.05,.12])}}p.map&&this.guide(t,i,n,r,o,y,x,d),l==="track"&&this.trackProps&&this.trackProps(t,i,n,r,d,f,y,b),this.inst(t,this.g.box,this.prop,d,{cast:!0}),this.inst(t,this.g.cyl,this.prop,f,{cast:!0}),m.empty||this.add(t,m.make(),this.sign,{cast:!0})}turn(t){for(let e of this.spin)e.rotation.z-=t*1.15}signal(t,e){let n=(e+t*7.3)%30;return n<16?"g":n<19?"y":"r"}signals(t){if(!(this.id!=="city"&&!this.road.map))for(let[e,n]of this.chunks){if(!n.sig||!n.points)continue;let i=this.signal(e,t);if(n.sigNow===i)continue;n.sigNow=i;let r=n.points.geometry.attributes.aC,o=[i==="r"?[2.6,.12,.06]:[.05,0,0],i==="y"?[2.4,1.3,.1]:[.04,.02,0],i==="g"?[.1,2.2,1.1]:[0,.03,.01]];for(let a of n.sig)for(let c=0;c<3;c++)r.setXYZ(a+c,...o[c]),r.setW(a+c,i==="ryg"[c]?.95:.4);r.needsUpdate=!0}}lamps(t,e){let n=bt.uLampP.value,i=this.c.lamp,r={},o=bt.uLamp.value.w;for(let c=0;c<4;c++)n[c].w=0;let a=this.road.zone(t,"tunnel")||this.road.zone(t+14,"tunnel");if(a){let c=Math.round(t/12);for(let l=0;l<4;l++){let h=(c+(l>>1))*12;if(h<a.s0||h>a.s1)continue;this.surf(h,(l%2?1:-1)*this.road.half*.75,r);let u=l%2?1:-1,d=u*this.road.half*.7;n[l].set(r.x+Math.cos(r.th)*d,r.y+5.6,r.z+Math.sin(r.th)*d,9)}bt.uLampC.value.setRGB(1,.76,.46);return}if(bt.uLampC.value.setRGB(1,.76,.48),i&&o>0){let c=Math.floor((t+6)/(i/2));for(let l=0;l<4;l++){let h=c+l-1,u=h*i/2,d=h%2?-1:1,f=d*(this.road.half+this.c.shoulder-1.1);u<0||(this.surf(u,0,r),n[l].set(r.x+Math.cos(r.th)*f,r.y+8.5,r.z+Math.sin(r.th)*f,o*.9))}}}},Rc=new ot;var bo={yuseong:{ev:1,m:2180,f:.49,a:.6,P:560,F:20500,vmax:262,grip:1.12,cd:.52,cl:.25,roll:1.5,pitch:1.3,soft:.35,buzz:.5,quick:1.12,regen:2.4,range:480},solgae:{m:1610,f:.505,a:1,P:300,T:510,red:7e3,idle:720,gears:[4.7,3.13,2.1,1.67,1.29,1,.84,.67],fd:3.15,vmax:252,grip:1.03,cd:.6,cl:.05,roll:2.4,pitch:2,soft:.45,buzz:.55,quick:1.1,shift:.14},gureum:{m:2240,f:.52,a:1,P:370,T:710,red:6200,idle:560,gears:[4.7,3,2.1,1.6,1.25,1,.82,.64],fd:2.9,vmax:250,grip:.96,cd:.62,cl:0,roll:3.4,pitch:3,soft:1,buzz:.12,quick:.84,shift:.32},dambi:{m:1470,f:.385,a:1,P:330,T:480,red:8500,idle:850,gears:[3.9,2.3,1.65,1.3,1.08,.88,.7],fd:3.75,vmax:302,grip:1.12,cd:.62,cl:.45,roll:1.4,pitch:1.7,soft:.2,buzz:.9,quick:1.2,shift:.07},salk:{m:1690,f:.55,a:.45,P:300,T:520,red:7e3,idle:800,gears:[3.56,2.52,1.68,1.02,.79,.76,.63],fd:4.1,vmax:250,grip:1.06,wet:1.12,snow:1.35,cd:.7,cl:.12,roll:2.1,pitch:1.9,soft:.42,buzz:.6,quick:1.05,shift:.09,turbo:1},goyo:{ev:1,m:1790,f:.48,a:1,P:210,F:9300,vmax:201,grip:.95,cd:.45,cl:0,roll:2.6,pitch:2.1,soft:.6,buzz:.28,quick:1,regen:2.7,range:540},dungji:{m:2020,f:.55,a:.4,P:185,T:420,red:6e3,idle:680,gears:[5,3.2,2.1,1.7,1.27,1,.85,.65],fd:3.4,vmax:200,grip:.92,wet:1.04,snow:1.15,cd:.86,cl:0,roll:4,pitch:3,soft:.85,buzz:.22,quick:.86,shift:.26},bawi:{m:2160,f:.52,a:.5,P:150,T:500,red:4400,idle:700,gears:[4.7,3,2.1,1.6,1.28,1,.8,.65],fd:4.1,vmax:172,grip:.84,wet:1.05,snow:1.35,dirt:1.32,cd:1.35,cl:0,roll:5.4,pitch:4.2,soft:1.15,buzz:1,quick:.74,shift:.32,tall:1},beom:{m:1480,f:.42,a:.68,P:470,T:600,red:8800,idle:950,gears:[3.13,2.18,1.63,1.28,1.03,.84,.69],fd:4.5,vmax:325,grip:1.22,cd:.72,cl:.95,roll:.9,pitch:1,soft:.1,buzz:1.25,quick:1.32,shift:.05},dokkaebi:{ev:1,m:1980,f:.5,a:.62,P:440,F:16800,vmax:260,grip:1.08,cd:.7,cl:.2,roll:2,pitch:1.9,soft:.35,buzz:.7,quick:1.18,regen:3.2,range:390,fake:{red:8e3,idle:1e3,steps:[48,82,118,156,200,250]}},mulgyeol:{ev:1,m:2080,f:.5,a:.55,P:310,F:12600,vmax:210,grip:1,cd:.52,cl:.05,roll:2.3,pitch:1.7,soft:.55,buzz:.35,quick:1,regen:3.4,range:510},baram:{m:990,f:.5,a:1,P:118,T:188,red:7500,idle:850,gears:[3.6,2.1,1.45,1.08,.84,.68],fd:3.9,vmax:214,grip:.98,cd:.6,cl:0,roll:3.2,pitch:2.4,soft:.45,buzz:1.05,quick:1.16,shift:.24,manual:1}},Jn=9.81,xd=(s,t)=>{let e=t/s.red,n=s.turbo||s.tall?q(.06,.3,e)*(1-.32*q(.72,1.02,e)):B(.62,1,q(.05,.6,e))*(1-.2*q(.82,1.02,e));return Math.min(s.T*n,s.P*1e3/(t*.10472+1))*(t>s.red?0:1)},_o=class{constructor(t,e){this.spec=t,this.d=e,this.R=t.body.R,this.wb=t.body.wb,this.a=this.wb*(1-e.f),this.b=this.wb*e.f,this.h=t.body.H*.36,this.Iz=e.m*this.a*this.b*1.08,this.width=t.body.W,this.reset(0,0,0)}reset(t,e,n,i=0){Object.assign(this,{x:t,z:e,yaw:n,vx:i,vy:0,r:0,st:0,ax:0,ay:0,gear:1,rpm:this.d.idle||0,shiftT:0,thr:0,brk:0,pitch:0,pitchV:0,rollA:0,rollV:0,heave:0,heaveV:0,slip:0,spin:0,kwF:0,boost:0,split:this.d.a,soc:82,limitCut:0,ev:[],dist:this.dist||0,bump:0,wheelRot:0,lat:0})}mu(t){let e=this.d,n=e.grip;return t.rain&&(n*=.74*(e.wet||1)),t.snow&&(n*=.4*(e.snow||1)),t.dirt&&(n*=.66*(e.dirt||1)),t.off&&(n*=.62*(e.dirt||1)),n}step(t,e,n){let i=this.d,r=4,o=t/r,a=e.assist??1,c=this.mu(n);this.ev.length=0,this.thr=Vt(this.thr,e.thr,e.thr>this.thr?14:22,t),this.brk=Vt(this.brk,e.brk,16,t);let l=Math.max(this.vx,0),h=.56,u=Math.atan(this.wb*c*Jn*(a>.5?.98:1.25)/(l*l+5))+.022,d=Math.min(h,u*(a?1:1.5)+(l<8?.2:0));this.dmax=d;let f=O(e.steer,-1,1)*d+(e.ff||0),p=(e.analog?9:4.4)*i.quick;this.st+=O(f-this.st,-p*t*Math.max(d,.05)*1.4-.002,p*t*Math.max(d,.05)*1.4+.002),this.st=O(this.st,-h,h);let m=0;for(let A=0;A<r;A++){let R=this.vx,I=Math.abs(R),L=0,k=this.thr;this.limitCut>0&&(k*=.1,this.limitCut-=o);let D=e.reverse&&R<2.5;if(n.go===!1&&(k=0),i.ev){let X=I*3.6/i.vmax;L=k*Math.min(i.F,i.P*1e3/Math.max(I,3))*(X>1?0:1),D&&(L=-this.thr*3600*(R>-6?1:0)),k<.04&&R>.4&&!D&&(L-=i.m*i.regen*.62*q(.3,5,R)*(1-q(20,60,R)*.55)),m=L*R/1e3}else{let X=i.gears[this.gear-1]*i.fd,G=I/this.R,V=G*X*9.549;this.shiftT>0&&(this.shiftT-=o,k*=.12);let Q=this.gear===1?Math.max(V,i.idle+k*(i.turbo?2300:1700)*(1-q(2,9,I))):Math.max(V,i.idle);this.rpm+=(Q-this.rpm)*Math.min(1,o*(this.shiftT>0?18:40)),i.turbo&&(this.boost+=(k*q(.15,.4,this.rpm/i.red)-this.boost)*o*3.2);let j=i.turbo?.55+.45*this.boost:1;L=k*xd(i,this.rpm)*j*X*.9/this.R,D?L=-this.thr*4200*(R>-6?1:0):this.gear>0&&R>1&&(L-=(1-k)*(.045*i.T*(.35+this.rpm/i.red))*X/this.R),this.rpm>i.red*.995&&this.limitCut<=0&&(this.limitCut=.045,this.ev.push("limit")),m=L*R/1e3,I*3.6>i.vmax&&(L=Math.min(L,0))}let F=this.brk*i.m*Jn*1.18*Math.min(1,c+.12),U=i.m*Jn,H=i.m*this.ax*this.h/this.wb,J=i.cl*.6*R*R,et=Math.max(U*i.f-H+J*.45,300),it=Math.max(U*(1-i.f)+H+J*.55,300),mt=c*Math.pow(et/(U*i.f),-.12),Ht=c*Math.pow(it/(U*(1-i.f)),-.12)*1.04,Nt=i.a;i.a<.9&&i.a>.1&&(Nt=O(i.a+(Math.abs(this.slipF||0)>.09?.15:0)-(this.spinR||0)*.3,.2,.85)),this.split=Nt;let Dt=L*(1-Nt),K=L*Nt,Qt=Math.sign(R)||0,Gt=I<.35;Gt||(Dt-=Qt*F*.62,K-=Qt*F*.38);let ye=mt*et,Fe=Ht*it,ne=a>.3?.9:1;this.spinR=Math.max(0,Math.abs(K)/Fe-1),this.spinF=Math.max(0,Math.abs(Dt)/ye-1);let ue=Math.max(this.spinR,this.spinF);Dt=O(Dt,-ye*(a?.93:.8),ye*ne),K=O(K,-Fe*(a?.93:.8),Fe*ne),this.spin=B(this.spin,ue>0?1:0,.1);let Z=Math.max(I,2.2),nt=Math.atan2(this.vy+this.a*this.r,Z)*(Qt||1)-this.st*(Qt||1)*(Qt||1),rt=Math.atan2(this.vy-this.b*this.r,Z)*(Qt||1);this.slipF=nt,this.slipR=rt;let ut=(X,G,V,Q,j,Ct)=>{let gt=Math.sqrt(Math.max(.06,1-Math.pow(Q/j,2)*.92));return-V*G*gt*Math.sin(1.42*Math.atan(Ct*X))},ht=ut(nt,et,mt,Dt,ye,13.5),Rt=ut(rt,it,Ht,K,Fe,15.5),vt=.5*1.2*i.cd*R*I+i.m*Jn*(n.off?.16:n.dirt?.026:n.snow?.022:.011)*(Gt?R*3:Qt),Bt=Math.cos(this.st),zt=Math.sin(this.st),$t=Dt*Bt+K-ht*zt-vt-i.m*Jn*(n.grade||0),pe=ht*Bt+Rt+Dt*zt+i.m*Jn*(n.bank||0),Ue=$t/i.m,ae=pe/i.m,hn=this.a*(ht*Bt+Dt*zt)-this.b*Rt;if(a>.3){let X=this.st*R/(this.wb+.0024*R*R*this.wb*.4),G=O(this.r-X,-1.2,1.2);(Math.abs(rt)>.055||Math.abs(G)>.18)&&(hn-=G*i.m*3.6*a)}let dn=R+(Ue+this.vy*this.r)*o;Gt&&this.brk>.1?(this.vx*=.6,Math.abs(this.vx)<.03&&(this.vx=0)):this.brk>.05&&dn*R<0?this.vx=0:this.vx=dn,this.vy+=(ae-R*this.r)*o,this.r+=hn/this.Iz*o;let C=q(4.5,1.2,I);C>0&&(this.vy=B(this.vy,this.vx*Math.tan(this.st)*this.b/this.wb,C*.5),this.r=B(this.r,this.vx*Math.tan(this.st)/this.wb,C*.5)),this.ax=B(this.ax,Ue,.08),this.ay=B(this.ay,ae,.08),this.yaw+=this.r*o;let N=Math.sin(this.yaw),z=Math.cos(this.yaw);this.x+=(this.vx*N+this.vy*z)*o,this.z+=(-this.vx*z+this.vy*N)*o,this.dist+=I*o,this.wheelRot+=this.vx/this.R*o}this.lat=Math.max(Math.abs(this.slipF),Math.abs(this.slipR));let y=this.vx*3.6;if(i.ev)if(this.kwF=Vt(this.kwF,O(m/i.P,-.35,1),9,t),this.soc=Math.max(3,this.soc-Math.max(m,m*.7)*t/3600/(i.range*.17)*100),i.fake){let A=i.fake,R=0;for(;R<A.steps.length-1&&y>A.steps[R]*(.62+.38*this.thr);)R++;R+1!==this.gear&&(R+1>this.gear?this.ev.push("up"):this.ev.push("down"),this.gear=R+1,this.limitCut=.05);let I=R?A.steps[R-1]:0,L=O((y-I*.55)/(A.steps[R]*1-I*.55),0,1.04);this.rpm=Vt(this.rpm,B(R?A.red*.42:A.idle,A.red,L)*(.9+.1*this.thr),12,t)}else this.rpm=Math.abs(this.vx)*90;else if(this.kwF=Vt(this.kwF,O(m/i.P,0,1),9,t),this.soc=Math.max(4,this.soc-Math.max(m,4)*t/3600*.16),this.sinceUp=(this.sinceUp||0)+t,this.sinceDn=(this.sinceDn||0)+t,this.shiftT<=0&&!e.reverse){let A=i.gears.length,R=k=>Math.abs(this.vx)/this.R*i.gears[k-1]*i.fd*9.549,I=B(.36,.975,Math.pow(this.thr,1.2))*i.red,L=B(.2,.62,this.thr)*i.red;this.gear<A&&R(this.gear)>I&&(this.thr>.05||R(this.gear)>i.red*.8)&&(this.sinceDn>.9||R(this.gear)>i.red*.94)?(this.sinceUp=0,this.gear++,this.shiftT=i.shift,this.ev.push("up")):this.gear>1&&R(this.gear)<L&&R(this.gear-1)<i.red*.9&&(this.sinceUp>1.5||this.thr>.9||R(this.gear)<i.red*.12)&&(this.sinceDn=0,this.gear--,this.shiftT=i.shift*.8,this.ev.push("down"))}let b=Math.abs(this.vx),g=n.s||0,x=(n.dirt?2.6:n.off?2.8:n.city?.9:.75)*(n.snow?1.3:1),v=x*(.35+i.buzz*.65)*q(.5,12,b),S=Ee(g*.09,1.3)*.5+Ee(g*.31,7.7)*.3,M=Ee(g*1.7,3.1)*.12,_=S*.03*x*(.5+i.soft)+M*.03*v,T=B(15,7.2,Math.min(i.soft,1)),w=B(.55,.26,Math.min(i.soft,1)),E=(A,R,I)=>{let L=(I-this[A])*T*T-this[R]*2*w*T;this[R]+=L*t,this[A]+=this[R]*t};for(let A=0;A<1;A++)E("pitch","pitchV",O(-this.ax/Jn,-1.3,1.3)*i.pitch*.01745+Ee(g*.13,21)*.006*x*(.4+i.soft)),E("rollA","rollV",O(this.ay/Jn,-1.5,1.5)*i.roll*.01745+Ee(g*.11,41)*.006*x*(.4+i.soft)),E("heave","heaveV",_);return this.bump=M*v,Math.abs(this.ax)<.02&&(this.ax*=.9),this}};function Mo(s,t,e,n,i=2.4,r=140){let o=99,a={};for(let c=0;c<r;c+=6){s.at(t+c,a);let l=Math.abs(a.k),h=Math.sqrt(n/Math.max(l,4e-4));o=Math.min(o,Math.sqrt(h*h+2*i*Math.max(0,c-e*.35)))}return o}var rl=["#e8e8e6","#dcdedf","#1a1c1f","#2b2e33","#8b9096","#5c6268","#22324a","#6e1f22","#d8d2c4","#3c4a42"],wo=class{constructor(t,e){this.scene=t,this.w=e,this.list=[],this.kinds=[],this.r=ee(99),this.o={},this.root=new Pt,t.add(this.root);let n=new dt;this.N=84,n.setAttribute("position",new Ft(new Float32Array(this.N*3),3)),n.setAttribute("aC",new Ft(new Float32Array(this.N*4),4)),this.pts=new En(n,e.pointMat),this.pts.frustumCulled=!1,this.pts.renderOrder=6,t.add(this.pts)}prepare(){if(!this.kinds.length){for(let t of["solgae","dungji","goyo","salk","gureum","mulgyeol"]){let e=Se.find(i=>i.id===t),n=es(e,1);this.kinds.push(this.bake(n,e))}this.kinds.push(this.truck())}}bake(t,e){t.updateMatrixWorld(!0);let n=t.userData.mesh,i=[];t.traverse(a=>{if(!a.isMesh||a===n)return;let c=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let d in c.attributes)["position","normal"].includes(d)||c.deleteAttribute(d);c.applyMatrix4(a.matrixWorld);let l=a.material.color||new ot(.1,.1,.1),h=c.attributes.position.count,u=new Float32Array(h*3);for(let d=0;d<h;d++)u.set([l.r,l.g,l.b],d*3);c.setAttribute("color",new Ft(u,3)),i.push(c)});let r=De(i),o=rl.slice(0,6).map((a,c)=>sl(t.userData.tx,rl[(c*3+e.id.length)%rl.length],{flake:.3}));return{body:n.geometry,rest:r,mats:o,L:e.body.L,W:e.body.W,y:.66,hw:e.body.W*.38}}truck(){let t=pt.rbox,e=[],n=(i,r)=>{i=i.toNonIndexed&&i.index?i.toNonIndexed():i;for(let l in i.attributes)["position","normal"].includes(l)||i.deleteAttribute(l);let o=i.attributes.position.count,a=new Float32Array(o*3),c=new ot(r);for(let l=0;l<o;l++)a.set([c.r,c.g,c.b],l*3);i.setAttribute("color",new Ft(a,3)),e.push(i)};n(t(2.3,2.5,5.2,.05,0,2.05,1.2),"#dfe3e4"),n(t(2.32,.3,5.22,.02,0,1.5,1.2),"#2a6f8f"),n(t(2.15,1.75,1.7,.22,0,1.45,-2.55),"#e9ebea"),n(t(1.95,.72,.1,.05,0,1.78,-3.38),"#101418"),n(t(2.17,.5,.7,.05,0,1.78,-2.7),"#101418"),n(t(2.2,.35,.2,.05,0,.62,-3.4),"#333"),n(t(1.6,.3,6.4,.05,0,.6,.2),"#1a1a1a");for(let i of[-2.5,1.9,2.95])for(let r of[-1,1]){let o=new Wt(.44,.44,.34,18).rotateZ(Math.PI/2).translate(r*.92,.44,i);n(o,"#151515")}return{body:null,rest:De(e),L:7.2,W:2.35,y:.75,hw:.95,slow:.86,truck:1}}reset(t,e,n){for(let r of this.list)this.root.remove(r.g);if(this.list=[],this.n=t,!t){this.pts.visible=!1;return}this.prepare(),this.pts.visible=!0,this.rest||(this.rest=At(new xt({vertexColors:!0,roughness:.55,metalness:.15}),{near:1,key:"trest"}));let i=this.w.c;for(let r=0;r<t;r++){let o=this.r,a=this.kinds[o()<(n==="highway"?.2:.08)?6:o.int(0,5)],c=new Pt,l=null;if(a.body){l=o.pick(a.mats);let p=new lt(a.body,l);p.castShadow=!0,c.add(p)}let h=new lt(a.rest,this.rest);h.castShadow=!0,c.add(h),this.root.add(c);let u=r%5<(i.lanes>1?3:2)?1:-1,d=i.lanes>1?o.int(a.truck?i.lanes-1:0,i.lanes-1):0,f={g:c,k:a,mat:l,dir:u,lane:d,v:i.tSpeed,s:0,d:0,f:.86+o()*.24,brake:0};this.place(f,e+(u>0?60+r*(i.lanes>1?34:80):130+r*70),1),this.list.push(f)}}laneD(t){let e=this.w.road,n=e.map?e.prof(t.s):this.w.c,i=Math.min(t.lane,n.lanes-1);return t.dir*(n.median/2+(i+.5)*n.laneW)}place(t,e){for(let n=0;n<8&&this.list.some(i=>i!==t&&i.dir===t.dir&&i.lane===t.lane&&Math.abs(i.s-e)<22);n++)e+=26;t.s=Math.max(8,e),t.d=this.laneD(t),t.v=this.w.c.tSpeed*t.f*(t.k.slow||1)}update(t,e,n){if(!this.n)return;let i=this.w,r=i.c,o=i.road,a=this.o,c=this.pts.geometry.attributes.position,l=this.pts.geometry.attributes.aC,h=null,u=0,d=i.pointMat.uniforms.gain.value>.4;for(let f of this.list){(f.dir>0?f.s<e.s-130||f.s>e.s+i.ahead-60:f.s<e.s-110)&&this.place(f,f.dir>0?f.s<e.s?e.s+i.ahead-160-this.r()*120:e.s+90+this.r()*100:e.s+i.ahead-130-this.r()*150);let p=o.map?o.prof(f.s):r;o.map&&(f.d=Vt(f.d,this.laneD(f),1.1,t),f.hide=p.oneway&&f.dir<0);let m=Math.min(p.tSpeed*f.f*(f.k.slow||1),f.dir>0?Mo(o,f.s,f.v,2.6,1.8,70):99,f.dir<0?Math.sqrt(2.6/Math.max(4e-4,Math.abs(o.at(f.s,a).k))):99),y=O((m-f.v)*.9,-3.2,1.7),b=(A,R,I)=>{let L=(A-f.s)*f.dir-I;if(L<-1||L>70)return;let k=3.5+f.v*1.25;y=Math.min(y,O((L-k)*.35+(R-f.v)*.9,-8,1.7))};for(let A of this.list)A!==f&&A.dir===f.dir&&A.lane===f.lane&&b(A.s,A.v,(A.k.L+f.k.L)/2);if(Math.abs(e.d-f.d)<1.9&&b(e.s,e.v*(f.dir>0?1:-1),2.4+f.k.L/2),i.id==="city"||o.map){let A=this.stop(f.s,f.dir,n);if(A<60){let R=A-f.k.L/2;R>-3&&(y=Math.min(y,O((R-1-f.v*1)*.4-f.v*.2,-6,1.7))),R<1.2&&R>-3&&(f.v=0,y=0)}}f.v=Math.max(0,f.v+y*t),f.brake=Vt(f.brake,y<-.6||f.v<.3?1:0,10,t),f.s+=f.v*f.dir*t,f.s<6&&(f.s=6),i.surf(f.s,f.d,a);let g=Math.cos(a.th),x=Math.sin(a.th);if(f.x=a.x+g*f.d,f.z=a.z+x*f.d,f.g.position.set(f.x,a.sy,f.z),f.g.rotation.set(a.g*(f.dir>0?1:-1),-a.th+(f.dir<0?Math.PI:0),-a.bank*f.dir*-1,"YXZ"),f.mat){let A=f.mat.userData.u;A.uHead.value=d?1.6:.5,A.uTail.value=Math.max(A.uTail.value*.8,(d?.5:.12)+f.brake*1.6)}let v=f.s-e.s,S=f.d-e.d,M=Math.hypot(v,S),_=Math.abs(e.v-f.v*f.dir);if(f.g.visible=M<700&&!f.hide,f.hide)continue;(!h||M<h.dist)&&(h={dist:M,rel:_,side:f.dir,x:O(S/4,-1,1),c:f,ds:v,dd:S});let T=x*f.dir,w=-g*f.dir,E=(e.x-f.x)*T+(e.z-f.z)*w;for(let A of[-1,1]){let R=E>0,I=f.k,L=R?I.L/2+.05:-I.L/2-.05,k=A*I.hw;if(u>=this.N)break;if(c.setXYZ(u,f.x+T*L+g*k,a.sy+(R?I.y:I.y+.16),f.z+w*L+x*k),!d)l.setXYZW(u,0,0,0,.1);else if(R){let D=Math.pow(O(E/(M+.01),0,1),6);l.setXYZW(u,2.2*D+.3,2.1*D+.28,1.9*D+.25,.9+D*1.6)}else l.setXYZW(u,.9+f.brake*1.7,.05,.03,.8+f.brake*.5);u++,d&&u<this.N&&Cc.value>.5&&(c.setXYZ(u,c.getX(u-1),a.sy-0-.25,c.getZ(u-1)),l.setXYZW(u,l.getX(u-1)*.32,l.getY(u-1)*.32,l.getZ(u-1)*.32,1.5),u++)}}for(;u<this.N;u++)l.setXYZW(u,0,0,0,.01);return c.needsUpdate=l.needsUpdate=!0,this.near=h,h}stop(t,e,n){let r=Math.floor(t/96);for(let o=0;o<4;o++){let a=r+o*e;if(!this.w.isCross(a))continue;let c=a*96+(e>0?28.4:67.6),l=(c-t)*e;if(!(l<-3))return this.w.signal(a,n)==="g"?999:l}return 999}leader(t,e=1.7){let n=null;for(let i of this.list){let r=i.s-t.s-i.k.L/2-t.halfL;r>-2&&r<120&&Math.abs(i.d-t.d)<e&&i.dir>0&&(!n||r<n.g)&&(n={g:r,v:i.v,c:i})}return n}hit(t){for(let e of this.list)if(!e.hide&&Math.abs(e.s-t.s)<(e.k.L/2+t.halfL)*.96&&Math.abs(e.d-t.d)<(e.k.W/2+t.halfW)*.94)return e;return null}},Cc={value:0},Ic=s=>Cc=s;var yd=new ot(1.25,.86,.98),So=class{constructor(t){let n=ee(8),i=new Float32Array(1500*6),r=new Float32Array(1500*2);for(let l=0;l<1500;l++){let h=n(),u=n(),d=n();i.set([h,u,d,h,u,d],l*6),r.set([0,1],l*2)}let o=new dt;o.setAttribute("position",new Ft(i,3)),o.setAttribute("aE",new Ft(r,1)),this.u={off:{value:new P},vel:{value:new P},cam:{value:new P},box:{value:new P(34,16,34)},col:{value:new ot},a:{value:.35},inn:{value:1.6}},this.rain=new ci(o,new Le({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:"attribute float aE; uniform vec3 off,vel,cam,box; uniform float inn; varying float vA; void main(){ vec3 p=mod(position*box-off,box)-box*.5; p+=vel*aE*.028; float r=length(p.xz); vA=(1.-aE*.8)*smoothstep(17.,9.,r)*smoothstep(inn*.8,inn*1.6,r); gl_Position=projectionMatrix*viewMatrix*vec4(p+cam,1.); }",fragmentShader:`uniform vec3 col; uniform float a; varying float vA; void main(){ gl_FragColor=vec4(col,a*vA);
#include <colorspace_fragment>
}`})),this.rain.frustumCulled=!1,this.rain.renderOrder=7;let a=new dt,c=new Float32Array(1400*3);for(let l=0;l<c.length;l++)c[l]=n();a.setAttribute("position",new Ft(c,3)),this.snow=new En(a,new Le({uniforms:{...this.u,k:{value:600},big:{value:1},t:bt.uTime},transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 off,cam,box; uniform float k,t,inn,big; varying float vA; void main(){ vec3 p=mod(position*box-off+vec3(sin(t+position.y*30.)*.4,0.,cos(t*.8+position.x*30.)*.4),box)-box*.5; float r=length(p.xz); vA=smoothstep(17.,8.,r)*smoothstep(inn*.8,inn*1.6,r); vec4 m=viewMatrix*vec4(p+cam,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(k*big*.035/max(-m.z,.3),1.2,14.); }",fragmentShader:`uniform vec3 col; varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(col,smoothstep(.5,.15,d)*vA*.9);
#include <colorspace_fragment>
}`})),this.snow.frustumCulled=!1,this.snow.renderOrder=7,t.add(this.rain,this.snow),this.rain.visible=this.snow.visible=!1}update(t,e,n,i,r,o){if(this.rain.visible=i==="rain"&&!o,this.snow.visible=(i==="snow"||i==="petal")&&!o,i==="clear")return;let a=i==="petal";this.snow.geometry.setDrawRange(0,a?190:1400);let c=i==="rain"?13:a?.7:1.6,l=this.u,h=l.box.value;l.cam.value.copy(e),this.fall=((this.fall||0)-c*t)%h.y,l.off.value.set(e.x%h.x,e.y%h.y-this.fall,e.z%h.z),l.vel.value.set(-n.x,-c,-n.z),l.col.value.setScalar(B(.32,.8,r)),a&&l.col.value.multiply(yd),this.snow.material.uniforms.big.value=a?1.5:1,l.a.value=B(.2,.34,r)}};function Pc(s){let t=Ys(s.body),e=s.body,n=s.skin,i=I=>({n:t.zN,t:t.zT,f:t.zf,r:t.zr})[I[0]]+parseFloat(I.slice(1)),r=t.gz0+.03,o=i(n.ws)+.03,a=[],c=[],l=[],h=26,u=16,d=t.w(t.gz0)*(e.shoulder||.93)*(e.gb||.95)-.05,f=e.roofW/2-.03,p=(I,L)=>{let k=9,D=0;for(let F=0;F<=40;F++){let U=Tn(t,I,F/40),H=Math.abs(U[0]-L);H<k&&(k=H,D=U[1])}return D};for(let I=0;I<=u;I++){let L=I/u,k=B(r,o,L),D=0;for(let F=0;F<=h;F++){let U=(F/h-.5)*2,H=U*B(d,f,L);a.push(H,p(k,Math.abs(H))-.012,k+0),c.push(H,L)}}for(let I=0;I<u;I++)for(let L=0;L<h;L++){let k=I*(h+1)+L,D=k+h+1;l.push(k,k+1,D,k+1,D+1,D)}let m=new P(0,p(r,0),r),y=new P(0,p(o,0),o),b=m.distanceTo(y);for(let I=1;I<c.length;I+=2)c[I]*=b;let g=new dt;g.setAttribute("position",new at(a,3)),g.setAttribute("uv",new at(c,2)),g.setIndex(l),g.computeVertexNormals();let x=-(s.cab.ex??.36),v=Math.min(.62,b*.86),S={uTime:bt.uTime,wet:{value:0},spd:{value:0},wp:{value:0},wpDir:{value:1},L:{value:v},P1:{value:new Y(x+.3,-.035)},P2:{value:new Y(x+.3+.62,-.035)},sky:{value:new ot(.7,.8,.9)},gnd:{value:new ot(.1,.1,.1)},lamp:{value:new ot(0,0,0)},since:{value:new Y(9,9)},snow:{value:0},tun:bt.uTunIn,glare:{value:0}},M=new lt(g,new Le({uniforms:S,transparent:!0,depthWrite:!1,side:qt,vertexShader:"varying vec2 vU; varying vec3 vN,vV; void main(){ vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-p.xyz; gl_Position=projectionMatrix*p; }",fragmentShader:`varying vec2 vU; varying vec3 vN,vV; uniform float uTime,wet,spd,wp,wpDir,L,snow,tun,glare; uniform vec2 P1,P2,since; uniform vec3 sky,gnd,lamp;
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
    }`}));M.renderOrder=8,M.frustumCulled=!1;let _=new Pt;_.add(M);let T=At(new xt({color:789517,roughness:.6}),{near:1,key:"wiper"}),w=new Pt,E=y.clone().sub(m).normalize(),A=new P(1,0,0).cross(E).normalize();A.y<0&&A.negate(),w.matrixAutoUpdate=!1,w.matrix.makeBasis(new P(1,0,0),E,new P(1,0,0).cross(E)).setPosition(m.clone().addScaledVector(A,.03)),_.add(w);let R=[S.P1.value,S.P2.value].map(I=>{let L=new Pt,k=new xe(v*.94,.012,.012).translate(-v*.53,0,0),D=new xe(v*.5,.018,.014).translate(-v*.25,.006,.006);return L.add(new lt(k,T),new lt(D,T)),L.position.set(I.x,I.y,0),w.add(L),L});if(s.skin.open){let I=new lt(g,new xt({color:10070704,transparent:!0,opacity:.035,roughness:.05,side:qt,depthWrite:!1}));I.renderOrder=4,_.add(I)}return _.userData={u:S,W:R,t:0,len:v},_}function Lc(s,t,e,n,i,r,o){let a=s.userData,c=a.u,l=e==="rain"?1:e==="snow"?.8:0;c.wet.value=l,c.snow.value=e==="snow"?1:0,c.spd.value=n;let h=l>0;if(a.W.forEach(u=>u.visible=!0),h){let u=e==="snow"?1.8:B(.9,.15,O(n/30,0,1)),d=.62,f=d*2+u;a.t+=t,a.t>f&&(a.t-=f,o&&o());let p=a.t,m=c.wp.value;p<d?(c.wp.value=.5-.5*Math.cos(Math.PI*p/d),c.wpDir.value=1,c.since.value.x=u*0+0,c.since.value.x=f-d):p<d*2?(c.wp.value=.5+.5*Math.cos(Math.PI*(p-d)/d),c.wpDir.value=-1,c.since.value.x=0):(c.wp.value=0,c.wpDir.value=1,c.since.value.x=p-d*2)}else c.wp.value=0;for(let u of a.W)u.rotation.z=-c.wp.value*2.45-.03;c.sky.value.copy(r.u.hor.value).multiplyScalar(i>.8?1.4:.95),c.gnd.value.copy(r.u.gnd.value).lerp(r.u.hor.value,.35).multiplyScalar(.8),c.lamp.value.setRGB(1,.75,.45).multiplyScalar(i>.5?.9:0)}function Dc(){let s=new Pt,t=[[0,0],[.027,0],[.0275,.003],[.037,.088],[.0385,.09],[.0385,.093],[.0365,.093]].map(o=>new Y(...o)),e=new lt(new pi(t,36),At(new xt({color:"#d9d2c3",roughness:.8,side:qt,envMapIntensity:.6}),{cabin:1,key:"cup"})),n=new lt(new Wt(.0352,.0312,.04,36,1,!0).translate(0,.05,0),At(new xt({color:"#a5673a",roughness:.9,envMapIntensity:.5}),{cabin:1,key:"cup"}));e.castShadow=!0;let i=new lt(new Ts(.0345,32).rotateX(-Math.PI/2),At(new xt({color:"#3a1c0c",roughness:.12,envMapIntensity:1}),{cabin:1,key:"cup"}));i.position.y=.08;let r=new lt(new Wt(.046,.048,.006,32),At(new xt({color:"#151515",roughness:1}),{cabin:1,key:"cup"}));return s.add(e,n,i,r),s.userData={liq:i,fill:1,tx:0,tz:0,vx:0,vz:0},s}function kc(s,t,e,n){let i=s.userData,r=3,o=t/r,a=0;for(let d=0;d<r;d++)i.vx+=((-n/9.81-i.tx)*17*17-2*.13*17*i.vx)*o,i.vz+=((e/9.81-i.tz)*17*17-2*.13*17*i.vz)*o,i.tx+=i.vx*o,i.tz+=i.vz*o;let c=Math.hypot(i.tx,i.tz),l=.5+(1-i.fill)*2.3;c>l&&(a=(c-l)*t*.95,i.fill=Math.max(0,i.fill-a));let h=Math.min(1,.9/Math.max(c,.01));i.liq.rotation.set(Math.atan(i.tz*h),0,-Math.atan(i.tx*h),"XZY"),i.liq.position.y=.012+.071*i.fill;let u=.0268+.0082*i.fill;return i.liq.scale.setScalar(u/.0345*.98),a}var ol=(s,t,e,n,i)=>{let r=e[0]-t[0],o=e[1]-t[1],a=e[2]-t[2],c=s[0]-t[0],l=s[1]-t[1],h=s[2]-t[2],u=O((c*r+l*o+h*a)/(r*r+o*o+a*a),0,1);return Math.hypot(c-r*u,l-o*u,h-a*u)-B(n,i,u)},is=(s,t,e)=>{let n=O(.5+.5*(t-s)/e,0,1);return B(t,s,n)-e*n*(1-n)};function vd(s){let t=[[.031,.01,.98],[.0105,.0104,1.03],[-.0105,.01,1],[-.0305,.0088,.9]],e=t.map(([r,o,a])=>{let c=s+o;return[[[c+.013,r*.92,.016],[c+.006,r,-s*.9-.004],o*1.18,o*1.12],[[c+.006,r,-s*.9-.004],[.004,r*1.02-.001,-(s+o*.9)*a],o*1.1,o],[[.004,r*1.02-.001,-(s+o*.9)*a],[-(s+o*.45),r*1.02-.002,-s*.55],o,o*.84]]}),n=[[[s+.0225,.026,.022],[s+.026,-.027,.026],.0165,.0168],[[s+.022,.012,.031],[s+.032,-.036,.044],.015,.019],[[s+.026,-.03,.036],[s+.043,-.056,.088],.0195,.0212],[[s+.037,-.02,.034],[s+.049,-.056,.092],.0165,.0215],[[s+.046,-.056,.088],[s+.062,-.078,.15],.0235,.027]],i=[[[s+.022,-.014,.041],[s+.004,.014,.036],.0145,.0125],[[s+.004,.014,.036],[-.003,.043,s+.0095],.0125,.0098]];return r=>{let o=9;for(let l of n)o=is(o,ol(r,...l),.012);let a=9;for(let l of e){let h=9;for(let u of l)h=is(h,ol(r,...u),.004);a=is(a,h,.0022)}o=is(o,a,.0065);let c=9;for(let l of i)c=is(c,ol(r,...l),.006);return is(o,c,.006)}}function _d(s,t,e,n){let i=[0,1,2].map(p=>Math.ceil((e[p]-t[p])/n)+1),[r,o,a]=i,c=new Float32Array(r*o*a),l=new Int32Array(r*o*a).fill(-1),h=(p,m,y)=>(y*o+m)*r+p,u=[],d=[];for(let p=0;p<a;p++)for(let m=0;m<o;m++)for(let y=0;y<r;y++)c[h(y,m,p)]=s([t[0]+y*n,t[1]+m*n,t[2]+p*n]);for(let p=0;p<a-1;p++)for(let m=0;m<o-1;m++)for(let y=0;y<r-1;y++){let b=0,g=0,x=0,v=0,S=[];for(let _=0;_<8;_++)S.push(c[h(y+(_&1),m+(_>>1&1),p+(_>>2))]);let M=0;for(let _ of S)_<0&&M++;if(!(!M||M===8)){for(let[_,T]of bd){let w=S[_],E=S[T];if(w<0==E<0)continue;let A=w/(w-E);g+=B(_&1,T&1,A),x+=B(_>>1&1,T>>1&1,A),v+=B(_>>2,T>>2,A),b++}l[h(y,m,p)]=u.length/3,u.push(t[0]+(y+g/b)*n,t[1]+(m+x/b)*n,t[2]+(p+v/b)*n)}}for(let p=1;p<a-1;p++)for(let m=1;m<o-1;m++)for(let y=1;y<r-1;y++){let b=c[h(y,m,p)];for(let[g,x,v]of[[[1,0,0],[0,1,0],[0,0,1]],[[0,1,0],[0,0,1],[1,0,0]],[[0,0,1],[1,0,0],[0,1,0]]]){let S=c[h(y+g[0],m+g[1],p+g[2])];if(b<0==S<0)continue;let M=(A,R)=>l[h(y-x[0]*A-v[0]*R,m-x[1]*A-v[1]*R,p-x[2]*A-v[2]*R)],_=M(0,0),T=M(1,0),w=M(1,1),E=M(0,1);_<0||T<0||w<0||E<0||(b<0?d.push(_,T,w,_,w,E):d.push(_,w,T,_,E,w))}}let f=new dt;return f.setAttribute("position",new at(u,3)),f.setIndex(d),f.computeVertexNormals(),f}var bd=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],al={};function Md(s){let t=s.toFixed(4);if(al[t])return al[t];let e=vd(s),n=_d(e,[-.045,-.12,-.05],[.12,.07,.165],.0036);n.deleteAttribute("uv");let i=n.attributes.position,r=new Float32Array(i.count*3);for(let o=0;o<i.count;o++){let a=i.getX(o),c=i.getY(o),l=i.getZ(o),h=Math.exp(-Math.pow((a-s-.024)/.012,2)-Math.pow((l-.004)/.016,2))*.6+Math.exp(-Math.pow((l+s+.012)/.01,2))*.35,u=Math.abs(Math.sin((c+.0205)/.0205*Math.PI));r.set([.47+h*.05,.265-h*.05,.175-h*.04].map(d=>d*B(1,.92,(1-u)*(l<.01?1:0))),o*3)}return n.setAttribute("color",new Ft(r,3)),al[t]=n}function Fc(s){let t=At(new Gn({vertexColors:!0,roughness:.6,sheen:.12,sheenColor:new ot(.9,.35,.22),sheenRoughness:.5,envMapIntensity:.4}),{cabin:1,key:"skin",normal:"vec3 q=vWp*0.+vHp*900.; normal=normalize(normal+(vec3(ns(q.xy),ns(q.yz),ns(q.zx))-.5)*.10);",vHead:"varying vec3 vHp;",vert:"vHp=position;",fHead:"varying vec3 vHp;"}),e=At(new xt({color:s.sleeve,roughness:.95,envMapIntensity:.35,normalMap:s.cloth,normalScale:new Y(.6,.6),side:qt}),{cabin:1,key:"sleeve"}),n=Md(s.grip),i=[];for(let r of[-1,1]){let o=new Pt,a=new lt(n,t);a.castShadow=a.receiveShadow=!0,o.add(a),r<0&&(a.scale.x=-1);let c=22,l=20,h=[],u=[],d=[];for(let m=0;m<=c;m++){let y=m/c,b=B(.034,.062,Math.pow(y,.8))+(m===0?-.004:0)+(m>0&&m<3?.002:0);for(let g=0;g<=l;g++){let x=g/l*Math.PI*2,v=1+.045*Math.sin(y*34+Math.sin(x*2)*1.7)*Math.exp(-y*2.2)+.03*Math.sin(y*13+x*3);h.push(Math.cos(x)*b*v*1.08,Math.sin(x)*b*v,y*.36-.012),d.push(g/l*3,y*5)}}for(let m=0;m<c;m++)for(let y=0;y<l;y++){let b=m*(l+1)+y;u.push(b,b+1,b+l+1,b+1,b+l+2,b+l+1)}let f=new dt;f.setAttribute("position",new at(h,3)),f.setAttribute("uv",new at(d,2)),f.setIndex(u),f.computeVertexNormals();let p=new lt(f,e);p.castShadow=p.receiveShadow=!0,i.push({s:r,h:o,sl:p,wrist:new P(r*(s.grip+.0555),-.0705,.127)})}return i}var Eo=Math.PI*.75,$s=Math.PI*2.25,Uc=(s,t)=>B(Eo,$s,O(s/t,0,1.02));function Nc(s,t,e,n,i){let r=i.ink||"#e9ebe8",o=i.red||"#e2412c";s.save(),s.translate(t,e);let a=s.createRadialGradient(0,0,n*.2,0,0,n);a.addColorStop(0,i.bg1||"#191b1d"),a.addColorStop(1,i.bg||"#0b0c0d"),s.fillStyle=a,s.beginPath(),s.arc(0,0,n,0,Ot),s.fill(),i.ring&&(s.strokeStyle=i.ring,s.lineWidth=n*.02,s.beginPath(),s.arc(0,0,n*.6,0,Ot),s.stroke());let c=i.major,l=i.minor||5;for(let h=0;h<=c*l;h++){let u=h/(c*l),d=B(Eo,$s,u),f=h%l===0,p=i.redFrom&&u*i.max>=i.redFrom-1e-6;s.strokeStyle=p?o:r,s.globalAlpha=f?1:.6,s.lineWidth=n*(f?.022:.01);let m=Math.cos(d),y=Math.sin(d),b=f?i.tick||.8:.86;s.beginPath(),s.moveTo(m*n*.93,y*n*.93),s.lineTo(m*n*b,y*n*b),s.stroke()}s.globalAlpha=1,i.redFrom&&(s.strokeStyle=o,s.lineWidth=n*.03,s.beginPath(),s.arc(0,0,n*.935,B(Eo,$s,i.redFrom/i.max),$s),s.stroke()),s.fillStyle=r,s.textAlign="center",s.textBaseline="middle",s.font=`${i.weight||600} ${n*(i.fs||.17)}px ${de}`;for(let h=0;h<=c;h++){if(i.skip&&h%i.skip)continue;let u=B(Eo,$s,h/c),d=(i.tick||.8)-.155;s.fillText(Math.round(i.max/c*h/(i.div||1)),Math.cos(u)*n*d,Math.sin(u)*n*d)}i.label&&(s.font=`500 ${n*.1}px ${de}`,s.globalAlpha=.75,s.fillText(i.label,0,n*(i.ly??.42)),s.globalAlpha=1),s.restore()}var Et=(s,t,e,n,i,r=600,o="center")=>{s.font=`${r} ${i}px ${de}`,s.textAlign=o,s.textBaseline="middle",s.fillText(t,e,n)};var wd=(s,t,e,n,i,r)=>{s.beginPath(),s.roundRect?s.roundRect(t,e,n,i,r):s.rect(t,e,n,i)};function Bc(s,t,e,n,i,r,o=.5,a=.86,c=.55){let l=n.path;!l||l.length<2||(s.save(),s.beginPath(),l.forEach((h,u)=>{let d=t*o+h[0]*c*e/260,f=e*a-h[1]*c*e/260;u?s.lineTo(d,f):s.moveTo(d,f)}),s.lineJoin=s.lineCap="round",s.lineWidth=r*1.8,s.strokeStyle="rgba(255,255,255,.14)",s.stroke(),s.lineWidth=r,s.strokeStyle=i,s.stroke(),s.restore())}var Zs=(s,t,e,n,i)=>{i&&(s.fillStyle="#d02a22",s.beginPath(),s.arc(t,e,n,0,Ot),s.fill(),s.fillStyle="#fff",s.beginPath(),s.arc(t,e,n*.76,0,Ot),s.fill(),s.fillStyle="#111",Et(s,i,t,e+n*.05,n*(i>99?.72:.9),800))},Kn=(s,t,e,n,i)=>{if(!(!i.blink||!i.blinkOn)){s.fillStyle="#41e07a";for(let r of[-1,1])if(i.blink===r||i.blink===2){let o=r<0?t*.06:t*.94;s.beginPath(),s.moveTo(o+r*n,e),s.lineTo(o,e-n),s.lineTo(o,e-n*.45),s.lineTo(o-r*n,e-n*.45),s.lineTo(o-r*n,e+n*.45),s.lineTo(o,e+n*.45),s.lineTo(o,e+n),s.fill()}}},To={comet(s,t,e,n){s.fillStyle="#05090a",s.fillRect(0,0,t,e);let i=O(n.kwF,-.35,1),r=t*.5,o=u=>e*(.86-.12*Math.sin(u*Math.PI)),a=u=>t*(.12+.76*u);s.lineCap="round",s.strokeStyle="rgba(255,255,255,.12)",s.lineWidth=5,s.beginPath();for(let u=0;u<=40;u++)s.lineTo(a(u/40),o(u/40));s.stroke();let c=.26,l=c+i*(1-c),h=26;for(let u=0;u<h;u++){let d=B(c,l,u/h),f=B(c,l,(u+1)/h);s.strokeStyle=i>=0?`rgba(255,${130-u*2},${80-u},${.15+.85*u/h})`:`rgba(110,235,190,${.2+.8*u/h})`,s.lineWidth=3+7*u/h,s.beginPath(),s.moveTo(a(d),o(d)),s.lineTo(a(f),o(f)),s.stroke()}s.fillStyle="#fff",s.beginPath(),s.arc(a(l),o(l),8,0,Ot),s.fill(),s.fillStyle="#f4f6f4",Et(s,n.spd,r,e*.42,e*.46,600),s.fillStyle="rgba(255,255,255,.55)",Et(s,"km/h",r,e*.68,e*.075,500),s.fillStyle="#ff8a5c",Et(s,n.gear,t*.24,e*.42,e*.17,700),s.fillStyle="rgba(255,255,255,.7)",Et(s,`${n.soc}%`,t*.76,e*.36,e*.105,600),Et(s,`${n.range} km`,t*.76,e*.5,e*.075,500),Zs(s,t*.88,e*.42,e*.085,n.limit),Kn(s,t,e*.13,15,n)},wideDial(s,t,e,n){s.fillStyle="#0a0b0a",s.fillRect(0,0,t,e);let i=t/2,r=e*.6,o=e*.5,a=28,c=O(n.rpm/n.red,0,1.08);for(let l=0;l<a;l++){let h=l/(a-1),u=Math.PI*(1+h),d=h<=c,f=h>.86;s.save(),s.translate(i,r+26),s.rotate(u),s.fillStyle=d?f?"#ff4b2e":"#e9efb0":"rgba(255,255,255,.10)",s.fillRect(o*1.02,-5,40,10),s.restore()}s.fillStyle="#f2f4e6",Et(s,n.spd,i,r-4,e*.38,700),Et(s,n.gear,i,r+e*.27,e*.14,700),s.fillStyle="rgba(255,255,255,.6)",Et(s,"\uD130\uBCF4",t*.15,e*.3,e*.085,500),Et(s,"\uC55E\uB4A4 \uD798",t*.85,e*.3,e*.085,500),s.fillStyle="rgba(255,255,255,.12)",s.fillRect(t*.07,e*.42,t*.16,14),s.fillRect(t*.77,e*.42,t*.16,14),s.fillStyle="#cfe36a",s.fillRect(t*.07,e*.42,t*.16*O(n.boost,0,1),14),s.fillRect(t*.77,e*.42,t*.16*O(n.split,0,1),14),s.fillStyle="#f2f4e6",Et(s,`${(n.boost*1.4).toFixed(1)}`,t*.15,e*.6,e*.13,600),Et(s,`${Math.round((1-n.split)*100)}:${Math.round(n.split*100)}`,t*.85,e*.6,e*.13,600),Zs(s,t*.27,e*.82,e*.075,n.limit),Kn(s,t,e*.13,15,n)},calm(s,t,e,n){s.fillStyle="#10181a",s.fillRect(0,0,t,e),s.fillStyle="#f0f2ec",Et(s,n.spd,t*.24,e*.5,e*.5,600),s.fillStyle="rgba(240,242,236,.6)",Et(s,"km/h",t*.24,e*.82,e*.09,500),Bc(s,t,e,n,"#9fc79a",9,.56,.82,.5),s.fillStyle="#f0f2ec",s.beginPath(),s.moveTo(t*.56,e*.72),s.lineTo(t*.56+11,e*.86),s.lineTo(t*.56-11,e*.86),s.fill(),s.fillStyle="rgba(240,242,236,.85)",Et(s,n.gear,t*.84,e*.36,e*.2,600),Et(s,`${n.range} km`,t*.84,e*.62,e*.1,500),Zs(s,t*.42,e*.24,e*.1,n.limit),Kn(s,t,e*.12,15,n)},tiger(s,t,e,n){s.fillStyle="#080706",s.fillRect(0,0,t,e);let i=34,r=O(n.rpm/n.red,0,1.06);for(let o=0;o<i;o++){let a=o/(i-1),c=t*(.05+.9*a),l=e*(.18+.26*a*a),h=a<=r;s.fillStyle=h?a>.88?"#ff2f1c":a>.7?"#ffb01f":"#f08a12":"rgba(240,138,18,.13)",s.beginPath(),s.moveTo(c,e*.06),s.lineTo(c+16,e*.06),s.lineTo(c+4,e*.06+l),s.lineTo(c-6,e*.06+l),s.fill()}r>.96&&n.blinkFast&&(s.fillStyle="rgba(255,60,30,.35)",s.fillRect(0,0,t,e)),s.fillStyle="#fff3df",Et(s,n.gear,t*.5,e*.72,e*.46,800),Et(s,n.spd,t*.2,e*.74,e*.3,700),s.fillStyle="rgba(255,243,223,.55)",Et(s,"km/h",t*.335,e*.8,e*.09,500),s.fillStyle="#fff3df",Et(s,(n.rpm/1e3).toFixed(1),t*.77,e*.74,e*.24,700),s.fillStyle="rgba(255,243,223,.55)",Et(s,"\xD71000",t*.885,e*.78,e*.09,500),Kn(s,t,e*.55,14,n)},flame(s,t,e,n){s.fillStyle="#070812",s.fillRect(0,0,t,e);let i=O(n.kwF,0,1),r=t/2,o=e*.6,a=n.t;for(let c=3;c>=0;c--){let l=e*(.26+.1*c)*(.7+i*.55);s.fillStyle=["#e8ffd0","#8dffb8","#2f8dff","#2433d6"][c],s.globalAlpha=[.95,.7,.55,.45][c]*(.35+.65*i),s.beginPath();for(let h=0;h<=40;h++){let u=h/40*Ot,d=Math.max(0,-Math.sin(u)),f=Math.sin(u*5+a*9+c)*.12+Math.sin(u*9-a*13+c*2)*.07,p=l*(.78+d*(.5+f*2));s.lineTo(r+Math.cos(u)*p*.8,o+Math.sin(u)*p*.78)}s.fill()}s.globalAlpha=1,s.fillStyle="#05060c",s.beginPath(),s.arc(r,o,e*.27,0,Ot),s.fill(),s.fillStyle="#fff",Et(s,n.spd,r,o,e*.3,800),s.fillStyle="#c8ff3e",Et(s,n.gear,t*.2,e*.5,e*.34,800),s.fillStyle="rgba(255,255,255,.6)",Et(s,"\uD749\uB0B4 \uBCC0\uC18D",t*.2,e*.78,e*.085,500),s.fillStyle="#fff",Et(s,`${Math.round(n.rpm/100)*100}`,t*.8,e*.46,e*.17,700),s.fillStyle="rgba(255,255,255,.6)",Et(s,"rpm(\uAC00\uC9DC)",t*.8,e*.65,e*.085,500),Kn(s,t,e*.13,15,n)},wave(s,t,e,n){s.fillStyle="#0a1a1c",s.fillRect(0,0,t,e);let i=O(Math.abs(n.kwF),0,1);for(let r=0;r<4;r++){s.strokeStyle=n.kwF>=0?`rgba(180,235,220,${.75-r*.17})`:`rgba(140,255,170,${.75-r*.17})`,s.lineWidth=4-r*.7,s.beginPath();for(let o=0;o<=60;o++){let a=o/60;s.lineTo(a*t,e*.76+Math.sin(a*9+n.t*(1.2+r*.2)+r)*e*(.02+i*.13)*Math.sin(a*Math.PI)+r*5)}s.stroke()}s.fillStyle="#effaf4",Et(s,n.spd,t*.5,e*.38,e*.48,500),s.fillStyle="rgba(239,250,244,.6)",Et(s,"km/h",t*.655,e*.5,e*.08,500,"left"),s.fillStyle="#effaf4",Et(s,n.gear,t*.2,e*.36,e*.15,600),Et(s,`${n.soc}%`,t*.84,e*.3,e*.11,500),Zs(s,t*.32,e*.36,e*.085,n.limit),Kn(s,t,e*.12,14,n)},lcd(s,t,e,n){s.fillStyle=n.lcdBg||"#0a0b0c",s.fillRect(0,0,t,e),s.fillStyle=n.lcdInk||"#f0ece2",Et(s,n.gear,t*.5,e*.27,e*.36,700),Et(s,n.spd,t*.5,e*.62,e*.24,600),s.globalAlpha=.6,Et(s,`${n.odo} km`,t*.5,e*.86,e*.115,500),s.globalAlpha=1,Kn(s,t,e*.14,15,n)},strip(s,t,e,n){s.clearRect(0,0,t,e),s.fillStyle="#0b0e0f",s.fillRect(0,0,t,e),s.fillStyle="#f3f6f4",Et(s,n.spd,t*.255,e*.52,e*.74,500),s.fillStyle="rgba(243,246,244,.5)",Et(s,n.gear,t*.17,e*.52,e*.42,500),Et(s,`${n.soc}%`,t*.345,e*.54,e*.36,500),s.fillStyle="rgba(255,255,255,.16)",s.fillRect(t*.42,e*.48,t*.34,4);let i=n.kwF;s.fillStyle=i>=0?"#f3f6f4":"#7ddf9a",s.fillRect(t*.505,e*.44,t*.25*O(i,-.34,1),8),n.limit&&Zs(s,t*.81,e*.5,e*.32,n.limit),Kn(s,t,e*.5,15,n)}},zc={map(s,t,e,n,i){s.fillStyle=i.bg,s.fillRect(0,0,t,e),s.strokeStyle=i.grid,s.lineWidth=2;let r=n.odoM%80/80*46;for(let f=-1;f<9;f++)s.beginPath(),s.moveTo(0,f*46+r),s.lineTo(t,f*46+r-20),s.stroke();for(let f=0;f<6;f++)s.beginPath(),s.moveTo(f*t/5,0),s.lineTo(f*t/5-26,e),s.stroke();Bc(s,t,e,n,i.line,13,.56,.8,.85),s.fillStyle=i.ink,s.beginPath(),s.moveTo(t*.56,e*.7),s.lineTo(t*.56+15,e*.85),s.lineTo(t*.56,e*.81),s.lineTo(t*.56-15,e*.85),s.fill();let o=t<e*1.15,a=o?Math.min(e*.095,t*.1):e*.105,c=(f,p,m,y)=>{let b=a*p;s.font=`${m} ${b}px Pretendard, sans-serif`;let g=s.measureText(f).width;return g>y&&(b*=y/g),b},l=o?t-28:t*.5,h=c(n.place,1,700,l-32),u=c(n.next,.78,500,l-32);s.fillStyle=i.card,wd(s,14,14,l,a*2.9,14),s.fill(),s.fillStyle=i.ink,Et(s,n.place,28,14+a*.95,h,700,"left"),s.globalAlpha=.72,Et(s,n.next,28,14+a*2.05,u,500,"left"),s.globalAlpha=1;let d=o?e-a*.9:14+a*.8;Et(s,n.clock,t-20,d,a*.85,600,"right"),s.globalAlpha=.65,Et(s,n.temp,o?24:t-20,o?d:d+a,a*.7,500,o?"left":"right"),s.globalAlpha=1}};var ss=P,Js=null,Sd=()=>Js||(Js={leather:gc(),fabric:xc(),carbon:vc()},Js.leather.repeat.set(3,3),Js.fabric.repeat.set(7,7),Js),rs=s=>{s=s.index?s.toNonIndexed():s;for(let t in s.attributes)["position","normal","uv"].includes(t)||s.deleteAttribute(t);return s.attributes.uv||s.setAttribute("uv",new Ft(new Float32Array(s.attributes.position.count*2),2)),s};function Ce(s,t=5,e=!1){let n=s[0].length,i=[],r=[],o=[];s.forEach((c,l)=>{let h=0;c.forEach((u,d)=>{d&&(h+=Math.hypot(u[0]-c[d-1][0],u[1]-c[d-1][1],u[2]-c[d-1][2])),i.push(...u),r.push((Math.abs(s[s.length-1][0][0]-s[0][0][0])>.3?u[0]:u[2])*t,h*t)})});for(let c=0;c<s.length-1;c++)for(let l=0;l<n-1;l++){let h=c*n+l,u=h+1,d=h+n,f=d+1;e?o.push(h,d,u,u,d,f):o.push(h,u,d,u,f,d)}let a=new dt;return a.setAttribute("position",new at(i,3)),a.setAttribute("uv",new at(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function ll(s,t,e=120,n=14){let i=[],r=[],o=[],a=[];for(let u=0;u<e;u++)a.push(s(u/e*Ot));let c=0;for(let u=0;u<=e;u++){let d=a[(u-1+e)%e],f=a[(u+1)%e],p=a[u%e],m=f[0]-d[0],y=f[1]-d[1],b=Math.hypot(m,y),g=y/b,x=-m/b,v=t(u/e*Ot);u&&(c+=Math.hypot(p[0]-a[u-1][0],p[1]-a[u-1][1]));for(let S=0;S<=n;S++){let M=S/n*Ot,_=Math.cos(M)*v[0],T=Math.sin(M)*v[1];i.push(p[0]+g*_,p[1]+x*_,T),r.push(c*9,S/n*1.1)}}for(let u=0;u<e;u++)for(let d=0;d<n;d++){let f=u*(n+1)+d;o.push(f,f+n+1,f+1,f+1,f+n+1,f+n+2)}let l=new dt;l.setAttribute("position",new at(i,3)),l.setAttribute("uv",new at(r,2)),l.setIndex(o),l.computeVertexNormals();let h=l.attributes.normal;for(let u=0;u<=n;u++){let d=u,f=e*(n+1)+u;for(let p of["X","Y","Z"]){let m=(h["get"+p](d)+h["get"+p](f))/2;h["set"+p](d,m),h["set"+p](f,m)}}return l}function Oc(s,t){let e=s.body,n=Ys(e),i=s.cab;s.extra&&s.extra(n,pt);let r=s.skin,o=Sd(),a=C=>typeof C=="string"?{n:n.zN,t:n.zT,f:n.zf,r:n.zr}[C[0]]+parseFloat(C.slice(1)||0):C,c=!!r.open,l=a(r.ws),h=a(r.rw),u=e.W/2,d=-(i.ex??.36),f=i.ey,p=i.ez??l+.42,m=n.gz0,y=new ss(d,f,p),b=new Pt,g={},x=(C,...N)=>{(g[C]=g[C]||[]).push(...N.map(rs))},v=(C,N={})=>At(new xt({envMapIntensity:.8,roughness:.8,side:qt,...C}),{cabin:1,key:"cab"+(N.key||""),...N}),S=(C,N,z={})=>{let X=C==="cloth"?o.fabric:o.leather;return v(C==="wood"?{map:yc(N,z.dark||"#2a160b",3,z.open??1),roughness:z.r??.42,envMapIntensity:.7}:C==="alu"?{color:N,roughness:.34,metalness:.9,envMapIntensity:.8}:C==="carbon"?{map:o.carbon,roughness:.25,envMapIntensity:.9}:C==="gloss"?{color:N,roughness:.12,envMapIntensity:.9}:C==="paint"?{color:N,roughness:.3,metalness:.15,envMapIntensity:.8}:{color:N,normalMap:X,normalScale:new Y(C==="cloth"?.9:.35,C==="cloth"?.9:.35),roughness:C==="cloth"?1:z.r??.62})},M={top:S(i.topT||"leather",i.top,{r:.78}),low:S(i.lowT||"leather",i.low),trim:S(i.trim.t,i.trim.c,i.trim),seat:S(i.seatT||"leather",i.seat||i.low),roof:v({color:i.roof||"#c9c5bb",normalMap:o.fabric,normalScale:new Y(.3,.3),roughness:1,envMapIntensity:.3}),black:v({color:"#111214",roughness:.5}),gloss:v({color:"#060708",roughness:.1,envMapIntensity:.8}),metal:v({color:i.metal||"#b9bdbf",roughness:.26,metalness:1,envMapIntensity:.9}),acc:v({color:i.acc,roughness:.6}),carpet:v({color:"#141414",roughness:1,envMapIntensity:.1})},_={value:0};M.amb=At(new ge({color:"#000"}),{key:"amb"}),M.amb.onBeforeCompile=null,M.amb=new ge({color:i.amb||"#ffffff",toneMapped:!0});let T=new ot(i.amb||"#fff"),w={crest:-.255,crestZ:-.98,edgeZ:-.7,edgeY:-.3,trimH:.075,faceZ:-.685,lowY:-.56,lowZ:-.62,kneeY:-.8,kneeZ:-.8,hood:.03,hoodW:.21,hoodX:0,wave:0,tilt:.05,drop:.02,...i.dash},E=C=>{let N=n.w(m)*(e.shoulder||.93)*(e.gb||.95),z=.13*Math.pow(Math.abs(C)/N,2);return[m+.09+z,n.top(m)+.004-z*.02]},A=u-.115,R=C=>{let N=C-d-w.hoodX,z=w.hood*Math.exp(-Math.pow(Math.abs(N)/w.hoodW,w.hoodP||3.4)),X=w.wave?Math.sin(C/u*3.4+w.wavePh)*w.wave:0,G=O((C-d)/(u-d),0,1),V=-w.tilt*q(.12,.42,C-d)*(1-q(.62,.9,C-d))*-1,Q=q(A-.12,A,Math.abs(C)),[j,Ct]=E(C),gt=-w.drop*G+X,tt=w.edgeZ-z*.35+V-G*.03,wt=f+w.crest+z+gt,_t=Math.max(p+w.crestZ-z*.6,j+.12);return{A:[[j,Math.min(Ct,wt-.004)],[B(j,_t,.45),B(Ct,wt,.72)],[_t,wt-.006],[B(_t,p+tt,.55),wt],[p+tt-.03,f+w.edgeY+z+gt+.024+Math.max(0,w.crest-w.edgeY)*.35],[p+tt-.006,f+w.edgeY+z+gt+.012],[p+tt,f+w.edgeY+z+gt-.006],[p+tt-.012,f+w.edgeY+gt+z-.022],[p+w.faceZ+V-.02-G*.03-z*.9,f+w.edgeY+gt-.03]],B:[[p+w.faceZ+V-.02-G*.03-z*.9,f+w.edgeY+gt-.03],[p+w.faceZ+V-.015-G*.03-z*.5,f+w.edgeY+gt-.03-w.trimH*.5],[p+w.faceZ+V-.02-G*.03,f+w.edgeY+gt-.03-w.trimH]],C:[[p+w.faceZ+V+.004-G*.03,f+w.edgeY+gt-.032-w.trimH],[p+w.faceZ+V+.022-G*.03,f+w.edgeY+gt-.05-w.trimH],[p+B(w.faceZ,w.lowZ,.6)+V-G*.03,f+B(w.edgeY-.05-w.trimH,w.lowY,.55)],[p+w.lowZ-G*.03,f+w.lowY],[p+w.lowZ-.03-G*.03,f+w.lowY-.05],[p+w.kneeZ,f+w.kneeY]]}},I=64,L=Array.from({length:I+1},(C,N)=>B(-A,A,N/I)),k=(C,N)=>{let z=[0];for(let V=1;V<C.length;V++)z.push(z[V-1]+Math.hypot(C[V][0]-C[V-1][0],C[V][1]-C[V-1][1])+1e-4);let X=Qi(C.map((V,Q)=>[z[Q],V[0]])),G=Qi(C.map((V,Q)=>[z[Q],V[1]]));return Array.from({length:N+1},(V,Q)=>{let j=z[z.length-1]*Q/N;return[X(j),G(j)]})},D=L.map(C=>R(C)),F=(C,N)=>D.map((z,X)=>k(z[C],N).map(([G,V])=>[L[X],V,G]));x(i.dashTop||"top",Ce(F("A",26),5)),x("trim",Ce(F("B",6),i.trim.k||2)),x("low",Ce(F("C",14),5));let U=(C,N,z,X=-A+.01,G=A-.01,V=60)=>x(z,pt.tube(Array.from({length:30},(Q,j)=>{let Ct=B(X,G,j/29),gt=C(R(Ct));return[Ct,gt[1],gt[0]]}),N,V,6));i.stitch!==0&&U(C=>[C.A[5][0]+.004,C.A[5][1]+.008],.0012,"acc"),U(C=>[C.B[2][0]+.004,C.B[2][1]+.002],.0022,i.line||"metal"),i.amb&&U(C=>[C.B[0][0]+.006,C.B[0][1]-.003],.0022,"amb");let H=(C,N,z=0)=>{let X=R(C),G=f+w.edgeY+N,V=B(X.B[0][0],X.B[2][0],O((X.B[0][1]-G)/(X.B[0][1]-X.B[2][1]+1e-4),0,1));return[C,G,V+z]};for(let C of i.vents||[]){let N=C.car?C.x:d+C.x,z=C.y!==void 0?H(N,C.y,.004):H(N,-.03-w.trimH/2,.004);if(C.t==="round"){let X=new Ze(C.r,C.r*.13,10,32);X.translate(...z),x(C.m||"metal",X);let G=new Wt(C.r*.94,C.r*.94,.02,28);G.rotateX(Math.PI/2),G.translate(z[0],z[1],z[2]-.012),x("black",G);for(let Q=0;Q<(C.n||3);Q++){let j=pt.rbox(C.r*1.8*Math.sqrt(1-Math.pow(((Q+.5)/(C.n||3)-.5)*1.8,2)),C.r*.09,.02,.002,z[0],z[1]+((Q+.5)/(C.n||3)-.5)*C.r*1.8,z[2]+.002,.35);x("gloss",j)}let V=new Wt(C.r*.16,C.r*.2,.016,14);V.rotateX(Math.PI/2),V.translate(z[0],z[1],z[2]+.006),x(C.m||"metal",V)}else{x("black",pt.rbox(C.w,C.h,.03,.006,z[0],z[1],z[2]-.01));let X=C.n||3;for(let G=0;G<X;G++)x(C.m||"gloss",C.dir==="v"?pt.rbox(.004,C.h*.9,.016,.001,z[0]+((G+.5)/X-.5)*C.w,z[1],z[2]+.004,0,.3,C.slant||0):pt.rbox(C.w*.96,.0045,.018,.001,z[0],z[1]+((G+.5)/X-.5)*C.h,z[2]+.004,.3));C.frame&&x(C.frame,pt.rbox(C.w+.012,.004,.02,.001,z[0],z[1]+C.h/2+.003,z[2]+.002),pt.rbox(C.w+.012,.004,.02,.001,z[0],z[1]-C.h/2-.003,z[2]+.002))}}let J=[],et=[],it=i.cluster||{},mt=(C,N=1,z={})=>{let X=new ge({map:C,transparent:!!z.alpha,toneMapped:!1});return X.color.setScalar(N),X},Ht=Math.max(i.cluster?.z??-.69,-.69,w.edgeZ-w.hood*.35+.014,w.faceZ+.012),Nt=i.cluster?.cy??-.286,Dt=[];if(it.t==="panel"){let C=it.w||.34,N=it.h||.125,z=1024,X=Math.round(1024*N/C),[G,V]=re(z,X),Q=jt(G,{aniso:4}),j=new Kt(C,N,20,1),Ct=j.attributes.position;Q.generateMipmaps=!1,Q.minFilter=Mn;for(let tt=0;tt<Ct.count;tt++)Ct.setZ(tt,Math.pow(Ct.getX(tt)/(C/2),2)*(it.curve??.02));let gt=new lt(j,mt(Q));if(Dt.push(gt.material),gt.position.set(d+(it.x||0),f+Nt,p+Ht),gt.rotation.x=-.3,b.add(gt),J.push({x:V,w:z,h:X,t:Q,f:To[it.style],hz:it.hz||15}),it.frame!==0){let tt=[];for(let _t=0;_t<=24;_t++){let kt=(_t/24-.5)*(C+.02),te=Math.pow(kt/(C/2),2)*(it.curve??.02),Ke=Math.min(1,(C/2+.01-Math.abs(kt))/.012),be=N/2+.01-(1-Math.sqrt(1-Math.pow(1-Ke,2)))*.012;tt.push([[kt,be,te-.03],[kt,be,te-.002],[kt,be-.003,te-.0012],[kt,.003-be,te-.0012],[kt,-be,te-.002],[kt,-be,te-.03]])}let wt=rs(Ce(tt,5));wt.rotateX(-.3),wt.translate(d+(it.x||0),f+Nt,p+Ht),x("gloss",wt)}}if(it.t==="dials"){let C=it.w||.36,N=it.h||.15,z=1024,X=Math.round(1024*N/C),[G,V]=re(z,X);V.fillStyle=it.bg||"#0c0c0d",V.fillRect(0,0,z,X);let Q=z/C,j=new Pt;j.position.set(d,f+Nt,p+Ht),j.rotation.x=-.3,b.add(j);{let tt=C/2+.012,wt=N/2+.01,_t=[],kt=3.2;for(let be=0;be<=30;be++){let or=Math.PI*(-.12+1.24*be/30),cs=Math.cos(or),Ei=Math.sin(or),pn=Math.pow(Math.pow(Math.abs(cs),kt)+Math.pow(Math.abs(Ei),kt),-1/kt),Pn=cs*pn*tt,Ti=Ei*pn*wt;_t.push([[Pn*.99,Ti*.99,-.03],[Pn,Ti,0],[Pn*1.02,Ti*1.03,.055],[Pn*1.035,Ti*1.07,.06],[Pn*1.05,Ti*1.1,.05],[Pn*1.05,Ti*1.1,-.09]])}let te=rs(Ce(_t,6));te.applyMatrix4(new Ut().makeRotationX(-.3).setPosition(d,f+Nt,p+Ht)),x(it.hoodM||"top",te);let Ke=pt.rbox(C+.02,N+.016,.02,.03,0,0,-.014);Ke.applyMatrix4(new Ut().makeRotationX(-.3).setPosition(d,f+Nt,p+Ht)),x("black",Ke)}for(let tt of it.dials){Nc(V,z/2+tt.x*Q,X/2-tt.y*Q,tt.r*Q,{bg:it.face,bg1:it.face1,ink:it.ink,red:it.red,...tt});let wt=new Ze(tt.r*1.02,tt.r*(it.rim??.045),10,48),_t=new lt(wt,M[it.ringM||"metal"]);_t.position.set(tt.x,tt.y,.004),j.add(_t);let kt=tt.r*(tt.len||.86),te=new dt;te.setAttribute("position",new at([-kt*.2,-tt.r*.032,0,-kt*.2,tt.r*.032,0,kt,tt.r*.009,0,kt,-tt.r*.009,0],3)),te.setIndex([0,2,1,0,3,2]);let Ke=new lt(te,new ge({color:it.needle||"#ff5a2a",side:qt,toneMapped:!1}));Ke.position.set(tt.x,tt.y,.006),j.add(Ke);let be=new lt(new Wt(tt.r*.09,tt.r*.11,.006,18).rotateX(Math.PI/2),M.black);be.position.set(tt.x,tt.y,.007),j.add(be),et.push({m:Ke,src:tt.src,max:tt.max})}it.text&&(V.fillStyle=it.ink||"#ddd",V.font=`500 ${X*.06}px ${de}`,V.textAlign="center",V.fillText(it.text,z/2,X*.95));let Ct=mt(jt(G,{aniso:8}),.5),gt=new lt(new Kt(C,N),Ct);if(j.add(gt),b.userData.face=Ct,it.lcd){let tt=it.lcd,[wt,_t]=re(256,Math.round(256*tt.h/tt.w)),kt=jt(wt),te=new lt(new Kt(tt.w,tt.h),mt(kt));Dt.push(te.material),te.position.set(tt.x||0,tt.y||0,.003),j.add(te),J.push({x:_t,w:256,h:wt.height,t:kt,f:To.lcd,hz:10,ex:{lcdInk:tt.ink,lcdBg:tt.bg}})}}if(it.t==="strip"){let[z,X]=re(2048,60),G=jt(z),V=p+w.crestZ-.06,Q=new lt(new Kt(1.16,.034),mt(G));Dt.push(Q.material),Q.position.set(0,f+w.crest+.022,V),Q.rotation.x=-.2,b.add(Q),x("gloss",pt.rbox(1.16+.03,.034+.014,.012,.006,0,f+w.crest+.021,V-.008,-.2)),J.push({x:X,w:2048,h:60,t:G,f:To.strip,hz:12})}if(i.screen){let C=i.screen,N=640,z=Math.round(640*C.h/C.w),[X,G]=re(N,z),V=jt(X),Q=new Pt;V.generateMipmaps=!1,V.minFilter=Mn;let j=mt(V);Dt.push(j);let Ct=new lt(new Kt(C.w,C.h),j);Ct.position.z=.0085;let gt=new lt(pt.rbox(C.w+.016,C.h+.016,.014,C.r||.012,0,0,0),M.gloss);if(gt.castShadow=!0,Q.add(Ct,gt),C.back){let tt=new lt(pt.rbox(C.w+.02,C.h+.02,.01,C.r||.012,0,0,-.006),M[C.back]);Q.add(tt)}Q.position.set(d+C.x,f+C.y,p+C.z),Q.rotation.set(C.rx??-.14,C.ry??-.2,0,"YXZ"),b.add(Q),J.push({x:G,w:N,h:z,t:V,f:(tt,wt,_t,kt)=>zc.map(tt,wt,_t,kt,{bg:"#10171a",grid:"rgba(255,255,255,.07)",line:"#4fb2ff",ink:"#fff",card:"rgba(0,0,0,.45)",...C.col}),hz:4})}let K={R:.183,g:.0165,y:-.335,z:-.515,tilt:.4,t:3,...i.wheel},Qt=new Pt,Gt=new Pt;Qt.position.set(d,f+K.y,p+K.z),Qt.rotation.x=-K.tilt,Qt.add(Gt),b.add(Qt);let ye=C=>{let N=K.R,z=Math.cos(C),X=Math.sin(C);if(K.sq){let Q=K.sq;N=K.R*Math.pow(Math.pow(Math.abs(z),Q)+Math.pow(Math.abs(X),Q),-1/Q)*(K.sqk||.95)}let G=z*N,V=X*N;if(K.flat&&V<-K.R*K.flat){let Q=-K.R*K.flat-V;V=-K.R*K.flat-Q*.12}return K.flatT&&V>K.R*K.flatT&&(V=K.R*K.flatT+(V-K.R*K.flatT)*.15),[G,V]},Fe=C=>{let N=K.bump===0?0:Math.exp(-Math.pow((Math.abs(Math.atan2(Math.sin(C),Math.abs(Math.cos(C))))-.42)/.17,2));return[K.g*(1+.13*N),K.g*(1.1+.1*N)]},ne={rim:M[K.rimM||"black"],hub:M[K.hubM||"black"]};K.rimM||(ne.rim=v({color:K.col||"#17181a",normalMap:o.leather,normalScale:new Y(.3,.3),roughness:.6,envMapIntensity:.5})),K.rimM==="wood"&&(ne.rim=S("wood",K.col||"#6b3517",{r:.25,dark:"#2c1207"})),K.hubM||(ne.hub=v({color:K.hub||K.col||"#17181a",normalMap:o.leather,normalScale:new Y(.2,.2),roughness:.66}));let ue={rim:[],hub:[],metal:[],gloss:[],acc:[],trim:[]},Z=(C,...N)=>ue[C].push(...N.map(rs));if(Z("rim",ll(ye,Fe)),K.stitch!==0&&Z("acc",ll(C=>{let N=ye(C),z=Math.hypot(...N);return[N[0]*(z-K.g*1.02)/z,N[1]*(z-K.g*1.02)/z]},()=>[.0011,.0016],120,5)),K.mark){let C=[];for(let V=0;V<3;V++)C.push(ll(ye,()=>[K.g*1.03,K.g*1.13],120,12));let N=C[0],z=N.attributes.position,X=[],G=N.index.array;for(let V=0;V<G.length;V+=3){let Q=Math.atan2(z.getY(G[V]),z.getX(G[V]));Math.abs(Q-Math.PI/2)<.05&&X.push(G[V],G[V+1],G[V+2])}N.setIndex(X),Z("acc",N)}let nt=(C,N,z,X="hub",G=.045,V=0)=>{let j=[],Ct=[],gt=ye(C),tt=Math.hypot(...gt)-K.g*.6,wt=Math.cos(C),_t=Math.sin(C);for(let kt=0;kt<=10;kt++){let te=kt/10,Ke=B(G,tt,te),be=B(N,z,te)+N*.25*Math.pow(Math.abs(te*2-1),3),or=B(-.026+(K.dish||0),-.004,q(0,1,te)),cs=[];for(let Ei=0;Ei<=6;Ei++){let pn=(Ei/6-.5)*2,Pn=or+.007*(1-pn*pn*pn*pn);cs.push([wt*Ke-_t*pn*be/2+V*-_t,_t*Ke+wt*pn*be/2+V*wt,Pn])}j.push(cs)}Z(X,Ce(j,6))},rt=(C,N,z,X="hub",G=-.018)=>Z(X,pt.rbox(C,N,.045,z,0,0,G+(K.dish||0)));if(K.t===3&&(rt(.128,.112,.045),nt(.06,.05,.034),nt(Math.PI-.06,.05,.034),nt(-Math.PI/2,K.split?.02:.05,.03,K.low||"hub"),Z("gloss",pt.rbox(.042,.036,.012,.008,.086,.002,-.006),pt.rbox(.042,.036,.012,.008,-.086,.002,-.006)),Z("metal",pt.rbox(.004,.03,.016,.002,.066,.002,-.004),pt.rbox(.004,.03,.016,.002,-.066,.002,-.004))),K.t===2&&(rt(.17,.084,.036),nt(-.03,.046,.04),nt(Math.PI+.03,.046,.04),Z("metal",pt.rbox(.28,.004,.014,.002,0,.037,-.006+(K.dish||0)*.5)),Z("gloss",pt.rbox(.03,.026,.01,.006,.108,-.002,-.004),pt.rbox(.03,.026,.01,.006,-.108,-.002,-.004))),K.t==="thin"){let C=new Wt(.036,.042,.03,32);C.rotateX(Math.PI/2),C.translate(0,0,-.03+(K.dish||0)),Z("hub",C);for(let N of[0,Math.PI,-Math.PI/2]){let z=[],X=K.R-K.g*.4;for(let G of[-1,1])for(let V of[0]);nt(N,.034,.022,"metal",.034);for(let G=0;G<3;G++){let V=B(.07,X-.03,G/2),Q=new Wt(.0065-G*.001,.0065-G*.001,.003,14);Q.rotateX(Math.PI/2),Q.translate(Math.cos(N)*V,Math.sin(N)*V,B(-.018,.002,G/2)+.004+(K.dish||0)*(1-G/2)),Z("gloss",Q)}}}if(K.t==="V"){rt(.12,.1,.03),nt(.22,.032,.026,"trim"),nt(Math.PI-.22,.032,.026,"trim"),nt(-.5,.03,.024),nt(Math.PI+.5,.03,.024);for(let C of[-1,1])Z("acc",pt.rbox(.024,.024,.014,.012,C*.074,-.03,-.002))}K.t==="one"&&(rt(.19,.07,.035),nt(-.1,.05,.05),nt(Math.PI+.1,.05,.05));{let C=i.mark(pt).map(N=>(N.translate(0,0,.0065+(K.dish||0)),N));Z(K.markM||"metal",...C)}for(let C in ue)if(ue[C].length){let N=new lt(De(ue[C]),ne[C]||M[C]);N.castShadow=N.receiveShadow=!0,Gt.add(N)}{let C=new Wt(.036,.05,.22,20);C.rotateX(Math.PI/2-K.tilt),C.translate(d,f+K.y-.052,p+K.z-.13),x("black",C);for(let N of[-1,1])x("black",pt.tube([[d+N*.03,f+K.y-.02,p+K.z-.07],[d+N*.1,f+K.y+.015,p+K.z-.075],[d+N*.165,f+K.y+.03,p+K.z-.07]],.0062,12,8))}if(i.paddle)for(let C of[-1,1]){let N=pt.rbox(.03,.075,.005,.004,C*.135,.034,-.04,0,0,C*-.2),z=new lt(rs(N),M[i.paddle]);Gt.add(z)}let ut=(C,N)=>{let z=9,X=0;for(let G=0;G<=40;G++){let V=Tn(n,C,G/40),Q=Math.abs(V[0]-N);Q<z&&(z=Q,X=V[1])}return X},ht=e.roofW/2,Rt=c?0:1,vt=(C,N,z,X,G)=>{for(let V of[-1,1]){let j=[];for(let Ct=0;Ct<=14;Ct++){let gt=Ct/14,tt=B(C,N,gt),wt=z(gt),_t=ut(tt,wt),kt=X(gt);j.push([[V*(wt+.012),_t-.012,tt-.02],[V*(wt-kt*.55),_t-.012,tt+0],[V*(wt-kt*.72),_t-.032,tt+.02],[V*(wt-kt*.35),_t-.05,tt+.055],[V*(wt+.02),_t-.04,tt+.075]])}x(G,Ce(j,4))}},Bt=n.w(m)*(e.shoulder||.93)*(e.gb||.95)-.035;if(Rt&&vt(m+.06,l+.02,C=>B(Bt,ht+.02,C),C=>B(.066,.06,C)*(i.pil||1),"roof"),!c){let C=[],N=Math.max(h,p+.5);for(let X=0;X<=14;X++){let G=B(l-.01,N,X/14),V=[];for(let Q=0;Q<=20;Q++){let j=(Q/20-.5)*2,Ct=j*(ht+.03),gt=ut(G,Math.abs(Ct))-.035-.02*Math.pow(Math.abs(j),6)-0;V.push([Ct,gt,G])}C.push(V)}if(!i.glassRoof)x("roof",Ce(C,4));else{let X=C.slice(0,4);x("roof",Ce(X,4))}let z=[];for(let X=0;X<=20;X++){let G=(X/20-.5)*2,V=G*(ht+.03),Q=ut(l,Math.abs(V));z.push([[V,Q-.008,l-.045],[V,Q-.045,l-.03],[V,Q-.052,l+.02],[V,Q-.036,l+.06]])}x("roof",Ce(z,4));for(let X of[-1,1]){let G=X*.31,V=ut(l+.05,.3)-.05;x("roof",pt.rbox(.36,.014,.13,.006,G,V,l+.065,.1))}}let zt=p+.52,$t=16;for(let C of[-1,1]){let N=[[],[],[]];for(let V=0;V<=$t;V++){let Q=V/$t,j=B(m+.16,zt,Q),Ct=c?[n.w(j)*.87,n.top(j)+.01]:Tn(n,j,0),gt=Ct[0]-.012,tt=Ct[1]+.006+(i.sill||0),wt=q(0,.3,Q),_t=kt=>C*(gt-kt);N[0].push([[_t(-.018),tt-.002,j],[_t(.02),tt+.004,j],[_t(.05),tt-.006,j],[_t(.062),tt-.03,j],[_t(.066),tt-.1,j]]),N[1].push([[_t(.066),tt-.1,j],[_t(.074),tt-.14,j],[_t(.07),tt-.18,j]]),N[2].push([[_t(.07),tt-.182,j],[_t(.085),tt-.21,j],[_t(.085+.055*wt),tt-.245,j],[_t(.085+.06*wt),tt-.285,j],[_t(.07),tt-.33,j],[_t(.06),tt-.6,j],[_t(.03),tt-.78,j]])}x("top",Ce(N[0],5)),x("trim",Ce(N[1],i.trim.k||2)),x("low",Ce(N[2],5));let z=p-.28,X=c?n.w(z)*.87:Tn(n,z,0)[0],G=n.top(z);x("metal",pt.rbox(.014,.022,.12,.006,C*(X-.084),G-.13,z)),i.amb&&x("amb",pt.tube(Array.from({length:10},(V,Q)=>{let j=B(m+.3,zt,Q/9);return[C*((c?n.w(j)*.87:Tn(n,j,0)[0])-.012-.0755),n.top(j)-.095,j]}),.002,24,5))}if(!c)for(let C of[-1,1]){let N=p+.24;x("roof",pt.rbox(.05,.75,.14,.02,C*(n.w(N)*.9-.06),n.top(N)+.24,N+.06,0,0,C*.16))}{let C={w:.2,y:-.62,z0:-.72,z1:.42,...i.console},N=d+.36+(C.x||0),z=[];for(let j=0;j<=14;j++){let Ct=j/14,gt=p+B(C.z0,C.z1,Ct),tt=f+C.y+(C.rise||.14)*Math.pow(1-Ct,2.4)-0,wt=C.w/2;z.push([[N-wt-.02,f-1.05,gt],[N-wt-.008,tt-.05,gt],[N-wt,tt-.012,gt],[N-wt+.014,tt,gt],[N+wt-.014,tt,gt],[N+wt,tt-.012,gt],[N+wt+.008,tt-.05,gt],[N+wt+.02,f-1.05,gt]])}x(C.low?"carpet":"low",Ce(z,4));let X=z.map(j=>[[j[3][0]+.006,j[3][1]+.0022,j[3][2]],[j[4][0]-.006,j[4][1]+.0022,j[4][2]]]);x("trim",Ce(X,i.trim.k||2)),b.userData.cup=new ss(N+.045,f+C.y+.035,p-.3);let G=N-.045,V=p-.44,Q=f+C.y+(C.rise||.14)*Math.pow(1-O((V-p-C.z0)/(C.z1-C.z0),0,1),2.4);if(i.gear==="stick"){x("black",pt.tube([[G,Q,V],[G+.004,Q+.08,V+.012]],.0055,6,8));let j=new sn(.023,20,16);j.translate(G+.004,Q+.098,V+.014),x("trim",j);let Ct=new As(.045,.05,20,1,!0);Ct.translate(G,Q+.02,V),x("seat",Ct)}else if(i.gear==="lever")x("metal",pt.rbox(.02,.06,.02,.008,G,Q+.03,V)),x("low",pt.rbox(.05,.034,.075,.016,G,Q+.07,V+.008,.18)),x("metal",pt.rbox(.052,.005,.05,.002,G,Q+.075,V+.004,.18));else if(i.gear==="knob"){let j=new Wt(.031,.034,.024,40);j.translate(G,Q+.012,V),x("metal",j);let Ct=new Wt(.026,.026,.004,32);Ct.translate(G,Q+.026,V),x("gloss",Ct)}else i.gear==="stub"&&x("gloss",pt.rbox(.024,.032,.05,.009,G,Q+.014,V,.25))}for(let C of[0,1]){let N=C?d+.74:d,z=f-.68,X=p+0;C&&x("seat",pt.rbox(.5,.16,.52,.06,N,z,X-.08,.12),pt.rbox(.46,.64,.15,.06,N,z+.36,X+.24,.24),pt.rbox(.1,.12,.5,.04,N-.22,z+.05,X-.08,.12),pt.rbox(.1,.12,.5,.04,N+.22,z+.05,X-.08,.12),pt.rbox(.25,.16,.09,.04,N,z+.76,X+.36,.2))}x("carpet",rs(new xe(e.W*.9,.04,2.2)).translate(0,Math.max(e.sill+.1,f-1.12),p-.1));{let C=new Kt(e.W*.92,.9);C.translate(0,f-.75,p+w.kneeZ-.22),x("carpet",C)}i.extra&&i.extra({add:x,KIT:pt,E:y,S:n,prof:R,face:H,V:ss,d:w,b:e});let pe=(C,N,z,X)=>{let G=new Kt(C,N,8,1),V=G.attributes.position,Q=G.attributes.uv;for(let j=0;j<Q.count;j++)Q.setXY(j,B(z[0],z[1],Q.getX(j)),B(z[2],z[3],Q.getY(j)));return new lt(G,new ge({map:t,toneMapped:!1,color:new ot(X,X,X)}))};{let C={w:.225,h:.058,...i.rear},N=new Pt,z=c?n.roof(l+.05)-.06:ut(l,0)-.095,X=l-(c?0:.055);N.add(new lt(pt.rbox(C.w+.016,C.h+.016,.022,.012,0,0,-.008),M.black));let G=pe(C.w,C.h,[.98,.02,.3,.72],.86);G.position.z=.0045,N.add(G),N.position.set(0,z,X),N.lookAt(new ss(d*.75,f,p)),b.add(N),x("black",pt.rbox(.02,.05,.03,.006,0,z+.045,X-.018))}if(n.mir)for(let C of[-1,1]){let N=n.mir,z=pe(N.w*.84,N.h*.78,C<0?[1,.62,.22,.8]:[.38,0,.22,.8],.8);z.position.set(C*N.x,N.y,N.z+.037),z.rotation.y=C*-.18,b.add(z)}for(let C in g){let N=new lt(De(g[C]),M[C]);N.castShadow=C!=="amb"&&C!=="carpet",N.receiveShadow=C!=="amb",b.add(N)}let Ue=Fc({grip:K.g*1.06,sleeve:i.sleeve||"#3a4a5c",cloth:o.fabric}),ae=new Pt;Qt.add(ae);let hn=K.hand??.1;for(let C of Ue){let N=C.s>0?hn:Math.PI-hn,z=ye(N);C.h.position.set(z[0],z[1],0),C.h.rotation.z=C.s>0?hn:-hn,ae.add(C.h),b.add(C.sl)}b.traverse(C=>{C.isMesh&&(C.frustumCulled=!1)});let dn={spin:Gt,handG:ae,H:Ue,dyn:J,needles:et,tiltG:Qt,E:y,dayMats:Dt,amb:M.amb,ambCol:T,S:n,hoodY:f,roofY:c?99:e.H-.06,half:ht,wsZ:l,open:c,v1:new ss,v2:new ss,last:J.map(()=>-9),acc:M.acc};return b.userData.st=dn,dn.cup=b.userData.cup,dn.face=b.userData.face,b}function Hc(s,t,e){let n=s.userData.st;n.spin.rotation.z=-t.wheel;let i=O(t.wheel,-.72,.72);n.handG.rotation.z=-i,n.tiltG.updateMatrix(),n.handG.updateMatrix();for(let c of n.H){c.h.updateMatrix();let l=n.v1.copy(c.wrist).applyMatrix4(c.h.matrix).applyMatrix4(n.handG.matrix).applyMatrix4(n.tiltG.matrix),h=n.v2.set(n.E.x+c.s*.34,n.E.y-.7,n.E.z-.06);c.sl.position.copy(l),c.sl.lookAt(h)}for(let c of n.needles){let l=c.src==="rpm"?t.rpm:c.src==="spd"?t.kmh:c.src==="fuel"?t.soc:c.src==="temp"?55:c.src==="g"?50+t.roll*900:c.src==="kw"?30+O(t.kwF,-.35,1)*100:c.src==="boost"?t.boost*100:0;c.m.rotation.z=-Uc(l,c.max)}let r=B(1,.78,e);for(let c of n.dayMats)c.color.setScalar(r);n.face&&n.face.color.setScalar(B(t.lit,.95,e)),n.amb.color.copy(n.ambCol).multiplyScalar(B(.12,.95,e));let o=-1,a=1;if(n.dyn.forEach((c,l)=>{let h=(t.t-n.last[l])*c.hz;h>=a&&(a=h,o=l)}),o>=0){let c=n.dyn[o];n.last[o]=t.t,c.f(c.x,c.w,c.h,c.ex?{...t,...c.ex}:t),c.t.needsUpdate=!0}}var os=P;Ic(bt.uWet);var Ro=["seat","hood","back"],Mi=()=>new Promise(s=>typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>setTimeout(s,0)):setTimeout(s,0)),Ao=class{constructor(t,e,n={}){this.touch=!!n.touch,this.lite=n.lite||0,this.r=t,this.snd=e,this.scene=new Ye,this.sky=new po(t);let i=this.sky;this.scene.add(i.mesh,i.sun,i.sun.target,i.hemi),this.world=new vo(this.scene,t),this.traffic=new wo(this.scene,this.world),this.wx=new So(this.scene),this.cam=new Wn(66,1,.045,3600),this.cam.rotation.order="YXZ",this.car3=new Pt,this.car3.rotation.order="YXZ",this.scene.add(this.car3),this.mt=new Hn(640,220,{samples:0}),this.mt.texture.generateMipmaps=!1,this.mc=new Wn(30,640/220,.4,700),this.mc.rotation.order="YXZ",this.view="seat",this.post=null,this.look={x:0,y:0,tx:0,ty:0},this.t=0,this.frame=0,this.o={},this.o2={},this.inp={thr:0,brk:0,steer:0,assist:1},this.auto=!1,this.setQ(2),this.trackKit()}setQ(t){if(this.q===t)return;this.q=t;let e=this.touch;this.sky.shadow(t>1?e?1536:2048:1024,t>1?e?20:24:16),this.world.far=this.lite?430:t>1?e?820:0:560,this.world.ahead=Math.min(this.world.ahead||960,this.world.far||1e9),this.mc.far=e?260:700,this.mc.updateProjectionMatrix(),this.sky.sun.shadow.map&&(this.sky.sun.shadow.map.dispose(),this.sky.sun.shadow.map=null),this.mirEvery=t>1&&!e?2:3}trackKit(){let t=this.world.g,e=new Sn(t.cone,new xt({color:"#f05a1a",roughness:.7}),24);e.count=0,e.castShadow=!0,e.frustumCulled=!1;let n=new Sn(t.box,new xt({color:"#1c1c1c",roughness:.9}),24);n.count=0,n.frustumCulled=!1,this.scene.add(e,n),this.cones={m:e,b:n,list:[]}}async load(t,e,n,i=()=>{}){this.ready=!1,t.drive=bo[t.id],this.spec=t,this.opt=n,this.mode=n.road==="track"?"test":n.mode;let r=n.mode==="free"&&n.road!=="track"?n.seed||1+Math.floor(Math.random()*900):7;if(this.body&&(this.car3.remove(this.body,this.cab,this.glass),this.dispose(this.cab),this.dispose(this.glass),this.dispose(this.body)),this.cup&&(this.cup=null),i(.1),await Mi(),this.body=es(t),this.paint(e),i(.25),await Mi(),this.cab=Oc(t,this.mt.texture),i(.45),await Mi(),this.glass=Pc(t),this.car3.add(this.body,this.cab,this.glass),this.cst=this.cab.userData.st,this.mode==="coffee"){this.cup=Dc();let l=this.cst.E,h=t.cab.dash||{};this.cup.position.set(l.x+.27,l.y+(h.crest??-.255)+.004,l.z+(h.crestZ??-.98)+.1),this.cab.add(this.cup)}this.world.start(n.road,r,n.map),i(.55),await Mi(),this.sky.set(n.time,n.wea,n.road),this.world.light(this.sky,n.time),this.scene.environment=this.sky.env.texture,this.scene.environmentIntensity=this.sky.envI,this.scene.background=null,this.c=new _o(t,t.drive),this.c.dist=0;let o=this.world.c;this.lane=o.lanes>1?o.lanes-1:0,n.road==="track"&&(this.lane=0),this.s=n.map?Math.max(40,n.from||40):n.road==="track"?60:70,this.world.here(this.s),this.lane=this.world.c.lanes>1?this.world.c.lanes-1:0,this.put(this.s);let a=0;for(;!this.world.update(this.s,24);)i(.55+.35*Math.min(1,++a/24)),await Mi();let c=n.map?13:o.cars??{coast:6,pass:4,highway:12,city:13,forest:0,track:0}[n.road];this.traffic.reset(this.mode==="time"?0:this.q>1?c:Math.ceil(c*.7),this.s,n.road),i(.94),await Mi(),this.exp=this.sky.exposure,this.tun=0,this.run={t:0,state:"go",off:0,hits:0,from:this.s,top:0,smoothA:0},(this.mode==="time"||this.mode==="coffee")&&(this.run.len=this.mode==="time"?3e3:2400,this.run.state="ready",this.run.wait=0),this.mode==="test"&&this.testStart(),this.look.x=this.look.y=this.look.tx=this.look.ty=0,this.cs=0,this.auto=!1,this.wheel=0,this.blink=0,this.head={x:0,y:0,z:0,yaw:0},this.stuck=0,this.rec=0,this.update(1e-4,!0),await this.warm(i),i(1),this.ready=!0}async warm(t){let e=this.r,n=this.world.samples(),i=this.view;n.position.set(0,0,-6),this.cam.add(n),this.scene.updateMatrixWorld(!0),this.cam.updateMatrixWorld(!0);let r=this.post?this.post.rt:null;this.post&&this.post.size(),e.setRenderTarget(r);try{await yo(e,this.scene,this.cam)}catch{}e.setRenderTarget(null),t(.98),await Mi(),this.view="seat",this.frame=0,this.render(),this.view=i,this.cam.remove(n),n.traverse(o=>{o.geometry&&o.geometry.dispose(),o.isInstancedMesh&&o.dispose()})}dispose(t){t&&t.traverse(e=>{e.geometry&&e.geometry.dispose();let n=e.material;if(n){n.map&&n.map!==this.mt.texture&&n.map.image&&n.map.image.width!==64&&n.map.dispose();let i=n.userData.u;i&&i.uOrm&&(i.uOrm.value.dispose(),i.uEm.value.dispose()),n.dispose()}})}paint(t){this.body.userData.mat.envMapIntensity=.62;let e=this.body.userData.mat;e.userData.u.uPaint.value.set(t),e.userData.ext&&e.userData.ext.color.set(t)}size(t,e){this.w=t,this.h=e,this.world.pointMat.uniforms.k.value=e*this.r.getPixelRatio()*.9,this.wx.snow.material.uniforms.k.value=e*this.r.getPixelRatio()}laneD(t=this.lane){let e=this.world.c;return t=Math.min(t,e.lanes-1),e.oneway?(t+.5)*e.laneW:e.dirt?.25:e.median/2+(t+.5)*e.laneW}put(t){let e=this.world.surf(t,0,{}),n=this.laneD();this.c.reset(e.x+Math.cos(e.th)*n,e.z+Math.sin(e.th)*n,e.th),this.s=t,this.d=n,this.ld=n}rescue(){this.put(Math.max(this.s,30)),this.stuck=0,this.rec=1}pilot(t,e){let n=this.c,i=this.world,r=i.c,o=Math.max(n.vx,0),a=7+o*.55,c=this.mode==="time"?n.mu(this.env)*6.6:this.mode==="coffee"?1.5:2.6,l=this.mode==="time"?99:(r.limit||100)/3.6*(this.mode==="coffee"?.92:.98),h=Math.min(l,Mo(i.road,this.s,o,c,this.mode==="time"?4.5:1.7,60+o*5)),u=this.pst(),d=this.traffic.n?this.traffic.leader(u):null,f=O((h-o)*.7,-4,2.2);if(d){let w=4+o*1.3;if(f=Math.min(f,O((d.g-w)*.3+(d.v-o)*.85,-7,2)),r.lanes>1&&d.v<l*.86&&d.g<60&&o>5&&!this.swap){let E=this.lane>0?this.lane-1:this.lane+1,A=this.laneD(E);this.traffic.list.some(R=>R.dir>0&&Math.abs(R.d-A)<1.4&&R.s-this.s>-26&&R.s-this.s<46)||(this.blink=E<this.lane?-1:1,this.swap=1.4,this.next=E)}}if(this.swap>0&&(this.swap-=e,this.swap<=0&&(this.lane=this.next,this.swap=0,this.unblink=2.4)),this.unblink>0&&(this.unblink-=e,this.unblink<=0&&(this.blink=0)),i.id==="city"||i.road.map){let w=this.traffic.stop(this.s,1,this.t);if(w<70){let E=w-u.halfL-.6;f=Math.min(f,E<.6?-4:O(-(o*o)/(2*E)+(E>o*o/5?2.4:0),-6,2))}}{let w=this.laneD(),E=w-(this.ld??this.d),A=Math.min(1.7,.12*o)*e;this.ld=Math.abs(E)<.02?w:(this.ld??this.d)+O(E*e*1.4,-A,A)}let p=i.road.pos(this.s+a,this.ld,this.o2),m=p.x-n.x,y=p.z-n.z,b=Math.sin(n.yaw),g=Math.cos(n.yaw),x=m*b-y*g,v=m*g+y*b,S=Math.atan2(2*n.wb*v,x*x+v*v)*(1+o*o*.0011);t.steer=O(S/Math.max(n.dmax||.1,.02),-1,1),t.ff=0,t.analog=1;let M=i.road.at(this.s+4,this.o2).g*9.81,_=Math.min(n.d.ev?n.d.F/n.d.m:n.d.T*.72*n.d.gears[n.gear-1]*n.d.fd*.9/n.R/n.d.m,n.d.P*1e3/Math.max(o,6)/n.d.m),T=f+M+.12+o*o*4e-4;if(n.d.ev&&T<0){t.thr=0;let w=n.d.regen*.62*q(.3,5,o);t.brk=O((-T-w)/10,0,1),-T<w&&(t.thr=O(1- -T/Math.max(w,.1),0,1)*.06)}else T>0?this.pi=O((this.pi||0)+(f-n.ax)*e*(f>n.ax?.35:.8)/Math.max(_/4,.6),0,.8):this.pi=0,t.thr=T>0?O(T/_+this.pi,0,this.mode==="time"?1:.8):0,t.brk=T<-.25?O(-T/10.5,0,1):0;o<.3&&f<.1&&(t.thr=0,t.brk=.4),t.reverse=!1}pst(){return{s:this.s,d:this.d,v:this.c.vx,x:this.c.x,z:this.c.z,halfL:this.spec.body.L/2,halfW:this.spec.body.W/2}}update(t,e){this.world.here(this.s);let n=this.c,i=this.world,r=i.c,o=i.road,a={...this.inp};t=Math.min(t,.05),this.t+=t,this.frame++;let c=this.run,l=this.opt.wea,h=this.env=this.env||{},u=o.map?o.edge(this.s):o.half+r.shoulder,d=Math.abs(this.d)>u+.2,f=o.zone(this.s,"tunnel");Object.assign(h,{rain:l==="rain"&&!f,snow:l==="snow"&&!f,dirt:!!r.dirt,off:d&&i.id!=="city",city:i.id==="city",s:this.s,go:c.state!=="ready"&&c.state!=="count"}),i.surf(this.s,this.d,this.o);let p=n.yaw-this.o.th;if(h.grade=this.o.g*Math.cos(p),h.bank=this.o.bank,this.auto&&c.state!=="done")this.pilot(a,t);else{this.ld=this.d,c.state==="done"&&(a.thr=0,a.brk=.35),a.brk>.3&&n.vx<.4&&a.thr<.05&&c.state!=="done"?(this.cs+=t,(this.cs>.45||n.vx<-.2)&&(a.reverse=!0,a.thr=a.brk,a.brk=0)):n.vx<-.3&&a.thr>.05?(a.brk=1,a.thr=0):this.cs=0;let S=a.help??1;if(S>0&&n.vx>3){let M=o.at(this.s+4+n.vx*.32,this.o2).k,_=Math.cos(p)>0?1:-1,T=Math.sin(this.o2.th-n.yaw),w=Math.min(1,Math.abs(a.steer)*1.4),E=B(1,.55,w),A=o.half+r.shoulder*.4-this.spec.body.W/2,R=r.lanes>1&&r.oneway?.6:(r.dirt,-A),I=this.d>A?A-this.d:this.d<R?R-this.d:0;this.hold=Math.abs(a.steer)>.9?Math.min(1,(this.hold||0)+t*1.6):Math.max(0,(this.hold||0)-t*4),a.steer*=B(1,.5+.38*this.hold,O((n.vx-5)/12,0,1)),a.ff=(Math.atan(n.wb*M*(1+n.vx*n.vx*.0011))*.9+O(T,-.35,.35)*B(.3,.1,w)+O(I,-1,1)*.03)*S*E*_*(d?.4:1)}}a.assist=a.assist??1,e||n.step(t,a,h),this.lastInp=a;let m=o.project(n.x,n.z,this.s);this.s=Math.max(m.s,2),this.d=m.d,o.ensure(this.s+1600),e||i.update(this.s,2.2),i.surf(this.s,this.d,this.o);let y=this.o;h.scrape=!1;{let S=this.spec.body.W/2,M=o.zone(this.s,"bridge"),T=f||M||r.rails||i.id==="ramp"||i.id==="highway"||i.id==="coast"&&this.d>0||i.id==="city"||i.id==="pass"&&this.railAt()?u-.18-S+(i.id==="city"?.5:0):u+(i.id==="track"?60:5.5),w=-T;(i.id==="highway"||r.rails)&&(w=.4+S),i.id==="coast"&&!f&&!M&&(w=-(u+3.2));let E=this.d>T?this.d-T:this.d<w?this.d-w:0;if(E){let A=Math.cos(y.th),R=Math.sin(y.th),I=(n.vx*Math.sin(n.yaw)+n.vy*Math.cos(n.yaw))*A+(-n.vx*Math.cos(n.yaw)+n.vy*Math.sin(n.yaw))*R;if(n.x-=A*E,n.z-=R*E,I*E>0){let L=Math.abs(I),k=n.vx*Math.sin(n.yaw)+n.vy*Math.cos(n.yaw)-A*I*1.25,D=-n.vx*Math.cos(n.yaw)+n.vy*Math.sin(n.yaw)-R*I*1.25;n.vx=k*Math.sin(n.yaw)-D*Math.cos(n.yaw),n.vy=k*Math.cos(n.yaw)+D*Math.sin(n.yaw),n.vx*=1-Math.min(.5,L*.03),n.r+=O(-p*2.4,-1.2,1.2)*.5,L>1.4&&!this.hitCd&&(this.snd.hit("crash",O(L/9,.15,1)),this.shake=O(L*.012,.01,.09),c.hits++,this.hitCd=.4)}h.scrape=Math.abs(n.vx)>3}}this.hitCd=Math.max(0,(this.hitCd||0)-t)||0;let b=this.pst(),g=this.traffic.n?this.traffic.update(t,b,this.t):null;if(g&&g.dist<12){let S=this.traffic.hit(b);if(S&&!this.hitCd){let M=n.vx-S.v*S.dir;Math.abs(M)>.8&&(this.snd.hit("crash",O(Math.abs(M)/14,.2,1)),this.shake=O(Math.abs(M)*.008,.01,.1),c.hits++);let _=S.s>this.s?1:-1;if(Math.abs(S.s-this.s)>2.4)n.vx=S.dir>0?S.v-_*1.2:-1.5,S.v=Math.max(0,S.v+(S.dir>0?M*.4:0));else{let T=this.d>S.d?1:-1;n.vy+=T*2.2,n.vx*=.92}this.hitCd=.5}}let x=d&&i.id!=="city"?Math.max(y.sy-.6,o.height(n.x,n.z))+.02:y.sy;this.y=e?x:Vt(this.y,x,d?12:40,t);let v=this.car3;v.position.set(n.x,this.y+n.heave*.5,n.z),v.rotation.set(Math.atan(y.g)*Math.cos(p)-n.pitch,-n.yaw,n.rollA-Math.atan(y.bank)*Math.cos(p)),v.updateMatrixWorld(!0),this.modes(t,n,g),this.camera(t,n,p),this.lights(t,n,f),this.cabin(t,n,a,h,g),i.lamps(this.s,t),this.frame%8===0&&i.signals(this.t),i.turn(t),bt.uTime.value=this.t,c.top=Math.max(c.top,n.vx*3.6),d&&Math.abs(n.vx)<2||Math.cos(p)<-.2||h.scrape&&Math.abs(n.vx)<1?this.stuck+=t:this.stuck=0}railAt(){let t=Math.floor(this.s/8);if(this._rk===t+(this.d>0?.5:0))return this._rv;this._rk=t+(this.d>0?.5:0);let e=this.world.road,n=e.at(this.s,{}),i=(e.half+this.world.c.shoulder+14)*Math.sign(this.d),r=n.x+Math.cos(n.th)*i,o=n.z+Math.sin(n.th)*i;return this._rv=e.height(r,o)<n.y-2.5}lights(t,e,n){let i=this.sky.night,r=i>.2||n||this.sky.over>0?1:0,o=this.body.userData.S,a=Td.set(0,0,-1).transformDirection(this.car3.matrixWorld),c=Ad.set(1,0,0).transformDirection(this.car3.matrixWorld);this.hl=Vt(this.hl??r,r,6,t),bt.uHL.value=this.hl*(i>.8?1.15:n?.5:.45),bt.uHLp.value.set(0,.68,o.zN+.05).applyMatrix4(this.car3.matrixWorld),bt.uHLf.value.copy(a),bt.uHLr.value.copy(c);let l=this.body.userData.mat.userData.u;l.uHead.value=.5+this.hl*2,l.uTail.value=this.hl*.55+e.brk*2.2,bt.uBrake.value=e.brk;let h=n?q(n.s0-4,n.s0+10,this.s)*(1-q(n.s1-10,n.s1+2,this.s)):0;this.tun=Vt(this.tun,h,7,t),bt.uTunIn.value=this.tun;let u=this.opt.time==="day"?1.5:this.opt.time==="night"?1:1.3,d=this.sky.exposure*B(1,u,h);this.exp=Vt(this.exp,d,d>this.exp?1:1.5,t),this.r.toneMappingExposure=this.exp;let f=bt.uCar.value.copy(this.car3.matrixWorld).invert(),p=this.cst;bt.uCabin.value.set(p.half,p.open?0:1,p.roofY,p.wsZ);let m=(e.brk>.1&&i>.8,0);bt.uAmb.value.setRGB(.01+m,.012,.016).multiplyScalar(i>.5?1.1:0)}cabin(t,e,n,i,r){let o=this.view==="seat",a=O(e.st/.56,-1,1)*2.3+O(e.st*22,-1,1)*.42;if(this.wheel=Vt(this.wheel||0,a,16,t),this.blink){let l=this.t%.72<.36;l!==this.bk&&(this.bk=l,this.snd.hit(l?"tick":"tock"))}this.cab.visible=o,this.glass.visible=o;let c=e.vx*3.6;if(o){if(this.frame%5===0||!this.path){this.path=[];let u=this.world.road,d=Math.sin(e.yaw),f=Math.cos(e.yaw);for(let g=0;g<26;g++){u.at(this.s+g*14,this.o2);let x=this.o2.x-e.x,v=this.o2.z-e.z;this.path.push([x*f+v*d,x*d-v*f])}let p=null;for(let g=20;g<700;g+=20){let x=u.at(this.s+g,this.o2).k;if(Math.abs(x)>(this.world.c.lanes>1?9e-4:.008)){p=[g,x>0?"\uC624\uB978\uCABD":"\uC67C\uCABD"];break}}let m=u.map&&u.next(this.s);this.nextT=u.map?m?`${m.m>950?(m.m/1e3).toFixed(1)+" km":Math.round(m.m/10)*10+" m"} \uC55E ${m.dir?m.dir>0?"\uC624\uB978\uCABD":"\uC67C\uCABD":m.name}`:"\uACE7 \uB3C4\uCC29":this.world.id==="track"?"\uACE7\uC740 \uAE38":p?`${p[0]} m \uC55E ${p[1]}`:"\uD55C\uB3D9\uC548 \uACE7\uC740 \uAE38";let y=new Date,b=y.getHours();this.clock=`${b<12?"\uC624\uC804":"\uC624\uD6C4"} ${b%12||12}:${String(y.getMinutes()).padStart(2,"0")}`}let l=e.d,h=this.sky.night>.5?.9:.72;Hc(this.cab,{wheel:this.wheel,spd:Math.round(Math.abs(c)),kmh:Math.abs(c),rpm:e.rpm,red:l.red||l.fake&&l.fake.red||8e3,gear:e.vx<-.2||n.reverse?"R":l.ev?l.fake?String(e.gear):"D":Math.abs(c)<.5&&e.thr<.05?l.manual?"N":"D":String(e.gear),kwF:e.kwF,soc:Math.round(e.soc),range:Math.round((l.range||620)*e.soc/100),limit:this.world.c.limit,odo:((this.km||0)+e.dist/1e3).toFixed(1),odoM:e.dist,t:this.t,path:this.path,place:this.world.road.map?this.world.road.name(this.s):this.world.c.name,next:this.nextT,clock:this.clock,temp:this.opt.wea==="snow"?"-3\xB0":this.opt.wea==="rain"?"13\xB0":this.opt.time==="night"?"9\xB0":"18\xB0",boost:e.boost,split:e.split,lit:h,roll:e.rollA,blink:this.blink,blinkOn:this.t%.72<.36,blinkFast:this.t%.12<.06},this.sky.night>.8?1:this.sky.night*.7+this.tun*.5),Lc(this.glass,t,this.env.rain||this.env.snow?this.opt.wea:"clear",e.vx,this.sky.night,this.sky,()=>this.snd.hit("wipe"))}if(this.cup){let l=e.ax+9.81*-this.o.g*.25,h=kc(this.cup,t,e.ax+e.bump*30,e.ay+e.bump*18);this.spill=h>0?.5:Math.max(0,(this.spill||0)-t)}this.snd.update(t,e,{open:this.cst.open,outside:!o,tunnel:this.tun>.4,city:i.city,dirt:i.dirt,off:0,rain:this.opt.wea==="rain"&&!this.world.road.zone(this.s,"tunnel"),snow:i.snow,scrape:i.scrape,pass:r&&r.dist<26&&(r.side<0||r.rel>5)?r:null,...i.off?{dirt:!0}:{}})}camera(t,e,n){let i=this.look,r=this.cam,o=this.w/this.h,a=o<1;i.x=Vt(i.x,i.tx,12,t),i.y=Vt(i.y,i.ty,12,t),this.shake=Math.max(0,(this.shake||0)-t*.12);let c=this.shake,l=e.bump,h=this.fov||1,u=a?O(2*Math.atan(Math.tan(.36)/o)*57.3,62,84):o>1.9?58:B(74,62,O((o-1)/.8,0,1)),d=O(e.vx/60,0,1);r.parent!==null&&this.view==="back"&&this.scene.attach(r);let f=u*h+d*5;if(this.view==="seat"){r.parent!==this.car3&&this.car3.add(r);let y=this.cst.E,b=this.head;b.x=Vt(b.x,O(-e.ay*.0045,-.035,.035),5,t),b.z=Vt(b.z,O(e.ax*.0055,-.05,.05),5,t),b.y=Vt(b.y,-e.heave*.35+l*.1,18,t),b.yaw=Vt(b.yaw,O(e.st*.55+e.r*.1,-.24,.24),3.4,t),r.position.set(y.x+b.x+Math.sin(i.x)*.1+(Math.random()-.5)*c*.5,y.y+b.y+(Math.random()-.5)*c*.5,y.z+b.z-Math.abs(Math.sin(i.x))*.06);let g=a?-.2:o>1.9?-.13:-.16;r.rotation.set(g+i.y+e.pitch*.55+l*.012,-b.yaw-i.x,-e.rollA*.55)}else if(this.view==="hood"){r.parent!==this.car3&&this.car3.add(r);let y=this.body.userData.S;r.position.set(0,Math.max(y.top(y.gz0-.25)+.16,.98)-e.heave*.3,y.gz0-.28),r.rotation.set(-.045+i.y,-i.x,-e.rollA*.4),f=(a?u:60)+d*7}else{r.parent!==this.scene&&this.scene.attach(r),this.cy=Ed(this.cy,e.yaw);let y=e.yaw+Math.atan2(e.vy,Math.max(e.vx,6))*.5-this.cy;y=Math.atan2(Math.sin(y),Math.cos(y)),this.cy+=y*(1-Math.exp(-5.5*t));let b=this.cy+i.x,g=(a?7.4:5.9)+this.spec.body.L*.1+d*.8,x=1.75+this.spec.body.H*.24+i.y*-3;r.position.set(e.x-Math.sin(b)*g,this.y+x,e.z+Math.cos(b)*g);let v=this.world.id==="city"||this.world.id==="track"?this.y:this.world.road.height(r.position.x,r.position.z);r.position.y=Math.max(r.position.y,v+.7),r.lookAt(e.x+Math.sin(e.yaw)*2.5,this.y+1,e.z-Math.cos(e.yaw)*2.5),f=(a?64:52)+d*8;for(let[S,M]of this.body.userData.wheels.entries())M.userData.spin.rotation.x=-e.wheelRot,S<2&&(M.rotation.y=-e.st)}this.view!=="back"&&(this.cy=e.yaw),(Math.abs(r.fov-f)>.05||r.aspect!==o)&&(r.fov=f,r.aspect=o,r.updateProjectionMatrix()),r.updateMatrixWorld(!0),cl.setFromMatrixPosition(r.matrixWorld),Vc.set(Math.sin(e.yaw),0,-Math.cos(e.yaw));let p=this.sky.sun.shadow.camera.right;this.sky.follow(cl,Wc.copy(this.car3.position).addScaledVector(Vc,p*.55));let m=Rd.set(e.vx*Math.sin(e.yaw),0,-e.vx*Math.cos(e.yaw));this.wx.update(t,cl,m,this.opt.wea==="clear"&&this.world.c.petal?"petal":this.opt.wea,1-this.sky.night,this.tun>.3),this.wx.u.inn.value=this.view==="seat"?this.cst.open?1.3:1.9:.4,this.world.sea.visible&&this.world.sea.position.set(e.x,0,e.z)}modes(t,e,n){let i=this.run,r=this.mode;if(i.t+=t,this.world.road.map&&i.state==="go"){i.time=(i.time||0)+t;let o=this.world.road;i.left=Math.max(0,o.end-this.s),i.prog=O(this.s/o.end,0,1),i.left<8&&this.finish({time:i.time,trip:1,km:(this.s-i.from)/1e3});return}if(r!=="free"){if(r==="test")return this.test(t,e);i.state==="ready"?(i.wait+=t,i.wait>.8&&(i.state="count",i.n=3,i.wait=0,this.snd.hit("beep"))):i.state==="count"?(i.wait+=t,i.wait>.85&&(i.wait=0,i.n--,i.n>0?this.snd.hit("beep"):(i.state="go",i.time=0,i.from=this.s,this.snd.hit("go")))):i.state==="go"&&(i.time+=t,i.prog=O((this.s-i.from)/i.len,0,1),i.jerk=Vt(i.jerk||0,Math.hypot(e.ax,e.ay),3,t),i.prog>=1?this.finish({time:i.time,cup:this.cup?this.cup.userData.fill:null}):r==="coffee"&&this.cup.userData.fill<.02&&this.finish({time:i.time,cup:0}))}}finish(t){let e=this.run;e.state!=="done"&&(e.state="done",t.hits=e.hits,e.res=t,this.snd.hit("done"),this.onDone&&this.onDone(t))}testStart(){let t=this.run;t.state="count",t.n=3,t.wait=-.6,t.stage=0,t.res={},this.setCones([])}setCones(t){let e=this.cones,n=this.world.dummy;e.list=t.map(i=>({...i,hit:0,v:0})),e.m.count=e.b.count=t.length,this.coneSync()}coneSync(){let t=this.cones,e=this.world.dummy;t.list.forEach((n,i)=>{e.position.set(n.x,n.y+n.h0||n.y,n.z),e.position.y=n.y+(n.h||0),e.rotation.set(n.rx||0,0,n.rz||0),e.scale.setScalar(1),e.updateMatrix(),t.m.setMatrixAt(i,e.matrix),e.scale.set(.38,.035,.38),e.updateMatrix(),t.b.setMatrixAt(i,e.matrix)}),t.m.instanceMatrix.needsUpdate=t.b.instanceMatrix.needsUpdate=!0}test(t,e){let n=this.run,i=e.vx*3.6;if(n.state==="count"){n.wait+=t,n.wait>.85?(n.wait=0,n.n--,n.n>0?this.snd.hit("beep"):(n.state="go",n.stage=1,n.time=0,n.move=0,this.snd.hit("go"))):n.n===3&&n.wait<0&&n.wait+t>=0&&this.snd.hit("beep");return}if(n.state==="go"){if(n.stage===1)e.vx>.15&&(n.time+=t),i>=100&&(n.res.acc=n.time,n.stage=2,n.b0=null,this.snd.hit("done"));else if(n.stage===2)if(e.brk>.25&&n.b0===null&&(n.b0=e.dist,n.bv=e.vx),n.b0!==null&&e.vx<.25){n.res.brk=(e.dist-n.b0)*Math.pow(27.78/Math.max(n.bv,5),2),n.stage=3,n.wait=0;let r=[],o=this.s+60;for(let a=0;a<10;a++){let c=this.world.road.pos(o+a*20,4.5,{});r.push({x:c.x,y:this.world.surf(o+a*20,4.5,{}).sy,z:c.z,s:o+a*20})}this.setCones(r),n.s0=o-12,n.s1=o+180+8,n.on=!1,n.time=0,n.miss=0,n.side=0,this.snd.hit("chime")}else n.b0!==null&&e.brk<.05&&e.vx>3&&(n.b0=null);else if(n.stage===3){!n.on&&this.s>n.s0&&(n.on=!0,n.time=0,n.gi=0),n.on&&(n.time+=t);let r=this.cones,o=this.spec.body.W/2,a=this.spec.body.L/2,c=Math.sin(e.yaw),l=-Math.cos(e.yaw),h=!1;for(let u of r.list)if(u.hit)u.hit<2&&(u.vy-=9.8*t,u.h=Math.max(0,(u.h||0)+u.vy*t),u.x+=u.vx*t,u.z+=u.vz*t,u.rx=(u.rx||0)+t*7,u.h<=0&&u.vy<0&&(u.vy*=-.3,u.vx*=.6,u.vz*=.6,Math.abs(u.vx)+Math.abs(u.vz)<.6&&(u.hit=2,u.rx=1.45)),h=!0);else{let d=u.x-e.x,f=u.z-e.z,p=d*c+f*l,m=d*-l+f*c;Math.abs(p)<a+.1&&Math.abs(m)<o+.12&&(u.hit=1,u.vx=c*e.vx*.8+-l*Math.sign(m)*2,u.vz=l*e.vx*.8+c*Math.sign(m)*2,u.vy=2.6,n.miss++,this.snd.hit("bump",.7))}for(h&&this.coneSync();n.on&&n.gi<r.list.length&&this.s>r.list[n.gi].s;){let u=this.d>4.5?1:-1;n.side&&u===n.side&&n.miss++,n.side=u,n.gi++}this.s>n.s1&&(n.res.sla=n.time+n.miss*1,n.res.miss=n.miss,this.finish(n.res))}}}render(){let t=this.r;if(this.view==="seat"&&this.frame%this.mirEvery===0){let i=Wc.set(0,this.cst.E.y+.06,this.body.userData.S.zT*.55).applyMatrix4(this.car3.matrixWorld);this.mc.position.copy(i),this.mc.rotation.set(-.02,Math.PI-this.c.yaw,0),this.mc.updateMatrixWorld(!0),this.car3.visible=!1;let r=t.shadowMap.autoUpdate,o=this.wx.rain.visible,a=this.wx.snow.visible;t.shadowMap.autoUpdate=!1,this.wx.rain.visible=this.wx.snow.visible=!1;let c=this.sky.mesh.position.clone();this.sky.mesh.position.copy(i),this.sky.mesh.updateMatrixWorld(),t.setRenderTarget(this.mt),t.render(this.scene,this.mc),t.setRenderTarget(null),this.sky.mesh.position.copy(c),t.shadowMap.autoUpdate=r,this.car3.visible=!0,this.wx.rain.visible=o,this.wx.snow.visible=a}let n=this.post;if(!n)return t.render(this.scene,this.cam);n.begin(),t.render(this.scene,this.cam),n.end(this.look2)}},Ed=(s,t)=>s===void 0?t:s,Td=new os,Ad=new os,cl=new os,Vc=new os,Wc=new os,Rd=new os;var as=s=>Array.from({length:s},(t,e)=>e*720/s),Cd={solgae:{fire:as(6),jit:.05,tau:1.5,pipe:.0052,fb:.32,body:[[118,3,.9],[310,4,.75],[920,3,.35],[2100,2,.12]],drive:1.6,air:.1,vol:.62,ins:2300,bank:.06},gureum:{fire:[0,90,180,270,360,450,540,630],jit:.04,tau:2.6,pipe:.0082,fb:.28,body:[[72,3,1.1],[160,3,.5],[420,2,.15]],drive:1.1,air:.05,vol:.34,ins:620,bank:.22,br:700},dambi:{fire:as(6),jit:.09,tau:1.15,pipe:.0034,fb:.42,body:[[210,5,.8],[520,6,1],[1350,5,.75],[2900,3,.35]],drive:2.3,air:.17,vol:.72,ins:5200,bank:.12,rattle:.14,br:2600},salk:{fire:[0,144,288,432,576],jit:.1,tau:1.5,pipe:.0058,fb:.4,body:[[95,3,.9],[265,5,1],[700,4,.55],[1700,3,.2]],drive:2,air:.12,vol:.64,ins:2800,bank:.16,turbo:1},dungji:{fire:as(4),jit:.05,tau:1.9,pipe:.0066,fb:.22,body:[[92,2.4,.8],[240,3,.45],[610,2,.16]],drive:1.2,air:.07,vol:.4,ins:900,bank:.05,br:1e3},bawi:{fire:as(4),jit:.16,tau:1,pipe:.0074,fb:.3,body:[[84,3,1.1],[205,3,.8],[1150,6,.6],[2300,6,.45]],drive:2.6,air:.16,vol:.6,ins:1700,bank:.12,rattle:.5,br:2100},beom:{fire:[0,54,144,198,288,342,432,486,576,630],jit:.07,tau:.85,pipe:.0027,fb:.5,body:[[260,4,.7],[640,6,1],[1500,6,1.1],[3300,4,.6]],drive:3,air:.15,vol:.86,ins:9e3,bank:.16,pop:1,br:3400},baram:{fire:as(4),jit:.07,tau:1.35,pipe:.0044,fb:.38,body:[[150,3,.8],[390,5,.9],[980,4,.5],[2400,3,.25]],drive:2.2,air:.16,vol:.62,ins:12e3,bank:.06,rattle:.12,br:2300},dokkaebi:{fire:as(4),jit:.13,tau:1.5,pipe:.0061,fb:.46,body:[[88,4,1],[230,5,.9],[760,6,.8],[1900,5,.4]],drive:3.2,air:.12,vol:.55,ins:4200,bank:.2,pop:1,ev:1,whine:.35},yuseong:{ev:1,whine:1,tones:[[8,.5],[16.2,.22],[24.3,.15],[3,.4]],hum:[55,82.5,110.3],ins:1500,vol:.5},goyo:{ev:1,whine:.4,tones:[[9,.5],[18.1,.14]],hum:null,ins:1150,vol:.3},mulgyeol:{ev:1,whine:.6,tones:[[6,.5],[12.1,.3],[30.2,.06]],hum:[98,147],ins:1300,vol:.36}};function Id(s,t,e,n,i,r=1,o=1.1){let a=120/n,c=Math.max(8,Math.round(o/a)),l=Math.round(c*a*s),h=new Float32Array(l),u=ee(r*97+Math.round(n)),d=t.tau*(.55+.45*(1200/(n+700)))/1e3,f=t.fire.map(()=>1+(u()-.5)*t.bank*2.2),p=Math.min(l,Math.round(s*d*9));for(let _=0;_<c;_++)t.fire.forEach((T,w)=>{let E=(_+T/720)*a+(u()-.5)*t.jit*.0011,A=Math.round(E*s),R=f[w]*(1+(u()-.5)*t.jit*2)*B(.42,1,i),I=t.rattle||0;for(let L=0;L<p;L++){let k=L/s/d,D=k*Math.exp(1-k),F=D*Math.cos(k*1.7)+(u()-.5)*D*(t.air+(1-i)*.05)*2.4,U=I&&k<1.4?(u()-.5)*I*Math.exp(-k*3.2)*1.8:0;h[(A+L+l)%l]+=(F+U)*R}});let m=0;for(let _=0;_<l;_++)m+=h[_];m/=l;for(let _=0;_<l;_++)h[_]-=m;let y=Math.round(t.pipe*s),b=new Float32Array(l),g=0;for(let _=0;_<2;_++)for(let T=0;T<l;T++){let w=b[(T-y+l)%l];g+=(w-g)*.42,b[T]=h[T]-g*t.fb}let x=new Float32Array(l);for(let _=0;_<l;_++)x[_]=b[_]*.3;for(let[_,T,w]of t.body){let E=2*Math.PI*Math.min(_,s*.45)/s,A=Math.sin(E)/(2*T),R=1+A,I=A/R,L=-2*Math.cos(E)/R,k=(1-A)/R,D=0,F=0,U=0,H=0;for(let J=0;J<2;J++)for(let et=0;et<l;et++){let it=I*(b[et]-F)-L*U-k*H;F=D,D=b[et],H=U,U=it,J&&(x[et]+=it*w*2.6*B(_>600?.35:.8,1,i))}}{let _=(t.br||1500)*B(.55,1,i)*(.75+.5*n/e),T=1-Math.exp(-6.283*_/s),w=0,E=0;for(let A=0;A<2;A++)for(let R=0;R<l;R++)w+=(x[R]-w)*T,E+=(w-E)*T,A?x[R]=E*.85+w*.15:R<0&&(x[R]=0)}let v=0;for(let _=0;_<l;_++)v+=x[_]*x[_];v=Math.sqrt(v/l)||1;let S=t.drive*B(.55,1,i)/(v*2.4),M=0;for(let _=0;_<l;_++)x[_]=Math.tanh(x[_]*S),M=Math.max(M,Math.abs(x[_]));for(let _=0;_<l;_++)x[_]*=.8/M;return x}function Gc(s,t,e){let n=Math.round(s*t),i=new Float32Array(n),r=ee(77),o=0,a=0,c=0;for(let h=0;h<n;h++){let u=r()*2-1;e==="pink"?(o=.997*o+u*.029,a=.985*a+u*.032,c=.95*c+u*.048,i[h]=(o+a+c+u*.02)*2.2):i[h]=u}let l=Math.round(s*.1);for(let h=0;h<l;h++){let u=h/l;i[h]=i[h]*Math.sqrt(u)+i[n-l+h]*Math.sqrt(1-u)}return i.subarray(0,n-l)}function Xc(s,t,e,n,i,r,o){let a=Math.round(s*t),c=new Float32Array(a),l=ee(n);for(let h=0;h<e*t;h++){let u=Math.floor(l()*a),d=i*Math.pow(r/i,l()),f=Math.pow(l(),2.6)*.9+.05,p=o*(.5+l()),m=Math.round(s*p*5);for(let y=0;y<m;y++){let b=y/s;c[(u+y)%a]+=f*Math.exp(-b/p)*(Math.sin(6.283*d*b)*.6+(l()-.5)*.9*Math.exp(-b/p*2))}}return c}var Co=class{constructor(){this.on=!0,this.vol=.9,this.mixV={engine:1,road:1,rain:1}}async start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"}),n=e.sampleRate;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}this.out=e.createGain(),this.out.gain.value=this.on?this.vol:0;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=3.5,i.attack.value=.004,i.release.value=.18,this.out.connect(i),i.connect(e.destination),this.ext=e.createBiquadFilter(),this.ext.type="lowpass",this.ext.frequency.value=2500,this.ext.Q.value=.4,this.ext.connect(this.out),this.rev=e.createConvolver();let r=Math.round(n*1.9),o=e.createBuffer(2,r,n);for(let h=0;h<2;h++){let u=o.getChannelData(h),d=ee(5+h),f=0;for(let p=0;p<r;p++){let m=p/n;f+=(d()*2-1-f)*B(.75,.12,Math.min(1,m*1.1)),u[p]=f*Math.exp(-m*3.1)*(p<n*.012?0:1)}}this.rev.buffer=o,this.revG=e.createGain(),this.revG.gain.value=0,this.rev.connect(this.revG),this.revG.connect(this.out),this.eng=e.createGain(),this.eng.connect(this.ext),this.eng.connect(this.rev);let a=(h,u,d,f,p)=>{let m=e.createBuffer(1,h.length,n);m.copyToChannel(h,0);let y=e.createBufferSource();y.buffer=m,y.loop=!0;let b=e.createGain();b.gain.value=0;let g=y;if(d){let x=e.createBiquadFilter();x.type=d,x.frequency.value=f,x.Q.value=p||.7,y.connect(x),g=x,b.fil=x}return g.connect(b),b.connect(u),y.start(0,Math.random()*1.5),b.src=y,b},c=Gc(n,3.1,"pink"),l=Gc(n,2.3,"w");this.white=l,this.sr=n,this.roadLo=a(c,this.out,"lowpass",260,.8),this.roadHi=a(c,this.ext,"bandpass",820,.7),this.wind=a(l,this.out,"bandpass",620,.5),this.windHi=a(l,this.ext,"highpass",2600,.4),this.sq=a(l,this.ext,"bandpass",1050,14),this.sq2=a(l,this.ext,"bandpass",1480,16),this.scr=a(l,this.ext,"bandpass",2300,1.2),this.grav=a(Xc(n,2.6,420,3,500,3600,.004),this.ext),this.rain=a(Xc(n,3.3,520,9,900,5200,.0045),this.out),this.rainB=a(c,this.out,"bandpass",1900,.5),this.spray=a(l,this.ext,"highpass",3e3,.5),this.boost=a(l,this.out,"bandpass",2800,9),this.pass=a(c,this.out,"bandpass",500,.6),this.pan=e.createStereoPanner?e.createStereoPanner():null,this.pan&&(this.pass.disconnect(),this.pass.connect(this.pan),this.pan.connect(this.out)),this.amb=a(c,this.out,"lowpass",180,.5),this.ready=!0,this.pend&&this.car(this.pend),e.state!=="running"&&e.resume()}car(t){if(this.pend=t,!this.ready)return;let e=this.ctx,n=Cd[t.id],i=t.drive;if(this.cur===t.id)return;this.cur=t.id;let r=this.voices||[];for(let a of r){a.g.gain.setTargetAtTime(0,e.currentTime,.05);try{a.s.stop(e.currentTime+.3)}catch{}}this.voices=[],this.sp=n,this.dr=i.fake||i,this.ext.frequency.setTargetAtTime(n.ins,e.currentTime,.05),this.extF=n.ins;let o=this.tok={};if(n.fire){let a=this.dr.red,c=this.dr.idle,l=[c,B(c,a,.2),B(c,a,.45),B(c,a,.72),a*.98],h=[];for(let d of[1,0])l.forEach((f,p)=>h.push([f,d,p]));let u=()=>{if(this.tok!==o||!h.length)return;let[d,f,p]=h.shift(),m=Id(this.sr,n,a,d,f,p+1),y=e.createBuffer(1,m.length,this.sr);y.copyToChannel(m,0);let b=e.createBufferSource();b.buffer=y,b.loop=!0;let g=e.createGain();g.gain.value=0,b.connect(g),g.connect(this.eng),b.start(),this.voices.push({s:b,g,rpm:d,load:f,i:p,refs:l}),setTimeout(u,8)};u()}if(n.ev){for(let[a,c]of n.tones||[[8,.4],[16.1,.15]]){let l=e.createOscillator();l.type=a>20?"triangle":"sine";let h=e.createGain();h.gain.value=0,l.connect(h),h.connect(this.out),l.start(),this.voices.push({s:l,g:h,tone:a,a:c})}for(let[a,c]of(n.hum||[]).entries()){let l=e.createOscillator();l.type="triangle",l.frequency.value=c;let h=e.createGain();h.gain.value=0,l.connect(h),h.connect(this.out),l.start(),this.voices.push({s:l,g:h,hum:c,j:a})}}}hit(t,e=1){if(!this.ready||!this.on)return;let n=this.ctx,i=n.currentTime,r=(a,c,l,h,u="bandpass",d=this.out,f)=>{let p=n.createBuffer(1,Math.round(this.sr*h),this.sr);p.copyToChannel(this.white.subarray(0,p.length),0);let m=n.createBufferSource();m.buffer=p;let y=n.createBiquadFilter();y.type=u,y.frequency.setValueAtTime(a,i),f&&y.frequency.exponentialRampToValueAtTime(f,i+h),y.Q.value=c;let b=n.createGain();b.gain.setValueAtTime(l*e,i),b.gain.exponentialRampToValueAtTime(1e-4,i+h),m.connect(y),y.connect(b),b.connect(d),m.start()},o=(a,c,l,h="sine",u,d=0)=>{let f=n.createOscillator();f.type=h,f.frequency.setValueAtTime(a,i+d),u&&f.frequency.exponentialRampToValueAtTime(u,i+d+l);let p=n.createGain();p.gain.setValueAtTime(1e-4,i+d),p.gain.linearRampToValueAtTime(c*e,i+d+.004),p.gain.exponentialRampToValueAtTime(1e-4,i+d+l),f.connect(p),p.connect(this.out),f.start(i+d),f.stop(i+d+l+.02)};if(t==="tick")r(2600,6,.22,.018),o(1350,.05,.02);else if(t==="tock")r(1700,6,.2,.02),o(900,.05,.022);else if(t==="horn")for(let a of[392,494]){let c=n.createOscillator();c.type="sawtooth",c.frequency.value=a*(this.hornK||1);let l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=2100;let h=n.createGain();h.gain.setValueAtTime(0,i),h.gain.linearRampToValueAtTime(.12,i+.015),h.gain.setValueAtTime(.12,i+.32),h.gain.linearRampToValueAtTime(0,i+.4),c.connect(l),l.connect(h),h.connect(this.out),c.start(),c.stop(i+.42)}else if(t==="bump")o(62,.5,.16,"sine",38),r(300,.8,.35,.09,"lowpass");else if(t==="crash")r(900,.5,.9,.34,"lowpass",this.out,200),o(90,.6,.25,"triangle",40),r(3200,2,.25,.22);else if(t==="shift")o(95,.16,.06,"sine",60),r(1300,2,.05,.03);else if(t==="pop")for(let a=0;a<3;a++)setTimeout(()=>r(420+Math.random()*500,1.2,.5,.05,"bandpass",this.ext),30+a*(45+Math.random()*60));else t==="blow"?r(3800,1.5,.16,.24,"bandpass",this.out,1500):t==="wipe"?r(620,1.2,.07,.34,"bandpass",this.out,1050):t==="door"?(o(74,.75,.16,"sine",48),r(420,.8,.4,.07,"lowpass"),r(2400,3,.08,.03)):t==="chime"?(o(659,.07,.7),o(988,.055,.9,"sine",0,.13)):t==="beep"?o(1480,.07,.07,"square"):t==="go"?o(1760,.09,.35,"square"):t==="done"&&(o(784,.08,.5),o(988,.08,.5,"sine",0,.12),o(1318,.08,.9,"sine",0,.24))}update(t,e,n){if(!this.ready||!this.sp)return;let i=this.ctx,r=i.currentTime,o=this.sp,a=Math.abs(e.vx),c=a*3.6,l=(w,E,A=.05)=>w.gain.setTargetAtTime(Math.max(0,E),r,A),h=this.mixV,u=n.open?1:0,d=n.outside?1:0,f=d?14e3:B(o.ins,o.ins*1.5,e.thr);Math.abs(f-this.extF)>40&&(this.extF=f,this.ext.frequency.setTargetAtTime(f,r,.12)),l(this.revG,n.tunnel?.85*(u||d?1.4:.8):n.city?.08:0,.18);let p=n.off?0:1,m=O(e.shiftT>0?.1:e.limitCut>0?0:e.thr,0,1);this.load=Vt(this.load||0,m,16,t);let y=Math.max(e.rpm,1),b=O((y-this.dr.idle||0)/(this.dr.red-this.dr.idle||1),0,1.1);for(let w of this.voices||[])if(w.refs){let E=w.refs,A=0,R=w.i;if(y<=E[0])A=R===0?1:0;else if(y>=E[4])A=R===4?1:0;else{let L=0;for(;y>E[L+1];)L++;let k=(y-E[L])/(E[L+1]-E[L]);R===L?A=Math.cos(k*1.5708):R===L+1&&(A=Math.sin(k*1.5708))}A*=w.load?Math.sqrt(this.load):Math.sqrt(1-this.load)*.8;let I=o.ev?q(0,6,c):1;l(w.g,A*o.vol*h.engine*p*I*B(.42,1,Math.max(b,this.load*.55))*(d?1.15:1),.03),w.s.playbackRate.setTargetAtTime(y/w.rpm*(1+Math.sin(r*31+R)*.0016),r,.02)}else if(w.tone){let E=a/2.2*w.tone*2+20;w.s.frequency.setTargetAtTime(Math.min(E,9e3),r,.03);let A=.25+.75*Math.abs(e.kwF);l(w.g,w.a*o.whine*.075*A*q(1,14,a)*(1-q(2600,7e3,E)*.75)*h.engine*p)}else w.hum&&(w.s.frequency.setTargetAtTime(w.hum*(1+a*.0052)*(1+e.thr*.02),r,.1),l(w.g,.05*o.vol*(.25+Math.max(0,e.kwF)*1.3)*q(0,5,a)*h.engine*p,.12));let g=B(1,.35,O((e.d.soft-.2)/1,0,1))*(.55+e.d.buzz*.5),x=n.dirt?1.5:n.snow?.6:n.tunnel?1.35:1,v=Math.pow(a/28,1.35);l(this.roadLo,.62*v*g*x*h.road),l(this.roadHi,.34*v*g*x*h.road*(d?1.6:1)),this.roadHi.fil.frequency.setTargetAtTime((n.snow?420:760)+a*7,r,.1);let S=.75+.25*Math.sin(r*.9)+.18*Math.sin(r*2.3+1),M=Math.pow(a/34,2.1);l(this.wind,.085*M*S*(u||d?3.4:e.d.ev?.85:.8)*h.road,.1),this.wind.fil.frequency.setTargetAtTime(420+a*14,r,.1),l(this.windHi,.05*M*S*(u||d?2.4:.7)*h.road,.1);let _=!n.dirt&&!n.snow?q(.085,.2,e.lat)*q(4,10,a)*(n.rain?.35:1)+e.spin*q(1,6,a)*.35*(n.rain?.3:1):0;l(this.sq,1.5*_,.05),l(this.sq2,.9*_,.06),this.sq.fil.frequency.setTargetAtTime(900+a*9+e.lat*500,r,.05),this.sq2.fil.frequency.setTargetAtTime(1300+a*12+e.lat*700,r,.05),l(this.scr,n.scrape?.25:0,.03),l(this.grav,(n.dirt||n.off?.55:0)*q(.6,14,a)*h.road);let T=n.rain&&!n.tunnel?1:0;if(l(this.rain,.34*T*(d?.5:1)*(1+a*.008)*h.rain,.25),l(this.rainB,.1*T*(1+a*.02)*h.rain,.25),l(this.spray,(n.rain?.085:0)*q(4,26,a)*h.rain),l(this.boost,o.turbo?.12*e.boost*e.boost:0),o.turbo&&this.boost.fil.frequency.setTargetAtTime(1500+e.boost*3200*(.4+b),r,.06),l(this.amb,(n.city?.18:.05)*(u||d?1.6:.7)*h.road,.4),n.pass){let w=n.pass;l(this.pass,O(6/(w.dist+3),0,1)*q(4,26,w.rel)*.75*(u||d?1.5:.8),.04),this.pass.fil.frequency.setTargetAtTime(420+w.rel*9*(w.side>0?1:.8),r,.05),this.pan&&this.pan.pan.setTargetAtTime(O(w.x,-1,1),r,.03)}else l(this.pass,0,.1);for(let w of e.ev)w==="up"&&(this.hit("shift",o.ev?.7:1),o.pop&&e.thr>.6&&this.hit("pop",.5),o.turbo&&this.wasB>.4&&this.hit("blow",.6)),w==="down"&&o.pop&&this.hit("pop",.35);o.turbo&&this.wasT>.5&&e.thr<.25&&e.boost>.45?(this.hit("blow"),this.wasT=0):this.wasT=Math.max(e.thr,(this.wasT||0)-t),this.wasB=e.boost,o.pop&&this.wasL>.7&&e.thr<.2&&b>.55?(this.hit("pop",.8),this.wasL=0):this.wasL=Math.max(e.thr,(this.wasL||0)-t*2)}set(t){this.on=t,this.ctx&&this.out.gain.setTargetAtTime(t?this.vol:0,this.ctx.currentTime,.05)}quiet(t){this.ctx&&this.out.gain.setTargetAtTime(t||!this.on?0:this.vol,this.ctx.currentTime,.12)}idle(t){this.ready&&this.update(t,Pd,{off:1})}},Pd={vx:0,thr:0,rpm:0,kwF:0,lat:0,spin:0,boost:0,shiftT:0,limitCut:0,ev:[],d:{soft:.5,buzz:0}};for(let s of Se)s.cab=cc[s.id];var $=(s,t=document)=>t.querySelector(s),Ie=(s,t=document)=>[...t.querySelectorAll(s)],ti=document.body,Kc="unjeonseok.v1",cn=/[?&]touch\b/.test(location.search)||matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches,Ld={yuseong:3.2,solgae:5.5,gureum:6.6,dambi:3.9,salk:4.1,goyo:5.7,dungji:6.6,bawi:8.4,beom:2.8,dokkaebi:3.5,mulgyeol:4.8,baram:6.3},Dd=(()=>{try{return parent!==window&&parent.location.origin===location.origin}catch{return!1}})(),kd=matchMedia("(display-mode: standalone),(display-mode: fullscreen)").matches||navigator.standalone===!0,ln=window.__boot||{lite:0,ok:!1,busy(){},lower(){},again(){return!1},fail(){},reset(){}},ei=ln.lite;qs.lite=cn||ei>0;var W=Object.assign({car:"yuseong",color:{},road:"coast",time:"dusk",wea:"clear",mode:"free",view:"seat",steer:"drag",fov:1,pic:"auto",vol:.9,snd:!0,help:!0,best:{},lab:{},seen:0,km:{},way:"w",from:{}},(()=>{try{return JSON.parse(localStorage.getItem(Kc))||{}}catch{return{}}})());Se.some(s=>s.id===W.car)||(W.car="yuseong");!rn[W.road]&&!/^trip[12]$/.test(W.road)&&(W.road="coast");var Te=()=>{try{localStorage.setItem(Kc,JSON.stringify(W))}catch{}},Fd={free:"\uADF8\uB0E5 \uB2EC\uB9AC\uAE30",time:"\uAE30\uB85D \uC7AC\uAE30",coffee:"\uCEE4\uD53C \uC548 \uC3DF\uAE30"},Do={trip1:{name:{w:"\uB300\uC804\uC5D0\uC11C \uC0C8\uB86C\uB3D9",h:"\uC0C8\uB86C\uB3D9\uC5D0\uC11C \uB300\uC804"},say:{w:"\uB300\uC885\uB85C, \uACC4\uB8E1\uB85C, \uBD81\uC720\uC131\uB300\uB85C, \uC138\uC885\uB85C\uB97C \uC9C0\uB098 \uC138\uC885\uC6D4\uB4DC\uAD50\uD68C\uAE4C\uC9C0 31 km",h:"\uC138\uC885\uB85C, \uBD81\uC720\uC131\uB300\uB85C, \uACC4\uB8E1\uB85C\uB97C \uC9C0\uB098 \uB300\uC885\uB85C\uAE4C\uC9C0 31 km"},w:[["\uCC98\uC74C\uBD80\uD130",0],["\uC11C\uB300\uC804\uB124\uAC70\uB9AC",5168],["\uC720\uC131",13022],["\uBC18\uC11D\uB3D9",17718],["\uB300\uD3C9\uB3D9",26608]],h:[["\uCC98\uC74C\uBD80\uD130",0],["\uB300\uD3C9\uB3D9",5e3],["\uBC18\uC11D\uB3D9",13746],["\uC720\uC131",18636],["\uC11C\uB300\uC804\uB124\uAC70\uB9AC",26496]]},trip2:{name:{w:"\uB300\uC804\uC5D0\uC11C \uC7A5\uAD70\uBA74",h:"\uC7A5\uAD70\uBA74\uC5D0\uC11C \uB300\uC804"},say:{w:"\uACE0\uC18D\uB3C4\uB85C\uB97C \uD0C0\uACE0 \uC7A5\uAD70\uBA74 DT\uC810\uAE4C\uC9C0 47 km",h:"\uC138\uC885\uB85C\uC640 \uACE0\uC18D\uB3C4\uB85C\uB97C \uC9C0\uB098 \uB300\uC885\uB85C\uAE4C\uC9C0 42 km"},w:[["\uCC98\uC74C\uBD80\uD130",0],["\uACBD\uBD80\uACE0\uC18D\uB3C4\uB85C",9300],["\uD638\uB0A8\uACE0\uC18D\uB3C4\uB85C\uC9C0\uC120",15300],["\uC11C\uC0B0\uC601\uB355\uACE0\uC18D\uB3C4\uB85C",23400],["\uC7A5\uAE30\uB85C",43600]],h:[["\uCC98\uC74C\uBD80\uD130",0],["\uC11C\uC0B0\uC601\uB355\uACE0\uC18D\uB3C4\uB85C",13400],["\uD638\uB0A8\uACE0\uC18D\uB3C4\uB85C\uC9C0\uC120",20500],["\uACBD\uBD80\uACE0\uC18D\uB3C4\uB85C",28200],["\uB300\uC804 \uC2DC\uB0B4",34100]]}},Ud={coast:"\uC624\uB978\uCABD\uC73C\uB85C \uBC14\uB2E4\uAC00 \uB530\uB77C\uC624\uB294 \uAD7D\uC787\uAE38",pass:"\uB2E8\uD48D \uB4E0 \uC0B0\uC744 \uC624\uB974\uB0B4\uB9AC\uB294 \uD5E4\uC5B4\uD540",highway:"\uC138 \uCC28\uB85C\uB97C \uC2DC\uC6D0\uD558\uAC8C \uB2EC\uB9AC\uB294 \uAE38",city:"\uC2E0\uD638\uB4F1\uACFC \uAC04\uD310\uC774 \uC774\uC5B4\uC9C0\uB294 \uD070\uAE38",forest:"\uB098\uBB34 \uC0AC\uC774\uB85C \uB09C \uD759\uAE38",desert:"\uBD89\uC740 \uBC14\uC704\uC640 \uC120\uC778\uC7A5 \uC0AC\uC774\uC758 \uACE7\uC740 \uAE38",snow:"\uB208 \uB36E\uC778 \uC0B0\uC744 \uB118\uB294 \uAE38",bridge:"\uBC14\uB2E4 \uD55C\uAC00\uC6B4\uB370\uB97C \uAC74\uB108\uB294 \uC0AC\uC7A5\uAD50",blossom:"\uBC9A\uAF43 \uC78E\uC774 \uB0A0\uB9AC\uB294 \uC2DC\uACE8\uAE38",express:"\uBE4C\uB529 \uC232 \uC0AC\uC774\uB97C \uC9C0\uB098\uB294 \uB3C4\uC2DC\uACE0\uC18D\uB3C4\uB85C",field:"\uB3CC\uB2F4\uACFC \uB178\uB780 \uAF43\uBC2D, \uBA40\uB9AC \uBC14\uB2E4",track:"\uAC00\uC18D, \uAE09\uC81C\uB3D9, \uACE0\uAE54 \uD53C\uD558\uAE30\uB97C \uC7AC\uB294 \uACF3"},Ks=["trip1","trip2","coast","desert","snow","bridge","blossom","express","field","pass","highway","city","forest","track"],jc=()=>Do[W.road],Qc=(s=W.road)=>Do[s]?Do[s].name[W.way]:rn[s].name,nr=()=>Se.find(s=>s.id===W.car),ko=(s=nr())=>W.color[s.id]||s.colors[0],js=s=>{let t=Math.floor(s/60),e=s-t*60;return t?`${t}\uBD84 ${e.toFixed(1).padStart(4,"0")}\uCD08`:`${e.toFixed(1)}\uCD08`},qc=s=>[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)),dl=s=>{let t=s.map(e=>(e/=255,e<=.04045?e/12.92:((e+.055)/1.055)**2.4));return t[0]*.2126+t[1]*.7152+t[2]*.0722},Nd=(s,t)=>{let e=dl(s),n=dl(t);return(Math.max(e,n)+.05)/(Math.min(e,n)+.05)};function Bd(s,t){let e=qc(s),n=qc(t),i=dl(e)>.2?0:255;for(let r=0;r<24&&Nd(e,n)<7;r++)n=n.map(o=>Math.round(o+(i-o)*.12));return`rgb(${n})`}function yl(s){let t=document.documentElement.style;t.setProperty("--wall",s.wall),t.setProperty("--ink",s.ink),t.setProperty("--on",Bd(s.ink,s.wall)),$("meta[name=theme-color]").content=s.wall}var ce,Rn=null,oe,st,Yt=new Co,Zt="boot",an=0,Je=0,on=1,ke=!1,ir=0;Yt.vol=W.vol;Yt.on=W.snd;function zd(){let s=Math.min(devicePixelRatio||1,2),t=ei?7e5:W.pic==="high"?cn?24e5:5e6:cn?13e5:26e5;return Math.min(s,Math.sqrt(t/Math.max(1,an*Je)))*(W.pic==="low"?.68:W.pic==="high"?1:on)}function Cn(){if(an=innerWidth,Je=innerHeight,!ce)return;ce.setPixelRatio(Zt==="garage"||Zt==="boot"?Math.min(devicePixelRatio||1,2,Math.sqrt((ei?8e5:cn?17e5:4e6)/(an*Je))):zd()),ce.setSize(an,Je,!1);let s=$("#panel").offsetHeight||260;(Zt==="garage"||Zt==="boot")&&(document.documentElement.style.setProperty("--ph",s+"px"),oe&&oe.size(an,Je,s)),Rn&&Rn.size(),st&&st.size(an,Je)}function vl(){return ei||W.pic==="low"||W.pic==="auto"&&on<.7?1:2}var _e={n:0,t:0,calm:0,tries:0,last:0,stop:!1};function Od(s){if(W.pic!=="auto"||!ke||document.hidden||s>.2||(_e.n++,_e.t+=s,_e.n<40))return;let t=_e.t/_e.n*1e3;if(_e.n=_e.t=0,!_e.stop)if(t>20.5&&on>.5){if(_e.tries>=2&&t>_e.last*.95){on=1,_e.stop=!0,st.setQ(vl()),Cn();return}_e.last=t,_e.tries++,on=Math.max(.5,on*(t>30?.76:.88)),_e.calm=0,on<.8&&st.q>1&&st.setQ(1),Cn()}else t<17.8&&(_e.tries=0,on<1&&++_e.calm>16&&(_e.calm=-30,on=Math.min(1,on*1.06),Cn()))}function Fo(s){Zt=s,ti.dataset.screen=s;for(let t of["garage","road","load","hud"])$("#"+t).hidden=t!==s;document.title="\uC6B4\uC804\uC11D";for(let t of Ie("dialog"))t.open&&t.close();$("#gl").style.visibility=s==="road"||s==="load"?"hidden":"",s!=="hud"&&(ke=!1,Yt.quiet(!0),er(!1)),s==="garage"&&(ce.toneMappingExposure=1,ce.shadowMap.autoUpdate=!0),Cn()}var Uo=0;function Qs(){Uo<1&&(Uo=1,history.pushState({d:1},""))}addEventListener("popstate",()=>{Uo=0;let s=$("dialog[open]");if(s&&Zt!=="hud"){s.close(),Zt!=="garage"&&Qs();return}Zt==="hud"?(Qs(),$("#settings").open?$("#settings").close():ke?he.back():he.resume()):Zt==="load"?Qs():Zt==="road"&&rr()});function rr(s=0){let t=nr();yl(t),Fo("garage"),$("#kind").textContent=t.kind,$("#say").textContent=t.say;let e=bo[t.id];$("#spec").innerHTML=[["\uB9C8\uB825",Math.round(e.P*1.3596)],["0\uC5D0\uC11C 100",Ld[t.id].toFixed(1)+"\uCD08"],["\uAD6C\uB3D9",e.a>.9?"\uD6C4\uB95C":"\uC0AC\uB95C"],["\uBB34\uAC8C",e.m.toLocaleString()+" kg"]].map(([o,a])=>`<div><dt>${o}</dt><dd>${a}</dd></div>`).join(""),Ie("#names button").forEach(o=>o.setAttribute("aria-current",o.dataset.id===t.id));let n=$("#names [aria-current=true]"),i=$("#names");i.scrollTo({left:n.offsetLeft-i.clientWidth/2+n.offsetWidth/2,behavior:s?"smooth":"auto"}),$("#colors").replaceChildren(...t.colors.map((o,a)=>{let c=document.createElement("button");return c.style.setProperty("--c",o),c.innerHTML="<i></i>",c.setAttribute("aria-label",`${a+1}\uBC88\uC9F8 \uC0C9`),c.setAttribute("aria-pressed",o===ko()),c.onclick=()=>{W.color[t.id]=o,Te(),oe.paint(o),Ie("#colors button").forEach(l=>l.setAttribute("aria-pressed",l===c))},c})),oe.show(t,ko(),s),Cn()}function th(s,t){let e=Se.findIndex(i=>i.id===W.car),n=Se.findIndex(i=>i.id===s);W.car=s,Te(),rr(t||Math.sign(n-e)||1)}var No=s=>{let t=Se.findIndex(e=>e.id===W.car);th(Se[(t+s+Se.length)%Se.length].id,s)};{let s=$("#stage"),t=null;s.addEventListener("pointerdown",n=>{n.target.closest("button")||(t={x:n.clientX,y:n.clientY,a:oe.yawT,l:oe.lift},s.setPointerCapture(n.pointerId))}),s.addEventListener("pointermove",n=>{t&&(oe.yawT=t.a+(n.clientX-t.x)*.0085,oe.lift=O(t.l+(n.clientY-t.y)*.006,-.7,2.2))});let e=()=>{t=null};s.addEventListener("pointerup",e),s.addEventListener("pointercancel",e)}var Hd={dawn:"#ffb59a",day:"#ffd34d",dusk:"#ff9d57",night:"#9db8ff"},Io=0;function Vd(){let s=`./road/${W.road}-${W.time}.webp`,t=Ie("#photo img"),e=t[Io],n=t[1-Io];e.getAttribute("src")!==s&&(n.onload=()=>{n.getAttribute("src")===`./road/${W.road}-${W.time}.webp`&&(n.classList.add("show"),e.classList.remove("show"),Io=1-Io)},n.src=s,n.complete&&n.naturalWidth&&n.onload())}function wi(s){let t=jc(),e=W.road==="track";Ie("#roads button").forEach(o=>o.setAttribute("aria-current",o.dataset.id===W.road));let n=$("#roads [aria-current=true]"),i=$("#roads");if(n&&i.scrollTo({left:n.offsetLeft-i.clientWidth/2+n.offsetWidth/2,top:n.offsetTop-i.clientHeight/2+n.offsetHeight/2,behavior:s?"auto":"smooth"}),$("#roadName").textContent=Qc(),$("#roadSay").textContent=t?t.say[W.way]:Ud[W.road],$("#ways").hidden=$("#froms").hidden=!t,$("#modes").hidden=!!t||e,t){let o=t[W.way],a=W.road+W.way;W.from[a]<o.length||(W.from[a]=0),$("#froms").replaceChildren(...o.map(([c],l)=>{let h=document.createElement("button");return h.textContent=c,h.setAttribute("aria-pressed",l===W.from[a]),h.onclick=()=>{W.from[a]=l,Te(),Ie("#froms button").forEach(u=>u.setAttribute("aria-pressed",u===h))},h}))}for(let[o,a]of[["times","time"],["weas","wea"],["modes","mode"],["ways","way"]])Ie(`#${o} button`).forEach(c=>c.setAttribute("aria-pressed",c.dataset.id===W[a]));$("#road").style.setProperty("--pick",Hd[W.time]);let r=W.best[`${W.mode}.${W.road}`];$("#best").textContent=t||e?"":W.mode==="time"?`3 km\uB97C \uB2EC\uB9BD\uB2C8\uB2E4.${r?` \uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D ${js(r.v)}, ${Bo(r.car)}`:""}`:W.mode==="coffee"?`2.4 km\uB97C \uCEE4\uD53C\uB97C \uB4E4\uACE0 \uAC11\uB2C8\uB2E4.${r?` \uAC00\uC7A5 \uB9CE\uC774 \uB0A8\uAE34 \uAE30\uB85D ${r.v}%, ${Bo(r.car)}`:""}`:"",Vd()}var eh=s=>{W.road=Ks[(Ks.indexOf(W.road)+s+Ks.length)%Ks.length],Te(),wi()};{let s=null,t=$("#photo");t.addEventListener("pointerdown",e=>{s=e.clientX}),t.addEventListener("pointerup",e=>{if(s===null)return;let n=e.clientX-s;s=null,Math.abs(n)>40&&eh(n<0?1:-1)})}var Bo=s=>(Se.find(t=>t.id===s)||{}).name||"";function zo(){Qs(),Fo("road"),wi(!0)}var hl={};async function Wd(s){if(!hl[s]){let t=await fetch(`./map/${s}.json?v=1`);if(!t.ok)throw new Error(t.status);hl[s]=await t.json()}return hl[s]}function Gd(s){let t=$("#best");t.textContent=s}async function pl(s){Qs();let t=nr();yl(t),$("#loadName").textContent=t.name;let e=$("#loadBar");e.style.transform="scaleX(.02)",Fo("load"),ln.busy(1),oe.trim(),Yt.start(),Yt.set(W.snd),Yt.quiet(!0),await new Promise(r=>setTimeout(r,60)),st||(st=new Ao(ce,Yt,{touch:cn,lite:ei}),st.post=Rn,st.onDone=$d,st.onNote=sr),st.setQ(vl()),st.size(an,Je);let n=jc(),i={road:W.road,time:W.time,wea:W.wea,mode:W.mode};if(n){try{i.map=await Wd(W.way+W.road.slice(-1))}catch{zo(),Gd("\uAE38 \uC790\uB8CC\uB97C \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");return}i.road="real",i.mode="free",i.from=n[W.way][W.from[W.road+W.way]||0][1]}await st.load(t,ko(),i,r=>{e.style.transform=`scaleX(${r})`}),st.km=1200+Se.indexOf(t)*3711+(W.km[t.id]||0),st.view=W.view,st.fov=W.fov,Yt.car(t),ir=performance.now(),Fo("hud"),Xd(),ke=!0,setTimeout(()=>ln.busy(0),4e3),Yt.quiet(!1),Yt.set(W.snd),er(!0),W.seen<2&&Zd()}function Xd(){Mt.clear(),$("#count").textContent="",$("#tip").hidden=!0,$("#back").hidden=!0,$("#stat").hidden=st.mode==="free"&&!st.world.road.map,$("#turn").hidden=!0,Mt.rev=!1,sh(),Oo(),$("[data-act=auto]").hidden=st.mode==="test",tr=0,ml="",Si(!1),ih(),nh()}function nh(){$("#arrows").hidden=W.steer!=="button"}function ih(){$("#speed").hidden=st.view==="seat"}function Si(s){st&&(st.auto=s,$("[data-act=auto]").setAttribute("aria-pressed",s))}var Yc=0,Lo=0;function sh(){$("#gear").classList.toggle("r",!!Mt.rev)}function Oo(){Lo=st.blink;let s=Ie("#blinks button");s[0].classList.toggle("on",Lo===-1),s[1].classList.toggle("on",Lo===1)}var tr=0,ml="";function sr(s,t=2.6){$("#tip").textContent=s,$("#tip").hidden=!1,tr=t}var qd={1:"\uB05D\uAE4C\uC9C0 \uBC1F\uC544 100\uAE4C\uC9C0",2:"\uBE0C\uB808\uC774\uD06C\uB97C \uB05D\uAE4C\uC9C0",3:"\uACE0\uAE54 \uC0AC\uC774\uB97C \uBC88\uAC08\uC544 \uC9C0\uB098\uAE30"},Zc=0;function Yd(s){let t=st,e=t.run;tr>0&&(tr-=s,tr<=0&&($("#tip").hidden=!0));let n=e.state==="count"&&e.wait>=0?String(e.n):e.state==="go"&&t.mode!=="free"&&(e.time||0)<.7&&!(t.mode==="test"&&e.stage>1)?"\uCD9C\uBC1C":"";if(n!==ml&&(ml=n,$("#count").innerHTML=n?`<span>${n}</span>`:""),t.mode==="time"||t.mode==="coffee"){let i=t.cup?Math.round(t.cup.userData.fill*100):0;An($("#stat b"),t.mode==="time"?(e.time||0).toFixed(1):`\uCEE4\uD53C ${i}%`),An($("#stat span"),t.mode==="time"?"":(e.time||0).toFixed(0)+"\uCD08"),$("#stat s").style.transform=`scaleX(${e.prog||0})`,$("#stat i").hidden=!1}if(t.mode==="test"){$("#stat i").hidden=!0;let i=e.stage||0;An($("#stat b"),i===2?e.b0!=null?`${(t.c.dist-e.b0).toFixed(1)} m`:"":i?`${(e.time||0).toFixed(2)}`:""),An($("#stat span"),qd[i]||""),i!==Zc&&(Zc=i,i===2&&sr(`0\uC5D0\uC11C 100\uAE4C\uC9C0 ${e.res.acc.toFixed(2)}\uCD08`,2.2),i===3&&sr(`\uBA48\uCD94\uB294 \uB370 ${e.res.brk.toFixed(1)} m`,2.6))}if(t.world.road.map){let i=e.left??0;if(An($("#stat b"),`${(i/1e3).toFixed(1)} km`),An($("#stat span"),t.world.road.name(t.s)),$("#stat i").hidden=!1,$("#stat s").style.transform=`scaleX(${e.prog||0})`,(Yc=(Yc+1)%12)===0){let r=t.world.road.next(t.s),o=!!r&&r.m<700;$("#turn").hidden=!o,o&&(An($("#turn b"),r.m>40?`${Math.round(r.m/10)*10} m`:"\uC9C0\uAE08"),An($("#turn span"),r.name),$("#turn").dataset.dir=r.dir)}}t.blink!==Lo&&Oo(),$("#back").hidden=!(t.stuck>2.2&&e.state!=="done"),t.view!=="seat"&&An($("#speed b"),String(Math.round(Math.abs(t.c.vx*3.6)))),ls+=s,ti.classList.toggle("idle",ls>4)}var An=(s,t)=>{s.textContent!==t&&(s.textContent=t)},ls=0;function Zd(){W.seen++,Te();let s=$("#hint");s.innerHTML=In?'<p class="h3">\uD654\uC0B4\uD45C\uB098 WASD\uB85C \uC6B4\uC804, C \uBCF4\uB294 \uC790\uB9AC, P \uB9E1\uAE30\uAE30, H \uACBD\uC801</p>':`<p class="h1">${{drag:"\uC774\uCABD\uC744 \uC606\uC73C\uB85C \uBC00\uBA74 \uD578\uB4E4",tilt:"\uD734\uB300\uD3F0\uC744 \uAE30\uC6B8\uC774\uBA74 \uD578\uB4E4",button:"\uD654\uC0B4\uD45C\uB85C \uD578\uB4E4"}[W.steer]}</p><p class="h2">\uAC00\uC18D</p>`,!In&&W.steer==="button"&&($(".h1",s).style.bottom="calc(var(--b) + 116px)"),s.hidden=!1,s.style.opacity=1,setTimeout(()=>{s.style.opacity=0,setTimeout(()=>{s.hidden=!0},500)},5200)}function $d(s){let t=st,e=t.spec,n=t.mode;W.km[e.id]=(W.km[e.id]||0)+t.c.dist/1e3;let i="",r="",o=`${n}.${W.road}`,a=W.best[o];if(s.trip)i="\uB3C4\uCC29",r=`<div class="big">${js(s.time)}</div><p>${Qc()}, ${s.km.toFixed(1)} km</p><p>${e.name}, \uD3C9\uADE0 ${Math.round(s.km/Math.max(s.time,1)*3600)} km/h${s.hits?`, \uBD80\uB52A\uD798 ${s.hits}\uBC88`:""}</p>`;else if(n==="time"){let c=!a||s.time<a.v;c&&(W.best[o]={v:Math.round(s.time*10)/10,car:e.id}),i=c?"\uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D":"\uB3C4\uCC29",r=`<div class="big">${js(s.time)}</div><p>${rn[W.road].name} 3 km, ${e.name}</p>${c?"":`<p>\uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D\uC740 ${js(a.v)}, ${Bo(a.car)}</p>`}<p>\uAC00\uC7A5 \uBE68\uB790\uC744 \uB54C ${Math.round(t.run.top)} km/h${s.hits?`, \uBD80\uB52A\uD798 ${s.hits}\uBC88`:""}</p>`}else if(n==="coffee"){let c=Math.round((s.cup||0)*100),l=c>0&&(!a||c>a.v);l&&(W.best[o]={v:c,car:e.id}),i=c<=2?"\uBE48 \uCEF5":c>97?"\uD55C \uBC29\uC6B8\uB3C4":"\uB3C4\uCC29",r=`<div class="big">${c}%</div><p>${c<=2?"\uCEE4\uD53C\uB97C \uB2E4 \uC3DF\uC558\uC5B4\uC694. \uAD7D\uC774 \uC55E\uC5D0\uC11C \uBBF8\uB9AC \uB2A6\uCDB0 \uBCF4\uC138\uC694.":c>97?"\uAC70\uC758 \uADF8\uB300\uB85C \uB4E4\uACE0 \uC654\uC5B4\uC694.":"\uB0A8\uC558\uC5B4\uC694. \uCD9C\uBC1C\uACFC \uBA48\uCDA4\uC774 \uBD80\uB4DC\uB7EC\uC6B8\uC218\uB85D \uB35C \uC3DF\uC544\uC694."}</p><p>${rn[W.road].name}, ${e.name}, ${js(s.time)}</p>${a&&!l?`<p>\uAC00\uC7A5 \uB9CE\uC774 \uB0A8\uAE34 \uAE30\uB85D\uC740 ${a.v}%, ${Bo(a.car)}</p>`:""}`}else{let c=W.lab[e.id]=W.lab[e.id]||{};for(let h of["acc","brk","sla"])(c[h]===void 0||s[h]<c[h])&&(c[h]=Math.round(s[h]*100)/100);i=`${e.name} \uC2DC\uD5D8 \uACB0\uACFC`;let l=Se.filter(h=>W.lab[h.id]).map(h=>{let u=h.id===e.id?s:W.lab[h.id];return[h,u]}).sort((h,u)=>h[1].acc-u[1].acc);r=`<div class="wrap"><table><tr><th></th><th>0\uC5D0\uC11C 100</th><th>\uAE09\uC81C\uB3D9</th><th>\uACE0\uAE54</th></tr>${l.map(([h,u])=>`<tr class="${h.id===e.id?"me":""}"><td>${h.name}</td><td>${u.acc.toFixed(2)}\uCD08</td><td>${u.brk.toFixed(1)} m</td><td>${u.sla.toFixed(1)}\uCD08</td></tr>`).join("")}</table></div>${s.miss?`<p>\uACE0\uAE54\uC744 ${s.miss}\uBC88 \uB193\uCE58\uAC70\uB098 \uAC74\uB4DC\uB824 1\uCD08\uC529 \uB354\uD588\uC5B4\uC694.</p>`:""}${l.length<2?"<p>\uB2E4\uB978 \uCC28\uB85C\uB3C4 \uC7AC\uBA74 \uC5EC\uAE30\uC5D0\uC11C \uACAC\uC904 \uC218 \uC788\uC5B4\uC694.</p>":""}`}Te(),$("#result h2").textContent=i,$("#result .body").innerHTML=r,setTimeout(()=>{Zt==="hud"&&st.run.state==="done"&&($("#result").showModal(),Mt.clear())},n==="coffee"&&!s.cup?900:1500)}var Jd=[["steer","\uD734\uB300\uD3F0 \uD578\uB4E4",[["drag","\uBC00\uAE30"],["tilt","\uAE30\uC6B8\uC774\uAE30"],["button","\uB2E8\uCD94"]]],["help","\uC6B4\uC804 \uB3C4\uC6C0",[["true","\uCF1C\uAE30"],["false","\uB044\uAE30"]]],["fov","\uC2DC\uC57C",[["0.88","\uC881\uAC8C"],["1","\uBCF4\uD1B5"],["1.12","\uB113\uAC8C"]]],["pic","\uADF8\uB9BC",[["low","\uAC00\uBCCD\uAC8C"],["auto","\uC790\uB3D9"],["high","\uC120\uBA85\uD558\uAC8C"]]]];function Kd(){let s=$("#settings .body");s.innerHTML=Jd.filter(t=>t[0]!=="steer"||cn).map(([t,e,n])=>`<div class="set"><b>${e}</b><div class="seg" role="group" aria-label="${e}">${n.map(([i,r])=>`<button class="sg" data-k="${t}" data-v="${i}" aria-pressed="${String(W[t])===i}">${r}</button>`).join("")}</div></div>`).join("")+`<div class="set"><b>\uC18C\uB9AC \uD06C\uAE30</b><input type="range" min="0" max="1" step="0.05" value="${W.snd?W.vol:0}" aria-label="\uC18C\uB9AC \uD06C\uAE30"></div><div class="set"><b>\uC870\uC791</b><dl class="how">${(cn?[["\uD578\uB4E4 \uB450\uB4DC\uB9AC\uAE30","\uACBD\uC801"],["\uD654\uBA74 \uC704\uCABD \uBC00\uAE30","\uB458\uB7EC\uBCF4\uAE30"],["D, R","\uC55E\uC73C\uB85C, \uB4A4\uB85C"],["\uB9E1\uAE30\uAE30","\uC54C\uC544\uC11C \uC6B4\uC804, \uD654\uBA74\uB9CC \uAC10\uC0C1"]]:[["\uD654\uC0B4\uD45C, WASD","\uC6B4\uC804"],["\uC2A4\uD398\uC774\uC2A4","\uBE0C\uB808\uC774\uD06C"],["\uB9C8\uC6B0\uC2A4\uB85C \uB04C\uAE30","\uB458\uB7EC\uBCF4\uAE30"],["C","\uBCF4\uB294 \uC790\uB9AC"],["P","\uB9E1\uAE30\uAE30"],["H","\uACBD\uC801"],["Q, E","\uAE5C\uBE61\uC774"],["R","\uAE38\uB85C \uB3CC\uC544\uAC00\uAE30"],["Esc","\uBA48\uCDA4"]]).map(([t,e])=>`<dt>${t}</dt><dd>${e}</dd>`).join("")}</dl></div><p class="src">\uCD9C\uD1F4\uADFC\uAE38\uC758 \uAE38\uACFC \uAC74\uBB3C \uC790\uB9AC\uB294 \uACF5\uAC1C \uC9C0\uB3C4\uC5D0\uC11C \uAC00\uC838\uC654\uC5B4\uC694.<br>\xA9 OpenStreetMap contributors, Overture Maps Foundation</p><button class="end" data-act="quit">\uAC8C\uC784 \uB05D\uB0B4\uAE30</button>`,s.onclick=async t=>{let e=t.target.closest(".sg");if(!e)return;let n=e.dataset.k,i=e.dataset.v;if(n==="steer"&&i==="tilt"&&!await xl()){sr("\uAE30\uC6B8\uAE30\uB97C \uC4F8 \uC218 \uC5C6\uC5B4\uC694");return}W[n]=n==="fov"?+i:n==="help"?i==="true":i,Te(),Ie(".sg",e.parentNode).forEach(r=>r.setAttribute("aria-pressed",r===e)),n==="fov"&&st&&(st.fov=W.fov),n==="pic"&&(on=1,st&&st.setQ(vl()),Cn(),Zt==="hud"&&st.render()),n==="steer"&&(nh(),Mt.zero=null)},$("input",s).oninput=t=>{W.vol=+t.target.value,W.snd=W.vol>0,Yt.vol=W.vol,(ke||Zt==="garage")&&Yt.set(W.snd),_l(),Te()},$("#settings").showModal(),$("#settings").scrollTop=0}var _l=()=>ti.classList.toggle("mute",!W.snd),In=!cn,Qn={},Mt={gas:0,brk:0,left:0,right:0,st:0,drag:null,look:null,tilt:0,zero:null,clear(){this.gas=this.brk=this.left=this.right=this.st=0,this.drag=this.look=null;for(let s in Qn)Qn[s]=0;Ie(".down").forEach(s=>s.classList.remove("down")),st&&(st.look.tx=st.look.ty=0)}};ti.classList.toggle("keys",In);var gl=s=>{In!==s&&(In=s,ti.classList.toggle("keys",s))};async function xl(){try{return typeof DeviceOrientationEvent>"u"||DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=="granted"?!1:(Mt.tiltOn||(Mt.tiltOn=1,addEventListener("deviceorientation",s=>{if(s.beta===null)return;let t=(screen.orientation&&screen.orientation.angle)??window.orientation??0;Mt.tilt=t===90?s.beta:t===270||t===-90?-s.beta:t===180?-s.gamma:s.gamma})),!0)}catch{return!1}}{let s=$("#pad");s.addEventListener("pointerdown",e=>{ls=0;let n=e.pointerType!=="mouse";n&&gl(!1),s.setPointerCapture(e.pointerId);let i={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),m:0};n&&W.steer==="drag"&&e.clientY>Je*.42&&!Mt.drag?Mt.drag=i:Mt.look||(Mt.look=i)}),s.addEventListener("pointermove",e=>{let n=Mt.drag,i=Mt.look;if(n&&n.id===e.pointerId){let r=O(an*.2,70,150),o=(e.clientX-n.x)/r;Math.abs(o)>1&&(n.x=e.clientX-Math.sign(o)*r,o=Math.sign(o)),n.m=Math.max(n.m,Math.abs(e.clientX-n.x)),n.v=Math.sign(o)*Math.pow(Math.abs(o),1.35),st.auto&&Math.abs(o)>.3&&Si(!1)}else i&&i.id===e.pointerId&&(i.m=Math.max(i.m,Math.hypot(e.clientX-i.x,e.clientY-i.y)),i.m>6&&(st.look.tx=O((e.clientX-i.x)/Math.min(an,900)*(In?3.2:-3.4),-2.5,2.5),st.look.ty=O((i.y-e.clientY)/Je*(In?1.2:-1.2),-.7,.45)))});let t=e=>{for(let n of["drag","look"]){let i=Mt[n];i&&i.id===e.pointerId&&(e.type==="pointerup"&&i.m<9&&performance.now()-i.t<280&&i.y>Je*.5&&Yt.hit("horn"),Mt[n]=null,n==="look"&&(st.look.tx=st.look.ty=0))}};s.addEventListener("pointerup",t),s.addEventListener("pointercancel",t);for(let e of Ie("[data-hold]")){let n=e.dataset.hold,i=o=>{o.preventDefault(),ls=0,gl(o.pointerType==="mouse"&&!cn);try{e.setPointerCapture(o.pointerId)}catch{}Mt[n]=1,e.classList.add("down"),st.auto&&Si(!1)},r=()=>{Mt[n]=0,e.classList.remove("down")};e.addEventListener("pointerdown",i),e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("lostpointercapture",r),e.addEventListener("contextmenu",o=>o.preventDefault())}document.addEventListener("gesturestart",e=>e.preventDefault()),document.addEventListener("dblclick",e=>e.preventDefault()),document.addEventListener("contextmenu",e=>e.preventDefault())}var Ho={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",Space:"d"};addEventListener("keydown",s=>{if(s.ctrlKey||s.metaKey||s.altKey)return;let t=s.code;if($("dialog[open]")){(t==="Escape"||t==="KeyP"&&$("#pause").open)&&(s.preventDefault(),$("#settings").open?$("#settings").close():$("#quit").open?$("#quit").close():$("#pause").open&&he.resume());return}if(Zt==="garage"){t==="ArrowLeft"?No(-1):t==="ArrowRight"?No(1):t==="Enter"&&s.target===ti&&zo();return}if(Zt==="road"){t==="Escape"?rr():/^Arrow/.test(t)?(eh(t==="ArrowDown"||t==="ArrowRight"?1:-1),s.preventDefault()):t==="Enter"&&s.target===ti&&pl();return}if(Zt==="hud"){if(ls=0,gl(!0),Ho[t]){s.preventDefault(),t==="Space"&&document.activeElement!==ti&&document.activeElement.blur(),Qn[Ho[t]]=1,st.auto&&!s.repeat&&Si(!1);return}s.repeat||(t==="KeyC"?he.view():t==="KeyP"?he.auto():t==="KeyH"?Yt.hit("horn"):t==="KeyR"?he.rescue():t==="Escape"?(s.preventDefault(),he.pause()):t==="KeyQ"?st.blink=st.blink===-1?0:-1:t==="KeyE"?st.blink=st.blink===1?0:1:t==="KeyM"&&he.sound())}});addEventListener("keyup",s=>{Ho[s.code]&&(Qn[Ho[s.code]]=0)});addEventListener("blur",()=>{Zt==="hud"&&Mt.clear()});var $c=[];function rh(){let s=navigator.getGamepads&&[...navigator.getGamepads()].find(r=>r&&r.mapping==="standard");if(!s)return null;let t=s.buttons.map(r=>r.pressed),e=r=>t[r]&&!$c[r];Zt==="hud"&&(e(3)&&he.view(),e(2)&&he.auto(),e(1)&&Yt.hit("horn"),e(9)&&(ke?he.pause():he.resume())),$c=t;let n=s.axes[0],i=Math.abs(s.axes[2])>.15?s.axes[2]:0;return{st:Math.abs(n)>.08?Math.sign(n)*Math.pow((Math.abs(n)-.08)/.92,1.5):0,gas:s.buttons[7].value,brk:s.buttons[6].value,look:i}}function jd(s){let t=st.inp,e=rh(),n=0,i=1;if(Mt.drag)n=Mt.drag.v||0;else if(W.steer==="tilt"&&Mt.tiltOn&&!In){let a=Math.abs(Mt.tilt)<60?Mt.tilt:0;n=Math.abs(a)<1.5?0:O((a-Math.sign(a)*1.5)/24,-1,1),n=Math.sign(n)*Math.pow(Math.abs(n),1.2)}let r=(Qn.r||Mt.right?1:0)-(Qn.l||Mt.left?1:0);if(Mt.kx=Vt(Mt.kx||0,r,r?r*(Mt.kx||0)<0?9:4:10,s),(r||Math.abs(Mt.kx)>.02)&&(n=Mt.kx,i=1),e&&Math.abs(e.st)>.01&&(n=e.st),t.steer=n,t.analog=i,t.thr=Math.max(Qn.u||0,Mt.gas,e?e.gas:0),t.brk=Math.max(Qn.d||0,Mt.brk,e?e.brk:0),Mt.rev&&!In){let a=t.thr;t.thr=t.brk,t.brk=a,a>0&&st.c.vx<.6&&(st.cs=1)}let o=t.steer*st.blink;st.blink&&!st.auto&&(o>.4?Mt.turned=1:Mt.turned&&Math.abs(t.steer)<.08&&(st.blink=0,Mt.turned=0)),t.assist=W.help?1:0,t.help=W.help?1:0,e&&e.look?st.look.tx=e.look*2:e&&e.look===0&&Mt.gpL&&(st.look.tx=0),Mt.gpL=e&&e.look,st.auto&&e&&(e.gas>.2||e.brk>.2||Math.abs(e.st)>.3)&&Si(!1)}var oh=0;function Jc(){if(Dd)try{let s=parent.document.querySelector(".app-frame-back");if(s)return s.click(),!0}catch{}return!kd&&document.referrer&&history.length>1?(history.go(Uo?-2:-1),!0):!1}var he={back(){st&&st.mode==="free"&&!st.world.road.map?he.roads():he.pause()},leave(){Jc()||he.quit()},quit(){ke&&he.pause();for(let s of Ie("dialog[open]"))s.id!=="pause"&&s.close();$("#quit").showModal()},stay(){$("#quit").close()},bye(){for(let s of Ie("dialog[open]"))s.close();if(Zt==="hud"&&ul(),ke=!1,Yt.quiet(!0),er(!1),!Jc()){Vo=!0;try{window.close()}catch{}$("#bye").hidden=!1}},reopen:()=>location.reload(),gear(){Mt.rev=!Mt.rev,sh(),st.auto&&Si(!1)},bl(){st.blink=st.blink===-1?0:-1,Oo()},br(){st.blink=st.blink===1?0:1,Oo()},prev:()=>No(-1),next:()=>No(1),road:zo,roads:()=>{st&&ul(),zo()},garage:()=>{Zt==="hud"&&ul(),rr()},start:()=>pl(),again:()=>pl(!0),sound(){W.snd=!W.snd,W.snd&&W.vol<.05&&(W.vol=Yt.vol=.9),Yt.start(),Yt.set(W.snd),ke||Yt.quiet(!0),_l(),Te()},settings:Kd,close:()=>$("#settings").close(),pause(){Zt!=="hud"||!ke||st.run.state==="done"||(ke=!1,oh=performance.now(),Yt.quiet(!0),Mt.clear(),er(!1),$("#pause").showModal())},resume(){$("#pause").open&&$("#pause").close(),Zt==="hud"&&(Yt.start(),Yt.quiet(!1),ir=performance.now(),ke=!0,er(!0))},view(){st.view=W.view=Ro[(Ro.indexOf(st.view)+1)%Ro.length],Te(),ih()},auto(){if(st.mode==="test"){sr("\uC2DC\uD5D8\uC7A5\uC5D0\uC11C\uB294 \uC9C1\uC811 \uC6B4\uC804\uD574\uC694");return}Si(!st.auto)},rescue(){st.rescue(),$("#back").hidden=!0}};function ul(){st&&st.c&&st.run&&st.run.state!=="done"&&(W.km[st.spec.id]=(W.km[st.spec.id]||0)+st.c.dist/1e3,Te())}document.addEventListener("click",s=>{let t=s.target.closest("[data-act]");t&&(ls=0,he[t.dataset.act](),Zt==="hud"&&s.detail&&t.blur())});$("#pause").addEventListener("cancel",s=>{s.preventDefault(),performance.now()-oh>300&&he.resume()});$("#result").addEventListener("cancel",s=>s.preventDefault());for(let s of Ie("dialog"))s.addEventListener("pointerdown",t=>{if(t.target!==s||s.id==="result")return;let e=s.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&(s.id==="pause"?he.resume():s.close())});document.addEventListener("visibilitychange",()=>{document.hidden&&(he.pause(),Yt.quiet(!0))});var jn=null;async function er(s){try{s&&navigator.wakeLock&&!jn?(jn=await navigator.wakeLock.request("screen"),jn.addEventListener("release",()=>{jn=null})):!s&&jn&&(jn.release(),jn=null)}catch{jn=null}}var Vo=!1;function Qd(s){if(s.preventDefault(),Vo)return;Vo=!0,ke=!1,Yt.quiet(!0),document.hidden||ln.lower();let t=()=>{ln.again()||ln.fail("3D \uD654\uBA74\uC774 \uB04A\uACBC\uC5B4\uC694.<br>\uBE0C\uB77C\uC6B0\uC800\uB97C \uC644\uC804\uD788 \uB2EB\uC558\uB2E4\uAC00 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.","\uADF8\uB798\uD53D \uB04A\uAE40")};document.hidden?document.addEventListener("visibilitychange",()=>setTimeout(t,300),{once:!0}):setTimeout(t,600)}function ah(){if(!Rn)return ce.render(oe.scene,oe.cam);Rn.begin(),ce.render(oe.scene,oe.cam),Rn.end({bloom:.22,vig:.16,con:.1,sat:1.04,sharp:.25,sh:[1,1,1],hi:[1,1,1]})}function lh(s){if(Vo)return;requestAnimationFrame(lh);let t=Math.min((s-ir)/1e3,.3);if(ir=s,!(document.hidden||!(t>0))){if(Zt==="garage")oe.tick(Math.min(t,.05),s/1e3),ah();else if(Zt==="hud")if(ke){jd(t);let e=Math.min(t,.1);for(;e>1e-4;){let n=Math.min(e,.034);st.update(n),e-=n}Yd(t),st.render(),Od(t)}else rh()}}var Po=s=>{$("#loadBar").style.transform=`scaleX(${s})`},fl=()=>new Promise(s=>setTimeout(s,20));async function tp(){_l(),yl(nr());let s=(n,i,r)=>$("#"+n).replaceChildren(...Object.entries(i).map(([o,a])=>{let c=document.createElement("button");return c.textContent=a.name||a,c.dataset.id=o,c.onclick=()=>r(o),c}));s("names",Object.fromEntries(Se.map(n=>[n.id,n.name])),n=>th(n)),s("roads",Object.fromEntries(Ks.map(n=>[n,Do[n]?n==="trip1"?"\uCD9C\uD1F4\uADFC\uAE38 \uC0C8\uB86C\uB3D9":"\uCD9C\uD1F4\uADFC\uAE38 \uC7A5\uAD70\uBA74":rn[n].name])),n=>{W.road=n,Te(),wi()}),Ie("#roads button").forEach(n=>{n.style.backgroundImage=`url(./road/t/${n.dataset.id}.webp)`,n.innerHTML=`<span>${n.textContent}</span>`}),s("ways",{w:"\uCD9C\uADFC",h:"\uD1F4\uADFC"},n=>{W.way=n,Te(),wi()}),s("times",nl,n=>{W.time=n,Te(),wi()}),s("weas",uc,n=>{W.wea=n,Te(),wi()}),s("modes",Fd,n=>{W.mode=n,Te(),wi()});try{await Promise.race([Promise.all([document.fonts.load("400 40px 'Gasoek One'","\uC6B4\uC804\uC11D"),document.fonts.load("italic 900 40px 'Plate Narrow'","A"),document.fonts.load("italic 900 40px 'Plate'","A"),document.fonts.load("600 16px Pretendard","\uC6B4\uC804")]),new Promise(n=>setTimeout(n,2500))])}catch{}let t=$("#gl"),e="";t.addEventListener("webglcontextcreationerror",n=>{e=n.statusMessage||""});for(let n of[{antialias:ei>1,powerPreference:"high-performance"},{antialias:!1}])try{ce=new fo({canvas:t,stencil:!1,...n});break}catch(i){e=e||i.message}if(!ce){ln.lower(),ln.fail(typeof WebGL2RenderingContext>"u"?"\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uB294 3D \uD654\uBA74 \uAE30\uB2A5\uC774 \uC5C6\uC5B4\uC694.<br>\uC0AC\uD30C\uB9AC\uB098 \uD06C\uB86C\uC744 \uC0C8 \uBC84\uC804\uC73C\uB85C \uC62C\uB824 \uC8FC\uC138\uC694.":"3D \uD654\uBA74\uC744 \uCF1C\uC9C0 \uBABB\uD588\uC5B4\uC694.<br>\uBE0C\uB77C\uC6B0\uC800\uB97C \uC644\uC804\uD788 \uB2EB\uC558\uB2E4\uAC00 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.",e||"3D \uD654\uBA74 \uC5C6\uC74C");return}ce.shadowMap.enabled=!0,ce.shadowMap.type=Oa,ce.toneMapping=Za,ce.info.autoReset=!0,t.addEventListener("webglcontextlost",Qd),(ce.extensions.has("EXT_color_buffer_float")||ce.extensions.has("EXT_color_buffer_half_float"))&&ei<2&&(Rn=new xo(ce,4)),Po(.35),await fl(),oe=new go(ce),oe.keep=ei?1:cn?2:4,an=innerWidth,Je=innerHeight,oe.size(an,Je,260),Po(.6),await fl(),oe.show(nr(),ko()),Po(.8),await fl(),Rn&&Rn.begin();try{await yo(ce,oe.scene,oe.cam)}catch{}ce.setRenderTarget(null),Po(1),rr(),ir=performance.now(),oe.tick(.02,0),ah(),ln.ok=!0,ln.busy(0),requestAnimationFrame(lh),addEventListener("resize",Cn),addEventListener("orientationchange",()=>{setTimeout(Cn,80),setTimeout(Cn,420)}),W.steer==="tilt"&&cn&&!(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)?xl():W.steer==="tilt"&&document.addEventListener("click",()=>xl(),{once:!0})}tp().catch(s=>ln.fail("\uC5EC\uB294 \uC911\uC5D0 \uBA48\uCDC4\uC5B4\uC694.<br>\uB2E4\uC2DC \uC5F4\uC5B4\uB3C4 \uAC19\uC73C\uBA74 \uC774 \uD654\uBA74\uC744 \uCC0D\uC5B4 \uBCF4\uB0B4 \uC8FC\uC138\uC694.",String(s&&s.message).slice(0,90)));"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{});window.__drive={S:W,get game(){return st}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
