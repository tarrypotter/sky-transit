var N=(s,t,e)=>s<t?t:s>e?e:s,z=(s,t,e)=>s+(t-s)*e,K=(s,t,e)=>{let n=N((e-s)/(t-s),0,1);return n*n*(3-2*n)},kt=(s,t,e,n)=>z(s,t,1-Math.exp(-e*n)),$t=Math.PI*2;function ae(s){let t=s>>>0||1,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,i)=>n+(i-n)*e(),e.int=(n,i)=>Math.floor(n+(i-n+1)*e()),e.pick=n=>n[Math.floor(e()*n.length)],e.sign=()=>e()<.5?-1:1,e}function xe(s,t){let e=Math.imul(s|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Le(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r);return z(z(xe(e,n),xe(e+1,n),o),z(xe(e,n+1),xe(e+1,n+1),o),a)*2-1}function pe(s,t,e=4){let n=.5,i=0;for(let r=0;r<e;r++)i+=n*Le(s,t),s=s*2.03+11.3,t=t*2.03-7.1,n*=.5;return i}function Fi(s){let t=s.length,e=s.map(o=>o[0]),n=s.map(o=>o[1]),i=[],r=[];for(let o=0;o<t-1;o++)i.push((n[o+1]-n[o])/(e[o+1]-e[o]));r[0]=i[0],r[t-1]=i[t-2];for(let o=1;o<t-1;o++)r[o]=i[o-1]*i[o]<=0?0:2*i[o-1]*i[o]/(i[o-1]+i[o]);return o=>{if(o<=e[0])return n[0];if(o>=e[t-1])return n[t-1];let a=0;for(;o>e[a+1];)a++;let l=e[a+1]-e[a],c=(o-e[a])/l,h=c*c,u=h*c;return n[a]*(2*u-3*h+1)+l*r[a]*(u-2*h+c)+n[a+1]*(3*h-2*u)+l*r[a+1]*(u-h)}}var Mr=s=>z(1.8,1.7,N((s-9)/20,0,1)),ac=s=>z(1.2,1.4,N((s-4)/22,0,1)),lc=s=>.03*K(10,27,s),cc=(s,t)=>{let e=lc(t),n=Math.min(Math.abs(s),1);return Math.sign(s)*(e*Math.min(1,n*40)+(1-e)*Math.pow(n,1/ac(t)))*Mr(t)},da={kick:.2,lo:2,hi:.9};function hc(s,t,e,n,i,r=1){let o=da.kick*Math.min(r,1.5);return n*=r,t?t*s<o*.9?t*o:N(s+t*z(da.lo,da.hi,N(e/28,0,1))*n*i,-1,1):kt(s,0,12,i)}var br=class{constructor(){this.back=1,this.reset()}reset(){this.w=0,this.gas=0,this.brk=0,this.rest=!1}wheel(t,e,n,i,r=1,o=!1,a=!1){if(o){let p=lc(e);t=Math.sign(t)*Math.max(0,Math.abs(t)-p)/(1-p)}let l=o?ac(e):a?1.15:z(1.22,1.62,N((e-4)/22,0,1)),c=Math.sign(t)*Math.pow(Math.min(Math.abs(t),1),l),h=this.w;if(i){let p=e<.4?.7:z(this.key?3.6:2.6,6.4,N(e/15,0,1))*this.back;return this.w=kt(h,0,p,n),Math.abs(this.w)<.002&&(this.w=0),this.w}this.key=a;let u=c*h>=0&&Math.abs(c)>Math.abs(h),d=o?26:(u?11:15)*r,f=(o?9:(u?z(4.6,3.4,N(e/28,0,1)):6.5)*r)*n;return this.w=h+N((c-h)*(1-Math.exp(-d*n)),-f,f),this.w}throttle(t,e,n,i){let r=Math.pow(t,z(1.25,2,N((e-3.5)/5.5,0,1))),o=i?this.gas<.45?2.6:.9:3.4;return this.gas+=N(r-this.gas,-(i?3:5)*n,o*n),this.gas}brake(t,e,n){let i=Math.pow(t,1.45),r=n?this.brk<.4?3.2:1.5:5;return this.brk+=N(i-this.brk,-(n?3.6:7)*e,r*e),this.brk}};var _r=[[30,50],[50,70],[70,90]],wr=[[70,90],[90,110],[110,130]],Ui=s=>(s.limit||100)>=70,pa=s=>Ui(s)?(s.limit||100)>=90?"\uACE0\uC18D\uB3C4\uB85C":"\uBE60\uB978 \uB3C4\uB85C":"\uC77C\uBC18\uB3C4\uB85C",fc=(s,t)=>Ui(s)?t.hi:t.lo,uc=s=>(s.limit||100)*(Ui(s)?.94:1);function dc(s,t){let e=s.limit||100,n=e>=70,[i,r]=n?wr[t.hi]:_r[t.lo];return Math.min(z(i,r,n?N((e-80)/30,0,1):N((e-30)/20,0,1)),e+30)}var fl=2;var $i=0,ri=1,Qt=2;var Wa=1,$s=2;var ul=5,Ga=100;var dl=201;var Xa=204,Cs=205;var pl=0,ml=1,gl=2,Is=3,yl=4,xl=5,vl=6,bl=7,Xc=0;var Ml=4;var _l=300;var $n=1e3,vi=1001,qa=1002,Ya=1003;var un=1006;var To=1008;var wl=1009;var Sl=1015,Ao=1016;var ns=1023;var qc=1028;var Ps=2300,jr=2301,Kr=2302,Za=2400,$a=2401,Ka=2402;var Yc=0;var is="",Oe="srgb",Ja="srgb-linear",ja="linear",Jr="srgb";var xi=7680;var Qa=519;var tl=35044,El=35048;var Zn=2e3,Qr=2001;var Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ma=Math.PI/180,el=180/Math.PI;function ss(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[s&255]+ke[s>>8&255]+ke[s>>16&255]+ke[s>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Ut(s,t,e){return Math.max(t,Math.min(e,s))}function d0(s,t){return(s%t+t)%t}function ga(s,t,e){return(1-e)*s+e*t}function xs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Xe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Q=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ut(this.x,t.x,e.x),this.y=Ut(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ut(this.x,t,e),this.y=Ut(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ut(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],m=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=m;return}if(u!==m||l!==d||c!==f||h!==p){let x=1-a,_=l*d+c*f+h*p+u*m,g=_>=0?1:-1,b=1-_*_;if(b>Number.EPSILON){let E=Math.sqrt(b),T=Math.atan2(E,_*g);x=Math.sin(x*T)/E,a=Math.sin(a*T)/E}let v=a*g;if(l=l*x+d*v,c=c*x+f*v,h=h*x+p*v,u=u*x+m*v,x===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ut(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ut(this.x,t.x,e.x),this.y=Ut(this.y,t.y,e.y),this.z=Ut(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ut(this.x,t,e),this.y=Ut(this.y,t,e),this.z=Ut(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ya.copy(this).projectOnVector(t),this.sub(ya)}reflect(t){return this.sub(ya.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ut(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ya=new k,pc=new dn,Dt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=i[0],x=i[3],_=i[6],g=i[1],b=i[4],v=i[7],E=i[2],T=i[5],y=i[8];return r[0]=o*m+a*g+l*E,r[3]=o*x+a*b+l*T,r[6]=o*_+a*v+l*y,r[1]=c*m+h*g+u*E,r[4]=c*x+h*b+u*T,r[7]=c*_+h*v+u*y,r[2]=d*m+f*g+p*E,r[5]=d*x+f*b+p*T,r[8]=d*_+f*v+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(i*c-h*n)*m,t[2]=(a*n-i*o)*m,t[3]=d*m,t[4]=(h*e-i*l)*m,t[5]=(i*r-a*e)*m,t[6]=f*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xa.makeScale(t,e)),this}rotate(t){return this.premultiply(xa.makeRotation(-t)),this}translate(t,e){return this.premultiply(xa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xa=new Dt;function Zc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function nl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var mc={};function il(s){s in mc||(mc[s]=!0,console.warn(s))}var gc=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p0(){let s={enabled:!0,workingColorSpace:Ja,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Jr&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Jr&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===is?ja:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return il("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return il("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ja]:{primaries:t,whitePoint:n,transfer:ja,toXYZ:gc,fromXYZ:yc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:gc,fromXYZ:yc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),s}var rn=p0();function Pn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ni,to=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ni===void 0&&(Ni=nl("canvas")),Ni.width=t.width,Ni.height=t.height;let i=Ni.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ni}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Pn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},m0=0,Ls=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(va(i[o].image)):r.push(va(i[o]))}else r=va(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function va(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?to.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var g0=0,ba=new k,pn=class s extends Kn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=vi,i=vi,r=un,o=To,a=ns,l=wl,c=s.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=ss(),this.name="",this.source=new Ls(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ba).x}get height(){return this.source.getSize(ba).y}get depth(){return this.source.getSize(ba).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $n:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $n:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=_l;pn.DEFAULT_ANISOTROPY=1;var He=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],m=l[2],x=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(p+x)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(f+1)/2,E=(_+1)/2,T=(h+d)/4,y=(u+m)/4,w=(p+x)/4;return b>v&&b>E?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=T/n,r=y/n):v>E?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=T/i,r=w/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=y/r,i=w/r),this.set(n,i,r,e),this}let g=Math.sqrt((x-p)*(x-p)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(x-p)/g,this.y=(u-m)/g,this.z=(d-h)/g,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ut(this.x,t.x,e.x),this.y=Ut(this.y,t.y,e.y),this.z=Ut(this.z,t.z,e.z),this.w=Ut(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ut(this.x,t,e),this.y=Ut(this.y,t,e),this.z=Ut(this.z,t,e),this.w=Ut(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eo=class extends Kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new pn(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ls(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}};var xn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,cn):cn.fromBufferAttribute(r,o),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),Er.subVectors(this.max,vs),zi.subVectors(t.a,vs),Bi.subVectors(t.b,vs),Oi.subVectors(t.c,vs),Hn.subVectors(Bi,zi),Vn.subVectors(Oi,Bi),pi.subVectors(zi,Oi);let e=[0,-Hn.z,Hn.y,0,-Vn.z,Vn.y,0,-pi.z,pi.y,Hn.z,0,-Hn.x,Vn.z,0,-Vn.x,pi.z,0,-pi.x,-Hn.y,Hn.x,0,-Vn.y,Vn.x,0,-pi.y,pi.x,0];return!Ma(e,zi,Bi,Oi,Er)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,zi,Bi,Oi,Er))?!1:(Tr.crossVectors(Hn,Vn),e=[Tr.x,Tr.y,Tr.z],Ma(e,zi,Bi,Oi,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new k,new k,new k,new k,new k,new k,new k,new k],cn=new k,Sr=new xn,zi=new k,Bi=new k,Oi=new k,Hn=new k,Vn=new k,pi=new k,vs=new k,Er=new k,Tr=new k,mi=new k;function Ma(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){mi.fromArray(s,r);let a=i.x*Math.abs(mi.x)+i.y*Math.abs(mi.y)+i.z*Math.abs(mi.z),l=t.dot(mi),c=e.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var y0=new xn,bs=new k,_a=new k,vn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):y0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);let e=bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(bs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(_a)),this.expandByPoint(bs.copy(t.center).sub(_a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tn=new k,wa=new k,Ar=new k,Wn=new k,Sa=new k,Rr=new k,Ea=new k,Ki=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){wa.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(wa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ar),a=Wn.dot(this.direction),l=-Wn.dot(Ar),c=Wn.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let m=1/h;u*=m,d*=m,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(wa).addScaledVector(Ar,d),f}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);let n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,i,r){Sa.subVectors(e,t),Rr.subVectors(n,t),Ea.crossVectors(Sa,Rr);let o=this.direction.dot(Ea),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,t);let l=a*this.direction.dot(Rr.crossVectors(Wn,Rr));if(l<0)return null;let c=a*this.direction.dot(Sa.cross(Wn));if(c<0||l+c>o)return null;let h=-a*Wn.dot(Ea);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,p,m,x){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,m,x)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,m,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=f,_[7]=p,_[11]=m,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Hi.setFromMatrixColumn(t,0).length(),r=1/Hi.setFromMatrixColumn(t,1).length(),o=1/Hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,m=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-m*c,e[9]=-a*l,e[2]=m-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,m=c*u;e[0]=d+m*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=m+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,m=c*u;e[0]=d-m*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=m-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,m=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+m,e[1]=l*u,e[5]=m*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,m=a*c;e[0]=l*h,e[4]=m-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-m*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,m=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+m,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(x0,t,v0)}lookAt(t,e,n){let i=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Gn.crossVectors(n,$e),Gn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Gn.crossVectors(n,$e)),Gn.normalize(),Cr.crossVectors($e,Gn),i[0]=Gn.x,i[4]=Cr.x,i[8]=$e.x,i[1]=Gn.y,i[5]=Cr.y,i[9]=$e.y,i[2]=Gn.z,i[6]=Cr.z,i[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],x=n[10],_=n[14],g=n[3],b=n[7],v=n[11],E=n[15],T=i[0],y=i[4],w=i[8],M=i[12],S=i[1],A=i[5],C=i[9],R=i[13],I=i[2],L=i[6],D=i[10],U=i[14],O=i[3],F=i[7],H=i[11],V=i[15];return r[0]=o*T+a*S+l*I+c*O,r[4]=o*y+a*A+l*L+c*F,r[8]=o*w+a*C+l*D+c*H,r[12]=o*M+a*R+l*U+c*V,r[1]=h*T+u*S+d*I+f*O,r[5]=h*y+u*A+d*L+f*F,r[9]=h*w+u*C+d*D+f*H,r[13]=h*M+u*R+d*U+f*V,r[2]=p*T+m*S+x*I+_*O,r[6]=p*y+m*A+x*L+_*F,r[10]=p*w+m*C+x*D+_*H,r[14]=p*M+m*R+x*U+_*V,r[3]=g*T+b*S+v*I+E*O,r[7]=g*y+b*A+v*L+E*F,r[11]=g*w+b*C+v*D+E*H,r[15]=g*M+b*R+v*U+E*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],m=t[7],x=t[11],_=t[15];return p*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+m*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+x*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+_*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],m=t[13],x=t[14],_=t[15],g=u*x*c-m*d*c+m*l*f-a*x*f-u*l*_+a*d*_,b=p*d*c-h*x*c-p*l*f+o*x*f+h*l*_-o*d*_,v=h*m*c-p*u*c+p*a*f-o*m*f-h*a*_+o*u*_,E=p*u*l-h*m*l-p*a*d+o*m*d+h*a*x-o*u*x,T=e*g+n*b+i*v+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/T;return t[0]=g*y,t[1]=(m*d*r-u*x*r-m*i*f+n*x*f+u*i*_-n*d*_)*y,t[2]=(a*x*r-m*l*r+m*i*c-n*x*c-a*i*_+n*l*_)*y,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*y,t[4]=b*y,t[5]=(h*x*r-p*d*r+p*i*f-e*x*f-h*i*_+e*d*_)*y,t[6]=(p*l*r-o*x*r-p*i*c+e*x*c+o*i*_-e*l*_)*y,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*y,t[8]=v*y,t[9]=(p*u*r-h*m*r-p*n*f+e*m*f+h*n*_-e*u*_)*y,t[10]=(o*m*r-p*a*r+p*n*c-e*m*c-o*n*_+e*a*_)*y,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*y,t[12]=E*y,t[13]=(h*m*i-p*u*i+p*n*d-e*m*d-h*n*x+e*u*x)*y,t[14]=(p*a*i-o*m*i-p*n*l+e*m*l+o*n*x-e*a*x)*y,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*y,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,m=o*h,x=o*u,_=a*u,g=l*c,b=l*h,v=l*u,E=n.x,T=n.y,y=n.z;return i[0]=(1-(m+_))*E,i[1]=(f+v)*E,i[2]=(p-b)*E,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(d+_))*T,i[6]=(x+g)*T,i[7]=0,i[8]=(p+b)*y,i[9]=(x-g)*y,i[10]=(1-(d+m))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Hi.set(i[0],i[1],i[2]).length(),o=Hi.set(i[4],i[5],i[6]).length(),a=Hi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],hn.copy(this);let c=1/r,h=1/o,u=1/a;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Zn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(a===Zn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Qr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Zn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(a===Zn)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Qr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hi=new k,hn=new qt,x0=new k(0,0,0),v0=new k(1,1,1),Gn=new k,Cr=new k,$e=new k,xc=new qt,vc=new dn,Ve=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vc.setFromEuler(this),this.setFromQuaternion(vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ve.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},b0=0,bc=new k,Vi=new dn,An=new qt,Ir=new k,Ms=new k,M0=new k,_0=new dn,Mc=new k(1,0,0),_c=new k(0,1,0),wc=new k(0,0,1),Sc={type:"added"},w0={type:"removed"},Wi={type:"childadded",child:null},Ta={type:"childremoved",child:null},we=class s extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new Ve,n=new dn,i=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new Dt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Mc,t)}rotateY(t){return this.rotateOnAxis(_c,t)}rotateZ(t){return this.rotateOnAxis(wc,t)}translateOnAxis(t,e){return bc.copy(t).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mc,t)}translateY(t){return this.translateOnAxis(_c,t)}translateZ(t){return this.translateOnAxis(wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ir.copy(t):Ir.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Ms,Ir,this.up):An.lookAt(Ir,Ms,this.up),this.quaternion.setFromRotationMatrix(An),i&&(An.extractRotation(i.matrixWorld),Vi.setFromRotationMatrix(An),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(w0),Ta.child=t,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,M0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,_0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};we.DEFAULT_UP=new k(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new k,Rn=new k,Aa=new k,Cn=new k,Gi=new k,Xi=new k,Ec=new k,Ra=new k,Ca=new k,Ia=new k,Pa=new He,La=new He,ka=new He,Yn=class s{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),fn.subVectors(t,e),i.cross(fn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){fn.subVectors(i,e),Rn.subVectors(n,e),Aa.subVectors(t,e);let o=fn.dot(fn),a=fn.dot(Rn),l=fn.dot(Aa),c=Rn.dot(Rn),h=Rn.dot(Aa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(o,Cn.y),l.addScaledVector(a,Cn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Pa.setScalar(0),La.setScalar(0),ka.setScalar(0),Pa.fromBufferAttribute(t,e),La.fromBufferAttribute(t,n),ka.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Pa,r.x),o.addScaledVector(La,r.y),o.addScaledVector(ka,r.z),o}static isFrontFacing(t,e,n,i){return fn.subVectors(n,e),Rn.subVectors(t,e),fn.cross(Rn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),fn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Gi.subVectors(i,n),Xi.subVectors(r,n),Ra.subVectors(t,n);let l=Gi.dot(Ra),c=Xi.dot(Ra);if(l<=0&&c<=0)return e.copy(n);Ca.subVectors(t,i);let h=Gi.dot(Ca),u=Xi.dot(Ca);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Gi,o);Ia.subVectors(t,r);let f=Gi.dot(Ia),p=Xi.dot(Ia);if(p>=0&&f<=p)return e.copy(r);let m=f*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Xi,a);let x=h*p-f*u;if(x<=0&&u-h>=0&&f-p>=0)return Ec.subVectors(r,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(Ec,a);let _=1/(x+m+d);return o=m*_,a=d*_,e.copy(n).addScaledVector(Gi,o).addScaledVector(Xi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function Da(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,rn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=rn.workingColorSpace){return this.r=t,this.g=e,this.b=n,rn.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=rn.workingColorSpace){if(t=d0(t,1),e=Ut(e,0,1),n=Ut(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Da(o,r,t+1/3),this.g=Da(o,r,t),this.b=Da(o,r,t-1/3)}return rn.colorSpaceToWorking(this,i),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=$c[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return rn.workingToColorSpace(De.copy(this),t),Math.round(Ut(De.r*255,0,255))*65536+Math.round(Ut(De.g*255,0,255))*256+Math.round(Ut(De.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=rn.workingColorSpace){rn.workingToColorSpace(De.copy(this),e);let n=De.r,i=De.g,r=De.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=rn.workingColorSpace){return rn.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Oe){rn.workingToColorSpace(De.copy(this),t);let e=De.r,n=De.g,i=De.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Pr);let n=ga(Xn.h,Pr.h,e),i=ga(Xn.s,Pr.s,e),r=ga(Xn.l,Pr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new ht;ht.NAMES=$c;var S0=0,jn=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Wa,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=Cs,this.blendEquation=Ga,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wa&&(n.blending=this.blending),this.side!==$i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xa&&(n.blendSrc=this.blendSrc),this.blendDst!==Cs&&(n.blendDst=this.blendDst),this.blendEquation!==Ga&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Se=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ve=new k,Lr=new Q,E0=0,Bt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tl,this.updateRanges=[],this.gpuType=Sl,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),i=Xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),i=Xe(i,this.array),r=Xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tl&&(t.usage=this.usage),t}};var io=class extends Bt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var so=class extends Bt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var lt=class extends Bt{constructor(t,e,n){super(new Float32Array(t),e,n)}},T0=0,sn=new qt,Fa=new we,qi=new k,Ke=new xn,_s=new xn,Ee=new k,xt=class s extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zc(t)?so:io)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return Fa.lookAt(t),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors(Ke.min,_s.min),Ke.expandByPoint(Ee),Ee.addVectors(Ke.max,_s.max),Ke.expandByPoint(Ee)):(Ke.expandByPoint(_s.min),Ke.expandByPoint(_s.max))}Ke.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ee.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ee));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ee.fromBufferAttribute(a,c),l&&(qi.fromBufferAttribute(t,c),Ee.add(qi)),i=Math.max(i,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new k,l[w]=new k;let c=new k,h=new k,u=new k,d=new Q,f=new Q,p=new Q,m=new k,x=new k;function _(w,M,S){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,w),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let A=1/(f.x*p.y-p.x*f.y);isFinite(A)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(A),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(A),a[w].add(m),a[M].add(m),a[S].add(m),l[w].add(x),l[M].add(x),l[S].add(x))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let w=0,M=g.length;w<M;++w){let S=g[w],A=S.start,C=S.count;for(let R=A,I=A+C;R<I;R+=3)_(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let b=new k,v=new k,E=new k,T=new k;function y(w){E.fromBufferAttribute(i,w),T.copy(E);let M=a[w];b.copy(M),b.sub(E.multiplyScalar(E.dot(M))).normalize(),v.crossVectors(T,M);let A=v.dot(l[w])<0?-1:1;o.setXYZW(w,b.x,b.y,b.z,A)}for(let w=0,M=g.length;w<M;++w){let S=g[w],A=S.start,C=S.count;for(let R=A,I=A+C;R<I;R+=3)y(t.getX(R+0)),y(t.getX(R+1)),y(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),m=t.getX(d+1),x=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let m=0,x=l.length;m<x;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*h;for(let _=0;_<h;_++)d[p++]=c[f++]}return new Bt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tc=new qt,gi=new Ki,kr=new vn,Ac=new k,Dr=new k,Fr=new k,Ur=new k,Ua=new k,Nr=new k,Rc=new k,zr=new k,ot=class extends we{constructor(t=new xt,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ua.fromBufferAttribute(u,t),o?Nr.addScaledVector(Ua,h):Nr.addScaledVector(Ua.sub(e),h))}e.add(Nr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(kr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(kr,Ac)===null||gi.origin.distanceToSquared(Ac)>(t.far-t.near)**2))&&(Tc.copy(r).invert(),gi.copy(t.ray).applyMatrix4(Tc),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let x=d[p],_=o[x.materialIndex],g=Math.max(x.start,f.start),b=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let v=g,E=b;v<E;v+=3){let T=a.getX(v),y=a.getX(v+1),w=a.getX(v+2);i=Br(this,_,t,n,c,h,u,T,y,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let x=p,_=m;x<_;x+=3){let g=a.getX(x),b=a.getX(x+1),v=a.getX(x+2);i=Br(this,o,t,n,c,h,u,g,b,v),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let x=d[p],_=o[x.materialIndex],g=Math.max(x.start,f.start),b=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let v=g,E=b;v<E;v+=3){let T=v,y=v+1,w=v+2;i=Br(this,_,t,n,c,h,u,T,y,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let x=p,_=m;x<_;x+=3){let g=x,b=x+1,v=x+2;i=Br(this,o,t,n,c,h,u,g,b,v),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}};function A0(s,t,e,n,i,r,o,a){let l;if(t.side===ri?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===$i,a),l===null)return null;zr.copy(a),zr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(zr);return c<e.near||c>e.far?null:{distance:c,point:zr.clone(),object:s}}function Br(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Dr),s.getVertexPosition(l,Fr),s.getVertexPosition(c,Ur);let h=A0(s,t,e,n,Dr,Fr,Ur,Rc);if(h){let u=new k;Yn.getBarycoord(Rc,Dr,Fr,Ur,u),i&&(h.uv=Yn.getInterpolatedAttribute(i,a,l,c,u,new Q)),r&&(h.uv1=Yn.getInterpolatedAttribute(r,a,l,c,u,new Q)),o&&(h.normal=Yn.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new k,materialIndex:0};Yn.getNormal(Dr,Fr,Ur,d.normal),h.face=d,h.barycoord=u}return h}var ee=class s extends xt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function p(m,x,_,g,b,v,E,T,y,w,M){let S=v/y,A=E/w,C=v/2,R=E/2,I=T/2,L=y+1,D=w+1,U=0,O=0,F=new k;for(let H=0;H<D;H++){let V=H*A-R;for(let G=0;G<L;G++){let pt=G*S-C;F[m]=pt*g,F[x]=V*b,F[_]=I,c.push(F.x,F.y,F.z),F[m]=0,F[x]=0,F[_]=T>0?1:-1,h.push(F.x,F.y,F.z),u.push(G/y),u.push(1-H/w),U+=1}}for(let H=0;H<w;H++)for(let V=0;V<y;V++){let G=d+V+L*H,pt=d+V+L*(H+1),yt=d+(V+1)+L*(H+1),Lt=d+(V+1)+L*H;l.push(G,pt,Lt),l.push(pt,yt,Lt),O+=6}a.addGroup(f,O,M),f+=O,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Tl(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(s){let t={};for(let e=0;e<s.length;e++){let n=Tl(s[e]);for(let i in n)t[i]=n[i]}return t}function R0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}var C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tl(t.uniforms),this.uniformsGroups=R0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ks=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qn=new k,Cc=new Q,Ic=new Q,Qn=class extends ks{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=el*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return el*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Cc,Ic),e.subVectors(Ic,Cc)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ma*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Et=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Je=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ti=class extends pn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ya,h=Ya,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var je=class extends Bt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yi=new qt,Pc=new qt,Or=[],Lc=new xn,P0=new qt,ws=new ot,Ss=new vn,on=class extends ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new je(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,P0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Lc.copy(t.boundingBox).applyMatrix4(Yi),this.boundingBox.union(Lc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Ss.copy(t.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Yi),Pc.multiplyMatrices(n,Yi),ws.matrixWorld=Pc,ws.raycast(t,Or);for(let o=0,a=Or.length;o<a;o++){let l=Or[o];l.instanceId=r,l.object=this,e.push(l)}Or.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new je(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ti(new Float32Array(i*this.count),i,this.count,qc,Sl));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Na=new k,L0=new k,k0=new Dt,In=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Na.subVectors(n,e).cross(L0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Na),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||k0.getNormalMatrix(t),i=this.coplanarPoint(Na).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},yi=new vn,D0=new Q(.5,.5),Hr=new k,ro=class{constructor(t=new In,e=new In,n=new In,i=new In,r=new In,o=new In){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],m=r[9],x=r[10],_=r[11],g=r[12],b=r[13],v=r[14],E=r[15];if(i[0].setComponents(c-o,f-h,_-p,E-g).normalize(),i[1].setComponents(c+o,f+h,_+p,E+g).normalize(),i[2].setComponents(c+a,f+u,_+m,E+b).normalize(),i[3].setComponents(c-a,f-u,_-m,E-b).normalize(),n)i[4].setComponents(l,d,x,v).normalize(),i[5].setComponents(c-l,f-d,_-x,E-v).normalize();else if(i[4].setComponents(c-l,f-d,_-x,E-v).normalize(),e===Zn)i[5].setComponents(c+l,f+d,_+x,E+v).normalize();else if(e===Qr)i[5].setComponents(l,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){yi.center.set(0,0,0);let e=D0.distanceTo(t.center);return yi.radius=.7071067811865476+e,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Hr.x=i.normal.x>0?t.max.x:t.min.x,Hr.y=i.normal.y>0?t.max.y:t.min.y,Hr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ji=class extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},oo=new k,ao=new k,kc=new qt,Es=new Ki,Vr=new vn,za=new k,Dc=new k,lo=class extends we{constructor(t=new xt,e=new Ji){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)oo.fromBufferAttribute(e,i-1),ao.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=oo.distanceTo(ao);t.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(i),Vr.radius+=r,t.ray.intersectsSphere(Vr)===!1)return;kc.copy(i).invert(),Es.copy(t.ray).applyMatrix4(kc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,x=p-1;m<x;m+=c){let _=h.getX(m),g=h.getX(m+1),b=Wr(this,t,Es,l,_,g,m);b&&e.push(b)}if(this.isLineLoop){let m=h.getX(p-1),x=h.getX(f),_=Wr(this,t,Es,l,m,x,p-1);_&&e.push(_)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=f,x=p-1;m<x;m+=c){let _=Wr(this,t,Es,l,m,m+1,m);_&&e.push(_)}if(this.isLineLoop){let m=Wr(this,t,Es,l,p-1,f,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wr(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(oo.fromBufferAttribute(a,i),ao.fromBufferAttribute(a,r),e.distanceSqToSegment(oo,ao,za,Dc)>n)return;za.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(za);if(!(c<t.near||c>t.far))return{distance:c,point:Dc.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Fc=new k,Uc=new k,Ln=class extends lo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Fc.fromBufferAttribute(e,i),Uc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fc.distanceTo(Uc);t.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var co=class extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nc=new qt,sl=new Ki,Gr=new vn,Xr=new k,mn=class extends we{constructor(t=new xt,e=new co){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Gr.radius+=r,t.ray.intersectsSphere(Gr)===!1)return;Nc.copy(i).invert(),sl.copy(t.ray).applyMatrix4(Nc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,m=f;p<m;p++){let x=c.getX(p);Xr.fromBufferAttribute(u,x),zc(Xr,x,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,m=f;p<m;p++)Xr.fromBufferAttribute(u,p),zc(Xr,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zc(s,t,e,n,i,r,o){let a=sl.distanceSqToPoint(s);if(a<e){let l=new k;sl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ds=class extends pn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bn=class s extends xt{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,m=i+1,x=new k,_=new k;for(let g=0;g<=p;g++){let b=0,v=0,E=0,T=0;if(g<=n){let M=g/n,S=M*Math.PI/2;v=-h-t*Math.cos(S),E=t*Math.sin(S),T=-t*Math.cos(S),b=M*u}else if(g<=n+r){let M=(g-n)/r;v=-h+M*e,E=t,T=0,b=u+M*d}else{let M=(g-n-r)/n,S=M*Math.PI/2;v=h+t*Math.sin(S),E=t*Math.cos(S),T=t*Math.sin(S),b=u+d+M*u}let y=Math.max(0,Math.min(1,b/f)),w=0;g===0?w=.5/i:g===p&&(w=-.5/i);for(let M=0;M<=i;M++){let S=M/i,A=S*Math.PI*2,C=Math.sin(A),R=Math.cos(A);_.x=-E*R,_.y=v,_.z=E*C,a.push(_.x,_.y,_.z),x.set(-E*R,T,E*C),x.normalize(),l.push(x.x,x.y,x.z),c.push(S+w,y)}if(g>0){let M=(g-1)*m;for(let S=0;S<i;S++){let A=M+S,C=M+S+1,R=g*m+S,I=g*m+S+1;o.push(A,C,R),o.push(C,I,R)}}}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Fs=class s extends xt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new k,h=new Q;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Kt=class s extends xt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,m=[],x=n/2,_=0;g(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function g(){let v=new k,E=new k,T=0,y=(e-t)/n;for(let w=0;w<=r;w++){let M=[],S=w/r,A=S*(e-t)+t;for(let C=0;C<=i;C++){let R=C/i,I=R*l+a,L=Math.sin(I),D=Math.cos(I);E.x=A*L,E.y=-S*n+x,E.z=A*D,u.push(E.x,E.y,E.z),v.set(L,y,D).normalize(),d.push(v.x,v.y,v.z),f.push(R,1-S),M.push(p++)}m.push(M)}for(let w=0;w<i;w++)for(let M=0;M<r;M++){let S=m[M][w],A=m[M+1][w],C=m[M+1][w+1],R=m[M][w+1];(t>0||M!==0)&&(h.push(S,A,R),T+=3),(e>0||M!==r-1)&&(h.push(A,C,R),T+=3)}c.addGroup(_,T,0),_+=T}function b(v){let E=p,T=new Q,y=new k,w=0,M=v===!0?t:e,S=v===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,x*S,0),d.push(0,S,0),f.push(.5,.5),p++;let A=p;for(let C=0;C<=i;C++){let I=C/i*l+a,L=Math.cos(I),D=Math.sin(I);y.x=M*D,y.y=x*S,y.z=M*L,u.push(y.x,y.y,y.z),d.push(0,S,0),T.x=L*.5+.5,T.y=D*.5*S+.5,f.push(T.x,T.y),p++}for(let C=0;C<i;C++){let R=E+C,I=A+C;v===!0?h.push(I,I+1,R):h.push(I+1,I,R),w+=3}c.addGroup(_,w,v===!0?1:2),_+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Us=class s extends Kt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ho=class s extends xt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(g){let b=new k,v=new k,E=new k;for(let T=0;T<e.length;T+=3)f(e[T+0],b),f(e[T+1],v),f(e[T+2],E),l(b,v,E,g)}function l(g,b,v,E){let T=E+1,y=[];for(let w=0;w<=T;w++){y[w]=[];let M=g.clone().lerp(v,w/T),S=b.clone().lerp(v,w/T),A=T-w;for(let C=0;C<=A;C++)C===0&&w===T?y[w][C]=M:y[w][C]=M.clone().lerp(S,C/A)}for(let w=0;w<T;w++)for(let M=0;M<2*(T-w)-1;M++){let S=Math.floor(M/2);M%2===0?(d(y[w][S+1]),d(y[w+1][S]),d(y[w][S])):(d(y[w][S+1]),d(y[w+1][S+1]),d(y[w+1][S]))}}function c(g){let b=new k;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(g),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let g=new k;for(let b=0;b<r.length;b+=3){g.x=r[b+0],g.y=r[b+1],g.z=r[b+2];let v=x(g)/2/Math.PI+.5,E=_(g)/Math.PI+.5;o.push(v,1-E)}p(),u()}function u(){for(let g=0;g<o.length;g+=6){let b=o[g+0],v=o[g+2],E=o[g+4],T=Math.max(b,v,E),y=Math.min(b,v,E);T>.9&&y<.1&&(b<.2&&(o[g+0]+=1),v<.2&&(o[g+2]+=1),E<.2&&(o[g+4]+=1))}}function d(g){r.push(g.x,g.y,g.z)}function f(g,b){let v=g*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function p(){let g=new k,b=new k,v=new k,E=new k,T=new Q,y=new Q,w=new Q;for(let M=0,S=0;M<r.length;M+=9,S+=6){g.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),T.set(o[S+0],o[S+1]),y.set(o[S+2],o[S+3]),w.set(o[S+4],o[S+5]),E.copy(g).add(b).add(v).divideScalar(3);let A=x(E);m(T,S+0,g,A),m(y,S+2,b,A),m(w,S+4,v,A)}}function m(g,b,v,E){E<0&&g.x===1&&(o[b]=g.x-1),v.x===0&&v.z===0&&(o[b]=E/2/Math.PI+.5)}function x(g){return Math.atan2(g.z,-g.x)}function _(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Qe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Q:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,i=[],r=[],o=[],a=new k,l=new qt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ut(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Ut(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ji=class extends Qe{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Q){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fo=class extends ji{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Al(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var qr=new k,Ba=new Al,Oa=new Al,Ha=new Al,Qi=class extends Qe{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new k){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(qr.subVectors(i[0],i[1]).add(i[0]),c=qr);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(qr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=qr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),Ba.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,m,x),Oa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,m,x),Ha.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,m,x)}else this.curveType==="catmullrom"&&(Ba.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Oa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ha.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ba.calc(l),Oa.calc(l),Ha.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new k().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bc(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function F0(s,t){let e=1-s;return e*e*t}function U0(s,t){return 2*(1-s)*s*t}function N0(s,t){return s*s*t}function As(s,t,e,n){return F0(s,t)+U0(s,e)+N0(s,n)}function z0(s,t){let e=1-s;return e*e*e*t}function B0(s,t){let e=1-s;return 3*e*e*s*t}function O0(s,t){return 3*(1-s)*s*s*t}function H0(s,t){return s*s*s*t}function Rs(s,t,e,n,i){return z0(s,t)+B0(s,e)+O0(s,n)+H0(s,i)}var Ns=class extends Qe{constructor(t=new Q,e=new Q,n=new Q,i=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Q){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rs(t,i.x,r.x,o.x,a.x),Rs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uo=class extends Qe{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rs(t,i.x,r.x,o.x,a.x),Rs(t,i.y,r.y,o.y,a.y),Rs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zs=class extends Qe{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Qe{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bs=class extends Qe{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(As(t,i.x,r.x,o.x),As(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Os=class extends Qe{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(As(t,i.x,r.x,o.x),As(t,i.y,r.y,o.y),As(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hs=class extends Qe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Bc(a,l.x,c.x,h.x,u.x),Bc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Q().fromArray(i))}return this}},mo=Object.freeze({__proto__:null,ArcCurve:fo,CatmullRomCurve3:Qi,CubicBezierCurve:Ns,CubicBezierCurve3:uo,EllipseCurve:ji,LineCurve:zs,LineCurve3:po,QuadraticBezierCurve:Bs,QuadraticBezierCurve3:Os,SplineCurve:Hs}),go=class extends Qe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new mo[i.type]().fromJSON(i))}return this}},Mi=class extends go{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new zs(this.currentPoint.clone(),new Q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Bs(this.currentPoint.clone(),new Q(t,e),new Q(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Ns(this.currentPoint.clone(),new Q(t,e),new Q(n,i),new Q(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Hs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new ji(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_i=class extends Mi{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Mi().fromJSON(i))}return this}};function V0(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Kc(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Y0(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Vs(r,o,e,a,l,c,0),o}function Kc(s,t,e,n,i){let r;if(i===rf(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Oc(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Oc(o/n|0,s[o],s[o+1],r);return r&&ts(r,r.next)&&(Gs(r),r=r.next),r}function wi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ts(e,e.next)||he(e.prev,e,e.next)===0)){if(Gs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vs(s,t,e,n,i,r,o){if(!s)return;!o&&r&&j0(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?G0(s,n,i,r):W0(s)){t.push(l.i,s.i,c.i),Gs(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=X0(wi(s),t),Vs(s,t,e,n,i,r,2)):o===2&&q0(s,t,e,n,i,r):Vs(wi(s),t,e,n,i,r,1);break}}}function W0(s){let t=s.prev,e=s,n=s.next;if(he(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ts(i,a,r,l,o,c,p.x,p.y)&&he(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function G0(s,t,e,n){let i=s.prev,r=s,o=s.next;if(he(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),m=Math.max(a,l,c),x=Math.max(h,u,d),_=rl(f,p,t,e,n),g=rl(m,x,t,e,n),b=s.prevZ,v=s.nextZ;for(;b&&b.z>=_&&v&&v.z<=g;){if(b.x>=f&&b.x<=m&&b.y>=p&&b.y<=x&&b!==i&&b!==o&&Ts(a,h,l,u,c,d,b.x,b.y)&&he(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=m&&v.y>=p&&v.y<=x&&v!==i&&v!==o&&Ts(a,h,l,u,c,d,v.x,v.y)&&he(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=_;){if(b.x>=f&&b.x<=m&&b.y>=p&&b.y<=x&&b!==i&&b!==o&&Ts(a,h,l,u,c,d,b.x,b.y)&&he(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=x&&v!==i&&v!==o&&Ts(a,h,l,u,c,d,v.x,v.y)&&he(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function X0(s,t){let e=s;do{let n=e.prev,i=e.next.next;!ts(n,i)&&jc(n,e,e.next,i)&&Ws(n,i)&&Ws(i,n)&&(t.push(n.i,e.i,i.i),Gs(e),Gs(e.next),e=s=i),e=e.next}while(e!==s);return wi(e)}function q0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ef(o,a)){let l=Qc(o,a);o=wi(o,o.next),l=wi(l,l.next),Vs(o,t,e,n,i,r,0),Vs(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Y0(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Kc(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(tf(c))}i.sort(Z0);for(let r=0;r<i.length;r++)e=$0(i[r],e);return e}function Z0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function $0(s,t){let e=K0(s,t);if(!e)return t;let n=Qc(e,s);return wi(n,n.next),wi(e,e.next)}function K0(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(ts(s,e))return e;do{if(ts(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Jc(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Ws(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&J0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function J0(s,t){return he(s.prev,s,t.prev)<0&&he(t.next,s,s.next)<0}function j0(s,t,e,n){let i=s;do i.z===0&&(i.z=rl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Q0(i)}function Q0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function rl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function tf(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Jc(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Ts(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Jc(s,t,e,n,i,r,o,a)}function ef(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!nf(s,t)&&(Ws(s,t)&&Ws(t,s)&&sf(s,t)&&(he(s.prev,s,t.prev)||he(s,t.prev,t))||ts(s,t)&&he(s.prev,s,s.next)>0&&he(t.prev,t,t.next)>0)}function he(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ts(s,t){return s.x===t.x&&s.y===t.y}function jc(s,t,e,n){let i=Zr(he(s,t,e)),r=Zr(he(s,t,n)),o=Zr(he(e,n,s)),a=Zr(he(e,n,t));return!!(i!==r&&o!==a||i===0&&Yr(s,e,t)||r===0&&Yr(s,n,t)||o===0&&Yr(e,s,n)||a===0&&Yr(e,t,n))}function Yr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Zr(s){return s>0?1:s<0?-1:0}function nf(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&jc(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ws(s,t){return he(s.prev,s,s.next)<0?he(s,t,s.next)>=0&&he(s,s.prev,t)>=0:he(s,t,s.prev)<0||he(s,s.next,t)<0}function sf(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Qc(s,t){let e=ol(s.i,s.x,s.y),n=ol(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Oc(s,t,e,n){let i=ol(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Gs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ol(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rf(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var al=class{static triangulate(t,e,n=2){return V0(t,e,n)}},bi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Hc(t),Vc(n,t);let o=t.length;e.forEach(Hc);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Vc(n,e[l]);let a=al.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Hc(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Vc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var es=class s extends xt{constructor(t=new _i([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new lt(i,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:of,b,v=!1,E,T,y,w;_&&(b=_.getSpacedPoints(h),v=!0,d=!1,E=_.computeFrenetFrames(h,!1),T=new k,y=new k,w=new k),d||(x=0,f=0,p=0,m=0);let M=a.extractPoints(c),S=M.shape,A=M.holes;if(!bi.isClockWise(S)){S=S.reverse();for(let J=0,nt=A.length;J<nt;J++){let ct=A[J];bi.isClockWise(ct)&&(A[J]=ct.reverse())}}function R(J){let ct=10000000000000001e-36,ut=J[0];for(let dt=1;dt<=J.length;dt++){let Pt=dt%J.length,wt=J[Pt],Xt=wt.x-ut.x,Zt=wt.y-ut.y,oe=Xt*Xt+Zt*Zt,Ae=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(ut.x),Math.abs(ut.y)),Ze=ct*Ae*Ae;if(oe<=Ze){J.splice(Pt,1),dt--;continue}ut=wt}}R(S),A.forEach(R);let I=A.length,L=S;for(let J=0;J<I;J++){let nt=A[J];S=S.concat(nt)}function D(J,nt,ct){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(nt,ct)}let U=S.length;function O(J,nt,ct){let ut,dt,Pt,wt=J.x-nt.x,Xt=J.y-nt.y,Zt=ct.x-J.x,oe=ct.y-J.y,Ae=wt*wt+Xt*Xt,Ze=wt*oe-Xt*Zt;if(Math.abs(Ze)>Number.EPSILON){let ye=Math.sqrt(Ae),yn=Math.sqrt(Zt*Zt+oe*oe),_n=nt.x-Xt/ye,P=nt.y+wt/ye,W=ct.x-oe/yn,X=ct.y+Zt/yn,tt=((W-_n)*oe-(X-P)*Zt)/(wt*oe-Xt*Zt);ut=_n+wt*tt-J.x,dt=P+Xt*tt-J.y;let $=ut*ut+dt*dt;if($<=2)return new Q(ut,dt);Pt=Math.sqrt($/2)}else{let ye=!1;wt>Number.EPSILON?Zt>Number.EPSILON&&(ye=!0):wt<-Number.EPSILON?Zt<-Number.EPSILON&&(ye=!0):Math.sign(Xt)===Math.sign(oe)&&(ye=!0),ye?(ut=-Xt,dt=wt,Pt=Math.sqrt(Ae)):(ut=wt,dt=Xt,Pt=Math.sqrt(Ae/2))}return new Q(ut/Pt,dt/Pt)}let F=[];for(let J=0,nt=L.length,ct=nt-1,ut=J+1;J<nt;J++,ct++,ut++)ct===nt&&(ct=0),ut===nt&&(ut=0),F[J]=O(L[J],L[ct],L[ut]);let H=[],V,G=F.concat();for(let J=0,nt=I;J<nt;J++){let ct=A[J];V=[];for(let ut=0,dt=ct.length,Pt=dt-1,wt=ut+1;ut<dt;ut++,Pt++,wt++)Pt===dt&&(Pt=0),wt===dt&&(wt=0),V[ut]=O(ct[ut],ct[Pt],ct[wt]);H.push(V),G=G.concat(V)}let pt;if(x===0)pt=bi.triangulateShape(L,A);else{let J=[],nt=[];for(let ct=0;ct<x;ct++){let ut=ct/x,dt=f*Math.cos(ut*Math.PI/2),Pt=p*Math.sin(ut*Math.PI/2)+m;for(let wt=0,Xt=L.length;wt<Xt;wt++){let Zt=D(L[wt],F[wt],Pt);Mt(Zt.x,Zt.y,-dt),ut===0&&J.push(Zt)}for(let wt=0,Xt=I;wt<Xt;wt++){let Zt=A[wt];V=H[wt];let oe=[];for(let Ae=0,Ze=Zt.length;Ae<Ze;Ae++){let ye=D(Zt[Ae],V[Ae],Pt);Mt(ye.x,ye.y,-dt),ut===0&&oe.push(ye)}ut===0&&nt.push(oe)}}pt=bi.triangulateShape(J,nt)}let yt=pt.length,Lt=p+m;for(let J=0;J<U;J++){let nt=d?D(S[J],G[J],Lt):S[J];v?(y.copy(E.normals[0]).multiplyScalar(nt.x),T.copy(E.binormals[0]).multiplyScalar(nt.y),w.copy(b[0]).add(y).add(T),Mt(w.x,w.y,w.z)):Mt(nt.x,nt.y,0)}for(let J=1;J<=h;J++)for(let nt=0;nt<U;nt++){let ct=d?D(S[nt],G[nt],Lt):S[nt];v?(y.copy(E.normals[J]).multiplyScalar(ct.x),T.copy(E.binormals[J]).multiplyScalar(ct.y),w.copy(b[J]).add(y).add(T),Mt(w.x,w.y,w.z)):Mt(ct.x,ct.y,u/h*J)}for(let J=x-1;J>=0;J--){let nt=J/x,ct=f*Math.cos(nt*Math.PI/2),ut=p*Math.sin(nt*Math.PI/2)+m;for(let dt=0,Pt=L.length;dt<Pt;dt++){let wt=D(L[dt],F[dt],ut);Mt(wt.x,wt.y,u+ct)}for(let dt=0,Pt=A.length;dt<Pt;dt++){let wt=A[dt];V=H[dt];for(let Xt=0,Zt=wt.length;Xt<Zt;Xt++){let oe=D(wt[Xt],V[Xt],ut);v?Mt(oe.x,oe.y+b[h-1].y,b[h-1].x+ct):Mt(oe.x,oe.y,u+ct)}}}jt(),j();function jt(){let J=i.length/3;if(d){let nt=0,ct=U*nt;for(let ut=0;ut<yt;ut++){let dt=pt[ut];Ct(dt[2]+ct,dt[1]+ct,dt[0]+ct)}nt=h+x*2,ct=U*nt;for(let ut=0;ut<yt;ut++){let dt=pt[ut];Ct(dt[0]+ct,dt[1]+ct,dt[2]+ct)}}else{for(let nt=0;nt<yt;nt++){let ct=pt[nt];Ct(ct[2],ct[1],ct[0])}for(let nt=0;nt<yt;nt++){let ct=pt[nt];Ct(ct[0]+U*h,ct[1]+U*h,ct[2]+U*h)}}n.addGroup(J,i.length/3-J,0)}function j(){let J=i.length/3,nt=0;It(L,nt),nt+=L.length;for(let ct=0,ut=A.length;ct<ut;ct++){let dt=A[ct];It(dt,nt),nt+=dt.length}n.addGroup(J,i.length/3-J,1)}function It(J,nt){let ct=J.length;for(;--ct>=0;){let ut=ct,dt=ct-1;dt<0&&(dt=J.length-1);for(let Pt=0,wt=h+x*2;Pt<wt;Pt++){let Xt=U*Pt,Zt=U*(Pt+1),oe=nt+ut+Xt,Ae=nt+dt+Xt,Ze=nt+dt+Zt,ye=nt+ut+Zt;Gt(oe,Ae,Ze,ye)}}}function Mt(J,nt,ct){l.push(J),l.push(nt),l.push(ct)}function Ct(J,nt,ct){zt(J),zt(nt),zt(ct);let ut=i.length/3,dt=g.generateTopUV(n,i,ut-3,ut-2,ut-1);Ht(dt[0]),Ht(dt[1]),Ht(dt[2])}function Gt(J,nt,ct,ut){zt(J),zt(nt),zt(ut),zt(nt),zt(ct),zt(ut);let dt=i.length/3,Pt=g.generateSideWallUV(n,i,dt-6,dt-3,dt-2,dt-1);Ht(Pt[0]),Ht(Pt[1]),Ht(Pt[3]),Ht(Pt[1]),Ht(Pt[2]),Ht(Pt[3])}function zt(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function Ht(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return af(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new mo[i.type]().fromJSON(i)),new s(n,t.options)}},of={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Q(r,o),new Q(a,l),new Q(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],m=t[r*3],x=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Q(o,1-l),new Q(c,1-u),new Q(d,1-p),new Q(m,1-_)]:[new Q(a,1-l),new Q(h,1-u),new Q(f,1-p),new Q(x,1-_)]}};function af(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xs=class s extends ho{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},kn=class s extends xt{constructor(t=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ut(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new k,d=new Q,f=new k,p=new k,m=new k,x=0,_=0;for(let g=0;g<=t.length-1;g++)switch(g){case 0:x=t[g+1].x-t[g].x,_=t[g+1].y-t[g].y,f.x=_*1,f.y=-x,f.z=_*0,m.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(m.x,m.y,m.z);break;default:x=t[g+1].x-t[g].x,_=t[g+1].y-t[g].y,f.x=_*1,f.y=-x,f.z=_*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),l.push(f.x,f.y,f.z),m.copy(p)}for(let g=0;g<=e;g++){let b=n+g*h*i,v=Math.sin(b),E=Math.cos(b);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*E,o.push(u.x,u.y,u.z),d.x=g/e,d.y=T/(t.length-1),a.push(d.x,d.y);let y=l[3*T+0]*v,w=l[3*T+1],M=l[3*T+0]*E;c.push(y,w,M)}}for(let g=0;g<e;g++)for(let b=0;b<t.length-1;b++){let v=b+g*t.length,E=v,T=v+t.length,y=v+t.length+1,w=v+1;r.push(E,T,w),r.push(y,w,T)}this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("uv",new lt(a,2)),this.setAttribute("normal",new lt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var fe=class s extends xt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],m=[],x=[];for(let _=0;_<h;_++){let g=_*d-o;for(let b=0;b<c;b++){let v=b*u-r;p.push(v,-g,0),m.push(0,0,1),x.push(b/a),x.push(1-_/l)}}for(let _=0;_<l;_++)for(let g=0;g<a;g++){let b=g+c*_,v=g+c*(_+1),E=g+1+c*(_+1),T=g+1+c*_;f.push(b,v,T),f.push(v,E,T)}this.setIndex(f),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(m,3)),this.setAttribute("uv",new lt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var be=class s extends xt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,d=new k,f=[],p=[],m=[],x=[];for(let _=0;_<=n;_++){let g=[],b=_/n,v=0;_===0&&o===0?v=.5/e:_===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let T=E/e;u.x=-t*Math.cos(i+T*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(i+T*r)*Math.sin(o+b*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),x.push(T+v,1-b),g.push(c++)}h.push(g)}for(let _=0;_<n;_++)for(let g=0;g<e;g++){let b=h[_][g+1],v=h[_][g],E=h[_+1][g],T=h[_+1][g+1];(_!==0||o>0)&&f.push(b,v,T),(_!==n-1||l<Math.PI)&&f.push(v,E,T)}this.setIndex(f),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(m,3)),this.setAttribute("uv",new lt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qe=class s extends xt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new k,u=new k,d=new k;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let m=p/i*r,x=f/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(m),u.y=(t+e*Math.cos(x))*Math.sin(m),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let m=(i+1)*f+p-1,x=(i+1)*(f-1)+p-1,_=(i+1)*(f-1)+p,g=(i+1)*f+p;o.push(m,x,g),o.push(x,_,g)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var qs=class s extends xt{constructor(t=new Os(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new Q,h=new k,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function m(){for(let b=0;b<e;b++)x(b);x(r===!1?e:0),g(),_()}function x(b){h=t.getPointAt(b/e,h);let v=o.normals[b],E=o.binormals[b];for(let T=0;T<=i;T++){let y=T/i*Math.PI*2,w=Math.sin(y),M=-Math.cos(y);l.x=M*v.x+w*E.x,l.y=M*v.y+w*E.y,l.z=M*v.z+w*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function _(){for(let b=1;b<=e;b++)for(let v=1;v<=i;v++){let E=(i+1)*(b-1)+(v-1),T=(i+1)*b+(v-1),y=(i+1)*b+v,w=(i+1)*(b-1)+v;p.push(E,T,w),p.push(T,y,w)}}function g(){for(let b=0;b<=e;b++)for(let v=0;v<=i;v++)c.x=b/e,c.y=v/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new mo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var mt=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ei=class extends mt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function $r(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function lf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Si=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yo=class extends Si{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Za,endingEnd:Za}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $a:r=t,a=2*e-n;break;case Ka:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $a:o=t,l=2*n-e;break;case Ka:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),m=p*p,x=m*p,_=-d*x+2*d*m-d*p,g=(1+d)*x+(-1.5-2*d)*m+(-.5+d)*p+1,b=(-1-f)*x+(1.5+f)*m+.5*p,v=f*x-f*m;for(let E=0;E!==a;++E)r[E]=_*o[h+E]+g*o[c+E]+b*o[l+E]+v*o[u+E];return r}},xo=class extends Si{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},vo=class extends Si{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},tn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$r(e,this.TimeBufferType),this.values=$r(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$r(t.times,Array),values:$r(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ps:e=this.InterpolantFactoryMethodDiscrete;break;case jr:e=this.InterpolantFactoryMethodLinear;break;case Kr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return jr;case this.InterpolantFactoryMethodSmooth:return Kr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&lf(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Kr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[d+p]||m!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=jr;var ni=class extends tn{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Ps;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends tn{constructor(t,e,n,i){super(t,e,n,i)}};bo.prototype.ValueTypeName="color";var Mo=class extends tn{constructor(t,e,n,i){super(t,e,n,i)}};Mo.prototype.ValueTypeName="number";var _o=class extends Si{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ys=class extends tn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends tn{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Ps;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends tn{constructor(t,e,n,i){super(t,e,n,i)}};wo.prototype.ValueTypeName="vector";var So=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},th=new So,Eo=class{constructor(t){this.manager=t!==void 0?t:th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ei=class extends Zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Va=new qt,Wc=new k,Gc=new k,ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=wl,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ro,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wc),Gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gc),e.updateMatrixWorld(),Va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Va,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var si=class extends ks{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cl=class extends ll{constructor(){super(new si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ti=class extends Zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new cl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Rl="\\[\\]\\.:\\/",cf=new RegExp("["+Rl+"]","g"),Cl="[^"+Rl+"]",hf="[^"+Rl.replace("\\.","")+"]",ff=/((?:WC+[\/:])*)/.source.replace("WC",Cl),uf=/(WCOD+)?/.source.replace("WCOD",hf),df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cl),pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cl),mf=new RegExp("^"+ff+uf+df+pf+"$"),gf=["material","materials","bones","map"],hl=class{constructor(t,e,n){let i=n||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},se=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cf,"")}static parseTrackName(t){let e=mf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);gf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=hl;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Em=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var _f=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wf=`#ifdef USE_ALPHAHASH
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
#endif`,Ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rf=`#ifdef USE_AOMAP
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
#endif`,Cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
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
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xf=`#define PI 3.141592653589793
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
} // validated`,qf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yf=`vec3 transformedNormal = objectNormal;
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
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tu=`#ifdef USE_ENVMAP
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
#endif`,eu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nu=`#ifdef USE_ENVMAP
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
#endif`,iu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,su=`#ifdef USE_ENVMAP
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
#endif`,ru=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ou=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,au=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cu=`#ifdef USE_GRADIENTMAP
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
}`,hu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,du=`uniform bool receiveShadow;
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
#endif`,pu=`#ifdef USE_ENVMAP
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
#endif`,mu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vu=`PhysicalMaterial material;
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
#endif`,bu=`struct PhysicalMaterial {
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
}`,Mu=`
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
#endif`,_u=`#if defined( RE_IndirectDiffuse )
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
#endif`,wu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Su=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Au=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ru=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pu=`#if defined( USE_POINTS_UV )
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
#endif`,Lu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ku=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Du=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nu=`#ifdef USE_MORPHTARGETS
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
#endif`,zu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ou=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gu=`#ifdef USE_NORMALMAP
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
#endif`,Xu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$u=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ku=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ju=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ju=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,td=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ed=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,id=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,od=`float getShadowMask() {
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
}`,ad=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ld=`#ifdef USE_SKINNING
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
#endif`,cd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hd=`#ifdef USE_SKINNING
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
#endif`,fd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ud=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,md=`#ifdef USE_TRANSMISSION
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
#endif`,gd=`#ifdef USE_TRANSMISSION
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
#endif`,yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Md=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_d=`uniform sampler2D t2D;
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
}`,wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ed=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Td=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ad=`#include <common>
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
}`,Rd=`#if DEPTH_PACKING == 3200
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
}`,Cd=`#define DISTANCE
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
}`,Id=`#define DISTANCE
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
}`,Pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ld=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kd=`uniform float scale;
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
}`,Dd=`uniform vec3 diffuse;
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
}`,Fd=`#include <common>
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
}`,Ud=`uniform vec3 diffuse;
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
}`,Nd=`#define LAMBERT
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
}`,zd=`#define LAMBERT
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
}`,Bd=`#define MATCAP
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
}`,Od=`#define MATCAP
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
}`,Hd=`#define NORMAL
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
}`,Vd=`#define NORMAL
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
}`,Wd=`#define PHONG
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
}`,Gd=`#define PHONG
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
}`,Xd=`#define STANDARD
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
}`,qd=`#define STANDARD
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
}`,Yd=`#define TOON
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
}`,Zd=`#define TOON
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
}`,$d=`uniform float size;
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
}`,Kd=`uniform vec3 diffuse;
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
}`,Jd=`#include <common>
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
}`,jd=`uniform vec3 color;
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
}`,Qd=`uniform float rotation;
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
}`,tp=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:_f,alphahash_pars_fragment:wf,alphamap_fragment:Sf,alphamap_pars_fragment:Ef,alphatest_fragment:Tf,alphatest_pars_fragment:Af,aomap_fragment:Rf,aomap_pars_fragment:Cf,batching_pars_vertex:If,batching_vertex:Pf,begin_vertex:Lf,beginnormal_vertex:kf,bsdfs:Df,iridescence_fragment:Ff,bumpmap_pars_fragment:Uf,clipping_planes_fragment:Nf,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:Bf,clipping_planes_vertex:Of,color_fragment:Hf,color_pars_fragment:Vf,color_pars_vertex:Wf,color_vertex:Gf,common:Xf,cube_uv_reflection_fragment:qf,defaultnormal_vertex:Yf,displacementmap_pars_vertex:Zf,displacementmap_vertex:$f,emissivemap_fragment:Kf,emissivemap_pars_fragment:Jf,colorspace_fragment:jf,colorspace_pars_fragment:Qf,envmap_fragment:tu,envmap_common_pars_fragment:eu,envmap_pars_fragment:nu,envmap_pars_vertex:iu,envmap_physical_pars_fragment:pu,envmap_vertex:su,fog_vertex:ru,fog_pars_vertex:ou,fog_fragment:au,fog_pars_fragment:lu,gradientmap_pars_fragment:cu,lightmap_pars_fragment:hu,lights_lambert_fragment:fu,lights_lambert_pars_fragment:uu,lights_pars_begin:du,lights_toon_fragment:mu,lights_toon_pars_fragment:gu,lights_phong_fragment:yu,lights_phong_pars_fragment:xu,lights_physical_fragment:vu,lights_physical_pars_fragment:bu,lights_fragment_begin:Mu,lights_fragment_maps:_u,lights_fragment_end:wu,logdepthbuf_fragment:Su,logdepthbuf_pars_fragment:Eu,logdepthbuf_pars_vertex:Tu,logdepthbuf_vertex:Au,map_fragment:Ru,map_pars_fragment:Cu,map_particle_fragment:Iu,map_particle_pars_fragment:Pu,metalnessmap_fragment:Lu,metalnessmap_pars_fragment:ku,morphinstance_vertex:Du,morphcolor_vertex:Fu,morphnormal_vertex:Uu,morphtarget_pars_vertex:Nu,morphtarget_vertex:zu,normal_fragment_begin:Bu,normal_fragment_maps:Ou,normal_pars_fragment:Hu,normal_pars_vertex:Vu,normal_vertex:Wu,normalmap_pars_fragment:Gu,clearcoat_normal_fragment_begin:Xu,clearcoat_normal_fragment_maps:qu,clearcoat_pars_fragment:Yu,iridescence_pars_fragment:Zu,opaque_fragment:$u,packing:Ku,premultiplied_alpha_fragment:Ju,project_vertex:ju,dithering_fragment:Qu,dithering_pars_fragment:td,roughnessmap_fragment:ed,roughnessmap_pars_fragment:nd,shadowmap_pars_fragment:id,shadowmap_pars_vertex:sd,shadowmap_vertex:rd,shadowmask_pars_fragment:od,skinbase_vertex:ad,skinning_pars_vertex:ld,skinning_vertex:cd,skinnormal_vertex:hd,specularmap_fragment:fd,specularmap_pars_fragment:ud,tonemapping_fragment:dd,tonemapping_pars_fragment:pd,transmission_fragment:md,transmission_pars_fragment:gd,uv_pars_fragment:yd,uv_pars_vertex:xd,uv_vertex:vd,worldpos_vertex:bd,background_vert:Md,background_frag:_d,backgroundCube_vert:wd,backgroundCube_frag:Sd,cube_vert:Ed,cube_frag:Td,depth_vert:Ad,depth_frag:Rd,distanceRGBA_vert:Cd,distanceRGBA_frag:Id,equirect_vert:Pd,equirect_frag:Ld,linedashed_vert:kd,linedashed_frag:Dd,meshbasic_vert:Fd,meshbasic_frag:Ud,meshlambert_vert:Nd,meshlambert_frag:zd,meshmatcap_vert:Bd,meshmatcap_frag:Od,meshnormal_vert:Hd,meshnormal_frag:Vd,meshphong_vert:Wd,meshphong_frag:Gd,meshphysical_vert:Xd,meshphysical_frag:qd,meshtoon_vert:Yd,meshtoon_frag:Zd,points_vert:$d,points_frag:Kd,shadow_vert:Jd,shadow_frag:jd,sprite_vert:Qd,sprite_frag:tp},ft={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},eh={basic:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ht(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:We([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:We([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new ht(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:We([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:We([ft.points,ft.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:We([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:We([ft.common,ft.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:We([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:We([ft.sprite,ft.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:We([ft.common,ft.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:We([ft.lights,ft.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};eh.physical={uniforms:We([eh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Ai=(1+Math.sqrt(5))/2,rs=1/Ai,Tx=[new k(-Ai,rs,0),new k(Ai,rs,0),new k(-rs,0,Ai),new k(rs,0,Ai),new k(0,Ai,-rs),new k(0,Ai,rs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];var Ax=new Float32Array(16),Rx=new Float32Array(9),Cx=new Float32Array(4);var Ix={[pl]:ml,[gl]:vl,[yl]:bl,[Is]:xl,[ml]:pl,[vl]:gl,[bl]:yl,[xl]:Is};var Ro=class{constructor(t){this.domElement=t.canvas,this.shadowMap={},this.info={render:{},memory:{},autoReset:!0},this.capabilities={getMaxAnisotropy:()=>8,isWebGL2:!0,maxSamples:4},this.pr=1,this.toneMappingExposure=1,this.extensions={get:()=>null,has:()=>!1}}setPixelRatio(t){this.pr=t}getPixelRatio(){return this.pr}setSize(t,e){this.w=t,this.h=e}render(t,e){t.updateMatrixWorld(),e.updateMatrixWorld()}setRenderTarget(){}getRenderTarget(){return null}compile(){return new Set}clear(){}setClearColor(){}initTexture(){}getContext(){return{}}},os=class{fromScene(){return{texture:new pn,dispose(){}}}fromCubemap(){return this.fromScene()}fromEquirectangular(){return this.fromScene()}compileCubemapShader(){}compileEquirectangularShader(){}dispose(){}};var Ue=[{id:"yuseong",name:"PERSEID",kind:"\uD50C\uB798\uADF8\uC2ED \uC804\uAE30 \uC2A4\uD3EC\uCE20 \uC138\uB2E8",say:"\uC18C\uB9AC \uC5C6\uC774 \uBC00\uC5B4\uBD99\uC774\uACE0, \uB0AE\uAC8C \uAE54\uB824 \uB3C8\uB2E4.",wall:"#0e4a4f",ink:"#ff6a3d",plate:"158\uD5C8 2021",ev:1,colors:["#c8431f","#d9dcd8","#10383d","#141619","#8a93a0"],flake:.6,body:{L:4.94,W:1.98,H:1.36,wb:2.92,fo:.92,R:.365,tw:.27,sill:.17,roofW:1.14,shoulder:.915,noseLow:.15,tailLow:.24,noseW:.74,tailW:.82,nose:.75,tail:.5,fendF:.055,fendR:.05,flareF:.035,flareR:.06,wasp:.965,crown:.02,rim:.77,gb:.94,top:[["n0",.5],["n0.1",.6],["n0.5",.72],["f0.1",.795],["f0.75",.885],["r-0.9",.905],["r0.1",.945],["r0.6",.93],["t-0.12",.89],["t0",.8]],roof:[["f0.42",.86],["f0.8",1.03],["f1.35",1.25],["f1.85",1.352],["f2.2",1.36],["r-0.35",1.3],["r0.25",1.13],["r0.72",.945]],plateFy:.3,plateRy:.42,plateF:.02},wheel:{t:"turbine",n:10,w:.15,c:3422268,cal:15317321,r:.34,m:.8},skin:{ws:"f1.42",rw:"r-0.25",roofGlass:1,flush:1,hood:"n0.32",dlo:[["f0.78",.935],["f1.42",1.235],["f1.95",1.29],["r-0.55",1.255],["r0.02",1.13],["r0.3",1],["r0.12",.965],["r-1",.925]],pillars:["f1.93"],doors:[[["f0.72",.87],["f0.67",.5],["f0.77",.24],["f1.9",.24],["f1.93",.6],["f1.93",.92]],[["f1.93",.6],["f1.95",.25],["r-0.62",.25],["r-0.42",.5],["r-0.2",.72],["r-0.12",.94]]],handles:[["f1.76",.79],["r-0.5",.815]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.17],[.5,.17],[.66,.24],[.6,.31],[-.1,.29]],...s.BLK),s.slats("front",[[-.1,.17],[.6,.17],[.6,.3],[-.1,.3]],0,5,"h","rgba(255,255,255,.10)"),s.fill("front",[[.71,.22],[.84,.25],[.86,.47],[.78,.45]],...s.BLK),s.fill("front",[[.32,.555],[.6,.585],[.99,.73],[.99,.645],[.7,.535],[.5,.515]],...s.GLASS),s.glow("front",[[.34,.55],[.6,.572],[.97,.7]],.012,"#00ff00",0,1),s.glow("front",[[.64,.548],[.72,.56],[.78,.6],[.7,.585]],.004,"#00ff00",1),s.line("front",[[0,.5],[.32,.52]],.007,"rgba(0,0,0,.55)")}),e("side",()=>{s.fill("side",s.Zs([["n0.05",.56],["n0.35",.655],["n0.62",.735],["n0.5",.64],["n0.2",.545]]),...s.GLASS),s.glow("side",s.Zs([["n0.08",.6],["n0.35",.68],["n0.6",.728]]),.011,"#00ff00",0,1),s.glow("side",s.Zs([["n0.62",.733],["n0.9",.77]]),.006,"#0000ff",0),s.fill("side",s.Zs([["f0.475",.38],["f0.555",.68],["f0.52",.7],["f0.445",.45]]),...s.BLK),s.glow("side",s.Zs([["t-0.55",.875],["t-0.2",.85],["t0",.79]]),.014,"#ff0000",0,1),s.fill("side",s.Zs([["r0.55",.17],["t0.1",.2],["t0.1",.42],["r0.7",.32]]),...s.BLK)}),e("back",()=>{s.fill("back",[[-.1,.735],[.5,.745],[.96,.83],[.98,.78],[.55,.695],[-.1,.68]],...s.GLASS),s.glow("back",[[-.1,.708],[.3,.712],[.6,.735],[.99,.808]],.015,"#ff0000",0,1),s.glow("back",[[.72,.74],[.98,.79]],.012,"#ff00ff",0),s.fill("back",[[-.1,.24],[.8,.24],[.86,.36],[.6,.5],[-.1,.5]],...s.BLK);for(let n=0;n<5;n++)s.line("back",[[.1+n*.13,.24],[.09+n*.115,.34]],.012,"#26282b",[0,.5,.2])}),e("top",()=>{s.fill("top",s.Zs([["n0.3",.56],["n0.62",.7],["n0.85",.82],["n0.7",.86],["n0.3",.7]]),...s.GLASS),s.glow("top",s.Zs([["n0.25",.6],["n0.6",.76],["n0.8",.84]]),.012,"#00ff00",0,1),s.line("top",s.Zs([["f0.35",.3],["n0.5",.22]]),.01,"rgba(0,0,0,.25)")})}},extra:(s,t)=>[...t.mirrors(s,.965,s.zf+.93,.2,.115),{g:t.rbox(1.2,.02,.16,.008,0,.955,s.zT-.1,.12),m:"black"}]},{id:"solgae",name:"KESTRA",kind:"\uD6C4\uB95C \uC2A4\uD3EC\uCE20 \uC138\uB2E8",say:"\uB4B7\uBC14\uD034\uAC00 \uBC00\uACE0 \uC55E\uCF54\uAC00 \uBA3C\uC800 \uB3C8\uB2E4. \uC9C1\uB82C 6\uAE30\uD1B5.",wall:"#6d1f2b",ink:"#f3e4cf",plate:"37\uB098 6060",colors:["#5c1420","#22303f","#c9ccca","#17181a","#a5793b"],flake:.55,body:{L:4.8,W:1.88,H:1.42,wb:2.88,fo:.8,R:.345,tw:.25,sill:.17,roofW:1.12,shoulder:.93,noseLow:.16,tailLow:.24,noseW:.84,tailW:.87,nose:.42,tail:.4,fendF:.02,fendR:.03,flareF:.03,flareR:.045,crown:.045,rim:.76,mid:.99,top:[["n0",.6],["n0.06",.7],["n0.3",.8],["f0.2",.905],["f1",.985],["f1.4",.965],["r-0.6",.985],["r0.3",1.035],["t-0.2",1.03],["t-0.04",.99],["t0",.9]],roof:[["f0.98",.99],["f1.2",1.13],["f1.62",1.365],["f2",1.418],["f2.45",1.41],["r0.0",1.3],["r0.62",1.045]],plateFy:.4,plateRy:.6},wheel:{t:"twin",n:5,w:.13,c:10330790,cal:2379919},skin:{ws:"f1.64",rw:"r-0.12",trim:"black",hood:"n0.2",dlo:[["f1.02",1],["f1.6",1.3],["f2.1",1.36],["r-0.4",1.335],["r0.02",1.21],["r0.26",1.08],["r0.16",1.045],["r-0.7",1.015]],pillars:["f2.12"],doors:[[["f0.84",.95],["f0.76",.55],["f0.84",.26],["f2.0",.24],["f2.1",.6],["f2.12",1]],[["f2.12",.6],["f2.12",.25],["r-0.5",.25],["r-0.38",.6],["r-0.12",.8],["r0.0",1.02]]],handles:[["f1.92",.87],["r-0.36",.885]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.52],[.18,.55],[.56,.64],[.6,.71],[.4,.745],[-.1,.72]],...s.BLK),s.slats("front",[[-.1,.5],[.6,.6],[.6,.74],[-.1,.74]],0,16,"d","rgba(255,255,255,.22)"),s.line("front",[[-.1,.515],[.18,.545],[.57,.635]],.01,...s.CHR),s.fill("front",[[-.1,.2],[.62,.2],[.7,.3],[.5,.35],[-.1,.34]],...s.BLK),s.fill("front",[[.72,.22],[.88,.25],[.86,.42],[.74,.36]],...s.BLK),s.fill("front",[[.6,.655],[.95,.76],[.95,.68],[.66,.605]],...s.GLASS),s.glow("front",[[.63,.648],[.9,.724]],.012,"#00ff00",0),s.glow("front",[[.67,.622],[.92,.69]],.012,"#00ff00",0)}),e("side",()=>{s.fill("side",s.Zs([["n0",.66],["n0.34",.76],["n0.46",.79],["n0.3",.7],["n0",.6]]),...s.GLASS),s.glow("side",s.Zs([["n0.02",.655],["n0.36",.755]]),.012,"#00ff00",0),s.line("side",s.Zs([["f0.4",.8],["f1.6",.835],["r0.2",.86],["t-0.1",.86]]),.02,"rgba(0,0,0,.10)"),s.fill("side",s.Zs([["f0.5",.62],["f0.62",.78],["f0.72",.79],["f0.6",.6]]),...s.BLK),s.fill("side",s.Zs([["t-0.34",.9],["t0",.92],["t0",.78],["t-0.2",.8]]),"#3a0508",[0,.1,0]),s.glow("side",s.Zs([["t-0.3",.885],["t0",.895]]),.02,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.42,.9],[.95,.93],[.95,.77],[.8,.75],[.76,.84],[.42,.85]],"#3a0508",[0,.1,0]),s.glow("back",[[.44,.878],[.9,.9],[.92,.79]],.022,"#ff0000",0),s.fill("back",[[-.1,.24],[.8,.24],[.78,.38],[-.1,.4]],...s.BLK);for(let n of[.5,.64])s.line("back",[[n,.31],[n+.001,.311]],.1,...s.CHR),s.line("back",[[n,.31],[n+.001,.311]],.078,"#050505",[0,.9,0])}),e("top",()=>{s.line("top",s.Zs([["f0.9",.42],["n0.3",.3]]),.012,"rgba(0,0,0,.2)"),s.fill("top",s.Zs([["n0.05",.66],["n0.4",.86],["n0.4",.95],["n0.0",.9]]),...s.GLASS),s.glow("top",s.Zs([["n0.08",.7],["n0.38",.88]]),.012,"#00ff00",0)})}},extra:(s,t)=>[...t.mirrors(s,1.045,s.zf+1.2,.2,.125),{g:t.rbox(1.3,.018,.1,.008,0,1.05,s.zT-.08,.2),m:"black"}]},{id:"gureum",name:"AURELION",kind:"\uD50C\uB798\uADF8\uC2ED \uC138\uB2E8",say:"\uAC70\uCE5C \uB178\uBA74\uC744 \uC9C0\uC6B4\uB2E4. \uC11C\uB450\uB974\uC9C0 \uC54A\uB294 8\uAE30\uD1B5.",wall:"#d9cdb8",ink:"#24303f",plate:"01\uAC00 1000",colors:["#18222f","#ded6c6","#3b2d28","#0f1011","#6d7f86"],flake:.35,body:{L:5.34,W:1.96,H:1.51,wb:3.24,fo:.88,R:.37,tw:.255,sill:.19,roofW:1.18,shoulder:.945,noseLow:.19,tailLow:.26,noseW:.86,tailW:.86,nose:.38,tail:.5,planExp:2.9,flareF:.012,flareR:.02,crown:.05,rim:.77,mid:.995,top:[["n0",.74],["n0.05",.86],["n0.24",.92],["f0.4",1],["f1.1",1.055],["f1.6",1.03],["r-0.6",1.04],["r0.4",1.065],["t-0.3",1.02],["t-0.05",.95],["t0",.84]],roof:[["f1.06",1.06],["f1.3",1.2],["f1.76",1.455],["f2.2",1.508],["f2.9",1.5],["r0.05",1.4],["r0.6",1.17],["r0.8",1.07]],plateFy:.36,plateRy:.52},wheel:{t:"dish",n:16,w:.1,c:13225424,r:.16,deep:.9},skin:{ws:"f1.8",rw:"r-0.1",trim:"chrome",hood:"n0.16",dlo:[["f1.12",1.075],["f1.72",1.39],["f2.3",1.445],["r-0.5",1.425],["r0.08",1.29],["r0.36",1.13],["r0.22",1.1],["r-1",1.075]],pillars:["f2.32"],doors:[[["f0.9",1],["f0.84",.55],["f0.92",.27],["f2.3",.26],["f2.32",.6],["f2.32",1.05]],[["f2.32",.6],["f2.32",.27],["r-0.52",.27],["r-0.4",.6],["r-0.12",.85],["r0.04",1.08]]],handles:[["f2.12",.91],["r-0.4",.92]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.42],[.44,.42],[.5,.5],[.48,.84],[-.1,.85]],...s.CHR);for(let n=0;n<6;n++){let i=n*.08+.004,r=n%2?0:.012,o=n%2?.012:0;s.fill("front",[[i-.004,.44+r],[i+.076,.44+o],[i+.076,.83-o],[i-.004,.83-r]],n%2?"#4a4036":"#8b7760",[0,.32,.85]);for(let a=1;a<4;a++)s.line("front",[[i,.44+a*.1+r*(1-a/2)],[i+.074,.44+a*.1+o*(1-a/2)]],.004,"rgba(0,0,0,.5)")}s.fill("front",[[.58,.66],[.92,.68],[.92,.83],[.6,.8]],...s.GLASS,0);for(let n=0;n<3;n++)s.glow("front",[[.63+n*.1,.69+n*.004],[.7+n*.1,.693+n*.004],[.7+n*.1,.785+n*.006],[.63+n*.1,.78+n*.006]],0,n===1?"#00b000":"#00ff00",1);s.fill("front",[[-.1,.22],[.8,.22],[.84,.29],[-.1,.31]],...s.BLK),s.line("front",[[.54,.26],[.86,.27]],.012,...s.CHR)}),e("side",()=>{s.fill("side",s.Zs([["n0",.68],["n0.3",.7],["n0.3",.84],["n0",.82]]),...s.GLASS),s.glow("side",s.Zs([["n0.1",.71],["n0.22",.715],["n0.22",.8],["n0.1",.79]]),0,"#00ff00",1),s.line("side",s.Zs([["f0.6",.33],["r-0.55",.33]]),.018,...s.CHR),s.line("side",s.Zs([["n0.4",.86],["f1",.93],["r-0.4",.955],["t-0.3",.93]]),.007,"rgba(255,255,255,.55)",[.6,.25,.5]),s.fill("side",s.Zs([["t-0.2",.93],["t0",.92],["t0",.66],["t-0.12",.66]]),"#3a0508",[0,.1,0]),s.glow("side",s.Zs([["t-0.12",.89],["t-0.06",.69]]),.02,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.66,.92],[.96,.92],[.96,.64],[.76,.64],[.72,.78]],"#3a0508",[0,.1,0]);for(let n=0;n<3;n++)s.glow("back",[[.75+n*.07,.89],[.8+n*.05,.67]],.02,"#ff0000",0);s.line("back",[[-.1,.8],[.68,.8]],.014,...s.CHR),s.fill("back",[[-.1,.26],[.86,.26],[.84,.35],[-.1,.37]],...s.BLK),s.fill("back",[[.52,.285],[.78,.285],[.76,.335],[.54,.335]],...s.CHR)}),e("top",()=>{s.line("top",s.Zs([["f1",0],["n0.2",0]]),.02,"rgba(0,0,0,.18)"),s.fill("top",s.Zs([["f1.86",0],["f1.86",.42],["f2.7",.42],["f2.7",0]]),...s.GLASS)})}},extra:(s,t)=>[...t.mirrors(s,1.115,s.zf+1.32,.215,.14)]},{id:"dambi",name:"HEXAR",kind:"\uB9AC\uC5B4 \uC5D4\uC9C4 \uC2A4\uD3EC\uCE20\uCE74",say:"\uC5D4\uC9C4\uC774 \uB4F1 \uB4A4\uC5D0 \uC788\uB2E4. 8,500 \uD68C\uC804\uAE4C\uC9C0 \uB3C4\uB294 \uC218\uD3C9\uB300\uD5A5 6\uAE30\uD1B5.",wall:"#c9a227",ink:"#1b1a17",plate:"88\uB2E4 4319",colors:["#d39a13","#e6e3da","#5b2a1e","#20242a","#4f6b58"],flake:.15,body:{L:4.3,W:1.86,H:1.26,wb:2.44,fo:.92,R:.34,tw:.27,sill:.15,roofW:1.08,shoulder:.9,noseLow:.14,tailLow:.24,noseW:.72,tailW:.92,nose:.6,tail:.22,fendF:.05,fendR:.07,flareF:.05,flareR:.085,wasp:.955,crown:.02,rim:.74,gb:.93,roofW2:1,top:[["n0",.46],["n0.08",.56],["n0.45",.66],["f0.1",.76],["f0.7",.855],["f1.1",.85],["r-0.5",.9],["r0.2",.925],["t-0.1",.9],["t0",.83]],roof:[["f0.62",.86],["f0.9",1.03],["f1.24",1.215],["f1.6",1.258],["f2.0",1.235],["r0.1",1.1],["r0.62",.98],["t-0.16",.925]],plateFy:.3,plateRy:.42},wheel:{t:"taper",n:6,w:.16,c:9274217,cal:1842204,r:.35},skin:{ws:"f1.28",rw:"f2.2",noRear:1,trim:"black",hood:"n0.3",dlo:[["f0.7",.885],["f1.2",1.15],["f1.66",1.2],["r-0.5",1.165],["r-0.12",1],["r-0.3",.945]],pillars:[],doors:[[["f0.62",.82],["f0.58",.5],["f0.7",.23],["r-0.62",.23],["r-0.5",.5],["r-0.46",.94]]],handles:[["r-0.66",.82]],draw(s,t,e){e("front",()=>{s.fill("front",[[.44,.5],[.88,.57],[.9,.52],[.48,.455]],...s.GLASS),s.glow("front",[[.47,.482],[.6,.502]],.024,"#00ff00",0),s.glow("front",[[.68,.514],[.82,.536]],.024,"#00ff00",0),s.fill("front",[[-.1,.16],[.4,.16],[.46,.27],[-.1,.27]],...s.BLK),s.fill("front",[[.54,.17],[.84,.19],[.84,.34],[.6,.3]],...s.BLK),s.slats("front",[[.54,.17],[.84,.19],[.84,.34],[.6,.3]],0,5,"h","rgba(255,255,255,.12)")}),e("side",()=>{s.fill("side",s.Zs([["n0.1",.525],["n0.5",.61],["n0.52",.57],["n0.1",.47]]),...s.GLASS),s.glow("side",s.Zs([["n0.16",.52],["n0.42",.575]]),.018,"#00ff00",0),s.fill("side",s.Zs([["r-0.5",.56],["r-0.44",.86],["r-0.3",.88],["r-0.38",.62]]),...s.BLK);for(let n=0;n<5;n++)s.line("side",s.Zs([[`r${-.06+n*.09}`,.985-n*.012],[`r${0+n*.09}`,.945-n*.008]]),.02,"#0b0b0b",[0,.6,0]);s.glow("side",s.Zs([["t-0.16",.78],["t0",.77]]),.02,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.63],[.98,.63],[.98,.82],[-.1,.84]],...s.BLK),s.slats("back",[[-.1,.63],[.6,.63],[.6,.82],[-.1,.84]],0,9,"h","rgba(255,255,255,.2)"),s.glow("back",[[.62,.68],[.95,.68],[.95,.78],[.62,.78]],0,"#500000",1),s.glow("back",[[.64,.705],[.93,.705]],.016,"#ff0000",0),s.glow("back",[[.64,.75],[.93,.75]],.016,"#ff0000",0),s.fill("back",[[-.1,.24],[.84,.24],[.8,.36],[-.1,.36]],...s.BLK);for(let n of[.08,.22])s.line("back",[[n,.3],[n+.001,.3]],.12,...s.CHR),s.line("back",[[n,.3],[n+.001,.3]],.09,"#050505",[0,.9,0])}),e("top",()=>{s.fill("top",s.Zs([["f2.2",-.1],["f2.2",.42],["t-0.2",.52],["t-0.2",-.1]]),...s.BLK);for(let n=0;n<9;n++)s.line("top",s.Zs([[`f${2.3+n*.125}`,0],[`f${2.3+n*.125}`,.4+n*.01]]),.045,"#3a3c3f",[0,.45,.4]);s.fill("top",s.Zs([["n0.22",.5],["n0.55",.82],["n0.5",.88],["n0.18",.6]]),...s.GLASS),s.glow("top",s.Zs([["n0.24",.56],["n0.46",.78]]),.02,"#00ff00",0)})}},extra:(s,t)=>[...t.mirrors(s,.93,s.zf+.84,.18,.115),{g:t.rbox(1.44,.022,.2,.01,0,1,s.zT-.1,.1),m:"paint"},{g:t.rbox(.03,.12,.1,.01,-.5,.94,s.zT-.1),m:"black"},{g:t.rbox(.03,.12,.1,.01,.5,.94,s.zT-.1),m:"black"}]},{id:"salk",name:"NORDVAR",kind:"\uC0AC\uB95C\uAD6C\uB3D9 \uC65C\uAC74",say:"\uC816\uC740 \uAE38\uACFC \uB208\uAE38\uC5D0\uC11C \uB354 \uBE60\uB974\uB2E4. 5\uAE30\uD1B5 \uD130\uBCF4.",wall:"#5e6b2f",ink:"#efe9d6",plate:"53\uB77C 0405",colors:["#6f7276","#7d8a35","#e4e3df","#1b1d1f","#8b2f1e"],flake:.3,body:{L:4.62,W:1.93,H:1.46,wb:2.78,fo:.88,R:.345,tw:.26,sill:.17,roofW:1.2,shoulder:.93,noseLow:.15,tailLow:.23,noseW:.84,tailW:.9,nose:.42,tail:.3,fendF:.03,fendR:.02,flareF:.085,flareR:.095,wasp:.955,crown:.04,rim:.76,mid:1,top:[["n0",.62],["n0.05",.74],["n0.3",.84],["f0.3",.93],["f0.95",.99],["f1.4",.97],["r0.1",1.03],["t-0.06",1],["t0",.88]],roof:[["f0.92",1],["f1.15",1.15],["f1.55",1.38],["f2",1.448],["r-0.2",1.445],["r0.45",1.39],["r0.72",1.25],["t-0.1",1.03]],plateFy:.42,plateRy:.62},wheel:{t:"taper",n:7,w:.12,c:2829615,cal:12070940,r:.4,m:.7},skin:{ws:"f1.6",rw:"r0.42",trim:"black",hood:"n0.18",dlo:[["f0.98",1.015],["f1.52",1.32],["f2",1.39],["r-0.1",1.385],["r0.4",1.33],["r0.6",1.12],["r0.45",1.07],["r-0.6",1.04]],pillars:["f2.05","r0.06"],doors:[[["f0.82",.95],["f0.78",.55],["f0.86",.26],["f2.0",.25],["f2.05",.6],["f2.05",1.02]],[["f2.05",.6],["f2.06",.26],["r-0.5",.26],["r-0.4",.6],["r-0.1",.86],["r0.04",1.05]]],handles:[["f1.86",.885],["r-0.32",.9]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.36],[.52,.36],[.62,.52],[.5,.66],[-.1,.66]],...s.BLK),s.slats("front",[[-.1,.36],[.62,.36],[.62,.66],[-.1,.66]],0,9,"v","rgba(255,255,255,.13)"),s.line("front",[[-.1,.51],[.6,.51]],.05,"#fff",[1,.4,0]),s.fill("front",[[.7,.2],[.94,.23],[.94,.5],[.76,.44]],...s.BLK),s.fill("front",[[.62,.7],[.96,.77],[.96,.62],[.68,.59]],...s.GLASS);for(let n=0;n<3;n++)s.glow("front",[[.72+n*.075,.71+n*.012],[.69+n*.08,.625]],.015,"#00ff00",0);s.fill("front",[[-.1,.17],[.66,.17],[.66,.24],[-.1,.26]],...s.BLK)}),e("side",()=>{s.fill("side",s.Zs([["n0",.76],["n0.4",.81],["n0.38",.7],["n0",.62]]),...s.GLASS);for(let n=0;n<3;n++)s.glow("side",s.Zs([[`n${.12+n*.09}`,.755+n*.01],[`n${.08+n*.09}`,.665+n*.01]]),.014,"#00ff00",0);s.line("side",s.Zs([["f0.45",.36],["r-0.45",.42]]),.02,"rgba(0,0,0,.16)"),s.fill("side",s.Zs([["f0.42",.64],["f0.5",.74],["f0.74",.75],["f0.7",.66]]),...s.BLK),s.fill("side",s.Zs([["t-0.3",.95],["t0",.95],["t0",.82],["t-0.22",.84]]),"#3a0508",[0,.1,0]);for(let n=0;n<3;n++)s.glow("side",s.Zs([[`t${-.22+n*.08}`,.93],[`t${-.19+n*.08}`,.85]]),.016,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.4,.95],[.97,.96],[.97,.82],[.5,.83]],"#3a0508",[0,.1,0]);for(let n=0;n<5;n++)s.glow("back",[[.5+n*.1,.935],[.55+n*.1,.845]],.018,"#ff0000",0);s.fill("back",[[-.1,.23],[.84,.23],[.9,.36],[.7,.44],[-.1,.44]],...s.BLK);for(let n of[.52,.68])s.line("back",[[n,.32],[n+.001,.32]],.12,"#55585b",[0,.3,1]),s.line("back",[[n,.32],[n+.001,.32]],.09,"#050505",[0,.9,0])}),e("top",()=>{s.fill("top",s.Zs([["f0.2",0],["f0.2",.2],["f0.5",.26],["f0.5",0]]),...s.BLK),s.fill("top",s.Zs([["n0.1",.7],["n0.36",.9],["n0.3",1],["n0.0",.9]]),...s.GLASS)})}},extra:(s,t)=>[...t.mirrors(s,1.06,s.zf+1.14,.21,.135,"black"),{g:t.rbox(1.24,.03,.3,.014,0,1.415,s.zr+.62,.1),m:"paint"},...[-1,1].map(e=>({g:t.tube([[e*.56,1.45,s.zf+1.9],[e*.58,1.49,s.zf+2.1],[e*.58,1.49,s.zr+.1],[e*.56,1.43,s.zr+.35]],.014),m:"black"})),{g:t.rbox(.5,.05,.3,.02,0,.965,s.zf+.36,.09),m:"paint"}]},{id:"goyo",name:"SOLACE",kind:"\uBBF8\uB2C8\uBA40 \uC804\uAE30 \uC138\uB2E8",say:"\uACC4\uAE30\uD310\uB3C4 \uBC84\uD2BC\uB3C4 \uC5C6\uB2E4. \uBC14\uB78C \uC18C\uB9AC\uB9CC \uB0A8\uB294\uB2E4.",wall:"#e4e5e1",ink:"#3d4a4f",plate:"204\uD638 7788",ev:1,colors:["#e9e8e3","#aebdc4","#3e4a50","#d5b9a4","#17191b"],flake:.25,body:{L:4.7,W:1.87,H:1.44,wb:2.9,fo:.82,R:.345,tw:.24,sill:.17,roofW:1.14,shoulder:.93,noseLow:.18,tailLow:.26,noseW:.72,tailW:.8,nose:.75,tail:.6,planExp:2.2,flareF:.012,flareR:.018,crown:.045,rim:.75,top:[["n0",.56],["n0.08",.67],["n0.4",.79],["f0.2",.89],["f0.75",.965],["f1.4",.955],["r-0.2",1],["r0.5",1.03],["t-0.12",1],["t0",.9]],roof:[["f0.6",.955],["f0.95",1.13],["f1.45",1.355],["f1.95",1.438],["f2.4",1.43],["r-0.05",1.34],["r0.5",1.15],["t-0.22",1.01]],plateFy:.36,plateRy:.5},wheel:{t:"aero",n:6,w:.1,c:14474975,r:.45,m:.3},skin:{ws:"f1.5",rw:"r-0.1",roofGlass:1,flush:1,hood:"n0.34",dlo:[["f0.78",.99],["f1.4",1.27],["f1.95",1.37],["r-0.4",1.34],["r0.12",1.2],["r0.46",1.06],["r0.3",1.03],["r-0.8",.985]],pillars:["f1.98"],doors:[[["f0.72",.92],["f0.68",.55],["f0.78",.26],["f1.95",.25],["f1.98",.6],["f1.98",.98]],[["f1.98",.6],["f1.99",.26],["r-0.54",.26],["r-0.4",.56],["r-0.12",.82],["r-0.02",1]]],handles:[["f1.8",.86],["r-0.4",.875]],draw(s,t,e){e("front",()=>{s.fill("front",[[.42,.565],[.86,.6],[.86,.645],[.42,.61]],...s.GLASS,1),s.glow("front",[[.46,.588],[.82,.62]],.02,"#00ff00",0),s.fill("front",[[-.1,.19],[.62,.19],[.66,.25],[-.1,.27]],...s.BLK,0)}),e("side",()=>{s.fill("side",s.Zs([["n0.05",.61],["n0.36",.675],["n0.36",.72],["n0.05",.655]]),...s.GLASS,1),s.glow("side",s.Zs([["n0.1",.64],["n0.32",.69]]),.018,"#00ff00",0),s.glow("side",s.Zs([["t-0.36",.86],["t0",.855]]),.018,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.4,.83],[.95,.835],[.95,.88],[.4,.875]],"#2a0506",[0,.1,0],1),s.glow("back",[[.45,.853],[.94,.857]],.02,"#ff0000",0),s.fill("back",[[-.1,.26],[.7,.26],[.74,.34],[-.1,.36]],...s.BLK,0)}),e("top",()=>{s.fill("top",s.Zs([["n0.2",.5],["n0.6",.8],["n0.55",.86],["n0.16",.6]]),...s.GLASS,1),s.glow("top",s.Zs([["n0.24",.58],["n0.5",.78]]),.018,"#00ff00",0)})}},extra:(s,t)=>[...t.mirrors(s,1.03,s.zf+.98,.19,.11)]},{id:"dungji",name:"HARBOR 7",kind:"7\uC778\uC2B9 SUV",say:"\uB192\uC774 \uC549\uC544 \uBA40\uB9AC \uBCF8\uB2E4. \uBD80\uB4DC\uB7FD\uACE0 \uB4E0\uB4E0\uD558\uB2E4.",wall:"#8fa48a",ink:"#fbf6e9",plate:"312\uBB34 5512",colors:["#6f8474","#efeee9","#37474f","#8c5a3c","#1c1e20"],flake:.3,body:{L:4.92,W:1.95,H:1.75,wb:2.96,fo:.88,R:.375,tw:.25,sill:.25,roofW:1.34,shoulder:.95,noseLow:.24,tailLow:.32,noseW:.86,tailW:.9,nose:.42,tail:.3,planExp:2.9,flareF:.03,flareR:.035,crown:.055,crownR:.06,rim:.74,mid:1,top:[["n0",.82],["n0.05",.96],["n0.3",1.04],["f0.4",1.11],["f0.85",1.15],["f1.4",1.13],["r0.1",1.15],["t-0.05",1.13],["t0",1]],roof:[["f0.82",1.155],["f1.04",1.33],["f1.42",1.63],["f1.85",1.735],["r-0.4",1.75],["r0.5",1.71],["r0.8",1.62],["t-0.06",1.16]],plateFy:.5,plateRy:.86},wheel:{t:"spoke",n:5,w:.26,c:11186355,r:.3},skin:{ws:"f1.46",rw:"r0.68",trim:"chrome",clad:.1,hood:"n0.16",dlo:[["f0.9",1.18],["f1.36",1.55],["f1.8",1.665],["r-0.4",1.68],["r0.42",1.64],["r0.62",1.24],["r0.5",1.19]],pillars:["f1.98","r-0.02"],doors:[[["f0.74",1.1],["f0.7",.66],["f0.76",.36],["f1.95",.35],["f1.98",.7],["f1.98",1.17]],[["f1.98",.7],["f1.98",.36],["r-0.5",.36],["r-0.42",.7],["r-0.1",.94],["r-0.03",1.18]]],handles:[["f1.8",1.02],["r-0.34",1.03]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.62],[.5,.62],[.54,.68],[.54,.84],[.5,.88],[-.1,.88]],...s.BLK);for(let n=0;n<5;n++)for(let i=0;i<9;i++)s.line("front",[[.03+i*.06,.655+n*.048],[.05+i*.06,.655+n*.048]],.014,"#9aa0a3",[0,.25,.9]);for(let n of[.76])s.fill("front",[[.62,n-.09],[.92,n-.08],[.92,n+.11],[.62,n+.1]],...s.GLASS),s.glow("front",[[.66,n-.055],[.87,n-.05],[.87,n+.075],[.66,n+.07]],.016,"#001000",1),s.glow("front",[[.66,n-.055],[.87,n-.05],[.87,n+.075],[.66,n+.07],[.66,n-.055]],.016,"#00ff00",0),s.glow("front",[[.73,n],[.8,n+.003]],.05,"#00e000",0);s.fill("front",[[-.1,.26],[.88,.26],[.88,.4],[.6,.44],[-.1,.44]],...s.MAT)}),e("side",()=>{s.fill("side",s.Zs([["n0",.68],["n0.24",.7],["n0.24",.88],["n0",.87]]),...s.GLASS),s.fill("side",s.Zs([["t-0.2",1.08],["t0",1.08],["t0",.84],["t-0.2",.84]]),"#3a0508",[0,.1,0]),s.glow("side",s.Zs([["t-0.16",1.05],["t0",1.05]]),.014,"#ff0000",0),s.glow("side",s.Zs([["t-0.16",.87],["t0",.87]]),.014,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.62,1.08],[.97,1.08],[.97,.84],[.62,.84]],"#3a0508",[0,.1,0]),s.glow("back",[[.66,1.05],[.95,1.05],[.95,.87],[.66,.87],[.66,1.05]],.018,"#ff0000",0),s.fill("back",[[-.1,.32],[.9,.32],[.9,.48],[-.1,.5]],...s.MAT)})}},extra:(s,t)=>[...t.mirrors(s,1.24,s.zf+1.06,.225,.165),...[-1,1].map(e=>({g:t.tube([[e*.66,1.72,s.zf+1.75],[e*.67,1.785,s.zf+1.95],[e*.67,1.795,s.zr+.2],[e*.66,1.72,s.zr+.45]],.018),m:"chrome"}))]},{id:"bawi",name:"CRAGG",kind:"\uC815\uD1B5 \uC624\uD504\uB85C\uB354",say:"\uD3EC\uC7A5\uB3C4\uB85C\uAC00 \uB05D\uB098\uB294 \uACF3\uC5D0\uC11C \uC2DC\uC791\uD55C\uB2E4. \uBB35\uC9C1\uD55C \uB514\uC824.",wall:"#b5652b",ink:"#1f1a15",plate:"71\uBCF4 8008",colors:["#b8643a","#cbb98f","#4a5a43","#e6e4dc","#23262a"],flake:0,body:{L:4.46,W:1.92,H:1.92,wb:2.68,fo:.72,R:.43,tw:.29,sill:.42,roofW:1.5,shoulder:.97,noseLow:.46,tailLow:.48,noseW:.93,tailW:.95,nose:.16,tail:.12,planExp:3,flareF:.02,flareR:.02,crown:.03,crownR:.03,rim:.6,mid:1,inset:-.04,top:[["n0",1],["n0.03",1.13],["n0.12",1.17],["f0.8",1.215],["f1.1",1.2],["r0",1.2],["t-0.02",1.2],["t0",1.1]],roof:[["f0.74",1.225],["f0.8",1.36],["f1.0",1.82],["f1.16",1.9],["r-0.4",1.92],["r0.5",1.9],["t-0.12",1.86],["t-0.02",1.22]],plateFy:.62,plateRy:.62,plateF:-.07,vback:1},wheel:{t:"disc",n:8,w:.08,c:2763564,r:.5,m:.6},skin:{ws:"f1.02",rw:"t-0.13",trim:"black",clad:.09,hood:"n0.08",roofCol:["#ece8dc",[0,.4,0]],dlo:[["f0.92",1.24],["f1.06",1.76],["f1.2",1.82],["r0.62",1.82],["t-0.12",1.8],["t-0.12",1.26]],pillars:["f1.82","r-0.0"],doors:[[["f0.72",1.16],["f0.72",.6],["f0.8",.5],["f1.78",.5],["f1.82",.6],["f1.82",1.24]],[["f1.82",.6],["f1.86",.5],["r-0.52",.5],["r-0.44",.8],["r-0.06",1],["r-0.0",1.24]]],handles:[["f1.68",1.08],["r-0.2",1.08]],draw(s,t,e){e("front",()=>{s.fill("front",[[-.1,.8],[.9,.8],[.9,1.06],[-.1,1.06]],...s.MAT);for(let n of[.87,.93,.99])s.line("front",[[-.1,n],[.52,n]],.022,"#fff",[1,.5,0]);s.fill("front",[[.6,.83],[.86,.83],[.86,1.03],[.6,1.03]],...s.GLASS),s.glow("front",[[.63,.86],[.83,1]],.026,"#00ff00",0),s.glow("front",[[.83,.86],[.63,1]],.026,"#00ff00",0),s.fill("front",[[-.1,.46],[1,.46],[1,.72],[-.1,.74]],...s.MAT)}),e("side",()=>{s.line("side",s.Zs([["f0.5",1.12],["t-0.1",1.12]]),.012,"rgba(0,0,0,.35)"),s.fill("side",s.Zs([["f0.46",.94],["f0.66",.94],["f0.66",1.08],["f0.46",1.08]]),...s.MAT),s.glow("side",s.Zs([["t-0.08",1],["t-0.02",.88]]),.03,"#ff0000",0)}),e("back",()=>{s.fill("back",[[.76,.82],[.93,.82],[.93,1.08],[.76,1.08]],"#3a0508",[0,.1,0]),s.glow("back",[[.79,.85],[.9,1.05]],.026,"#ff0000",0),s.glow("back",[[.9,.85],[.79,1.05]],.026,"#ff0000",0),s.fill("back",[[-.1,.48],[1,.48],[1,.72],[-.1,.72]],...s.MAT),s.fill("back",[[-.1,1.27],[.75,1.27],[.69,1.8],[-.1,1.8]],...s.BLK),s.fill("back",[[-.1,1.3],[.71,1.3],[.655,1.77],[-.1,1.77]],...s.GLASS)}),e("top",()=>{s.fill("top",s.Zs([["f0.1",.1],["f0.1",.42],["f0.62",.42],["f0.62",.1]]),...s.MAT)})}},extra:(s,t)=>{let e=[...t.mirrors(s,1.36,s.zf+.98,.2,.2,"black",.03)],n=1.99,i=s.zf+1.2,r=s.zT-.16;for(let o of[-1,1])e.push({g:t.tube([[o*.68,n,i],[o*.68,n,(i+r)/2],[o*.68,n,r]],.018),m:"black"});for(let o=0;o<6;o++)e.push({g:t.rbox(1.36,.022,.05,.01,0,n,i+(r-i)*o/5),m:"black"});e.push({g:t.rbox(1.2,.075,.07,.02,0,2.03,i-.05),m:"black"});for(let o=0;o<6;o++)e.push({g:t.rbox(.15,.05,.02,.01,-.475+o*.19,2.03,i-.085),m:"chrome"});return e.push({g:t.rbox(1.86,.16,.16,.03,0,.6,s.zN-.03),m:"black"}),e.push({g:t.tube([[-.36,.6,s.zN-.12],[-.36,.98,s.zN-.1],[.36,.98,s.zN-.1],[.36,.6,s.zN-.12]],.024,30),m:"black"}),e}},{id:"beom",name:"RAGNA X10",kind:"V10 \uC288\uD37C\uCE74",say:"8,800 \uD68C\uC804\uAE4C\uC9C0 \uC62C\uB77C\uAC00\uB294 \uC790\uC5F0\uD761\uAE30 10\uAE30\uD1B5.",wall:"#17130f",ink:"#f08a12",plate:"01\uD638 1010",colors:["#e07b0c","#efece4","#2c3a2e","#111214","#a11621"],flake:.25,body:{L:4.58,W:2.03,H:1.15,wb:2.68,fo:1.02,R:.355,tw:.31,sill:.13,roofW:.98,shoulder:.9,noseLow:.12,tailLow:.26,noseW:.8,tailW:.93,nose:.6,tail:.18,fendF:.055,fendR:.06,flareF:.03,flareR:.05,wasp:.94,crown:0,crownR:.03,rim:.78,gb:.9,top:[["n0",.3],["n0.06",.4],["n0.5",.56],["f0.0",.68],["f0.4",.77],["f0.9",.8],["r-0.6",.86],["r0.1",.9],["t-0.1",.86],["t0",.78]],roof:[["f0.24",.73],["f0.6",.89],["f1.12",1.1],["f1.5",1.146],["f1.85",1.12],["r-0.2",1.02],["r0.3",.94],["t-0.24",.89]],plateFy:.22,plateRy:.36},wheel:{t:"twin",n:5,w:.12,c:1842463,cal:15763986,r:.3},skin:{ws:"f1.16",rw:"f1.9",noRear:1,trim:"black",hood:"n0.3",dlo:[["f0.56",.83],["f1.08",1.04],["f1.5",1.085],["f1.86",1.05],["r-0.34",.92],["f1.7",.875]],pillars:[],doors:[[["f0.5",.78],["f0.52",.45],["f0.66",.2],["f1.7",.2],["f1.86",.5],["f1.8",.87]]],handles:[],draw(s,t,e){e("front",()=>{s.fill("front",[[.4,.13],[.95,.15],[.98,.36],[.62,.27]],...s.BLK),s.fill("front",[[-.1,.13],[.34,.13],[.3,.2],[-.1,.2]],...s.BLK);for(let n=0;n<3;n++)s.glow("front",[[.62+n*.1,.4+n*.03],[.74+n*.09,.39+n*.035]],.013,"#00ff00",0)}),e("side",()=>{s.fill("side",s.Zs([["f1.62",.3],["f1.72",.82],["r-0.36",.86],["r-0.44",.55],["r-0.6",.3]]),...s.BLK),s.slats("side",s.Zs([["f1.62",.3],["f1.72",.82],["r-0.36",.86],["r-0.44",.55],["r-0.6",.3]]),0,7,"d","rgba(255,255,255,.12)");for(let n=0;n<6;n++){let i=.62+n*.17;s.fill("side",s.Zs([[`f${i}`,.16],[`f${i+.06}`,.16],[`f${i+.14}`,.33-n%2*.05],[`f${i+.05}`,.27]]),...s.BLK)}s.fill("side",s.Zs([["n0.36",.46],["n0.86",.64],["n0.8",.55],["n0.45",.41]]),...s.GLASS);for(let n=0;n<3;n++)s.glow("side",s.Zs([[`n${.42+n*.12}`,.445+n*.03],[`n${.5+n*.12}`,.51+n*.035]]),.014,"#00ff00",0);s.fill("side",s.Zs([["r0.48",.2],["t0",.24],["t0",.5],["r0.52",.42]]),...s.BLK),s.glow("side",s.Zs([["t-0.2",.76],["t0",.74]]),.014,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.26],[1,.26],[1,.72],[-.1,.76]],...s.BLK),s.slats("back",[[-.1,.5],[1,.5],[1,.7],[-.1,.7]],0,7,"h","rgba(255,255,255,.12)");for(let n=0;n<3;n++)s.glow("back",[[.55+n*.13,.69],[.66+n*.12,.6]],.02,"#ff0000",0);for(let n of[.1,.24])s.line("back",[[n,.55],[n+.001,.55]],.13,"#8d7b5c",[0,.25,1]),s.line("back",[[n,.55],[n+.001,.55]],.1,"#030303",[0,.9,0])}),e("top",()=>{s.fill("top",s.Zs([["f1.92",-.1],["f1.92",.34],["t-0.22",.46],["t-0.22",-.1]]),...s.BLK);for(let n=0;n<5;n++)s.fill("top",s.Zs([[`f${2+n*.26}`,0],[`f${2.12+n*.26}`,0],[`f${2.26+n*.26}`,.38],[`f${2.12+n*.26}`,.38]]),"#fff",[1,.4,0]);s.fill("top",s.Zs([["n0.34",.56],["n0.9",.8],["n0.8",.9],["n0.34",.78]]),...s.GLASS);for(let n=0;n<3;n++)s.glow("top",s.Zs([[`n${.42+n*.14}`,.66+n*.05],[`n${.5+n*.14}`,.8+n*.03]]),.016,"#00ff00",0);s.fill("top",s.Zs([["f0.12",.12],["f-0.3",.2],["f-0.3",.5],["f0.1",.42]]),...s.BLK)})}},extra:(s,t)=>[...t.mirrors(s,.93,s.zf+.7,.19,.1,"black",.08),{g:t.rbox(1.7,.022,.26,.01,0,1.08,s.zT-.14,.12),m:"black"},...[-1,1].map(e=>({g:t.rbox(.025,.22,.2,.01,e*.6,.97,s.zT-.16,.2),m:"black"})),{g:t.rbox(1.76,.02,.2,.008,0,.115,s.zN+.12),m:"black"}]},{id:"dokkaebi",name:"GLITCH",kind:"\uACE0\uC131\uB2A5 \uC804\uAE30 \uD574\uCE58\uBC31",say:"\uC804\uAE30\uCC28\uC778\uB370 \uC5D4\uC9C4 \uC18C\uB9AC\uC640 \uBCC0\uC18D \uCDA9\uACA9\uAE4C\uC9C0 \uD749\uB0B4 \uB0B8\uB2E4.",wall:"#2433d6",ink:"#c8ff3e",plate:"66\uD5C8 0666",ev:1,colors:["#2b49e0","#c8ff3e","#f0f0ee","#121318","#d13c8c"],flake:.4,body:{L:4.36,W:1.92,H:1.5,wb:2.76,fo:.78,R:.36,tw:.27,sill:.18,roofW:1.2,shoulder:.93,noseLow:.16,tailLow:.25,noseW:.86,tailW:.92,nose:.4,tail:.24,fendF:.03,fendR:.05,flareF:.07,flareR:.09,wasp:.95,crown:.04,rim:.74,mid:1,top:[["n0",.68],["n0.05",.79],["n0.24",.87],["f0.3",.945],["f0.8",.99],["f1.3",.985],["r-0.1",1.04],["r0.4",1.06],["t-0.06",1.03],["t0",.92]],roof:[["f0.7",.995],["f1.0",1.18],["f1.4",1.41],["f1.85",1.49],["r-0.4",1.475],["r0.22",1.4],["r0.5",1.27],["t-0.12",1.06]],plateFy:.4,plateRy:.5},wheel:{t:"taper",n:5,w:.2,c:1381914,cal:13172542,r:.35,m:.7},skin:{ws:"f1.44",rw:"r0.2",trim:"black",roofCol:["#101114",[0,.2,.1]],flush:1,hood:"n0.16",dlo:[["f0.82",1.02],["f1.36",1.33],["f1.8",1.42],["r-0.4",1.405],["r0.14",1.26],["r0.06",1.12],["r-0.6",1.05]],pillars:["f1.9"],doors:[[["f0.72",.95],["f0.68",.55],["f0.76",.28],["f1.86",.27],["f1.9",.6],["f1.9",1.04]],[["f1.9",.6],["f1.92",.28],["r-0.52",.28],["r-0.42",.6],["r-0.14",.9],["r-0.1",1.08]]],handles:[["f1.72",.9],["r-0.36",.92]],draw(s,t,e){let n=(i,r,o,a,l,c)=>{let h=[];for(let u=0;u<=28;u++){let d=u/28*6.283;h.push([r+Math.cos(d)*a,o+Math.sin(d)*a])}s.glow(i,h,l,c,0)};e("front",()=>{s.fill("front",[[-.1,.62],[.95,.66],[.95,.83],[-.1,.77]],...s.BLK),n("front",.7,.735,.066,.015,"#00ff00"),s.glow("front",[[.7,.7],[.675,.735],[.7,.78],[.722,.735]],0,"#00c000",1,1);for(let i=0;i<6;i++)s.glow("front",[[.05+i*.09,.69],[.07+i*.09,.725]],.01,"#006000",0);s.fill("front",[[-.1,.18],[.6,.18],[.8,.26],[.84,.48],[.7,.44],[.56,.34],[-.1,.34]],...s.BLK),s.line("front",[[-.1,.17],[.86,.17]],.02,"#c8ff3e",[0,.4,0])}),e("side",()=>{s.fill("side",s.Zs([["n0",.83],["n0.36",.83],["n0.3",.7],["n0",.66]]),...s.BLK),s.glow("side",s.Zs([["n0.06",.76],["n0.24",.775]]),.014,"#00ff00",0),s.line("side",s.Zs([["f0.44",.235],["r-0.44",.235]]),.02,"#c8ff3e",[0,.4,0]),s.fill("side",s.Zs([["t-0.24",.99],["t0",.99],["t0",.82],["t-0.2",.82]]),...s.BLK),s.glow("side",s.Zs([["t-0.18",.905],["t0",.905]]),.018,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.8],[.97,.8],[.97,.99],[-.1,.96]],...s.BLK),n("back",.72,.89,.062,.017,"#ff0000"),s.glow("back",[[.72,.85],[.69,.885],[.72,.93],[.745,.885]],0,"#c00000",1,1);for(let i=0;i<5;i++)s.glow("back",[[.05+i*.1,.87],[.07+i*.1,.9]],.01,"#a00000",0);s.fill("back",[[-.1,.25],[.9,.25],[.92,.42],[-.1,.42]],...s.BLK),s.line("back",[[-.1,.24],[.86,.24]],.02,"#c8ff3e",[0,.4,0])}),e("top",()=>{s.fill("top",s.Zs([["f0.1",.2],["f0.5",.24],["f0.46",.42],["f0.14",.34]]),...s.BLK)})}},extra:(s,t)=>{let e=[...t.mirrors(s,1.06,s.zf+1,.2,.125,"black")];for(let n of[-1,1])e.push({g:t.tube([[n*.4,1.4,s.zr+.3],[n*.48,1.47,s.zr+.44],[n*.54,1.53,s.zr+.58]],.03,16,10),m:"black"});return e.push({g:t.rbox(1.24,.028,.3,.012,0,1.43,s.zr+.4,.14),m:"black"}),e}},{id:"mulgyeol",name:"UNDINE",kind:"\uC804\uAE30 \uADF8\uB79C\uB4DC \uD22C\uC5B4\uB7EC",say:"\uD398\uB2EC \uD558\uB098\uB85C \uAC00\uACE0 \uC120\uB2E4. \uBA40\uB9AC \uAC08\uC218\uB85D \uD3B8\uD558\uB2E4.",wall:"#2d6c78",ink:"#e9f3ea",plate:"129\uD558 3030",ev:1,colors:["#7fb5ae","#e8e6de","#25424a","#c88f73","#1a1d1f"],flake:.45,body:{L:4.76,W:1.93,H:1.55,wb:2.92,fo:.84,R:.375,tw:.25,sill:.21,roofW:1.18,shoulder:.92,noseLow:.2,tailLow:.3,noseW:.78,tailW:.84,nose:.6,tail:.5,fendF:.03,fendR:.045,flareF:.035,flareR:.05,wasp:.96,crown:.04,rim:.76,top:[["n0",.62],["n0.08",.75],["n0.4",.88],["f0.1",.97],["f0.7",1.03],["f1.5",.985],["r-0.6",1],["r0.1",1.075],["r0.6",1.07],["t-0.1",1.01],["t0",.9]],roof:[["f0.6",1.03],["f0.92",1.2],["f1.4",1.44],["f1.85",1.54],["f2.3",1.545],["r0.0",1.43],["r0.5",1.25],["t-0.22",1.06]],plateFy:.4,plateRy:.54},wheel:{t:"turbine",n:7,w:.2,c:11844539,r:.3},skin:{ws:"f1.46",rw:"r-0.02",roofGlass:1,flush:1,hood:"n0.28",dlo:[["f0.8",1.05],["f1.36",1.36],["f1.85",1.475],["r-0.4",1.445],["r0.1",1.29],["r0.36",1.13],["r0.2",1.1],["r-0.6",1.03],["f1.6",1.015]],pillars:["f1.98"],doors:[[["f0.72",.98],["f0.68",.6],["f0.78",.31],["f1.95",.3],["f1.98",.6],["f1.98",1.02]],[["f1.98",.6],["f1.99",.31],["r-0.52",.31],["r-0.4",.6],["r-0.14",.88],["r-0.04",1.05]]],handles:[["f1.8",.92],["r-0.36",.93]],draw(s,t,e){let n=(i,r,o,a,l,c=0,h=40)=>{let u=[];for(let d=0;d<=h;d++){let f=d/h;u.push([i+(r-i)*f,o+Math.sin(f*l*6.283+c)*a])}return u};e("front",()=>{s.fill("front",[[0,.6],[.9,.66],[.92,.735],[0,.67]],...s.GLASS,1),s.glow("front",n(.02,.9,.665,.018,1.5).map(([i,r],o)=>[i,r+i*.035]),.013,"#00ff00",0),s.fill("front",[[-.1,.21],[.7,.21],[.78,.28],[.6,.33],[-.1,.33]],...s.BLK,0)}),e("side",()=>{let i=n(t.zf+.42,t.zr-.42,.4,.035,1);s.fill("side",[[t.zf+.42,.1],...i,[t.zr-.42,.1]],"#1b2426",[0,.4,.1]),s.fill("side",s.Zs([["n0.05",.7],["n0.5",.81],["n0.5",.86],["n0.05",.76]]),...s.GLASS,1),s.glow("side",n(t.zN+.06,t.zN+.48,.73,.01,1).map(([r,o])=>[r,o+(r-t.zN)*.2]),.012,"#00ff00",0),s.glow("side",n(t.zT-.5,t.zT,.9,.012,1),.014,"#ff0000",0)}),e("back",()=>{s.fill("back",[[-.1,.84],[.98,.86],[.98,.945],[-.1,.92]],...s.GLASS,0),s.glow("back",n(0,.98,.892,.02,1.5),.016,"#ff0000",0),s.fill("back",[[-.1,.3],[.8,.3],[.84,.42],[-.1,.42]],...s.BLK)}),e("top",()=>{s.fill("top",s.Zs([["n0.24",.56],["n0.75",.84],["n0.68",.9],["n0.2",.66]]),...s.GLASS,1),s.glow("top",s.Zs([["n0.28",.62],["n0.5",.77],["n0.68",.85]]),.013,"#00ff00",0,1)})}},extra:(s,t)=>[...t.mirrors(s,1.1,s.zf+1,.2,.12)]},{id:"baram",name:"WISP",kind:"\uACBD\uB7C9 \uB85C\uB4DC\uC2A4\uD130",say:"990 kg. \uC9C0\uBD95\uC744 \uC5F4\uACE0 \uC190\uC73C\uB85C \uBCC0\uC18D\uD55C\uB2E4. 4\uAE30\uD1B5 \uC218\uB3D9.",wall:"#a9cfe4",ink:"#b3202a",plate:"46\uB9C8 1989",colors:["#b3202a","#9cc3d6","#f1ecdf","#1f3a2e","#15171a"],flake:0,body:{L:3.96,W:1.73,H:1.21,wb:2.32,fo:.76,R:.31,tw:.2,sill:.17,roofW:1,shoulder:.9,noseLow:.17,tailLow:.28,noseW:.72,tailW:.76,nose:.6,tail:.55,planExp:2.1,fendF:.045,fendR:.05,flareF:.02,flareR:.03,wasp:.96,crown:.045,rim:.7,top:[["n0",.46],["n0.07",.58],["n0.35",.7],["f0.1",.79],["f0.7",.865],["f1.1",.85],["r-0.4",.86],["r0.1",.9],["r0.5",.86],["t-0.1",.77],["t0",.68]],roof:[["f0.72",.87],["f1.1",1.18],["f1.2",1.21],["r0.02",.9]],plateFy:.3,plateRy:.42},wheel:{t:"spoke",n:8,w:.12,c:13817043,r:.3,deep:.6},skin:{open:1,ws:"f1.1",rw:"r-0.1",hood:"n0.3",dlo:null,doors:[[["f0.72",.84],["f0.68",.5],["f0.78",.24],["r-0.62",.24],["r-0.46",.5],["r-0.44",.88]]],handles:[["r-0.6",.78]],trim:"chrome",draw(s,t,e){let n=(i,r,o,a,l,c,h)=>{let u=[];for(let d=0;d<24;d++){let f=d/24*6.283,p=Math.cos(f)*a,m=Math.sin(f)*l;u.push([r+p*Math.cos(c)-m*Math.sin(c),o+p*Math.sin(c)+m*Math.cos(c)])}h(u)};e("front",()=>{s.fill("front",[[-.1,.24],[.26,.24],[.4,.3],[.36,.42],[-.1,.44]],...s.BLK,1),s.line("front",[[-.1,.335],[.37,.335]],.012,...s.CHR),n("front",.66,.56,.115,.066,.3,i=>{s.fill("front",i,...s.GLASS)}),n("front",.66,.56,.062,.046,.3,i=>s.glow("front",i,0,"#00ff00",1)),s.fill("front",[[.52,.22],[.72,.24],[.72,.31],[.54,.29]],...s.BLK,1)}),e("side",()=>{n("side",t.zN+.3,.6,.14,.05,.35,i=>s.fill("side",i,...s.GLASS)),s.line("side",s.Zs([["f0.44",.6],["f0.64",.64]]),.03,...s.BLK),n("side",t.zT-.14,.66,.05,.045,0,i=>s.glow("side",i,0,"#ff0000",1))}),e("back",()=>{n("back",.62,.66,.062,.05,0,i=>{s.fill("back",i,"#3a0508",[0,.1,0]),s.glow("back",i,0,"#ff0000",1)}),n("back",.46,.655,.045,.042,0,i=>{s.fill("back",i,"#3a0508",[0,.1,0]),s.glow("back",i,0,"#900000",1)}),s.fill("back",[[-.1,.28],[.6,.28],[.62,.33],[-.1,.34]],...s.BLK),s.line("back",[[.4,.31],[.401,.31]],.09,...s.CHR),s.line("back",[[.4,.31],[.401,.31]],.065,"#050505",[0,.9,0])}),e("top",()=>{n("top",t.zN+.42,.66,.15,.07,.6,i=>s.fill("top",i,...s.GLASS)),n("top",t.zN+.42,.66,.08,.045,.6,i=>s.glow("top",i,0,"#00ff00",1))})}},extra:(s,t)=>{let e=s.zf+.76,n=.66;return[...t.mirrors(s,.93,s.zf+.92,.15,.1,"chrome"),{g:t.tube([[-n,.87,e],[-n+.05,1.12,e+.27],[-n+.12,1.2,e+.36],[0,1.215,e+.36],[n-.12,1.2,e+.36],[n-.05,1.12,e+.27],[n,.87,e]],.017,60),m:"chrome"},...[-1,1].map(i=>({g:t.tube([[i*.34-.18,.86,s.zr-.14],[i*.34-.16,1.06,s.zr-.16],[i*.34,1.12,s.zr-.17],[i*.34+.16,1.06,s.zr-.16],[i*.34+.18,.86,s.zr-.14]],.022,30),m:"chrome"}))]}}];var oi=(s,t,e=28)=>new Kt(s,s,t,e).rotateX(Math.PI/2),me=(s,t,e,n,i,r=0)=>s.rbox(t,e,.003,.0012,n,i,0,0,0,r),nh={yuseong:{ey:1.115,ez:.36,top:"#23292a",low:"#2c3536",trim:{t:"carbon",c:0,k:9},acc:"#ff6a3d",amb:"#ff6a3d",roof:"#33383a",seat:"#8d3a22",sleeve:"#20282b",metal:"#8d9294",glassRoof:1,dash:{crest:-.262,edgeY:-.33,trimH:.05,hood:.018,hoodW:.24,tilt:.03,drop:.03,wave:.012,wavePh:1.2},vents:[{x:.36,w:.42,h:.018,n:1,y:-.012},{x:.86,w:.26,h:.018,n:1,y:-.012},{x:-.31,w:.16,h:.018,n:1,y:-.012}],cluster:{t:"panel",style:"comet",w:.4,h:.112,curve:.035,z:-.79,y:-.3},screen:{w:.29,h:.125,x:.43,y:-.345,z:-.63,r:.02,rx:-.16,col:{line:"#ff7a4a",bg:"#07100f"}},wheel:{t:3,R:.178,g:.0172,flat:.82,y:-.34,z:-.5,tilt:.33,split:1,mark:1},gear:"stub",console:{y:-.5,rise:.06,w:.23},mark:s=>[oi(.006,.004).translate(.014,.004,0),...[0,1,2].map(t=>me(s,.03-t*.006,.0022,-.006-t*.002,.009-t*.005,.12))]},solgae:{ey:1.175,ez:.42,top:"#26282b",low:"#4c1a20",trim:{t:"alu",c:"#8c9093",k:2},acc:"#c23a3f",amb:"#ff3b2f",roof:"#3a3d42",seat:"#5a1a20",sleeve:"#a9a8a4",dash:{hood:.05,hoodW:.2,hoodP:5,tilt:.09,trimH:.07},vents:[{x:.3,w:.13,h:.05,n:5},{x:.44,w:.13,h:.05,n:5},{x:-.33,w:.13,h:.05,n:5},{x:1.02,w:.15,h:.05,n:5}],cluster:{t:"dials",w:.32,h:.13,ink:"#f4efe4",needle:"#ff3a24",face:"#0c0c0d",face1:"#1a1b1d",dials:[{x:-.093,y:.002,r:.057,src:"spd",max:280,major:7,minor:4,div:1,fs:.155,label:"km/h"},{x:.093,y:.002,r:.057,src:"rpm",max:8e3,major:8,div:1e3,redFrom:7e3,label:"\xD71000"}],lcd:{w:.052,h:.088,y:0}},screen:{w:.24,h:.125,x:.4,y:-.268,z:-.625,ry:0,col:{line:"#ff5b4a",bg:"#121214"}},wheel:{t:3,R:.18,g:.0182,mark:0,split:1},paddle:"black",gear:"lever",console:{x:0},mark:s=>[me(s,.03,.005,-.012,.004,.45),me(s,.03,.005,.012,.004,-.45),me(s,.012,.004,0,-.006)]},gureum:{ey:1.235,ez:.52,top:"#2a3340",low:"#a3947a",trim:{t:"wood",c:"#6a4426",dark:"#26140a",k:1.3,open:1.4,r:.5},acc:"#c8b08a",amb:"#ffd9a0",roof:"#b8ad98",seat:"#a89a80",topT:"leather",sleeve:"#2b3340",metal:"#cfc4ae",dash:{crest:-.265,edgeY:-.32,trimH:.135,hood:.028,hoodW:.25,tilt:0,drop:0,lowY:-.62},vents:[{x:.24,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:.54,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:-.36,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:1.1,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"}],cluster:{t:"dials",w:.36,h:.13,ink:"#2b2620",needle:"#8c2f1c",face:"#efe6d2",face1:"#faf4e6",bg:"#20262e",red:"#8c2f1c",ringM:"metal",rim:.06,dials:[{x:-.108,y:0,r:.056,src:"spd",max:260,major:13,minor:2,skip:2,fs:.15,weight:500},{x:.108,y:0,r:.056,src:"rpm",max:7e3,major:7,minor:2,div:1e3,weight:500,redFrom:6200}],lcd:{w:.075,h:.092,bg:"#20262e",ink:"#f3e8cf"}},screen:{w:.215,h:.115,x:.415,y:-.415,z:-.64,rx:-.12,ry:0,r:.006,col:{line:"#e9c488",bg:"#1a212a"}},wheel:{t:2,R:.192,g:.0155,col:"#a99c84",hub:"#a99c84",bump:0,y:-.35,tilt:.45},gear:"knob",console:{w:.28,rise:.12,y:-.56},mark:s=>[oi(.009,.003).translate(-.007,0,0),oi(.011,.003).translate(.006,.003,0),me(s,.034,.004,0,-.008)],extra:({add:s,KIT:t,prof:e,E:n,face:i})=>{let r=i(n.x+.39,0,0),o=new qe(.021,.003,10,30);o.translate(r[0],r[1]+.004,r[2]+.01),s("metal",o);let a=oi(.02,.006);a.translate(r[0],r[1]+.004,r[2]+.008),s("seat",a),s("black",t.rbox(.0018,.013,.002,8e-4,r[0],r[1]+.009,r[2]+.013),t.rbox(.011,.0018,.002,8e-4,r[0]+.004,r[1]+.004,r[2]+.013))}},dambi:{ey:1.045,ez:.38,top:"#2a2824",low:"#4b3a22",trim:{t:"cloth",c:"#7a6428",k:9},acc:"#d39a13",roof:"#35332f",seat:"#6b5524",seatT:"cloth",sleeve:"#7b2d20",metal:"#c5b48a",dash:{crest:-.25,edgeY:-.285,trimH:.085,hood:.045,hoodW:.17,hoodP:2.4,tilt:0,crestZ:-.9,edgeZ:-.69},vents:[{t:"round",x:.27,r:.032},{t:"round",x:.43,r:.032},{t:"round",x:-.29,r:.032},{t:"round",x:.98,r:.032}],cluster:{t:"dials",w:.33,h:.16,y:-.312,ink:"#f6e6a8",needle:"#fff1c4",face:"#121110",face1:"#1d1b18",ringM:"metal",dials:[{x:0,y:.004,r:.07,src:"rpm",max:9e3,major:9,div:1e3,redFrom:8400,fs:.16,skip:1},{x:-.116,y:-.012,r:.043,src:"spd",max:320,major:8,minor:2,skip:2,fs:.2},{x:.116,y:-.012,r:.043,src:"fuel",max:100,major:4,minor:2,fs:.2,label:"\uAE30\uB984",ly:.45}],lcd:{w:.034,h:.036,y:-.034,bg:"#121110",ink:"#f6e6a8"}},wheel:{t:3,R:.176,g:.0175,y:-.33,z:-.5,tilt:.36,mark:1},paddle:"black",gear:"lever",console:{w:.17,y:-.56,rise:.05},rear:{w:.2,h:.05},mark:s=>[me(s,.026,.004,0,.006),me(s,.018,.004,.004,0),me(s,.01,.004,.008,-.006)]},salk:{ey:1.215,ez:.42,top:"#282b25",low:"#34382e",trim:{t:"alu",c:"#5d6350",k:2},acc:"#cfe36a",amb:"#cfe36a",roof:"#3a3d34",seat:"#3a4030",seatT:"cloth",sleeve:"#9a9586",dash:{hood:.036,hoodW:.23,hoodP:8,trimH:.06,tilt:.05,edgeY:-.31,lowY:-.58},vents:[{x:.29,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:.46,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:-.33,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:.98,w:.16,h:.044,n:7,dir:"v",slant:.35}],cluster:{t:"panel",style:"wideDial",w:.33,h:.13,curve:.004},screen:{w:.235,h:.135,x:.4,y:-.268,z:-.625,ry:0,r:.006,col:{line:"#cfe36a",bg:"#11140e"}},wheel:{t:3,R:.18,g:.0178,flat:.86,split:1,mark:1},paddle:"black",gear:"stub",console:{y:-.55},mark:s=>[0,1,2].map(t=>me(s,.004,.026-t*.004,-.01+t*.01,0,-.3)),extra:({add:s,KIT:t,E:e})=>{s("black",t.rbox(.05,.05,.04,.02,e.x-.36,e.y-.15,e.z-.76,0,.5));let n=new qe(.023,.003,8,26);n.rotateY(.5),n.translate(e.x-.35,e.y-.15,e.z-.738),s("metal",n)}},goyo:{ey:1.2,ez:.44,top:"#8d928d",low:"#a5a79f",topT:"cloth",trim:{t:"wood",c:"#c9b28c",dark:"#8b7350",k:1.2,open:.7,r:.7},acc:"#aab4b4",roof:"#b9b9b2",seat:"#a7a8a1",stitch:0,sleeve:"#968c79",metal:"#c4c8c8",glassRoof:1,line:"low",dash:{crest:-.29,edgeY:-.33,trimH:.07,hood:0,tilt:0,drop:0,crestZ:-.95},vents:[{car:1,x:0,w:1.36,h:.01,n:1,y:-.026}],cluster:{t:"strip"},wheel:{t:"one",R:.18,g:.0172,col:"#8b8f8b",hub:"#a3a59f",sq:2.7,bump:0,y:-.355,stitch:0,markM:"metal"},console:{low:1,y:-.68,rise:.02,w:.2},mark:s=>[me(s,.03,.003,0,0)]},dungji:{ey:1.49,ez:.36,top:"#3f4a47",low:"#8f8579",topT:"cloth",lowT:"cloth",trim:{t:"wood",c:"#c39a68",dark:"#6b4826",k:1.4,r:.6},acc:"#e6dcc4",amb:"#fff0cf",roof:"#aaa497",seat:"#a89c8e",seatT:"cloth",sleeve:"#7d8f7a",dash:{crest:-.29,edgeY:-.33,trimH:.07,hood:.03,hoodW:.2,drop:0,tilt:0,crestZ:-.98,lowY:-.62},vents:[{x:.28,w:.12,h:.05,n:4,frame:"metal"},{x:.45,w:.12,h:.05,n:4,frame:"metal"},{x:-.35,w:.12,h:.05,n:4,frame:"metal"},{x:1.06,w:.14,h:.05,n:4,frame:"metal"}],cluster:{t:"panel",style:"calm",w:.27,h:.118,curve:0,cy:-.322},screen:{w:.23,h:.2,x:.4,y:-.325,z:-.675,r:.03,back:"trim",col:{line:"#8fc98a",bg:"#18211f"}},wheel:{t:3,R:.188,g:.0165,col:"#4a4f4c",hub:"#8f8579",y:-.37,z:-.5,tilt:.52},gear:"knob",console:{y:-.66,w:.26,rise:.05},rear:{w:.25,h:.066},mark:s=>[new qe(.012,.0022,8,24,Math.PI).rotateZ(Math.PI),oi(.004,.004).translate(-.004,-.003,0),oi(.004,.004).translate(.005,-.003,0)]},bawi:{ey:1.665,ez:.2,top:"#26231f",low:"#3a352e",trim:{t:"paint",c:"#b8643a",k:2},acc:"#d9a066",roof:"#a09b8f",seat:"#7b6a50",seatT:"cloth",sleeve:"#8a4a2a",metal:"#6f7376",pil:.8,dash:{crest:-.27,edgeY:-.285,trimH:.15,crestZ:-.8,edgeZ:-.7,faceZ:-.69,hood:.012,hoodW:.2,hoodP:8,tilt:0,drop:0,lowY:-.6,lowZ:-.68},vents:[{t:"round",x:.25,r:.04,n:4,m:"black"},{t:"round",x:.53,r:.04,n:4,m:"black"},{t:"round",x:-.33,r:.036,n:4,m:"black"},{t:"round",x:1.08,r:.04,n:4,m:"black"}],cluster:{t:"dials",w:.31,h:.13,cy:-.362,z:-.61,ink:"#2a241c",needle:"#c2481c",face:"#e6dcc4",face1:"#f0e8d5",ringM:"black",rim:.09,dials:[{x:-.088,y:0,r:.053,src:"spd",max:200,major:10,minor:2,skip:2,fs:.19,weight:700},{x:.088,y:0,r:.053,src:"rpm",max:5e3,major:5,minor:4,div:1e3,redFrom:4300,fs:.22,weight:700}],lcd:{w:.05,h:.08,bg:"#15130f",ink:"#ffb347"}},screen:{w:.17,h:.12,x:.4,y:-.365,z:-.635,rx:-.03,ry:0,r:.004,col:{line:"#ffb347",bg:"#17130e"}},wheel:{t:3,R:.197,g:.0185,y:-.375,z:-.47,tilt:.55,col:"#1c1b19"},gear:"stick",console:{y:-.72,w:.22,rise:.03},mark:s=>[me(s,.03,.016,0,-.002),me(s,.016,.01,-.002,.009)],extra:({add:s,KIT:t,E:e,d:n})=>{let i=e.z-.63,r=e.y-.36;s("low",t.tube([[e.x+.72,r,i-.05],[e.x+.74,r,i],[e.x+.9,r,i+.005],[e.x+.98,r,i],[e.x+1,r,i-.05]],.015,24,10));for(let a of[.16,.62,.68,1.16])for(let l of[.02,-.105]){let c=oi(.0065,.008,6);c.translate(e.x+a,e.y-.335+l-.005,e.z-.7),s("metal",c)}let o=new be(.03,20,14);o.translate(e.x+.38,e.y-.245,e.z-.8),s("gloss",o),s("black",t.rbox(.07,.02,.05,.008,e.x+.38,e.y-.272,e.z-.8))}},beom:{ey:.935,ez:.2,ex:.34,top:"#25211c",low:"#2f2a24",trim:{t:"carbon",c:0,k:9},acc:"#f08a12",amb:"#ff8a1c",roof:"#2a251f",seat:"#241f1a",sleeve:"#121212",metal:"#8a7a5e",pil:1.15,dash:{crest:-.235,edgeY:-.29,trimH:.055,hood:.026,hoodW:.19,hoodP:6,tilt:.06,drop:.05,crestZ:-.86,edgeZ:-.66,faceZ:-.65,lowZ:-.52,lowY:-.5},vents:[{x:.24,w:.11,h:.036,n:5,dir:"v",slant:-.6},{x:.42,w:.11,h:.036,n:5,dir:"v",slant:-.6},{x:-.3,w:.11,h:.036,n:5,dir:"v",slant:.6},{x:.86,w:.14,h:.036,n:6,dir:"v",slant:-.6}],cluster:{t:"panel",style:"tiger",w:.3,h:.11,curve:.004,z:-.76,y:-.288},wheel:{t:"V",R:.17,g:.0188,flat:.72,flatT:.9,y:-.315,z:-.46,tilt:.24,mark:1},paddle:"trim",gear:0,console:{y:-.4,rise:-.06,w:.26,z0:-.62},rear:{w:.18,h:.045},mark:s=>[me(s,.004,.022,-.009,0,-.35),me(s,.004,.028,0,0,0),me(s,.004,.022,.009,0,.35)],extra:({add:s,KIT:t,E:e})=>{let n=e.x+.34;for(let i=0;i<5;i++){let r=e.z-.5+0,o=e.y-.385;s("metal",t.tube([[n-.09+i*.045,o,r-.03],[n-.09+i*.045,o+.022,r-.018]],.0036,4,8)),s("black",t.rbox(.03,.006,.03,.002,n-.09+i*.045,o-.002,r-.03))}s("acc",t.rbox(.05,.02,.034,.006,n,e.y-.39,e.z-.42))}},dokkaebi:{ey:1.235,ez:.42,top:"#25273a",low:"#2b2f52",trim:{t:"gloss",c:"#2b49e0",k:2},acc:"#c8ff3e",amb:"#7a5cff",roof:"#2c2e40",seat:"#23264a",seatT:"cloth",sleeve:"#c8ff3e",metal:"#8f96c8",dash:{crest:-.275,edgeY:-.32,trimH:.05,hood:.022,hoodW:.21,wave:0,drop:0,tilt:.05},vents:[{t:"round",x:.31,y:-.09,r:.027,m:"acc"},{t:"round",x:.45,y:-.09,r:.027,m:"acc"},{t:"round",x:-.31,y:-.02,r:.027,m:"acc"},{t:"round",x:1.02,y:-.02,r:.027,m:"acc"}],cluster:{t:"panel",style:"flame",w:.34,h:.128,curve:.012,y:-.312,hz:20},screen:{w:.2,h:.14,x:.4,y:-.275,z:-.62,r:.035,back:"trim",col:{line:"#c8ff3e",bg:"#0d0f1c"}},wheel:{t:3,R:.178,g:.0178,flat:.8,col:"#16171f",mark:1},paddle:"acc",gear:"stub",console:{y:-.6,w:.22},mark:s=>[new qe(.011,.0024,8,26),me(s,.0045,.011,-.008,.015,.4),me(s,.0045,.011,.008,.015,-.4)]},mulgyeol:{ey:1.29,ez:.42,top:"#1e3336",low:"#97a59d",trim:{t:"cloth",c:"#5f9992",k:9},acc:"#e9f3ea",amb:"#9ff0dc",roof:"#a3aba2",seat:"#a9bfb6",seatT:"cloth",sleeve:"#ab9f8b",glassRoof:1,dash:{crest:-.285,edgeY:-.33,trimH:.085,hood:.014,hoodW:.24,hoodP:2,wave:.024,wavePh:2.6,tilt:0,drop:.02},vents:[{x:.36,w:.5,h:.013,n:1,y:-.02},{x:-.33,w:.14,h:.013,n:1,y:-.02},{x:.98,w:.24,h:.013,n:1,y:-.02}],cluster:{t:"panel",style:"wave",w:.3,h:.108,curve:.016,y:-.312},screen:{w:.155,h:.215,x:.4,y:-.375,z:-.63,rx:-.2,r:.02,col:{line:"#8ff0d6",bg:"#0c1b1d"}},wheel:{t:2,R:.182,g:.0168,col:"#2a4245",hub:"#2a4245",sq:2.3,sqk:.98},gear:"knob",console:{y:-.6,w:.24,rise:.18},mark:s=>[s.tube([[-.016,0,0],[-.008,.005,0],[0,0,0],[.008,-.005,0],[.016,0,0]],.0018,20,6)]},baram:{ey:1.045,ez:.32,ex:.33,top:"#201c19",low:"#5a3420",trim:{t:"paint",c:"#b3202a",k:2},acc:"#e8d9bb",roof:"#333",seat:"#6d3f25",sleeve:"#b5b1a5",metal:"#cfd3d3",dash:{crest:-.25,edgeY:-.27,trimH:.13,hood:.03,hoodW:.16,hoodP:2.4,tilt:0,drop:0,crestZ:-.84,edgeZ:-.67,faceZ:-.67,lowY:-.52,lowZ:-.62},vents:[{t:"round",x:.6,r:.028},{t:"round",x:-.26,r:.028},{t:"round",x:.88,r:.028}],cluster:{t:"dials",w:.3,h:.125,cy:-.335,bg:"#7d1a20",hoodM:"trim",ink:"#23201c",needle:"#b3202a",face:"#efe7d3",face1:"#f8f2e2",ringM:"metal",rim:.08,dials:[{x:-.076,y:0,r:.052,src:"spd",max:220,major:11,minor:2,skip:2,fs:.17,weight:500},{x:.076,y:0,r:.052,src:"rpm",max:8e3,major:8,minor:2,div:1e3,redFrom:7200,weight:500,fs:.19}],lcd:{w:.03,h:.034,bg:"#23201c",ink:"#efe7d3",y:-.03}},wheel:{t:"thin",R:.182,g:.0132,rimM:"wood",col:"#8a4a20",bump:0,y:-.33,z:-.47,tilt:.3,stitch:0,dish:-.012},gear:"stick",console:{y:-.52,w:.17,rise:0},rear:{w:.18,h:.046},mark:s=>[me(s,.02,.0032,-.0105,0,-1.25),me(s,.013,.0032,-.0037,-.0032,1.25),me(s,.013,.0032,.0037,-.0032,-1.25),me(s,.02,.0032,.0105,0,1.25)],extra:({add:s,KIT:t,E:e,face:n})=>{for(let[i,r]of[[.32,.024],[.4,.024],[.48,.024]]){let o=n(e.x+i,-.095,.004),a=new qe(r,.0032,8,28);a.translate(...o),s("metal",a);let l=oi(r,.004);l.translate(...o),s("acc",l),s("black",t.rbox(.0022,r*.8,.003,8e-4,o[0]+r*.2,o[1]+r*.2,o[2]+.004,0,0,-.7))}}}};var at=2,et=96,an={coast:{name:"\uD574\uC548\uAE38",limit:60,lanes:1,laneW:3.5,median:0,shoulder:1.6,lamp:0,maxTurn:.95,traffic:.5,tSpeed:15,y0:24,yMin:11,yMax:46,start:0,seg(s,t){let e=s();if(t.n%9===7)return{len:s.range(150,230),k:0,g:0,tag:"tunnel"};if(t.n%9===3)return{len:s.range(110,170),k:s.sign()/420,g:0,tag:"bridge"};if(e<.25)return{len:s.range(60,150),k:0,g:s.range(-.03,.03)};let n=s.range(55,210);return{len:Math.min(n*s.range(.5,1.15),170),k:1/n,turn:!0,g:s.range(-.045,.045)}},profile(s,t,e,n){let i=pe(t*.012,e*.012,4);if(s>0){let o=K(0,26+i*10,s);return z(n-.5,-7,o)+i*3*K(4,14,s)*(1-o)}let r=-s;return n+K(1.5,9,r)*(3.2+i*3)+K(8,70,r)*(26+i*22)+K(50,300,r)*(60+50*i)}},pass:{name:"\uACE0\uAC2F\uAE38",limit:50,lanes:1,laneW:3.3,median:0,shoulder:1.1,lamp:0,maxTurn:1.06,traffic:.3,tSpeed:11,y0:300,yMin:120,yMax:700,seg(s,t){let e=s(),i=(Math.floor(t.s/2600)%2?-1:1)*s.range(.03,.078);if(e<.16)return{len:s.range(50,110),k:0,g:i};if(e<.52){let o=s.range(19,32);return{len:o*s.range(1.5,2.3),k:1/o,turn:!0,g:i*.6,tag:"hair"}}let r=s.range(42,120);return{len:r*s.range(.6,1.1),k:1/r,turn:!0,g:i}},side(s){return Le(s*.0011,3.7)>-.1?1:-1},profile(s,t,e,n){let i=pe(t*.014,e*.014,4),r=Le(e*.0016,3.7),o=N(r*5,-1,1),a=s*o,l=Math.abs(s),c=K(.8,7,l)*(2.6+i*2.4)+K(5,60,l)*(24+i*16)+K(40,280,l)*(90+70*i),h=-K(1.5,16,l)*(4+i*2)-K(8,80,l)*(30+i*14)-K(60,300,l)*(40-70*i);return n+(a>0?z(0,h,Math.abs(o)):z(0,c,Math.abs(o)))}},highway:{name:"\uACE0\uC18D\uB3C4\uB85C",limit:110,lanes:3,laneW:3.6,median:2.6,shoulder:3.2,lamp:0,maxTurn:.5,traffic:1.5,tSpeed:27,y0:60,yMin:40,yMax:110,seg(s,t){let e=t.n%7;if(e===4)return{len:s.range(520,900),k:0,g:0,tag:"tunnel"};if(e===2)return{len:s.range(260,420),k:s.sign()/2600,g:0,tag:"bridge"};let n=s.range(750,1900);return{len:s.range(240,520),k:s()<.25?0:1/n,turn:!0,g:s.range(-.026,.026)}},profile(s,t,e,n){let i=pe(t*.006,e*.006,4),r=Math.abs(s),o=Le(e*.004,s>0?9.1:2.3);return n+K(1,14,r)*(o*6-1.2)+K(20,120,r)*(i*20+4)+K(120,420,r)*(55+80*i)}},city:{name:"\uC2DC\uB0B4",limit:50,lanes:2,laneW:3.2,median:0,shoulder:.6,lamp:32,maxTurn:.34,traffic:1.6,tSpeed:12.5,y0:30,yMin:22,yMax:40,cross:288,seg(s,t){if(s()<.45)return{len:s.range(120,260),k:0,g:s.range(-.012,.012)};let e=s.range(260,620);return{len:s.range(70,150),k:1/e,turn:!0,g:s.range(-.015,.015)}},profile(s,t,e,n){return n+.02}},forest:{name:"\uC232\uAE38",limit:30,lanes:1,laneW:2.75,median:0,shoulder:.5,lamp:0,maxTurn:1,dirt:!0,traffic:0,tSpeed:6,y0:200,yMin:120,yMax:420,seg(s,t){if(s()<.22)return{len:s.range(30,80),k:0,g:s.range(-.07,.07)};let e=s.range(20,85);return{len:e*s.range(.6,1.3),k:1/e,turn:!0,g:s.range(-.09,.09)}},profile(s,t,e,n){let i=pe(t*.02,e*.02,4),r=Math.abs(s),o=Le(e*.003,5.1);return n+K(.3,3.5,r)*(.35+i*.8)+K(3,30,r)*(i*7+(s>0?o:-o)*9)+K(30,200,r)*((s>0?o:-o)*40+i*30)}},desert:{name:"\uC0AC\uB9C9 \uD611\uACE1",kind:"desert",limit:80,lanes:1,laneW:3.6,median:0,shoulder:1.8,lamp:0,maxTurn:.8,cls:1,traffic:.4,ridge:.8,ridgeC:[.34,.16,.1],fog:.75,cars:4,tSpeed:20,y0:220,yMin:170,yMax:300,seg(s){if(s()<.32)return{len:s.range(140,380),k:0,g:s.range(-.045,.045)};let t=s.range(110,420);return{len:Math.min(t*s.range(.45,1),260),k:1/t,turn:!0,g:s.range(-.05,.05)}},profile(s,t,e,n){let i=Math.abs(s),r=pe(t*.011,e*.011,4),o=pe(t*.0036+7,e*.0036,3),a=K(.05,.42,Le(e*.0021,11.3)),l=z(46,7,a),c=K(l,l+9,i+r*16)*K(-.16,-.02,o+a*.4),h=K(l+26,l+38,i+r*26)*K(-.05,.1,o+a*.25),u=K(l+80,l+98,i+r*44)*K(.02,.16,o+a*.12);return n+K(.5,9,i)*(r*1.6-.5)+c*(15+r*7)+h*(22+r*9)+u*(36+r*16)}},snow:{name:"\uC124\uC0B0",kind:"pass",snowy:1,limit:50,lanes:1,laneW:3.5,median:0,shoulder:1.3,lamp:0,maxTurn:1.02,cls:1,traffic:.3,ridge:2.1,ridgeC:[.5,.56,.66],fog:1,cars:3,tSpeed:11,y0:1500,yMin:1250,yMax:2100,seg(s,t){let e=s(),n=Math.floor(t.s/2200)%2?-1:1,i=n*s.range(.025,.065);if(t.n%11===6)return{len:s.range(120,190),k:0,g:0,tag:"tunnel"};if(e<.24)return{len:s.range(70,170),k:0,g:i};if(e<.44){let o=s.range(24,38);return{len:o*s.range(1.4,2.1),k:1/o,turn:!0,g:i*.6,tag:"hair"}}let r=s.range(60,190);return{len:Math.min(r*s.range(.6,1.1),170),k:1/r,turn:!0,g:i}},profile(s,t,e,n){let i=pe(t*.012,e*.012,5),r=Le(e*.0013,21.7),o=N(r*5,-1,1),a=s*o,l=Math.abs(s),c=1-Math.abs(pe(t*.004+3,e*.004,4))*2,h=K(1,9,l)*(2.4+i*2)+K(7,70,l)*(30+i*18)+K(60,340,l)*(150+130*c),u=-K(1.5,18,l)*(4+i*2)-K(9,90,l)*(36+i*14)-K(70,220,l)*30+K(230,500,l)*(170+150*c);return n+(a>0?z(0,u,Math.abs(o)):z(0,h,Math.abs(o)))}},bridge:{name:"\uBC14\uB2E4 \uB2E4\uB9AC",kind:"bridge",sea:1,deep:[.01,.105,.115],limit:90,lanes:2,laneW:3.5,median:2.2,shoulder:2.4,lamp:32,maxTurn:.5,cls:2,rails:1,traffic:1,ridge:.45,fog:.75,cars:10,tSpeed:22,y0:26,yMin:20,yMax:44,seg(s){let t=s.range(700,2200);return{len:s.range(260,560),k:s()<.3?0:1/t,turn:!0,g:s.range(-.022,.022)}},profile(s,t,e){let n=Math.abs(s),i=pe(t*.0052+3,e*.0052,4);return-9+K(90,210,n)*K(.1,.4,i)*(30+i*70)}},blossom:{name:"\uBC9A\uAF43\uAE38",kind:"country",petal:1,limit:50,lanes:1,laneW:3.2,median:0,shoulder:.9,lamp:0,maxTurn:.85,cls:1,traffic:.4,ridge:.8,fog:1.1,cars:5,tSpeed:11,y0:60,yMin:40,yMax:95,seg(s){if(s()<.3)return{len:s.range(90,220),k:0,g:s.range(-.02,.02)};let t=s.range(75,260);return{len:Math.min(t*s.range(.5,1.1),190),k:1/t,turn:!0,g:s.range(-.03,.03)}},profile(s,t,e,n){let i=Math.abs(s),r=pe(t*.01,e*.01,4),o=s>0?-1:1;return n+K(1,8,i)*(r*1.2+o*.5)+K(14,60,i)*(o>0?6+r*10:-3.5+r*2)+K(70,300,i)*(34+60*r+o*14)}},express:{name:"\uACE0\uAC00\uB3C4\uB85C",kind:"express",limit:80,lanes:3,laneW:3.4,median:1.4,shoulder:1.6,lamp:32,maxTurn:.55,cls:2,rails:1,glow:1,traffic:1.6,ridge:.75,fog:1,cars:14,tSpeed:20,y0:40,yMin:32,yMax:54,drop:15,seg(s){let t=s.range(300,900);return{len:s.range(150,340),k:s()<.25?0:1/t,turn:!0,g:s.range(-.03,.03)}},profile(s,t,e,n){return n-15}},field:{name:"\uC720\uCC44\uAF43\uAE38",kind:"field",sea:1,deep:[.01,.085,.12],limit:60,lanes:1,laneW:3.3,median:0,shoulder:1,lamp:0,maxTurn:.75,cls:1,traffic:.4,ridge:.35,fog:.8,cars:5,tSpeed:14,y0:26,yMin:18,yMax:44,seg(s){if(s()<.3)return{len:s.range(100,260),k:0,g:s.range(-.025,.025)};let t=s.range(95,330);return{len:Math.min(t*s.range(.5,1.05),210),k:1/t,turn:!0,g:s.range(-.035,.035)}},profile(s,t,e,n){let i=Math.abs(s),r=pe(t*.008,e*.008,4);if(s>0){let a=K(95,190,i+r*60);return z(n-.3+r*2.2*K(2,30,i)-K(10,95,i)*7,-7,a)}let o=pe(t*.0024+9,e*.0024,2);return n+r*2.4*K(2,30,i)+K(20,160,i)*(6+r*6)+K(120,420,i)*K(0,.35,o)*130}},track:{name:"\uC2DC\uD5D8\uC7A5",limit:0,lanes:2,laneW:4.5,median:0,shoulder:2.5,lamp:0,maxTurn:.1,oneway:!0,traffic:0,tSpeed:0,y0:20,yMin:19,yMax:21,seg(){return{len:2e3,k:0,g:0}},profile(s,t,e,n){let i=Math.abs(s),r=pe(t*.006,e*.006,4);return n-.05+K(150,420,i)*(24+50*r)}}};for(let s in an)an[s].id=s;var Dn=s=>({median:0,lamp:0,traffic:1,y0:0,ridge:.8,fog:1,real:1,...s}),ih=[Dn({key:"r0",kind:"city",limit:30,lanes:1,laneW:3.2,shoulder:.6,lamp:32,cls:3,tSpeed:8.5}),Dn({key:"r1",kind:"city",limit:50,lanes:2,laneW:3.2,shoulder:.6,lamp:32,cls:3,tSpeed:12}),Dn({key:"r2",kind:"city",limit:50,lanes:3,laneW:3.2,shoulder:.6,lamp:32,cls:3,tSpeed:13.5}),Dn({key:"r3",kind:"highway",limit:70,lanes:2,laneW:3.4,median:1.6,shoulder:1.8,cls:2,tSpeed:18}),Dn({key:"r4",kind:"highway",limit:80,lanes:3,laneW:3.4,median:1.8,shoulder:1.8,lamp:32,cls:2,tSpeed:20}),Dn({key:"r5",kind:"highway",limit:100,lanes:2,laneW:3.6,median:2.4,shoulder:2.8,cls:2,tSpeed:26}),Dn({key:"r6",kind:"highway",limit:100,lanes:3,laneW:3.6,median:2.4,shoulder:2.8,cls:2,tSpeed:26}),Dn({key:"r7",kind:"ramp",limit:50,lanes:1,laneW:3.9,shoulder:1.8,cls:4,oneway:!0,tSpeed:13}),Dn({key:"r8",kind:"highway",limit:80,lanes:3,laneW:3.4,median:5.6,shoulder:1.8,lamp:32,cls:2,tSpeed:20,bike:1})];for(let s of ih)s.half=s.lanes*s.laneW+s.median/2;var Ks=[-520,-300,-160,-80,-35,35,80,160,300,520],Js=class{constructor(t){this.map=t,this.id="real",this.end=t.goal?(t.p.length-2)*et+40:t.len-30;let e=Math.floor(t.len/at)+40,n=d=>{let f=0;return d.map(p=>f+=p)},i=n(t.h),r=n(t.y),o=(d,f,p)=>{let m=d.length-1,x=d[N(f-1,0,m)],_=d[N(f,0,m)],g=d[N(f+1,0,m)],b=d[N(f+2,0,m)];return _+.5*p*(g-x+p*(2*x-5*_+4*g-b+p*(3*(_-g)+b-x)))};this.X=new Float32Array(e),this.Y=new Float32Array(e),this.Z=new Float32Array(e),this.T=new Float32Array(e),this.K=new Float32Array(e),this.G=new Float32Array(e);let a=0,l=0;for(let d=0;d<e;d++){let f=d/4,p=Math.floor(f),m=d/8,x=Math.floor(m);this.T[d]=o(i,p,f-p)/1e3,this.Y[d]=o(r,x,m-x)/10}this.zones=t.z.map(([d,f,p])=>({type:d==="under"?"tunnel":d,under:d==="under",s0:f,s1:p,dir:0})),this.D=new Float32Array(e);for(let d of this.zones)if(d.under)for(let f=Math.max(0,Math.floor((d.s0-140)/at));f<Math.min(e,(d.s1+140)/at);f++)this.D[f]=Math.max(this.D[f],6.4*K(d.s0-136,d.s0-4,f*at)*(1-K(d.s1+4,d.s1+136,f*at)));for(let d=0;d<e;d++)this.Y[d]-=this.D[d];for(let d=0;d<e;d++){let f=Math.min(d+1,e-1),p=Math.max(d-1,0);this.K[d]=(this.T[f]-this.T[p])/((f-p)*at),this.G[d]=(this.Y[f]-this.Y[p])/((f-p)*at),this.X[d]=a,this.Z[d]=l;let m=(this.T[d]+this.T[f])/2;a+=Math.sin(m)*at,l-=Math.cos(m)*at}this.xs=new Set(t.x),this.wet=new Set(t.w),this.bi=[];let c=0;for(let d of t.c)this.bi.push(c),c+=d;this.bi.push(c);let h=atob(t.b),u=new Uint8Array(h.length);for(let d=0;d<h.length;d++)u[d]=h.charCodeAt(d);this.B=new Int16Array(u.buffer),this.c=this.prof(0),this.half=this.c.half}tollW(t){let e=this.map.e&&this.map.e.tg;if(!e)return 0;let n=0;for(let i of e){let r=Math.floor(i/et)*et+N(i%et,20,76);n=Math.max(n,1-K(20,24,Math.abs(t-r)))}return n}dip(t){let e=N(t/at,0,this.D.length-2),n=Math.floor(e);return z(this.D[n],this.D[n+1],e-n)}horizon(t,e){if(!this.H){if(!this.map.hz)return!1;let a=atob(this.map.hz);this.H=new Uint8Array(a.length);for(let l=0;l<a.length;l++)this.H[l]=a.charCodeAt(l)}let n=this.H.length/256,i=N(t/1e3,0,n-1.001),r=Math.floor(i),o=i-r;for(let a=0;a<256;a++)e[a]=z(this.H[r*256+a],this.H[(r+1)*256+a],o);return!0}ensure(){}get length(){return this.X.length*at}prof(t){return ih[this.map.p[N(Math.floor(t/et),0,this.map.p.length-1)]]}edge(t){let e=Math.floor(t/et),n=t-e*et,i=this.prof(t),r=a=>a.half+a.shoulder,o=r(i);return n<30?o=z((r(this.prof(t-et))+o)/2,o,K(0,30,n)):n>et-30&&(o=z(o,(r(this.prof(t+et))+o)/2,K(et-30,et,n))),o}med(t){let e=Math.floor(t/et),n=t-e*et,i=this.prof(t).median;return n<44?z((this.prof(t-et).median+i)/2,i,K(0,44,n)):n>et-44?z(i,(this.prof(t+et).median+i)/2,K(et-44,et,n)):i}cityW(t){let e=Math.floor(t/et),n=t-e*et,i=o=>this.prof(o).kind==="city"?1:0,r=i(t);return n<30?z((i(t-et)+r)/2,r,K(0,30,n)):n>et-30?z(r,(i(t+et)+r)/2,K(et-30,et,n)):r}shift(t){let e=this.cityW(t),n=Math.floor(t/et),i=t-n*et,r=i<40?this.prof(t-et)!==this.prof(t):i>et-40?this.prof(t+et)!==this.prof(t):!1;return e*4.6+(r?2.2:0)}name(t){let e="";for(let[n,i]of this.map.r){if(n>t)break;e=i}return e}next(t){for(let[e,n,i]of this.map.t)if(e>t+5)return{m:e-t,dir:n,name:i};return null}ground(t,e){let n=this.map.g,i=N(t/et,0,this.map.p.length-.001),r=Math.floor(i),o=i-r,a=(h,u)=>n[h*10+u]/2,l=h=>z(a(r,h),a(r+1,h),o);if(e<=Ks[0])return l(0);if(e>=Ks[9])return l(9);let c=0;for(;Ks[c+1]<e;)c++;return z(l(c),l(c+1),K(Ks[c],Ks[c+1],e))}shops(t,e,n){let i=this.map.e?this.map.e.sh:[],r=[];for(let o=0;o<i.length&&!(i[o]>e);o+=3)i[o]>=t&&i[o+1]===n&&r.push(i[o+2]);return r}clear(t){let e=this.map.p.length;return!!this.map.goal&&t>=e-4&&t<=e-2}side(t,e){return this.map.u[N(t,0,this.map.p.length-1)*2+(e>0?1:0)]}bridgeDepth(){return 8}};for(let s of["at","pos","project","zone","index","zoneW","height"])Js.prototype[s]=function(...t){return js.prototype[s].apply(this,t)};var js=class{constructor(t,e=7){this.c=an[t],this.id=this.c.kind||t,this.r=ae(e*7919+13);let n=this.c;this.half=n.lanes*n.laneW+n.median/2,this.X=[],this.Y=[],this.Z=[],this.T=[],this.K=[],this.G=[],this.zones=[],this.st={n:0,s:0},this.x=0,this.y=n.y0,this.z=60,this.th=0,this.k=0,this.g=0,this.kt=0,this.gt=0,this.left=160,this.turn=1,this.base=0,this.ensure(1500)}get length(){return this.X.length*at}ensure(t){let e=this.c;for(;this.X.length*at<t;){if(this.left<=0){let o=e.seg(this.r,this.st);this.st.n++;let a=o.k;if(o.turn){let c=o.len*o.k,h=this.r()<.74?-this.turn:this.turn;this.th*h>0&&Math.abs(this.th)+c>e.maxTurn&&(h=-h);let u=e.maxTurn-this.th*h;c>u&&(o.len=Math.max(u/o.k,12)),a=o.k*h,this.turn=h}else(o.tag==="tunnel"||o.tag==="bridge")&&(a=o.k);this.kt=a,this.left=o.len,this.gt=o.g||0,this.y>e.yMax-6&&this.gt>0&&(this.gt=-this.gt),this.y<e.yMin+6&&this.gt<0&&(this.gt=-this.gt);let l=this.X.length*at;this.st.s=l,o.tag&&this.zones.push({type:o.tag,s0:o.tag==="hair"?l:l+26,s1:l+o.len,dir:Math.sign(a)})}let n=e.lanes>1?60:Math.max(Math.abs(this.kt),Math.abs(this.k))>.027?10:18,i=this.kt;Math.abs(this.th+this.k*n)>e.maxTurn&&(this.th+this.k*n)*i>0&&(i=0),this.k+=(i-this.k)*(at/n),this.g+=(this.gt-this.g)*(at/45),this.X.push(this.x),this.Y.push(this.y),this.Z.push(this.z),this.T.push(this.th),this.K.push(this.k),this.G.push(this.g);let r=this.th+this.k*at/2;this.x+=Math.sin(r)*at,this.z-=Math.cos(r)*at,this.y+=this.g*at,this.th+=this.k*at,this.left-=at}}at(t,e={}){t=N(t,0,this.map?this.length-6:1e9),this.ensure(t+10);let n=t/at,i=Math.floor(n),r=n-i,o=this.X,a=this.Y,l=this.Z,c=this.T,h=this.K,u=this.G,d=i+1;return e.x=o[i]+(o[d]-o[i])*r,e.y=a[i]+(a[d]-a[i])*r,e.z=l[i]+(l[d]-l[i])*r,e.th=c[i]+(c[d]-c[i])*r,e.k=h[i]+(h[d]-h[i])*r,e.g=u[i]+(u[d]-u[i])*r,e}pos(t,e,n={}){return this.at(t,n),n.x+=Math.cos(n.th)*e,n.z+=Math.sin(n.th)*e,n}project(t,e,n){let i=N(Math.round(n/at),1,this.X.length-2),r=1e9,o=i;for(let d=Math.max(0,i-14);d<=Math.min(this.X.length-2,i+14);d++){let f=t-this.X[d],p=e-this.Z[d],m=f*f+p*p;m<r&&(r=m,o=d)}let a=this.T[o],l=t-this.X[o],c=e-this.Z[o],h=l*Math.sin(a)-c*Math.cos(a),u=l*Math.cos(a)+c*Math.sin(a);return{s:o*at+h,d:u}}zone(t,e){for(let n=this.zones.length-1;n>=0;n--){let i=this.zones[n];if(i.type===e&&t>=i.s0&&t<=i.s1)return i}return null}index(t){let e=0,n=this.Z.length-1;for(;n-e>1;){let i=e+n>>1;this.Z[i]>t?e=i:n=i}return e}height(t,e,n){let i=this.c,r=n===void 0?this.index(e):n,o=Math.abs(t-this.X[r]),a=Math.min(90,Math.ceil(o/at*1.5)+8),l=o>60?4:o>24?2:1,c=1e12,h=r,u=0,d=0;for(let I=Math.max(0,r-a);I<=Math.min(this.X.length-1,r+a);I+=l){let L=t-this.X[I],D=e-this.Z[I],U=L*L+D*D;U<c&&(c=U,h=I);let O=1/(U*U+4);u+=O*this.Y[I],d+=O}let f=u/d,p=this.T[h],m=(t-this.X[h])*Math.cos(p)+(e-this.Z[h])*Math.sin(p)>=0?1:-1,x=Math.sqrt(c),_=h*at,g=this.map?this.prof(_):null,b=Math.max(Math.abs(this.K[Math.max(0,h-7)]),Math.abs(this.K[h]),Math.abs(this.K[Math.min(this.K.length-1,h+7)])||0),v=g?this.edge(_)+this.shift(_)+N((b-.012)*190,0,8):this.half+i.shoulder,E=g?this.D[h]:0,T=x-v-Math.min(E,1)*4.6*(1-(g?this.cityW(_):0)),y=f+E,w=this.zone(_,"tunnel"),M=!!w&&w.under,S=!M&&this.zoneW(_,"tunnel",2)>0;if(M&&T<=1.6)return y-.12;if(T<=(S?2.4:.3)){let I=f-.35-(g?Math.max(0,m*x*N(this.K[h]*5*z(1,.08,this.cityW(_)),-.04,.04)):0),L=this.zoneW(_,"bridge",14);return L>0&&(I-=L*this.bridgeDepth()),I}let A=g?y+K(1,34,T)*this.ground(_,m*x)+z(K(1,9,T)*(pe(t*.02,e*.02,3)*2-.4),.1,this.cityW(_)):i.profile(m*T,t,e,f);g&&this.wet.has(Math.floor(_/et))&&(A=Math.min(A,f-11*K(0,12,T))),A=z(f-.35-(g?N(Math.abs(this.K[h])*40,0,.45):0),A,S?1:K(.2,1.6,T));let C=this.zoneW(_,"bridge",22);if(C>0&&(A=z(A,Math.min(A,f-this.bridgeDepth()),C*K(140,40,T))),g){let I=this.tollW(_);I>0&&(A=z(A,f-.2,I*(1-K(17,26,T))))}let R=M?0:this.zoneW(_,"tunnel",2);return R>0&&(A=z(A,Math.max(A,f+15+pe(t*.02,e*.02,3)*10),R)),A}bridgeDepth(){return this.id==="coast"?40:22}zoneW(t,e,n){let i=0;for(let r=this.zones.length-1;r>=0;r--){let o=this.zones[r];if(o.type===e){if(o.s1<t-60)break;i=Math.max(i,K(o.s0-.01,o.s0+n,t)*(1-K(o.s1-n,o.s1+.01,t)))}}return i}};var Rt={uTime:{value:0},uFogA:{value:new ht},uFogS:{value:new ht},uSun:{value:new k(0,1,0)},uFogD:{value:.001},uWet:{value:0},uSnow:{value:0},uSnowy:{value:0},uLamp:{value:new He(32,8,8.5,0)},uLampC:{value:new ht(1,.78,.5)},uLampP:{value:Array.from({length:4},()=>new He(0,-100,0,0))},uHLp:{value:new k},uHLf:{value:new k(0,0,-1)},uHLr:{value:new k(1,0,0)},uHL:{value:0},uHLc:{value:new ht(1,.97,.9)},uBrake:{value:0},uTunC:{value:new ht(1,.8,.52)},uCar:{value:new qt},uCabin:{value:new He(1,1,1.3,-.5)},uTunIn:{value:0},uAmb:{value:new ht(0,0,0)}},Il={dawn:{name:"\uC0C8\uBCBD",sun:[-.85,.09,-.52],sunC:[1,.66,.5],sunI:1.5,top:[.16,.25,.46],mid:[.5,.55,.68],hor:[.93,.74,.66],glow:[1,.55,.35],gnd:[.2,.2,.22],fog:.0021,exp:1.12,env:.75,stars:.1,night:.35,cloud:.5},day:{name:"\uB0AE",sun:[.5,.68,-.38],sunC:[1,.955,.88],sunI:3.6,top:[.13,.32,.68],mid:[.36,.58,.86],hor:[.74,.84,.93],glow:[1,.95,.85],gnd:[.25,.26,.24],fog:85e-5,exp:.92,env:.8,stars:0,night:0,cloud:.48},dusk:{name:"\uD574\uC9C8\uB158",sun:[.36,.115,-.92],sunC:[1,.56,.27],sunI:3,top:[.13,.2,.42],mid:[.52,.42,.52],hor:[1,.6,.35],glow:[1,.42,.14],gnd:[.18,.15,.15],fog:.00125,exp:1,env:.75,stars:.05,night:.3,cloud:.55},night:{name:"\uBC24",sun:[-.4,.6,-.5],sunC:[.5,.62,.95],sunI:.16,top:[.006,.011,.028],mid:[.014,.022,.046],hor:[.04,.05,.08],glow:[.05,.06,.1],gnd:[.008,.009,.012],fog:.0016,exp:1.35,env:1,stars:1,night:1,cloud:.4}},sh={clear:{name:"\uB9D1\uC74C"},rain:{name:"\uBE44"},snow:{name:"\uB208"}},rh=`
uniform vec3 uFogA, uFogS, uSun; uniform float uFogD;
vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
`,np=`
varying vec3 vDir; uniform vec3 top,mid,hor,glow,gnd,sunC; uniform float stars,cloud,uTime,overcast,ridge,ridge2,sea,sunDisk; uniform vec3 ridgeC; uniform sampler2D hzT; uniform float hzK;
${rh}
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
  if(hzK>.5){ float u=az/6.2831853+.5; // \uC2E4\uC81C \uC0B0: \uAE38\uC5D0\uC11C \uBC14\uB77C\uBCF8 \uB2A5\uC120
    for(int i=0;i<2;i++){ float fi=float(i); float t=texture2D(hzT,vec2(u,.75-fi*.5)).r*.255; float tn=y/max(length(d.xz),.001); float k=(fb(vec2(az*(26.+fi*22.),fi*5.+2.))-.5)*(.0075+t*.05)+(fb(vec2(az*90.,fi*3.))-.5)*.003*fi; t=max(t+k*smoothstep(.0,.02,t),0.);
      float edge=smoothstep(t+.0012,t-.0012,tn)*step(-.02,tn); vec3 rc=mix(ridgeC*(.86+.28*fb(vec2(az*60.,tn*190.))),fogColor(d),(i==0?.74:.42)+.16*smoothstep(t,t*.2,tn)); c=mix(c,rc,edge); } }
  else for(int i=0;i<3;i++){ float fi=float(i); float a=az*(3.2+fi*2.1)+fi*17.3; float hgt=(fb(vec2(a,fi*3.1))*.115+.016)*(1.-fi*.27)*ridge; 
    float edge=smoothstep(hgt+.0016,hgt-.0016,y)*step(-.02,y); vec3 rc=mix(ridgeC,fogColor(d),.78-fi*.2); c=mix(c,rc,edge); }
  c=mix(c,fogColor(d),smoothstep(.055,-.004,y)*mix(.9,.55,sea));
  if(y<0.) c=mix(fogColor(d),gnd,smoothstep(0.,-.35,y));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ip=new k,sp=new k,rp=new k,Co=class{constructor(t){this.renderer=t,this.u={top:{value:new ht},mid:{value:new ht},hor:{value:new ht},glow:{value:new ht},gnd:{value:new ht},sunC:{value:new ht},stars:{value:0},cloud:{value:.5},overcast:{value:0},ridge:{value:1},ridge2:{value:1},hzT:{value:null},hzK:{value:0},sea:{value:0},sunDisk:{value:1},ridgeC:{value:new ht(.1,.14,.17)},uTime:Rt.uTime,uFogA:Rt.uFogA,uFogS:Rt.uFogS,uSun:Rt.uSun,uFogD:Rt.uFogD},this.mat=new Ce({uniforms:this.u,side:ri,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vDir; void main(){ vDir=position; gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:np}),this.mesh=new ot(new be(10,32,24),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.sun=new Ti(16777215,3),this.sun.castShadow=!0,this.hemi=new Ei(16777215,4478276,.4),this.pm=new os(t),this.env=null,this.hz=new Float32Array(256);let e=new Uint8Array(1024);this.hzPx=e,this.u.hzT.value=new ti(e,128,2,ns),this.u.hzT.value.wrapS=$n,this.u.hzT.value.magFilter=this.u.hzT.value.minFilter=un,this.u.hzT.value.needsUpdate=!0}horizon(t,e){let n=Math.round(e/25);if(this._hk===n&&this._hr===t)return;this._hk=n,this._hr=t;let i=t.horizon?t.horizon(e,this.hz):!1;if(this.u.hzK.value=i?1:0,!!i){for(let r=0;r<2;r++)for(let o=0;o<128;o++){let a=((1-r)*128+o)*4;this.hzPx[a]=this.hzPx[a+1]=this.hzPx[a+2]=Math.min(255,this.hz[(1-r)*128+o]),this.hzPx[a+3]=255}this.u.hzT.value.needsUpdate=!0}}shadow(t,e){let n=this.sun.shadow;n.mapSize.set(t,t);let i=n.camera;i.left=i.bottom=-e,i.right=i.top=e,i.near=1,i.far=160,n.bias=-35e-5,n.normalBias=.022,n.radius=2.2,i.updateProjectionMatrix()}set(t,e,n){let i=Il[t],r=this.u,o=e==="clear"?0:e==="rain"?.92:.86;this.t=i,this.over=o;let a=(c,h)=>c.value.setRGB(h[0],h[1],h[2]);if(a(r.top,i.top),a(r.mid,i.mid),a(r.hor,i.hor),a(r.glow,i.glow),a(r.gnd,i.gnd),a(r.sunC,i.sunC),o){let c=(u,d)=>{let f=u.value,p=f.r*.3+f.g*.5+f.b*.2;f.lerp(new ht(p*.94,p*.99,p*1.05),.75).multiplyScalar(d)},h=e==="rain"?.62:.86;c(r.top,h*1.4),c(r.mid,h),c(r.hor,h),r.glow.value.multiplyScalar(.12),c(r.gnd,.9)}let l=an[n]||{ridge:.8,fog:1};if((n==="city"||l.glow)&&t==="night"&&(r.hor.value.setRGB(.11,.09,.09),r.mid.value.setRGB(.03,.032,.05)),r.stars.value=i.stars*(1-o),r.cloud.value=o?.75:i.cloud,r.overcast.value=o,r.sea.value=n==="coast"||l.sea?1:0,r.ridge.value=l.ridge?l.ridge:n==="coast"?.5:n==="city"?.75:n==="pass"?1.5:1,r.ridgeC.value.copy(r.mid.value).multiplyScalar(.34),l.ridgeC){let c=t==="night"?.05:t==="day"?.8:.5;r.ridgeC.value.setRGB(l.ridgeC[0]*c,l.ridgeC[1]*c,l.ridgeC[2]*c)}r.sunDisk.value=o?0:t==="night"?3:24,Rt.uSun.value.set(...i.sun).normalize(),Rt.uFogA.value.copy(r.hor.value).lerp(r.mid.value,.32),Rt.uFogS.value.copy(Rt.uFogA.value).lerp(r.glow.value,o?0:.62),t==="day"&&!o&&Rt.uFogS.value.copy(Rt.uFogA.value).multiplyScalar(1.12),Rt.uFogD.value=i.fog*(e==="rain"?2.6:e==="snow"?3.6:1)*(l.fog?l.fog:n==="forest"?1.7:n==="highway"?.8:1),Rt.uWet.value=e==="rain"?1:0,Rt.uSnow.value=e==="snow"?1:0,Rt.uSnowy.value=e==="snow"||l.snowy?1:0,this.sunI=i.sunI*(1-o*.94),this.sun.color.setRGB(...i.sunC),this.sun.intensity=this.sunI,this.sun.castShadow=this.sunI>.4,this.hemi.color.copy(r.mid.value).lerp(r.hor.value,.4),this.hemi.groundColor.copy(r.gnd.value),this.hemi.intensity=t==="night"?1.3:.85,this.night=Math.max(i.night,o*.35),this.exposure=i.exp*(o?1.12:1),this.bakeEnv(i.env)}bakeEnv(t){let e=new Je,n=this.mesh.clone();e.add(n);let i=this.u.sunDisk.value;this.u.sunDisk.value=Math.min(i,6);let r=this.env;this.env=this.pm.fromScene(e,.012,.1,100),this.u.sunDisk.value=i,r&&r.dispose(),this.envI=t}follow(t,e=t){this.mesh.position.copy(t);let n=Rt.uSun.value;if(this.sun.castShadow){let i=this.sun.shadow.camera,r=(i.right-i.left)/this.sun.shadow.mapSize.x,o=ip.set(0,1,0).cross(n).normalize(),a=sp.crossVectors(n,o),l=Math.round(e.dot(o)/r)*r,c=Math.round(e.dot(a)/r)*r,h=e.dot(n);e=rp.set(0,0,0).addScaledVector(o,l).addScaledVector(a,c).addScaledVector(n,h)}this.sun.position.set(e.x+n.x*80,e.y+n.y*80,e.z+n.z*80),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld()}};function bt(s,t={}){return s.fog=!1,s.onBeforeCompile=e=>{for(let r in Rt)e.uniforms[r]=Rt[r];t.uniforms&&Object.assign(e.uniforms,t.uniforms);let n=[];t.rd&&n.push("#define RD"),t.ird&&n.push("#define IRD"),t.cabin&&n.push("#define CABIN"),t.road&&n.push("#define ROAD"),t.ground&&n.push("#define GROUND"),t.near&&n.push("#define NEARL"),t.retro&&n.push("#define RETRO"),t.snow&&n.push("#define SNOWY"),t.tun&&n.push("#define TUN"),t.define&&n.push(t.define);let i=n.join(`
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
${rh}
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
#include <opaque_fragment>`),s.userData.shader=e},s.customProgramCacheKey=()=>JSON.stringify([t.rd,t.ird,t.cabin,t.road,t.ground,t.near,t.retro,t.snow,t.tun,t.define,t.key])+(t.frag||"").length+(t.emis||"").length+(t.vert||"").length+(t.rough||"").length,s}var Qs=new k;function ln(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Qs.copy(t),Qs[n]=0,Qs.normalize();let c=.5*o/(o+a),h=1-Qs.angleTo(s)/l;return Math.sign(Qs[e])===1?h*c:a/(o+a)+c+c*(1-h)}var tr=class s extends ee{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,h=new k(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new k,x=.5/o;for(let _=0,g=0;_<u.length;_+=3,g+=2)switch(l.fromArray(u,_),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[_+0]=h.x*Math.sign(l.x)+c.x*r,u[_+1]=h.y*Math.sign(l.y)+c.y*r,u[_+2]=h.z*Math.sign(l.z)+c.z*r,d[_+0]=c.x,d[_+1]=c.y,d[_+2]=c.z,Math.floor(_/p)){case 0:m.set(1,0,0),f[g+0]=ln(m,c,"z","y",r,n),f[g+1]=1-ln(m,c,"y","z",r,e);break;case 1:m.set(-1,0,0),f[g+0]=1-ln(m,c,"z","y",r,n),f[g+1]=1-ln(m,c,"y","z",r,e);break;case 2:m.set(0,1,0),f[g+0]=1-ln(m,c,"x","z",r,t),f[g+1]=ln(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),f[g+0]=1-ln(m,c,"x","z",r,t),f[g+1]=1-ln(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),f[g+0]=1-ln(m,c,"x","y",r,t),f[g+1]=1-ln(m,c,"y","x",r,e);break;case 5:m.set(0,0,-1),f[g+0]=ln(m,c,"x","y",r,t),f[g+1]=1-ln(m,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};function Ne(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new xt,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=oh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let m=0;m<o[h].length;++m)f.push(o[h][m][d]);let p=oh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function oh(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Bt(o,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let m=h.getComponent(d,p);a.setComponent(d+u,p,m)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var ue="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif";function re(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function ne(s,t={}){let e=new Ds(s);return e.colorSpace=t.linear?is:Oe,e.anisotropy=t.aniso||4,t.repeat&&(e.wrapS=e.wrapT=$n),e}function Ci(s){return s.onUpdate=()=>{let t=s.image;t&&t.width>1&&!Ci.keep&&(s.onUpdate=null,t.width=t.height=1)},s}function Ri(s,t,e,n={}){let i=new ti(s,t,e,ns);return i.colorSpace=n.srgb?Oe:is,i.wrapS=i.wrapT=n.clamp?vi:$n,i.magFilter=un,i.minFilter=To,i.generateMipmaps=!0,i.anisotropy=n.aniso||8,i.needsUpdate=!0,i}function as(s,t,e){let n=Array.from({length:t*t},()=>e()),i=new Float32Array(s*s);for(let r=0;r<s;r++)for(let o=0;o<s;o++){let a=o/s*t,l=r/s*t,c=Math.floor(a),h=Math.floor(l),u=a-c,d=l-h;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=(p,m)=>n[m%t*t+p%t];i[r*s+o]=z(z(f(c,h),f(c+1,h),u),z(f(c,h+1),f(c+1,h+1),u),d)}return i}function Io(s,t,e){let n=new Uint8Array(t*t*4),i=(r,o)=>s[(o+t)%t*t+(r+t)%t];for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=(i(o-1,r)-i(o+1,r))*e,l=(i(o,r-1)-i(o,r+1))*e,c=Math.hypot(a,l,1),h=(r*t+o)*4;n[h]=(a/c*.5+.5)*255,n[h+1]=(l/c*.5+.5)*255,n[h+2]=(1/c*.5+.5)*255,n[h+3]=255}return n}function ah(){let t=ae(5),e=as(256,128,t),n=as(256,32,t),i=as(256,6,t),r=new Float32Array(256*256),o=new Uint8Array(256*256*4);for(let a=0;a<256*256;a++){let l=t();r[a]=e[a]*.6+l*.5+n[a]*.2;let c=108+(e[a]-.5)*30+(l-.5)*30+(n[a]-.5)*14+(i[a]-.5)*14+(l>.99?34:0);o[a*4]=c,o[a*4+1]=c,o[a*4+2]=c*1.015,o[a*4+3]=255}return{map:Ri(o,256,256,{srgb:!0,aniso:8}),normalMap:Ri(Io(r,256,.7),256,256)}}function lh(){let t=ae(9),e=as(256,100,t),n=as(256,24,t),i=as(256,5,t),r=new Float32Array(256*256),o=new Uint8Array(256*256*4);for(let a=0;a<256*256;a++){r[a]=e[a]*.7+n[a]*.8;let l=128+(e[a]-.5)*110+(n[a]-.5)*60+(i[a]-.5)*30;o[a*4]=N(l,0,255),o[a*4+1]=N(l*1,0,255),o[a*4+2]=N(l*.95,0,255),o[a*4+3]=255}return{map:Ri(o,256,256,{srgb:!0}),normalMap:Ri(Io(r,256,1.6),256,256)}}function ch(s=1){let e=ae(21),n=new Float32Array(256*256).fill(9),i=[];for(let l=0;l<900;l++)i.push([e()*256,e()*256]);let r=16,o={};for(let l of i){let c=Math.floor(l[0]/r)+","+Math.floor(l[1]/r);(o[c]=o[c]||[]).push(l)}let a=256/r;for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=99,u=99,d=Math.floor(c/r),f=Math.floor(l/r);for(let p=-1;p<2;p++)for(let m=-1;m<2;m++)for(let x of o[(d+m+a)%a+","+(f+p+a)%a]||[]){let _=Math.abs(x[0]-c),g=Math.abs(x[1]-l);_>256/2&&(_=256-_),g>256/2&&(g=256-g);let b=Math.hypot(_,g);b<h?(u=h,h=b):b<u&&(u=b)}n[l*256+c]=Math.min((u-h)/3,1)+e()*.08}return Ri(Io(n,256,1.4*s),256,256)}function hh(){let t=ae(4),e=new Float32Array(16384);for(let n=0;n<128;n++)for(let i=0;i<128;i++){let r=i%8,o=n%8,a=(Math.floor(i/8)+Math.floor(n/8))%2;e[n*128+i]=Math.sin(a?(r+.5)/8*3.14:(o+.5)/8*3.14)+t()*.35}return Ri(Io(e,128,1.3),128,128)}function fh(s,t,e=1,n=1){let[i,r]=re(512,256),o=ae(e);r.fillStyle=s,r.fillRect(0,0,512,256);for(let a=0;a<230;a++){let l=o()*256,c=o()*.22+.03;r.strokeStyle=o()<.72?t:"#fff3da",r.globalAlpha=o()<.72?c:c*.35,r.lineWidth=o()*1.8+.3,r.beginPath();let h=o()*9,u=o()*5+1;for(let d=0;d<=512;d+=16)r.lineTo(d,l+Math.sin(d/512*6.28+h)*u+Math.sin(d/256*6.28+l*.03)*3);r.stroke()}r.globalAlpha=.5*n,r.strokeStyle=t;for(let a=0;a<700;a++){let l=o()*512,c=o()*256;r.lineWidth=.6,r.beginPath(),r.moveTo(l,c),r.lineTo(l+4+o()*14,c),r.stroke()}return r.globalAlpha=1,ne(i,{repeat:!0})}function uh(){let[s,t]=re(64,64);t.fillStyle="#0c0d0f",t.fillRect(0,0,64,64);for(let e=0;e<8;e++)for(let n=0;n<8;n++){let i=(n+e)%4<2,r=i?t.createLinearGradient(n*8,0,n*8+8,0):t.createLinearGradient(0,e*8,0,e*8+8);r.addColorStop(0,"#15171a"),r.addColorStop(.5,i?"#3a3e44":"#25282d"),r.addColorStop(1,"#101214"),t.fillStyle=r,t.fillRect(n*8,e*8,8,8)}return ne(s,{repeat:!0})}function dh(){let[t,e]=re(1024,512),n=ae(77),i=(f,p,m)=>{e.save(),e.translate(f*256,p*256),e.beginPath(),e.rect(2,2,252,252),e.clip(),m(),e.restore()},r=(f,p,m,x,_,g)=>{e.save(),e.translate(f,p),e.rotate(_),e.fillStyle=g,e.beginPath(),e.moveTo(-m,0),e.quadraticCurveTo(0,-x,m,0),e.quadraticCurveTo(0,x,-m,0),e.fill(),e.restore()},o=(f,p=0)=>`rgb(${N(f*.94+p,0,255)|0},${N(f,0,255)|0},${N(f*.72,0,255)|0})`;i(0,0,()=>{e.strokeStyle="rgb(66,56,44)";for(let f=0;f<16;f++){let p=n()*6.28,m=40+n()*70;e.lineWidth=2.4,e.beginPath(),e.moveTo(128,134),e.quadraticCurveTo(128+Math.cos(p)*m*.5+n()*12,134+Math.sin(p)*m*.5,128+Math.cos(p)*m,134+Math.sin(p)*m),e.stroke()}for(let f=0;f<3;f++)for(let p=0;p<420;p++){let m=n()*6.28,x=Math.pow(n(),.55)*116*(.72+.28*Math.sin(m*5+1)),_=128+Math.cos(m)*x,g=128+Math.sin(m)*x*.92;r(_,g,5+n()*5,3.4+n()*3,n()*6.28,o(70+f*42+(128-g)*.32+n()*46,n()*12))}}),i(1,0,()=>{for(let f=0;f<15;f++){let p=-.1+f/14*3.34+(n()-.5)*.2,m=70+n()*52,x=Math.cos(p)*m,_=-Math.sin(p)*m*.86+40;e.strokeStyle="rgb(80,62,46)",e.lineWidth=2.2,e.beginPath(),e.moveTo(128,168),e.lineTo(128+x,128+_),e.stroke();for(let g=0;g<90;g++){let b=.2+n()*.85,v=128+x*b,E=168+(_-40)*b,T=p+(n()-.5)*2.6,y=11+n()*13;e.strokeStyle=o(64+n()*86+(128-E)*.25,0),e.lineWidth=1.3,e.beginPath(),e.moveTo(v,E),e.lineTo(v+Math.cos(T)*y,E-Math.sin(T)*y),e.stroke()}}}),i(2,0,()=>{e.strokeStyle="rgb(74,62,50)",e.lineWidth=9,e.beginPath(),e.moveTo(128,256),e.lineTo(128,130),e.stroke(),e.lineWidth=4;for(let p=0;p<7;p++)e.beginPath(),e.moveTo(128,190-p*9),e.lineTo(128+(p%2?1:-1)*(36+n()*26),140-p*11),e.stroke();let f=[];for(let p=0;p<15;p++){let m=n()*6.28,x=Math.sqrt(n());f.push([128+Math.cos(m)*x*68,100+Math.sin(m)*x*62,26+n()*20])}f.sort((p,m)=>m[1]-p[1]);for(let[p,m,x]of f)for(let _=0;_<230;_++){let g=n()*6.28,b=Math.pow(n(),.6)*x,v=p+Math.cos(g)*b,E=m+Math.sin(g)*b;r(v,E,2.6+n()*2.6,2+n()*1.6,n()*6.28,o(66+(m+x-E)/x*46+(128-m)*.34+n()*40,n()*10))}}),i(3,0,()=>{e.strokeStyle="rgb(78,60,46)",e.lineWidth=6,e.beginPath(),e.moveTo(128,256),e.lineTo(128,20),e.stroke();for(let f=0;f<26;f++){let p=226-f*8.3,m=(1-f/27)*78*(.8+n()*.35)+4;for(let x=0;x<120;x++){let _=(n()-.5)*2,g=128+_*m,b=p+Math.abs(_)*m*.34-n()*8;e.strokeStyle=o(48+(1-Math.abs(_))*26+n()*62,0),e.lineWidth=1.5,e.beginPath(),e.moveTo(g,b),e.lineTo(g+(_>0?1:-1)*(3+n()*7),b+3+n()*5),e.stroke()}}}),i(0,1,()=>{for(let f=0;f<260;f++){let p=14+n()*228,m=60+n()*165*(1-Math.abs(p-128)/190),x=(n()-.5)*60;e.strokeStyle=o(74+n()*118,8+n()*26),e.lineWidth=1.6+n()*2.2,e.beginPath(),e.moveTo(p,256),e.quadraticCurveTo(p+x*.2,256-m*.6,p+x,256-m),e.stroke()}}),i(1,1,()=>{for(let f=0;f<60;f++){let p=40+n()*176,m=130+n()*105,x=(n()-.3)*70;e.strokeStyle=`rgb(${150+n()*50|0},${132+n()*40|0},${88+n()*30|0})`,e.lineWidth=1.8,e.beginPath(),e.moveTo(p,256),e.quadraticCurveTo(p,256-m*.7,p+x,256-m),e.stroke();for(let _=0;_<24;_++){let g=n();e.strokeStyle=`rgba(${220+n()*35|0},${206+n()*30|0},${176+n()*30|0},.9)`,e.lineWidth=1.5;let b=p+x*(.72+g*.32),v=256-m*(.8+g*.22);e.beginPath(),e.moveTo(b,v),e.lineTo(b+4+n()*12,v+3+n()*9),e.stroke()}}}),i(2,1,()=>{for(let f=0;f<3;f++)for(let p=0;p<520;p++){let m=n()*3.3-.08,x=Math.pow(n(),.5)*(88+22*Math.sin(m*6)),_=128+Math.cos(m)*x*1.08,g=246-Math.sin(m)*x*1.35;r(_,g,4+n()*4,2.6+n()*2.4,n()*6.28,o(58+f*36+(250-g)*.3+n()*42,n()*10))}}),i(3,1,()=>{let f=(p,m,x,_,g)=>{if(_<6)return;let b=p+Math.cos(x)*_,v=m-Math.sin(x)*_;e.strokeStyle=`rgb(${88+n()*24|0},${76+n()*20|0},${66+n()*16|0})`,e.lineWidth=g,e.beginPath(),e.moveTo(p,m),e.lineTo(b,v),e.stroke();let E=g>5?3:2;for(let T=0;T<E;T++)f(b,v,x+(n()-.5)*1.25,_*(.66+n()*.2),g*.66)};f(128,256,1.57,54,9)});let a=e.getImageData(0,0,256*4,256*2),l=a.data,c=[];for(let f=0;f<2;f++)for(let p=0;p<4;p++){let m=0,x=0,_=0,g=0;for(let b=0;b<256;b+=3)for(let v=0;v<256;v+=3){let E=((f*256+b)*256*4+p*256+v)*4;l[E+3]>200&&(m+=l[E],x+=l[E+1],_+=l[E+2],g++)}c.push([m/g,x/g,_/g])}let h=new Uint8Array(l.length),u=256*4,d=256*2;for(let f=0;f<d;f++)for(let p=0;p<u;p++){let m=(f*u+p)*4,x=((d-1-f)*u+p)*4,_=c[(f>=256?4:0)+Math.floor(p/256)],g=l[m+3]/255;for(let b=0;b<3;b++)h[x+b]=z(_[b],l[m+b],g>.02?1:0);h[x+3]=l[m+3]}return Ri(h,u,d,{srgb:!0,clamp:!0,aniso:2})}function ph(){let[s,t]=re(64,64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.12,"rgba(255,255,255,.62)"),e.addColorStop(.35,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),ne(s)}var Wt={W:2048,H:1024,side:[0,0,1536,560],top:[0,568,1536,448],front:[1544,0,500,500],back:[1544,512,500,500]};function nr(s){let t=-s.wb/2,e=s.wb/2,n=t-s.fo,i=n+s.L,r=s.W/2,o={b:s,zf:t,zr:e,zN:n,zT:i,w2:r},a=m=>typeof m=="string"?{n,t:i,f:t,r:e}[m[0]]+parseFloat(m.slice(1)||0):m;o.top=Fi(s.top.map(([m,x])=>[a(m),x])),o.roof=Fi(s.roof.map(([m,x])=>[a(m),x])),o.gz0=a(s.roof[0][0]),o.gz1=a(s.roof[s.roof.length-1][0]);let l=s.nose||.5,c=s.tail||.35,h=s.noseW||.8,u=s.tailW||.86,d=s.planExp||2.4;o.w=m=>{let x=1;m<n+l&&(x=z(h,1,Math.pow(1-Math.pow(1-N((m-n)/l,0,1),d),1/d))),m>i-c&&(x=Math.min(x,z(u,1,Math.pow(1-Math.pow(1-N((i-m)/c,0,1),d),1/d))));let _=z(1,s.wasp||1,Math.exp(-Math.pow((m-(t+e)/2)/.75,2)));return r*x*_};let f=s.noseLow||.24,p=s.tailLow||.3;return o.arch=s.R*1.09,o.bot=m=>{let x=s.sill;x=z(x,f,1-K(n,t-o.arch*.9,m)),x=z(x,p,K(e+o.arch*.9,i,m));for(let _ of[t,e]){let g=Math.abs(m-_);g<o.arch&&(x=Math.max(x,s.R+Math.sqrt(o.arch*o.arch-g*g)-0))}return x},o.flare=m=>(s.flareF??.03)*Math.exp(-Math.pow((m-t)/(s.R*1.5),2))+(s.flareR??.04)*Math.exp(-Math.pow((m-e)/(s.R*1.6),2)),o.fend=m=>(s.fendF||0)*Math.exp(-Math.pow((m-t)/.55,2))+(s.fendR||0)*Math.exp(-Math.pow((m-e)/.6,2)),o}var xh=(s,t)=>{let e=s.length-1,n=t*e,i=Math.min(Math.floor(n),e-1),r=n-i,o=f=>s[N(f,0,e)],a=op(1-r)/6,l=(3*r*r*r-6*r*r+4)/6,c=(-3*r*r*r+3*r*r+3*r+1)/6,h=r*r*r/6,u=i===0?[2*s[0][0]-s[1][0],2*s[0][1]-s[1][1]]:o(i-1),d=i===e-1?[2*s[e][0]-s[e-1][0],2*s[e][1]-s[e-1][1]]:o(i+2);return[a*u[0]+l*o(i)[0]+c*o(i+1)[0]+h*d[0],a*u[1]+l*o(i)[1]+c*o(i+1)[1]+h*d[1]]},op=s=>s*s*s;function Fn(s,t,e){let n=s.b,i=s.w(t),r=s.bot(t),o=Math.max(s.top(t),r+.03),a=o-r,l=s.flare(t),c=s.fend(t),h=n.shoulder||.93,u=f=>r+a*f,d=n.crown??.035;return xh([[i*.93,r],[i*.985+l*.7,u(.1)],[i+l,u(.36)],[i*(n.mid||.985)+l*.8,u(.62)],[i*z(1,h,.35)+l*.6,u(.86)+c*.5],[i*h*.97+l*.2,o+c*1.1],[i*.66,o+d*.35+c*.35],[i*.33,o+d*.85],[0,o+d]],e)}function Un(s,t,e){let n=s.b,i=s.top(t)+(n.crown??.035)*.2,r=Math.max(s.roof(t),i+.004),o=r-i,a=s.w(t)*(n.shoulder||.93)*(n.gb||.95),l=n.H-s.top(0),c=z(a,n.roofW/2,N(o/l,0,1)),h=N(o/.3,0,1),u=(n.crownR??.05)*N(o/.4,0,1);return xh([[a,i],[z(a,c,.4),i+(o-u)*.42],[z(a,c,.86),i+(o-u)*.86],[c-.05*h,i+o-u*.8],[c*.62,r-u*.22],[c*.3,r],[0,r]],e)}var Pl=(s,t,e,n,i)=>{t[e*2]=(Wt[s][0]+N(n,.004,.996)*Wt[s][2])/Wt.W,t[e*2+1]=1-(Wt[s][1]+N(i,.007,.993)*Wt[s][3])/Wt.H},vh=(s,t,e,n,i,r,o)=>{i=Math.abs(i),t==="side"?Pl(t,e,n,(o-s.zN)/s.b.L,1-r/2.05):t==="top"?Pl(t,e,n,(o-s.zN)/s.b.L,i/1.1):Pl(t,e,n,i/1.1,1-r/2.05)};function mh(s,t,e,n,i){let r=n+1,o=e.length,a=new Float32Array(o*r*3),l=[];e.forEach((b,v)=>{for(let E=0;E<=n;E++){let T=t(s,b,E/n);a.set([T[0],T[1],b],(v*r+E)*3)}});for(let b=0;b<o-1;b++)for(let v=0;v<n;v++){let E=b*r+v;l.push(E,E+1,E+r,E+1,E+r+1,E+r)}let c=new xt;c.setAttribute("position",new Bt(a,3)),c.setIndex(l),c.computeVertexNormals();let h=c.attributes.normal;for(let b=0;b<o;b++){let v=b*r+n,E=h.getY(v),T=h.getZ(v),y=Math.hypot(E,T)||1;h.setXYZ(v,0,E/y,T/y)}let u=(b,v)=>{let E=[0,0,0];for(let y of[b*r+v,b*r+v+1,(b+1)*r+v,(b+1)*r+v+1])E[0]+=h.getX(y),E[1]+=h.getY(y),E[2]+=h.getZ(y);let T=Math.hypot(...E)||1;return E.map(y=>y/T)},d=0;for(;e[d]<(e[0]+e[o-1])/2;)d++;let f=0;for(;f<n&&u(d,f)[1]<.62;)f++;let p=e.map((b,v)=>{if(v>=o-1||t!==Fn)return 0;let E=0,T=0;for(let y=1;y<f;y++){let w=u(v,y);E+=Math.abs(w[0]),T+=Math.abs(w[2])}return T>E?v<o/2?1:2:0}),m=[],x=[],_=[];for(let b of[1,-1])for(let v=0;v<o-1;v++)for(let E=0;E<n;E++){if(i&&!i((e[v]+e[v+1])/2,(E+.5)/n))continue;let T=u(v,E),y=E>=f?"top":"side";p[v]?y=T[1]>.5?"top":p[v]===1?"front":"back":y==="top"&&T[1]<.42&&t===Fn&&(y=T[2]<0?"front":"back"),s.b.vback&&t!==Fn&&T[2]>.7&&(y="back");let w=v*r+E,M=b>0?[w,w+1,w+r,w+1,w+r+1,w+r]:[w,w+r,w+1,w+1,w+r,w+r+1];for(let S of M){let A=a[S*3],C=a[S*3+1],R=a[S*3+2];m.push(A*b,C,R),x.push(h.getX(S)*b,h.getY(S),h.getZ(S)),vh(s,y,_,_.length/2,A,C,R)}}let g=new xt;return g.setAttribute("position",new lt(m,3)),g.setAttribute("normal",new lt(x,3)),g.setAttribute("uv",new lt(_,2)),g}function ap(s,t,e){let n=s.toNonIndexed(),i=n.attributes.position,r=new Float32Array(i.count*2);for(let o=0;o<i.count;o++)vh(t,e,r,o,i.getX(o),i.getY(o),i.getZ(o));return n.setAttribute("uv",new Bt(r,2)),n}function er(s,t,e=0){let n=e?.5:1,i=S=>{let[A,C]=re(Wt.W*S,Wt.H*S);return C.scale(S,S),[A,C]},[r,o]=i(n),[a,l]=i(n*(er.lite?.5:1)),[c,h]=i(n*(er.lite?.5:1)),u=t.b,d=u.L,f=2.05;o.fillStyle="#fff",o.fillRect(0,0,Wt.W,Wt.H),l.fillStyle="rgb(255,60,30)",l.fillRect(0,0,Wt.W,Wt.H),h.fillStyle="#000",h.fillRect(0,0,Wt.W,Wt.H);let p={side:(S,A)=>[Wt.side[0]+(S-t.zN)/d*Wt.side[2],Wt.side[1]+(1-A/f)*Wt.side[3]],top:(S,A)=>[Wt.top[0]+(S-t.zN)/d*Wt.top[2],Wt.top[1]+A/1.1*Wt.top[3]],front:(S,A)=>[Wt.front[0]+S/1.1*Wt.front[2],Wt.front[1]+(1-A/f)*Wt.front[3]],back:(S,A)=>[Wt.back[0]+S/1.1*Wt.back[2],Wt.back[1]+(1-A/f)*Wt.back[3]]},m={side:Wt.side[2]/d,top:Wt.top[2]/d,front:Wt.front[2]/1.1,back:Wt.back[2]/1.1},x=(S,A)=>{let C=Wt[S];for(let R of[o,l,h])R.save(),R.beginPath(),R.rect(...C),R.clip();A();for(let R of[o,l,h])R.restore()},_=(S,A,C,R,I)=>{S.beginPath();let L=C.map(D=>p[A](D[0],D[1]));if(I){let D=L.length,U=(O,F)=>[(O[0]+F[0])/2,(O[1]+F[1])/2];if(R){let O=U(L[D-1],L[0]);S.moveTo(...O);for(let F=0;F<D;F++)S.quadraticCurveTo(...L[F],...U(L[F],L[(F+1)%D]))}else{S.moveTo(...L[0]);for(let O=1;O<D-1;O++)S.quadraticCurveTo(...L[O],...O===D-2?L[D-1]:U(L[O],L[O+1]))}}else L.forEach((D,U)=>U?S.lineTo(...D):S.moveTo(...D));R&&S.closePath()},g={fill(S,A,C,R,I=0){_(o,S,A,1,I),o.fillStyle=C,o.fill(),_(l,S,A,1,I),l.fillStyle=`rgb(${R[0]*255},${R[1]*255},${R[2]*255})`,l.fill(),_(h,S,A,1,I),h.fillStyle="#000",h.fill()},line(S,A,C,R,I,L=0){for(let[D,U]of[[o,R],[l,I&&`rgb(${I[0]*255},${I[1]*255},${I[2]*255})`]])U&&(_(D,S,A,0,L),D.lineWidth=C*m[S],D.lineCap="round",D.lineJoin="round",D.strokeStyle=U,D.stroke())},glow(S,A,C,R,I,L=0){_(h,S,A,I,L),I&&(h.fillStyle=R,h.fill()),C&&(h.lineWidth=C*m[S],h.lineCap="round",h.lineJoin="round",h.strokeStyle=R,h.stroke())},cut(S,A,C=0){g.line(S,A,.014,"rgba(12,12,14,.35)",null,C),g.line(S,A,.006,"rgba(5,5,6,.95)",[.1,.9,0],C)},slats(S,A,C,R,I,L){o.save(),_(o,S,A,1,C),o.clip();let D=A.map(V=>p[S](...V)),U=Math.min(...D.map(V=>V[0])),O=Math.max(...D.map(V=>V[0])),F=Math.min(...D.map(V=>V[1])),H=Math.max(...D.map(V=>V[1]));o.strokeStyle=L,o.lineWidth=2;for(let V=1;V<R;V++){let G=V/R;o.beginPath(),I==="h"?(o.moveTo(U,z(F,H,G)),o.lineTo(O,z(F,H,G))):I==="v"?(o.moveTo(z(U,O,G),F),o.lineTo(z(U,O,G),H)):(o.moveTo(z(U-(H-F),O,G),H),o.lineTo(z(U,O+(H-F),G),F)),o.stroke()}o.restore()},x:o,o:l,e:h,V:p,sc:m},b=["#0a0d10",[0,.06,0]],v=["#0c0d0e",[0,.35,.1]],E=["#17181a",[0,.85,0]],T=["#d9dde0",[0,.16,1]];Object.assign(g,{GLASS:b,BLK:v,MAT:E,CHR:T});let y=S=>typeof S=="string"?{n:t.zN,t:t.zT,f:t.zf,r:t.zr}[S[0]]+parseFloat(S.slice(1)||0):S,w=S=>S.map(([A,C])=>[y(A),C]);g.Zs=w,g.tz=y;let M=s.skin;return x("top",()=>{let S=t.gz0,A=t.gz1,C=y(M.ws||0),R=y(M.rw||0),I=u.roofW/2,L=O=>{let F=N((O-S)/(C-S),0,1);return z(t.w(S)*(u.shoulder||.93)*(u.gb||.95)-.1,I-.09,F)},D=O=>{let F=N((A-O)/(A-R),0,1);return z(t.w(A)*(u.shoulder||.93)*(u.gb||.95)-.16,I-.13,F)};if(!M.open){let O=[];for(let H=0;H<=8;H++){let V=z(S+.02,C,H/8);O.push([V,L(V)])}g.fill("top",[[S-.03,-.1],[S-.03,L(S)+.02],...O,[C+.02,-.1]],...v),g.fill("top",[[S+.05,-.1],...O.slice(1).map(([H,V])=>[H-0,V-.035]),[C-.03,-.1]],...b);let F=[];for(let H=0;H<=8;H++){let V=z(R,A-.02,H/8);F.push([V,D(V)])}M.noRear||(g.fill("top",[[R-.02,-.1],...F,[A+.02,-.1]],...v),g.fill("top",[[R+.03,-.1],...F.map(([H,V])=>[H+0,V-.035]),[A-.06,-.1]],...b)),M.roofGlass&&g.fill("top",[[C+.05,-.1],[C+.05,I-.13],[R-.06,I-.14],[R-.06,-.1]],...b),M.roofCol&&g.fill("top",[[C+.02,-.1],[C+.02,I+.1],[R-.02,I+.1],[R-.02,-.1]],...M.roofCol)}let U=y(M.hood||"n0.25");g.cut("top",[[S-.04,0],[S-.05,t.w(S)*.8],[z(S,U,.5),t.w(z(S,U,.5))*.8],[U+.12,t.w(U)*.72],[U,0]],1),g.cut("top",[[A+.05,0],[A+.05,t.w(A)*.74],[t.zT-.12,t.w(t.zT-.12)*.76],[t.zT-.05,0]])}),x("side",()=>{if(M.clad){let A=[];for(let C=0;C<=240;C++){let R=z(t.zN,t.zT,C/240),I=Math.min(Math.abs(R-t.zf),Math.abs(R-t.zr));A.push([R,t.bot(R)+(I<t.arch*1.01?-1:M.clad)])}g.fill("side",[[t.zN-.1,0],...A,[t.zT+.1,0]],...E);for(let C of[t.zf,t.zr]){let R=[];for(let I=0;I<=24;I++){let L=Math.PI*I/24;R.push([C+Math.cos(L)*(t.arch+.055+M.clad*.12),u.R+Math.sin(L)*(t.arch+.055+M.clad*.12)])}g.fill("side",[[C+t.arch+.1,0],...R,[C-t.arch-.1,0]],...E)}}else{let S=[];for(let A=0;A<=240;A++){let C=z(t.zN,t.zT,A/240),R=Math.min(Math.abs(C-t.zf),Math.abs(C-t.zr));S.push([C,t.bot(C)+(R<t.arch*1.01?-1:.045)])}g.fill("side",[[t.zN-.1,0],...S,[t.zT+.1,0]],...v)}if(M.dlo&&!M.open){let S=w(M.dlo);M.trim&&g.line("side",[...S,S[0],S[1]],.045,M.trim==="chrome"?T[0]:v[0],M.trim==="chrome"?T[1]:v[1],0),g.fill("side",S,...v);let A=S.reduce((R,I)=>R+I[0],0)/S.length,C=S.reduce((R,I)=>R+I[1],0)/S.length;g.fill("side",S.map(([R,I])=>[R+N(A-R,-.03,.03),I+N(C-I,-.022,.022)]),...b);for(let R of M.pillars||[]){let I=y(R),L=[];if(S.forEach((D,U)=>{let O=S[(U+1)%S.length];(D[0]-I)*(O[0]-I)<=0&&D[0]!==O[0]&&L.push(z(D[1],O[1],(I-D[0])/(O[0]-D[0])))}),L.length>1){let D=Math.min(...L),U=Math.max(...L);g.fill("side",[[I-.03,D],[I-.012,U],[I+.038,U],[I+.022,D]],...v)}}}for(let S of M.doors||[])g.cut("side",w(S),1);for(let[S,A]of M.handles||[]){let C=y(S);M.flush?(g.line("side",[[C-.09,A],[C+.09,A]],.03,"rgba(0,0,0,.35)"),g.line("side",[[C-.085,A],[C+.085,A]],.018,"#e9e9e9")):(g.line("side",[[C-.08,A-.012],[C+.08,A-.012]],.034,"rgba(0,0,0,.45)"),g.line("side",[[C-.09,A],[C+.09,A]],.02,...M.trim==="chrome"?T:["#fff"]))}}),M.draw(g,t,x),{map:Ci(ne(r,{aniso:8})),orm:Ci(ne(a,{linear:1,aniso:4})),em:Ci(ne(c,{linear:1}))}}function Ll(s,t,e={}){let n={uPaint:{value:new ht(t)},uFlake:{value:e.flake||0},uOrm:{value:s.orm},uEm:{value:s.em},uHead:{value:0},uTail:{value:0},uTurn:{value:new Q}},i=bt(new ei({map:s.map,roughness:1,metalness:1,clearcoat:.8,clearcoatRoughness:.09,envMapIntensity:1,shadowSide:Qt}),{near:1,key:"paint",uniforms:n,fHead:"uniform vec3 uPaint; uniform float uFlake,uHead,uTail; uniform vec2 uTurn; uniform sampler2D uOrm,uEm; vec4 gO; varying float vSide;",vHead:"varying float vSide;",vert:"vSide=position.x;",frag:"gO=texture2D(uOrm,vMapUv); { vec3 pc=uPaint; float fl=nh(floor(vMapUv*3000.)); pc*=1.+uFlake*(fl-.4)*.16; diffuseColor.rgb*=mix(vec3(1.),pc,smoothstep(0.,.3,gO.r)); }",rough:"roughnessFactor=mix(gO.g,.34,gO.r);",emis:"metalnessFactor=mix(gO.b,uFlake*.55,gO.r); { vec3 q=texture2D(uEm,vMapUv).rgb; totalEmissiveRadiance+=q.g*vec3(1.,.97,.92)*uHead+q.r*vec3(1.,.035,.02)*uTail+q.b*vec3(1.,.36,.02)*(vSide<0.?uTurn.x:uTurn.y); }"});return i.userData.u=n,i}function ls(s,t=0){let e=nr(s.body),n=s.body,i=[],r=t?26:74,o=y=>i.push(y);for(let y=0;y<=r;y++){let w=y/r;o(z(e.zN,e.zT,w))}for(let y=1;y<(t?4:12);y++){let w=Math.pow(y/(t?4:12),2)*.32;o(e.zN+w),o(e.zT-w)}for(let y of[e.zf,e.zr])for(let w=0;w<=(t?6:16);w++)o(y-e.arch*Math.cos(Math.PI*w/(t?6:16))*.9999);i.sort((y,w)=>y-w);let a=i.filter((y,w)=>!w||y-i[w-1]>.0015),l=t?9:26,c=e.gz0,h=e.gz1,u=[];u.push(mh(e,Fn,a,l,s.skin.open?(y,w)=>!(y>c+.02&&y<h-.02&&Fn(e,y,w)[0]<e.w(y)*.86):(y,w)=>!(y>c+.1&&y<h-.12&&Fn(e,y,w)[0]<Un(e,y,0)[0]-.012)));for(let[y,w]of[[e.zN,1],[e.zT,-1]]){let M=[],S=[];for(let L=0;L<=l;L++)M.push(Fn(e,y,L/l));let A=[],C=[],R=8;for(let L=0;L<=l;L++)for(let D=-R;D<=R;D++){let U=M[L];A.push(U[0]*D/R,U[1],y-w*.045*(1-Math.pow(Math.abs(D/R),3))*Math.sin(Math.PI*N(L/l,0,1)))}for(let L=0;L<l;L++)for(let D=0;D<2*R;D++){let U=L*(2*R+1)+D,O=U+1,F=U+2*R+1,H=F+1;w>0?C.push(U,F,O,O,F,H):C.push(U,O,F,O,H,F)}let I=new xt;I.setAttribute("position",new lt(A,3)),I.setIndex(C),I.computeVertexNormals(),u.push(ap(I,e,w>0?"front":"back"))}if(!s.skin.open){let y=[];for(let w=0;w<=(t?16:46);w++)y.push(z(c,h,w/(t?16:46)));u.push(mh(e,Un,y,t?7:20))}let d=new Et,f=Ne(u.map(y=>{for(let w in y.attributes)["position","normal","uv"].includes(w)||y.deleteAttribute(w);return y})),p=er(s,e,t),m=Ll(p,s.colors[0],{flake:s.flake??.5}),x=new ot(f,m);if(x.castShadow=!0,x.receiveShadow=!t,d.add(x),!t){let y=f.attributes.position,w=f.index?f.index.array:Uint32Array.from({length:y.count},(U,O)=>O),M=[];for(let U=0;U<w.length;U+=3){let O=1;for(let F=0;F<3;F++){let H=w[U+F];(y.getZ(H)>c+.12||y.getY(H)<n.H*.42)&&(O=0)}O&&M.push(w[U],w[U+1],w[U+2])}let S=new xt;S.setAttribute("position",y),S.setIndex(M);let A=new ot(S,new Se({color:2303016,side:ri,fog:!1}));d.add(A);let C=[],R=[],I=c-.12,L=20;for(let U of[-1,1]){let O=C.length/3;for(let F=0;F<=L;F++){let H=Fn(e,I,F/L);if(C.push(H[0]*U*.995,H[1]-.004,I,H[0]*U*.995,Math.min(H[1]-.004,.3),I),F<L){let V=O+F*2;R.push(V,V+1,V+2,V+1,V+3,V+2)}}}let D=new xt;D.setAttribute("position",new lt(C,3)),D.setIndex(R),d.add(new ot(D,new Se({color:2303016,side:Qt,fog:!1})))}let _=bt(new mt({color:723724,roughness:.95}),{near:1,key:"dark"}),g=[];for(let y of[e.zf,e.zr]){let w=new Kt(e.arch*1.03,e.arch*1.03,n.W*.76,t?12:36,1,!1,-.5,Math.PI+1);w.rotateZ(Math.PI/2),w.translate(0,n.R,y),g.push(w.toNonIndexed());for(let M of[-1,1]){let S=n.W*.09,A=new Kt(e.arch*1.004,e.arch*1.004,S,t?12:36,1,!0,-.5,Math.PI+1),C=A.toNonIndexed(),R=C.attributes.position,I=C.attributes.normal;for(let L=0;L<R.count;L+=3)for(let D of[R,I]){let U=D.getX(L+1),O=D.getY(L+1),F=D.getZ(L+1);D.setXYZ(L+1,D.getX(L+2),D.getY(L+2),D.getZ(L+2)),D.setXYZ(L+2,U,O,F)}C.rotateZ(Math.PI/2),C.translate(M*(n.W*.37+S/2),n.R,y),g.push(C)}}{let y=new ee(n.W*.84,.1,n.L*.86);y.translate(0,n.sill+.08,(e.zN+e.zT)/2),g.push(y.toNonIndexed())}let b=new ot(Ne(g),_);b.castShadow=!0,d.add(b),d.userData={S:e,mat:m,mesh:x,dark:_,wheels:[],tx:p,well:b};let v={paint:[],black:[],chrome:[]};for(let y of s.extra?s.extra(e,Tt):[])v[y.m||"black"].push(y.g.index?y.g.toNonIndexed():y.g);for(let y in v)if(v[y].length){let w=y==="paint"?hp(s,m):y==="chrome"?lp():cp(),M=new ot(Ne(v[y].map(S=>{for(let A in S.attributes)["position","normal","uv"].includes(A)||S.deleteAttribute(A);return S})),w);M.castShadow=!0,M.userData.kind=y,d.add(M),(d.userData.extra=d.userData.extra||[]).push(M)}let E=up(s,t);for(let[y,w]of[[-1,e.zf],[1,e.zf],[-1,e.zr],[1,e.zr]]){let M=new Et,S=new Et;S.add(...E.map(A=>A.clone())),y<0&&(S.rotation.y=Math.PI),M.add(S),M.position.set(y*(n.W/2-n.tw/2-(n.inset??.015)),n.R,w),M.userData.spin=S,d.add(M),d.userData.wheels.push(M)}let T=(y,w)=>{let M=0;for(let S=0;S<=60;S++)Math.abs(Fn(e,y,S/60)[1]-w)<.075&&(M=Math.max(M,.045*Math.sin(Math.PI*S/60)));return M+.006};if(!t)for(let[y,w,M]of[[Math.min(e.zN-T(e.zN,n.plateFy??.36),e.zN-.052+(n.plateF||0)),Math.PI,n.plateFy??.36],[Math.max(e.zT+T(e.zT,n.plateRy??.55),e.zT+.052-(n.plateR||0)),0,n.plateRy??.55]]){let S=new ot(new fe(.52,.11),fp(s.plate,s.ev));S.position.set(0,M,y),S.rotation.y=w,d.add(S)}return d}var gh,yh,lp=()=>gh||(gh=bt(new mt({color:14672870,roughness:.16,metalness:1}),{near:1,key:"chr"})),cp=()=>yh||(yh=bt(new mt({color:1184532,roughness:.42,metalness:.1}),{near:1,key:"blk"}));function hp(s,t){let e=bt(new ei({color:s.colors[0],roughness:.34,metalness:(s.flake??.5)*.55,clearcoat:1,clearcoatRoughness:.05}),{near:1,key:"pext"});return t.userData.ext=e,e}var Tt={rbox(s,t,e,n,i,r,o,a=0,l=0,c=0){let h=new tr(s,t,e,3,Math.min(n,s/2,t/2,e/2)*.98);return h.applyMatrix4(new qt().makeRotationFromEuler(new Ve(a,l,c))),h.translate(i,r,o),h},tube(s,t,e=24,n=8){return new qs(new Qi(s.map(r=>new k(...r))),e,t,n)},mirrors(s,t,e,n=.2,i=.13,r="paint",o=.02){let a=[];s.mir={x:s.w(e)+o+n*.42,y:t,z:e,w:n,h:i,ry:.2};for(let l of[-1,1]){let c=l*(s.w(e)+o+n*.42),h=new be(1,18,12),u=h.attributes.position;for(let d=0;d<u.count;d++){let f=u.getX(d),p=u.getY(d),m=u.getZ(d),x=_=>Math.sign(_)*Math.pow(Math.abs(_),.7);u.setXYZ(d,x(f)*n/2,x(p)*i/2,m>0?.02:m*.11)}h.computeVertexNormals(),h.rotateY(-l*s.mir.ry),h.translate(c,t,e),a.push({g:h,m:r}),a.push({g:Tt.rbox(.12,.03,.06,.012,l*(s.w(e)+o-.02),t-i*.42,e-.01),m:"black"})}return a}};function fp(s,t){let[e,n]=re(520,110);return n.fillStyle=t?"#b9dcf5":"#f4f4f0",n.fillRect(0,0,520,110),n.strokeStyle="#222",n.lineWidth=4,n.strokeRect(5,5,510,100),n.fillStyle="#15181c",n.font=`800 82px ${ue}`,n.textAlign="center",n.textBaseline="middle",n.fillText(s||"12\uAC00 3456",260,59,470),bt(new mt({map:ne(e),roughness:.6}),{near:1,key:"plate"})}function up(s,t=0){let e=s.body,n=e.R,i=e.tw,r=n*(e.rim||.74),o=s.wheel,a=t?18:48,l=y=>{let w=new kn(y.map(M=>new Q(M[0],M[1])),a);return w.rotateZ(-Math.PI/2),w},c=i/2,h=l([[r*.98,-c*.82],[r*1.05,-c*.98],[n*.93,-c*1.02],[n*.985,-c*.86],[n,-c*.55],[n,c*.55],[n*.985,c*.86],[n*.93,c*1.02],[r*1.05,c*.98],[r*.98,c*.82]]),u=l([[r*.88,-c*.8],[r*.93,0],[r*.95,c*.72],[r*.985,c*.86],[r,c*.8]]),d=[],f=[],p=(y,w)=>(w?f:d).push(y.index?y.toNonIndexed():y);p(u);let m=c*.62,x=(y,w,M,S,A,C,R,I=.03)=>{let L=new ee(1,1,1,1,1,3),D=L.attributes.position;for(let U=0;U<D.count;U++){let O=D.getZ(U)+.5,F=z(w,M,O);D.setXYZ(U,z(C,R,O*O)+D.getX(U)*I,D.getY(U)*F*(D.getX(U)>0?.72:1),z(S,A,O))}return L.computeVertexNormals(),L.rotateX(y),L};if(o.t==="disc"||o.t==="aero"){p(l([[.001,m*.9],[r*.35,m*.98],[r*.8,m*1.05],[r*.93,m*.95]]));for(let y=0;y<o.n;y++)p(x(y/o.n*$t,o.w*n*.6,o.w*n,r*.42,r*.9,m*1.02,m*1.06,.012),o.t==="disc"?0:1)}else for(let y=0;y<o.n;y++){let w=y/o.n*$t;if(o.t==="twin")p(x(w-.1,o.w*n*.6,o.w*n*.55,r*.16,r*.95,m*.75,m*1.15)),p(x(w+.1,o.w*n*.6,o.w*n*.55,r*.16,r*.95,m*.75,m*1.15));else if(o.t==="turbine"){let M=x(0,o.w*n,o.w*n*1.3,r*.2,r*.94,m*.9,m*1,.02);M.rotateX(w);let S=M.attributes.position;for(let A=0;A<S.count;A++){let C=S.getY(A),R=S.getZ(A),I=Math.hypot(C,R),L=I/r*.55,D=Math.cos(L),U=Math.sin(L);S.setY(A,C*D-R*U),S.setZ(A,C*U+R*D)}M.computeVertexNormals(),p(M)}else p(x(w,o.w*n*(o.t==="taper"?1.5:1),o.w*n*(o.t==="taper"?.6:1),r*.14,r*.95,m*(o.deep??.8),m*1.12,.035))}p(l([[.001,m*1.06],[r*.13,m*1.02],[r*.17,m*.7]]));{let y=l([[r*.3,-c*.1],[r*.78,-c*.1],[r*.78,c*.06],[r*.3,c*.06]]);p(y,1)}let _=y=>Ne(y.map(w=>{for(let M in w.attributes)["position","normal","uv"].includes(M)||w.deleteAttribute(M);return w})),g=(y,w,M,S)=>bt(new mt({color:y,roughness:w,metalness:M,side:Qt}),{near:1,key:S}),b=new ot(h.toNonIndexed(),g(1315861,.88,0,"tire")),v=new ot(_(d),g(o.c||12041409,o.r??.28,o.m??.95,"rim")),E=new ot(_(f),g(4869199,.5,.8,"disc"));b.castShadow=!0;let T=[b,v,E];if(!t&&o.cal){let y=new tr(i*.4,r*.34,r*.62,2,.015);y.translate(c*.1,0,-r*.6),T.push(new ot(y,g(o.cal,.35,.1,"cal")))}return T}var Lo=class{constructor(t){this.w=this.h=1,this.r=t;let e=this.scene=new Je,n=new os(t),i=new Je;i.background=new ht(.1,.1,.105);let r=(p,m,x,_,g,b)=>{let v=new ot(new fe(p,m),new Se({color:new ht(b,b,b),side:Qt}));v.position.set(x,_,g),v.lookAt(0,0,0),i.add(v)};r(9,2.4,0,6,.5,9),r(1.2,7,-7,2.6,2,5),r(1.2,7,7,2.6,2,4),r(7,1,0,2.6,8,3);let o=new ot(new fe(40,40).rotateX(-Math.PI/2),new Se({color:new ht(.22,.22,.22)}));o.position.y=-1.2,i.add(o),this.env=n.fromScene(i,.02).texture,e.environment=this.env,e.environmentIntensity=1,this.key=new Ti(16777215,1.5),this.key.position.set(-3,9,5),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),Object.assign(this.key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:22}),this.key.shadow.radius=9,this.key.shadow.blurSamples=16,this.key.shadow.bias=-6e-4,this.key.shadow.intensity=.75,e.add(this.key,new Ei(16777215,8947848,.5));let a=5,l=[],c=[],h=14,u=60,d=[[46,0]];for(let p=0;p<=h;p++){let m=p/h*Math.PI/2;d.push([-4.6-Math.sin(m)*a,a-Math.cos(m)*a])}d.push([-9.6,30]),d.forEach(([p,m])=>l.push(-u,m,p,u,m,p));for(let p=0;p<d.length-1;p++)c.push(p*2,p*2+1,p*2+2,p*2+1,p*2+3,p*2+2);let f=new xt;f.setAttribute("position",new lt(l,3)),f.setIndex(c),f.computeVertexNormals(),this.wall=new ot(f,new mt({roughness:.95,envMapIntensity:.55})),this.wall.receiveShadow=!0,e.add(this.wall);{let[p,m]=re(256,256),x=m.createRadialGradient(128,128,20,128,128,126);x.addColorStop(0,"rgba(0,0,0,.62)"),x.addColorStop(.55,"rgba(0,0,0,.34)"),x.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=x,m.fillRect(0,0,256,256),this.ao=new ot(new fe(3.1,6.3).rotateX(-Math.PI/2),new Se({map:ne(p),transparent:!0,depthWrite:!1,toneMapped:!1})),this.ao.position.y=.006}this.txt=new ot(new fe(1,1),new Se({transparent:!0,depthWrite:!1})),this.txt.position.set(0,3.1,-4.5),e.add(this.txt),this.turn=new Et,e.add(this.turn),this.turn.add(this.ao),this.cam=new Qn(26,1,.1,120),this.yaw=.62,this.yawT=.62,this.lift=0,this.cache=new Map,this.wc=new ht,this.slide=0}name(t){let e=this.h>this.w,n=e?"Plate Narrow":"Plate";this.plate=n;let[i,r]=re(2048,900);r.fillStyle=t.ink,r.textAlign="center",r.textBaseline="alphabetic";let o=700,a=()=>(r.font=`italic 900 ${o}px '${n}','Arial Black',sans-serif`,r.measureText(t.name)),l=a(),c=l.actualBoundingBoxLeft+l.actualBoundingBoxRight;o=Math.min(1080,o*1960/c),l=a();let h=l.actualBoundingBoxAscent,u=l.actualBoundingBoxDescent;this.txtH=h+u,this.txtR=(l.actualBoundingBoxLeft+l.actualBoundingBoxRight)/this.txtH,r.fillText(t.name,1024+(l.actualBoundingBoxLeft-l.actualBoundingBoxRight)/2,450+(h-u)/2),this.txt.material.map&&this.txt.material.map.dispose(),this.txt.material.map=Ci(ne(i,{aniso:8})),this.txt.material.needsUpdate=!0}show(t,e,n=0){let i=this.cache.get(t.id);if(!i)for(i=ls(t),this.cache.set(t.id,i);this.cache.size>(this.keep||4);){let o=[...this.cache.keys()].find(a=>a!==t.id&&a!==this.id)??[...this.cache.keys()].find(a=>a!==t.id);this.drop(o)}this.car&&this.car!==i&&this.turn.remove(this.car),this.car=i,this.id=t.id,this.spec=t,this.turn.add(i),this.paint(e);let r=i.userData.mat.userData.u;r.uHead.value=2.2,r.uTail.value=1.2,this.name(t),this.wall.material.color.set(t.wall),this.wc.set(t.wall),this.scene.background=this.wc.clone(),this.slide=n*9,this.ao.scale.set(t.body.W/1.9,1,t.body.L/4.8),this.ao.position.z=(i.userData.S.zN+i.userData.S.zT)/2,this.turn.position.z=0}trim(){let t=this.keep;this.keep=1;for(let e of[...this.cache.keys()])e!==this.id&&this.drop(e);this.keep=t}drop(t){let e=this.cache.get(t);e&&(this.cache.delete(t),e===this.car&&this.turn.remove(e),e.traverse(n=>{n.geometry&&n.geometry.dispose();let i=n.material;if(i){i.map&&i.map.dispose();let r=i.userData.u;r&&r.uOrm&&(r.uOrm.value.dispose(),r.uEm.value.dispose()),i.dispose()}}))}paint(t){let e=this.car.userData.mat;e.userData.u.uPaint.value.set(t),e.userData.ext&&e.userData.ext.color.set(t)}size(t,e,n){this.w=t,this.h=e,this.spec&&this.plate!==(e>t?"Plate Narrow":"Plate")&&this.name(this.spec),this.bottom=n;let i=t/e;this.cam.aspect=i,this.cam.updateProjectionMatrix()}tick(t,e){this.yaw=kt(this.yaw,this.yawT+Math.sin(e*.22)*.06,6,t),this.slide=kt(this.slide,0,7,t);let n=this.w/this.h,i=n<.9;this.turn.rotation.y=-Math.PI+this.yaw,this.turn.position.x=this.slide;let r=i?40:26;this.cam.fov!==r&&(this.cam.fov=r,this.cam.updateProjectionMatrix());let o=Math.tan(r*Math.PI/360),a=(this.h-this.bottom)/this.h,l=i?5.3:6.4,c=Math.max(l/(2*o*n),((i?4.4:3.2)+(this.spec?Math.max(0,this.spec.body.H-1.35)*(i?1:1.9):0))/(2*o*Math.max(a,.4))),h=1.5+this.lift,u=1-2*a*(i?.72:.74),d=this.spec?Math.max(...[-1,1].flatMap(b=>[this.car.userData.S.zN,this.car.userData.S.zT].map(v=>-b*this.spec.body.W*.44*Math.sin(this.turn.rotation.y)+v*Math.cos(this.turn.rotation.y)))):2,f=Math.min(Math.atan2(.62-h,c)-Math.atan(u*o),-Math.atan2(h,c-d)-Math.atan((1-2*a*.99)*o));this.cam.position.set(0,h,c),this.cam.rotation.set(f,0,0);let p=c+4.5,m=2*o*p,x=Math.min(m*a*(i?.4:.48),2*o*n*p*.92/this.txtR),_=x*2048/this.txtH;this.txt.scale.set(_,_*900/2048,1);let g=1-2*a*(i?.33:.34);if(this.txt.position.y=h+p*Math.tan(f+Math.atan(g*o)),this.car)for(let b of this.car.userData.wheels)b.userData.spin.rotation.x=this.slide*1.2}};var dp="varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",pp=`varying vec2 vU; uniform sampler2D t; uniform vec2 px; uniform float first,ex; vec3 s(vec2 o){ return min(texture2D(t,vU+o*px).rgb,vec3(7.)); }
float w(vec3 c){ return first>.5?1./(1.+max(c.r,max(c.g,c.b))*ex):1.; }
void main(){ vec3 a=s(vec2(0.)),b=s(vec2(-1.,-1.)),c=s(vec2(1.,-1.)),d=s(vec2(-1.,1.)),e=s(vec2(1.,1.)); float wa=w(a)*4.,wb=w(b),wc=w(c),wd=w(d),we=w(e); vec3 q=(a*wa+b*wb+c*wc+d*wd+e*we)/(wa+wb+wc+wd+we);
 if(first>.5){ float l=max(q.r,max(q.g,q.b))*ex; q*=smoothstep(.75,2.6,l); } gl_FragColor=vec4(max(q,vec3(0.)),1.); }`,mp="varying vec2 vU; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=texture2D(t,vU+vec2(-px.x,0.)).rgb+texture2D(t,vU+vec2(px.x,0.)).rgb+texture2D(t,vU+vec2(0.,-px.y)).rgb+texture2D(t,vU+vec2(0.,px.y)).rgb; c=c*.125+texture2D(t,vU).rgb*.5; gl_FragColor=vec4(c*k,1.); }",gp=`varying vec2 vU; uniform sampler2D t,g; uniform vec2 px,size; uniform float bloom,vig,sharp,uT,con,sat; uniform vec3 sh,hi;
float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
void main(){ vec3 c=texture2D(t,vU).rgb;
 if(sharp>0.){ vec3 a=texture2D(t,vU+vec2(px.x,0.)).rgb+texture2D(t,vU-vec2(px.x,0.)).rgb+texture2D(t,vU+vec2(0.,px.y)).rgb+texture2D(t,vU-vec2(0.,px.y)).rgb; a*=.25; vec3 d=c-a; float m=max(c.g,a.g)+.04; c+=clamp(d,-m*.22,m*.22)*sharp; }
 c=max(c,vec3(0.))+texture2D(g,vU).rgb*bloom; vec2 v=(vU-.5)*vec2(min(size.x/size.y,1.5),min(size.y/size.x,1.5)); c*=1.-vig*smoothstep(.12,.85,dot(v,v)*1.6);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 vec3 q=gl_FragColor.rgb; float l=dot(q,vec3(.2126,.7152,.0722)); q=mix(vec3(l),q,sat); q*=mix(sh,hi,smoothstep(.0,.55,l)); q=pow(max(q,vec3(0.)),vec3(mix(.86,1.,smoothstep(.0,.22,l)))); q=mix(q,q*q*(3.-2.*q)*1.02,con); gl_FragColor.rgb=max(q,vec3(0.));
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(h(gl_FragCoord.xy+fract(uT)*61.)-.5)*.012;
}`,ko=class{static ok(t){return t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float")}constructor(t,e=4){this.r=t,this.samples=e,this.cam=new si(-1,1,1,-1,0,1),this.scene=new Je;let n=new xt;n.setAttribute("position",new lt([-1,-1,0,3,-1,0,-1,3,0],3)),this.tri=new ot(n),this.tri.frustumCulled=!1,this.scene.add(this.tri),this.scene.matrixWorldAutoUpdate=!1;let i=(o,a,l={})=>new Ce({vertexShader:dp,fragmentShader:o,uniforms:Object.fromEntries(Object.entries(a).map(([c,h])=>[c,{value:h}])),depthTest:!1,depthWrite:!1,toneMapped:!1,...l}),r=()=>new Q;this.down=i(pp,{t:null,px:r(),first:0,ex:1}),this.up=i(mp,{t:null,px:r(),k:1},{blending:$s,transparent:!0}),this.last=i(gp,{t:null,g:null,px:r(),size:r(),bloom:.42,vig:.2,sharp:0,uT:0,con:.14,sat:1.08,sh:new k(1,1,1),hi:new k(1,1,1)},{toneMapped:!0}),this.rt=new Jn(4,4,{type:Ao,samples:e}),this.rt.texture.generateMipmaps=!1,this.mips=[];for(let o=0;o<5;o++){let a=new Jn(4,4,{type:Ao,depthBuffer:!1});a.texture.generateMipmaps=!1,this.mips.push(a)}this.w=this.h=0}size(){let t=this.r.getDrawingBufferSize(yp),e=Math.max(8,t.x),n=Math.max(8,t.y);e===this.w&&n===this.h||(this.w=e,this.h=n,this.rt.setSize(e,n),this.mips.forEach((i,r)=>i.setSize(Math.max(2,e>>r+1),Math.max(2,n>>r+1))))}soft(t){let e=Math.min(this.samples,t?2:4);this.rt.samples!==e&&(this.rt.samples=e,this.rt.dispose())}pass(t,e){this.tri.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}begin(){this.size(),this.r.setRenderTarget(this.rt)}end(t={}){let e=this.r,n=this.down.uniforms,i=this.up.uniforms,r=this.last.uniforms,o=e.autoClear,a=e.shadowMap.autoUpdate;e.autoClear=!1,e.shadowMap.autoUpdate=!1,n.ex.value=e.toneMappingExposure;let l=this.rt;this.mips.forEach((c,h)=>{n.t.value=l.texture,n.px.value.set(1/l.width,1/l.height),n.first.value=h?0:1,this.pass(this.down,c),l=c});for(let c=this.mips.length-1;c>0;c--){let h=this.mips[c],u=this.mips[c-1];i.t.value=h.texture,i.px.value.set(1/h.width,1/h.height),i.k.value=.9,this.pass(this.up,u)}r.t.value=this.rt.texture,r.g.value=this.mips[0].texture,r.px.value.set(1/this.w,1/this.h),r.size.value.set(this.w,this.h),r.uT.value=(r.uT.value+.137)%1;for(let c in t)if(t[c]!==void 0){let h=r[c];h.value&&h.value.isVector3?h.value.set(...t[c]):h.value=t[c]}this.pass(this.last,null),e.autoClear=o,e.shadowMap.autoUpdate=a}dispose(){this.rt.dispose(),this.mips.forEach(t=>t.dispose())}},yp=new Q;async function Do(s,t,e,n=1e4){let i=s.compile(t,e),r=performance.now();for(;i.size&&performance.now()-r<n;){for(let o of i){let a=s.properties.get(o).currentProgram;(!a||a.isReady())&&i.delete(o)}i.size&&await new Promise(o=>setTimeout(o,12))}}var xp=(s,t=!0)=>(s.userData.own=!0,s.castShadow=t,s.receiveShadow=!0,s),bh={pvM(){return this._pv||(this._pv=bt(new mt({color:16777215,roughness:.22,metalness:.35,side:Qt}),{rd:1,key:"pv",frag:"vec2 q=vec2(vRd.x*1.02,vRd.y); vec2 m=fract(q*vec2(1.,.5)); vec2 e=fract(q*vec2(6.,6.)); float fr=step(m.x,.03)+step(.97,m.x)+step(m.y,.02)+step(.98,m.y); float ln=step(e.x,.06)+step(e.y,.06); float far=smoothstep(.25,.05,fwidth(vRd.y)); diffuseColor.rgb=mix(vec3(.018,.028,.062),vec3(.05,.07,.12),min(ln,1.)*far*.6); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.44,.46),min(fr,1.)*mix(.35,1.,far)); if(!gl_FrontFacing) diffuseColor.rgb=mix(vec3(.30,.31,.32),vec3(.46,.47,.48),min(fr,1.));"}))},pathM(){return this._path||(this._path=bt(new mt({color:16777215,roughness:.92,map:this.tx.gr.map}),{rd:1,key:"path",frag:"float x=vRd.x,s=vRd.y,aa=fwidth(x)+.01; vec3 b=vec3(.155,.15,.145)*(.8+diffuseColor.g*.9); float l=(1.-smoothstep(.05,.05+aa,abs(x)))*step(fract(s/5.),.55); float w=1.-smoothstep(.05,.05+aa,abs(abs(x)-1.72)); b=mix(b,vec3(.72,.50,.08),l*.85); b=mix(b,vec3(.72),w*.85); diffuseColor.rgb=b*(1.-uWet*.3); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.83,.88),uSnow*.6);"}))},blueM(){return this._blue||(this._blue=bt(new mt({color:16777215,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),{rd:1,key:"hip",frag:"float w=smoothstep(-.1,.45,ns(vRd.xy*vec2(4.,2.))+.35*ns(vRd.xy*15.)); diffuseColor.rgb=mix(vec3(.10,.11,.12),vec3(.02,.13,.42),w*.92);"}))},retM(){return this._ret||(this._ret=bt(new mt({color:16777215,roughness:.9,side:Qt,map:this.tx.gr.map}),{rd:1,key:"ret",frag:"float s=vRd.y,h=vRd.z; float as=fwidth(s)+.01,ah=fwidth(h)+.01; float p=floor(s/3.); float x=fract(s/3.)*3.; vec3 b=vec3(.43,.42,.395)*(.9+.14*nh(vec2(p,3.)))*(.86+.35*diffuseColor.g); float rib=smoothstep(.1,.1+as*2.,abs(mod(x,.5)-.25)); float far=smoothstep(.5,.08,as); b*=mix(1.,.86+.14*rib,far*step(.35,h)); b*=1.-.55*(1.-smoothstep(.02,.02+as,min(x,3.-x))); b*=1.-.4*smoothstep(1.1,.0,h)*(.5+.5*ns(vec2(s*.5,h))); b*=1.-.3*smoothstep(.55,.8,ns(vec2(s*1.7,h*.12)))*far; diffuseColor.rgb=b*(1.-uWet*.25);"}))},under(s,t,e,n,i,r,o,a){let l=this.road,c=new Jt,h=this.id==="city",u=m=>e[m].dip>.12,d=m=>{let x=l.zone(r+m*at,"tunnel");return!!x&&x.under},f=m=>{let x=[],_=-1;for(let g=0;g<=o;g++){let b=m(g);if(b&&_<0&&(_=g),_>=0&&(!b||g===o)){let v=g;v>_&&x.push([_,v]),_=-1}}return x};for(let[m,x]of f(_=>u(_)&&!d(_)))for(let _ of[-1,1]){let g=v=>e[v].dip+1.02;i(c,_*(a-.05),0,_*(a-.05),g,[-_,0],0,m,x),i(c,_*(a-.05),g,_*(a+.22),1.02,[0,1],0,m,x),i(c,_*(a+.22),1.02,_*(a+.22),0,[_,0],0,m,x);let b=(v,E,T,y,w)=>_>0?i(w,v,E,T,y,[0,1],.02,m,x):i(w,-T,y,-v,E,[0,1],.02,m,x);h?b(a+Nn+.38,.12,a+Nn+9,.02,t):b(a+.2,.03,a+9.5,-.04,t)}for(let[m,x]of f(d))i(t,-a-9,.03,a+9,.03,[0,1],.02,Math.max(0,m-1),Math.min(o,x+1));c.empty||this.add(s,c.make(),this.retM(),{cast:!0});let p=[];for(let m of l.zones)if(m.under){for(let[x,_]of[[m.s0,-1],[m.s1,1]])if(x>=r&&x<r+et){let g=N(Math.round((x-r)/at),0,o),b=2*a+.7,v=(y,w)=>{let M=e[g];return{x:M.x+M.ct*y,y:M.y+w,z:M.z+M.st*y,ry:-M.th}};p.push({...v(0,5.05),sc:[b,e[g].dip-3.95,.9],c:[.5,.49,.46]});let E=Math.round(b/1.1),T=e[g];for(let y=0;y<E;y++){let w=v((y+.5)*b/E-b/2,4.95);w.x-=Math.sin(T.th)*.5*-_,w.z+=Math.cos(T.th)*.5*-_,p.push({...w,sc:[b/E,.5,.06],c:y%2?[.02,.02,.022]:[.8,.52,.03]})}for(let y of[-1,1])p.push({...v(y*(a+.1),-.5),sc:[.7,e[g].dip+1.5,.9],c:[.5,.49,.46]})}}this.inst(s,this.g.box,this.prop,p,{cast:!0})},places(s,t,e,n,i,r,o){let a=this.road,l=a.map.e||{},c=s.o,h=[],u=(m,x,_,g={})=>{let b=n(m,x,_);return{x:b[0]+c.x,y:b[1]+c.y,z:b[2]+c.z,ry:-e[m].th,d:x,ls:m*at,...g}},d=m=>m>=r&&m<r+et,f=m=>N(Math.round((m-r)/at),0,48),p=m=>m.map(x=>x);this.c.bike&&this.bikeway(s,t,e,n,i,r,h,u);for(let m of a.zones)m.type==="bridge"&&m.s1-m.s0>690&&a.name((m.s0+m.s1)/2)==="\uC138\uC885\uB85C"&&(l.rv||[]).some(x=>x[1]==="\uAE08\uAC15"&&x[0]>m.s0&&x[0]<m.s1)&&this.crane(s,m,r,o,h);if(this.id==="city")for(let[m,x,_]of l.bs||[]){if(!d(m)||x>0&&a.clear(s.k)||s.cross&&Math.abs(m-r-48)<24)continue;let g=N(f(m),3,45),b=x*(o+3.3),v=this.kit(),E=new Et,T=(M,S,A,C,R,I,L)=>{let D=xp(new ot(new ee(M,S,A),L),L!==v.g);D.position.set(C,R+S/2,I),E.add(D)};T(.05,1.9,5.2,x*.75,.35,0,v.g);for(let M of[-2.6,0,2.6])T(.08,2.45,.08,x*.75,0,M,v.f);T(.05,1.9,1.3,0,.35,0,v.g),E.children[E.children.length-1].rotation.y=Math.PI/2,E.children[E.children.length-1].position.z=-2.6,T(1.9,.1,5.8,0,2.45,0,v.f),T(.06,.26,5.8,-x*.95,2.36,0,v.dk),T(.42,.06,3.4,x*.42,.45,.4,v.f);for(let M of[-1,1.8])T(.3,.45,.06,x*.42,0,M,v.dk);let y=n(g,b,.17);E.position.set(y[0]+c.x,y[1]+c.y,y[2]+c.z),E.rotation.y=-e[g].th,s.g.add(E),s.lots.push([g*at,b,7,3]);let w=Math.max(1,g-2);h.push(u(w,x*(o+.8),0,{sc:[.07,3,.07],c:[.3,.32,.34]})),x>0&&this.board(s,n,e,w,x*(o+.8),2.72,.98,256,232,(M,S,A)=>{M.fillStyle="#1d5fa8",M.beginPath(),M.arc(S/2,76,72,0,7),M.fill(),M.fillStyle="#fff",M.fillRect(S/2-34,40,68,58),M.fillStyle="#1d5fa8",M.fillRect(S/2-27,48,54,24),M.fillStyle="#fff",M.beginPath(),M.arc(S/2-18,102,9,0,7),M.arc(S/2+18,102,9,0,7),M.fill(),M.fillStyle="#f4f4f2",M.fillRect(2,156,S-4,74),M.fillStyle="#16191b",M.textAlign="center",M.font=`700 38px ${ue}`,M.fillText(_,S/2,195,S-16)})}for(let[m,x]of(l.tg||[]).map((_,g)=>[_,g]))d(m)&&this.toll(s,e,n,i,r,o,f(m),a.map.goal==="dt"==(x===0)?"\uB300\uC804":"\uC11C\uC138\uC885",h,u);for(let m of l.ov||[])d(m[0])&&this.over(s,e,f(m[0]),o,m,h);for(let m of l.lm||[])d(m[1])&&this.bowl(s,m);this.inst(s,this.g.box,this.prop,h,{cast:!0})},bikeway(s,t,e,n,i,r,o,a){let l=this.road,c=et/at;if(!l.solar){let p=[];for(let _=0;_<l.map.p.length;_++)l.map.p[_]===8&&l.name(_*et+48)==="\uC138\uC885\uB85C"&&p.push(_);let m=Math.round(4600/et),x=l.name(p[0]*et-200)==="\uBD81\uC720\uC131\uB300\uB85C";l.solar=p.length?x?[p[0],p[Math.min(m,p.length-1)]]:[p[Math.max(0,p.length-1-m)],p[p.length-1]]:[1,0]}let h=p=>l.med(r+p*at)>5.3,u=h(0)?0:22,d=h(c)?c:c-22,f=new Jt;if(i(f,-1.95,.05,1.95,.05,[0,1],u,d),this.add(s,f.make(),this.pathM()),s.k>=l.solar[0]&&s.k<=l.solar[1]){let p=new Jt,m=new Jt,x=3,_=3.5;i(p,-2.2,x,2.2,_,[-.11,.99],0,c),this.add(s,p.make(),this.pvM(),{cast:!0});for(let[g,b]of[[-2.2,x],[2.2,_]])i(m,g,b-.14,g,b+.05,[Math.sign(g),0],0,c);i(m,-1,x+.02,-.92,x+.03,[0,-1],0,c),this.add(s,m.make(),this.steel);for(let g=0;g<c;g+=2){let b=[.36,.38,.4];for(let[v,E]of[[-1.86,x],[1.86,_-.05]])o.push(a(g,v,0,{sc:[.11,E,.11],c:b}));g%4===0&&o.push(a(g,0,(x+_)/2-.13,{sc:[4.3,.1,.09],c:b,rz:.113}))}}if(xe(s.k,17)<.4){let p=this.rider(),m=xe(s.k,3)<.5?1:-1,x={},_=r+48;s.g.add(p);let g=4.6+xe(s.k,9)*2.4;s.train=b=>{_+=m*g*b,(_>r+et*3||_<r-et*2)&&(_=r+48-m*et*1.5);let v=Math.floor(_/et),E=_>8&&l.map.p[v]===8;p.visible=E,E&&(this.surf(_,m*.9,x),p.position.set(x.x+Math.cos(x.th)*m*.9,x.y+.05,x.z+Math.sin(x.th)*m*.9),p.rotation.y=-x.th+(m<0?Math.PI:0),p.userData.w.forEach(T=>T.rotation.x-=g*b/.34),p.userData.l.forEach((T,y)=>T.rotation.x=Math.sin(performance.now()*.007+y*Math.PI)*.42+.35))},(this.trains=this.trains||[]).push(s.train)}},rider(){let s=this.kit(),t=new Et,e=this._rid||(this._rid={w:new qe(.33,.022,6,18).rotateY(Math.PI/2),b:new ee(1,1,1),h:new be(.115,10,8)}),n=(o,a,l,c,h,u,d,f,p=0)=>{let m=new ot(o,a);return m.position.set(l,c,h),m.scale.set(u,d,f),m.rotation.x=p,m.castShadow=!0,t.add(m),m},i=[n(e.w,s.dk,0,.35,-.52,1,1,1),n(e.w,s.dk,0,.35,.5,1,1,1)];n(e.b,s.cl[0],0,.66,0,.035,.035,.75,.25),n(e.b,s.cl[0],0,.6,-.42,.035,.62,.035,.25),n(e.b,s.dk,0,.98,-.36,.5,.03,.03),n(e.b,s.wh,0,1.16,.02,.34,.56,.2,-.6),n(e.b,s.wh,0,1.12,-.24,.42,.07,.4,.5),n(e.h,s.cl[1],0,1.52,-.2,1.1,1.05,1.3);let r=[-.09,.09].map(o=>{let a=new Et;a.position.set(o,.93,.14);let l=new ot(e.b,s.dk);return l.scale.set(.12,.72,.14),l.position.y=-.34,l.castShadow=!0,a.add(l),t.add(a),a});return t.userData={w:i,l:r},t},crane(s,t,e,n,i){let r=t.s1-t.s0,o={},a={},l=.2,c=[.8,.8,.77];for(let h of[87.5,272.5,457.5,642.5]){let u=t.s0+h/735*r;if(!(u<e||u>=e+et)){this.surf(u,0,o);for(let d of[-1,1]){let f=x=>{let _=d*(n+1.1+x*Math.tan(l));return[o.x+Math.cos(o.th)*_,o.y+x,o.z+Math.sin(o.th)*_]},p=f(-7);i.push({x:p[0],y:p[1],z:p[2],ry:-o.th,rz:-l*d,sc:[1.7,34,3.4],c});let m=f(26.2);i.push({x:m[0],y:m[1],z:m[2],ry:-o.th,rz:-l*d,sc:[2,1.2,3.9],c:[.62,.62,.6]});for(let x of[-1,1])for(let _=0;_<9;_++){let g=x*(18+_*7.6);this.surf(N(u+g,2,1e9),0,a);let b=d*(n+.45),v=[a.x+Math.cos(a.th)*b,a.y+.5,a.z+Math.sin(a.th)*b],E=f(12.5+_*1.45),T=E[0]-v[0],y=E[1]-v[1],w=E[2]-v[2],M=Math.hypot(T,y,w);i.push({x:v[0],y:v[1],z:v[2],ry:Math.atan2(T,w),rx:Math.acos(y/M),sc:[.12,M,.12],c:[.84,.85,.86]})}s.pts.push([...f(27.4).map((x,_)=>x-[s.o.x,s.o.y,s.o.z][_]),3,.2,.15,1.2])}i.push({x:o.x,y:o.y-46,z:o.z,ry:-o.th,sc:[2*n+2,42,4.5],c:[.55,.54,.51]})}}},toll(s,t,e,n,i,r,o,a,l,c){o=N(o,10,38);for(let g of[-1,1])s.lots.push([o*at,g*(r+8.5),46,20]);let h=this.kit(),u=new Jt,d=new Jt,f=o-10,p=o+10;for(let g of[-1,1])g>0?n(u,r,-.005,r+15,0,[0,1],f,p,.5):n(u,-r-15,0,-r,-.005,[0,1],f,p,.5);this.add(s,u.make(),this.roadMat),n(d,.35,.012,this.c.laneW-.3,.012,[0,1],Math.max(0,o-16),Math.min(48,o+6)),this.add(s,d.make(),this.blueM());let m=[r+.6,r+5.2,r+9.8];for(let g of[-1,1])for(let b of m){l.push(c(o,g*b,0,{sc:[1.2,.24,15],c:[.62,.61,.58]}),c(o,g*b,.2,{sc:[.42,6,.42],c:[.8,.81,.82]}),c(o-1,g*b,.24,{sc:[1.05,2.35,2.5],c:[.72,.74,.75]}),c(o-1,g*b,1.15,{sc:[1.09,.95,2.1],c:[.05,.065,.075]}));for(let v=0;v<5;v++)l.push(c(o-4,g*b,.24+v*.2,{sc:[.7,.2,.34],c:v%2?[.02,.02,.02]:[.82,.55,.04]}))}let x=2*(r+13.2);l.push(c(o,0,6.1,{sc:[x,1.5,9],c:[.84,.85,.86]}),c(o,0,6.35,{sc:[x+.12,.42,9.12],c:[.03,.2,.46]})),this.board(s,e,t,o,0,8.7,7.2,768,192,(g,b,v)=>{g.fillStyle="#0b6b41",g.fillRect(0,0,b,v),g.fillStyle="#fff",g.textAlign="center",g.font=`800 112px ${ue}`,g.fillText(a,b/2,v/2+6,b-60)});for(let g of[-1,1])l.push(c(o,g*3,7.6,{sc:[.2,1.2,.2],c:[.4,.42,.44]}));let _=s.g.children[s.g.children.length-1];_.position.x+=Math.sin(t[o].th)*-4.4,_.position.z+=Math.cos(t[o].th)*4.4;for(let[g,b,v]of[[this.c.laneW/2,"\uD558\uC774\uD328\uC2A4","#1558b0"],[r+2.9,"\uC77C\uBC18","#2b7d46"],[-this.c.laneW/2,"\uC77C\uBC18","#2b7d46"]]){this.board(s,e,t,o,g,5.55,2.7,384,128,(T,y,w)=>{T.fillStyle=v,T.fillRect(0,0,y,w),T.fillStyle="#fff",T.textAlign="center",T.font=`800 74px ${ue}`,T.fillText(b,y/2,w/2+5,y-30)});let E=s.g.children[s.g.children.length-1];E.position.x+=Math.sin(t[o].th)*-4.7,E.position.z+=Math.cos(t[o].th)*4.7}},over(s,t,e,n,[i,r,o,a,l],c){let h=this.road,u=t[e],d=u.th+o,f=Math.sin(d),p=-Math.cos(d),m=Math.max(.4,Math.abs(Math.sin(o))),x=r==="t"?11:r==="f"?5.5:6.3,_=u.y+(u.dip||0),g=r==="t"?230:r==="f"?(n+4.4)/m:(n+46)/m,b=[.56,.55,.52],v=(F,H,V,G=b,pt={})=>c.push({x:u.x+f*F+(pt.o||0)*p*-1,y:_+H,z:u.z+p*F+(pt.o||0)*f,ry:-d,sc:V,c:G,rx:pt.rx||0}),E=-p,T=(F,H,V,G,pt)=>c.push({x:u.x+f*F+E*H,y:_+V,z:u.z+p*F+f*H,ry:-d,sc:G,c:pt});if(r==="f"){let F=[.3,.42,.44];v(0,x,[a,.5,g*2+1.6],[.6,.6,.58]);for(let H of[-1,1])T(0,H*a/2,x+.5,[.06,1.15,g*2+1.6],F),v(H*g,0,[.7,x,.7],[.55,.56,.56]);for(let H of[-1,1]){let G=Math.sin(u.th),pt=-Math.cos(u.th);for(let yt=0;yt<14;yt++)c.push({x:u.x+f*H*g+G*(1.6+yt*.62),y:_+x-(yt+1)*x/14+.1,z:u.z+p*H*g+pt*(1.6+yt*.62),ry:-u.th,sc:[1.9,.36,.66],c:[.56,.56,.55]})}return}v(0,x,[a,1.7,g*2],b),v(0,x-.7,[a*.6,.7,g*2],[.5,.49,.46]);for(let F of[-1,1])T(0,F*(a/2-.15),x+1.7,[.3,r==="t"?1.7:1,g*2],[.62,.61,.58]);let y=(n+2.4)/m,w=r==="t"?[...Array(6)].flatMap((F,H)=>[y+H*38,-y-H*38]).filter(F=>Math.abs(F)<g):[y,-y];for(let F of w)v(F,-9,[a*.5,x+8.4,2.2],[.54,.53,.5]),v(F,x-1.7,[a*.86,1.1,2.6],[.54,.53,.5]);if(r==="r")for(let F of[-1,1])v(F*(g-7),-12,[a+1.5,x+12.6,14],[.46,.45,.42]);if(r!=="t")return;for(let F=-210;F<=210;F+=42)for(let H of[-1,1])T(F,H*(a/2-.5),x+1.7,[.26,7,.26],[.45,.47,.48]),T(F,H*(a/2-2),x+7.4,[3.2,.1,.1],[.45,.47,.48]);let M=this.kit(),S=this._car||(this._car=new ee(2.95,3.5,24)),A=this._win||(this._win=new ee(3,.75,21)),C=new Et,R=[];for(let F=0;F<8;F++){let H=new Et,V=new ot(S,M.wh),G=new ot(A,M.dk),pt=new ot(A,M.cl[1]);G.position.y=.55,pt.position.y=-.7,pt.scale.set(1,.4,1.12),V.castShadow=!0,H.add(V,G,pt),H.rotation.y=-d,C.add(H),R.push(H)}s.g.add(C);let I=-700-xe(s.k,5)*500,L=a/4,D=u.x+E*L,U=u.z+f*L,O=_+x+1.7+2;s.train=F=>{I+=58*F,I>1500&&(I=-900),R.forEach((H,V)=>{let G=I-V*25;H.visible=Math.abs(G)<g-14,H.visible&&H.position.set(D+f*G,O,U+p*G)})},s.train(0),(this.trains=this.trains||[]).push(s.train)},bowl(s,[,t,e,n,i,r,o]){let a=this.road,l=a.pos(t,e,{}),c=a.height(l.x,l.z,a.index(l.z)),h=l.th+r,u=new Jt,d=new Jt,f=44,p=!!o,m=(g,b,v,E,T,y)=>{for(let w=0;w<f;w++){let M=g.p.length/3;for(let S of[w,w+1]){let A=S/f*Math.PI*2,C=O=>{let F=Math.sin(A)*n/2*O,H=Math.cos(A)*i/2*O;return[l.x+Math.sin(h)*F+Math.cos(h)*H-s.o.x,l.z-Math.cos(h)*F+Math.sin(h)*H-s.o.z]},R=C(b),I=C(E),L=y?0:R[0]-(l.x-s.o.x),D=y?0:R[1]-(l.z-s.o.z),U=Math.hypot(L,D)||1;g.v(R[0],c+v-s.o.y,R[1],L/U,y?1:.1,D/U,S,v*.2,[S*4,S*4,v,0]),g.v(I[0],c+T-s.o.y,I[1],L/U,y?1:.1,D/U,S,T*.2,[S*4,S*4,T,0])}g.q(M,M+1,M+2,M+3)}};m(u,1,-4,1,11,0),m(u,1,11,1.05,15,0),m(u,1.05,15,1.03,p?23:27,0),m(u,1.03,p?23:27,.62,5,1),this.add(s,u.make(),this.conc,{cast:!0}),p||(m(d,1.07,30,.72,34,1),this.add(s,d.make(),this.steel,{cast:!0}));let x=[],_=(g,b)=>{let v=Math.sin(g)*n/2*b,E=Math.cos(g)*i/2*b;return{x:l.x+Math.sin(h)*v+Math.cos(h)*E,z:l.z-Math.cos(h)*v+Math.sin(h)*E}};if(p)for(let g=0;g<6;g++){let b=g/6*6.283+.4,v=_(b,1.07);x.push({...v,y:c,sc:[1,46,1],c:[.62,.64,.66]},{...v,y:c+42,ry:Math.atan2(l.x-v.x,l.z-v.z),sc:[11,6,.8],c:[.86,.87,.86]})}else for(let g=0;g<22;g++){let b=_(g/22*6.283,1.08);x.push({...b,y:c-2,sc:[.9,34,.9],c:[.74,.76,.78]})}this.inst(s,this.g.box,this.prop,x,{cast:!0})}};var Mh=/대종로|동구청로|옥천로|대전로|계룡로|한밭대로|동서대로|월드컵대로/,_h=[["\uC878\uC74C\uC6B4\uC804","\uC26C\uC5C8\uB2E4 \uAC00\uC138\uC694"],["\uC548\uC804\uAC70\uB9AC","\uB109\uB109\uD558\uAC8C \uB450\uC138\uC694"],["\uC804 \uC88C\uC11D","\uC548\uC804\uB760\uB97C \uB9E4\uC138\uC694"],["\uCC28\uB85C\uB97C \uBC14\uAFC0 \uB550","\uAE5C\uBE61\uC774 \uBA3C\uC800"]],wh=[30,50,60,70,80,100,110],Sh={numM(){if(this._num)return this._num;let[s,t]=re(1024,256),e=1024/8;return t.textAlign="center",t.textBaseline="middle",wh.forEach((n,i)=>{let r=(i+.5)*e;t.save(),t.translate(r,128),t.strokeStyle="#d8d7d0",t.lineWidth=9,t.beginPath(),t.ellipse(0,0,54,116,0,0,7),t.stroke(),t.scale(n>99?.62:.86,2.1),t.fillStyle="#d8d7d0",t.font="800 62px Pretendard, 'Text', sans-serif",t.fillText(n,0,3),t.restore()}),this._num=bt(new mt({map:ne(s,{aniso:8}),transparent:!0,depthWrite:!1,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{rd:1,key:"num",frag:"diffuseColor.a*=smoothstep(.12,.5,ns(vRd.xy*vec2(5.,3.))+.3*ns(vRd.xy*17.))*.92*(1.-uSnow*.8);"})},pinkM(){return this._pink||(this._pink=bt(new mt({color:16777215,roughness:.75,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{rd:1,key:"pink",frag:"diffuseColor.rgb=vec3(.50,.135,.185)*(.88+.2*ns(vRd.xy*3.)); diffuseColor.a*=smoothstep(.10,.48,ns(vRd.xy*vec2(5.,2.))+.35*ns(vRd.xy*17.))*.95*(1.-uSnow*.85);"}))},towerG(){if(this._tw)return this._tw;let s=new Jt,t=(i,r,o)=>{let a=new k(r[0]-i[0],r[1]-i[1],r[2]-i[2]).normalize(),l=new k(Math.abs(a.y)>.9?1:0,Math.abs(a.y)>.9?0:1,0).cross(a).normalize(),c=a.clone().cross(l);for(let[h,u]of[[l,c],[c,l]]){let d=s.p.length/3;for(let[f,p]of[[i,-1],[i,1],[r,-1],[r,1]])s.v(f[0]+u.x*p*o,f[1]+u.y*p*o,f[2]+u.z*p*o,h.x,h.y,h.z,0,0);s.q(d,d+1,d+2,d+3),s.q(d+1,d,d+3,d+2)}},e=i=>z(3.6,.75,N(i/27,0,1)),n=[0,7,13,18.5,23,27,32,37,42];for(let i=0;i<n.length-1;i++){let r=e(n[i]),o=e(n[i+1]),a=n[i],l=n[i+1],c=[[-1,-1],[1,-1],[1,1],[-1,1]];c.forEach(([h,u],d)=>{let[f,p]=c[(d+1)%4];t([h*r,a,u*r],[h*o,l,u*o],.13),t([h*r,a,u*r],[f*o,l,p*o],.07),i%2&&t([h*r,a,u*r],[f*r,a,p*r],.07)})}for(let[i,r]of[[29,7],[34.5,6.2],[40,5.4]])for(let o of[-1,1])t([0,i+1.6,-.5],[o*r,i,0],.09),t([0,i,-.6],[o*r,i,0],.09),t([0,i,.6],[o*r,i,0],.09),t([o*r,i,0],[o*r,i-1.9,0],.1);return this._tw=s.make()},towerAt(s){let t=this.road,e=s*384+40,n=xe(Math.floor(s/9),41)>.5?1:-1;if(e<40||e>t.length-400)return null;let i={};return t.pos(e,n*(150+xe(s,7)*60),i),{x:i.x,z:i.z,y:t.height(i.x,i.z,t.index(i.z))-.5,sd:n,th:i.th||0}},lines(s,t){if(!t.length)return;let e=new xt;e.setAttribute("position",new lt(t,3));let n=new Ln(e,this.wire);n.userData.own=!0,n.position.copy(s.o),s.g.add(n)},*korea(s,t,e,n,i,r,o){let a=this.road,l=s.o,c=this.c,h=this.id==="city",u=a.name(r+48),d=[],f=[],p=(_,g,b,v)=>{let E=n(_,g,b);return{x:E[0]+l.x,y:E[1]+l.y,z:E[2]+l.z,ry:-e[_].th,d:g,ls:_*at,...v}},m=_=>!a.zone(_,"tunnel")&&!a.zone(_,"bridge");if(h&&Mh.test(u)&&a.side(s.k,1)!=="w"){let _=[],g=[-16,16,48,80,112],b=[],v=o+.95,E=[];for(let T of g){if(!(m(r+T)&&Mh.test(a.name(N(r+T,0,a.length)))&&a.prof(r+T).kind==="city")){b.push(null);continue}let w=N(T/at,0,48),M=n(w,v,0),S=T-w*at,A=e[w].th;b.push([M[0]+Math.sin(A)*S,M[1],M[2]-Math.cos(A)*S,e[w].ct,e[w].st])}for(let T=1;T<4;T++){if(!b[T]||s.cross&&T===2)continue;let y=g[T]/at,w=xe(s.k*3+T,3);f.push(p(y,v,-.4,{sc:[.3,10.4,.3],c:[.5,.49,.46],h:3}),p(y,v,.15,{sc:[.32,1.5,.32],c:[.62,.47,.05],h:3}));for(let[S,A]of[[9.3,1.9],[8.5,1.5]])d.push(p(y,v,S,{sc:[A,.09,.09],c:[.34,.35,.36]}));for(let S of[-.85,0,.85])f.push(p(y,v+S,9.38,{sc:[.1,.24,.1],c:[.72,.72,.7]}));if(w>.45)for(let S of w>.75?[-.5,.5]:[.45])f.push(p(y,v+S,7,{sc:[.62,1.05,.62],c:[.47,.49,.5]}));else d.push(p(y,v-.28,1.9,{sc:[.22,.55,.4],c:[.55,.56,.55]}));let M=b[T];if(w<.7)for(let S of[0,1]){let A=7+xe(s.k+T,9+S)*5,C=(xe(T,s.k+S)-.5)*9;E.push([[M[0],M[1]+6.1,M[2]],[M[0]+M[3]*A+M[4]*C,M[1]+5.6+S,M[2]+M[4]*A-M[3]*C],.5])}}for(let T=1;T<4;T++){let y=b[T],w=b[T+1];if(!(!y||!w))for(let[M,S,A]of[[-.85,9.6,.55],[0,9.6,.5],[.85,9.6,.6],[-.6,8.6,.6],[.6,8.6,.55],[.1,6.35,.75],[.16,6.2,.95],[.05,6.05,.85],[-.05,5.9,1.1]])E.push([[y[0]+y[3]*M,y[1]+S,y[2]+y[4]*M],[w[0]+w[3]*M,w[1]+S,w[2]+w[4]*M],A])}for(let[T,y,w]of E)for(let M=0;M<8;M++)for(let S of[M/8,(M+1)/8])_.push(z(T[0],y[0],S),z(T[1],y[1],S)-Math.sin(S*Math.PI)*w,z(T[2],y[2],S));this.lines(s,_)}yield;let x=wh.indexOf(c.limit);if(x>=0&&!s.cross&&s.k%(h?3:6)===1&&this.id!=="ramp"){let _=new Jt,g=a.med(r+40)/2,b=h?4.2:6.5,v=16,E=h?3:5;for(let T=0;T<c.lanes;T++){let y=g+(T+.5)*c.laneW,w=h?.8:1;for(let[M,S]of[[0,E]]){let A=x/8+.002,C=(x+1)/8-.002;for(let R=M;R<=S;R++){let I=v+R*1,L=R/E,D=e[I];for(let U of[-1,1]){let O=n(I,y+U*w,.012);_.v(...O,0,1,0,U<0?A:C,L,[y+U*w,I*at,.01,0])}if(R){let U=_.p.length/3-4;_.q(U,U+1,U+2,U+3)}}}}this.add(s,_.make(),this.numM())}if(!h){for(let[_,g]of a.map.t)if(g>0&&_-420<r+et&&_>r){let b=N(Math.ceil((_-420-r)/at),0,48),v=N(Math.floor((_-r)/at),0,48);if(v-b<2)continue;let E=new Jt,T=w=>a.med(r+w*at)/2+(c.lanes-.5)*c.laneW,y=-1;for(let w=b;w<=v;w++){let M=T(w);for(let A of[-1,1])E.v(...n(w,M+A*.2,.01),0,1,0,A,w,[M+A*.2,w*at,.01,0]);let S=E.p.length/3-4;w>b&&E.q(S,S+1,S+2,S+3)}this.add(s,E.make(),this.pinkM())}}if(!s.cross&&s.k%(h?11:26)===5&&m(r+60)&&this.id!=="ramp"){let g=o+.7,b=Math.min(o-.6,h?5.5:9),v=[.62,.64,.65];f.push(p(30,g,-.4,{sc:[.26,7.2,.26],c:v})),d.push(p(30,g-b/2,6.6,{sc:[b,.16,.16],c:v}));for(let E=0;E<Math.min(c.lanes,3);E++){let T=g-1.6-E*c.laneW;if(T<g-b)break;d.push(p(30,T,6.05,{sc:[.3,.3,.62],c:[.86,.86,.84]}),p(30,T,6.3,{sc:[.08,.32,.08],c:v}))}d.push(p(30,g-.35,1.3,{sc:[.5,.9,.4],c:[.72,.73,.72]}))}if(this.id==="highway"&&c.limit>=80&&s.k%47===21&&m(r+50)&&!a.clear(s.k)){let _=_h[Math.floor(s.k/47)%_h.length],g=26,b=o+5.2,v=2.3;for(let E of[-3.3,3.3])f.push(p(g,b+E,-2.5,{sc:[.1,6,.1],c:[.6,.61,.62]}));this.board(s,n,e,g,b,v,6.4,1024,176,(E,T,y)=>{E.fillStyle="#f3c316",E.fillRect(0,0,T,y),E.fillStyle="#17191b",E.textAlign="center",E.font="800 92px Pretendard, 'Text', sans-serif",E.fillText(_.join(" "),T/2,y/2+4,T-60)})}if(this.inst(s,this.g.box,this.prop,d,{cast:!0}),this.inst(s,this.g.cyl,this.prop,f,{cast:!0}),yield,!h&&s.k%4===0){let _=s.k/4,g=this.towerAt(_),b=this.towerAt(_+1),v=E=>/b|w/.test(a.side(N(Math.floor(E/et),0,a.map.p.length-1),g?g.sd:1));if(g&&!v(r)){let E=b&&b.sd===g.sd?Math.atan2(b.x-g.x,b.z-g.z):0;if(this.inst(s,this.towerG(),this.prop,[{x:g.x,y:g.y,z:g.z,ry:E,sc:[1,1,1],c:[.5,.53,.56],d:200,ls:40,h:5}],{recv:!1}),b&&b.sd===g.sd&&!v(r+384)&&a.prof(r+400).kind!=="city"){let T=[],y=Math.cos(E),w=-Math.sin(E);for(let[M,S]of[[27.1,7],[32.6,6.2],[38.1,5.4]])for(let A of[-1,1])for(let C=0;C<14;C++)for(let R of[C/14,(C+1)/14])T.push(z(g.x,b.x,R)+y*A*S-l.x,z(g.y,b.y,R)+M-36*R*(1-R)-l.y,z(g.z,b.z,R)+w*A*S-l.z);this.lines(s,T)}}}}};var en=k,vp=qt,Nn=4.6,Jt=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.r=[],this.i=[]}v(t,e,n,i,r,o,a,l,c,h){return this.p.push(t,e,n),this.n.push(i,r,o),this.u.push(a,l),c&&this.r.push(c[0],c[1],c[2]||0,c[3]||0),h&&this.c.push(h[0],h[1],h[2]),this.p.length/3-1}q(t,e,n,i){this.i.push(t,e,n,e,i,n)}make(){let t=new xt;return t.setAttribute("position",new lt(this.p,3)),t.setAttribute("normal",new lt(this.n,3)),t.setAttribute("uv",new lt(this.u,2)),this.r.length&&t.setAttribute("aRd",new lt(this.r,4)),this.c.length&&t.setAttribute("color",new lt(this.c,3)),t.setIndex(this.i),t}get empty(){return!this.i.length}},bp=s=>`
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
diffuseColor.rgb=asp;`,Mp=`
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
if(apt){ float far=smoothstep(.5,.12,px); if(gab){ if(abs(u)>W*.24&&abs(u)<W*.36) wall=mix(wall,acc,.8); float us=u*(bn.x>.5?-sign(vBn.x):sign(vBn.z)); float nd=vNo>999.5?4.:3.; vec2 c=vec2(us/1.75+nd*.5,(v-(H-fh*1.6-4.4))/2.9); if(vNo>-.5&&c.x>0.&&c.x<nd&&c.y>0.&&c.y<1.){ float no=vNo>.5?floor(vNo+.5):101.+floor(fract(seed*17.3)*24.); float g=floor(c.x); float dg=mod(floor(no/pow(10.,nd-1.-g)+.001),10.); float t=texture2D(uNum,vec2((dg+.08+fract(c.x)*.84)/10.,c.y)).r; wall=mix(wall,acc*.55,smoothstep(.35,.6,t)); win=0.; } if(v>H-fh*3.4) win=0.; }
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
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.83,.88),uSnow*max(step(.5,bn.y)*.9,.0));`,Eh=(s,t,e)=>(n,i,r,o,a,l,c,h,u=.5)=>{let d,f;for(let p=c;p<=h;p++){let m=t[p],x=e(p,i,r),_=e(p,o,a),g=m.ct*l[0],b=m.st*l[0],v=p*at,E=n.v(...x,g,l[1],b,(i+r)*u,v*u,[i,v,r,0]),T=n.v(..._,g,l[1],b,(o+a)*u,v*u,[o,v,a,0]);p>c&&n.q(d,f,E,T),d=E,f=T}},ir=class{constructor(t,e){this.scene=t,this.renderer=e,this.chunks=new Map,this.queue=[],this.wait1=[],this.prep=null,this.live=!1,this.root=new Et,t.add(this.root);let n=ah(),i=lh();this.tx={as:n,gr:i,fol:dh(),glow:ph()},this.uB={value:new en(0,0,0)},this.spin=[],this.mats=new Map,this.dummy=new we,this.common()}common(){let t=this.tx.fol,e="float gRough=1.,gRetro=0.,gWetK=.5,gFlat=0.; vec3 gEm=vec3(0.);";this.head=e,this.fol=bt(new mt({map:t,side:Qt,alphaTest:.42,roughness:1,metalness:0,envMapIntensity:.75}),{ird:1,key:"fol",normal:"normal=normalize(vNormal);",vert:"float sway=uTime*1.3+instanceMatrix[3].x*.7+instanceMatrix[3].z*.5; transformed.x+=sin(sway+position.y)*.018*position.y; transformed.z+=cos(sway*.8+position.x)*.012*position.y;",vHead:"uniform float uTime;",frag:"diffuseColor.rgb*=1.32; { float l=dot(diffuseColor.rgb,vec3(.3,.6,.1)); diffuseColor.rgb=mix(vec3(l),diffuseColor.rgb,1.22)*(.42+smoothstep(.0,.42,l)*.5); } diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.82,.87),uSnowy*clamp(.22+.55*smoothstep(-.35,.75,normalize(vWn).y)+(ns(vWp.xz*2.3+vWp.y*3.1)-.5)*.75,0.,.86));",out:"outgoingLight+=gA*directionalLights[0].color*pow(max(dot(-gV,uSun),0.),3.)*.09*(1.-vRd.w);"}),this.trunk=bt(new mt({color:5917244,roughness:1,envMapIntensity:.5}),{ird:1,key:"trunk"}),this.steel=bt(new mt({color:12172994,roughness:.48,metalness:.75,side:Qt}),{rd:1,key:"steel"}),this.conc=bt(new mt({color:11052704,roughness:.92,side:Qt,map:this.tx.gr.map}),{rd:1,tun:1,key:"conc",frag:"diffuseColor.rgb=vec3(.40,.385,.36)*(.86+diffuseColor.g*1.1); diffuseColor.rgb*=.9+.2*ns(vRd.yz*vec2(.5,2.)); diffuseColor.rgb*=1.-.55*smoothstep(.02,.0,abs(fract(vRd.y/6.)-.5)-.485+.5)*0.; diffuseColor.rgb*=1.-.22*ns(vWp.xz*.6+vWp.y*.4)*smoothstep(.3,.9,ns(vWp.xz*.15)+.2); diffuseColor.rgb*=1.-uWet*.25;"}),this.prop=bt(new mt({vertexColors:!1,roughness:.7,metalness:.1}),{ird:1,key:"prop"}),this.wire=new Ji({color:1382427,transparent:!0,opacity:.55,fog:!1}),this.pointMat=new Ce({transparent:!0,depthWrite:!1,blending:$s,uniforms:{map:{value:this.tx.glow},k:{value:400},uFogD:Rt.uFogD,gain:{value:1}},vertexShader:"attribute vec4 aC; varying vec3 vC; uniform float k,uFogD; void main(){ vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; float d=-m.z; vC=aC.rgb*exp(-pow(d*uFogD*.8,1.35)); gl_PointSize=clamp(aC.a*k/max(d,.5),1.5,220.); }",fragmentShader:`uniform sampler2D map; uniform float gain; varying vec3 vC; void main(){ float a=texture2D(map,gl_PointCoord).a; a*=a; gl_FragColor=vec4(vC*a*gain,1.);
#include <colorspace_fragment>
}`}),this.sigMat=new Ce({transparent:!0,depthWrite:!1,blending:ul,blendSrc:dl,blendDst:Cs,uniforms:{k:this.pointMat.uniforms.k,uFogD:Rt.uFogD},vertexShader:"attribute vec4 aC; varying vec3 vC; varying float vOn,vZ; uniform float k,uFogD; void main(){ vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; float d=-m.z; float f=exp(-pow(d*uFogD*.55,1.35)); vC=aC.rgb*f; vOn=aC.a*f; vZ=.86*k/max(d,.5); gl_PointSize=clamp(vZ,3.2,260.); }",fragmentShader:`varying vec3 vC; varying float vOn,vZ; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=length(q),e=max(2.2/max(vZ,3.2),.02); float c=smoothstep(.42+e,.42-e,r); float led=vZ>90.?.72+.42*step(.35,length(fract(q*11.)-.5)*-1.+.85):1.; float lens=mix(1.,.72+.5*max(0.,-q.y),1.-vOn); vec3 col=vC*(c*led*lens+vOn*exp(-r*r*6.)*.55*smoothstep(1.,.55,r)); gl_FragColor=vec4(col,c);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.portalMat=this.conc,this.buildSigns(),this.geos()}buildSigns(){let[t,e]=re(1024,512);e.textAlign="center",e.textBaseline="middle";let n=(h,u,d,f,p)=>{e.save(),e.translate(h*128,u*128),p(d*128,f*128),e.restore()};[30,50,60,110].forEach((h,u)=>n(u,0,1,1,()=>{e.fillStyle="#c9201f",e.beginPath(),e.arc(64,64,62,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(64,64,48,0,7),e.fill(),e.fillStyle="#111",e.font=`700 ${h>99?46:60}px ${ue}`,e.fillText(h,64,68)})),[1,-1].forEach((h,u)=>n(4+u,0,1,1,()=>{e.lineJoin="round",e.beginPath(),e.moveTo(64,10),e.lineTo(122,114),e.lineTo(6,114),e.closePath(),e.lineWidth=12,e.strokeStyle="#c9201f",e.fillStyle="#f6c21c",e.stroke(),e.fill(),e.strokeStyle="#111",e.lineWidth=9,e.beginPath(),e.moveTo(64-h*12,100),e.bezierCurveTo(64-h*12,72,64+h*14,76,64+h*12,48),e.stroke(),e.fillStyle="#111",e.beginPath(),e.moveTo(64+h*12,36),e.lineTo(64+h*12+12,54),e.lineTo(64+h*12-12,54),e.fill()})),[1,-1].forEach((h,u)=>n(6+u,0,1,1,()=>{e.fillStyle="#f3bd17",e.fillRect(14,2,100,124),e.fillStyle="#141414",e.beginPath();let d=f=>64+h*f;e.moveTo(d(-30),10),e.lineTo(d(4),10),e.lineTo(d(38),64),e.lineTo(d(4),118),e.lineTo(d(-30),118),e.lineTo(d(4),64),e.fill()}));let i=(h,u,d,f,p)=>n(h,u,4,1.5,(m,x)=>{e.fillStyle="#0b6b41",e.fillRect(0,0,m,x),e.strokeStyle="#fff",e.lineWidth=5,e.strokeRect(8,8,m-16,x-16),e.fillStyle="#fff",e.textAlign="left",e.font=`700 66px ${ue}`,e.fillText(d[0],40,62),e.fillText(f[0],40,134),e.textAlign="right",e.fillText(d[1],m-92,62),e.fillText(f[1],m-92,134),e.font=`600 34px ${ue}`,e.fillText("km",m-34,72),e.fillText("km",m-34,144)});[80,90,70,100].forEach((h,u)=>n(u,1,1,1,()=>{e.fillStyle="#c9201f",e.beginPath(),e.arc(64,64,62,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(64,64,48,0,7),e.fill(),e.fillStyle="#111",e.font=`700 ${h>99?46:60}px ${ue}`,e.fillText(h,64,68)})),i(4,1,["\uC2E0\uD0C4\uC9C4","8"],["\uB300\uC804","19"]),i(0,2.5,["\uD68C\uB355\uBD84\uAE30\uC810","3"],["\uC11C\uB300\uC804","14"]),i(4,2.5,["\uD310\uAD50","121"],["\uC11C\uC6B8","138"]),this.signTex=ne(t,{aniso:8}),this.sign=bt(new mt({map:this.signTex,roughness:.5,side:Qt,alphaTest:.5}),{rd:1,retro:1,key:"sign",out:"if(!gl_FrontFacing) outgoingLight=vec3(.18)*(.2+outgoingLight.g*.5);"});let[r,o]=re(1024,1024),a=ae(3);o.textAlign="center",o.textBaseline="middle";let l=["\uC624\uB298\uAF43\uC9D1","\uAC00\uC628\uB178\uB798\uBC29","\uD2BC\uD2BC\uB3D9\uBB3C\uBCD1\uC6D0","\uC2F1\uC2F1\uB9C8\uD2B8","\uB2E8\uACE8\uBBF8\uC6A9\uC2E4","\uD558\uB098\uBC84\uAC70","\uD070\uAE38\uBD80\uB3D9\uC0B0","\uB9DB\uB098\uBD84\uC2DD","\uB3D9\uB124\uBE75\uC9D1","\uC0C8\uBCBD\uAD6D\uBC25","\uBC1D\uC740\uC548\uACBD","\uBCC4\uBE5B\uC57D\uAD6D","\uBD04\uB0A0\uC637\uAC00\uAC8C","\uC740\uD589","\uC628\uB204\uB9AC\uC758\uC6D0","\uC81C\uC77C\uC778\uC1C4","\uC790\uB3D9\uCC28","\uC73C\uB738\uC804\uC790","\uC911\uC559\uCCA0\uBB3C","\uD55C\uC194\uCE58\uACFC","\uBC14\uB978\uCE74\uC13C\uD130","\uACE8\uBAA9\uCEE4\uD53C","\uCEE4\uD53C\uBCF6\uB294\uC9D1","24\uC2DC\uD3B8\uC758\uC810","\uC18C\uB9AC\uD559\uC6D0","\uBC14\uB978\uD55C\uC758\uC6D0","\uD2BC\uD2BC\uD5EC\uC2A4","\uD638\uD154","\uCCAD\uCD98\uD638\uD504","\uACE0\uC6B4\uD654\uC7A5\uD488","\uACE0\uAE30\uAD7D\uB294\uC9D1","\uD574\uBB3C\uCE7C\uAD6D\uC218"],c=[["#1b3f8f","#fff"],["#c62a2a","#fff"],["#f3efe4","#23211d"],["#0f6b52","#fff"],["#f2b51d","#231a06"],["#23262b","#ffd36b"],["#e8612c","#fff"],["#fff","#c2262e"],["#5b2a86","#fff"],["#111417","#7fe3ff"]];l.forEach((h,u)=>{let d=u%4*256,f=Math.floor(u/4)*64,p=c[u%c.length];o.fillStyle=p[0],o.fillRect(d,f,256,64),o.fillStyle=p[1],o.font=`800 ${h.length>5?40:46}px ${ue}`,o.fillText(h,d+128,f+34,236)});for(let h=0;h<16;h++){let u=l[(h*5+2)%32],d=c[(h*3+1)%c.length],f=h*64;o.fillStyle=d[0],o.fillRect(f,512,64,256),o.fillStyle=d[1];let p=u.length,m=Math.min(48,236/p);o.font=`800 ${m}px ${ue}`,[...u].forEach((x,_)=>o.fillText(x,f+32,640+(_-(p-1)/2)*m*1.05))}this.shopTex=ne(r,{aniso:4}),this.shop=bt(new mt({map:this.shopTex,roughness:.5,side:Qt}),{rd:1,key:"shop",uniforms:{uB:this.uB},fHead:"uniform vec3 uB;",out:"outgoingLight+=gA*uB.z*1.25*vRd.w;"})}digits(){let[t,e]=re(640,128);e.fillStyle="#000",e.fillRect(0,0,640,128),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`800 128px ${ue}`;for(let n=0;n<10;n++)e.fillText(String(n),n*64+32,70,58);return ne(t,{aniso:4})}geos(){let t=(g,b,v,E,T,y,w,M,S)=>{let A=w%4/4+.004,C=w<4?.504:.004,R=.242,I=.492,L=new Ve(T,y,0,"YXZ"),D=g.p.length/3;for(let[U,O]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let F=new en(U*v/2,O*E/2,0).applyEuler(L).add(b),H=F.clone().sub(M);H.y+=S,H.normalize(),g.v(F.x,F.y,F.z,H.x,H.y,H.z,A+(U+1)/2*R,C+(O+1)/2*I)}g.q(D,D+1,D+2,D+3)},e=ae(12),n=this.g={},i=(g,b,v,E)=>{let T=new Jt,y=new en(0,E-v*.25,0);for(let w=0;w<g;w++){let M=e()*$t,S=e(),A=Math.sqrt(1-Math.pow(S*2-1,2))*(.55+e()*.42);t(T,new en(Math.cos(M)*A*b,E+(S-.5)*v,Math.sin(M)*A*b),2.5+e()*1.3,2.5+e()*1.3,(e()-.5)*1.3,e()*$t,0,y,.4)}return T.make()};n.broad=i(30,2.7,4.6,5.1),n.broad2=i(24,2.2,5.6,5.9);let r=new Jt;{let g=new en(0,6,0);for(let b=0;b<7;b++){let v=e()*$t,E=5.2+b*.72,T=4-Math.floor(b/3);for(let y=0;y<T;y++){let w=v+y/T*$t,M=(2.1-b*.18)*(.6+e()*.5);t(r,new en(Math.cos(w)*M,E+e()*.4,Math.sin(w)*M),3,1.9,-.75+e()*.5,Math.PI/2-w,1,g,.5)}}}n.pine=r.make();let o=new Jt;{let g=new en(0,3,0);for(let b=0;b<11;b++){let v=1.6+b*.95,E=3*(1-b/12.5),T=e()*$t;for(let y=0;y<4;y++){let w=T+y/4*$t;t(o,new en(Math.cos(w)*E*.42,v,Math.sin(w)*E*.42),E*1.15,E*.95,-.5,Math.PI/2-w,1,g,.35)}}}n.con=o.make();let a=(g,b,v)=>{let E=new Jt,T=new en(0,v*.3,0);for(let y of[0,Math.PI/2])t(E,new en(0,v/2,0),b,v,0,y,g,T,.6);return E.make()};n.farB=a(2,7.6,8.4),n.farC=a(3,6,12.4),n.bare=a(7,7.4,8.4),n.grass=a(4,.85,.5),n.reed=a(5,1.3,1.9),n.bush=a(6,2.1,1.5);let l=new Kt(.1,.2,5.4,7,1);l.translate(0,2.7,0),n.trunk=l;let c=new ee(1,1,1);c.translate(0,.5,0),n.box=c;let h=new Kt(.5,.5,1,10,1);h.translate(0,.5,0),n.cyl=h;let u=new Kt(.03,.17,.7,14,1);u.translate(0,.37,0),n.cone=u;let d=(g,b,v,E,T,y=9)=>{let w=new bn(E,T,3,y),M=w.attributes.position;for(let S=0;S<M.count;S++){let A=Math.atan2(M.getZ(S),M.getX(S)),C=1+.1*Math.cos(A*y);M.setX(S,M.getX(S)*C),M.setZ(S,M.getZ(S)*C)}return w.computeVertexNormals(),w.translate(g,b,v),w},f=(g,b,v,E)=>{let T=new bn(E,v,3,8);return T.rotateZ(Math.PI/2),T.translate(g,b,0),T};n.cactus=Ne([d(0,1.9,0,.26,3.6),f(.45,2,.55,.17),d(.8,2.55,0,.17,.95),f(-.4,1.5,.5,.16),d(-.72,2.15,0,.16,1.1)]);let p=new Xs(1,1),m=p.attributes.position;for(let g=0;g<m.count;g++){let b=.78+.4*xe(Math.round(m.getX(g)*50),Math.round(m.getY(g)*50+m.getZ(g)*131));m.setXYZ(g,m.getX(g)*b,m.getY(g)*b,m.getZ(g)*b)}p.computeVertexNormals(),p.setIndex([...Array(m.count).keys()]),n.rock=p;let x=new Kt(1.05,2,1,14,1);x.translate(0,.5,0),n.tower=x;let _=new bn(1.5,5.5,4,12);_.rotateX(Math.PI/2),n.nacelle=_,n.blades=Ne([0,1,2].map(g=>{let b=new ee(1,30,.35,1,8,1),v=b.attributes.position;for(let E=0;E<v.count;E++){let T=(v.getY(E)+15)/30,y=(.9+1.5*K(0,.16,T))*(1-T*.78);v.setX(E,v.getX(E)*y+.2),v.setY(E,T*30+.8)}return b.computeVertexNormals(),b.rotateZ(g*$t/3),b})),this.white=bt(new mt({color:14672612,roughness:.5}),{key:"white"})}surface(t,e,n){let i=t+(e.key||"");if(this.mats.has(i))return this.mats.get(i);let r=this.asphalt(t+(e.key||""),e,n);return this.mats.set(i,r),r}enter(t){this.c!==t&&(this.c=t,this.id=t.kind,this.road.c=t,this.road.half=t.half,this.roadMat=this.surface("real",t,t.kind))}here(t){this.road.map&&(this.now=this.road.prof(t),this.enter(this.now))}isCross(t){return this.road.map?this.road.xs.has(t):this.id==="city"&&(t%3+3)%3===1}asphalt(t,e,n){let i=e.cls?e.cls:n==="city"?3:n==="highway"?2:n==="track"?4:1,r=this.tx.as;return bt(new mt({map:r.map,normalMap:r.normalMap,normalScale:new Q(.55,.55),roughness:.93,metalness:0,envMapIntensity:.9}),{rd:1,tun:1,road:1,key:"road"+t,define:`#define CLASS ${i}
${e.dirt?`#define DIRT
`:""}${n==="city"?`#define WALK
`:""}`,fHead:this.head,frag:bp(e),rough:"roughnessFactor=gRough;",normal:"normal=normalize(mix(normal,normalize(vNormal),clamp(gFlat*.94+uSnow*.5,0.,1.)));",out:`outgoingLight+=gRetro*headLight(vec3(0.,1.,0.),gV,1.,gA)*2.2;
{ if(uWet>0.){ // \uC816\uC740 \uB178\uBA74\uC5D0 \uBE44\uCE58\uB294 \uBD88\uBE5B
 vec3 R=reflect(-gV,mix(gN,vec3(0.,1.,0.),.9)); for(int i=0;i<4;i++){ vec4 P=uLampP[i]; if(P.w<=0.) continue; vec3 L=normalize(P.xyz-vWp); float m=pow(max(dot(normalize(vec3(R.x,R.y*.22,R.z)),normalize(vec3(L.x,L.y*.22,L.z))),0.),900.); outgoingLight+=uLampC*m*(.25+gFlat)*2.2*(1.-gRough); } } }`})}start(t,e,n){this.clear(),this.spin.length=0;for(let o of this.mats.values())o.dispose();this.mats.clear(),this.landMat&&this.landMat.dispose(),this.road=n?new Js(n):new js(t,e);let i=t,r=this.c=this.now=this.road.c;if(t=this.id=n?r.kind:this.road.id,this.roadMat=this.surface(n?"real":i,r,t),this.landMat=bt(new mt({map:this.tx.gr.map,normalMap:this.tx.gr.normalMap,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.7}),{rd:1,ground:1,key:"land",frag:"diffuseColor.rgb*=4.4; { float b=ns(vWp.xz*.35)*.5+ns(vWp.xz*1.7)*.3+ns(vWp.xz*.06)*.4; diffuseColor.rgb*=.62+b*.72; } diffuseColor.rgb*=1.-uWet*.3; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.83,.88),uSnowy*smoothstep(.45,.8,normalize(vWn).y)*.95);"}),this.bMat||(this.bMat=bt(new mt({color:16777215,roughness:.9,metalness:0}),{key:"bld",vHead:"attribute vec4 iB,iRd; varying vec4 vBi; varying vec3 vBp,vBn; varying float vNo;",vert:"vNo=iRd.z; vBi=iB; vBp=position*vec3(iB.x,iB.y,iB.z); vBn=normal;",uniforms:{uB:this.uB,uNum:{value:this.digits()}},fHead:this.head+"varying float vNo; varying vec4 vBi; varying vec3 vBp,vBn; uniform vec3 uB; uniform sampler2D uNum;",frag:Mp,rough:"roughnessFactor=gRough;",emis:"totalEmissiveRadiance+=gEm;"})),!this.sea){this.seaMat=new Ce({uniforms:{...Rt,hor:{value:new ht},top:{value:new ht},sunC:{value:new ht},deepC:{value:new ht}},vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vW; uniform float uTime,uWet; uniform vec3 hor,top,sunC,deepC; uniform vec3 uFogA,uFogS,uSun; uniform float uFogD;
          vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
          float h1(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
          float wv(vec2 p){ float t=uTime*.7; return n2(p*.09+t*.12)*1.2+n2(p*.31+vec2(t*.3,-t*.2))*.5+n2(p*.95-t*.5)*.22+n2(p*2.7+t)*.08; }
          void main(){ vec3 v=cameraPosition-vW; float d=length(v); v/=d; float e=.35+d*.004; vec2 p=mod(vW.xz,4096.); float a=wv(p),b=wv(p+vec2(e,0.)),c=wv(p+vec2(0.,e)); float k=1.1/(1.+d*.006); vec3 n=normalize(vec3((a-b)/e*k,1.,(a-c)/e*k));
            float fr=.02+.98*pow(1.-max(dot(n,v),0.),5.); vec3 r=reflect(-v,n); r.y=abs(r.y); vec3 sky=mix(hor,top,smoothstep(0.,.55,r.y)); vec3 deep=mix(deepC,top*.12,.3)*(hor.g*1.6+.05);
            vec3 col=mix(deep,sky,fr); float s=max(dot(r,uSun),0.); col+=sunC*(pow(s,420.)*9.+pow(s,60.)*.5)*(1.-uWet); float ff=1.-exp(-pow(d*uFogD*.8,1.35)); col=mix(col,fogColor(-v),ff); gl_FragColor=vec4(col,1.);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`});let o=new fe(1,1);o.rotateX(-Math.PI/2),this.sea=new ot(o,this.seaMat),this.sea.scale.set(9e3,1,9e3),this.sea.position.y=0,this.sea.frustumCulled=!1,this.scene.add(this.sea)}this.sea.visible=t==="coast"||!!r.sea,this.seaMat.uniforms.deepC.value.setRGB(...r.deep||[.012,.06,.075]),this.ahead=t==="highway"||t==="bridge"?1150:t==="pass"?760:t==="forest"?480:t==="city"&&!n?720:960,this.behind=140,this.far&&(this.ahead=Math.min(this.ahead,this.far))}light(t,e){let n=t.night,i=e==="night"?1:n,r=this.id==="city"||this.c.lamp>0;if(Rt.uLamp.value.set(this.c.lamp||32,this.road.half+this.c.shoulder-.6+0,8.6,r?e==="night"?36:n>.25?13:0:0),this.uB.value.set(e==="night"?1:n*.9,e==="night"?1.35:n*1.6,e==="night"?1.25:.3+n),this.pointMat.uniforms.gain.value=e==="night"?1:n>.25?.75:0,this.sea.visible||this.road.map){let o=this.seaMat.uniforms;o.hor.value.copy(t.u.hor.value),o.top.value.copy(t.u.mid.value),o.sunC.value.copy(t.u.sunC.value).multiplyScalar(t.over?0:e==="night"?.5:1)}}clear(){this.wait1.length=0,this.live=!1;for(let[,t]of this.chunks)this.drop(t);this.chunks.clear(),this.job=null}drop(t){this.wait1=this.wait1.filter(e=>e.c!==t),this.root.remove(t.g),t.train&&(this.trains=(this.trains||[]).filter(e=>e!==t.train)),t.spin&&(this.spin=this.spin.filter(e=>!t.spin.includes(e))),t.g.traverse(e=>{if(e.isInstancedMesh&&e.geometry.userData.part){let n=e.geometry;n.index=null;for(let i in n.attributes)n.attributes[i].isInstancedBufferAttribute||delete n.attributes[i];n.dispose()}e.userData.own&&e.geometry&&e.geometry.dispose(),e.userData.mat&&(e.material.map&&e.material.map.dispose(),e.material.dispose()),e.isInstancedMesh&&e.dispose()})}show(t){let e=this.wait1[0];if(!e)return;let n=e.c.k*et-t<260,i=e.c.g;if(!e.kids){if(!n&&e.set&&e.set.size&&e.n++<240&&!this.done(e.set))return;e.kids=i.children.filter(o=>o.visible);for(let o of e.kids)o.visible=!1;this.root.add(i)}let r=n?1e9:2;for(;r-- >0&&e.kids.length;)e.kids.shift().visible=!0;e.kids.length||this.wait1.shift()}done(t){for(let e of t){let n=this.renderer.properties.get(e).currentProgram;(!n||n.isReady())&&t.delete(e)}return!t.size}update(t,e=3){let n=Math.max(0,Math.floor((t-this.behind)/et)),i=Math.floor((t+this.ahead)/et);for(let[o,a]of this.chunks)(o<n||o>i+1)&&(this.drop(a),this.chunks.delete(o));if(this.wait1.length&&this.show(t),e<=0)return!1;let r=performance.now();for(;performance.now()-r<e;){if(!this.job){let o=-1;for(let l=n;l<=i;l++)if(!this.chunks.has(l)){o=l;break}if(o<0)return!0;let a={k:o,g:new Et,pts:[],sig:null};if(this.road.map&&o>=this.road.map.p.length)return!0;this.chunks.set(o,a),this.job=this.build(a),this.jobK=o}this.road.map&&this.enter(this.road.prof(this.jobK*et+1)),this.job.next().done&&(this.job=null),this.road.map&&this.enter(this.now)}return!1}surf(t,e,n=this._o||(this._o={})){this.road.at(t,n);let i=this.road.map?this.road.prof(t):null,r=i?N(n.k*5*z(1,.08,this.road.cityW(t)),-.04,.04):this.c.lanes>1?N(n.k*14,-.05,.05):N(n.k*1.6,-.055,.055),o=n.y-e*r;return(i?i.kind==="city"&&Math.abs(e)>this.road.edge(t):this.id==="city"&&Math.abs(e)>this.road.half+this.c.shoulder)&&(o+=.15),n.sy=o,n.bank=r,n}tunM(t){this.tuns||(this.tuns=new Map);let e=t.toFixed(1);return this.tunMat=this.tuns.get(e),this.tunMat||this.tuns.set(e,this.tunMat=bt(new mt({color:12104356,roughness:.75,side:Qt}),{rd:1,tun:1,key:"tunnel"+e,uniforms:{},fHead:"vec3 gEm=vec3(0.);",frag:"float h=vRd.z,s=vRd.y; float jt=smoothstep(.02,.0,abs(fract(s/6.)-.5)-.485); diffuseColor.rgb*=.8+.25*ns(vec2(s*.4,h)); diffuseColor.rgb*=1.-.35*(1.-smoothstep(.0,.03,abs(fract(s/6.)))); if(h<2.6) diffuseColor.rgb=mix(vec3(.62,.62,.58),vec3(.5,.52,.5),step(.5,fract(h*1.2)))*(.85+.2*ns(vec2(s*.7,h*3.))); float strip=smoothstep(.16,.10,abs(h-TH))*step(fract(s/6.),.62); gEm=strip*uTunC*9.; { float g=exp(-abs(h-TH)*1.2)*(.5+.5*smoothstep(.62,.0,abs(fract(s/6.)-.31))); diffuseColor.rgb*=.55+g*1.5; }",emis:"totalEmissiveRadiance+=gEm;",define:`#define TH ${(t*.86).toFixed(2)}`})),this.tunMat}wallM(){return this.wallMat||(this.wallMat=bt(new mt({color:16777215,roughness:.4,metalness:.1,side:Qt,transparent:!0}),{rd:1,key:"nw",fHead:"float gA2=1.;",frag:"float pz=fract(vRd.y/4.); float h=vRd.z; float fr=step(pz,.03)+step(.97,pz)+step(abs(h-2.),.06)+step(4.5,h); if(h<2.){ diffuseColor.rgb=mix(vec3(.17,.27,.25),vec3(.3,.42,.38),step(.5,fract(h*4.))); } else { diffuseColor.rgb=vec3(.42,.52,.54); diffuseColor.a=.34; } if(fr>0.){ diffuseColor.rgb=vec3(.42,.44,.45); diffuseColor.a=1.; }"})),this.wallMat}stoneM(){return this.stoneMat||(this.stoneMat=bt(new mt({color:16777215,roughness:.95,map:this.tx.gr.map}),{rd:1,key:"stone",frag:"vec2 q=vRd.yz*vec2(2.6,3.4); q.x+=floor(q.y)*.5+ns(vRd.yz*3.)*.7; vec2 f=fract(q); float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y)); float t=nh(floor(q)); diffuseColor.rgb=mix(vec3(.045,.045,.048),vec3(.13,.125,.12),t)*(.5+diffuseColor.g*2.2)*smoothstep(.0,.16,e+.03); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.83,.88),uSnow*step(.8,normalize(vWn).y));"})),this.stoneMat}samples(){let t=new Et,e=this.road.map,n=this.id,i=h=>Math.min(5.6+((e?h.half:this.road.half)+h.shoulder+.9)*.12,7.6),r=(h={})=>{let u=new fe(.004,.004),d=4,f=(p,m)=>new Float32Array(d*p).fill(m);return u.setAttribute("aRd",new Bt(f(4,0),4)),h.c&&u.setAttribute("color",new Bt(f(3,.1),3)),h.i&&(u.setAttribute("iRd",new je(new Float32Array(4),4)),u.setAttribute("iB",new je(new Float32Array([1,1,1,.5]),4))),u},o=[this.steel,this.conc,this.sign],a=[[this.fol,1],[this.trunk,1],[this.prop,1]],l=e?[...new Set(e.p)].map(h=>this.road.prof(e.p.indexOf(h)*et+1)):[this.c];for(let h of l)o.push(this.surface(e?"real":h.id,h,h.kind||n));if((e||n!=="pass"&&n!=="forest"&&n!=="desert")&&(o.push(this.shop),a.push([this.bMat,0])),e||["coast","highway","pass"].includes(n))for(let h of new Set([...l.map(i),...e?[5.3]:[]]))o.push(this.tunM(h));if((e||n==="highway"||n==="express")&&o.push(this.wallM()),n==="field"&&o.push(this.stoneM(),this.white),e){let h=this.kit();o.push(h.f,h.g,h.lt,h.gd,this.pvM(),this.pathM(),this.blueM(),this.retM(),h.wh,h.dk,...h.cl)}let c=h=>{h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,t.add(h)};for(let h of o)c(new ot(r(),h));for(let h of[$i,ri,Qt]){let u=new ot(r(),o[0].clone());u.material.side=h,u.material.shadowSide=null,c(u);let d=new on(r(),u.material,1);c(d)}if(e||n==="city"){let h=r();h.setAttribute("aC",new Bt(new Float32Array(16),4)),t.add(new mn(h,this.sigMat))}c(new ot(r({c:1}),this.landMat)),e&&e.w.length&&c(new ot(r(),this.seaMat));for(let[h,u]of a){let d=new on(r({i:1}),h,1);d.setMatrixAt(0,new vp),u&&d.setColorAt(0,Th.setRGB(1,1,1)),c(d)}return t}add(t,e,n,i={}){let r=new ot(e,n);return r.userData.own=!0,r.castShadow=!!i.cast,r.receiveShadow=i.recv!==!1,r.position.copy(t.o),t.g.add(r),r}inst(t,e,n,i,r={}){if(!i.length)return;let o=new on(e,n,i.length),a=this.dummy,l=new Float32Array(i.length*4),c=r.b?new Float32Array(i.length*4):null;i.forEach((u,d)=>{a.position.set(u.x-t.o.x,u.y-t.o.y,u.z-t.o.z),a.rotation.set(u.rx||0,u.ry||0,u.rz||0,"YXZ"),u.sc?a.scale.set(u.sc[0],u.sc[1],u.sc[2]):a.scale.setScalar(u.s||1),a.updateMatrix(),o.setMatrixAt(d,a.matrix),u.c&&o.setColorAt(d,Th.setRGB(u.c[0],u.c[1],u.c[2])),l.set([u.d||0,u.ls||0,u.h||0,u.t||0],d*4),c&&c.set(u.b,d*4)});let h=new xt;h.userData.part=1,h.index=e.index;for(let u in e.attributes)h.setAttribute(u,e.attributes[u]);if(h.setAttribute("iRd",new je(l,4)),c)for(let u=0;u<c.length;u++)c[u]=u%4===3?Math.round(c[u]*1024)/1024:Math.round(c[u]*32)/32;return c&&h.setAttribute("iB",new je(c,4)),o.geometry=h,o.position.copy(t.o),o.castShadow=!!r.cast,o.receiveShadow=r.recv!==!1,t.g.add(o),o}*build(t){let e=this.road,n=this.c,i=this.id,r=t.k*et,o=et/at,a=ae(t.k*7717+31+i.length*97),l=e.half,c=l+n.shoulder,h=i==="city";e.ensure(r+et*3);let u=r/at;t.o=new en(e.X[u],e.Y[u],e.Z[u]),t.s0=r;let d=t.o,f=y=>e.zone(y,"tunnel")?1:0,p=h&&this.isCross(t.k),m=!!e.map;t.cross=p;let x=!1,_=[];for(let y=0;y<=o;y++){let w=this.surf(r+y*at,0,{});w.ct=Math.cos(w.th),w.st=Math.sin(w.th),w.t=f(r+y*at),w.e=m?e.edge(r+y*at):c,w.dip=m?e.dip(r+y*at):0,w.dip>.02&&(x=!0),_.push(w)}let g=(y,w,M)=>{let S=_[y];return S.dip&&Math.abs(w)>c+.01&&(M+=S.dip),S.e!==c&&(w=Math.abs(w)<=c?w*S.e/c:w+Math.sign(w)*(S.e-c)),[S.x+S.ct*w-d.x,S.y-w*S.bank+M-d.y,S.z+S.st*w-d.z]},b=(y,w,M,S,A,C,R=0,I=0,L=o,D=.5)=>{let U=w.call?w:null,O=S.call?S:null,F,H;for(let V=I;V<=L;V++){let G=_[V];U&&(w=U(V)),O&&(S=O(V));let pt=g(V,w,M.call?M(V):M),yt=g(V,S,A.call?A(V):A),Lt=G.ct*C[0],jt=G.st*C[0],j=C[1],It=V*at,Mt=R==="nt"?0:G.t,Ct=typeof R=="number"?R:0,Gt=y.v(...pt,Lt,j,jt,(w+(M.call?M(V):M))*D,It*D,[w,It,Ct||(M.call?M(V):M),Mt]),zt=y.v(...yt,Lt,j,jt,(S+(A.call?A(V):A))*D,It*D,[S,It,Ct||(A.call?A(V):A),Mt]);V>I&&y.q(F,H,Gt,zt),F=Gt,H=zt}},v=new Jt,E=p?-.02:-1e-4,T=n.lanes>1?[-c,-l,-l/2,0,l/2,l,c]:[-c,-l,0,l,c];for(let y=0;y<T.length-1;y++)b(v,T[y],0,T[y+1],0,[0,1],E);if(h){let y=p?[[0,19],[29,o]]:[[0,o]];for(let[w,M]of y)for(let S of[-1,1]){let A=(C,R,I,L,D)=>S>0?b(v,C,R,I,L,D,E,w,M):b(v,-I,L,-C,R,[-D[0],D[1]],E,w,M);A(c,0,c+.02,.15,[-1,.3]),A(c+.02,.15,c+Nn,.17,[0,1]),m?A(c+Nn,.17,c+Nn+.4,-.6,[.7,.7]):A(c+Nn,.17,c+90,.1,[0,1])}if(p)for(let w of[-1,1]){let M=m?[c,c+8,c+22,c+44]:[c,c+30,c+70,c+170];for(let S=0;S<3;S++){let A=v.p.length/3;for(let[C,R]of[[38,19],[58,29]])for(let I of[M[S],M[S+1]]){let L=g(R,w*I,0);v.v(...L,0,1,0,I*.25,C*.25,[w*I,C,.02,0])}w>0?v.q(A,A+1,A+2,A+3):v.q(A+1,A,A+3,A+2)}}}else b(v,c,0,c+1.1,-.9,[.6,.8],E),b(v,-c-1.1,-.9,-c,0,[-.6,.8],E);if(x&&(this.under(t,v,_,g,b,r,o,c),yield),this.add(t,v.make(),this.roadMat),yield,!h||m){let y=[0,3,6,9,12,16,20,25,31,38,47,58,72,90,115,150,200,270,370,520],w=[...y.slice(1).map(O=>-O).reverse(),...y],M=new Jt,S=n.lanes>1?4:2,A=o/S,C=c+(h?9:5),R=w.length,I=[],L=[],D=Math.cos(1.2);for(let O=0;O<=A;O++){let F=u+O*S,H=e.X[F],V=e.Z[F];for(let G=0;G<R;G++){let pt=H+w[G]*z(1,1.6,N(Math.abs(e.T[F]),0,1)),yt=e.height(pt,V,F);I.push([pt,yt,V])}O%6===5&&(yield)}let U=(O,F)=>I[N(O,0,A)*R+N(F,0,R-1)];for(let O=0;O<=A;O++){O%6===5&&(yield);for(let F=0;F<R;F++){let H=U(O,F),V=U(O,F-1),G=U(O,F+1),pt=U(O-1,F),yt=U(O+1,F),Lt=new en(G[0]-V[0],G[1]-V[1],G[2]-V[2]),jt=new en(yt[0]-pt[0],yt[1]-pt[1],yt[2]-pt[2]),j=Lt.cross(jt).normalize();j.y<0&&j.negate();let It=w[F]*Math.max(Math.cos(e.T[u+O*S]),.35);M.v(H[0]-d.x,H[1]-d.y,H[2]-d.z,j.x,j.y,j.z,(H[0]-d.x)*.42,(H[2]-d.z)*.42,[It,O*S*at,0,0],this.landColor(H,j.y,Math.abs(w[F])-c,w[F],t.k))}}yield;for(let O=0;O<A;O++)for(let F=0;F<R-1;F++){let H=O*R+F,V=r+O*S*at,G=V+S*at;Math.abs(w[F])<C+7&&Math.abs(w[F+1])<C+7&&!e.zones.some(yt=>yt.under&&yt.s0<G+12&&yt.s1>V-12)&&(f(V)!==f(G)||e.zones.some(yt=>yt.type==="tunnel"&&(yt.s0>=V-4&&yt.s0<=G+2||yt.s1>=V-2&&yt.s1<=G+4)))||x&&Math.min(Math.abs(w[F]),Math.abs(w[F+1]))<c+.5&&e.dip(V)+e.dip(G)>.1&&(e.zone(V,"tunnel")||e.zone(G,"tunnel"))||M.i.push(H,H+1,H+R,H+1,H+R+1,H+R)}this.add(t,M.make(),this.landMat),yield}if(this.rails(t,_,g,b,r,o,c,l),yield,m?(yield*this.real(t,a,_,g,r,c,p),yield*this.plants(t,a,r,c)):i==="express"?yield*this.skyline(t,a,r,c):h?yield*this.town(t,a,_,g,r,c,p):yield*this.plants(t,a,r,c),this.furniture(t,a,_,g,r,c,l,p),t.pts.length){let y=new xt;y.setAttribute("position",new lt(t.pts.flatMap(M=>M.slice(0,3)),3)),y.setAttribute("aC",new lt(t.pts.flatMap(M=>M.slice(3,7)),4));let w=new mn(y,this.pointMat);w.userData.own=!0,w.position.copy(d),w.renderOrder=5,t.g.add(w),t.points=w}if(t.sp&&t.sp.length){let y=new xt;y.setAttribute("position",new lt(t.sp.flat(),3)),y.setAttribute("aC",new lt(new Float32Array(t.sp.length*4),4));let w=new mn(y,this.sigMat);w.userData.own=!0,w.position.copy(d),w.renderOrder=4,t.g.add(w),t.sigs=w,this.lampsOf(t,this.signal(t.k,Rt.uTime.value||0))}this.prep&&this.live?this.wait1.push({c:t,set:this.prep(t.g),n:0}):this.root.add(t.g),t.ready=!0}landColor(t,e,n,i=0,r=0){let o=pe(t[0]*.03,t[2]*.03,3),a=this.id,l=t[1],c,h=[.3,.275,.24];if(a==="pass")c=o>0?[.3,.2,.07]:[.22,.19,.07],h=[.27,.25,.23];else if(a==="coast")c=[.17+o*.08,.2+o*.04,.065];else if(a==="forest")c=o>.05?[.13,.125,.045]:[.17,.125,.07];else if(a==="track")c=[.16,.2,.07];else if(a==="desert"){c=[.4+o*.1,.225+o*.05,.115];let d=l*.23+o*1.6,f=d-Math.floor(d),p=xe(Math.floor(d),3);h=p<.25?[.5,.33,.21]:p<.6?[.4,.165,.085]:p<.85?[.31,.115,.065]:[.46,.22,.12],h=h.map(m=>m*(.82+.3*f))}else if(a==="field"){c=[.15+o*.06,.21+o*.04,.06];let d=pe(t[0]*.012+5,t[2]*.012,2);n>3&&n<90&&d>-.12?c=[.62,.47,.03]:n<90&&d<-.3&&(c=[.16,.115,.075]),h=[.1,.1,.1]}else a==="country"?(c=[.16+o*.06,.22+o*.03,.07],n<9&&(c=[.3+o*.1,.24,.17])):a==="express"?c=[.13,.135,.13]:a==="bridge"?c=[.12+o*.05,.19,.06]:c=[.17+o*.07,.19+o*.03,.07];if(n<1.6&&(c=c.map((d,f)=>z([.27,.23,.17][f],d,K(0,1.6,n)))),this.road.map){let d=this.road.side(r,i),f=pe(t[0]*.016,t[2]*.016,2);h=d==="b"?[.17,.18,.1]:[.24,.21,.17],c=d==="b"?f>.12?[.15,.17,.07]:[.185+o*.05,.18+o*.05,.165]:d==="a"?f>.05?[.24,.26,.08]:f>-.12?[.17,.235,.06]:[.25,.185,.11]:d==="f"?[.12,.14,.05]:[.15+o*.05,.21,.065]}this.c.snowy&&(c=[.34,.33,.31],h=[.2,.205,.22]);let u=1-K(.62,.8,e+o*.12);return c=c.map((d,f)=>z(d,h[f]*(.9+o*.5),u)),(a==="coast"||this.c.sea)&&l<3.5&&(c=c.map((d,f)=>z([.36,.32,.25][f],d,K(1,3.5,l)))),c.map(d=>Math.max(d,.01))}rails(t,e,n,i,r,o,a,l){let c=this.road,h=this.id,u=new Jt,d=new Jt,f=[],p=v=>c.map&&c.prof(v*et+1).kind==="city",m=p(t.k-1)?9:0,x=p(t.k+1)?o-9:o,_=[],g=(v,E)=>{let T=r+v*at,y=e[v];if(c.zone(T,"tunnel")||y.dip>.15||c.map&&c.tollW(T)>0||h!=="city"&&(v<m||v>x))return!1;if(c.zone(T,"bridge"))return h==="city"?!1:"b";if(this.c.rails)return"b";if(h==="coast")return E>0;if(h==="highway"||h==="ramp")return!0;if(h==="pass"){let w=a+14,M=y.x+y.ct*w*E,S=y.z+y.st*w*E;return c.height(M,S,c.index(S))<y.y-2.5}return!1};if(h==="city"&&!e.some(v=>v.dip>.1)||h==="forest"||h==="track")return;h==="field"&&this.stone(t,n,i,o,a);for(let v of[-1,1]){let E=-1,T=null,y=w=>{if(E<0||w<=E)return;let M=v*(a-.18);if(T==="b"){let S=h==="bridge"?.42:.75;for(let[A,C,R,I,L]of[[0,0,.06,S,[-1,.2]],[.06,S,.36,S,[0,1]],[.36,S,.36,-1.3,[1,0]]])i(d,M+v*A,C,M+v*R,I,[L[0]*v,L[1]],0,E,w);for(let A of h==="bridge"?[.62,.84,1.06]:[.95,1.2])i(u,M+v*.2,A,M+v*.2,A+.07,[-v,0],0,E,w)}else{let S=[[.1,.82],[0,.76],[0,.68],[.08,.62],[0,.56],[0,.48],[.1,.42]];for(let A=0;A<6;A++)i(u,M+v*S[A][0],S[A][1],M+v*S[A+1][0],S[A+1][1],[-v*.9,A%3===0?.5:A%3===2?-.4:0],0,E,w);for(let A=E;A<=w;A+=2){let C=n(A,M+v*.17,-.3);f.push({x:C[0]+t.o.x,y:C[1]+t.o.y,z:C[2]+t.o.z,sc:[.13,1.1,.13],c:[.55,.57,.58],d:M,ls:A*at})}}E=-1};for(let w=0;w<=o;w++){let M=g(w,v);M!==(E<0?!1:T)&&(y(w),M&&(E=w,T=M))}y(o)}if(h==="highway"||this.c.rails){let v=this.c.bike?this.c.median/2-.42:0,E=y=>Math.max(0,c.med(r+y*at)/2-.42);for(let y of[-1,1])for(let[w,M,S,A,C]of[[.32,0,.12,.35,[1,.5]],[.12,.35,.08,1.05,[1,.1]],[.08,1.05,0,1.05,[0,1]]])if(v)for(let R of[-1,1])i(d,I=>y*w+R*E(I),M*.72,I=>y*S+R*E(I),A*.72,[C[0]*y,C[1]],0,m,x);else i(d,y*w,M,y*S,A,[C[0]*y,C[1]],0,m,x);for(let[y,w]of[[m,1],[x,-1]])if(y!==0&&y!==o)for(let M of[...v?[E(y),-E(y)]:[0],a-.02,-a+.02])for(let S=0;S<3;S++){let A=n(y,M,.5-S*.04),C=-w*(.5+S*.86);_.push({x:A[0]+t.o.x+Math.sin(e[y].th)*C,y:A[1]+t.o.y,z:A[2]+t.o.z-Math.cos(e[y].th)*C,sc:[.72-S*.1,.96-S*.08,.8],ry:-e[y].th,c:S%2?[.04,.04,.045]:[.82,.55,.04],d:M,ls:y*at})}this.inst(t,this.g.box,this.prop,_,{cast:!0});let T=Le(t.k*.21,8.8);if((c.map?c.side(t.k,1)==="b"&&!c.clear(t.k):T>.12)&&h!=="bridge"&&!e.some(y=>y.dip>.1)&&!c.zone(r,"tunnel")&&!c.zone(r+et,"tunnel")&&!c.zone(r+48,"tunnel")&&!c.zone(r+48,"bridge")){let y=new Jt;for(let[w,M]of[[0,2],[2,4.6]])i(y,a+.35,w,a+.35,M,[-1,0],0,m,x);this.wallM(),this.add(t,y.make(),this.wallMat,{cast:!0})}}u.empty||this.add(t,u.make(),this.steel,{cast:!0}),d.empty||this.add(t,d.make(),this.conc,{cast:!0}),this.inst(t,this.g.box,this.prop,f,{cast:!0});for(let v of c.zones){if(v.type!=="tunnel"||v.s1<r||v.s0>r+et)continue;let E=Math.max(0,Math.ceil((v.s0-r)/at)),T=Math.min(o,Math.floor((v.s1-r)/at)),y=v.under?a-.06:a+.9,w=v.under?5.3:Math.min(5.6+y*.12,7.6),M=16;if(T>E){let S=new Jt;for(let A=0;A<M;A++){let C=v.under?H=>{let V=H/M*4;return V<=1?[y,z(-.9,w,V)]:V>=3?[-y,z(w,-.9,V-3)]:[z(y,-y,(V-1)/2),w]}:H=>{let V=Math.PI*(H/M);return[Math.cos(V)*y,H===0||H===M?-.9:Math.pow(Math.sin(V),.62)*w-.05]},[R,I]=C(A),[L,D]=C(A+1),U=Math.hypot(L-R,D-I),O,F;for(let H=E;H<=T;H+=1){let V=e[H].dip||0,G=(Gt,zt)=>n(H,Gt,zt-(Math.abs(Gt)>a+.01?V:0)),pt=G(R,I+R*e[H].bank),yt=G(L,D+L*e[H].bank),Lt=(D-I)/U,jt=-(L-R)/U,j=-1,It=[e[H].ct*Lt*j,-jt*j*-1,e[H].st*Lt*j],Mt=S.v(...pt,It[0],It[1],It[2],A/M,H*at/6,[R,H*at,I,1]),Ct=S.v(...yt,It[0],It[1],It[2],(A+1)/M,H*at/6,[L,H*at,D,1]);H>E&&S.q(O,F,Mt,Ct),O=Mt,F=Ct}}this.tunM(w),this.tunMat.userData.th=w,this.add(t,S.make(),this.tunMat,{recv:!1})}for(let[S,A]of[[v.s0,-1],[v.s1,1]])if(!v.under&&S>=r&&S<r+et){let C=this.surf(S,0,{}),R=new _i,I=y+9,L=w+6.5;R.moveTo(-I,-4),R.lineTo(I,-4),R.lineTo(I,L-2.5),R.lineTo(I-4,L),R.lineTo(-I+4,L),R.lineTo(-I,L-2.5),R.closePath();let D=new Mi;for(let G=0;G<=24;G++){let pt=Math.PI*G/24;D.lineTo(Math.cos(pt)*y,Math.pow(Math.sin(pt),.62)*w)}D.lineTo(-y,-3),D.lineTo(y,-3),R.holes.push(D);let U=new es(R,{depth:1.1,bevelEnabled:!1,curveSegments:8}),O=U.attributes.position.count,F=new Float32Array(O*4);for(let G=0;G<O;G++)F.set([U.attributes.position.getX(G),S-r,U.attributes.position.getY(G),0],G*4);U.setAttribute("aRd",new Bt(F,4));let H=U.attributes.uv;for(let G=0;G<H.count;G++)H.setXY(G,H.getX(G)*.2,H.getY(G)*.2);let V=new ot(U,this.conc);V.userData.own=!0,V.castShadow=V.receiveShadow=!0,V.position.set(C.x+(A<0,0),C.y,C.z),V.rotation.y=-C.th,V.position.x-=Math.sin(C.th)*(A<0?0:-1.1)*-1*0,t.g.add(V)}}let b=[];for(let v=0;v<o;v+=16){let E=r+v*at;if((this.c.rails?1:c.zoneW(E,"bridge",20))>.4)for(let y of h==="highway"||this.c.rails?[-1,1]:[0]){let w=n(v,y*l*.55,-46);b.push({x:w[0]+t.o.x,y:w[1]+t.o.y,z:w[2]+t.o.z,sc:[h==="highway"||this.c.rails?3.4:3,45,2],ry:-e[v].th,c:[.5,.49,.47]})}}this.inst(t,this.g.box,this.prop,b,{cast:!0})}*plants(t,e,n,i){let r=this.road,o=this.id,a={broad:[],broad2:[],pine:[],con:[],farB:[],farC:[],grass:[],reed:[],bush:[],bare:[]},l=[],c={},h=(g,b,v,E,T)=>{if(t.lots&&t.lots.some(A=>Math.abs(b-n-A[0])<A[2]/2+2&&Math.abs(v-A[1])<A[3]/2+2))return null;r.pos(b,v,c);let y=r.index(c.z),w=r.height(c.x,c.z,y),M=1e9;for(let A=Math.max(0,y-40);A<y+40;A+=2){let C=c.x-r.X[A],R=c.z-r.Z[A];M=Math.min(M,C*C+R*R)}if(Math.sqrt(M)<i+(g==="grass"?.15:g==="bush"||g==="reed"?.9:2)||(o==="coast"||this.c.sea)&&w<2.5||r.zone(b,"tunnel")&&Math.abs(v)<i+14||r.zoneW(b,"bridge",10)>.3&&Math.abs(v)<i+4)return null;let S={x:c.x,y:w-.08,z:c.z,s:E,ry:e()*$t,c:T,d:v,ls:b-n};return a[g].push(S),S},u={coast:{n:150,near:12,k:["pine","broad","pine"],far:["farB","farC"]},pass:{n:400,near:26,k:["broad","broad2","con"],far:["farB","farB","farC"]},highway:{n:150,near:5,k:["broad","pine"],far:["farB","farC","farB"]},forest:{n:190,near:62,k:["con","broad2","con","broad"],far:["farC","farB"]},track:{n:14,near:0,k:["broad"],far:["farB","farC"]},desert:{n:0,near:0,k:["broad"],far:["farB"]},bridge:{n:60,near:0,k:["broad"],far:["farB","farC"]},country:{n:170,near:0,k:["broad"],far:["farB","farB","farC"]},field:{n:40,near:3,k:["pine"],far:["farB"]}}[o]||{n:0,near:0,k:["broad","pine","broad2"],far:["farB","farC","farB"]},d=this.c.snowy,f=r.map,p=()=>e.sign(),m=1;if(f){let g={f:1.5,p:.7,a:.2,b:.12,w:0},b=g[r.side(t.k,-1)],v=r.clear(t.k)?0:g[r.side(t.k,1)],E=o==="city";Object.assign(u,{k:["broad","pine","broad2"],far:["farB","farB","farB","farB","farB","farB","farC"],n:Math.round((this.lite?120:165)*(b+v)),near:Math.round((E?9:14)*(b+v))}),m=b+v,p=()=>e()*(b+v)<b?-1:1}d&&Object.assign(u,{k:["con"],far:["farC"],n:330,near:34});let x=()=>{let g=e();if(o==="country"&&g<.35){let v=.85+e()*.3;return[2.3*v,1.15*v,1.6*v]}if(o==="pass")return g<.3?[1.5,.62,.22]:g<.52?[1.55,1,.25]:g<.7?[1.3,.42,.2]:g<.85?[1.05,.85,.35]:[.8,.85,.5];let b=.72+e()*.4;return o==="forest"?[b*.75,b*.92,b*.6]:[b*.88,b,b*.68]},_=g=>{let b=.7+e()*.35;return g==="pine"?[b*.85,b,b*.7]:[b*.72,b*.92,b*.72]};for(let g=0;g<u.near;g++){let b=e.pick(u.k),v=p(),E=n+e()*et,T=v*(i+(o==="forest"?2:f&&o==="city"?6.5:3.2)+Math.pow(e(),1.4)*(o==="highway"?30:22)),y=h(b,E,T,.8+e()*.6,b==="pine"||b==="con"?_(b):x());y&&l.push({...y,sc:[y.s*1,y.s*(b==="pine"?1.25:b==="con"?1.5:1),y.s],s:void 0,c:b==="pine"?[1.35,.85,.6]:[.9,.9,.9]}),g%16===15&&(yield)}for(let g=0;g<u.n;g++){let b=e.pick(u.far),v=p(),E=e(),T=f?(o==="city"?22:11)+Math.pow(E,1.5)*(r.side(t.k,v)==="f"?130:210):22+E*E*(o==="track"?340:190);o==="track"&&T<150||(h(b,n+e()*et,v*(i+T),.85+e()*.7,(b==="farC"?_(b):x()).map(y=>y*.7)),g%20===19&&(yield))}if((o==="desert"||o==="field"||o==="country")&&(yield*this.special(t,e,n,i,h,l,a)),o!=="track"&&o!=="bridge"&&!d&&!(f&&o==="city")){let g=o==="pass"?[1.35,1,.5]:o==="coast"?[.95,1,.5]:o==="desert"?[1.5,1.05,.5]:[.75,.95,.42],b=o==="highway"?90:o==="desert"?70:210;for(let v=0;v<b;v++){let E=.7+e()*.5;h("grass",n+e()*et,e.sign()*(i+.3+Math.pow(e(),1.7)*9),.7+e()*1,g.map(T=>T*E)),v%30===29&&(yield)}for(let v=0;v<26;v++)h(o==="desert"?"bush":(o==="pass"||o==="coast")&&e()<.55?"reed":"bush",n+e()*et,e.sign()*(i+1+e()*8),.6+e()*.7,o==="desert"?[1,.85,.5]:o==="pass"&&e()<.5?[1.3,.8,.35]:[.8,.95,.55])}for(let g in a)this.inst(t,this.g[g],this.fol,a[g],{cast:g!=="grass"&&!g.startsWith("far"),recv:!0});if(this.inst(t,this.g.trunk,this.trunk,l,{cast:!0}),yield,o==="highway"&&!f&&xe(t.k,5)>.55&&!r.zone(n+48,"tunnel")&&!r.zone(n,"tunnel")&&!r.zone(n+95,"tunnel")){let g=[],b=e.sign(),v=e.int(3,6),E=e.range(40,74);for(let T=0;T<v;T++){let y=n+e()*et,w=b*(i+60+e()*120);r.pos(y,w,c);let M=r.height(c.x,c.z,r.index(c.z)),S=E*(.9+e()*.2);g.push({x:c.x,y:M-3,z:c.z,ry:e.pick([.3,.35,1.8]),sc:[34,S,12],b:[34,S,12,2+e()]})}this.inst(t,this.g.box,this.bMat,g,{b:1})}}*special(t,e,n,i,r,o,a){let l=this.road,c=this.id,h={},u=this.g,d=(f,p)=>(l.pos(f,p,h),{x:h.x,y:l.height(h.x,h.z,l.index(h.z)),z:h.z,d:p,ls:f-n});if(c==="desert"){let f=[],p=[];for(let m=0;m<15;m++){let x=d(n+e()*et,e.sign()*(i+4+Math.pow(e(),1.5)*60)),_=.75+e()*.75,g=.85+e()*.3;x.y-l.at(x.ls+n,h).y>9||f.push({...x,y:x.y-.1,ry:e()*$t,sc:[_,_*(.8+e()*.5),_],c:[.17*g,.235*g,.1*g],h:2})}for(let m=0;m<26;m++){let x=d(n+e()*et,e.sign()*(i+1.6+Math.pow(e(),1.8)*46)),_=.25+Math.pow(e(),3)*2.6,g=.8+e()*.4;p.push({...x,y:x.y-_*.25,ry:e()*$t,rx:e()*.6,sc:[_*(.8+e()*.7),_*(.6+e()*.5),_],c:[.4*g,.19*g,.1*g]})}this.inst(t,u.cactus,this.prop,f,{cast:!0}),this.inst(t,u.rock,this.prop,p,{cast:!0}),yield}else if(c==="country"){for(let p of[-1,1])for(let m=0;m<12;m++){let x=.86+e()*.28,_=r("broad",n+(m+.5+(e()-.5)*.3)*et/12,p*(i+2.5+e()*.9),.86+e()*.26,[2.35*x,1.12*x,1.62*x]);_&&o.push({..._,sc:[_.s*1.1,_.s*.86,_.s*1.1],s:void 0,c:[.55,.45,.45]}),m%4===3&&(yield)}for(let p=0;p<26;p++){let m=.8+e()*.3;r("bush",n+e()*et,e.sign()*(i+6+e()*26),.7+e()*.8,e()<.4?[2.2*m,1.75*m,.3*m]:[.75*m,.95*m,.5*m])}}else{let f=(m,x)=>pe(m*.012+5,x*.012,2),p=0;for(let m=0;m<1500&&p<620;m++){let x=e(),_=e.sign()*(i+1.5+x*x*44),g=n+e()*et;if(l.pos(g,_,h),f(h.x,h.z)<-.1)continue;let b=.82+e()*.36;r("grass",g,_,1.35+e()*.7,[3.3*b,2.55*b,.22*b])&&p++,m%60===59&&(yield)}if(t.k%3===1){let m=-(i+70+e()*120),x=d(n+48,m),_=62+e()*14;this.inst(t,u.tower,this.prop,[{...x,y:x.y-1,sc:[1,_,1],c:[.86,.87,.88]}]);let g=new Et;g.position.set(x.x,x.y-1+_,x.z),g.rotation.y=.5+e()*.5;let b=new ot(u.nacelle,this.white),v=new ot(u.blades,this.white);v.position.z=3.4,v.rotation.z=e()*$t,g.add(b,v),t.g.add(g),(t.spin=t.spin||[]).push(v),this.spin.push(v)}}}stone(t,e,n,i,r){this.stoneM();let o=new Jt;for(let a of[-1,1]){let l=a*(r+.75);n(o,l,-.7,l+a*.04,.62,[-a,.1]),n(o,l+a*.04,.62,l+a*.42,.62,[0,1]),n(o,l+a*.42,.62,l+a*.46,-.9,[a,.1])}this.add(t,o.make(),this.stoneMat,{cast:!0})}*real(t,e,n,i,r,o,a){let l=this.road,c=this.id,h=t.o,u=[],d=[],f=new Jt,p={},m=l.B,x=c==="city";t.lots=[];let _=y=>{let w=y%4/4,M=1-(Math.floor(y/4)+1)/16;return[w+.002,M+.001,w+.248,M+.0615]},g=[];for(let y=l.bi[t.k]*7,w=l.bi[t.k+1]*7;y<w;y+=7)g.push([m[y]/4,m[y+1]/4,m[y+2]/4,m[y+3]/4,m[y+4]/4,m[y+5]/1e3,m[y+6]]);if(x){for(let y of[-1,1])if(l.side(t.k,y)==="b"&&!(y>0&&l.clear(t.k)))for(let w=e()*4;w<et-8;){let M=e.range(9,17),S=e.range(9,14),A=w+M/2,C=y*(o+Nn+1+S/2+e()*1.5);w+=M+e.range(.6,3.5),!g.some(R=>Math.sign(R[1])===y&&Math.abs(R[0]-A)<(R[2]+M)/2+.8&&Math.abs(R[1])-R[3]/2<o+34)&&g.push([A,C,M,S,e.pick([6.6,7,10.1,10.6,13.7,17.2]),0,0])}}let b=!a&&x&&l.map.e?l.map.e.gs.find(y=>Math.floor(y[0]/et)===t.k):null,v=b&&l.side(t.k,b[1])!=="w"?b[1]:0;v&&t.lots.push([48,v*(o+17),32,26]);let E=l.map.e?l.map.e.st.find(y=>Math.floor(y[0]/et)===t.k):null;g.no=1;let T=0;for(let[y,w,M,S,A,C,R]of g){let I=R%10===1||R===5,L=R%10===1?(R-1)/10:0,D=I?1:R,U=Math.sign(w);if(U>0&&l.clear(t.k)&&w-S/2<o+48||a&&Math.abs(y-48)<9+M/2&&Math.abs(w)<o+44||v===U&&Math.abs(y-48)<17+M/2&&Math.abs(w)-S/2<o+32||l.zone(r+y,"tunnel")&&!l.zone(r+y,"tunnel").under&&Math.abs(w)-S/2<o+9)continue;l.pos(r+y,w,p);let O=l.height(p.x,p.z,l.index(p.z)),F=-(p.th+C),H=I?2+(L&&g.no?xe(Math.floor(L/100)*7+3,5):e())*.9:.02+e()*.96;if(t.lots.push([y,w,M,S]),D===3){d.push({x:p.x,y:O-.5,z:p.z,ry:F,sc:[S,3.6,M],c:[.72,.76,.78]});continue}u.push({x:p.x,y:O-1.6,z:p.z,ry:F,sc:[S,A+1.6,M],b:[S,A+1.6,M,H],h:R===5?-1:L}),A>9&&R!==5&&e()<.75&&d.push({x:p.x,y:O+A,z:p.z,ry:F,sc:[S*(D===1?.7:.35),D===1?3:2.5,D===1?Math.min(6,M*.3):M*.35],c:[.46,.46,.45]}),D!==1&&A<20&&e()<.35&&d.push({x:p.x+1.5,y:O+A,z:p.z+1,cyl:1,sc:[1.9,2,1.9],c:e()<.5?[.12,.3,.6]:[.8,.62,.1]});let V=Math.abs(w)-S/2-o;if(x&&V<17&&D===0&&A>5&&Math.abs(C)<.4){let G=l.shops(r+y-M/2-10,r+y+M/2+10,U),pt=()=>{let Ht=0;for(let J=0;J<4&&(Ht=G.length&&e()<.8?G[e.int(0,G.length-1)]:e.int(0,29),Ht===9&&(Ht=[9,30,31,7][e.int(0,3)]),Ht===t.lastS);J++);return t.lastS=Ht},yt=Math.max(1,Math.round(M/6.5)),Lt=F+(U>0?-Math.PI/2:Math.PI/2),jt=Math.cos(Lt),j=-Math.sin(Lt),It=Math.sin(Lt),Mt=Math.cos(Lt),Ct=p.x+It*(S/2+.14)-h.x,Gt=p.z+Mt*(S/2+.14)-h.z,zt=(Ht,J,nt,ct,ut,dt)=>{let Pt=f.p.length/3;for(let[wt,Xt]of[[-1,-1],[1,-1],[-1,1],[1,1]])f.v(Ct+jt*(Ht+wt*nt/2),O+J+Xt*ct/2-h.y,Gt+j*(Ht+wt*nt/2),It,0,Mt,wt<0?ut[0]:ut[2],Xt<0?ut[1]:ut[3],[w,y,J,dt]);f.q(Pt,Pt+1,Pt+2,Pt+3)};for(let Ht=0;Ht<yt;Ht++)if(e()<.85){let J=M/yt-.5;zt((Ht+.5)*M/yt-M/2,3.5,J,Math.min(J/4,1.2),_(pt()),e()<.85?1:.1)}A>12&&e()<.6&&zt(0,A-1.7,Math.min(M*.7,9),Math.min(M*.7,9)/4,_(pt()),1)}++T%5===0&&(yield)}if(this.inst(t,this.g.box,this.bMat,u,{b:1,cast:!0}),this.inst(t,this.g.box,this.prop,d.filter(y=>!y.cyl)),this.inst(t,this.g.cyl,this.prop,d.filter(y=>y.cyl)),f.empty||this.add(t,f.make(),this.shop),yield,x){let y=[],w=[];for(let M of[-1,1])for(let S=0;S<7;S++){let A=S*13.6+6;if(M>0&&l.clear(t.k)||a&&A>24&&A<72||v===M&&A>28&&A<68||E&&E[1]===M&&A<24||l.zone(r+A,"tunnel")||l.zone(r+A,"bridge"))continue;let C=i(Math.round(A/at),M*(o+1.1),.1),R=.8+e()*.35,I=.6+e()*.16,L={x:C[0]+h.x,y:C[1]+h.y,z:C[2]+h.z,s:I,ry:e()*$t,c:e()<.16?[1.12*R,.92*R,.26*R]:[.5*R,.62*R,.34*R],d:M*(o+1),ls:A,h:4};y.push(L),w.push({...L,s:void 0,sc:[I,I,I],h:1.5,c:[.9,.9,.9]})}this.inst(t,this.g.broad2,this.fol,y,{cast:!0}),this.inst(t,this.g.trunk,this.trunk,w,{cast:!0})}if(yield,this.places(t,e,n,i,Eh(this,n,i),r,o),yield,yield*this.korea(t,e,n,i,Eh(this,n,i),r,o),l.wet.has(t.k)){let y=n[24],w=new fe(1300,et+60);w.rotateX(-Math.PI/2);let M=new ot(w,this.seaMat);M.userData.own=!0,M.position.set(y.x,y.y-9.2,y.z),M.rotation.y=-y.th,t.g.add(M)}t.k===l.map.p.length-2&&l.map.goal&&this.goal(t,n,o,l.map.goal)}goal(t,e,n,i){let r=e[34],o=n+19,a=new Et,l=(d,f={})=>bt(new mt({color:d,roughness:.7,...f}),{key:"goal"}),c=(d,f,p,m,x,_,g)=>{let b=new ot(new ee(d,f,p),g);return b.position.set(m,x+f/2,_),b.castShadow=b.receiveShadow=!0,b.userData.own=!0,a.add(b),b};a.position.set(r.x+r.ct*o,r.y-.1,r.z+r.st*o),a.rotation.y=-r.th-Math.PI/2;let h=l("#ece8df"),u=l("#23282c",{roughness:.15});if(i==="church"){c(22,9,16,0,0,-2,h);let d=new _i;d.moveTo(-11.6,0),d.lineTo(0,6.4),d.lineTo(11.6,0),d.closePath();let f=new ot(new es(d,{depth:17,bevelEnabled:!1}),l("#7b8790"));f.position.set(0,9,-10.5),f.castShadow=!0,f.userData.own=!0,a.add(f),c(5,19,5,-8.5,0,7,h);let p=l("#fff6df",{emissive:"#ffdca0",emissiveIntensity:1.6});c(.4,4,.4,-8.5,19,7,p),c(2.4,.4,.4,-8.5,21.4,7,p);let m=l("#3a3f42",{roughness:.2,emissive:"#ffca85",emissiveIntensity:.42});for(let x=0;x<4;x++)c(1.5,5,.2,-2+x*3.2,1.6,6.05,m);c(4,3.4,.3,2.8,0,6.1,u)}else{c(20,4.6,12,0,0,0,l("#d9d2c4")),c(20.6,1.1,12.6,0,4.4,0,l("#b8482a")),c(13,2.6,.2,-2,.9,6.05,u),c(.5,10,.5,13,0,6,l("#4a4f52"));let[d,f]=re(256,256);f.fillStyle="#b8482a",f.fillRect(0,0,256,256),f.fillStyle="#fff",f.textAlign="center",f.textBaseline="middle",f.font=`900 130px ${ue}`,f.fillText("DT",128,112),f.font=`700 44px ${ue}`,f.fillText("\uB4DC\uB77C\uC774\uBE0C\uC2A4\uB8E8",128,206);let p=l("#fff",{map:ne(d),emissive:"#fff",emissiveIntensity:.35,emissiveMap:ne(d)}),m=new ot(new ee(4,4,.4),p);m.position.set(13,11.4,6),m.userData.own=!0,a.add(m)}t.g.add(a)}kit(){if(this.kitM)return this.kitM;let t=(n,i={})=>bt(new mt({color:n,roughness:.6,...i}),{key:"kit"}),e=re(4,4)[0];return this.kitM={f:t("#8f979c",{roughness:.35,metalness:.7}),g:t("#9fb6bd",{roughness:.08,metalness:.1,transparent:!0,opacity:.42}),d:t("#17191b",{roughness:.9}),wh:t("#e9e9e6"),cl:["#c23a22","#1f5fae","#d08a14"].map(n=>t(n)),dk:t("#22272a",{roughness:.2}),fl:t("#8d8c88",{roughness:.95}),lt:t("#fff",{emissive:"#fff",emissiveIntensity:.9}),gd:this.guideM(ne(e))}}guideM(t){return bt(new mt({map:t,roughness:.5,side:Qt}),{retro:1,key:"guide",out:"if(!gl_FrontFacing) outgoingLight=vec3(.18)*(.2+outgoingLight.g*.5);"})}board(t,e,n,i,r,o,a,l,c,h,u=0){let[d,f]=re(l,c);f.textBaseline="middle",f.lineJoin=f.lineCap="round",h(f,l,c);let p=new fe(a,a*c/l),m=new ot(p,this.guideM(ne(d,{aniso:8}))),x=e(i,r,o);m.userData.own=!0,m.userData.mat=!0,m.castShadow=!0,m.position.set(x[0]+t.o.x-Math.sin(n[i].th)*.2,x[1]+t.o.y,x[2]+t.o.z+Math.cos(n[i].th)*.2),m.rotation.y=-n[i].th,t.g.add(m)}guide(t,e,n,i,r,o,a,l){let c=this.road,h=c.map,u=h.e||{st:[],rv:[],jn:[],hw:[],mn:[],gs:[]},d=this.id==="highway"||this.id==="ramp",f=T=>N(Math.round((T-i)/at),1,46),p=T=>T>=i&&T<i+et&&!c.zone(T,"tunnel")&&!c.clear(t.k)&&c.dip(T)<.15&&!(u.tg||[]).some(y=>y>T-30&&y-T<330),m="#17519b",x="#0b6b41",_=[],g=(T,y,w=Math.min(r*.62,7.5),M=1)=>{a(T,M*(r+.7),y,.28);for(let S of[y-.15,y-1.3])l.push({...o(e(T,M*(r+.7-w/2),S)),sc:[w,.16,.16],ry:-n[T].th,c:[.5,.52,.53]})},b=(T,y,w,M)=>{T.fillStyle=M,T.fillRect(0,0,y,w),T.strokeStyle="#fff",T.lineWidth=6,T.beginPath(),T.roundRect?T.roundRect(9,9,y-18,w-18,16):T.rect(9,9,y-18,w-18),T.stroke(),T.fillStyle="#fff"},v=(T,y,w,M,S,A,C="center")=>{T.textAlign=C,T.font=`700 ${S}px ${ue}`,T.fillText(y,w,M,A)},E=(T,y,w,M,S=1)=>{T.save(),T.translate(y,w),T.rotate(M),T.beginPath(),T.moveTo(-20*S,6*S),T.lineTo(0,-24*S),T.lineTo(20*S,6*S),T.closePath(),T.fill(),T.restore()};for(let[T,y,w]of h.t){let M=T-(d?330:170);if(!p(M))continue;let S=f(M);_.push(S),g(S,d?7.6:6.8),this.board(t,e,n,S,r*.62,(d?7.6:6.8)-.6,d?5.4:4.6,512,224,(A,C,R)=>{b(A,C,R,d?x:m),v(A,w,156,92,w.length>6?56:74,326,"left"),v(A,`${Math.round((T-M)/10)*10} m`,158,166,42,300,"left"),A.strokeStyle="#fff",A.lineWidth=17,A.beginPath(),y?(A.moveTo(78-y*24,178),A.lineTo(78-y*24,96),A.lineTo(78+y*14,96),A.stroke(),E(A,78+y*26,96,y*Math.PI/2,1.1)):(A.moveTo(78,178),A.lineTo(78,76),A.stroke(),E(A,78,64,0,1.1))})}for(let[T,y,w]of u.jn){let M=T*et-96;if(!p(M)||d||h.t.some(C=>C[1]&&Math.abs(C[0]-T*et)<160))continue;let S=f(M);g(S,6.8);let A=c.name(T*et+150);this.board(t,e,n,S,r*.6,6,5.2,768,320,(C,R,I)=>{b(C,R,I,m),C.strokeStyle="#fff",C.lineWidth=20,C.beginPath(),C.moveTo(R/2,I-34),C.lineTo(R/2,118),y&&(C.moveTo(R/2,204),C.lineTo(R/2-92,204)),w&&(C.moveTo(R/2,204),C.lineTo(R/2+92,204)),C.stroke(),E(C,R/2,108,0,1.2),y&&E(C,R/2-96,204,-Math.PI/2,1.2),w&&E(C,R/2+96,204,Math.PI/2,1.2),v(C,A,R/2,48,54,R-60),y&&v(C,y,142,204,y.length>5?42:56,232),w&&v(C,w,R-142,204,w.length>5?42:56,232)})}for(let[T,y,w]of u.hw)for(let M of[900,260]){let S=T-M;if(!p(S)||c.prof(S).kind==="city")continue;let A=f(S);_.length||(_.push(A),g(A,8,r*.7),this.board(t,e,n,A,r*.62,6.9,6.2,768,336,(C,R,I)=>{b(C,R,I,x),w.slice(0,2).forEach((L,D)=>v(C,L,56,(w.length>1?88:128)+D*84,L.length>6?58:72,480,"left")),v(C,M>500?"1 km":"300 m",58,I-62,50,300,"left"),C.strokeStyle="#fff",C.lineWidth=24,C.beginPath(),C.moveTo(R-150,I-52),C.lineTo(R-150,190),C.lineTo(R-150+y*50,124),C.stroke(),E(C,R-150+y*60,110,y*.65,1.7)}))}for(let[T,y]of u.mn){let w=T+130;if(!p(w)||!d||_.length||u.hw.some(S=>S[0]-w>0&&S[0]-w<330))continue;let M=f(w);_.push(M),g(M,8,r*.7),this.board(t,e,n,M,r*.6,7,6,768,288,(S,A,C)=>{b(S,A,C,x),y.forEach((R,I)=>v(S,R,y.length>1?A*(.27+I*.46):A/2,104,R.length>5?58:76,A*.42)),S.strokeStyle="#fff",S.lineWidth=20;for(let R of[.3,.7])S.beginPath(),S.moveTo(A*R,C-40),S.lineTo(A*R,C-90),S.stroke(),E(S,A*R,C-96,0,1.2)})}for(let[T,y]of u.rv){let w=c.zones.find(A=>A.type==="bridge"&&T>A.s0-120&&T<A.s1+120),M=(w?w.s0:T)-26;if(!p(M))continue;let S=f(M);a(S,r+.6,2.9,.1),this.board(t,e,n,S,r+.6,2.7,1.7,384,176,(A,C,R)=>{b(A,C,R,"#1c6a8c"),v(A,y,C/2,74,78,C-50),A.strokeStyle="#fff",A.lineWidth=8,A.beginPath();for(let I=40;I<=C-40;I+=4)A.lineTo(I,138+Math.sin(I/19)*8);A.stroke()})}if(!d){for(let[T,y,w]of u.st){let M=Math.floor(T/et)*et+14;if(!p(M))continue;let S=f(M),A=y*(r+3.1),C=n[S],R=new Et,I=this.kit(),L=(U,O,F,H,V,G,pt)=>{let yt=new ee(U,O,F),Lt=new ot(yt,pt);Lt.position.set(H,V+O/2,G),Lt.castShadow=pt!==I.g,Lt.receiveShadow=!0,Lt.userData.own=!0,R.add(Lt)};L(2.6,.5,8,0,0,0,I.f),L(2.2,.06,7.4,0,.5,.1,I.d);for(let U of[-1.25,1.25]){L(.05,2,7.7,U,.5,0,I.g);for(let O of[-3.9,-1.3,1.3,3.9])L(.1,2.5,.1,U,.1,O,I.f)}L(2.9,.14,8.6,0,2.6,0,I.f),L(2.4,2,.05,0,.5,-3.9,I.g);let D=e(S,A,.17);R.position.set(D[0]+t.o.x,D[1]+t.o.y,D[2]+t.o.z),R.rotation.y=-C.th,t.g.add(R),this.board(t,e,n,Math.max(1,S-2),A,3.2,2.9,512,112,(U,O,F)=>{U.fillStyle="#0d7a4e",U.fillRect(0,0,O,F),U.fillStyle="#fff",v(U,w,O/2,F/2+3,w.length>6?58:68,O-40)})}for(let[T,y]of u.gs){let w=Math.floor(T/et)*et+48;if(!p(w)||this.isCross(t.k)||c.side(t.k,y)==="w")continue;let M=f(w),S=y*(r+17),A=e(M,S,.1),C=["#c23a22","#1f5fae","#d08a14"][t.k%3],R=new Et,I=this.kit(),L=I.wh,D=I.cl[t.k%3],U=I.dk,O=I.fl,F=I.lt,H=(V,G,pt,yt,Lt,jt,j)=>{let It=new ot(new ee(V,G,pt),j);It.position.set(yt,Lt+G/2,jt),It.castShadow=It.receiveShadow=!0,It.userData.own=!0,R.add(It)};H(24,.14,30,0,-.06,0,O),H(13,.9,17,-y*3,5,0,L),H(13.2,.5,17.2,-y*3,5.2,0,D);for(let V of[-5,5]){for(let G of[-3,3])H(.45,5,.45,G-y*3,0,V,L);H(1.2,.2,5,-y*3,.08,V,L);for(let G of[-1.2,1.2])H(.7,1.7,1,-y*3,.25,V+G,D),H(.74,.5,.7,-y*3,1.25,V+G,U);H(5,.05,1,-y*3,4.94,V,F)}H(6,3.6,13,y*8,0,0,L),H(6.1,.7,13.1,y*8,3.3,0,D),H(.2,2.2,9,y*4.95,.4,0,U),R.position.set(A[0]+t.o.x,A[1]+t.o.y,A[2]+t.o.z),R.rotation.y=-n[M].th,t.g.add(R),a(Math.max(1,M-8),y*(r+5.6),7,.24),this.board(t,e,n,Math.max(1,M-8),y*(r+5.6),6.2,2.3,256,224,(V,G,pt)=>{V.fillStyle=C,V.fillRect(0,0,G,pt),V.fillStyle="#fff",v(V,"\uC8FC\uC720\uC18C",G/2,76,74,G-24),v(V,"\uC140\uD504",G/2,164,58,G-40)})}}}*skyline(t,e,n,i){let r=[],o=[],a=[],l={},h=new Jt,u=t.o;for(let d of[-1,1]){let f=e()*6;for(;f<et-6;){let p=e.range(16,34),m=e.range(16,30),x=e()<.35?e.range(60,118):e.range(24,58),_=d*(i+9+e()*10+m/2),g=this.surf(n+Math.min(f+p/2,et),0,{}),b=g.x+Math.cos(g.th)*_,v=g.z+Math.sin(g.th)*_,E=e()<.2;if(r.push({x:b,y:g.y+-15.4,z:v,ry:-g.th,sc:[m,x,p],b:[m,x,p,E?2+e()*.9:.02+e()*.95]}),e()<.6&&o.push({x:b,y:g.y+-15.4+x,z:v,ry:-g.th,sc:[m*.4,3.4,p*.4],c:[.4,.41,.42]}),x>26&&e()<.5){let T=_-d*(m/2+.15),y=Math.min(x+-15.4-3,e.range(7,16)),w=-g.th+(d>0?-Math.PI/2:Math.PI/2),M=Math.min(p*.8,15),S=M/4,A=e.int(0,31),C=[A%4/4+.002,1-(Math.floor(A/4)+1)/16+.001,A%4/4+.248,1-Math.floor(A/4)/16-.001],R=g.x+Math.cos(g.th)*T-u.x,I=g.z+Math.sin(g.th)*T-u.z,L=g.y+y-u.y,D=h.p.length/3;for(let[U,O]of[[-1,-1],[1,-1],[-1,1],[1,1]])h.v(R+Math.cos(w)*U*M/2,L+O*S/2,I-Math.sin(w)*U*M/2,Math.sin(w),0,Math.cos(w),U<0?C[0]:C[2],O<0?C[1]:C[3],[T,f,y,1]);h.q(D,D+1,D+2,D+3)}f+=p+e.range(2,9)}for(let p=0;p<6;p++){let m=d*(i+55+e()*190),x=e.range(30,150)*(.6+e()*.6),_=e.range(20,36),g=this.surf(n+e()*et,0,{});r.push({x:g.x+Math.cos(g.th)*m,y:g.y+-15.4,z:g.z+Math.sin(g.th)*m,ry:-g.th,sc:[_,x,_*.9],b:[_,x,_*.9,e()<.35?2+e()*.9:.02+e()*.95]})}yield}this.inst(t,this.g.box,this.bMat,r,{b:1}),this.inst(t,this.g.box,this.prop,o),h.empty||this.add(t,h.make(),this.shop),yield;for(let d=0;d<26;d++){let f=.8+e()*.4;this.road.pos(n+e()*et,e.sign()*(i+5+e()*5),l),a.push({x:l.x,y:l.y+-15.4,z:l.z,s:1.3+e()*.6,ry:e()*$t,c:[.55*f,.75*f,.42*f],d:20,ls:0,h:4})}this.inst(t,this.g.broad2,this.fol,a)}pylon(t,e,n,i,r,o){let l=Math.floor((t.k+2.5)/5)*5,c=l*et+48,h=74,u=t.o,d=m=>[m[0]+u.x,m[1]+u.y,m[2]+u.z],f=[.8,.81,.82];if(l<1)return;if(t.k===l)for(let m of[-1,1]){let x=d(e(24,m*(r+1.6),-40)),_=.055*m;if(o.push({x:x[0],y:x[1],z:x[2],ry:-n[24].th,rz:_,sc:[2.6,h+42,4],c:f}),m>0)for(let g of[-3.4,34,60]){let b=d(e(24,0,g));o.push({x:b[0],y:b[1],z:b[2],ry:-n[24].th,sc:[2*(r+1.6-Math.max(0,g)*.055)+1,g<0?2.6:2.2,3],c:f})}}let p=this.surf(c,0,{});for(let m of[-1,1])for(let x=6;x<et;x+=12){let _=i+x-c,g=Math.abs(_);if(g<16||g>206)continue;let b=Math.round(x/at),v=d(e(b,m*(r+.5),.6)),E=30+(g-16)/190*42,T=m*(r+1.6-E*.055),y=[p.x+Math.cos(p.th)*T,p.y+E,p.z+Math.sin(p.th)*T],w=y[0]-v[0],M=y[1]-v[1],S=y[2]-v[2],A=Math.hypot(w,M,S);o.push({x:v[0],y:v[1],z:v[2],ry:Math.atan2(w,S),rx:Math.acos(M/A),sc:[.13,A,.13],c:[.86,.87,.88]})}t.k===l&&t.pts.push([...e(24,r+1,h),3,.2,.15,1.6],[...e(24,-r-1,h),3,.2,.15,1.6])}*town(t,e,n,i,r,o,a){let l=[],c=[],h=new Jt,u=t.o,d=o+Nn,f=this.road,p=(b,v,E,T,y,w,M,S)=>{let A=this.surf(N(b,0,1e9),0,{}),C=Math.cos(A.th),R=Math.sin(A.th),I=A.x+C*v-u.x,L=A.y+E-u.y,D=A.z+R*v-u.z,U=-A.th+w,O=Math.cos(U),F=-Math.sin(U),H=Math.sin(U),V=Math.cos(U),G=h.p.length/3;for(let[pt,yt]of[[-1,-1],[1,-1],[-1,1],[1,1]])h.v(I+O*pt*T/2,L+yt*y/2,D+F*pt*T/2,H,0,V,pt<0?M[0]:M[2],yt<0?M[1]:M[3],[v,b-r,E,S]);h.q(G,G+1,G+2,G+3)},m=b=>{let v=b%4/4,E=1-(Math.floor(b/4)+1)/16;return[v+.002,E+.001,v+.248,E+.0615]},x=b=>[b/16+.001,.251,(b+1)/16-.001,.499];for(let b of[-1,1]){let v=e()*3;for(;v<et-5;){let E=e.range(9,21),T=v+E/2;if(a&&T+E/2>34&&T-E/2<62&&v<62){v=62;continue}if(v+E>et)break;let y=e()<.2,w=3.6+3.5*(y?e.int(9,17):e.int(2,7)),M=e.range(12,18),S=b*(d+M/2+e()*.8),A=this.surf(r+T,0,{}),C=.02+e()*.96,R=A.x+Math.cos(A.th)*S,I=A.z+Math.sin(A.th)*S;l.push({x:R,y:A.y,z:I,ry:-A.th,sc:[M,w,E],b:[M,w,E,C]}),e()<.7&&c.push({x:R,y:A.y+w,z:I,ry:-A.th,sc:[M*.35,2.6,E*.4],c:[.5,.5,.48]}),e()<.5&&c.push({x:R+2,y:A.y+w,z:I+1,cyl:1,sc:[2,2.2,2],c:e()<.5?[.12,.3,.6]:[.8,.62,.1]});let L=b*(Math.abs(S)-M/2-.12),D=b>0?-Math.PI/2:Math.PI/2,U=Math.max(1,Math.round(E/6.5));for(let O=0;O<U;O++)p(r+v+(O+.5)*E/U,L,3.35,E/U-.35,Math.min((E/U-.35)/4,1.25),D,m(e.int(0,31)),e()<.85?1:.1);if(e()<.75){let O=e.int(1,3);for(let F=0;F<O;F++)p(r+v+.6+F*.05,b*(Math.abs(L)-.75),6.2+F*3.6+e(),1.05,3.3,0,x(e.int(0,15)),e()<.85?1:.15)}w>14&&e()<.5&&p(r+T,L,w-1.6,Math.min(E*.8,9),2,D,m(e.int(0,31)),1),v+=E+(e()<.25?e.range(1.5,4):.4),l.length%3===0&&(yield)}for(let E=0;E<3;E++){let T=e()*et,y=b*(d+40+e()*90),w=e.range(26,78),M=this.surf(r+T,0,{});if(a&&Math.abs(T-48)<24)continue;let S=e()<.55,A=S?34:e.range(18,30),C=S?13:A;l.push({x:M.x+Math.cos(M.th)*y,y:M.y,z:M.z+Math.sin(M.th)*y,ry:-M.th,sc:[C,w,A],b:[C,w,A,S?2+e()*.9:.02+e()*.9]})}if(a)for(let E of[-1,1])for(let T=0;T<4;T++){let y=e.range(12,18),w=b*(d+24+T*19),M=this.surf(r+48,0,{}),S=E*(6.5+3+8),A=3.6+3.5*e.int(2,9);l.push({x:M.x+Math.cos(M.th)*w+Math.sin(M.th)*S,y:M.y,z:M.z+Math.sin(M.th)*w-Math.cos(M.th)*S,ry:-M.th,sc:[y,A,13],b:[y,A,13,.02+e()*.9]})}}this.inst(t,this.g.box,this.bMat,l,{b:1,cast:!0}),this.inst(t,this.g.box,this.prop,c.filter(b=>!b.cyl)),this.inst(t,this.g.cyl,this.prop,c.filter(b=>b.cyl)),this.add(t,h.make(),this.shop),yield;let _=[],g=[];for(let b of[-1,1])for(let v=0;v<6;v++){let E=v*16+8;if(a&&E>26&&E<70)continue;let T=i(E/at,b*(o+1),.1),y=.8+e()*.3,w=.62+e()*.14,M={x:T[0]+u.x,y:T[1]+u.y,z:T[2]+u.z,s:w,ry:e()*$t,c:[1.5*y,1.12*y,.28*y],d:b*(o+1),ls:E,h:4};_.push(M),g.push({...M,s:void 0,sc:[w,w,w],h:1.5})}this.inst(t,this.g.broad2,this.fol,_,{cast:!0}),this.inst(t,this.g.trunk,this.trunk,g,{cast:!0})}furniture(t,e,n,i,r,o,a,l){let c=this.id,h=this.c,u=t.o,d=[],f=[],p=this.road,m=new Jt;c==="bridge"&&this.pylon(t,i,n,r,o,d);let x=v=>({x:v[0]+u.x,y:v[1]+u.y,z:v[2]+u.z}),_=(v,E,T,y,w,M,S=0)=>{let A=i(v,E,T),C=-n[v].th+S,R=Math.cos(C),I=-Math.sin(C),L=Math.sin(C),D=Math.cos(C),U=m.p.length/3;for(let[O,F]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.v(A[0]+R*O*y/2,A[1]+F*w/2,A[2]+I*O*y/2,L,0,D,O<0?M[0]:M[2],F<0?M[1]:M[3],[E,v*at,T,0]);m.q(U,U+1,U+2,U+3)},g=(v,E,T=1,y=1)=>[(v*128+1)/1024,1-((E+y)*128-1)/512,((v+T)*128-1)/1024,1-(E*128+1)/512],b=(v,E,T,y=.08,w=[.55,.57,.58])=>f.push({...x(i(v,E,-.4)),sc:[y,T+.4,y],c:w,d:E,ls:v*at,h:2});if(c==="city"||h.lamp){for(let v of[-1,1])for(let E=0;E<3;E++){let T=E*32+(v<0?16:0),y=T/at,w=v*(o+.55);b(y,w,8.7,.16,[.22,.24,.26]);let M=n[y].dip||0;if(M>4)continue;let S=i(y,v*(o-.55),8.65+M);d.push({...x(S),sc:[2.3,.09,.1],ry:-n[y].th,c:[.22,.24,.26]},{...x(i(y,v*(o-1.1),8.56+M)),sc:[.95,.1,.3],ry:-n[y].th,c:[.5,.5,.5]});let A=i(y,v*(o-1.1),8.5+M);t.pts.push([...A,2.6,1.9,1.15,2.2])}if(l){t.sig=[],t.sp=[];for(let v of[1,-1]){let E=v>0?31:17,T=v*(o+.6);b(E,T,6.2,.2,[.75,.72,.2].map(w=>w*.5));let y=6.6;d.push({...x(i(E,T-v*y/2,5.95)),sc:[y,.13,.13],ry:-n[E].th,c:[.4,.4,.38]});for(let w of[2.6,5.8]){d.push({...x(i(E,T-v*w,5.55)),sc:[1.5,.44,.24],ry:-n[E].th,c:[.05,.05,.055]});let M=t.sp.length;for(let S=0;S<3;S++){let A=i(E,T-v*w+v*(S-1)*.46,5.77);t.sp.push([A[0]-Math.sin(n[E].th)*v*.17,A[1],A[2]+Math.cos(n[E].th)*v*.17]),d.push({...x([A[0]-Math.sin(n[E].th)*v*.2,A[1]+.19,A[2]+Math.cos(n[E].th)*v*.2]),sc:[.4,.03,.22],ry:-n[E].th,c:[.03,.03,.035]})}t.sig.push(M)}{let w=i(E,T,2.7);d.push({...x([w[0]-Math.sin(n[E].th)*v*.16,w[1],w[2]+Math.cos(n[E].th)*v*.16]),sc:[.36,.7,.18],ry:-n[E].th,c:[.05,.05,.055]})}}}}if(c!=="city"&&c!=="track"&&c!=="forest"){let v={30:0,50:1,60:2,110:3,80:8,90:9,70:10,100:11}[h.limit];t.k%9===2&&!p.zone(r+20,"tunnel")&&(b(10,o+.5,2.6),_(10,o+.5,2.6,.75,.75,v>7?g(v-8,1):g(v,0)));for(let E of p.zones)if(E.type==="hair"||c==="coast"){if(E.type!=="hair")continue;for(let y=Math.max(r,E.s0+6);y<Math.min(r+et,E.s1+8);y+=7){let w=Math.round((y-r)/at);if(w>47)break;let M=-E.dir,S=M*(o+.35);b(w,S,1.3,.06),_(w,S,1.35,.55,.65,g(E.dir>0?6:7,0),M*-.35)}let T=E.s0-34;if(T>=r&&T<r+et){let y=Math.round((T-r)/at);b(Math.min(y,47),o+.5,2.3),_(Math.min(y,47),o+.5,2.35,.85,.8,g(E.dir>0?4:5,0))}}if((c==="highway"||h.rails)&&!p.map&&t.k%9===4&&!p.zone(r+40,"tunnel")){let T=Math.floor(t.k/9)%4;for(let y of[o+.7,0])b(20,y,7.4,.32);d.push({...x(i(20,o/2+.3,7.2)),sc:[o+1.2,.35,.3],ry:-n[20].th,c:[.5,.52,.53]}),_(20,o*.62,7.3,6.4,2.4,[g(4,1,4,1.5),g(T%2*4,2.5,4,1.5)][T&1])}if(c==="coast"||c==="pass"&&!h.snowy||c==="desert"){let E=[],T=-(o+2.6),y=null;for(let w of[0,48,96]){let M=r+w;if(p.zoneW(M,"tunnel",1)>0||p.zoneW(M,"bridge",1)>0){y=null;continue}let S=w/at,A=i(S,T,0),C=p.height(A[0]+u.x,A[2]+u.z,p.index(A[2]+u.z))-u.y;w<96&&(f.push({x:A[0]+u.x,y:C+u.y-.4,z:A[2]+u.z,sc:[.3,9.4,.3],c:[.62,.61,.58],d:T,ls:w,h:3}),d.push({x:A[0]+u.x,y:C+u.y+8.3,z:A[2]+u.z,sc:[1.8,.1,.1],ry:-n[S].th,c:[.4,.4,.4]}));let R=[A[0],C+8.45,A[2],n[S].ct,n[S].st];if(y)for(let I of[-.8,0,.8])for(let L=0;L<10;L++)for(let D of[L/10,(L+1)/10])E.push(z(y[0]+y[3]*I,R[0]+R[3]*I,D),z(y[1],R[1],D)-Math.sin(D*3.14)*.9-(I===0?-.1:0),z(y[2]+y[4]*I,R[2]+R[4]*I,D));y=R}if(E.length){let w=new xt;w.setAttribute("position",new lt(E,3));let M=new Ln(w,this.wire);M.userData.own=!0,M.position.copy(u),t.g.add(M)}}if(c!=="highway"&&c!=="ramp"&&!h.rails)for(let E=0;E<48;E+=12)for(let T of[-1,1]){if(p.zone(r+E*at,"tunnel"))continue;let y=T*(o+.02);d.push({...x(i(E,y,0)),sc:[.1,.95,.05],ry:-n[E].th,c:[.8,.8,.78],d:y,ls:E*at});let w=i(E,y-T*.02,.84);t.pts.push([w[0],w[1],w[2],(T>0,.5),T>0?.42:.1,.05,.12])}}p.map&&this.guide(t,i,n,r,o,x,b,d),c==="track"&&this.trackProps&&this.trackProps(t,i,n,r,d,f,x,_),this.inst(t,this.g.box,this.prop,d,{cast:!0}),this.inst(t,this.g.cyl,this.prop,f,{cast:!0}),m.empty||this.add(t,m.make(),this.sign,{cast:!0})}turn(t){if(this.trains)for(let e of this.trains)e(t);for(let e of this.spin)e.rotation.z-=t*1.15}signal(t,e){let n=(e+t*7.3)%30;return n<16?"g":n<19?"y":"r"}signals(t){if(!(this.id!=="city"&&!this.road.map))for(let[e,n]of this.chunks){if(!n.sigs)continue;let i=this.signal(e,t);n.sigNow!==i&&this.lampsOf(n,i)}}lampsOf(t,e){t.sigNow=e;let n=t.sigs.geometry.attributes.aC,i=[[2.9,.16,.08],[2.9,1.5,.1],[.12,2.5,1.15]],r=[[.05,.012,.01],[.05,.035,.01],[.01,.045,.03]];for(let o of t.sig)for(let a=0;a<3;a++){let l=e==="ryg"[a];n.setXYZW(o+a,...(l?i:r)[a],l?1:0)}n.needsUpdate=!0}lamps(t,e){let n=Rt.uLampP.value,i=this.c.lamp,r={},o=Rt.uLamp.value.w;for(let l=0;l<4;l++)n[l].w=0;let a=this.road.zone(t,"tunnel")||this.road.zone(t+14,"tunnel");if(a){let l=Math.round(t/12);for(let c=0;c<4;c++){let h=(l+(c>>1))*12;if(h<a.s0||h>a.s1)continue;this.surf(h,(c%2?1:-1)*this.road.half*.75,r);let u=c%2?1:-1,d=u*this.road.half*.7;n[c].set(r.x+Math.cos(r.th)*d,r.y+5.6,r.z+Math.sin(r.th)*d,9)}Rt.uLampC.value.setRGB(1,.76,.46);return}if(Rt.uLampC.value.setRGB(1,.76,.48),i&&o>0){let l=Math.floor((t+6)/(i/2));for(let c=0;c<4;c++){let h=l+c-1,u=h*i/2,d=h%2?-1:1,f=d*(this.road.half+this.c.shoulder-1.1);u<0||(this.surf(u,0,r),n[c].set(r.x+Math.cos(r.th)*f,r.y+8.5,r.z+Math.sin(r.th)*f,o*.9))}}}},Th=new ht;Object.assign(ir.prototype,bh,Sh);var Uo={yuseong:{ev:1,m:2180,f:.49,a:.6,P:560,F:20500,vmax:262,grip:1.12,cd:.52,cl:.25,roll:1.5,pitch:1.3,soft:.35,buzz:.5,quick:1.12,regen:2.4,range:480},solgae:{m:1610,f:.505,a:1,P:300,T:510,red:7e3,idle:720,gears:[4.7,3.13,2.1,1.67,1.29,1,.84,.67],fd:3.15,vmax:252,grip:1.03,cd:.6,cl:.05,roll:2.4,pitch:2,soft:.45,buzz:.55,quick:1.1,shift:.14},gureum:{m:2240,f:.52,a:1,P:370,T:710,red:6200,idle:560,gears:[4.7,3,2.1,1.6,1.25,1,.82,.64],fd:2.9,vmax:250,grip:.96,cd:.62,cl:0,roll:3.4,pitch:3,soft:1,buzz:.12,quick:.84,shift:.32},dambi:{m:1470,f:.385,a:1,P:330,T:480,red:8500,idle:850,gears:[3.9,2.3,1.65,1.3,1.08,.88,.7],fd:3.75,vmax:302,grip:1.12,cd:.62,cl:.45,roll:1.4,pitch:1.7,soft:.2,buzz:.9,quick:1.2,shift:.07},salk:{m:1690,f:.55,a:.45,P:300,T:520,red:7e3,idle:800,gears:[3.56,2.52,1.68,1.02,.79,.76,.63],fd:4.1,vmax:250,grip:1.06,wet:1.12,snow:1.35,cd:.7,cl:.12,roll:2.1,pitch:1.9,soft:.42,buzz:.6,quick:1.05,shift:.09,turbo:1},goyo:{ev:1,m:1790,f:.48,a:1,P:210,F:9300,vmax:201,grip:.95,cd:.45,cl:0,roll:2.6,pitch:2.1,soft:.6,buzz:.28,quick:1,regen:2.7,range:540},dungji:{m:2020,f:.55,a:.4,P:185,T:420,red:6e3,idle:680,gears:[5,3.2,2.1,1.7,1.27,1,.85,.65],fd:3.4,vmax:200,grip:.92,wet:1.04,snow:1.15,cd:.86,cl:0,roll:4,pitch:3,soft:.85,buzz:.22,quick:.86,shift:.26},bawi:{m:2160,f:.52,a:.5,P:150,T:500,red:4400,idle:700,gears:[4.7,3,2.1,1.6,1.28,1,.8,.65],fd:4.1,vmax:172,grip:.84,wet:1.05,snow:1.35,dirt:1.32,cd:1.35,cl:0,roll:5.4,pitch:4.2,soft:1.15,buzz:1,quick:.74,shift:.32,tall:1},beom:{m:1480,f:.42,a:.68,P:470,T:600,red:8800,idle:950,gears:[3.13,2.18,1.63,1.28,1.03,.84,.69],fd:4.5,vmax:325,grip:1.22,cd:.72,cl:.95,roll:.9,pitch:1,soft:.1,buzz:1.25,quick:1.32,shift:.05},dokkaebi:{ev:1,m:1980,f:.5,a:.62,P:440,F:16800,vmax:260,grip:1.08,cd:.7,cl:.2,roll:2,pitch:1.9,soft:.35,buzz:.7,quick:1.18,regen:3.2,range:390,fake:{red:8e3,idle:1e3,steps:[48,82,118,156,200,250]}},mulgyeol:{ev:1,m:2080,f:.5,a:.55,P:310,F:12600,vmax:210,grip:1,cd:.52,cl:.05,roll:2.3,pitch:1.7,soft:.55,buzz:.35,quick:1,regen:3.4,range:510},baram:{m:990,f:.5,a:1,P:118,T:188,red:7500,idle:850,gears:[3.6,2.1,1.45,1.08,.84,.68],fd:3.9,vmax:214,grip:.98,cd:.6,cl:0,roll:3.2,pitch:2.4,soft:.45,buzz:1.05,quick:1.16,shift:.24,manual:1}},ai=9.81,_p=(s,t)=>{let e=t/s.red,n=s.turbo||s.tall?K(.06,.3,e)*(1-.32*K(.72,1.02,e)):z(.62,1,K(.05,.6,e))*(1-.2*K(.82,1.02,e));return Math.min(s.T*n,s.P*1e3/(t*.10472+1))*(t>s.red?0:1)},Fo=class{constructor(t,e){this.spec=t,this.d=e,this.R=t.body.R,this.wb=t.body.wb,this.a=this.wb*(1-e.f),this.b=this.wb*e.f,this.h=t.body.H*.36,this.Iz=e.m*this.a*this.b*1.08,this.width=t.body.W,this.reset(0,0,0)}reset(t,e,n,i=0){Object.assign(this,{x:t,z:e,yaw:n,vx:i,vy:0,r:0,st:0,ax:0,ay:0,gear:1,rpm:this.d.idle||0,shiftT:0,thr:0,brk:0,pitch:0,pitchV:0,rollA:0,rollV:0,heave:0,heaveV:0,slip:0,spin:0,kwF:0,boost:0,split:this.d.a,soc:82,limitCut:0,ev:[],dist:this.dist||0,bump:0,wheelRot:0,lat:0})}mu(t){let e=this.d,n=e.grip;return t.rain&&(n*=.74*(e.wet||1)),t.snow&&(n*=.4*(e.snow||1)),t.dirt&&(n*=.66*(e.dirt||1)),t.off&&(n*=.62*(e.dirt||1)),n}step(t,e,n){let i=this.d,r=4,o=t/r,a=e.assist??1,l=this.mu(n);this.ev.length=0,this.thr=kt(this.thr,e.thr,e.thr>this.thr?14:22,t),this.brk=kt(this.brk,e.brk,16,t);let c=Math.max(this.vx,0),h=.56,u=Math.atan(this.wb*l*ai*(a>.5?.98:1.25)/(c*c+5))+.022,d=Math.min(h,u*(a?1:1.5)+(c<8?.2:0));this.dmax=d;let f=N(e.steer,-1,1)*d+(e.ff||0),p=(e.analog?9:4.4)*i.quick;this.st+=N(f-this.st,-p*t*Math.max(d,.05)*1.4-.002,p*t*Math.max(d,.05)*1.4+.002),this.st=N(this.st,-h,h);let m=0;for(let A=0;A<r;A++){let C=this.vx,R=Math.abs(C),I=0,L=this.thr;this.limitCut>0&&(L*=.1,this.limitCut-=o);let D=e.reverse&&C<2.5;if(n.go===!1&&(L=0),i.ev){let $=R*3.6/i.vmax;I=L*Math.min(i.F,i.P*1e3/Math.max(R,3))*($>1?0:1),D&&(I=-this.thr*3600*(C>-6?1:0)),L<.04&&C>.4&&!D&&(I-=i.m*i.regen*.62*K(.3,5,C)*(1-K(20,60,C)*.55)),m=I*C/1e3}else{let $=i.gears[this.gear-1]*i.fd,Y=R/this.R,it=Y*$*9.549;this.shiftT>0&&(this.shiftT-=o,L*=.12);let st=this.gear===1?Math.max(it,i.idle+L*(i.turbo?2300:1700)*(1-K(2,9,R))):Math.max(it,i.idle);this.rpm+=(st-this.rpm)*Math.min(1,o*(this.shiftT>0?18:40)),i.turbo&&(this.boost+=(L*K(.15,.4,this.rpm/i.red)-this.boost)*o*3.2);let At=i.turbo?.55+.45*this.boost:1;I=L*_p(i,this.rpm)*At*$*.9/this.R,D?I=-this.thr*4200*(C>-6?1:0):this.gear>0&&C>1&&(I-=(1-L)*(.045*i.T*(.35+this.rpm/i.red))*$/this.R),this.rpm>i.red*.995&&this.limitCut<=0&&(this.limitCut=.045,this.ev.push("limit")),m=I*C/1e3,R*3.6>i.vmax&&(I=Math.min(I,0))}{let $=i.ev?1.55:1.95,Y=D?-1:1,it=C*Y;!e.auto&&n.go!==!1&&this.thr<.06&&it<$&&it>-.8?(this.crp=Math.min(1,(this.crp||0)+o*(i.ev?1:2.6)),I+=Y*i.m*(i.ev?.5:.85)*(D?.8:1)*(1-Math.max(it,0)/$)*this.crp*(1-N(this.brk*6,0,1))):this.crp=0}let U=this.brk*i.m*ai*1.18*Math.min(1,l+.12),O=i.m*ai,F=i.m*this.ax*this.h/this.wb,H=i.cl*.6*C*C,V=Math.max(O*i.f-F+H*.45,300),G=Math.max(O*(1-i.f)+F+H*.55,300),pt=l*Math.pow(V/(O*i.f),-.12),yt=l*Math.pow(G/(O*(1-i.f)),-.12)*1.04,Lt=i.a;i.a<.9&&i.a>.1&&(Lt=N(i.a+(Math.abs(this.slipF||0)>.09?.15:0)-(this.spinR||0)*.3,.2,.85)),this.split=Lt;let jt=I*(1-Lt),j=I*Lt,It=Math.sign(C)||0,Mt=R<.35;Mt||(jt-=It*U*.62,j-=It*U*.38);let Ct=pt*V,Gt=yt*G,zt=a>.3?.9:1;this.spinR=Math.max(0,Math.abs(j)/Gt-1),this.spinF=Math.max(0,Math.abs(jt)/Ct-1);let Ht=Math.max(this.spinR,this.spinF);jt=N(jt,-Ct*(a?.93:.8),Ct*zt),j=N(j,-Gt*(a?.93:.8),Gt*zt),this.spin=z(this.spin,Ht>0?1:0,.1);let J=Math.max(R,2.2),nt=Math.atan2(this.vy+this.a*this.r,J)*(It||1)-this.st*(It||1)*(It||1),ct=Math.atan2(this.vy-this.b*this.r,J)*(It||1);this.slipF=nt,this.slipR=ct;let ut=($,Y,it,st,At,_t)=>{let rt=Math.sqrt(Math.max(.06,1-Math.pow(st/At,2)*.92));return-it*Y*rt*Math.sin(1.42*Math.atan(_t*$))},dt=ut(nt,V,pt,jt,Ct,13.5),Pt=ut(ct,G,yt,j,Gt,15.5),wt=.5*1.2*i.cd*C*R+i.m*ai*(n.off?.16:n.dirt?.026:n.snow?.022:.011)*(Mt?C*3:It),Xt=Math.cos(this.st),Zt=Math.sin(this.st),oe=jt*Xt+j-dt*Zt-wt-i.m*ai*(n.grade||0),Ae=dt*Xt+Pt+jt*Zt+i.m*ai*(n.bank||0),Ze=K(.08,1.5,R),ye=oe/i.m,yn=Ae/i.m*Ze,_n=(this.a*(dt*Xt+jt*Zt)-this.b*Pt)*Ze;if(a>.3){let $=this.st*C/(this.wb+.0024*C*C*this.wb*.4),Y=N(this.r-$,-1.2,1.2);(Math.abs(ct)>.055||Math.abs(Y)>.18)&&(_n-=Y*i.m*3.6*a)}let P=C+(ye+this.vy*this.r)*o;Mt&&this.brk>.1?(this.vx*=.6,Math.abs(this.vx)<.03&&(this.vx=0)):this.brk>.05&&P*C<0?this.vx=0:this.vx=P,this.vy+=(yn-C*this.r)*o,this.r+=_n/this.Iz*o;let W=K(4.5,1.2,R);W>0&&(this.vy=z(this.vy,this.vx*Math.tan(this.st)*this.b/this.wb,W*.5),this.r=z(this.r,this.vx*Math.tan(this.st)/this.wb,W*.5)),this.ax=z(this.ax,ye,.08),this.ay=z(this.ay,yn,.08),this.yaw+=this.r*o;let X=Math.sin(this.yaw),tt=Math.cos(this.yaw);this.x+=(this.vx*X+this.vy*tt)*o,this.z+=(-this.vx*tt+this.vy*X)*o,this.dist+=R*o,this.wheelRot+=this.vx/this.R*o}this.lat=Math.max(Math.abs(this.slipF),Math.abs(this.slipR));let x=this.vx*3.6;if(i.ev)if(this.kwF=kt(this.kwF,N(m/i.P,-.35,1),9,t),this.soc=Math.max(3,this.soc-Math.max(m,m*.7)*t/3600/(i.range*.17)*100),i.fake){let A=i.fake,C=0;for(;C<A.steps.length-1&&x>A.steps[C]*(.62+.38*this.thr);)C++;C+1!==this.gear&&(C+1>this.gear?this.ev.push("up"):this.ev.push("down"),this.gear=C+1,this.limitCut=.05);let R=C?A.steps[C-1]:0,I=N((x-R*.55)/(A.steps[C]*1-R*.55),0,1.04);this.rpm=kt(this.rpm,z(C?A.red*.42:A.idle,A.red,I)*(.9+.1*this.thr),12,t)}else this.rpm=Math.abs(this.vx)*90;else if(this.kwF=kt(this.kwF,N(m/i.P,0,1),9,t),this.soc=Math.max(4,this.soc-Math.max(m,4)*t/3600*.16),this.sinceUp=(this.sinceUp||0)+t,this.sinceDn=(this.sinceDn||0)+t,e.man&&!e.reverse){let A=i.gears.length,C=R=>Math.abs(this.vx)/this.R*i.gears[R-1]*i.fd*9.549;this.shiftT<=0&&(e.gear>0&&this.gear<A?(this.gear++,this.shiftT=i.shift,this.ev.push("up")):e.gear<0&&this.gear>1?C(this.gear-1)<i.red*1.02?(this.gear--,this.shiftT=i.shift*.8,this.ev.push("down")):this.ev.push("no"):this.gear>1&&Math.abs(this.vx)<1&&(this.gear=1)),e.gear=0}else if(this.shiftT<=0&&!e.reverse){let A=i.gears.length,C=L=>Math.abs(this.vx)/this.R*i.gears[L-1]*i.fd*9.549,R=z(.36,.975,Math.pow(this.thr,1.2))*i.red,I=z(.2,.62,this.thr)*i.red;this.gear<A&&C(this.gear)>R&&(this.thr>.05||C(this.gear)>i.red*.8)&&(this.sinceDn>.9||C(this.gear)>i.red*.94)?(this.sinceUp=0,this.gear++,this.shiftT=i.shift,this.ev.push("up")):this.gear>1&&C(this.gear)<I&&C(this.gear-1)<i.red*.9&&(this.sinceUp>1.5||this.thr>.9||C(this.gear)<i.red*.12)&&(this.sinceDn=0,this.gear--,this.shiftT=i.shift*.8,this.ev.push("down"))}if(!i.ev)for(let A of this.ev)A==="up"?this.pitchV+=.05*(.35+this.thr)*N(i.shift/.15,.5,1.6):A==="down"&&(this.pitchV-=.03);let _=Math.abs(this.vx),g=n.s||0,b=(n.dirt?2.6:n.off?2.8:n.city?.9:.75)*(n.snow?1.3:1),v=b*(.35+i.buzz*.65)*K(.5,12,_),E=Le(g*.09,1.3)*.5+Le(g*.31,7.7)*.3,T=Le(g*1.7,3.1)*.12,y=E*.03*b*(.5+i.soft)+T*.03*v,w=z(15,7.2,Math.min(i.soft,1)),M=z(.55,.26,Math.min(i.soft,1)),S=(A,C,R)=>{let I=(R-this[A])*w*w-this[C]*2*M*w;this[C]+=I*t,this[A]+=this[C]*t};for(let A=0;A<1;A++)S("pitch","pitchV",N(-this.ax/ai,-1.3,1.3)*i.pitch*(this.ax<0?1.5:1.35)*.01745+Le(g*.13,21)*.006*b*(.4+i.soft)),S("rollA","rollV",N(this.ay/ai,-1.5,1.5)*i.roll*.01745+Le(g*.11,41)*.006*b*(.4+i.soft)),S("heave","heaveV",y);return this.bump=T*v,Math.abs(this.ax)<.02&&(this.ax*=.9),this}};function No(s,t,e,n,i=2.4,r=140,o=0){let a=99,l={};for(let c=0;c<r;c+=6){s.at(t+c,l);let h=Math.abs(l.k)/N(1-l.k*o,.5,1.6),u=Math.sqrt(n/Math.max(h,4e-4));a=Math.min(a,Math.sqrt(u*u+2*i*Math.max(0,c-e*.35)))}return a}var kl=["#e8e8e6","#dcdedf","#1a1c1f","#2b2e33","#8b9096","#5c6268","#22324a","#6e1f22","#d8d2c4","#3c4a42"],zo=class{constructor(t,e){this.scene=t,this.w=e,this.list=[],this.kinds=[],this.r=ae(99),this.o={},this.root=new Et,t.add(this.root);let n=new xt;this.N=198,n.setAttribute("position",new Bt(new Float32Array(this.N*3),3)),n.setAttribute("aC",new Bt(new Float32Array(this.N*4),4)),this.pts=new mn(n,e.pointMat),this.pts.frustumCulled=!1,this.pts.renderOrder=6,t.add(this.pts)}prepare(){if(!this.kinds.length){for(let t of["solgae","dungji","goyo","salk","gureum","mulgyeol"]){let e=Ue.find(i=>i.id===t),n=ls(e,1);this.kinds.push(this.bake(n,e))}this.kinds.push(this.truck())}}bake(t,e){t.updateMatrixWorld(!0);let n=t.userData.mesh,i=[];t.traverse(a=>{if(!a.isMesh||a===n)return;let l=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let d in l.attributes)["position","normal"].includes(d)||l.deleteAttribute(d);l.applyMatrix4(a.matrixWorld);let c=a.material.color||new ht(.1,.1,.1),h=l.attributes.position.count,u=new Float32Array(h*3);for(let d=0;d<h;d++)u.set([c.r,c.g,c.b],d*3);l.setAttribute("color",new Bt(u,3)),i.push(l)});let r=Ne(i),o=kl.slice(0,6).map((a,l)=>Ll(t.userData.tx,kl[(l*3+e.id.length)%kl.length],{flake:.3}));return{body:n.geometry,rest:r,mats:o,L:e.body.L,W:e.body.W,y:.66,hw:e.body.W*.38}}truck(){let t=Tt.rbox,e=[],n=(i,r)=>{i=i.toNonIndexed&&i.index?i.toNonIndexed():i;for(let c in i.attributes)["position","normal"].includes(c)||i.deleteAttribute(c);let o=i.attributes.position.count,a=new Float32Array(o*3),l=new ht(r);for(let c=0;c<o;c++)a.set([l.r,l.g,l.b],c*3);i.setAttribute("color",new Bt(a,3)),e.push(i)};n(t(2.3,2.5,5.2,.05,0,2.05,1.2),"#dfe3e4"),n(t(2.32,.3,5.22,.02,0,1.5,1.2),"#2a6f8f"),n(t(2.15,1.75,1.7,.22,0,1.45,-2.55),"#e9ebea"),n(t(1.95,.72,.1,.05,0,1.78,-3.38),"#101418"),n(t(2.17,.5,.7,.05,0,1.78,-2.7),"#101418"),n(t(2.2,.35,.2,.05,0,.62,-3.4),"#333"),n(t(1.6,.3,6.4,.05,0,.6,.2),"#1a1a1a");for(let i of[-2.5,1.9,2.95])for(let r of[-1,1]){let o=new Kt(.44,.44,.34,18).rotateZ(Math.PI/2).translate(r*.92,.44,i);n(o,"#151515")}return{body:null,rest:Ne(e),L:7.2,W:2.35,y:.75,hw:.95,slow:.86,truck:1}}reset(t,e,n){for(let r of this.list)this.root.remove(r.g);if(this.list=[],this.n=t,!t){this.pts.visible=!1;return}this.prepare(),this.pts.visible=!0,this.rest||(this.rest=bt(new mt({vertexColors:!0,roughness:.55,metalness:.15}),{near:1,key:"trest"}));let i=this.w.c;for(let r=0;r<t;r++){let o=this.r,a=this.kinds[o()<(n==="highway"?.2:.08)?6:o.int(0,5)],l=new Et,c=null;if(a.body){c=o.pick(a.mats);let m=new ot(a.body,c);m.castShadow=!0,l.add(m)}let h=new ot(a.rest,this.rest);h.castShadow=!0,l.add(h),this.root.add(l);let u=!!this.w.road.map,d=u?r%7<5?1:-1:r%5<(i.lanes>1?3:2)?1:-1,f=i.lanes>1?o.int(a.truck?i.lanes-1:0,i.lanes-1):0,p={g:l,k:a,mat:c,dir:d,lane:f,v:i.tSpeed,s:0,d:0,f:i.lanes>1?z(1.02,.86,f/(i.lanes-1))+o()*.12:.88+o()*.2,brake:0};this.place(p,e+(d>0?u&&i.lanes>1?40+r*(i.median?27:36):60+r*(i.lanes>1?34:80):130+r*70),1),this.list.push(p)}}laneD(t){let e=this.w.road,n=e.map?e.prof(t.s):this.w.c,i=e.map?Math.min(n.lanes,e.prof(t.s+t.dir*(24+t.v*2.6)).lanes):n.lanes,r=Math.min(t.lane,i-1);return t.dir*((e.map?e.med(t.s):n.median)/2+(r+.5)*n.laneW)}place(t,e){t.v=t.v||0,t.blink=0,t.sw=0,t.wait=4+this.r()*10;for(let n=0;n<9&&(t.s=Math.max(8,e),t.td=t.d=this.laneD(t),!!this.list.some(i=>i!==t&&i.g&&i.dir===t.dir&&Math.abs(i.td-t.td)<1.8&&Math.abs(i.s-e)<24));n++)e+=26*t.dir;t.v=this.base(this.w.road.map?this.w.road.prof(t.s):this.w.c,t)*t.f*(t.k.slow||1)}base(t,e){return this.flow?Math.max(t.tSpeed,this.flow(t)):t.tSpeed}update(t,e,n){if(!this.n)return;let i=this.w,r=i.c,o=i.road,a=this.o,l=this.pts.geometry.attributes.position,c=this.pts.geometry.attributes.aC,h=null,u=0,d=i.pointMat.uniforms.gain.value>.4;for(let f of this.list){(f.dir>0?f.s<e.s-130||f.s>e.s+i.ahead-60:f.s<e.s-110)&&this.place(f,f.dir>0?f.s<e.s?e.s+i.ahead-160-this.r()*120:e.s+90+this.r()*100:e.s+i.ahead-130-this.r()*150);let p=o.map?o.prof(f.s):r;o.map&&(f.hide=p.oneway&&f.dir<0);let m=Math.min(this.base(p,f)*f.f*(f.k.slow||1),f.dir>0?No(o,f.s,f.v,2.6,1.8,70):99,f.dir<0?Math.sqrt(2.6/Math.max(4e-4,Math.abs(o.at(f.s,a).k))):99),x=N((m-f.v)*.9,-3.2,1.7),_=0;f.td=this.laneD(f);let g=0,b=(R,I,L,D,U,O)=>{let F=(R-f.s)*f.dir,H=Math.abs(I-f.d)<1.9;if(F>90||F<-U-14||(!H&&F>-U-3&&F<U+3&&Math.abs(I-f.td)<2.1&&(g=1),F<=0||!(H||Math.abs(I-f.td)<1.7||L!==null&&Math.abs(L-f.d)<1.7)))return;let V=F-U;if(V<-1){H||(x=Math.min(x,-2.6));return}let G=3.5+f.v*1.25,pt=N((V-G)*.35+(D-f.v)*.9,-8,1.7);pt<x&&(x=pt,V<45&&D<m*.85&&D>3&&(_=1))};for(let R of this.list)R!==f&&R.dir===f.dir&&!R.hide&&b(R.s,R.d,R.td,R.v,(R.k.L+f.k.L)/2);if(b(e.s,e.d,f.dir>0?e.td??null:null,e.v*(f.dir>0?1:-1),e.halfL+.1+f.k.L/2,1),p.lanes>1&&!f.k.truck&&f.v>5){{let R=f.s-e.s,I=f.dir>0&&f.sw<=0&&f.lane<p.lanes-1&&Math.abs(f.d-e.d)<1.6&&R>0&&R<14+e.v*1.7&&(this.want||e.v)>f.v*1.06;I&&!f.yl&&(f.wait=Math.min(f.wait,2.2+this.r()*2.5)),f.yl=I}if(f.wait-=t*(_?2.4:f.yl?1:.25),f.sw>0)f.sw-=t,f.sw<=0&&(this.free(f,f.nl,e)?f.lane=f.nl:f.blink=0,f.wait=9+this.r()*14);else if(f.wait<0){let R=Math.min(f.lane,p.lanes-1),I=!f.yl&&R>0&&(R===p.lanes-1||this.r()<.5)?R-1:R+1;I<p.lanes&&this.free(f,I,e)?(f.lane=R,f.nl=I,f.blink=I<R?-1:1,f.sw=1.5):f.wait=2}}{let R=f.td-f.d;if(Math.abs(R)>.5&&!f.sw&&!f.blink&&(f.blink=Math.sign(R)*f.dir),Math.abs(R)<.25&&!f.sw&&(f.blink=0),g)f.lv=kt(f.lv||0,0,6,t);else{let I=1.5*N(f.v/5,0,1);f.lv=kt(f.lv||0,N(R*1.2,-I,I),4,t)}f.d+=f.lv*t}if(i.id==="city"||o.map){let R=this.stop(f.s,f.dir,n),I=this.yellow&&f.v*f.v/(2*Math.max(R-f.k.L/2-1,.5))>4&&f.v>4;if(R<160&&!I){let L=R-f.k.L/2,D=f.v*f.v/(2*Math.max(L-1,.5));L>.5&&D>1.5&&!(this.yellow&&D>4)&&(x=Math.min(x,-Math.min(8,D*1.05))),R<60&&(L>-3&&(x=Math.min(x,N((L-1-f.v*1)*.4-f.v*.2,-6,1.7))),L<1.2&&L>-3&&(f.v<1.5?(f.v=0,x=0):x=-8))}}f.v=Math.max(0,f.v+x*t),f.brake=kt(f.brake,x<-.6||f.v<.3?1:0,10,t),f.s+=f.v*f.dir*t,f.s<6&&(f.s=6),i.surf(f.s,f.d,a);let v=Math.cos(a.th),E=Math.sin(a.th);if(f.x=a.x+v*f.d,f.z=a.z+E*f.d,f.g.position.set(f.x,a.sy,f.z),f.g.rotation.set(a.g*(f.dir>0?1:-1),-a.th+(f.dir<0?Math.PI:0)-Math.atan2((f.lv||0)*f.dir,Math.max(f.v,4)),-a.bank*f.dir*-1,"YXZ"),f.mat){let R=f.mat.userData.u;R.uHead.value=d?1.6:.5,R.uTail.value=Math.max(R.uTail.value*.8,(d?.5:.12)+f.brake*1.6)}let T=f.s-e.s,y=f.d-e.d,w=Math.hypot(T,y),M=Math.abs(e.v-f.v*f.dir);if(f.g.visible=w<700&&!f.hide,f.hide)continue;(!h||w<h.dist)&&(h={dist:w,rel:M,side:f.dir,x:N(y/4,-1,1),c:f,ds:T,dd:y});let S=E*f.dir,A=-v*f.dir,C=(e.x-f.x)*S+(e.z-f.z)*A;for(let R of[-1,1]){let I=C>0,L=f.k,D=I?L.L/2+.05:-L.L/2-.05,U=R*L.hw;if(u>=this.N)break;if(l.setXYZ(u,f.x+S*D+v*U,a.sy+(I?L.y:L.y+.16),f.z+A*D+E*U),!d)c.setXYZW(u,0,0,0,.1);else if(I){let O=Math.pow(N(C/(w+.01),0,1),6);c.setXYZW(u,2.2*O+.3,2.1*O+.28,1.9*O+.25,.9+O*1.6)}else c.setXYZW(u,.9+f.brake*1.7,.05,.03,.8+f.brake*.5);u++,d&&u<this.N&&Ah.value>.5&&(l.setXYZ(u,l.getX(u-1),a.sy-0-.25,l.getZ(u-1)),c.setXYZW(u,c.getX(u-1)*.32,c.getY(u-1)*.32,c.getZ(u-1)*.32,1.5),u++),f.blink===R&&u<this.N&&(n+f.f*5)%.72<.38&&(l.setXYZ(u,f.x+S*D+v*R*f.dir*(L.hw+.16),a.sy+L.y+(I?.02:.12),f.z+A*D+E*R*f.dir*(L.hw+.16)),c.setXYZW(u,2.6,1.05,.06,d?1.1:.8),u++)}}for(;u<this.N;u++)c.setXYZW(u,0,0,0,.01);return l.needsUpdate=c.needsUpdate=!0,this.near=h,h}slow(t,e,n,i,r){let o=r.c,a=o.median/2+(e+.5)*o.laneW;return this.list.some(l=>l.dir>0&&!l.hide&&Math.abs(l.td-a)<1.8&&l.s>t&&l.s-t<i&&l.v<n)}big(t){for(let e of this.list)if(e.k.truck&&e.dir>0&&!e.hide&&Math.abs(e.s-t.s)<13&&Math.abs(e.d-t.d)<4.6&&Math.abs(e.d-t.d)>2)return e.d>t.d?-1:1;return 0}stop(t,e,n){let r=Math.floor(t/96);for(let o=0;o<4;o++){let a=r+o*e;if(!this.w.isCross(a))continue;let l=a*96+(e>0?28.4:67.6),c=(l-t)*e;if(c<-3)continue;let h=this.w.signal(a,n);return this.yellow=h==="y",h==="g"?999:c}return 999}wave(t,e,n,i,r){let a=[],l=Math.floor(t/96);for(let u=0;u<5&&a.length<3;u++){let d=l+u;if(!this.w.isCross(d))continue;let f=d*96+28.4-r-1-t;f>2&&f<380&&a.push([f,i+d*7.3])}if(!a.length)return n;let c=n,h=0;for(let u of[1,.93,.86,.79,.72,.65]){let d=n*u,f=d>e,p=f?1.5:1,m=Math.abs(d-e)/p,x=(e+d)/2*m,_=0;for(let[g,b]of a){let v=g<x?f?(Math.sqrt(e*e+2*p*g)-e)/p:(e-Math.sqrt(Math.max(0,e*e-2*p*g)))/p:m+(g-x)/Math.max(d,1),E=(b+v)%30;if(E>1.2&&E<16.4)_++;else break}if(_>h&&(h=_,c=d,_===a.length))break}return c}free(t,e,n){let i=this.w.road.map?this.w.road.prof(t.s):this.w.c,r=t.dir*(i.median/2+(e+.5)*i.laneW),o=(a,l,c,h,u)=>{if(Math.abs(l-r)>2.1&&Math.abs((c??l)-r)>2.1)return!0;let d=(a-t.s)*t.dir,f=h-t.v;return d>0?d>u+5+Math.max(0,-f)*3:-d>u+6+Math.max(0,f)*3.5};for(let a of this.list)if(a!==t&&a.dir===t.dir&&!o(a.s,a.d,a.td,a.v,(a.k.L+t.k.L)/2))return!1;return t.me||o(n.s,n.d,n.td,n.v*t.dir,n.halfL+t.k.L/2)}leader(t,e=1.7){let n=null,i=t.td??t.d;for(let r of this.list){if(r.dir<0||r.hide||r.s<t.s)continue;let o=Math.abs(r.d-t.d)<e;if(!o&&Math.abs(r.d-i)>1.6&&Math.abs(r.td-i)>1.6)continue;let a=r.s-t.s-r.k.L/2-t.halfL;if(!(a>180)){if(a<-2){if(o)continue;a=-2}(!n||a<n.g)&&(n={g:a,v:r.v,c:r})}}return n}beside(t,e){return this.list.some(n=>n.dir>0&&!n.hide&&Math.abs(n.d-t.d)>=1.7&&(Math.abs(n.d-e)<2.1||Math.abs(n.td-e)<1.5&&Math.abs(n.td-n.d)>.5)&&Math.abs(n.s-t.s)<n.k.L/2+t.halfL+3)}hit(t){for(let e of this.list)if(!e.hide&&Math.abs(e.s-t.s)<(e.k.L/2+t.halfL)*.96&&Math.abs(e.d-t.d)<(e.k.W/2+t.halfW)*.94)return e;return null}},Ah={value:0},Rh=s=>Ah=s;var Ch=["#2c3a4c","#8d3b34","#d9d4c8","#3f4a3c","#1d1f22","#b98a4e","#5b6b86","#c9c9c6","#6d4a5e","#e2b23c"],Ih=["#20242b","#39424f","#5a5145","#2b2b2b","#6b7a8c","#a59a86"],wp=["#15110f","#1e1612","#3a2a1e","#6d6a66"],Sp=Math.PI*2,Ep=qt;function Tp(s){let t=[],e=(l,c,h,u=0)=>{l=l.index?l.toNonIndexed():l,l.deleteAttribute("uv");let d=l.attributes.position.count,f=new Float32Array(d*2),p=new Float32Array(d*3),m=new ht(c);for(let x=0;x<d;x++)f.set([h,u],x*2),p.set([m.r,m.g,m.b],x*3);l.setAttribute("aP",new Bt(f,2)),l.setAttribute("color",new Bt(p,3)),t.push(l)},n=(l,c,h,u=9)=>{let d=new kn(l.map(([f,p])=>new Q(f,p)),u);return d.scale(c,1,h),d},i=(l,c,h,u,d,f=0)=>{let p=new Kt(c,l,u-h,7,1);return p.translate(d,(h+u)/2,f),p};for(let l of[-1,1]){e(i(.052,.078,.07,.88,l*.085),s?"#2b2728":"#fff",s?0:2,l);let c=new be(.07,7,5);c.scale(.72,.6,1.55),c.translate(l*.085,.045,.035),e(c,"#1b1b1c",0,l);{let u=new bn(.05,.5,3,7),d=u.attributes.position;for(let f=0;f<d.count;f++){let p=.76+.3*N((d.getY(f)+.3)/.6,0,1);d.setX(f,d.getX(f)*p),d.setZ(f,d.getZ(f)*p)}u.translate(0,1.085,0),u.rotateZ(0),u.translate(l*.208,0,0),e(u,"#fff",1,-l*2)}let h=new be(.043,6,5);h.translate(l*.208,.745,.01),e(h,"#c99676",0,-l*2)}e(n(s?[[.24,.52],[.2,.72],[.145,.98],[.15,1.02]]:[[.13,.8],[.165,.88],[.15,1.02]],1.05,.8),"#fff",2),e(n([[.165,.86],[.158,1],[.185,1.22],[.195,1.36],[.13,1.44],[.055,1.47]],1.12,.74,10),"#fff",1),e(i(.045,.045,1.43,1.54,0),"#c99676",0);let r=new be(.1,10,8);r.scale(.88,1.16,1),r.translate(0,1.61,.012),e(r,"#cf9d7d",0);let o=new be(.112,10,8,0,Sp,0,Math.PI*(s?.66:.52));if(o.scale(.94,1.12,1.03),o.rotateX(-.42),o.translate(0,1.625,-.008),e(o,"#fff",3),s){let l=new bn(.07,.14,3,8);l.scale(1.15,1,.55),l.translate(0,1.47,-.085),e(l,"#fff",3)}else{let l=new ee(.27,.36,.12);l.translate(0,1.2,-.19),e(l,"#26292d",4)}return Ne(t)}var Bo=class{constructor(t,e,n=26){this.w=e,this.n=n,this.r=ae(41),this.o={},this.root=new Et,t.add(this.root);let i=this.mat=bt(new mt({vertexColors:!0,roughness:.85,envMapIntensity:.8}),{key:"people",vHead:"attribute vec2 aP; attribute vec4 iA; attribute vec3 iT,iL,iH;",vert:"{ float ph=iA.x, am=iA.y; float g=aP.y; if(g!=0.){ float arm=step(1.5,abs(g)); float s=sin(ph)*(g>0.?1.:-1.)*am*mix(.52,.42,arm); float py=mix(.88,1.36,arm); float y=transformed.y-py; float knee=(1.-arm)*max(0.,-cos(ph)*(g>0.?1.:-1.))*am*smoothstep(-.35,-.8,y)*.32; float a=s; float c=cos(a),q=sin(a); float z=transformed.z; transformed.y=py+y*c+z*q; transformed.z=z*c-y*q-knee; } transformed.y+=abs(cos(ph))*.022*am; vec3 k=aP.x<.5?vec3(1.):aP.x<1.5?iT:aP.x<2.5?iL:aP.x<3.5?iH:(iA.z>.5?vec3(1.):vec3(0.)); if(aP.x>3.5&&iA.z<.5) transformed=vec3(0.,1.2,0.); vColor.rgb*=k; }"});this.sets=[0,1].map(r=>{let o=Tp(r),a=new on(o,i,n/2);a.castShadow=!0,a.frustumCulled=!1;for(let[l,c]of[["iA",4],["iT",3],["iL",3],["iH",3]])o.setAttribute(l,new je(new Float32Array(n/2*c),c));return o.attributes.iA.setUsage(El),this.root.add(a),a}),this.list=[],this.m=new Ep,this.q=new dn,this.e=new Ve(0,0,0,"YXZ"),this.p=new k,this.s1=new k;for(let r=0;r<n;r++){let o=this.sets[r%2],a=r>>1,l=this.r,c=new ht,h=o.geometry;h.attributes.iT.setXYZ(a,...c.set(l.pick(Ch)).toArray()),h.attributes.iL.setXYZ(a,...c.set(r%2?l.pick(Ih.concat(Ch.slice(0,5))):l.pick(Ih)).toArray()),h.attributes.iH.setXYZ(a,...c.set(l.pick(wp)).toArray()),this.list.push({m:o,j:a,s:0,d:0,on:!1,h:.93+l()*.14-(r%2?.05:0),ph:l()*6,v:1.1+l()*.45,bag:l()<.45?1:0,gap:0})}}get city(){return this.w.id==="city"}reset(t,e){this.wea=e;for(let n of this.list)n.on=!1,n.gap=0;this.last=t.s;for(let n=0;n<this.list.length;n++)this.spawn(this.list[n],t,1)}prof(t){let e=this.w.road;return e.map?e.prof(t):this.w.c}ok(t){let e=this.w.road;return t>10&&this.prof(t).kind!=="highway"&&(e.map?this.prof(t).kind==="city":this.w.id==="city")&&!e.zone(t,"tunnel")&&!(e.map&&e.clear(Math.floor(t/96)))}spawn(t,e,n){let i=this.r,r=this.w.road;t.on=!1,t.gap=.4+i();let o=e.s+(n?12+i()*150:95+i()*75);if(!this.ok(o))return;let a=Math.floor(o/96),l=i()<.62?1:-1;if(t.busy=0,this.w.isCross(a)&&i()<.7){t.cross=a,t.s=a*96+33.4+i()*2.2,t.side=l,t.d=l*(this.E(t.s)+.7+i()*1.4),t.go=0,t.vs=0,t.on=!0;return}r.map&&r.side(a,l)!=="b"&&i()<.6||this.w.isCross(a)&&o%96>30&&o%96<66||(t.cross=null,t.s=o,t.side=l,t.off=1.9+i()*2.1,t.vs=(i()<.5?-1:1)*t.v,t.on=!0,t.d=l*(this.E(o)+t.off))}E(t){let e=this.w.road;return e.map?e.edge(t):e.half+this.w.c.shoulder}update(t,e,n){let i=this.w,r=this.city||i.road.map&&this.ok(e.s+60);if(this.root.visible=r,!r)return;let o=0;for(let a of this.list){(!a.on||a.s<e.s-26||a.s>e.s+190)&&(a.gap-=t,a.gap<=0&&this.spawn(a,e));let l=0,c=0;if(a.on){if(a.cross!==null&&a.cross!==void 0){let f=i.signal(a.cross,n)==="r",p=this.E(a.s),m=N((2*p+2)/10.2,1.3,2.05);!a.go&&f&&a.was===!1&&(a.go=-a.side),a.was=f,a.go&&(c=m,a.d+=a.go*m*t,Math.abs(a.d)>p+1.6&&Math.sign(a.d)===a.go&&(a.side=a.go,a.go=0,a.cross=null,a.off=1.7+a.v*.6,a.vs=(a.ph%1>.5?1:-1)*a.v)),l=a.go?a.go*Math.PI/2:-a.side*Math.PI/2}else{let f=(a.s%96+96)%96,p=Math.floor(a.s/96);i.isCross(p)&&(f>29&&a.vs>0&&f<40||f<67&&a.vs<0&&f>56)&&(a.vs=-a.vs),c=a.v,a.s+=a.vs*t,a.d=kt(a.d,a.side*(this.E(a.s)+a.off),1.5,t),l=a.vs>0?0:Math.PI,this.ok(a.s)||(a.on=!1)}a.go&&Math.abs(a.s-e.s)<9&&Math.abs(a.d-e.d)<2.6&&e.v>.6&&(a.d+=a.go*2.5*t)}if(a.am=kt(a.am||0,c>0?1:0,6,t),a.ph+=t*(2.6+c*2.5)*(c>0?1:0),a.m.geometry.attributes.iA.setXYZW(a.j,a.ph,a.am,a.bag,0),!a.on){this.m.makeScale(0,0,0),a.m.setMatrixAt(a.j,this.m);continue}o++;let u=i.surf(a.s,a.d,this.o),d=a.yaw===void 0?l:a.yaw+Math.atan2(Math.sin(l-a.yaw),Math.cos(l-a.yaw))*Math.min(1,t*7);a.yaw=d,this.e.set(0,Math.PI-u.th-d,0),this.q.setFromEuler(this.e),this.p.set(u.x+Math.cos(u.th)*a.d,u.sy+(Math.abs(a.d)>this.E(a.s)?.02:0),u.z+Math.sin(u.th)*a.d),this.s1.setScalar(a.h),this.m.compose(this.p,this.q,this.s1),a.m.setMatrixAt(a.j,this.m)}for(let a of this.sets)a.instanceMatrix.needsUpdate=!0,a.geometry.attributes.iA.needsUpdate=!0;this.near=o}};var Ap=new ht(1.25,.86,.98),Oo=class{constructor(t){let n=ae(8),i=new Float32Array(1500*6),r=new Float32Array(1500*2);for(let c=0;c<1500;c++){let h=n(),u=n(),d=n();i.set([h,u,d,h,u,d],c*6),r.set([0,1],c*2)}let o=new xt;o.setAttribute("position",new Bt(i,3)),o.setAttribute("aE",new Bt(r,1)),this.u={off:{value:new k},vel:{value:new k},cam:{value:new k},box:{value:new k(34,16,34)},col:{value:new ht},a:{value:.35},inn:{value:1.6}},this.rain=new Ln(o,new Ce({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:"attribute float aE; uniform vec3 off,vel,cam,box; uniform float inn; varying float vA; void main(){ vec3 p=mod(position*box-off,box)-box*.5; p+=vel*aE*.028; float r=length(p.xz); vA=(1.-aE*.8)*smoothstep(17.,9.,r)*smoothstep(inn*.8,inn*1.6,r); gl_Position=projectionMatrix*viewMatrix*vec4(p+cam,1.); }",fragmentShader:`uniform vec3 col; uniform float a; varying float vA; void main(){ gl_FragColor=vec4(col,a*vA);
#include <colorspace_fragment>
}`})),this.rain.frustumCulled=!1,this.rain.renderOrder=7;let a=new xt,l=new Float32Array(1400*3);for(let c=0;c<l.length;c++)l[c]=n();a.setAttribute("position",new Bt(l,3)),this.snow=new mn(a,new Ce({uniforms:{...this.u,k:{value:600},big:{value:1},t:Rt.uTime},transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 off,cam,box; uniform float k,t,inn,big; varying float vA; void main(){ vec3 p=mod(position*box-off+vec3(sin(t+position.y*30.)*.4,0.,cos(t*.8+position.x*30.)*.4),box)-box*.5; float r=length(p.xz); vA=smoothstep(17.,8.,r)*smoothstep(inn*.8,inn*1.6,r); vec4 m=viewMatrix*vec4(p+cam,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(k*big*.035/max(-m.z,.3),1.2,14.); }",fragmentShader:`uniform vec3 col; varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(col,smoothstep(.5,.15,d)*vA*.9);
#include <colorspace_fragment>
}`})),this.snow.frustumCulled=!1,this.snow.renderOrder=7,t.add(this.rain,this.snow),this.rain.visible=this.snow.visible=!1}update(t,e,n,i,r,o){if(this.rain.visible=i==="rain"&&!o,this.snow.visible=(i==="snow"||i==="petal")&&!o,i==="clear")return;let a=i==="petal";this.snow.geometry.setDrawRange(0,a?190:1400);let l=i==="rain"?13:a?.7:1.6,c=this.u,h=c.box.value;c.cam.value.copy(e),this.fall=((this.fall||0)-l*t)%h.y,c.off.value.set(e.x%h.x,e.y%h.y-this.fall,e.z%h.z),c.vel.value.set(-n.x,-l,-n.z),c.col.value.setScalar(z(.32,.8,r)),a&&c.col.value.multiply(Ap),this.snow.material.uniforms.big.value=a?1.5:1,c.a.value=z(.2,.34,r)}};function Ph(s){let t=nr(s.body),e=s.body,n=s.skin,i=R=>({n:t.zN,t:t.zT,f:t.zf,r:t.zr})[R[0]]+parseFloat(R.slice(1)),r=t.gz0+.03,o=i(n.ws)+.03,a=[],l=[],c=[],h=26,u=16,d=t.w(t.gz0)*(e.shoulder||.93)*(e.gb||.95)-.05,f=e.roofW/2-.03,p=(R,I)=>{let L=9,D=0;for(let U=0;U<=40;U++){let O=Un(t,R,U/40),F=Math.abs(O[0]-I);F<L&&(L=F,D=O[1])}return D};for(let R=0;R<=u;R++){let I=R/u,L=z(r,o,I),D=0;for(let U=0;U<=h;U++){let O=(U/h-.5)*2,F=O*z(d,f,I);a.push(F,p(L,Math.abs(F))-.012,L+0),l.push(F,I)}}for(let R=0;R<u;R++)for(let I=0;I<h;I++){let L=R*(h+1)+I,D=L+h+1;c.push(L,L+1,D,L+1,D+1,D)}let m=new k(0,p(r,0),r),x=new k(0,p(o,0),o),_=m.distanceTo(x);for(let R=1;R<l.length;R+=2)l[R]*=_;let g=new xt;g.setAttribute("position",new lt(a,3)),g.setAttribute("uv",new lt(l,2)),g.setIndex(c),g.computeVertexNormals();let b=-(s.cab.ex??.36),v=Math.min(.62,_*.86),E={uTime:Rt.uTime,wet:{value:0},spd:{value:0},wp:{value:0},wpDir:{value:1},L:{value:v},P1:{value:new Q(b+.3,-.035)},P2:{value:new Q(b+.3+.62,-.035)},sky:{value:new ht(.7,.8,.9)},gnd:{value:new ht(.1,.1,.1)},lamp:{value:new ht(0,0,0)},since:{value:new Q(9,9)},snow:{value:0},tun:Rt.uTunIn,glare:{value:0}},T=new ot(g,new Ce({uniforms:E,transparent:!0,depthWrite:!1,side:Qt,vertexShader:"varying vec2 vU; varying vec3 vN,vV; void main(){ vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-p.xyz; gl_Position=projectionMatrix*p; }",fragmentShader:`varying vec2 vU; varying vec3 vN,vV; uniform float uTime,wet,spd,wp,wpDir,L,snow,tun,glare; uniform vec2 P1,P2,since; uniform vec3 sky,gnd,lamp;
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
    }`}));T.renderOrder=8,T.frustumCulled=!1;let y=new Et;y.add(T);let w=bt(new mt({color:789517,roughness:.6}),{near:1,key:"wiper"}),M=new Et,S=x.clone().sub(m).normalize(),A=new k(1,0,0).cross(S).normalize();A.y<0&&A.negate(),M.matrixAutoUpdate=!1,M.matrix.makeBasis(new k(1,0,0),S,new k(1,0,0).cross(S)).setPosition(m.clone().addScaledVector(A,.03)),y.add(M);let C=[E.P1.value,E.P2.value].map(R=>{let I=new Et,L=new ee(v*.94,.012,.012).translate(-v*.53,0,0),D=new ee(v*.5,.018,.014).translate(-v*.25,.006,.006);return I.add(new ot(L,w),new ot(D,w)),I.position.set(R.x,R.y,0),M.add(I),I});if(s.skin.open){let R=new ot(g,new mt({color:10070704,transparent:!0,opacity:.035,roughness:.05,side:Qt,depthWrite:!1}));R.renderOrder=4,y.add(R)}return y.userData={u:E,W:C,t:0,len:v},y}function Lh(s,t,e,n,i,r,o){let a=s.userData,l=a.u,c=e==="rain"?1:e==="snow"?.8:0;l.wet.value=c,l.snow.value=e==="snow"?1:0,l.spd.value=n;let h=c>0;if(a.W.forEach(u=>u.visible=!0),h){let u=e==="snow"?1.8:z(.9,.15,N(n/30,0,1)),d=.62,f=d*2+u;a.t+=t,a.t>f&&(a.t-=f,o&&o());let p=a.t,m=l.wp.value;p<d?(l.wp.value=.5-.5*Math.cos(Math.PI*p/d),l.wpDir.value=1,l.since.value.x=u*0+0,l.since.value.x=f-d):p<d*2?(l.wp.value=.5+.5*Math.cos(Math.PI*(p-d)/d),l.wpDir.value=-1,l.since.value.x=0):(l.wp.value=0,l.wpDir.value=1,l.since.value.x=p-d*2)}else l.wp.value=0;for(let u of a.W)u.rotation.z=-l.wp.value*2.45-.03;l.sky.value.copy(r.u.hor.value).multiplyScalar(i>.8?1.4:.95),l.gnd.value.copy(r.u.gnd.value).lerp(r.u.hor.value,.35).multiplyScalar(.8),l.lamp.value.setRGB(1,.75,.45).multiplyScalar(i>.5?.9:0)}function kh(){let s=new Et,t=[[0,0],[.027,0],[.0275,.003],[.037,.088],[.0385,.09],[.0385,.093],[.0365,.093]].map(o=>new Q(...o)),e=new ot(new kn(t,36),bt(new mt({color:"#d9d2c3",roughness:.8,side:Qt,envMapIntensity:.6}),{cabin:1,key:"cup"})),n=new ot(new Kt(.0352,.0312,.04,36,1,!0).translate(0,.05,0),bt(new mt({color:"#a5673a",roughness:.9,envMapIntensity:.5}),{cabin:1,key:"cup"}));e.castShadow=!0;let i=new ot(new Fs(.0345,32).rotateX(-Math.PI/2),bt(new mt({color:"#3a1c0c",roughness:.12,envMapIntensity:1}),{cabin:1,key:"cup"}));i.position.y=.08;let r=new ot(new Kt(.046,.048,.006,32),bt(new mt({color:"#151515",roughness:1}),{cabin:1,key:"cup"}));return s.add(e,n,i,r),s.userData={liq:i,fill:1,tx:0,tz:0,vx:0,vz:0},s}function Dh(s,t,e,n){let i=s.userData,r=3,o=t/r,a=0;for(let d=0;d<r;d++)i.vx+=((-n/9.81-i.tx)*17*17-2*.13*17*i.vx)*o,i.vz+=((e/9.81-i.tz)*17*17-2*.13*17*i.vz)*o,i.tx+=i.vx*o,i.tz+=i.vz*o;let l=Math.hypot(i.tx,i.tz),c=.5+(1-i.fill)*2.3;l>c&&(a=(l-c)*t*.95,i.fill=Math.max(0,i.fill-a));let h=Math.min(1,.9/Math.max(l,.01));i.liq.rotation.set(Math.atan(i.tz*h),0,-Math.atan(i.tx*h),"XZY"),i.liq.position.y=.012+.071*i.fill;let u=.0268+.0082*i.fill;return i.liq.scale.setScalar(u/.0345*.98),a}var Dl=(s,t,e,n,i)=>{let r=e[0]-t[0],o=e[1]-t[1],a=e[2]-t[2],l=s[0]-t[0],c=s[1]-t[1],h=s[2]-t[2],u=N((l*r+c*o+h*a)/(r*r+o*o+a*a),0,1);return Math.hypot(l-r*u,c-o*u,h-a*u)-z(n,i,u)},cs=(s,t,e)=>{let n=N(.5+.5*(t-s)/e,0,1);return z(t,s,n)-e*n*(1-n)};function Rp(s){let t=[[.031,.01,.98],[.0105,.0104,1.03],[-.0105,.01,1],[-.0305,.0088,.9]],e=t.map(([r,o,a])=>{let l=s+o;return[[[l+.013,r*.92,.016],[l+.006,r,-s*.9-.004],o*1.18,o*1.12],[[l+.006,r,-s*.9-.004],[.004,r*1.02-.001,-(s+o*.9)*a],o*1.1,o],[[.004,r*1.02-.001,-(s+o*.9)*a],[-(s+o*.45),r*1.02-.002,-s*.55],o,o*.84]]}),n=[[[s+.0225,.026,.022],[s+.026,-.027,.026],.0165,.0168],[[s+.022,.012,.031],[s+.032,-.036,.044],.015,.019],[[s+.026,-.03,.036],[s+.043,-.056,.088],.0195,.0212],[[s+.037,-.02,.034],[s+.049,-.056,.092],.0165,.0215],[[s+.046,-.056,.088],[s+.062,-.078,.15],.0235,.027]],i=[[[s+.022,-.014,.041],[s+.004,.014,.036],.0145,.0125],[[s+.004,.014,.036],[-.003,.043,s+.0095],.0125,.0098]];return r=>{let o=9;for(let c of n)o=cs(o,Dl(r,...c),.012);let a=9;for(let c of e){let h=9;for(let u of c)h=cs(h,Dl(r,...u),.004);a=cs(a,h,.0022)}o=cs(o,a,.0065);let l=9;for(let c of i)l=cs(l,Dl(r,...c),.006);return cs(o,l,.006)}}function Cp(s,t,e,n){let i=[0,1,2].map(p=>Math.ceil((e[p]-t[p])/n)+1),[r,o,a]=i,l=new Float32Array(r*o*a),c=new Int32Array(r*o*a).fill(-1),h=(p,m,x)=>(x*o+m)*r+p,u=[],d=[];for(let p=0;p<a;p++)for(let m=0;m<o;m++)for(let x=0;x<r;x++)l[h(x,m,p)]=s([t[0]+x*n,t[1]+m*n,t[2]+p*n]);for(let p=0;p<a-1;p++)for(let m=0;m<o-1;m++)for(let x=0;x<r-1;x++){let _=0,g=0,b=0,v=0,E=[];for(let y=0;y<8;y++)E.push(l[h(x+(y&1),m+(y>>1&1),p+(y>>2))]);let T=0;for(let y of E)y<0&&T++;if(!(!T||T===8)){for(let[y,w]of Ip){let M=E[y],S=E[w];if(M<0==S<0)continue;let A=M/(M-S);g+=z(y&1,w&1,A),b+=z(y>>1&1,w>>1&1,A),v+=z(y>>2,w>>2,A),_++}c[h(x,m,p)]=u.length/3,u.push(t[0]+(x+g/_)*n,t[1]+(m+b/_)*n,t[2]+(p+v/_)*n)}}for(let p=1;p<a-1;p++)for(let m=1;m<o-1;m++)for(let x=1;x<r-1;x++){let _=l[h(x,m,p)];for(let[g,b,v]of[[[1,0,0],[0,1,0],[0,0,1]],[[0,1,0],[0,0,1],[1,0,0]],[[0,0,1],[1,0,0],[0,1,0]]]){let E=l[h(x+g[0],m+g[1],p+g[2])];if(_<0==E<0)continue;let T=(A,C)=>c[h(x-b[0]*A-v[0]*C,m-b[1]*A-v[1]*C,p-b[2]*A-v[2]*C)],y=T(0,0),w=T(1,0),M=T(1,1),S=T(0,1);y<0||w<0||M<0||S<0||(_<0?d.push(y,w,M,y,M,S):d.push(y,M,w,y,S,M))}}let f=new xt;return f.setAttribute("position",new lt(u,3)),f.setIndex(d),f.computeVertexNormals(),f}var Ip=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],Fl={};function Pp(s){let t=s.toFixed(4);if(Fl[t])return Fl[t];let e=Rp(s),n=Cp(e,[-.045,-.12,-.05],[.12,.07,.146],.0036);n.deleteAttribute("uv");let i=n.attributes.position,r=new Float32Array(i.count*3);for(let o=0;o<i.count;o++){let a=i.getX(o),l=i.getY(o),c=i.getZ(o),h=Math.exp(-Math.pow((a-s-.024)/.012,2)-Math.pow((c-.004)/.016,2))*.6+Math.exp(-Math.pow((c+s+.012)/.01,2))*.35,u=Math.abs(Math.sin((l+.0205)/.0205*Math.PI));r.set([.47+h*.05,.265-h*.05,.175-h*.04].map(d=>d*z(1,.92,(1-u)*(c<.01?1:0))),o*3)}return n.setAttribute("color",new Bt(r,3)),Fl[t]=n}function Fh(s){let t=bt(new ei({vertexColors:!0,roughness:.6,sheen:.12,sheenColor:new ht(.9,.35,.22),sheenRoughness:.5,envMapIntensity:.4}),{cabin:1,key:"skin",normal:"vec3 q=vWp*0.+vHp*900.; normal=normalize(normal+(vec3(ns(q.xy),ns(q.yz),ns(q.zx))-.5)*.10);",vHead:"varying vec3 vHp;",vert:"vHp=position;",fHead:"varying vec3 vHp;"}),e=bt(new mt({color:s.sleeve,roughness:.95,envMapIntensity:.35,normalMap:s.cloth,normalScale:new Q(.6,.6),side:Qt}),{cabin:1,key:"sleeve"}),n=Pp(s.grip),i=[];for(let r of[-1,1]){let o=new Et,a=new ot(n,t);a.castShadow=a.receiveShadow=!0,o.add(a),r<0&&(a.scale.x=-1);let l=22,c=20,h=[],u=[],d=[];for(let m=0;m<=l;m++){let x=m/l,_=z(.034,.062,Math.pow(x,.8))+(m===0?-.004:0)+(m>0&&m<3?.002:0);for(let g=0;g<=c;g++){let b=g/c*Math.PI*2,v=1+.045*Math.sin(x*34+Math.sin(b*2)*1.7)*Math.exp(-x*2.2)+.03*Math.sin(x*13+b*3);h.push(Math.cos(b)*_*v*1.08,Math.sin(b)*_*v,x*.36-.012),d.push(g/c*3,x*5)}}for(let m=0;m<l;m++)for(let x=0;x<c;x++){let _=m*(c+1)+x;u.push(_,_+1,_+c+1,_+1,_+c+2,_+c+1)}let f=new xt;f.setAttribute("position",new lt(h,3)),f.setAttribute("uv",new lt(d,2)),f.setIndex(u),f.computeVertexNormals();let p=new ot(f,e);p.castShadow=p.receiveShadow=!0;{let m=new ot(new be(.0385,20,14),e);m.position.z=.012,m.scale.set(1.02,.96,1),m.castShadow=m.receiveShadow=!0,p.add(m)}i.push({s:r,h:o,sl:p,wrist:new k(r*(s.grip+.0555),-.0705,.127)})}return i}var Ho=Math.PI*.75,rr=Math.PI*2.25,Uh=(s,t)=>z(Ho,rr,N(s/t,0,1.02));function Nh(s,t,e,n,i){let r=i.ink||"#e9ebe8",o=i.red||"#e2412c";s.save(),s.translate(t,e);let a=s.createRadialGradient(0,0,n*.2,0,0,n);a.addColorStop(0,i.bg1||"#191b1d"),a.addColorStop(1,i.bg||"#0b0c0d"),s.fillStyle=a,s.beginPath(),s.arc(0,0,n,0,$t),s.fill(),i.ring&&(s.strokeStyle=i.ring,s.lineWidth=n*.02,s.beginPath(),s.arc(0,0,n*.6,0,$t),s.stroke());let l=i.major,c=i.minor||5;for(let h=0;h<=l*c;h++){let u=h/(l*c),d=z(Ho,rr,u),f=h%c===0,p=i.redFrom&&u*i.max>=i.redFrom-1e-6;s.strokeStyle=p?o:r,s.globalAlpha=f?1:.6,s.lineWidth=n*(f?.022:.01);let m=Math.cos(d),x=Math.sin(d),_=f?i.tick||.8:.86;s.beginPath(),s.moveTo(m*n*.93,x*n*.93),s.lineTo(m*n*_,x*n*_),s.stroke()}s.globalAlpha=1,i.redFrom&&(s.strokeStyle=o,s.lineWidth=n*.03,s.beginPath(),s.arc(0,0,n*.935,z(Ho,rr,i.redFrom/i.max),rr),s.stroke()),s.fillStyle=r,s.textAlign="center",s.textBaseline="middle",s.font=`${i.weight||600} ${n*(i.fs||.17)}px ${ue}`;for(let h=0;h<=l;h++){if(i.skip&&h%i.skip)continue;let u=z(Ho,rr,h/l),d=(i.tick||.8)-.155;s.fillText(Math.round(i.max/l*h/(i.div||1)),Math.cos(u)*n*d,Math.sin(u)*n*d)}i.label&&(s.font=`500 ${n*.1}px ${ue}`,s.globalAlpha=.75,s.fillText(i.label,0,n*(i.ly??.42)),s.globalAlpha=1),s.restore()}var Ft=(s,t,e,n,i,r=600,o="center")=>{s.font=`${r} ${i}px ${ue}`,s.textAlign=o,s.textBaseline="middle",s.fillText(t,e,n)};var or=(s,t,e,n,i,r)=>{s.beginPath(),s.roundRect?s.roundRect(t,e,n,i,r):s.rect(t,e,n,i)};function zh(s,t,e,n,i,r,o=.5,a=.86,l=.55){let c=n.path;!c||c.length<2||(s.save(),s.beginPath(),c.forEach((h,u)=>{let d=t*o+h[0]*l*e/260,f=e*a-h[1]*l*e/260;u?s.lineTo(d,f):s.moveTo(d,f)}),s.lineJoin=s.lineCap="round",s.lineWidth=r*1.8,s.strokeStyle="rgba(255,255,255,.14)",s.stroke(),s.lineWidth=r,s.strokeStyle=i,s.stroke(),s.restore())}var sr=(s,t,e,n,i)=>{i&&(s.fillStyle="#d02a22",s.beginPath(),s.arc(t,e,n,0,$t),s.fill(),s.fillStyle="#fff",s.beginPath(),s.arc(t,e,n*.76,0,$t),s.fill(),s.fillStyle="#111",Ft(s,i,t,e+n*.05,n*(i>99?.72:.9),800))},li=(s,t,e,n,i)=>{if(!(!i.blink||!i.blinkOn)){s.fillStyle="#41e07a";for(let r of[-1,1])if(i.blink===r||i.blink===2){let o=r<0?t*.06:t*.94;s.beginPath(),s.moveTo(o+r*n,e),s.lineTo(o,e-n),s.lineTo(o,e-n*.45),s.lineTo(o-r*n,e-n*.45),s.lineTo(o-r*n,e+n*.45),s.lineTo(o,e+n*.45),s.lineTo(o,e+n),s.fill()}}},Vo={comet(s,t,e,n){s.fillStyle="#05090a",s.fillRect(0,0,t,e);let i=N(n.kwF,-.35,1),r=t*.5,o=u=>e*(.86-.12*Math.sin(u*Math.PI)),a=u=>t*(.12+.76*u);s.lineCap="round",s.strokeStyle="rgba(255,255,255,.12)",s.lineWidth=5,s.beginPath();for(let u=0;u<=40;u++)s.lineTo(a(u/40),o(u/40));s.stroke();let l=.26,c=l+i*(1-l),h=26;for(let u=0;u<h;u++){let d=z(l,c,u/h),f=z(l,c,(u+1)/h);s.strokeStyle=i>=0?`rgba(255,${130-u*2},${80-u},${.15+.85*u/h})`:`rgba(110,235,190,${.2+.8*u/h})`,s.lineWidth=3+7*u/h,s.beginPath(),s.moveTo(a(d),o(d)),s.lineTo(a(f),o(f)),s.stroke()}s.fillStyle="#fff",s.beginPath(),s.arc(a(c),o(c),8,0,$t),s.fill(),s.fillStyle="#f4f6f4",Ft(s,n.spd,r,e*.42,e*.46,600),s.fillStyle="rgba(255,255,255,.55)",Ft(s,"km/h",r,e*.68,e*.075,500),s.fillStyle="#ff8a5c",Ft(s,n.gear,t*.24,e*.42,e*.17,700),s.fillStyle="rgba(255,255,255,.7)",Ft(s,`${n.soc}%`,t*.76,e*.36,e*.105,600),Ft(s,`${n.range} km`,t*.76,e*.5,e*.075,500),sr(s,t*.88,e*.42,e*.085,n.limit),li(s,t,e*.13,15,n)},wideDial(s,t,e,n){s.fillStyle="#0a0b0a",s.fillRect(0,0,t,e);let i=t/2,r=e*.6,o=e*.5,a=28,l=N(n.rpm/n.red,0,1.08);for(let c=0;c<a;c++){let h=c/(a-1),u=Math.PI*(1+h),d=h<=l,f=h>.86;s.save(),s.translate(i,r+26),s.rotate(u),s.fillStyle=d?f?"#ff4b2e":"#e9efb0":"rgba(255,255,255,.10)",s.fillRect(o*1.02,-5,40,10),s.restore()}s.fillStyle="#f2f4e6",Ft(s,n.spd,i,r-4,e*.38,700),Ft(s,n.gear,i,r+e*.27,e*.14,700),s.fillStyle="rgba(255,255,255,.6)",Ft(s,"\uD130\uBCF4",t*.15,e*.3,e*.085,500),Ft(s,"\uC55E\uB4A4 \uD798",t*.85,e*.3,e*.085,500),s.fillStyle="rgba(255,255,255,.12)",s.fillRect(t*.07,e*.42,t*.16,14),s.fillRect(t*.77,e*.42,t*.16,14),s.fillStyle="#cfe36a",s.fillRect(t*.07,e*.42,t*.16*N(n.boost,0,1),14),s.fillRect(t*.77,e*.42,t*.16*N(n.split,0,1),14),s.fillStyle="#f2f4e6",Ft(s,`${(n.boost*1.4).toFixed(1)}`,t*.15,e*.6,e*.13,600),Ft(s,`${Math.round((1-n.split)*100)}:${Math.round(n.split*100)}`,t*.85,e*.6,e*.13,600),sr(s,t*.27,e*.82,e*.075,n.limit),li(s,t,e*.13,15,n)},calm(s,t,e,n){s.fillStyle="#10181a",s.fillRect(0,0,t,e),s.fillStyle="#f0f2ec",Ft(s,n.spd,t*.24,e*.5,e*.5,600),s.fillStyle="rgba(240,242,236,.6)",Ft(s,"km/h",t*.24,e*.82,e*.09,500),zh(s,t,e,n,"#9fc79a",9,.56,.82,.5),s.fillStyle="#f0f2ec",s.beginPath(),s.moveTo(t*.56,e*.72),s.lineTo(t*.56+11,e*.86),s.lineTo(t*.56-11,e*.86),s.fill(),s.fillStyle="rgba(240,242,236,.85)",Ft(s,n.gear,t*.84,e*.36,e*.2,600),Ft(s,`${n.range} km`,t*.84,e*.62,e*.1,500),sr(s,t*.42,e*.24,e*.1,n.limit),li(s,t,e*.12,15,n)},tiger(s,t,e,n){s.fillStyle="#080706",s.fillRect(0,0,t,e);let i=34,r=N(n.rpm/n.red,0,1.06);for(let o=0;o<i;o++){let a=o/(i-1),l=t*(.05+.9*a),c=e*(.18+.26*a*a),h=a<=r;s.fillStyle=h?a>.88?"#ff2f1c":a>.7?"#ffb01f":"#f08a12":"rgba(240,138,18,.13)",s.beginPath(),s.moveTo(l,e*.06),s.lineTo(l+16,e*.06),s.lineTo(l+4,e*.06+c),s.lineTo(l-6,e*.06+c),s.fill()}r>.96&&n.blinkFast&&(s.fillStyle="rgba(255,60,30,.35)",s.fillRect(0,0,t,e)),s.fillStyle="#fff3df",Ft(s,n.gear,t*.5,e*.72,e*.46,800),Ft(s,n.spd,t*.2,e*.74,e*.3,700),s.fillStyle="rgba(255,243,223,.55)",Ft(s,"km/h",t*.335,e*.8,e*.09,500),s.fillStyle="#fff3df",Ft(s,(n.rpm/1e3).toFixed(1),t*.77,e*.74,e*.24,700),s.fillStyle="rgba(255,243,223,.55)",Ft(s,"\xD71000",t*.885,e*.78,e*.09,500),li(s,t,e*.55,14,n)},flame(s,t,e,n){s.fillStyle="#070812",s.fillRect(0,0,t,e);let i=N(n.kwF,0,1),r=t/2,o=e*.6,a=n.t;for(let l=3;l>=0;l--){let c=e*(.26+.1*l)*(.7+i*.55);s.fillStyle=["#e8ffd0","#8dffb8","#2f8dff","#2433d6"][l],s.globalAlpha=[.95,.7,.55,.45][l]*(.35+.65*i),s.beginPath();for(let h=0;h<=40;h++){let u=h/40*$t,d=Math.max(0,-Math.sin(u)),f=Math.sin(u*5+a*9+l)*.12+Math.sin(u*9-a*13+l*2)*.07,p=c*(.78+d*(.5+f*2));s.lineTo(r+Math.cos(u)*p*.8,o+Math.sin(u)*p*.78)}s.fill()}s.globalAlpha=1,s.fillStyle="#05060c",s.beginPath(),s.arc(r,o,e*.27,0,$t),s.fill(),s.fillStyle="#fff",Ft(s,n.spd,r,o,e*.3,800),s.fillStyle="#c8ff3e",Ft(s,n.gear,t*.2,e*.5,e*.34,800),s.fillStyle="rgba(255,255,255,.6)",Ft(s,"\uD749\uB0B4 \uBCC0\uC18D",t*.2,e*.78,e*.085,500),s.fillStyle="#fff",Ft(s,`${Math.round(n.rpm/100)*100}`,t*.8,e*.46,e*.17,700),s.fillStyle="rgba(255,255,255,.6)",Ft(s,"rpm(\uAC00\uC9DC)",t*.8,e*.65,e*.085,500),li(s,t,e*.13,15,n)},wave(s,t,e,n){s.fillStyle="#0a1a1c",s.fillRect(0,0,t,e);let i=N(Math.abs(n.kwF),0,1);for(let r=0;r<4;r++){s.strokeStyle=n.kwF>=0?`rgba(180,235,220,${.75-r*.17})`:`rgba(140,255,170,${.75-r*.17})`,s.lineWidth=4-r*.7,s.beginPath();for(let o=0;o<=60;o++){let a=o/60;s.lineTo(a*t,e*.76+Math.sin(a*9+n.t*(1.2+r*.2)+r)*e*(.02+i*.13)*Math.sin(a*Math.PI)+r*5)}s.stroke()}s.fillStyle="#effaf4",Ft(s,n.spd,t*.5,e*.38,e*.48,500),s.fillStyle="rgba(239,250,244,.6)",Ft(s,"km/h",t*.655,e*.5,e*.08,500,"left"),s.fillStyle="#effaf4",Ft(s,n.gear,t*.2,e*.36,e*.15,600),Ft(s,`${n.soc}%`,t*.84,e*.3,e*.11,500),sr(s,t*.32,e*.36,e*.085,n.limit),li(s,t,e*.12,14,n)},lcd(s,t,e,n){s.fillStyle=n.lcdBg||"#0a0b0c",s.fillRect(0,0,t,e),s.fillStyle=n.lcdInk||"#f0ece2",Ft(s,n.gear,t*.5,e*.27,e*.36,700),Ft(s,n.spd,t*.5,e*.62,e*.24,600),s.globalAlpha=.6,Ft(s,`${n.odo} km`,t*.5,e*.86,e*.115,500),s.globalAlpha=1,li(s,t,e*.14,15,n)},strip(s,t,e,n){s.clearRect(0,0,t,e),s.fillStyle="#0b0e0f",s.fillRect(0,0,t,e),s.fillStyle="#f3f6f4",Ft(s,n.spd,t*.255,e*.52,e*.74,500),s.fillStyle="rgba(243,246,244,.5)",Ft(s,n.gear,t*.17,e*.52,e*.42,500),Ft(s,`${n.soc}%`,t*.345,e*.54,e*.36,500),s.fillStyle="rgba(255,255,255,.16)",s.fillRect(t*.42,e*.48,t*.34,4);let i=n.kwF;s.fillStyle=i>=0?"#f3f6f4":"#7ddf9a",s.fillRect(t*.505,e*.44,t*.25*N(i,-.34,1),8),n.limit&&sr(s,t*.81,e*.5,e*.32,n.limit),li(s,t,e*.5,15,n)}};function Ul(s,t,e,n,i={}){let r=t*(i.cx||.5),o=e*(i.cy||.78),a=e/(i.far||62),l=u=>{let d=1/(1+Math.max(-12,u[1])*.0135);return[r+u[0]*a*1.35*d,o-u[1]*a*d*1.18,d]},c=u=>{s.beginPath(),u.forEach((d,f)=>{let p=l(d);f?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1])})};if(s.lineJoin=s.lineCap="round",n.L.length>1){let u=n.L[0][0].map(l),d=n.L[n.L.length-1][0].map(l);s.beginPath(),u.forEach((f,p)=>p?s.lineTo(f[0],f[1]):s.moveTo(f[0],f[1])),d.reverse().forEach(f=>s.lineTo(f[0],f[1])),s.closePath(),s.fillStyle="rgba(255,255,255,.07)",s.fill()}if(n.plan&&n.plan.length>1){let u=[],d=[],f=n.me[0]*.42;n.plan.forEach((x,_)=>{let g=n.plan[Math.min(_+1,n.plan.length-1)],b=n.plan[Math.max(_-1,0)],v=g[0]-b[0],E=g[1]-b[1],T=Math.hypot(v,E)||1;u.push(l([x[0]+E/T*f,x[1]-v/T*f])),d.push(l([x[0]-E/T*f,x[1]+v/T*f]))});let p=u[u.length-1][1],m=s.createLinearGradient(0,o,0,Math.min(p,o-1));m.addColorStop(0,"rgba(70,160,255,.95)"),m.addColorStop(1,"rgba(70,160,255,.05)"),s.beginPath(),u.forEach((x,_)=>_?s.lineTo(x[0],x[1]):s.moveTo(x[0],x[1])),d.reverse().forEach(x=>s.lineTo(x[0],x[1])),s.closePath(),s.fillStyle=m,s.fill()}for(let[u,d]of n.L)c(u),s.strokeStyle=d?"rgba(255,255,255,.62)":"rgba(255,255,255,.34)",s.lineWidth=d?e*.008:e*.007,s.setLineDash(d?[]:[e*.035,e*.04]),s.stroke();if(s.setLineDash([]),n.stop){let u=l([n.stop[0]-n.w/2,n.stop[1]]),d=l([n.stop[0]+n.w/2,n.stop[1]]);s.beginPath(),s.moveTo(u[0],u[1]),s.lineTo(d[0],d[1]),s.strokeStyle="#ff5348",s.lineWidth=e*.016,s.stroke()}let h=(u,d,f,p,m,x,_,g)=>{let b=l([u,d]),v=b[2],E=f*a*1.35*v,T=p*a*v*1.05;if(s.save(),s.translate(b[0],b[1]),s.rotate(m),s.fillStyle="rgba(0,0,0,.35)",or(s,-E/2-1,-T/2+2,E+2,T+1,E*.3),s.fill(),s.fillStyle=x,or(s,-E/2,-T/2,E,T,E*.32),s.fill(),s.fillStyle="rgba(12,16,20,.72)",or(s,-E*.38,-T*.24,E*.76,T*.17,E*.12),s.fill(),or(s,-E*.36,T*.2,E*.72,T*.1,E*.1),s.fill(),_&&(s.fillStyle="#ff4a3d",s.fillRect(-E*.44,T*.42,E*.26,T*.06),s.fillRect(E*.18,T*.42,E*.26,T*.06)),g){s.fillStyle="#ffb02e";for(let y of[-.46,.38])s.fillRect(g>0?E*.24:-E*.5,T*y,E*.26,T*.09)}s.restore()};for(let u of[...n.cars].sort((d,f)=>f[1]-d[1]))h(u[0],u[1],u[2],u[3],u[4],"#a9b2ba",u[5],u[6]);h(0,0,n.me[0],n.me[1],0,"#fff",0,n.blink)}var Bh={map(s,t,e,n,i){s.fillStyle=i.bg,s.fillRect(0,0,t,e),s.strokeStyle=i.grid,s.lineWidth=2;let r=n.odoM%80/80*46;for(let f=-1;f<9;f++)s.beginPath(),s.moveTo(0,f*46+r),s.lineTo(t,f*46+r-20),s.stroke();for(let f=0;f<6;f++)s.beginPath(),s.moveTo(f*t/5,0),s.lineTo(f*t/5-26,e),s.stroke();n.auto?(s.fillStyle="#101418",s.fillRect(0,0,t,e),Ul(s,t,e,n.auto,{cx:t<e*1.15?.5:.66,cy:.84,far:36})):(zh(s,t,e,n,i.line,13,.56,.8,.85),s.fillStyle=i.ink,s.beginPath(),s.moveTo(t*.56,e*.7),s.lineTo(t*.56+15,e*.85),s.lineTo(t*.56,e*.81),s.lineTo(t*.56-15,e*.85),s.fill());let o=t<e*1.15,a=o?Math.min(e*.095,t*.1):e*.105,l=(f,p,m,x)=>{let _=a*p;s.font=`${m} ${_}px Pretendard, sans-serif`;let g=s.measureText(f).width;return g>x&&(_*=x/g),_},c=o?t-28:t*.5,h=l(n.place,1,700,c-32),u=l(n.next,.78,500,c-32);s.fillStyle=i.card,or(s,14,14,c,a*2.9,14),s.fill(),s.fillStyle=i.ink,Ft(s,n.place,28,14+a*.95,h,700,"left"),s.globalAlpha=.72,Ft(s,n.next,28,14+a*2.05,u,500,"left"),s.globalAlpha=1;let d=o?e-a*.9:14+a*.8;n.auto&&(s.fillStyle="#eef1f3"),Ft(s,n.clock,t-20,d,a*.85,600,"right"),s.globalAlpha=.65,Ft(s,n.temp,o?24:t-20,o?d:d+a,a*.7,500,o?"left":"right"),s.globalAlpha=1}};var hs=k,ar=null,Lp=()=>ar||(ar={leather:ch(),fabric:hh(),carbon:uh()},ar.leather.repeat.set(3,3),ar.fabric.repeat.set(7,7),ar),fs=s=>{s=s.index?s.toNonIndexed():s;for(let t in s.attributes)["position","normal","uv"].includes(t)||s.deleteAttribute(t);return s.attributes.uv||s.setAttribute("uv",new Bt(new Float32Array(s.attributes.position.count*2),2)),s};function Ge(s,t=5,e=!1){let n=s[0].length,i=[],r=[],o=[];s.forEach((l,c)=>{let h=0;l.forEach((u,d)=>{d&&(h+=Math.hypot(u[0]-l[d-1][0],u[1]-l[d-1][1],u[2]-l[d-1][2])),i.push(...u),r.push((Math.abs(s[s.length-1][0][0]-s[0][0][0])>.3?u[0]:u[2])*t,h*t)})});for(let l=0;l<s.length-1;l++)for(let c=0;c<n-1;c++){let h=l*n+c,u=h+1,d=h+n,f=d+1;e?o.push(h,d,u,u,d,f):o.push(h,u,d,u,f,d)}let a=new xt;return a.setAttribute("position",new lt(i,3)),a.setAttribute("uv",new lt(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function Nl(s,t,e=120,n=14){let i=[],r=[],o=[],a=[];for(let u=0;u<e;u++)a.push(s(u/e*$t));let l=0;for(let u=0;u<=e;u++){let d=a[(u-1+e)%e],f=a[(u+1)%e],p=a[u%e],m=f[0]-d[0],x=f[1]-d[1],_=Math.hypot(m,x),g=x/_,b=-m/_,v=t(u/e*$t);u&&(l+=Math.hypot(p[0]-a[u-1][0],p[1]-a[u-1][1]));for(let E=0;E<=n;E++){let T=E/n*$t,y=Math.cos(T)*v[0],w=Math.sin(T)*v[1];i.push(p[0]+g*y,p[1]+b*y,w),r.push(l*9,E/n*1.1)}}for(let u=0;u<e;u++)for(let d=0;d<n;d++){let f=u*(n+1)+d;o.push(f,f+n+1,f+1,f+1,f+n+1,f+n+2)}let c=new xt;c.setAttribute("position",new lt(i,3)),c.setAttribute("uv",new lt(r,2)),c.setIndex(o),c.computeVertexNormals();let h=c.attributes.normal;for(let u=0;u<=n;u++){let d=u,f=e*(n+1)+u;for(let p of["X","Y","Z"]){let m=(h["get"+p](d)+h["get"+p](f))/2;h["set"+p](d,m),h["set"+p](f,m)}}return c}function Oh(s,t){let e=s.body,n=nr(e),i=s.cab;s.extra&&s.extra(n,Tt);let r=s.skin,o=Lp(),a=P=>typeof P=="string"?{n:n.zN,t:n.zT,f:n.zf,r:n.zr}[P[0]]+parseFloat(P.slice(1)||0):P,l=!!r.open,c=a(r.ws),h=a(r.rw),u=e.W/2,d=-(i.ex??.36),f=i.ey,p=i.ez??c+.42,m=n.gz0,x=new hs(d,f,p),_=new Et,g={},b=(P,...W)=>{(g[P]=g[P]||[]).push(...W.map(fs))},v=(P,W={})=>bt(new mt({envMapIntensity:.8,roughness:.8,side:Qt,...P}),{cabin:1,key:"cab"+(W.key||""),...W}),E=(P,W,X={})=>{let tt=P==="cloth"?o.fabric:o.leather;return v(P==="wood"?{map:fh(W,X.dark||"#2a160b",3,X.open??1),roughness:X.r??.42,envMapIntensity:.7}:P==="alu"?{color:W,roughness:.34,metalness:.9,envMapIntensity:.8}:P==="carbon"?{map:o.carbon,roughness:.25,envMapIntensity:.9}:P==="gloss"?{color:W,roughness:.12,envMapIntensity:.9}:P==="paint"?{color:W,roughness:.3,metalness:.15,envMapIntensity:.8}:{color:W,normalMap:tt,normalScale:new Q(P==="cloth"?.9:.35,P==="cloth"?.9:.35),roughness:P==="cloth"?1:X.r??.62})},T={top:E(i.topT||"leather",i.top,{r:.78}),low:E(i.lowT||"leather",i.low),trim:E(i.trim.t,i.trim.c,i.trim),seat:E(i.seatT||"leather",i.seat||i.low),roof:v({color:i.roof||"#c9c5bb",normalMap:o.fabric,normalScale:new Q(.3,.3),roughness:1,envMapIntensity:.3}),black:v({color:"#111214",roughness:.5}),gloss:v({color:"#060708",roughness:.1,envMapIntensity:.8}),metal:v({color:i.metal||"#b9bdbf",roughness:.26,metalness:1,envMapIntensity:.9}),acc:v({color:i.acc,roughness:.6}),carpet:v({color:"#141414",roughness:1,envMapIntensity:.1})},y={value:0};T.amb=bt(new Se({color:"#000"}),{key:"amb"}),T.amb.onBeforeCompile=null,T.amb=new Se({color:i.amb||"#ffffff",toneMapped:!0});let w=new ht(i.amb||"#fff"),M={crest:-.255,crestZ:-.98,edgeZ:-.7,edgeY:-.3,trimH:.075,faceZ:-.685,lowY:-.56,lowZ:-.62,kneeY:-.8,kneeZ:-.8,hood:.03,hoodW:.21,hoodX:0,wave:0,tilt:.05,drop:.02,...i.dash},S=P=>{let W=n.w(m)*(e.shoulder||.93)*(e.gb||.95),X=.13*Math.pow(Math.abs(P)/W,2);return[m+.09+X,n.top(m)+.004-X*.02]},A=u-.115,C=P=>{let W=P-d-M.hoodX,X=M.hood*Math.exp(-Math.pow(Math.abs(W)/M.hoodW,M.hoodP||3.4)),tt=M.wave?Math.sin(P/u*3.4+M.wavePh)*M.wave:0,$=N((P-d)/(u-d),0,1),Y=-M.tilt*K(.12,.42,P-d)*(1-K(.62,.9,P-d))*-1,it=K(A-.12,A,Math.abs(P)),[st,At]=S(P),_t=-M.drop*$+tt,rt=M.edgeZ-X*.35+Y-$*.03,vt=f+M.crest+X+_t,St=Math.max(p+M.crestZ-X*.6,st+.12);return{A:[[st,Math.min(At,vt-.004)],[z(st,St,.45),z(At,vt,.72)],[St,vt-.006],[z(St,p+rt,.55),vt],[p+rt-.03,f+M.edgeY+X+_t+.024+Math.max(0,M.crest-M.edgeY)*.35],[p+rt-.006,f+M.edgeY+X+_t+.012],[p+rt,f+M.edgeY+X+_t-.006],[p+rt-.012,f+M.edgeY+_t+X-.022],[p+M.faceZ+Y-.02-$*.03-X*.9,f+M.edgeY+_t-.03]],B:[[p+M.faceZ+Y-.02-$*.03-X*.9,f+M.edgeY+_t-.03],[p+M.faceZ+Y-.015-$*.03-X*.5,f+M.edgeY+_t-.03-M.trimH*.5],[p+M.faceZ+Y-.02-$*.03,f+M.edgeY+_t-.03-M.trimH]],C:[[p+M.faceZ+Y+.004-$*.03,f+M.edgeY+_t-.032-M.trimH],[p+M.faceZ+Y+.022-$*.03,f+M.edgeY+_t-.05-M.trimH],[p+z(M.faceZ,M.lowZ,.6)+Y-$*.03,f+z(M.edgeY-.05-M.trimH,M.lowY,.55)],[p+M.lowZ-$*.03,f+M.lowY],[p+M.lowZ-.03-$*.03,f+M.lowY-.05],[p+M.kneeZ,f+M.kneeY]]}},R=64,I=Array.from({length:R+1},(P,W)=>z(-A,A,W/R)),L=(P,W)=>{let X=[0];for(let Y=1;Y<P.length;Y++)X.push(X[Y-1]+Math.hypot(P[Y][0]-P[Y-1][0],P[Y][1]-P[Y-1][1])+1e-4);let tt=Fi(P.map((Y,it)=>[X[it],Y[0]])),$=Fi(P.map((Y,it)=>[X[it],Y[1]]));return Array.from({length:W+1},(Y,it)=>{let st=X[X.length-1]*it/W;return[tt(st),$(st)]})},D=I.map(P=>C(P)),U=(P,W)=>D.map((X,tt)=>L(X[P],W).map(([$,Y])=>[I[tt],Y,$]));b(i.dashTop||"top",Ge(U("A",26),5)),b("trim",Ge(U("B",6),i.trim.k||2)),b("low",Ge(U("C",14),5));let O=(P,W,X,tt=-A+.01,$=A-.01,Y=60)=>b(X,Tt.tube(Array.from({length:30},(it,st)=>{let At=z(tt,$,st/29),_t=P(C(At));return[At,_t[1],_t[0]]}),W,Y,6));i.stitch!==0&&O(P=>[P.A[5][0]+.004,P.A[5][1]+.008],.0012,"acc"),O(P=>[P.B[2][0]+.004,P.B[2][1]+.002],.0022,i.line||"metal"),i.amb&&O(P=>[P.B[0][0]+.006,P.B[0][1]-.003],.0022,"amb");let F=(P,W,X=0)=>{let tt=C(P),$=f+M.edgeY+W,Y=z(tt.B[0][0],tt.B[2][0],N((tt.B[0][1]-$)/(tt.B[0][1]-tt.B[2][1]+1e-4),0,1));return[P,$,Y+X]};for(let P of i.vents||[]){let W=P.car?P.x:d+P.x,X=P.y!==void 0?F(W,P.y,.004):F(W,-.03-M.trimH/2,.004);if(P.t==="round"){let tt=new qe(P.r,P.r*.13,10,32);tt.translate(...X),b(P.m||"metal",tt);let $=new Kt(P.r*.94,P.r*.94,.02,28);$.rotateX(Math.PI/2),$.translate(X[0],X[1],X[2]-.012),b("black",$);for(let it=0;it<(P.n||3);it++){let st=Tt.rbox(P.r*1.8*Math.sqrt(1-Math.pow(((it+.5)/(P.n||3)-.5)*1.8,2)),P.r*.09,.02,.002,X[0],X[1]+((it+.5)/(P.n||3)-.5)*P.r*1.8,X[2]+.002,.35);b("gloss",st)}let Y=new Kt(P.r*.16,P.r*.2,.016,14);Y.rotateX(Math.PI/2),Y.translate(X[0],X[1],X[2]+.006),b(P.m||"metal",Y)}else{b("black",Tt.rbox(P.w,P.h,.03,.006,X[0],X[1],X[2]-.01));let tt=P.n||3;for(let $=0;$<tt;$++)b(P.m||"gloss",P.dir==="v"?Tt.rbox(.004,P.h*.9,.016,.001,X[0]+(($+.5)/tt-.5)*P.w,X[1],X[2]+.004,0,.3,P.slant||0):Tt.rbox(P.w*.96,.0045,.018,.001,X[0],X[1]+(($+.5)/tt-.5)*P.h,X[2]+.004,.3));P.frame&&b(P.frame,Tt.rbox(P.w+.012,.004,.02,.001,X[0],X[1]+P.h/2+.003,X[2]+.002),Tt.rbox(P.w+.012,.004,.02,.001,X[0],X[1]-P.h/2-.003,X[2]+.002))}}let H=[],V=[],G=i.cluster||{},pt=(P,W=1,X={})=>{let tt=new Se({map:P,transparent:!!X.alpha,toneMapped:!1});return tt.color.setScalar(W),tt},yt=Math.max(i.cluster?.z??-.69,-.69,M.edgeZ-M.hood*.35+.014,M.faceZ+.012),Lt=i.cluster?.cy??-.286,jt=[];if(G.t==="panel"){let P=G.w||.34,W=G.h||.125,X=1024,tt=Math.round(1024*W/P),[$,Y]=re(X,tt),it=ne($,{aniso:4}),st=new fe(P,W,20,1),At=st.attributes.position;it.generateMipmaps=!1,it.minFilter=un;for(let rt=0;rt<At.count;rt++)At.setZ(rt,Math.pow(At.getX(rt)/(P/2),2)*(G.curve??.02));let _t=new ot(st,pt(it));if(jt.push(_t.material),_t.position.set(d+(G.x||0),f+Lt,p+yt),_t.rotation.x=-.3,_.add(_t),H.push({x:Y,w:X,h:tt,t:it,f:Vo[G.style],hz:G.hz||15}),G.frame!==0){let rt=[];for(let St=0;St<=24;St++){let Vt=(St/24-.5)*(P+.02),ie=Math.pow(Vt/(P/2),2)*(G.curve??.02),Re=Math.min(1,(P/2+.01-Math.abs(Vt))/.012),ce=W/2+.01-(1-Math.sqrt(1-Math.pow(1-Re,2)))*.012;rt.push([[Vt,ce,ie-.03],[Vt,ce,ie-.002],[Vt,ce-.003,ie-.0012],[Vt,.003-ce,ie-.0012],[Vt,-ce,ie-.002],[Vt,-ce,ie-.03]])}let vt=fs(Ge(rt,5));vt.rotateX(-.3),vt.translate(d+(G.x||0),f+Lt,p+yt),b("gloss",vt)}}if(G.t==="dials"){let P=G.w||.36,W=G.h||.15,X=1024,tt=Math.round(1024*W/P),[$,Y]=re(X,tt);Y.fillStyle=G.bg||"#0c0c0d",Y.fillRect(0,0,X,tt);let it=X/P,st=new Et;st.position.set(d,f+Lt,p+yt),st.rotation.x=-.3,_.add(st);{let rt=P/2+.012,vt=W/2+.01,St=[],Vt=3.2;for(let ce=0;ce<=30;ce++){let di=Math.PI*(-.12+1.24*ce/30),Bn=Math.cos(di),wn=Math.sin(di),Sn=Math.pow(Math.pow(Math.abs(Bn),Vt)+Math.pow(Math.abs(wn),Vt),-1/Vt),On=Bn*Sn*rt,Di=wn*Sn*vt;St.push([[On*.99,Di*.99,-.03],[On,Di,0],[On*1.02,Di*1.03,.055],[On*1.035,Di*1.07,.06],[On*1.05,Di*1.1,.05],[On*1.05,Di*1.1,-.09]])}let ie=fs(Ge(St,6));ie.applyMatrix4(new qt().makeRotationX(-.3).setPosition(d,f+Lt,p+yt)),b(G.hoodM||"top",ie);let Re=Tt.rbox(P+.02,W+.016,.02,.03,0,0,-.014);Re.applyMatrix4(new qt().makeRotationX(-.3).setPosition(d,f+Lt,p+yt)),b("black",Re)}for(let rt of G.dials){Nh(Y,X/2+rt.x*it,tt/2-rt.y*it,rt.r*it,{bg:G.face,bg1:G.face1,ink:G.ink,red:G.red,...rt});let vt=new qe(rt.r*1.02,rt.r*(G.rim??.045),10,48),St=new ot(vt,T[G.ringM||"metal"]);St.position.set(rt.x,rt.y,.004),st.add(St);let Vt=rt.r*(rt.len||.86),ie=new xt;ie.setAttribute("position",new lt([-Vt*.2,-rt.r*.032,0,-Vt*.2,rt.r*.032,0,Vt,rt.r*.009,0,Vt,-rt.r*.009,0],3)),ie.setIndex([0,2,1,0,3,2]);let Re=new ot(ie,new Se({color:G.needle||"#ff5a2a",side:Qt,toneMapped:!1}));Re.position.set(rt.x,rt.y,.006),st.add(Re);let ce=new ot(new Kt(rt.r*.09,rt.r*.11,.006,18).rotateX(Math.PI/2),T.black);ce.position.set(rt.x,rt.y,.007),st.add(ce),V.push({m:Re,src:rt.src,max:rt.max})}G.text&&(Y.fillStyle=G.ink||"#ddd",Y.font=`500 ${tt*.06}px ${ue}`,Y.textAlign="center",Y.fillText(G.text,X/2,tt*.95));let At=pt(ne($,{aniso:8}),.5),_t=new ot(new fe(P,W),At);if(st.add(_t),_.userData.face=At,G.lcd){let rt=G.lcd,[vt,St]=re(256,Math.round(256*rt.h/rt.w)),Vt=ne(vt),ie=new ot(new fe(rt.w,rt.h),pt(Vt));jt.push(ie.material),ie.position.set(rt.x||0,rt.y||0,.003),st.add(ie),H.push({x:St,w:256,h:vt.height,t:Vt,f:Vo.lcd,hz:10,ex:{lcdInk:rt.ink,lcdBg:rt.bg}})}}if(G.t==="strip"){let[X,tt]=re(2048,60),$=ne(X),Y=p+M.crestZ-.06,it=new ot(new fe(1.16,.034),pt($));jt.push(it.material),it.position.set(0,f+M.crest+.022,Y),it.rotation.x=-.2,_.add(it),b("gloss",Tt.rbox(1.16+.03,.034+.014,.012,.006,0,f+M.crest+.021,Y-.008,-.2)),H.push({x:tt,w:2048,h:60,t:$,f:Vo.strip,hz:12})}if(i.screen){let P=i.screen,W=640,X=Math.round(640*P.h/P.w),[tt,$]=re(W,X),Y=ne(tt),it=new Et;Y.generateMipmaps=!1,Y.minFilter=un;let st=pt(Y);jt.push(st);let At=new ot(new fe(P.w,P.h),st);At.position.z=.0085;let _t=new ot(Tt.rbox(P.w+.016,P.h+.016,.014,P.r||.012,0,0,0),T.gloss);if(_t.castShadow=!0,it.add(At,_t),P.back){let rt=new ot(Tt.rbox(P.w+.02,P.h+.02,.01,P.r||.012,0,0,-.006),T[P.back]);it.add(rt)}it.position.set(d+P.x,f+P.y,p+P.z),it.rotation.set(P.rx??-.14,P.ry??0,0,"YXZ"),_.add(it),H.push({x:$,w:W,h:X,t:Y,f:(rt,vt,St,Vt)=>Bh.map(rt,vt,St,Vt,{bg:"#10171a",grid:"rgba(255,255,255,.07)",line:"#4fb2ff",ink:"#fff",card:"rgba(0,0,0,.45)",...P.col}),hz:4})}let j={R:.183,g:.0165,y:-.335,z:-.515,tilt:.4,t:3,...i.wheel},It=new Et,Mt=new Et;It.position.set(d,f+j.y,p+j.z),It.rotation.x=-j.tilt,It.add(Mt),_.add(It);let Ct=P=>{let W=j.R,X=Math.cos(P),tt=Math.sin(P);if(j.sq){let it=j.sq;W=j.R*Math.pow(Math.pow(Math.abs(X),it)+Math.pow(Math.abs(tt),it),-1/it)*(j.sqk||.95)}let $=X*W,Y=tt*W;if(j.flat&&Y<-j.R*j.flat){let it=-j.R*j.flat-Y;Y=-j.R*j.flat-it*.12}return j.flatT&&Y>j.R*j.flatT&&(Y=j.R*j.flatT+(Y-j.R*j.flatT)*.15),[$,Y]},Gt=P=>{let W=j.bump===0?0:Math.exp(-Math.pow((Math.abs(Math.atan2(Math.sin(P),Math.abs(Math.cos(P))))-.42)/.17,2));return[j.g*(1+.13*W),j.g*(1.1+.1*W)]},zt={rim:T[j.rimM||"black"],hub:T[j.hubM||"black"]};j.rimM||(zt.rim=v({color:j.col||"#17181a",normalMap:o.leather,normalScale:new Q(.3,.3),roughness:.6,envMapIntensity:.5})),j.rimM==="wood"&&(zt.rim=E("wood",j.col||"#6b3517",{r:.25,dark:"#2c1207"})),j.hubM||(zt.hub=v({color:j.hub||j.col||"#17181a",normalMap:o.leather,normalScale:new Q(.2,.2),roughness:.66}));let Ht={rim:[],hub:[],metal:[],gloss:[],acc:[],trim:[]},J=(P,...W)=>Ht[P].push(...W.map(fs));if(J("rim",Nl(Ct,Gt)),j.stitch!==0&&J("acc",Nl(P=>{let W=Ct(P),X=Math.hypot(...W);return[W[0]*(X-j.g*1.02)/X,W[1]*(X-j.g*1.02)/X]},()=>[.0011,.0016],120,5)),j.mark){let P=[];for(let Y=0;Y<3;Y++)P.push(Nl(Ct,()=>[j.g*1.03,j.g*1.13],120,12));let W=P[0],X=W.attributes.position,tt=[],$=W.index.array;for(let Y=0;Y<$.length;Y+=3){let it=Math.atan2(X.getY($[Y]),X.getX($[Y]));Math.abs(it-Math.PI/2)<.05&&tt.push($[Y],$[Y+1],$[Y+2])}W.setIndex(tt),J("acc",W)}let nt=(P,W,X,tt="hub",$=.045,Y=0)=>{let st=[],At=[],_t=Ct(P),rt=Math.hypot(..._t)-j.g*.6,vt=Math.cos(P),St=Math.sin(P);for(let Vt=0;Vt<=10;Vt++){let ie=Vt/10,Re=z($,rt,ie),ce=z(W,X,ie)+W*.25*Math.pow(Math.abs(ie*2-1),3),di=z(-.026+(j.dish||0),-.004,K(0,1,ie)),Bn=[];for(let wn=0;wn<=6;wn++){let Sn=(wn/6-.5)*2,On=di+.007*(1-Sn*Sn*Sn*Sn);Bn.push([vt*Re-St*Sn*ce/2+Y*-St,St*Re+vt*Sn*ce/2+Y*vt,On])}st.push(Bn)}J(tt,Ge(st,6))},ct=(P,W,X,tt="hub",$=-.018)=>J(tt,Tt.rbox(P,W,.045,X,0,0,$+(j.dish||0)));if(j.t===3&&(ct(.128,.112,.045),nt(.06,.05,.034),nt(Math.PI-.06,.05,.034),nt(-Math.PI/2,j.split?.02:.05,.03,j.low||"hub"),J("gloss",Tt.rbox(.042,.036,.012,.008,.086,.002,-.006),Tt.rbox(.042,.036,.012,.008,-.086,.002,-.006)),J("metal",Tt.rbox(.004,.03,.016,.002,.066,.002,-.004),Tt.rbox(.004,.03,.016,.002,-.066,.002,-.004))),j.t===2&&(ct(.17,.084,.036),nt(-.03,.046,.04),nt(Math.PI+.03,.046,.04),J("metal",Tt.rbox(.28,.004,.014,.002,0,.037,-.006+(j.dish||0)*.5)),J("gloss",Tt.rbox(.03,.026,.01,.006,.108,-.002,-.004),Tt.rbox(.03,.026,.01,.006,-.108,-.002,-.004))),j.t==="thin"){let P=new Kt(.036,.042,.03,32);P.rotateX(Math.PI/2),P.translate(0,0,-.03+(j.dish||0)),J("hub",P);for(let W of[0,Math.PI,-Math.PI/2]){let X=[],tt=j.R-j.g*.4;for(let $ of[-1,1])for(let Y of[0]);nt(W,.034,.022,"metal",.034);for(let $=0;$<3;$++){let Y=z(.07,tt-.03,$/2),it=new Kt(.0065-$*.001,.0065-$*.001,.003,14);it.rotateX(Math.PI/2),it.translate(Math.cos(W)*Y,Math.sin(W)*Y,z(-.018,.002,$/2)+.004+(j.dish||0)*(1-$/2)),J("gloss",it)}}}if(j.t==="V"){ct(.12,.1,.03),nt(.22,.032,.026,"trim"),nt(Math.PI-.22,.032,.026,"trim"),nt(-.5,.03,.024),nt(Math.PI+.5,.03,.024);for(let P of[-1,1])J("acc",Tt.rbox(.024,.024,.014,.012,P*.074,-.03,-.002))}j.t==="one"&&(ct(.19,.07,.035),nt(-.1,.05,.05),nt(Math.PI+.1,.05,.05));{let P=i.mark(Tt).map(W=>(W.translate(0,0,.0065+(j.dish||0)),W));J(j.markM||"metal",...P)}for(let P in Ht)if(Ht[P].length){let W=new ot(Ne(Ht[P]),zt[P]||T[P]);W.castShadow=W.receiveShadow=!0,Mt.add(W)}{let P=new Kt(.036,.05,.22,20);P.rotateX(Math.PI/2-j.tilt),P.translate(d,f+j.y-.052,p+j.z-.13),b("black",P);for(let W of[-1,1])b("black",Tt.tube([[d+W*.03,f+j.y-.02,p+j.z-.07],[d+W*.1,f+j.y+.015,p+j.z-.075],[d+W*.165,f+j.y+.03,p+j.z-.07]],.0062,12,8))}if(i.paddle)for(let P of[-1,1]){let W=Tt.rbox(.03,.075,.005,.004,P*.135,.034,-.04,0,0,P*-.2),X=new ot(fs(W),T[i.paddle]);Mt.add(X)}let ut=(P,W)=>{let X=9,tt=0;for(let $=0;$<=40;$++){let Y=Un(n,P,$/40),it=Math.abs(Y[0]-W);it<X&&(X=it,tt=Y[1])}return tt},dt=e.roofW/2,Pt=l?0:1,wt=(P,W,X,tt,$)=>{for(let Y of[-1,1]){let st=[];for(let At=0;At<=14;At++){let _t=At/14,rt=z(P,W,_t),vt=X(_t),St=ut(rt,vt),Vt=tt(_t);st.push([[Y*(vt+.012),St-.012,rt-.02],[Y*(vt-Vt*.55),St-.012,rt+0],[Y*(vt-Vt*.72),St-.032,rt+.02],[Y*(vt-Vt*.35),St-.05,rt+.055],[Y*(vt+.02),St-.04,rt+.075]])}b($,Ge(st,4))}},Xt=n.w(m)*(e.shoulder||.93)*(e.gb||.95)-.035;if(Pt&&wt(m+.06,c+.02,P=>z(Xt,dt+.02,P),P=>z(.066,.06,P)*(i.pil||1),"roof"),!l){let P=[],W=Math.max(h,p+.5);for(let tt=0;tt<=14;tt++){let $=z(c-.01,W,tt/14),Y=[];for(let it=0;it<=20;it++){let st=(it/20-.5)*2,At=st*(dt+.03),_t=ut($,Math.abs(At))-.035-.02*Math.pow(Math.abs(st),6)-0;Y.push([At,_t,$])}P.push(Y)}if(!i.glassRoof)b("roof",Ge(P,4));else{let tt=P.slice(0,4);b("roof",Ge(tt,4))}let X=[];for(let tt=0;tt<=20;tt++){let $=(tt/20-.5)*2,Y=$*(dt+.03),it=ut(c,Math.abs(Y));X.push([[Y,it-.008,c-.045],[Y,it-.045,c-.03],[Y,it-.052,c+.02],[Y,it-.036,c+.06]])}b("roof",Ge(X,4));for(let tt of[-1,1]){let $=tt*.31,Y=ut(c+.05,.3)-.05;b("roof",Tt.rbox(.36,.014,.13,.006,$,Y,c+.065,.1))}}let Zt=p+.52,oe=16;for(let P of[-1,1]){let W=[[],[],[]];for(let Y=0;Y<=oe;Y++){let it=Y/oe,st=z(m+.16,Zt,it),At=l?[n.w(st)*.87,n.top(st)+.01]:Un(n,st,0),_t=At[0]-.012,rt=At[1]+.006+(i.sill||0),vt=K(0,.3,it),St=Vt=>P*(_t-Vt);W[0].push([[St(-.018),rt-.002,st],[St(.02),rt+.004,st],[St(.05),rt-.006,st],[St(.062),rt-.03,st],[St(.066),rt-.1,st]]),W[1].push([[St(.066),rt-.1,st],[St(.074),rt-.14,st],[St(.07),rt-.18,st]]),W[2].push([[St(.07),rt-.182,st],[St(.085),rt-.21,st],[St(.085+.055*vt),rt-.245,st],[St(.085+.06*vt),rt-.285,st],[St(.07),rt-.33,st],[St(.06),rt-.6,st],[St(.03),rt-.78,st]])}b("top",Ge(W[0],5)),b("trim",Ge(W[1],i.trim.k||2)),b("low",Ge(W[2],5));let X=p-.28,tt=l?n.w(X)*.87:Un(n,X,0)[0],$=n.top(X);b("metal",Tt.rbox(.014,.022,.12,.006,P*(tt-.084),$-.13,X)),i.amb&&b("amb",Tt.tube(Array.from({length:10},(Y,it)=>{let st=z(m+.3,Zt,it/9);return[P*((l?n.w(st)*.87:Un(n,st,0)[0])-.012-.0755),n.top(st)-.095,st]}),.002,24,5))}if(!l)for(let P of[-1,1]){let W=p+.24;b("roof",Tt.rbox(.05,.75,.14,.02,P*(n.w(W)*.9-.06),n.top(W)+.24,W+.06,0,0,P*.16))}{let P={w:.2,y:-.62,z0:-.72,z1:.42,...i.console},W=d+.36+(P.x||0),X=[];for(let st=0;st<=14;st++){let At=st/14,_t=p+z(P.z0,P.z1,At),rt=f+P.y+(P.rise||.14)*Math.pow(1-At,2.4)-0,vt=P.w/2;X.push([[W-vt-.02,f-1.05,_t],[W-vt-.008,rt-.05,_t],[W-vt,rt-.012,_t],[W-vt+.014,rt,_t],[W+vt-.014,rt,_t],[W+vt,rt-.012,_t],[W+vt+.008,rt-.05,_t],[W+vt+.02,f-1.05,_t]])}b(P.low?"carpet":"low",Ge(X,4));let tt=X.map(st=>[[st[3][0]+.006,st[3][1]+.0022,st[3][2]],[st[4][0]-.006,st[4][1]+.0022,st[4][2]]]);b("trim",Ge(tt,i.trim.k||2)),_.userData.cup=new hs(W+.045,f+P.y+.035,p-.3);let $=W-.045,Y=p-.44,it=f+P.y+(P.rise||.14)*Math.pow(1-N((Y-p-P.z0)/(P.z1-P.z0),0,1),2.4);if(i.gear==="stick"){b("black",Tt.tube([[$,it,Y],[$+.004,it+.08,Y+.012]],.0055,6,8));let st=new be(.023,20,16);st.translate($+.004,it+.098,Y+.014),b("trim",st);let At=new Us(.045,.05,20,1,!0);At.translate($,it+.02,Y),b("seat",At)}else if(i.gear==="lever")b("metal",Tt.rbox(.02,.06,.02,.008,$,it+.03,Y)),b("low",Tt.rbox(.05,.034,.075,.016,$,it+.07,Y+.008,.18)),b("metal",Tt.rbox(.052,.005,.05,.002,$,it+.075,Y+.004,.18));else if(i.gear==="knob"){let st=new Kt(.031,.034,.024,40);st.translate($,it+.012,Y),b("metal",st);let At=new Kt(.026,.026,.004,32);At.translate($,it+.026,Y),b("gloss",At)}else i.gear==="stub"&&b("gloss",Tt.rbox(.024,.032,.05,.009,$,it+.014,Y,.25))}for(let P of[0,1]){let W=P?d+.74:d,X=f-.68,tt=p+0;P&&b("seat",Tt.rbox(.5,.16,.52,.06,W,X,tt-.08,.12),Tt.rbox(.46,.64,.15,.06,W,X+.36,tt+.24,.24),Tt.rbox(.1,.12,.5,.04,W-.22,X+.05,tt-.08,.12),Tt.rbox(.1,.12,.5,.04,W+.22,X+.05,tt-.08,.12),Tt.rbox(.25,.16,.09,.04,W,X+.76,tt+.36,.2))}b("carpet",fs(new ee(e.W*.9,.04,2.2)).translate(0,Math.max(e.sill+.1,f-1.12),p-.1));{let P=new fe(e.W*.92,.9);P.translate(0,f-.75,p+M.kneeZ-.22),b("carpet",P)}i.extra&&i.extra({add:b,KIT:Tt,E:x,S:n,prof:C,face:F,V:hs,d:M,b:e});let Ae=(P,W,X,tt)=>{let $=new fe(P,W,8,1),Y=$.attributes.position,it=$.attributes.uv;for(let st=0;st<it.count;st++)it.setXY(st,z(X[0],X[1],it.getX(st)),z(X[2],X[3],it.getY(st)));return new ot($,new Se({map:t,toneMapped:!1,color:new ht(tt,tt,tt)}))};{let P={w:.225,h:.058,...i.rear},W=new Et,X=l?n.roof(c+.05)-.06:ut(c,0)-.095,tt=c-(l?0:.055);W.add(new ot(Tt.rbox(P.w+.016,P.h+.016,.022,.012,0,0,-.008),T.black));let $=Ae(P.w,P.h,[.98,.02,.3,.72],.86);$.position.z=.0045,W.add($),W.position.set(0,X,tt),W.lookAt(new hs(d*.75,f,p)),_.add(W),b("black",Tt.rbox(.02,.05,.03,.006,0,X+.045,tt-.018))}if(n.mir)for(let P of[-1,1]){let W=n.mir,X=new Et,tt=48,$=vt=>Math.sign(vt)*Math.pow(Math.abs(vt),.7),Y=vt=>{let St=[0,0,0],Vt=[.5,.5],ie=[];for(let ce=0;ce<=tt;ce++){let di=ce/tt*Math.PI*2,Bn=$(Math.cos(di)),wn=$(Math.sin(di));St.push(Bn*vt*W.w/2,wn*vt*W.h/2,0),Vt.push(Bn/2+.5,wn/2+.5),ce<tt&&ie.push(0,ce+1,ce+2)}let Re=new xt;return Re.setAttribute("position",new lt(St,3)),Re.setAttribute("uv",new lt(Vt,2)),Re.setIndex(ie),Re.computeVertexNormals(),Re},it=Y(.87),st=it.attributes.uv,At=P<0?[1,.62,.22,.8]:[.38,0,.22,.8];for(let vt=0;vt<st.count;vt++)st.setXY(vt,z(At[0],At[1],st.getX(vt)),z(At[2],At[3],st.getY(vt)));let _t=new ot(Y(.97),T.black),rt=new ot(it,new Se({map:t,toneMapped:!1,color:new ht(.8,.8,.8)}));_t.position.z=.0215,rt.position.z=.0235,X.add(_t,rt),X.position.set(P*W.x,W.y,W.z),X.rotation.y=-P*W.ry,_.add(X)}for(let P in g){let W=new ot(Ne(g[P]),T[P]);W.castShadow=P!=="amb"&&P!=="carpet",W.receiveShadow=P!=="amb",_.add(W)}let Ze=Fh({grip:j.g*1.06,sleeve:i.sleeve||"#3a4a5c",cloth:o.fabric}),ye=new Et;It.add(ye);let yn=j.hand??.1;for(let P of Ze){let W=P.s>0?yn:Math.PI-yn,X=Ct(W);P.h.position.set(X[0],X[1],0),P.h.rotation.z=P.s>0?yn:-yn,P.an=W,P.z0=P.h.rotation.z,P.u=0,P.k=0,ye.add(P.h),_.add(P.sl)}_.traverse(P=>{P.isMesh&&(P.frustumCulled=!1)});let _n={spin:Mt,handG:ye,H:Ze,rimP:Ct,wh:0,ht:0,dyn:H,needles:V,tiltG:It,E:x,dayMats:jt,amb:T.amb,ambCol:w,S:n,hoodY:f,roofY:l?99:e.H-.06,half:dt,wsZ:c,open:l,v1:new hs,v2:new hs,last:H.map(()=>-9),acc:T.acc};return _.userData.st=_n,_n.cup=_.userData.cup,_n.face=_.userData.face,_}function kp(s,t){let e=t.wheel,n=N(t.t-s.ht,0,.1),i=N(e-s.wh,-.5,.5);s.ht=t.t,s.wh=e,s.dir=Math.abs(i)>.0015?Math.sign(i):s.dir||0,s.still=Math.abs(i)<n*.35?(s.still||0)+n:0;let[r,o]=s.H;for(let a of s.H){let l=a===r?o:r;if(a.k>0){a.k=Math.min(1,a.k+n/.26);let _=a.k*a.k*(3-2*a.k),g=Math.abs(e)<.25?e:a.to;a.u=z(a.u0,g,_),a.k>=1&&(a.k=0)}else{a.u+=i;let _=Math.sign(a.u),g=a.s*_>0?.7:.95;Math.abs(a.u)>g&&s.dir===_&&!l.k?(a.k=.001,a.u0=a.u,a.to=-_*.42):!l.k&&Math.abs(a.u-e)>.12&&(Math.abs(e)<.3||s.still>.5&&Math.abs(a.u)>.6)&&(a.k=.001,a.u0=a.u,a.to=Math.abs(e)<.3?e:_*.12),a.u=N(a.u,-1.5,1.5)}let c=a.k>0?Math.sin(a.k*Math.PI):0,h=s.rimP(a.an-a.u+e),u=Math.cos(e),d=Math.sin(e),f=h[0]*u+h[1]*d,p=-h[0]*d+h[1]*u,m=Math.hypot(f,p)||1,x=1+c*.03/m;a.h.position.set(f*x,p*x,c*.022),a.h.rotation.z=a.z0-a.u*.42}}function Hh(s,t,e){let n=s.userData.st;n.spin.rotation.z=-t.wheel,kp(n,t),n.tiltG.updateMatrix(),n.handG.updateMatrix();for(let a of n.H){a.h.updateMatrix();let l=n.v1.copy(a.wrist).applyMatrix4(a.h.matrix).applyMatrix4(n.handG.matrix).applyMatrix4(n.tiltG.matrix);a.w0||(a.w0=l.clone());let c=n.v2.set(n.E.x+a.s*.34+(l.x-a.w0.x)*.55,n.E.y-.7+(l.y-a.w0.y)*.7,n.E.z-.06);a.sl.position.copy(l),a.sl.lookAt(c)}for(let a of n.needles){let l=a.src==="rpm"?t.rpm:a.src==="spd"?t.kmh:a.src==="fuel"?t.soc:a.src==="temp"?55:a.src==="g"?50+t.roll*900:a.src==="kw"?30+N(t.kwF,-.35,1)*100:a.src==="boost"?t.boost*100:0;a.m.rotation.z=-Uh(l,a.max)}let i=z(1,.78,e);for(let a of n.dayMats)a.color.setScalar(i);n.face&&n.face.color.setScalar(z(t.lit,.95,e)),n.amb.color.copy(n.ambCol).multiplyScalar(z(.12,.95,e));let r=-1,o=1;if(n.dyn.forEach((a,l)=>{let c=(t.t-n.last[l])*a.hz*(s.userData.slim?.62:1);c>=o&&(o=c,r=l)}),r>=0){let a=n.dyn[r];if(n.last[r]=t.t,s.userData.slim&&!a.z){let c=a.x.canvas;c.width>400&&(c.width=Math.round(a.w*.7),c.height=Math.round(a.h*.7),a.x.scale(c.width/a.w,c.height/a.h),a.t.dispose()),a.z=1}a.f(a.x,a.w,a.h,a.ex?{...t,...a.ex}:t),a.t.needsUpdate=!0}}var us=k;Rh(Rt.uWet);var Go=["seat","hood","back"],Ii=()=>new Promise(s=>typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>setTimeout(s,0)):setTimeout(s,0)),Wo=class{constructor(t,e,n={}){this.touch=!!n.touch,this.lite=n.lite||0,this.r=t,this.snd=e,this.scene=new Je,this.sky=new Co(t);let i=this.sky;this.scene.add(i.mesh,i.sun,i.sun.target,i.hemi),this.world=new ir(this.scene,t),this.traffic=new zo(this.scene,this.world),this.people=new Bo(this.scene,this.world,n.touch?20:28),this.wx=new Oo(this.scene),this.cam=new Qn(66,1,.045,3600),this.cam.rotation.order="YXZ",this.car3=new Et,this.car3.rotation.order="YXZ",this.scene.add(this.car3);{let r=this.lite?1:this.touch?1.25:1.5;this.mt=new Jn(640*r,220*r,{samples:0})}this.side=null,this.mt.texture.generateMipmaps=!1,this.mc=new Qn(30,640/220,.4,700),this.mc.rotation.order="YXZ",this.view="seat",this.post=null,this.look={x:0,y:0,tx:0,ty:0},this.t=0,this.frame=0,this.o={},this.o2={},this.inp={thr:0,brk:0,steer:0,assist:1},this.auto=!1,this.pace={lo:1,hi:1,y:1},this.setQ(2),this.trackKit()}setQ(t){if(this.q===t)return;this.q=t;let e=this.touch;this.sky.shadow(t>1?e?1536:2048:1024,t>1?e?20:24:16),this.post&&this.post.soft(t<2),this.world.far=this.lite?430:t>1?e?820:0:560,this.world.ahead=Math.min(this.world.ahead||960,this.world.far||1e9),this.mc.far=e?260:700,this.mc.updateProjectionMatrix(),this.sky.sun.shadow.map&&(this.sky.sun.shadow.map.dispose(),this.sky.sun.shadow.map=null),this.mirEvery=t>1&&!e?2:3}trackKit(){let t=this.world.g,e=new on(t.cone,new mt({color:"#f05a1a",roughness:.7}),24);e.count=0,e.castShadow=!0,e.frustumCulled=!1;let n=new on(t.box,new mt({color:"#1c1c1c",roughness:.9}),24);n.count=0,n.frustumCulled=!1,this.scene.add(e,n),this.cones={m:e,b:n,list:[]}}async load(t,e,n,i=()=>{}){this.ready=!1,t.drive=Uo[t.id],this.spec=t,this.opt=n,this.mode=n.road==="track"?"test":n.mode;let r=(n.mode==="free"||n.mode==="score")&&n.road!=="track"?n.seed||1+Math.floor(Math.random()*900):7;if(this.body&&(this.car3.remove(this.body,this.cab,this.glass),this.dispose(this.cab),this.dispose(this.glass),this.dispose(this.body)),this.cup&&(this.cup=null),i(.1),await Ii(),this.body=ls(t),this.paint(e),i(.25),await Ii(),this.cab=Oh(t,this.mt.texture),this.cab.userData.slim=this.touch,i(.45),await Ii(),this.glass=Ph(t),this.car3.add(this.body,this.cab,this.glass),this.cst=this.cab.userData.st,this.mode==="coffee"){this.cup=kh();let c=this.cst.E,h=t.cab.dash||{};this.cup.position.set(c.x+.27,c.y+(h.crest??-.255)+.004,c.z+(h.crestZ??-.98)+.1),this.cab.add(this.cup)}this.world.start(n.road,r,n.map),i(.55),await Ii(),this.sky.set(n.time,n.wea,n.road),this.world.light(this.sky,n.time),this.scene.environment=this.sky.env.texture,this.scene.environmentIntensity=this.sky.envI,this.scene.background=null,this.c=new Fo(t,t.drive),this.c.dist=0;let o=this.world.c;this.lane=o.lanes>1?o.lanes-1:0,n.road==="track"&&(this.lane=0),this.s=n.map?Math.max(40,n.from||40):n.road==="track"?60:70,this.world.here(this.s),this.lane=this.world.c.lanes>1?this.world.c.lanes-1:0,this.put(this.s);let a=0;for(;!this.world.update(this.s,24);)i(.55+.35*Math.min(1,++a/24)),await Ii();let l=n.map?18:o.cars??{coast:6,pass:4,highway:12,city:13,forest:0,track:0}[n.road];this.traffic.reset(this.mode==="time"?0:this.q>1?l:Math.ceil(l*.7),this.s,n.road),i(.94),await Ii(),this.exp=this.sky.exposure,this.tun=0,this.people.reset(this.pst(),n.wea),this.run={t:0,state:"go",off:0,hits:0,from:this.s,top:0,smoothA:0},(this.mode==="time"||this.mode==="coffee")&&(this.run.len=this.mode==="time"?3e3:2400,this.run.state="ready",this.run.wait=0),this.mode==="score"&&(this.run.len=o.limit>50?5e3:3e3),this.mode==="test"&&this.testStart(),this.look.x=this.look.y=this.look.tx=this.look.ty=0,this.cs=0,this.rest=!1,this.feel=new br,this.auto=!1,this.wheel=0,this.blink=0,this.head={x:0,y:0,z:0,yaw:0},this.stuck=0,this.rec=0,this.update(1e-4,!0),await this.warm(i),i(1),this.ready=!0}async warm(t){let e=this.r,n=this.world.samples(),i=this.view;n.position.set(0,0,-6),this.cam.add(n),this.scene.updateMatrixWorld(!0),this.cam.updateMatrixWorld(!0);let r=this.post?this.post.rt:null;this.post&&this.post.size(),e.setRenderTarget(r);try{await Do(e,this.scene,this.cam)}catch{}e.setRenderTarget(null),t(.98),await Ii(),this.view="seat",this.frame=0,this.render(),this.view=i,this.cam.remove(n),n.traverse(o=>{o.geometry&&o.geometry.dispose(),o.isInstancedMesh&&o.dispose()}),this.world.prep=o=>{let a=e.getRenderTarget();e.setRenderTarget(r);let l=null;try{l=e.compile(o,this.cam,this.scene)}catch{}return e.setRenderTarget(a),l},this.world.live=!0}dispose(t){t&&t.traverse(e=>{e.geometry&&e.geometry.dispose();let n=e.material;if(n){n.map&&n.map!==this.mt.texture&&n.map.image&&n.map.image.width!==64&&n.map.dispose();let i=n.userData.u;i&&i.uOrm&&(i.uOrm.value.dispose(),i.uEm.value.dispose()),n.dispose()}})}paint(t){this.body.userData.mat.envMapIntensity=.62;let e=this.body.userData.mat;e.userData.u.uPaint.value.set(t),e.userData.ext&&e.userData.ext.color.set(t)}size(t,e){this.w=t,this.h=e,this.world.pointMat.uniforms.k.value=e*this.r.getPixelRatio()*.9,this.wx.snow.material.uniforms.k.value=e*this.r.getPixelRatio()}laneD(t=this.lane){let e=this.world.c;return t=Math.min(t,e.lanes-1),e.oneway?(t+.5)*e.laneW:e.dirt?.25:(this.world.road.map?this.world.road.med(this.s+Math.min(14,this.c.vx*.7)):e.median)/2+(t+.5)*e.laneW}put(t){let e=this.world.surf(t,0,{}),n=this.laneD();this.c.reset(e.x+Math.cos(e.th)*n,e.z+Math.sin(e.th)*n,e.th),this.s=t,this.d=n,this.ld=n}rescue(){this.put(Math.max(this.s,30)),this.stuck=0,this.rec=1}pilot(t,e){let n=this.c,i=this.world,r=i.c,o=i.road,a=this.traffic,l=Math.max(n.vx,0),c=this.mode==="time",h=this.mode==="coffee",u=this.pst(),d=this.env.snow?.42:this.env.rain?.78:1,f=this.pl=this.pl||{a:n.ax,go:0,cool:3,back:0,w:0,iy:0},p=r.lanes;if(o.map)for(let Mt=40;Mt<60+l*6;Mt+=40)p=Math.min(p,o.prof(this.s+Mt).lanes);this.lane=Math.min(this.lane,r.lanes-1);let m=Mt=>!a.n||a.free({me:1,s:this.s,v:l,dir:1,k:{L:u.halfL*2}},Mt,u),x=a.n?a.leader(u):null;f.cool-=e;let _=99,g=c?1:this.pace.y,b=this.env.snow?.72:this.env.rain?.92:1;if(!c){let Mt=Ct=>{let Gt=o.map?o.prof(this.s+Ct):r,zt=dc(Gt,this.pace);return(g===0?Math.min(zt,(Gt.limit||100)*.98):zt)/3.6*(h?.9:1)*b};if(this.goal=Math.round(Mt(0)*3.6),_=Mt(0),o.map)for(let Ct=32;Ct<90+l*12;Ct+=32){let Gt=Mt(Ct);_=Math.min(_,Math.sqrt(Gt*Gt+2*.95*Ct))}}let v=_;_=Math.min(_,No(o,this.s,l,c?n.mu(this.env)*6.6:h?1.4:[1.6,2.2,2.9][g]*d,c?4.5:[1.1,1.3,1.5][g]*d,60+l*(c?7:9),c?0:this.ld??this.d));let E=v;!c&&(i.id==="city"||o.map)&&(f.wt=(f.wt||0)-e,f.wt<=0&&(f.wt=.4,f.wv=a.wave(this.s,l,_,this.t,u.halfL)),E=Math.min(v,f.wv),_=Math.min(_,f.wv));let T=c?9:h?1.1:[1.3,2,2.8][g]*Math.min(1,d+.2),y=[1.4,1.8,2.4][g]*d,w=_<v-1.2&&l>_-1.5&&_<E-.6?"\uCEE4\uBE0C \uAC10\uC18D":"\uC21C\uD56D",M=l<_?c?N((_-l)*.7,0,6):T*(1-Math.pow(l/Math.max(_,1),4)):N((_-l)*(c?.9:.55),c?-5:-2.4,0),S=!1;if(x){let Ct=(this.env.snow?[2.8,2.4,2]:this.env.rain?[2.8,1.8,1.5]:[2.2,1.5,1.2])[g],Gt=3.2+Math.max(0,l*Ct+l*(l-x.v)/(2*Math.sqrt(T*y))),zt=Math.max(x.g,.4),Ht=T*(1-Math.pow(l/Math.max(v,1),4)-Math.pow(Gt/zt,2)),J=Math.max(0,l-x.v),nt=J*J/(2*Math.max(x.g-2.5,.5));if(M=Math.min(M,N(Ht,-Math.max(x.g<6&&J>.5?3.5:2,Math.min(8,nt*1.5)),T)),M<-3.2&&(S=!0),Ht<.25&&x.v<v*.97&&x.g<12+l*(Ct+1.6)&&(w="\uC55E\uCC28 \uAC10\uC18D"),p>1&&!this.swap&&f.cool<0&&l>6&&x.v<v*[.6,.88,.93][g]&&x.g<26+l*[1.8,2.2,2.8][g]){let ut=(this.lane>0?[this.lane-1,this.lane+1]:[1]).find(dt=>dt<p&&m(dt)&&!a.slow(this.s,dt,x.v+[2.5,1.5,.8][g],[90,70,40+l][g],i));ut!==void 0?this.change(ut,1.5):f.cool=1}}!this.swap&&p>1&&this.lane<p-1&&l>6&&m(this.lane+1)&&!a.slow(this.s,this.lane+1,v*.88,95,i)?(f.back+=e,f.back>[4,6,12][g]&&f.cool<0&&this.change(this.lane+1,1.5)):f.back=0,this.lane>p-1&&!this.swap&&(m(p-1)?this.change(p-1,1.1):(this.blink=-1,l>7&&(M=Math.min(M,-1.1)))),this.swap>0&&(this.swap-=e,this.swap<=0&&(this.swap=0,m(this.next)?(f.moving=this.next>this.lane?2:1,this.lane=this.next,f.cool=[12,7,3.5][g]):(this.blink=0,f.cool=2.5)));let A=!1;if(i.id==="city"||o.map){let Mt=a.stop(this.s,1,this.t),Ct=(Mt-u.halfL-1)*(Mt<40?N(1-o.at(this.s+Math.min(Mt,6)*.5,this.o2).k*this.d,.5,1.5):1);if(Mt<60+l*6){let Gt=l*l/(2*Math.max(Ct,.25));if(Ct>-1.5&&!(a.yellow&&Gt>[4,3.4,2.5][g]*d&&l>3))if((Gt>.7||Ct<4)&&(w="\uC2E0\uD638 \uC815\uCC28"),Ct<.5)A=!0,M=Math.min(M,l>.6?-2.2:-.8);else if(Gt>.85||l<6){let zt=-Gt*(Gt>1.3?1.06:1);M=Math.min(M,l<5&&Ct>l*l/2.2+1?Math.min(.5,(Ct-l*l/2.2)*.1):zt),Gt>3.2&&(S=!0)}else M=Math.min(M,.1)}}(this.swap>0||f.moving)&&(w=this.swap>0&&this.next>this.lane||f.moving===2?"\uCC28\uB85C \uBCF5\uADC0":"\uCD94\uC6D4 \uC911"),f.wt2=(f.wt2||0)-e,w!==this.why&&(f.wt2<=0||w==="\uC2E0\uD638 \uC815\uCC28")&&(this.why=w,f.wt2=1.1),l<.4&&M>.15?(f.go+=e,f.go<.45&&!c&&(M=0)):l>1&&(f.go=0),l<1.1&&M<-.75&&!S&&!A&&!c&&(M=-.75);let C=c?40:h?.9:f.a<0?2.2:[.9,1.25,2][g],R=c||S?26:M<-2.6?6:h?.9:1.7;f.a+=N(M-f.a,-R*e,C*e),l<.15&&M<=.02&&(f.a=Math.min(f.a,0)),M=f.a;{let Mt=this.laneD();(this.ld===void 0||f.fresh===void 0)&&(this.ld=this.d,f.fresh=1,f.w=n.vx*Math.sin(n.yaw-this.o.th));let Ct=a.n?a.big(u):0;f.bias=kt(f.bias||0,Ct*.22,.8,e),Mt+=f.bias,Math.abs(Mt-this.ld)>.5&&a.n&&a.beside(u,Mt)&&(Mt=this.ld),f.q=f.q===void 0?this.ld:kt(f.q,Mt,2.6,e);let Gt=N(l/12,.05,1),zt=z(.8,1.15,Gt)*(c?1.6:1),Ht=c?3:.75,J=N(zt*zt*(f.q-this.ld)-2*zt*f.w,-Ht,Ht);f.w=N(f.w+J*e,-.12*l,.12*l),this.ld+=f.w*e,f.lac=J,f.moving&&Math.abs(this.laneD()-this.ld)<.35&&(f.moving=0,this.blink=0);let nt=o.map&&!this.swap&&!f.moving?o.next(this.s):null;nt&&nt.dir&&nt.m<90?(this.blink=nt.dir,f.tb=1):f.tb&&!this.swap&&(f.tb=0,f.moving||(this.blink=0))}let I=o.at(this.s+1+l*.1,this.o2).k,L=o.at(this.s+4+l*.22,this.o2).k,D=(I+L)/2,U=D/Math.max(.4,1-D*this.ld)+(l>3?f.lac/(l*l):0),F=o.at(this.s,this.o2).th+Math.atan2(f.w,Math.max(l,3))-n.yaw;F=Math.atan2(Math.sin(F),Math.cos(F)),F+=Math.atan2(n.vy,Math.max(l,4))*-.8;let H=N(this.ld-this.d,-1.5,1.5);f.iy=N(f.iy+(l>3?H*e*.012:0),-.02,.02);let V=Math.atan(n.wb*U)*(1+l*l*.0011)+N(F,-.6,.6)*z(.75,.36,N(l/30,0,1))+Math.atan(H*1/(l+3.5))+f.iy-(n.r-l*U)*.03;f.st=kt(f.st??n.st,V,c?40:18,e),t.steer=N(f.st/Math.max(n.dmax||.1,.02),-1,1),t.ff=0,t.analog=1;let G=this.o.g*9.81,pt=Math.min(n.d.ev?n.d.F/n.d.m:n.d.T*.72*n.d.gears[n.gear-1]*n.d.fd*.9/n.R/n.d.m,n.d.P*1e3/Math.max(l,6)/n.d.m),yt=.11+(this.env.dirt?.15:this.env.snow?.11:0)+l*l*.6*n.d.cd/n.d.m,Lt=n.d.ev?n.d.regen*.62*K(.3,5,l)*(1-K(20,60,l)*.55):.35,jt=M+G+yt;f.i=N((f.i||0)*(1-e*.15)+(M-n.ax)*e*.5,-.8,.8);let j=jt+f.i,It=11.57*Math.min(1,n.mu(this.env)+.12);j>=0?(t.thr=N(j/pt+(n.d.ev?.04:0),0,c?1:.85),t.brk=0):-j<Lt?(t.thr=n.d.ev?.04*(1+j/Lt):0,t.brk=0):(t.thr=0,t.brk=N((-j-Lt*(n.d.ev?1:.6))/It,0,1)),l<.3&&M<.12&&(t.thr=0,t.brk=.35,f.i=0),t.reverse=!1}flow(){let t=this.env&&this.env.snow?.72:this.env&&this.env.rain?.92:1;this.traffic.flow=e=>uc(e)/3.6*t,this.traffic.want=this.auto?(this.goal||0)/3.6:0}change(t,e){this.blink=t<this.lane?-1:1,this.swap=e,this.next=t,this.pl.back=0}pst(){return{s:this.s,d:this.d,td:this.auto&&this.swap<=.4&&this.ld!==void 0?this.laneD():this.d+(this.blink?this.blink*1.2:0),v:this.c.vx,x:this.c.x,z:this.c.z,halfL:this.spec.body.L/2,halfW:this.spec.body.W/2}}update(t,e){this.world.here(this.s);let n=this.c,i=this.world,r=i.c,o=i.road,a={...this.inp};t=Math.min(t,.05),this.t+=t,this.frame++;let l=this.run,c=this.opt.wea,h=this.env=this.env||{},u=o.map?o.edge(this.s):o.half+r.shoulder,d=Math.abs(this.d)>u+.2,f=o.zone(this.s,"tunnel");Object.assign(h,{rain:c==="rain"&&!f,snow:c==="snow"&&!f,dirt:!!r.dirt,off:d&&i.id!=="city",city:i.id==="city",s:this.s,go:l.state!=="ready"&&l.state!=="count"}),i.surf(this.s,this.d,this.o);let p=n.yaw-this.o.th;h.grade=this.o.g*Math.cos(p),h.bank=this.o.bank,a.auto=this.auto;let m=Math.max(n.vx,0),x=((h.dirt||h.off?.016:.0035)*K(1,14,m)+.02*N((Math.abs(n.slipF||0)-.07)/.12,0,1)*K(4,12,m))*(.6+n.d.buzz*.6);if(this.rum=x*(Math.sin(this.t*71)+Math.sin(this.t*113+1)+Math.sin(this.t*47+2))*.5,this.auto&&l.state!=="done")this.pilot(a,t),this.feel.w=N(n.st/Math.max(n.dmax||.1,.02),-1,1),this.feel.gas=n.thr,this.feel.brk=n.brk;else{this.ld=this.d,this.pl=null,this.swap=0,l.state==="done"&&(a.thr=0,a.brk=.35);let y=this.feel,w=Math.max(n.vx,0),M=a.help??0,S=n.d,A=a.brk;n.vx>1.7||l.state==="done"?this.rest=!1:A<.05&&(this.rest=!0),!a.touch&&this.rest&&A>.3&&n.vx<1.6&&a.thr<.05?(this.cs+=t,(this.cs>.12||n.vx<-.2)&&(a.reverse=!0,a.thr=A,a.brk=0)):a.touch&&a.rev?(a.reverse=n.vx<.6,!a.reverse&&a.thr>.05&&(a.brk=Math.max(a.brk,a.thr),a.thr=0),a.brk>.05&&(a.thr=0),this.cs=0):n.vx<-.3&&a.thr>.05?(a.brk=a.touch?a.thr:Math.max(.6,a.thr),a.thr=0):this.cs=0;let C=S.ev?S.F/S.m:Math.min(S.T*S.gears[0]*S.fd*.8/n.R/S.m,11);a.thr=y.throttle(a.thr,a.reverse?3:C,t,a.digital),a.brk=y.brake(a.brk,t,a.digital),a.brk<.6&&w<2.6&&(a.brk*=z(.5,1,w/2.6)+(w<.35?.6:0));{let I=Math.abs(a.steer),L=I<.06?1:a.tap?.75:a.rim?z(.45,0,N((I-.06)/.4,0,1)):0;this.aid=kt(this.aid??1,L,I<.06?3.5:14,t)}a.steer=y.wheel(a.steer,w,t,a.free,S.quick,a.rim,a.tap);let R=Math.abs(a.steer);{let I=(this.mode==="time"?10:z(6.6,3.8,N((w-9)/20,0,1)))*Math.min(1,n.mu(h)+.1),L=Math.atan(n.wb*I/Math.max(w*w,1))*(1+w*w*.0011)+.004;a.steer*=Math.min(1,L/Math.max(n.dmax||.3,.02))}if(a.ff=0,M>0&&n.vx>3){let I=o.at(this.s+4+n.vx*.32,this.o2).k,L=Math.cos(p)>0?1:-1,D=Math.sin(this.o2.th-n.yaw),U=Math.min(1,R*1.6),O=z(1,.55,U),F=o.half+r.shoulder*.4-this.spec.body.W/2,H=r.lanes>1&&r.oneway?.6:-F,V=this.d>F?F-this.d:this.d<H?H-this.d:0;a.ff=(Math.atan(n.wb*I*(1+n.vx*n.vx*.0011))*.9*M*O+(N(D,-.35,.35)*z(.03,.27,this.aid)+N(V,-1,1)*.03)*Math.min(1,M*1.5))*L*(d?.4:1)}}a.assist=a.assist??1,e||n.step(t,a,h),this.lastInp=a;let _=o.project(n.x,n.z,this.s);this.s=Math.max(_.s,2),this.d=_.d,o.ensure(this.s+1600),e||i.update(this.s,this.view==="seat"&&this.frame%this.mirEvery===0?0:this.touch?1.6:2.2),i.surf(this.s,this.d,this.o);let g=this.o;h.scrape=!1;{let y=this.spec.body.W/2,w=o.zone(this.s,"bridge"),S=f||w||r.rails||i.id==="ramp"||i.id==="highway"||i.id==="coast"&&this.d>0||i.id==="city"||i.id==="pass"&&this.railAt()?u-.18-y+(i.id==="city"?.5:0):u+(i.id==="track"?60:5.5),A=-S;(i.id==="highway"||r.rails)&&(A=Math.max(.4,(o.map?o.med(this.s):r.median)/2-.45)+y),i.id==="coast"&&!f&&!w&&(A=-(u+3.2));let C=this.d>S?this.d-S:this.d<A?this.d-A:0;if(C){let R=Math.cos(g.th),I=Math.sin(g.th),L=(n.vx*Math.sin(n.yaw)+n.vy*Math.cos(n.yaw))*R+(-n.vx*Math.cos(n.yaw)+n.vy*Math.sin(n.yaw))*I;if(n.x-=R*C,n.z-=I*C,L*C>0){let D=Math.abs(L),U=n.vx*Math.sin(n.yaw)+n.vy*Math.cos(n.yaw)-R*L*1.25,O=-n.vx*Math.cos(n.yaw)+n.vy*Math.sin(n.yaw)-I*L*1.25;n.vx=U*Math.sin(n.yaw)-O*Math.cos(n.yaw),n.vy=U*Math.cos(n.yaw)+O*Math.sin(n.yaw),n.vx*=1-Math.min(.5,D*.03),n.r+=N(-p*2.4,-1.2,1.2)*.5,D>1.4&&!this.hitCd&&(this.snd.hit("crash",N(D/9,.15,1)),this.shake=N(D*.012,.01,.09),l.hits++,this.hitCd=.4)}h.scrape=Math.abs(n.vx)>3}}this.hitCd=Math.max(0,(this.hitCd||0)-t)||0;let b=this.pst(),v=this.traffic.n?(this.flow(),this.traffic).update(t,b,this.t):null;if(v&&v.dist<12){let y=this.traffic.hit(b);if(y&&!this.hitCd){let w=n.vx-y.v*y.dir;Math.abs(w)>.8&&(this.snd.hit("crash",N(Math.abs(w)/14,.2,1)),this.shake=N(Math.abs(w)*.008,.01,.1),l.hits++);let M=y.s>this.s?1:-1;if(Math.abs(y.s-this.s)>2.4)n.vx=y.dir>0?y.v-M*1.2:-1.5,y.v=Math.max(0,y.v+(y.dir>0?w*.4:0));else{let S=this.d>y.d?1:-1;n.vy+=S*2.2,n.vx*=.92}this.hitCd=.5}}this.people.update(t,b,this.t);let E=d&&i.id!=="city"?Math.max(g.sy-.6,o.height(n.x,n.z))+.02:g.sy;this.y=e?E:kt(this.y,E,d?12:40,t);let T=this.car3;T.position.set(n.x,this.y+n.heave*.5,n.z),T.rotation.set(Math.atan(g.g)*Math.cos(p)-n.pitch,-n.yaw,n.rollA-Math.atan(g.bank)*Math.cos(p)),T.updateMatrixWorld(!0),this.rules(t,n,a),this.modes(t,n,v),this.camera(t,n,p),this.lights(t,n,f),this.cabin(t,n,a,h,v),i.lamps(this.s,t),this.frame%8===0&&i.signals(this.t),i.turn(t),Rt.uTime.value=this.t,l.top=Math.max(l.top,n.vx*3.6),d&&Math.abs(n.vx)<2||Math.cos(p)<-.2||h.scrape&&Math.abs(n.vx)<1?this.stuck+=t:this.stuck=0}railAt(){let t=Math.floor(this.s/8);if(this._rk===t+(this.d>0?.5:0))return this._rv;this._rk=t+(this.d>0?.5:0);let e=this.world.road,n=e.at(this.s,{}),i=(e.half+this.world.c.shoulder+14)*Math.sign(this.d),r=n.x+Math.cos(n.th)*i,o=n.z+Math.sin(n.th)*i;return this._rv=e.height(r,o)<n.y-2.5}lights(t,e,n){let i=this.sky.night,r=i>.2||n||this.sky.over>0?1:0,o=this.body.userData.S,a=Fp.set(0,0,-1).transformDirection(this.car3.matrixWorld),l=Up.set(1,0,0).transformDirection(this.car3.matrixWorld);this.hl=kt(this.hl??r,r,6,t),Rt.uHL.value=this.hl*(i>.8?1.15:n?.5:.45),Rt.uHLp.value.set(0,.68,o.zN+.05).applyMatrix4(this.car3.matrixWorld),Rt.uHLf.value.copy(a),Rt.uHLr.value.copy(l);let c=this.body.userData.mat.userData.u;c.uHead.value=.5+this.hl*2,c.uTail.value=this.hl*.55+e.brk*2.2,Rt.uBrake.value=e.brk;let h=n?K(n.s0-4,n.s0+10,this.s)*(1-K(n.s1-10,n.s1+2,this.s)):0;this.tun=kt(this.tun,h,7,t),Rt.uTunIn.value=this.tun;let u=this.opt.time==="day"?1.5:this.opt.time==="night"?1:1.3,d=this.sky.exposure*z(1,u,h);this.exp=kt(this.exp,d,d>this.exp?1:1.5,t),this.r.toneMappingExposure=this.exp;let f=Rt.uCar.value.copy(this.car3.matrixWorld).invert(),p=this.cst;Rt.uCabin.value.set(p.half,p.open?0:1,p.roofY,p.wsZ);let m=(e.brk>.1&&i>.8,0);Rt.uAmb.value.setRGB(.01+m,.012,.016).multiplyScalar(i>.5?1.1:0)}cabin(t,e,n,i,r){let o=this.view==="seat",a=Math.tanh(e.st*14/2.75)*2.75;if(this.wheel=this.grab!==void 0&&!this.auto?kt(this.wheel||0,this.grab*1.5,34,t):kt(this.wheel||0,a,this.auto?12:30,t),this.blink){let c=this.t%.72<.36;c!==this.bk&&(this.bk=c,this.snd.hit(c?"tick":"tock"))}this.cab.visible=o,this.glass.visible=o;let l=e.vx*3.6;if(o){if(this.frame%5===0||!this.path){this.path=[];let u=this.world.road,d=Math.sin(e.yaw),f=Math.cos(e.yaw);for(let g=0;g<26;g++){u.at(this.s+g*14,this.o2);let b=this.o2.x-e.x,v=this.o2.z-e.z;this.path.push([b*f+v*d,b*d-v*f])}let p=null;for(let g=20;g<700;g+=20){let b=u.at(this.s+g,this.o2).k;if(Math.abs(b)>(this.world.c.lanes>1?9e-4:.008)){p=[g,b>0?"\uC624\uB978\uCABD":"\uC67C\uCABD"];break}}let m=u.map&&u.next(this.s);this.nextT=u.map?m?`${m.m>950?(m.m/1e3).toFixed(1)+" km":Math.round(m.m/10)*10+" m"} \uC55E ${m.dir?m.dir>0?"\uC624\uB978\uCABD":"\uC67C\uCABD":m.name}`:"\uACE7 \uB3C4\uCC29":this.world.id==="track"?"\uACE7\uC740 \uAE38":p?`${p[0]} m \uC55E ${p[1]}`:"\uD55C\uB3D9\uC548 \uACE7\uC740 \uAE38";let x=new Date,_=x.getHours();this.clock=`${_<12?"\uC624\uC804":"\uC624\uD6C4"} ${_%12||12}:${String(x.getMinutes()).padStart(2,"0")}`}let c=e.d,h=this.sky.night>.5?.9:.72;Hh(this.cab,{wheel:this.wheel+(this.rum||0),spd:Math.round(Math.abs(l)),kmh:Math.abs(l),rpm:e.rpm,red:c.red||c.fake&&c.fake.red||8e3,gear:e.vx<-.2||n.reverse?"R":c.ev?c.fake?String(e.gear):"D":Math.abs(l)<.5&&e.thr<.05?c.manual?"N":"D":String(e.gear),kwF:e.kwF,soc:Math.round(e.soc),range:Math.round((c.range||620)*e.soc/100),limit:this.world.c.limit,odo:((this.km||0)+e.dist/1e3).toFixed(1),odoM:e.dist,t:this.t,path:this.path,auto:this.auto?this.frame%4===0||!this.arn?this.arn=this.around():this.arn:null,place:this.world.road.map?this.world.road.name(this.s):this.world.c.name,next:this.nextT,clock:this.clock,temp:this.opt.wea==="snow"?"-3\xB0":this.opt.wea==="rain"?"13\xB0":this.opt.time==="night"?"9\xB0":"18\xB0",boost:e.boost,split:e.split,lit:h,roll:e.rollA,blink:this.blink,blinkOn:this.t%.72<.36,blinkFast:this.t%.12<.06},this.sky.night>.8?1:this.sky.night*.7+this.tun*.5),Lh(this.glass,t,this.env.rain||this.env.snow?this.opt.wea:"clear",e.vx,this.sky.night,this.sky,()=>this.snd.hit("wipe"))}if(this.cup){let c=e.ax+9.81*-this.o.g*.25,h=Dh(this.cup,t,e.ax+e.bump*30,e.ay+e.bump*18);this.spill=h>0?.5:Math.max(0,(this.spill||0)-t)}this.snd.update(t,e,{open:this.cst.open,outside:!o,tunnel:this.tun>.4,city:i.city,dirt:i.dirt,off:0,rain:this.opt.wea==="rain"&&!this.world.road.zone(this.s,"tunnel"),snow:i.snow,scrape:i.scrape,pass:r&&r.dist<26&&(r.side<0||r.rel>5)?r:null,...i.off?{dirt:!0}:{}})}camera(t,e,n){let i=this.look,r=this.cam,o=this.w/this.h,a=o<1;i.x=kt(i.x,i.tx,12,t),i.y=kt(i.y,i.ty,12,t),this.shake=Math.max(0,(this.shake||0)-t*.12);let l=this.shake,c=e.bump,h=this.fov||1,u=a?N(2*Math.atan(Math.tan(.36)/o)*57.3,62,84):o>1.9?58:z(74,62,N((o-1)/.8,0,1)),d=N(e.vx/60,0,1);r.parent!==null&&this.view==="back"&&this.scene.attach(r);let f=u*h+d*5;if(this.view==="seat"){r.parent!==this.car3&&this.car3.add(r);let x=this.cst.E,_=this.head;_.x=kt(_.x,N(-e.ay*.0045,-.035,.035),5,t),_.z=kt(_.z,N(e.ax*.0055,-.05,.05),5,t),_.y=kt(_.y,-e.heave*.35+c*.1,18,t);{let b=this.world.road.at(this.s+6+Math.max(e.vx,0)*1.1,this.o2).k;_.yaw=kt(_.yaw,N(e.st*.5+e.r*.09+(Math.cos(n)>0?b*Math.min(e.vx,24)*.5:0)+(this.blink&&this.swap?this.blink*.05:0),-.27,.27),2.8,t)}r.position.set(x.x+_.x+Math.sin(i.x)*.1+(Math.random()-.5)*l*.5,x.y+_.y+(Math.random()-.5)*l*.5,x.z+_.z-Math.abs(Math.sin(i.x))*.06);let g=a?-.2:o>1.9?-.13:-.16;r.rotation.set(g+i.y+e.pitch*.55+c*.012,-_.yaw-i.x,-e.rollA*.55)}else if(this.view==="hood"){r.parent!==this.car3&&this.car3.add(r);let x=this.body.userData.S;r.position.set(0,Math.max(x.top(x.gz0-.25)+.16,.98)-e.heave*.3,x.gz0-.28),r.rotation.set(-.045+i.y,-i.x,-e.rollA*.4),f=(a?u:60)+d*7}else{r.parent!==this.scene&&this.scene.attach(r),this.cy=Dp(this.cy,e.yaw);let x=e.yaw+Math.atan2(e.vy,Math.max(e.vx,6))*.5-this.cy;x=Math.atan2(Math.sin(x),Math.cos(x)),this.cy+=x*(1-Math.exp(-5.5*t));let _=this.cy+i.x,g=(a?7.4:5.9)+this.spec.body.L*.1+d*.8,b=1.75+this.spec.body.H*.24+i.y*-3;r.position.set(e.x-Math.sin(_)*g,this.y+b,e.z+Math.cos(_)*g);let v=this.world.id==="city"||this.world.id==="track"?this.y:this.world.road.height(r.position.x,r.position.z);r.position.y=Math.max(r.position.y,v+.7),r.lookAt(e.x+Math.sin(e.yaw)*2.5,this.y+1,e.z-Math.cos(e.yaw)*2.5),f=(a?64:52)+d*8;for(let[E,T]of this.body.userData.wheels.entries())T.userData.spin.rotation.x=-e.wheelRot,E<2&&(T.rotation.y=-e.st)}this.sky.horizon(this.world.road,this.s),this.view!=="back"&&(this.cy=e.yaw),(Math.abs(r.fov-f)>.05||r.aspect!==o)&&(r.fov=f,r.aspect=o,r.updateProjectionMatrix()),r.updateMatrixWorld(!0),zl.setFromMatrixPosition(r.matrixWorld),Bl.set(Math.sin(e.yaw),0,-Math.cos(e.yaw));let p=this.sky.sun.shadow.camera.right;this.sky.follow(zl,Ol.copy(this.car3.position).addScaledVector(Bl,p*.55));let m=Vh.set(e.vx*Math.sin(e.yaw),0,-e.vx*Math.cos(e.yaw));this.wx.update(t,zl,m,this.opt.wea==="clear"&&this.world.c.petal?"petal":this.opt.wea,1-this.sky.night,this.tun>.3),this.wx.u.inn.value=this.view==="seat"?this.cst.open?1.3:1.9:.4,this.world.sea.visible&&this.world.sea.position.set(e.x,0,e.z)}rules(t,e,n){let i=this.run,r=this.world,o=r.c,a=r.road;if(!i||i.state!=="go"||this.mode!=="score")return;let l=i.safe||(i.safe={pt:100,log:{},man:0,all:0,cd:{},sp:0,lane:null,lt:0,bl:{"-1":-9,1:-9},ls:this.s,c:o,ch:0,gap:0}),c=e.vx,h=this.t;l.all+=t,this.blink&&(l.bl[this.blink]=h);let u=E=>E*96+28.4,d=this.spec.body.L/2,f=l.ls+d,p=this.s+d;l.ls=this.s,o!==l.c&&(l.c=o,l.ch=h);let m=o.laneW||3.3,x=(this.world.road.map?this.world.road.med(this.s):o.median)/2,_=this.d<x?-1:Math.min(o.lanes-1,Math.floor((this.d-x)/m));if(this.auto){l.lane=_,l.sp=0,l.gap=0;return}Math.abs(c)>1&&(l.man+=t);let g=(E,T,y)=>{h<(l.cd[E]||0)||(l.cd[E]=h+y,l.pt=Math.max(0,l.pt-T),l.log[E]=(l.log[E]||0)+1,this.onRule&&this.onRule(E,T))};c*3.6>(o.limit||100)+10&&h-l.ch>6?(l.sp+=t,l.sp>2.5&&(g("speed",5,14),l.sp=0)):l.sp=Math.max(0,l.sp-t*2);let b=Math.floor(p/96);if(c>1.2&&r.isCross(b)&&f<u(b)&&p>=u(b)&&r.signal(b,h)==="r"&&g("red",15,3),_!==l.lane){if(l.lt+=t,l.lt>.25){let E=l.lane;l.lane=_,l.lt=0,E!==null&&h-l.ch>3&&c>3&&!this.stuck&&(_<0&&!o.oneway&&!o.dirt&&o.median<.5?g("line",10,4):_>=0&&E>=0&&h-l.bl[_>E?1:-1]>1.6&&g("blink",3,2))}}else l.lt=0;let v=e.mu(this.env);if(e.ax<-6.6*Math.min(1,v)&&e.brk>.5){let E=this.traffic.n?this.traffic.leader(this.pst()):null;(!E||E.g>14)&&g("brake",3,6)}if(e.ax>5&&c<9&&c>1&&g("start",3,8),this.traffic.n&&c>11){let E=this.traffic.leader(this.pst());E&&E.g<c*.45&&E.v>c-3?(l.gap+=t,l.gap>3.5&&(g("gap",3,12),l.gap=0)):l.gap=Math.max(0,l.gap-t)}i.hits>(l.hits||0)&&(l.hits=i.hits,g("hit",20,1.5))}around(){let t=this.c,e=this.world.road,n=this.world.c,i=Math.sin(t.yaw),r=Math.cos(t.yaw),o=(m,x)=>[(m-t.x)*r+(x-t.z)*i,(m-t.x)*i-(x-t.z)*r],a=(m,x=-14,_=92,g=6)=>{let b=[];for(let v=x;v<=_;v+=g){let E=e.pos(Math.max(0,this.s+v),typeof m=="function"?m(v):m,this.o2);b.push(o(E.x,E.z))}return b},l=[],c=(e.map?e.med(this.s):n.median)/2;for(let m=n.oneway?0:-n.lanes;m<=n.lanes;m++)(n.oneway||m>=0)&&l.push([a(n.oneway?m*n.laneW:c+m*n.laneW),m===0||m===n.lanes?1:0]);let h=this.auto?this.laneD():this.d,u=Math.max(18,t.vx*3.2),d=this.auto?a(m=>{let x=N(m/u,0,1),_=x*x*(3-2*x);return z(this.d,h,_)},0,20+t.vx*2.6,4):null,f=[];for(let m of this.traffic.n?this.traffic.list:[]){if(m.hide)continue;let x=o(m.x,m.z);if(x[1]>-18&&x[1]<95&&Math.abs(x[0])<22){let _=this.world.road.at(m.s,this.o2).th+(m.dir<0?Math.PI:0)-t.yaw;f.push([x[0],x[1],m.k.W,m.k.L,_,m.brake>.5?1:0,m.blink?m.blink:0])}}let p=this.world.id==="city"||e.map?this.traffic.stop(this.s,1,this.t):999;return{L:l,plan:d,cars:f,stop:p<90?o(...(()=>{let m=e.pos(this.s+p,c+n.lanes*n.laneW/2,this.o2);return[m.x,m.z]})()):null,w:n.lanes*n.laneW,me:[this.spec.body.W,this.spec.body.L],blink:this.blink}}hub(){if(this.view!=="seat"||!this.cst)return null;let t=Ol.setFromMatrixPosition(this.cst.tiltG.matrixWorld),e=Vh.set(this.cst.S&&0,0,0);if(t.project(this.cam),t.z>1)return null;let n=(t.x*.5+.5)*this.w,i=(.5-t.y*.5)*this.h,r=Bl.set(.18,0,0).applyMatrix4(this.cst.tiltG.matrixWorld).project(this.cam);return{x:n,y:i,r:Math.abs((r.x*.5+.5)*this.w-n)}}modes(t,e,n){let i=this.run,r=this.mode;if(i.t+=t,this.world.road.map&&i.state==="go"){i.time=(i.time||0)+t;let o=this.world.road;i.left=Math.max(0,o.end-this.s),i.prog=N(this.s/o.end,0,1),i.left<8&&this.finish({time:i.time,trip:1,km:(this.s-i.from)/1e3,safe:i.safe});return}if(r!=="free"){if(r==="score"){if(i.state!=="go")return;i.time=(i.time||0)+t,i.left=Math.max(0,i.len-(this.s-i.from)),i.prog=N(1-i.left/i.len,0,1),i.left<=0&&this.finish({time:i.time,km:i.len/1e3,safe:i.safe,score:1});return}if(r==="test")return this.test(t,e);i.state==="ready"?(i.wait+=t,i.wait>.8&&(i.state="count",i.n=3,i.wait=0,this.snd.hit("beep"))):i.state==="count"?(i.wait+=t,i.wait>.85&&(i.wait=0,i.n--,i.n>0?this.snd.hit("beep"):(i.state="go",i.time=0,i.from=this.s,this.snd.hit("go")))):i.state==="go"&&(i.time+=t,i.prog=N((this.s-i.from)/i.len,0,1),i.jerk=kt(i.jerk||0,Math.hypot(e.ax,e.ay),3,t),i.prog>=1?this.finish({time:i.time,cup:this.cup?this.cup.userData.fill:null}):r==="coffee"&&this.cup.userData.fill<.02&&this.finish({time:i.time,cup:0}))}}finish(t){let e=this.run;e.state!=="done"&&(e.state="done",t.hits=e.hits,e.res=t,this.snd.hit("done"),this.onDone&&this.onDone(t))}testStart(){let t=this.run;t.state="count",t.n=3,t.wait=-.6,t.stage=0,t.res={},this.setCones([])}setCones(t){let e=this.cones,n=this.world.dummy;e.list=t.map(i=>({...i,hit:0,v:0})),e.m.count=e.b.count=t.length,this.coneSync()}coneSync(){let t=this.cones,e=this.world.dummy;t.list.forEach((n,i)=>{e.position.set(n.x,n.y+n.h0||n.y,n.z),e.position.y=n.y+(n.h||0),e.rotation.set(n.rx||0,0,n.rz||0),e.scale.setScalar(1),e.updateMatrix(),t.m.setMatrixAt(i,e.matrix),e.scale.set(.38,.035,.38),e.updateMatrix(),t.b.setMatrixAt(i,e.matrix)}),t.m.instanceMatrix.needsUpdate=t.b.instanceMatrix.needsUpdate=!0}test(t,e){let n=this.run,i=e.vx*3.6;if(n.state==="count"){n.wait+=t,n.wait>.85?(n.wait=0,n.n--,n.n>0?this.snd.hit("beep"):(n.state="go",n.stage=1,n.time=0,n.move=0,this.snd.hit("go"))):n.n===3&&n.wait<0&&n.wait+t>=0&&this.snd.hit("beep");return}if(n.state==="go"){if(n.stage===1)e.vx>.15&&(n.time+=t),i>=100&&(n.res.acc=n.time,n.stage=2,n.b0=null,this.snd.hit("done"));else if(n.stage===2)if(e.brk>.25&&n.b0===null&&(n.b0=e.dist,n.bv=e.vx),n.b0!==null&&e.vx<.25){n.res.brk=(e.dist-n.b0)*Math.pow(27.78/Math.max(n.bv,5),2),n.stage=3,n.wait=0;let r=[],o=this.s+60;for(let a=0;a<10;a++){let l=this.world.road.pos(o+a*20,4.5,{});r.push({x:l.x,y:this.world.surf(o+a*20,4.5,{}).sy,z:l.z,s:o+a*20})}this.setCones(r),n.s0=o-12,n.s1=o+180+8,n.on=!1,n.time=0,n.miss=0,n.side=0,this.snd.hit("chime")}else n.b0!==null&&e.brk<.05&&e.vx>3&&(n.b0=null);else if(n.stage===3){!n.on&&this.s>n.s0&&(n.on=!0,n.time=0,n.gi=0),n.on&&(n.time+=t);let r=this.cones,o=this.spec.body.W/2,a=this.spec.body.L/2,l=Math.sin(e.yaw),c=-Math.cos(e.yaw),h=!1;for(let u of r.list)if(u.hit)u.hit<2&&(u.vy-=9.8*t,u.h=Math.max(0,(u.h||0)+u.vy*t),u.x+=u.vx*t,u.z+=u.vz*t,u.rx=(u.rx||0)+t*7,u.h<=0&&u.vy<0&&(u.vy*=-.3,u.vx*=.6,u.vz*=.6,Math.abs(u.vx)+Math.abs(u.vz)<.6&&(u.hit=2,u.rx=1.45)),h=!0);else{let d=u.x-e.x,f=u.z-e.z,p=d*l+f*c,m=d*-c+f*l;Math.abs(p)<a+.1&&Math.abs(m)<o+.12&&(u.hit=1,u.vx=l*e.vx*.8+-c*Math.sign(m)*2,u.vz=c*e.vx*.8+l*Math.sign(m)*2,u.vy=2.6,n.miss++,this.snd.hit("bump",.7))}for(h&&this.coneSync();n.on&&n.gi<r.list.length&&this.s>r.list[n.gi].s;){let u=this.d>4.5?1:-1;n.side&&u===n.side&&n.miss++,n.side=u,n.gi++}this.s>n.s1&&(n.res.sla=n.time+n.miss*1,n.res.miss=n.miss,this.finish(n.res))}}}render(){let t=this.r,e=this.view;if(e==="seat"&&this.frame%this.mirEvery===0){let i=Ol.set(0,this.cst.E.y+.06,this.body.userData.S.zT*.55).applyMatrix4(this.car3.matrixWorld);this.mc.position.copy(i),this.mc.rotation.set(-.02,Math.PI-this.c.yaw,0),this.mc.updateMatrixWorld(!0),this.car3.visible=!1;let r=t.shadowMap.autoUpdate,o=this.wx.rain.visible,a=this.wx.snow.visible;t.shadowMap.autoUpdate=!1,this.wx.rain.visible=this.wx.snow.visible=!1;let l=this.sky.mesh.position.clone();this.sky.mesh.position.copy(i),this.sky.mesh.updateMatrixWorld(),t.setRenderTarget(this.mt),t.render(this.scene,this.mc),t.setRenderTarget(null),this.sky.mesh.position.copy(l),t.shadowMap.autoUpdate=r,this.car3.visible=!0,this.wx.rain.visible=o,this.wx.snow.visible=a}let n=this.post;n?(n.begin(),t.render(this.scene,this.cam),n.end(this.look2)):t.render(this.scene,this.cam),e==="seat"&&this.side&&this.side.length&&this.sides(t)}sides(t){if(!this.sq){let o=new xt;o.setAttribute("position",new lt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]);let a=new Ce({uniforms:{t:{value:this.mt.texture},uv4:{value:new He},sz:{value:new Q},rad:{value:12}},vertexShader:"varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 vU; uniform sampler2D t; uniform vec4 uv4; uniform vec2 sz; uniform float rad; void main(){ vec2 q=abs(vU-.5)*sz-(sz*.5-rad); float d=length(max(q,0.))+min(max(q.x,q.y),0.)-rad; float a=clamp(.5-d,0.,1.); if(a<=0.) discard; gl_FragColor=vec4(texture2D(t,vec2(mix(uv4.x,uv4.y,vU.x),mix(uv4.z,uv4.w,vU.y))).rgb,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!0});this.sq=new ot(o,a),this.sq.frustumCulled=!1,this.ss=new Je,this.ss.add(this.sq),this.sc=new si(-1,1,1,-1,0,1)}let e=this.sq.material.uniforms,n=t.autoClear,i=t.shadowMap.autoUpdate,r=t.getPixelRatio();t.autoClear=!1,t.shadowMap.autoUpdate=!1,e.t.value=this.mt.texture;for(let o of this.side){let a=1.1345454545454545/(o.w/o.h),l=N(.42-a*.5,.02,.4);t.setViewport(o.x,this.h-o.y-o.h,o.w,o.h),o.s<0?e.uv4.value.set(1,.61,l,l+a):e.uv4.value.set(.39,0,l,l+a),e.sz.value.set(o.w*r,o.h*r),e.rad.value=o.r*r,t.render(this.ss,this.sc)}t.setViewport(0,0,this.w,this.h),t.autoClear=n,t.shadowMap.autoUpdate=i}},Dp=(s,t)=>s===void 0?t:s,Fp=new us,Up=new us,zl=new us,Bl=new us,Ol=new us,Vh=new us;var ds=s=>Array.from({length:s},(t,e)=>e*720/s),Np={solgae:{fire:ds(6),jit:.05,tau:1.5,pipe:.0052,fb:.32,body:[[118,3,.9],[310,4,.75],[920,3,.35],[2100,2,.12]],drive:1.6,air:.1,vol:.62,ins:2300,bank:.06},gureum:{fire:[0,90,180,270,360,450,540,630],jit:.04,tau:2.6,pipe:.0082,fb:.28,body:[[72,3,1.1],[160,3,.5],[420,2,.15]],drive:1.1,air:.05,vol:.34,ins:620,bank:.22,br:700},dambi:{fire:ds(6),jit:.09,tau:1.15,pipe:.0034,fb:.42,body:[[210,5,.8],[520,6,1],[1350,5,.75],[2900,3,.35]],drive:2.3,air:.17,vol:.72,ins:5200,bank:.12,rattle:.14,br:2600},salk:{fire:[0,144,288,432,576],jit:.1,tau:1.5,pipe:.0058,fb:.4,body:[[95,3,.9],[265,5,1],[700,4,.55],[1700,3,.2]],drive:2,air:.12,vol:.64,ins:2800,bank:.16,turbo:1},dungji:{fire:ds(4),jit:.05,tau:1.9,pipe:.0066,fb:.22,body:[[92,2.4,.8],[240,3,.45],[610,2,.16]],drive:1.2,air:.07,vol:.4,ins:900,bank:.05,br:1e3},bawi:{fire:ds(4),jit:.16,tau:1,pipe:.0074,fb:.3,body:[[84,3,1.1],[205,3,.8],[1150,6,.6],[2300,6,.45]],drive:2.6,air:.16,vol:.6,ins:1700,bank:.12,rattle:.5,br:2100},beom:{fire:[0,54,144,198,288,342,432,486,576,630],jit:.07,tau:.85,pipe:.0027,fb:.5,body:[[260,4,.7],[640,6,1],[1500,6,1.1],[3300,4,.6]],drive:3,air:.15,vol:.86,ins:9e3,bank:.16,pop:1,br:3400},baram:{fire:ds(4),jit:.07,tau:1.35,pipe:.0044,fb:.38,body:[[150,3,.8],[390,5,.9],[980,4,.5],[2400,3,.25]],drive:2.2,air:.16,vol:.62,ins:12e3,bank:.06,rattle:.12,br:2300},dokkaebi:{fire:ds(4),jit:.13,tau:1.5,pipe:.0061,fb:.46,body:[[88,4,1],[230,5,.9],[760,6,.8],[1900,5,.4]],drive:3.2,air:.12,vol:.55,ins:4200,bank:.2,pop:1,ev:1,whine:.35},yuseong:{ev:1,whine:1,tones:[[8,.5],[16.2,.22],[24.3,.15],[3,.4]],hum:[55,82.5,110.3],ins:1500,vol:.5},goyo:{ev:1,whine:.4,tones:[[9,.5],[18.1,.14]],hum:null,ins:1150,vol:.3},mulgyeol:{ev:1,whine:.6,tones:[[6,.5],[12.1,.3],[30.2,.06]],hum:[98,147],ins:1300,vol:.36}};function zp(s,t,e,n,i,r=1,o=1.1){let a=120/n,l=Math.max(8,Math.round(o/a)),c=Math.round(l*a*s),h=new Float32Array(c),u=ae(r*97+Math.round(n)),d=t.tau*(.55+.45*(1200/(n+700)))/1e3,f=t.fire.map(()=>1+(u()-.5)*t.bank*2.2),p=Math.min(c,Math.round(s*d*9));for(let y=0;y<l;y++)t.fire.forEach((w,M)=>{let S=(y+w/720)*a+(u()-.5)*t.jit*.0011,A=Math.round(S*s),C=f[M]*(1+(u()-.5)*t.jit*2)*z(.42,1,i),R=t.rattle||0;for(let I=0;I<p;I++){let L=I/s/d,D=L*Math.exp(1-L),U=D*Math.cos(L*1.7)+(u()-.5)*D*(t.air+(1-i)*.05)*2.4,O=R&&L<1.4?(u()-.5)*R*Math.exp(-L*3.2)*1.8:0;h[(A+I+c)%c]+=(U+O)*C}});let m=0;for(let y=0;y<c;y++)m+=h[y];m/=c;for(let y=0;y<c;y++)h[y]-=m;let x=Math.round(t.pipe*s),_=new Float32Array(c),g=0;for(let y=0;y<2;y++)for(let w=0;w<c;w++){let M=_[(w-x+c)%c];g+=(M-g)*.42,_[w]=h[w]-g*t.fb}let b=new Float32Array(c);for(let y=0;y<c;y++)b[y]=_[y]*.3;for(let[y,w,M]of t.body){let S=2*Math.PI*Math.min(y,s*.45)/s,A=Math.sin(S)/(2*w),C=1+A,R=A/C,I=-2*Math.cos(S)/C,L=(1-A)/C,D=0,U=0,O=0,F=0;for(let H=0;H<2;H++)for(let V=0;V<c;V++){let G=R*(_[V]-U)-I*O-L*F;U=D,D=_[V],F=O,O=G,H&&(b[V]+=G*M*2.6*z(y>600?.35:.8,1,i))}}{let y=(t.br||1500)*z(.55,1,i)*(.75+.5*n/e),w=1-Math.exp(-6.283*y/s),M=0,S=0;for(let A=0;A<2;A++)for(let C=0;C<c;C++)M+=(b[C]-M)*w,S+=(M-S)*w,A?b[C]=S*.85+M*.15:C<0&&(b[C]=0)}let v=0;for(let y=0;y<c;y++)v+=b[y]*b[y];v=Math.sqrt(v/c)||1;let E=t.drive*z(.55,1,i)/(v*2.4),T=0;for(let y=0;y<c;y++)b[y]=Math.tanh(b[y]*E),T=Math.max(T,Math.abs(b[y]));for(let y=0;y<c;y++)b[y]*=.8/T;return b}function Wh(s,t,e){let n=Math.round(s*t),i=new Float32Array(n),r=ae(77),o=0,a=0,l=0;for(let h=0;h<n;h++){let u=r()*2-1;e==="pink"?(o=.997*o+u*.029,a=.985*a+u*.032,l=.95*l+u*.048,i[h]=(o+a+l+u*.02)*2.2):i[h]=u}let c=Math.round(s*.1);for(let h=0;h<c;h++){let u=h/c;i[h]=i[h]*Math.sqrt(u)+i[n-c+h]*Math.sqrt(1-u)}return i.subarray(0,n-c)}function Gh(s,t,e,n,i,r,o){let a=Math.round(s*t),l=new Float32Array(a),c=ae(n);for(let h=0;h<e*t;h++){let u=Math.floor(c()*a),d=i*Math.pow(r/i,c()),f=Math.pow(c(),2.6)*.9+.05,p=o*(.5+c()),m=Math.round(s*p*5);for(let x=0;x<m;x++){let _=x/s;l[(u+x)%a]+=f*Math.exp(-_/p)*(Math.sin(6.283*d*_)*.6+(c()-.5)*.9*Math.exp(-_/p*2))}}return l}var Xo=class{constructor(){this.on=!0,this.vol=.9,this.mixV={engine:1,road:1,rain:1}}async start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"}),n=e.sampleRate;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}this.out=e.createGain(),this.out.gain.value=this.on?this.vol:0;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=3.5,i.attack.value=.004,i.release.value=.18,this.out.connect(i),i.connect(e.destination),this.ext=e.createBiquadFilter(),this.ext.type="lowpass",this.ext.frequency.value=2500,this.ext.Q.value=.4,this.ext.connect(this.out),this.rev=e.createConvolver();let r=Math.round(n*1.9),o=e.createBuffer(2,r,n);for(let h=0;h<2;h++){let u=o.getChannelData(h),d=ae(5+h),f=0;for(let p=0;p<r;p++){let m=p/n;f+=(d()*2-1-f)*z(.75,.12,Math.min(1,m*1.1)),u[p]=f*Math.exp(-m*3.1)*(p<n*.012?0:1)}}this.rev.buffer=o,this.revG=e.createGain(),this.revG.gain.value=0,this.rev.connect(this.revG),this.revG.connect(this.out),this.eng=e.createGain(),this.eng.connect(this.ext),this.eng.connect(this.rev);let a=(h,u,d,f,p)=>{let m=e.createBuffer(1,h.length,n);m.copyToChannel(h,0);let x=e.createBufferSource();x.buffer=m,x.loop=!0;let _=e.createGain();_.gain.value=0;let g=x;if(d){let b=e.createBiquadFilter();b.type=d,b.frequency.value=f,b.Q.value=p||.7,x.connect(b),g=b,_.fil=b}return g.connect(_),_.connect(u),x.start(0,Math.random()*1.5),_.src=x,_},l=Wh(n,3.1,"pink"),c=Wh(n,2.3,"w");this.white=c,this.sr=n,this.roadLo=a(l,this.out,"lowpass",260,.8),this.roadHi=a(l,this.ext,"bandpass",820,.7),this.wind=a(c,this.out,"bandpass",620,.5),this.windHi=a(c,this.ext,"highpass",2600,.4),this.sq=a(c,this.ext,"bandpass",1050,14),this.sq2=a(c,this.ext,"bandpass",1480,16),this.scr=a(c,this.ext,"bandpass",2300,1.2),this.grav=a(Gh(n,2.6,420,3,500,3600,.004),this.ext),this.rain=a(Gh(n,3.3,520,9,900,5200,.0045),this.out),this.rainB=a(l,this.out,"bandpass",1900,.5),this.spray=a(c,this.ext,"highpass",3e3,.5),this.boost=a(c,this.out,"bandpass",2800,9),this.pass=a(l,this.out,"bandpass",500,.6),this.pan=e.createStereoPanner?e.createStereoPanner():null,this.pan&&(this.pass.disconnect(),this.pass.connect(this.pan),this.pan.connect(this.out)),this.amb=a(l,this.out,"lowpass",180,.5),this.ready=!0,this.pend&&this.car(this.pend),e.state!=="running"&&e.resume()}car(t){if(this.pend=t,!this.ready)return;let e=this.ctx,n=Np[t.id],i=t.drive;if(this.cur===t.id)return;this.cur=t.id;let r=this.voices||[];for(let a of r){a.g.gain.setTargetAtTime(0,e.currentTime,.05);try{a.s.stop(e.currentTime+.3)}catch{}}this.voices=[],this.sp=n,this.dr=i.fake||i,this.ext.frequency.setTargetAtTime(n.ins,e.currentTime,.05),this.extF=n.ins;let o=this.tok={};if(n.fire){let a=this.dr.red,l=this.dr.idle,c=[l,z(l,a,.2),z(l,a,.45),z(l,a,.72),a*.98],h=[];for(let d of[1,0])c.forEach((f,p)=>h.push([f,d,p]));let u=()=>{if(this.tok!==o||!h.length)return;let[d,f,p]=h.shift(),m=zp(this.sr,n,a,d,f,p+1),x=e.createBuffer(1,m.length,this.sr);x.copyToChannel(m,0);let _=e.createBufferSource();_.buffer=x,_.loop=!0;let g=e.createGain();g.gain.value=0,_.connect(g),g.connect(this.eng),_.start(),this.voices.push({s:_,g,rpm:d,load:f,i:p,refs:c}),setTimeout(u,8)};u()}if(n.ev){for(let[a,l]of n.tones||[[8,.4],[16.1,.15]]){let c=e.createOscillator();c.type=a>20?"triangle":"sine";let h=e.createGain();h.gain.value=0,c.connect(h),h.connect(this.out),c.start(),this.voices.push({s:c,g:h,tone:a,a:l})}for(let[a,l]of(n.hum||[]).entries()){let c=e.createOscillator();c.type="triangle",c.frequency.value=l;let h=e.createGain();h.gain.value=0,c.connect(h),h.connect(this.out),c.start(),this.voices.push({s:c,g:h,hum:l,j:a})}}}hit(t,e=1){if(!this.ready||!this.on)return;let n=this.ctx,i=n.currentTime,r=(a,l,c,h,u="bandpass",d=this.out,f)=>{let p=n.createBuffer(1,Math.round(this.sr*h),this.sr);p.copyToChannel(this.white.subarray(0,p.length),0);let m=n.createBufferSource();m.buffer=p;let x=n.createBiquadFilter();x.type=u,x.frequency.setValueAtTime(a,i),f&&x.frequency.exponentialRampToValueAtTime(f,i+h),x.Q.value=l;let _=n.createGain();_.gain.setValueAtTime(c*e,i),_.gain.exponentialRampToValueAtTime(1e-4,i+h),m.connect(x),x.connect(_),_.connect(d),m.start()},o=(a,l,c,h="sine",u,d=0)=>{let f=n.createOscillator();f.type=h,f.frequency.setValueAtTime(a,i+d),u&&f.frequency.exponentialRampToValueAtTime(u,i+d+c);let p=n.createGain();p.gain.setValueAtTime(1e-4,i+d),p.gain.linearRampToValueAtTime(l*e,i+d+.004),p.gain.exponentialRampToValueAtTime(1e-4,i+d+c),f.connect(p),p.connect(this.out),f.start(i+d),f.stop(i+d+c+.02)};if(t==="tick")r(2600,6,.22,.018),o(1350,.05,.02);else if(t==="tock")r(1700,6,.2,.02),o(900,.05,.022);else if(t==="horn")for(let a of[392,494]){let l=n.createOscillator();l.type="sawtooth",l.frequency.value=a*(this.hornK||1);let c=n.createBiquadFilter();c.type="lowpass",c.frequency.value=2100;let h=n.createGain();h.gain.setValueAtTime(0,i),h.gain.linearRampToValueAtTime(.12,i+.015),h.gain.setValueAtTime(.12,i+.32),h.gain.linearRampToValueAtTime(0,i+.4),l.connect(c),c.connect(h),h.connect(this.out),l.start(),l.stop(i+.42)}else if(t==="bump")o(62,.5,.16,"sine",38),r(300,.8,.35,.09,"lowpass");else if(t==="crash")r(900,.5,.9,.34,"lowpass",this.out,200),o(90,.6,.25,"triangle",40),r(3200,2,.25,.22);else if(t==="shift")o(95,.16,.06,"sine",60),r(1300,2,.05,.03);else if(t==="pop")for(let a=0;a<3;a++)setTimeout(()=>r(420+Math.random()*500,1.2,.5,.05,"bandpass",this.ext),30+a*(45+Math.random()*60));else t==="blow"?r(3800,1.5,.16,.24,"bandpass",this.out,1500):t==="wipe"?r(620,1.2,.07,.34,"bandpass",this.out,1050):t==="door"?(o(74,.75,.16,"sine",48),r(420,.8,.4,.07,"lowpass"),r(2400,3,.08,.03)):t==="chime"?(o(659,.07,.7),o(988,.055,.9,"sine",0,.13)):t==="auto"?(o(587,.06,.35),o(880,.06,.6,"sine",0,.11)):t==="off"?(o(880,.06,.3),o(587,.06,.55,"sine",0,.12)):t==="warn"?(o(740,.08,.16,"triangle"),o(740,.08,.2,"triangle",0,.2)):t==="beep"?o(1480,.07,.07,"square"):t==="go"?o(1760,.09,.35,"square"):t==="done"&&(o(784,.08,.5),o(988,.08,.5,"sine",0,.12),o(1318,.08,.9,"sine",0,.24))}update(t,e,n){if(!this.ready||!this.sp)return;let i=this.ctx,r=i.currentTime,o=this.sp,a=Math.abs(e.vx),l=a*3.6,c=(M,S,A=.05)=>M.gain.setTargetAtTime(Math.max(0,S),r,A),h=this.mixV,u=n.open?1:0,d=n.outside?1:0,f=d?14e3:z(o.ins,o.ins*1.5,e.thr);Math.abs(f-this.extF)>40&&(this.extF=f,this.ext.frequency.setTargetAtTime(f,r,.12)),c(this.revG,n.tunnel?.85*(u||d?1.4:.8):n.city?.08:0,.18);let p=n.off?0:1,m=N(e.shiftT>0?.1:e.limitCut>0?0:e.thr,0,1);this.load=kt(this.load||0,m,16,t);let x=Math.max(e.rpm,1),_=N((x-this.dr.idle||0)/(this.dr.red-this.dr.idle||1),0,1.1);for(let M of this.voices||[])if(M.refs){let S=M.refs,A=0,C=M.i;if(x<=S[0])A=C===0?1:0;else if(x>=S[4])A=C===4?1:0;else{let I=0;for(;x>S[I+1];)I++;let L=(x-S[I])/(S[I+1]-S[I]);C===I?A=Math.cos(L*1.5708):C===I+1&&(A=Math.sin(L*1.5708))}A*=M.load?Math.sqrt(this.load):Math.sqrt(1-this.load)*.8;let R=o.ev?K(0,6,l):1;c(M.g,A*o.vol*h.engine*p*R*z(.42,1,Math.max(_,this.load*.55))*(d?1.15:1),.03),M.s.playbackRate.setTargetAtTime(x/M.rpm*(1+Math.sin(r*31+C)*.0016),r,.02)}else if(M.tone){let S=a/2.2*M.tone*2+20;M.s.frequency.setTargetAtTime(Math.min(S,9e3),r,.03);let A=.25+.75*Math.abs(e.kwF);c(M.g,M.a*o.whine*.075*A*K(1,14,a)*(1-K(2600,7e3,S)*.75)*h.engine*p)}else M.hum&&(M.s.frequency.setTargetAtTime(M.hum*(1+a*.0052)*(1+e.thr*.02),r,.1),c(M.g,.05*o.vol*(.25+Math.max(0,e.kwF)*1.3)*K(0,5,a)*h.engine*p,.12));let g=z(1,.35,N((e.d.soft-.2)/1,0,1))*(.55+e.d.buzz*.5),b=n.dirt?1.5:n.snow?.6:n.tunnel?1.35:1,v=Math.pow(a/28,1.35);c(this.roadLo,.62*v*g*b*h.road),c(this.roadHi,.34*v*g*b*h.road*(d?1.6:1)),this.roadHi.fil.frequency.setTargetAtTime((n.snow?420:760)+a*7,r,.1);let E=.75+.25*Math.sin(r*.9)+.18*Math.sin(r*2.3+1),T=Math.pow(a/34,2.1);c(this.wind,.085*T*E*(u||d?3.4:e.d.ev?.85:.8)*h.road,.1),this.wind.fil.frequency.setTargetAtTime(420+a*14,r,.1),c(this.windHi,.05*T*E*(u||d?2.4:.7)*h.road,.1);let y=!n.dirt&&!n.snow?K(.085,.2,e.lat)*K(4,10,a)*(n.rain?.35:1)+e.spin*K(1,6,a)*.35*(n.rain?.3:1):0;c(this.sq,1.5*y,.05),c(this.sq2,.9*y,.06),this.sq.fil.frequency.setTargetAtTime(900+a*9+e.lat*500,r,.05),this.sq2.fil.frequency.setTargetAtTime(1300+a*12+e.lat*700,r,.05),c(this.scr,n.scrape?.25:0,.03),c(this.grav,(n.dirt||n.off?.55:0)*K(.6,14,a)*h.road);let w=n.rain&&!n.tunnel?1:0;if(c(this.rain,.34*w*(d?.5:1)*(1+a*.008)*h.rain,.25),c(this.rainB,.1*w*(1+a*.02)*h.rain,.25),c(this.spray,(n.rain?.085:0)*K(4,26,a)*h.rain),c(this.boost,o.turbo?.12*e.boost*e.boost:0),o.turbo&&this.boost.fil.frequency.setTargetAtTime(1500+e.boost*3200*(.4+_),r,.06),c(this.amb,(n.city?.18:.05)*(u||d?1.6:.7)*h.road,.4),n.pass){let M=n.pass;c(this.pass,N(6/(M.dist+3),0,1)*K(4,26,M.rel)*.75*(u||d?1.5:.8),.04),this.pass.fil.frequency.setTargetAtTime(420+M.rel*9*(M.side>0?1:.8),r,.05),this.pan&&this.pan.pan.setTargetAtTime(N(M.x,-1,1),r,.03)}else c(this.pass,0,.1);for(let M of e.ev)M==="up"&&(this.hit("shift",o.ev?.7:1),o.pop&&e.thr>.6&&this.hit("pop",.5),o.turbo&&this.wasB>.4&&this.hit("blow",.6)),M==="down"&&o.pop&&this.hit("pop",.35);o.turbo&&this.wasT>.5&&e.thr<.25&&e.boost>.45?(this.hit("blow"),this.wasT=0):this.wasT=Math.max(e.thr,(this.wasT||0)-t),this.wasB=e.boost,o.pop&&this.wasL>.7&&e.thr<.2&&_>.55?(this.hit("pop",.8),this.wasL=0):this.wasL=Math.max(e.thr,(this.wasL||0)-t*2)}set(t){this.on=t,this.ctx&&this.out.gain.setTargetAtTime(t?this.vol:0,this.ctx.currentTime,.05)}quiet(t){this.ctx&&this.out.gain.setTargetAtTime(t||!this.on?0:this.vol,this.ctx.currentTime,.12)}idle(t){this.ready&&this.update(t,Bp,{off:1})}},Bp={vx:0,thr:0,rpm:0,kwF:0,lat:0,spin:0,boost:0,shiftT:0,limitCut:0,ev:[],d:{soft:.5,buzz:0}};for(let s of Ue)s.cab=nh[s.id];var Z=(s,t=document)=>t.querySelector(s),_e=(s,t=document)=>[...t.querySelectorAll(s)],hi=document.body,jh="unjeonseok.v1",Be=/[?&]touch\b/.test(location.search)||matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches,Op={yuseong:3.2,solgae:5.5,gureum:6.6,dambi:3.9,salk:4.1,goyo:5.7,dungji:6.6,bawi:8.4,beom:2.8,dokkaebi:3.5,mulgyeol:4.8,baram:6.3},Hp=(()=>{try{return parent!==window&&parent.location.origin===location.origin}catch{return!1}})(),Vp=matchMedia("(display-mode: standalone),(display-mode: fullscreen)").matches||navigator.standalone===!0,gn=window.__boot||{lite:0,ok:!1,busy(){},lower(){},again(){return!1},fail(){},reset(){}},fi=gn.lite;er.lite=Be||fi>0;var B=Object.assign({car:"yuseong",color:{},road:"coast",time:"dusk",wea:"clear",mode:"free",view:"seat",steer:"wheel",fov:1,pic:"auto",vol:.9,snd:!0,help:0,sens:1,calm:1,wsz:1,kb:1,shift:"auto",voice:!0,lo:1,hi:1,sty:1,ret:1,mir:!0,fold:!1,best:{},lab:{},seen:0,km:{},way:"w",from:{}},(()=>{try{return JSON.parse(localStorage.getItem(jh))||{}}catch{return{}}})());B.ver!==19&&(B.ver>=17||(B.steer==="drag"&&(B.steer="wheel"),B.seen=Math.min(B.seen,1)),B.help=0,B.ver=19);Ue.some(s=>s.id===B.car)||(B.car="yuseong");!an[B.road]&&!/^trip[123]$/.test(B.road)&&(B.road="coast");if(B.maps!==4){B.maps=4,B.from={};for(let s of["w","h"]){let t=B.best[`safe.trip1.${s}`];B.best[`safe.trip1.${s}`]=B.best[`safe.trip2.${s}`]=void 0,t&&(B.best[`safe.trip3.${s}`]=t)}}var le=()=>{try{localStorage.setItem(jh,JSON.stringify(B))}catch{}},Wp={free:"\uC810\uC218 \uC5C6\uC774",score:"\uC810\uC218 \uBAA8\uB4DC",time:"\uAE30\uB85D \uC7AC\uAE30",coffee:"\uCEE4\uD53C \uC548 \uC3DF\uAE30"},jo={trip1:{name:{w:"\uB300\uC804\uC5D0\uC11C \uC0C8\uB86C\uB3D9",h:"\uC0C8\uB86C\uB3D9\uC5D0\uC11C \uB300\uC804"},say:{w:"\uD310\uC554\uC5D0\uC11C \uACE0\uC18D\uB3C4\uB85C\uB97C \uD0C0\uACE0 \uB0A8\uC138\uC885 \uB098\uB4E4\uBAA9\uC744 \uC9C0\uB098 \uC138\uC885\uC6D4\uB4DC\uAD50\uD68C\uAE4C\uC9C0 43 km",h:"\uB0A8\uC138\uC885\uC5D0\uC11C \uACE0\uC18D\uB3C4\uB85C\uB97C \uD0C0\uACE0 \uD310\uC554 \uB098\uB4E4\uBAA9\uC744 \uC9C0\uB098 \uB300\uC885\uB85C\uAE4C\uC9C0 42 km"},w:[["\uCC98\uC74C\uBD80\uD130",0],["\uACBD\uBD80\uACE0\uC18D\uB3C4\uB85C",8250],["\uD638\uB0A8\uACE0\uC18D\uB3C4\uB85C\uC9C0\uC120",17750],["\uC11C\uC0B0\uC601\uB355\uACE0\uC18D\uB3C4\uB85C",25850],["\uC138\uC885\uB85C",33500]],h:[["\uCC98\uC74C\uBD80\uD130",0],["\uC11C\uC0B0\uC601\uB355\uACE0\uC18D\uB3C4\uB85C",11300],["\uD638\uB0A8\uACE0\uC18D\uB3C4\uB85C\uC9C0\uC120",18400],["\uACBD\uBD80\uACE0\uC18D\uB3C4\uB85C",26100],["\uD310\uC554\uB3D9",39e3]]},trip3:{name:{w:"\uC2DC\uB0B4\uB85C \uC0C8\uB86C\uB3D9",h:"\uC2DC\uB0B4\uB85C \uB300\uC804"},say:{w:"\uACE0\uC18D\uB3C4\uB85C \uC5C6\uC774 \uACC4\uB8E1\uB85C, \uBD81\uC720\uC131\uB300\uB85C, \uC138\uC885\uB85C\uB97C \uC9C0\uB098 \uC138\uC885\uC6D4\uB4DC\uAD50\uD68C\uAE4C\uC9C0 31 km",h:"\uACE0\uC18D\uB3C4\uB85C \uC5C6\uC774 \uC138\uC885\uB85C, \uBD81\uC720\uC131\uB300\uB85C, \uACC4\uB8E1\uB85C\uB97C \uC9C0\uB098 \uB300\uC885\uB85C\uAE4C\uC9C0 31 km"},w:[["\uCC98\uC74C\uBD80\uD130",0],["\uC11C\uB300\uC804\uB124\uAC70\uB9AC",5168],["\uC720\uC131",13022],["\uBC18\uC11D\uB3D9",17718],["\uB300\uD3C9\uB3D9",26608]],h:[["\uCC98\uC74C\uBD80\uD130",0],["\uB300\uD3C9\uB3D9",5e3],["\uBC18\uC11D\uB3D9",13746],["\uC720\uC131",18636],["\uC11C\uB300\uC804\uB124\uAC70\uB9AC",26496]]},trip2:{name:{w:"\uB300\uC804\uC5D0\uC11C \uC7A5\uAD70\uBA74",h:"\uC7A5\uAD70\uBA74\uC5D0\uC11C \uB300\uC804"},say:{w:"\uD310\uC554\uC5D0\uC11C \uACE0\uC18D\uB3C4\uB85C\uB97C \uD0C0\uACE0 \uC11C\uC138\uC885 \uB098\uB4E4\uBAA9\uC744 \uC9C0\uB098 \uC7A5\uAD70\uBA74 DT\uC810\uAE4C\uC9C0 50 km",h:"\uC11C\uC138\uC885\uC5D0\uC11C \uACE0\uC18D\uB3C4\uB85C\uB97C \uD0C0\uACE0 \uD310\uC554 \uB098\uB4E4\uBAA9\uC744 \uC9C0\uB098 \uB300\uC885\uB85C\uAE4C\uC9C0 49 km"},w:[["\uCC98\uC74C\uBD80\uD130",0],["\uACBD\uBD80\uACE0\uC18D\uB3C4\uB85C",8250],["\uD638\uB0A8\uACE0\uC18D\uB3C4\uB85C\uC9C0\uC120",17750],["\uC11C\uC0B0\uC601\uB355\uACE0\uC18D\uB3C4\uB85C",25850],["\uC7A5\uAE30\uB85C",46100]],h:[["\uCC98\uC74C\uBD80\uD130",0],["\uC11C\uC0B0\uC601\uB355\uACE0\uC18D\uB3C4\uB85C",5400],["\uD638\uB0A8\uACE0\uC18D\uB3C4\uB85C\uC9C0\uC120",24700],["\uACBD\uBD80\uACE0\uC18D\uB3C4\uB85C",32450],["\uD310\uC554\uB3D9",45350]]}},Gp={trip1:"\uCD9C\uD1F4\uADFC\uAE38 \uC0C8\uB86C\uB3D9",trip3:"\uC0C8\uB86C\uB3D9 \uC2DC\uB0B4 \uAE38",trip2:"\uCD9C\uD1F4\uADFC\uAE38 \uC7A5\uAD70\uBA74"},Xp={coast:"\uC624\uB978\uCABD\uC73C\uB85C \uBC14\uB2E4\uAC00 \uB530\uB77C\uC624\uB294 \uAD7D\uC787\uAE38",pass:"\uB2E8\uD48D \uB4E0 \uC0B0\uC744 \uC624\uB974\uB0B4\uB9AC\uB294 \uD5E4\uC5B4\uD540",highway:"\uC138 \uCC28\uB85C\uB97C \uC2DC\uC6D0\uD558\uAC8C \uB2EC\uB9AC\uB294 \uAE38",city:"\uC2E0\uD638\uB4F1\uACFC \uAC04\uD310\uC774 \uC774\uC5B4\uC9C0\uB294 \uD070\uAE38",forest:"\uB098\uBB34 \uC0AC\uC774\uB85C \uB09C \uD759\uAE38",desert:"\uBD89\uC740 \uBC14\uC704\uC640 \uC120\uC778\uC7A5 \uC0AC\uC774\uC758 \uACE7\uC740 \uAE38",snow:"\uB208 \uB36E\uC778 \uC0B0\uC744 \uB118\uB294 \uAE38",bridge:"\uBC14\uB2E4 \uD55C\uAC00\uC6B4\uB370\uB97C \uAC74\uB108\uB294 \uC0AC\uC7A5\uAD50",blossom:"\uBC9A\uAF43 \uC78E\uC774 \uB0A0\uB9AC\uB294 \uC2DC\uACE8\uAE38",express:"\uBE4C\uB529 \uC232 \uC0AC\uC774\uB97C \uC9C0\uB098\uB294 \uB3C4\uC2DC\uACE0\uC18D\uB3C4\uB85C",field:"\uB3CC\uB2F4\uACFC \uB178\uB780 \uAF43\uBC2D, \uBA40\uB9AC \uBC14\uB2E4",track:"\uAC00\uC18D, \uAE09\uC81C\uB3D9, \uACE0\uAE54 \uD53C\uD558\uAE30\uB97C \uC7AC\uB294 \uACF3"},lr=["trip1","trip3","trip2","coast","desert","snow","bridge","blossom","express","field","pass","highway","city","forest","track"],ca=()=>jo[B.road],Qh=()=>B.road==="track"||ca()&&B.mode!=="score"?"free":B.mode,t0=()=>`safe.${B.road}${ca()?"."+B.way:""}`,e0=(s=B.road)=>jo[s]?jo[s].name[B.way]:an[s].name,pr=()=>Ue.find(s=>s.id===B.car),Qo=(s=pr())=>B.color[s.id]||s.colors[0],cr=s=>{let t=Math.floor(s/60),e=s-t*60;return t?`${t}\uBD84 ${e.toFixed(1).padStart(4,"0")}\uCD08`:`${e.toFixed(1)}\uCD08`},Xh=s=>[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)),ql=s=>{let t=s.map(e=>(e/=255,e<=.04045?e/12.92:((e+.055)/1.055)**2.4));return t[0]*.2126+t[1]*.7152+t[2]*.0722},qp=(s,t)=>{let e=ql(s),n=ql(t);return(Math.max(e,n)+.05)/(Math.min(e,n)+.05)};function Yp(s,t){let e=Xh(s),n=Xh(t),i=ql(e)>.2?0:255;for(let r=0;r<24&&qp(e,n)<7;r++)n=n.map(o=>Math.round(o+(i-o)*.12));return`rgb(${n})`}function Jl(s){let t=document.documentElement.style;t.setProperty("--wall",s.wall),t.setProperty("--ink",s.ink),t.setProperty("--on",Yp(s.ink,s.wall)),Z("meta[name=theme-color]").content=s.wall}var Me,zn=null,ge,q,te=new Xo,Yt="boot",Pe=0,Te=0,xr=1,ze=!1,mr=0;te.vol=B.vol;te.on=B.snd;function Zp(){let s=Math.min(devicePixelRatio||1,2),t=fi?7e5:B.pic==="high"?Be?24e5:5e6:Be?13e5:26e5;return Math.min(s,Math.sqrt(t/Math.max(1,Pe*Te)))*(B.pic==="low"?.68:B.pic==="high"?1:xr)}function Li(){if(Pe=innerWidth,Te=innerHeight,!Me)return;Me.setPixelRatio(Yt==="garage"||Yt==="boot"?Math.min(devicePixelRatio||1,2,Math.sqrt((fi?8e5:Be?17e5:4e6)/(Pe*Te))):Zp()),Me.setSize(Pe,Te,!1);let s=Z("#panel").offsetHeight||260;(Yt==="garage"||Yt==="boot")&&(document.documentElement.style.setProperty("--ph",s+"px"),ge&&ge.size(Pe,Te,s)),zn&&zn.size(),q&&(q.size(Pe,Te),Yt==="hud"&&(ua(),gr()))}function jl(){return fi||B.pic==="low"||B.pic==="auto"&&xr<.7?1:2}var Ql=[1,.86,.74,.62,.5],Nt={a:[],skip:0,calm:0,low:0,last:0,tries:0,top:0,i:Math.min(B.lv??(Be?1:0),4),stop:!1};xr=Ql[Nt.i];function Hl(s){Nt.i=s,xr=Ql[s],B.lv=s,le(),Nt.a.length=0,Nt.skip=25,Nt.calm=0,Nt.low=0,q.setQ(jl()),Li()}function $p(s){if(B.pic!=="auto"||!ze||document.hidden||Nt.stop)return;if(Nt.skip>0){Nt.skip--;return}if(s>.2)return;let t=Nt.a;if(t.push(s*1e3),t.length<30)return;let e=t.slice().sort((o,a)=>o-a),n=e[15],i=e.filter(o=>o>24).length,r=e[26]-e[3]<3;if(t.length=0,n>20||i>7){if(Nt.calm=0,++Nt.low<2)return;if(r&&n>31&&n<36&&Nt.tries>=2&&n>Nt.last*.95){Nt.stop=!0,Hl(Be?1:0);return}Nt.last=n,Nt.i<4&&(Nt.tries++,Nt.top=Nt.i+1,Hl(Nt.i+(n>30&&Nt.i<3?2:1)))}else Nt.low=0,n<17.8&&i<2&&(Nt.tries=0,Nt.i>Nt.top&&++Nt.calm>24&&Hl(Nt.i-1))}function ta(s){Yt=s,hi.dataset.screen=s;for(let t of["garage","road","load","hud"])Z("#"+t).hidden=t!==s;document.title="\uC6B4\uC804\uC11D";for(let t of _e("dialog"))t.open&&t.close();Z("#gl").style.visibility=s==="road"||s==="load"?"hidden":"",s!=="hud"&&(ze=!1,te.quiet(!0),dr(!1)),s==="garage"&&(Me.toneMappingExposure=1,Me.shadowMap.autoUpdate=!0),Li()}var ea=0;function fr(){ea<1&&(ea=1,history.pushState({d:1},""))}addEventListener("popstate",()=>{ea=0;let s=Z("dialog[open]");if(s&&Yt!=="hud"){s.close(),Yt!=="garage"&&fr();return}Yt==="hud"?(fr(),Z("#settings").open?Z("#settings").close():ze?de.back():de.resume()):Yt==="load"?fr():Yt==="road"&&vr()});function vr(s=0){setTimeout(tc,500),setTimeout(u0,1500);let t=pr();Jl(t),ta("garage"),Z("#kind").textContent=t.kind,Z("#say").textContent=t.say;let e=Uo[t.id];Z("#spec").innerHTML=[["\uB9C8\uB825",Math.round(e.P*1.3596)],["0\uC5D0\uC11C 100",Op[t.id].toFixed(1)+"\uCD08"],["\uAD6C\uB3D9",e.a>.9?"\uD6C4\uB95C":"\uC0AC\uB95C"],["\uBB34\uAC8C",e.m.toLocaleString()+" kg"]].map(([o,a])=>`<div><dt>${o}</dt><dd>${a}</dd></div>`).join(""),_e("#names button").forEach(o=>o.setAttribute("aria-current",o.dataset.id===t.id));let n=Z("#names [aria-current=true]"),i=Z("#names");i.scrollTo({left:n.offsetLeft-i.clientWidth/2+n.offsetWidth/2,behavior:s?"smooth":"auto"}),Z("#colors").replaceChildren(...t.colors.map((o,a)=>{let l=document.createElement("button");return l.style.setProperty("--c",o),l.innerHTML="<i></i>",l.setAttribute("aria-label",`${a+1}\uBC88\uC9F8 \uC0C9`),l.setAttribute("aria-pressed",o===Qo()),l.onclick=()=>{B.color[t.id]=o,le(),ge.paint(o),_e("#colors button").forEach(c=>c.setAttribute("aria-pressed",c===l))},l})),ge.show(t,Qo(),s),Li()}function n0(s,t){let e=Ue.findIndex(i=>i.id===B.car),n=Ue.findIndex(i=>i.id===s);B.car=s,le(),vr(t||Math.sign(n-e)||1)}var na=s=>{let t=Ue.findIndex(e=>e.id===B.car);n0(Ue[(t+s+Ue.length)%Ue.length].id,s)};{let s=Z("#stage"),t=null;s.addEventListener("pointerdown",n=>{n.target.closest("button")||(t={x:n.clientX,y:n.clientY,a:ge.yawT,l:ge.lift},s.setPointerCapture(n.pointerId))}),s.addEventListener("pointermove",n=>{t&&(ge.yawT=t.a+(n.clientX-t.x)*.0085,ge.lift=N(t.l+(n.clientY-t.y)*.006,-.7,2.2))});let e=()=>{t=null};s.addEventListener("pointerup",e),s.addEventListener("pointercancel",e)}var Kp={dawn:"#ffb59a",day:"#ffd34d",dusk:"#ff9d57",night:"#9db8ff"},qo=0,Jp={blossom:"#b18f7b",bridge:"#bba9a2",city:"#8a7362",coast:"#b39e92",desert:"#a68573",express:"#8c756b",field:"#bba794",forest:"#998869",highway:"#a2908c",pass:"#a08268",snow:"#a49391",track:"#b7a398",trip1:"#b6a39a",trip2:"#a89786",trip3:"#9c8879"};function tc(){for(let s of _e("#roads button")){let t=Z("img",s);if(t.dataset.ok||t.dataset.t&&!t.complete)continue;let e=+(t.dataset.t||0)+1;t.dataset.t=e,t.onload=()=>{t.dataset.ok=1,t.classList.add("ok")},t.onerror=()=>{e<5&&setTimeout(tc,700*e)},t.src=`./road/t/${s.dataset.id}.webp${e>1?"?r="+e:""}`}}function jp(){Z("#photo").style.backgroundImage=`url(./road/t/${B.road}.webp)`;let s=`./road/${B.road}-${B.time}.webp`,t=_e("#photo img"),e=t[qo],n=t[1-qo];e.getAttribute("src")!==s&&(n.onload=()=>{n.getAttribute("src")===`./road/${B.road}-${B.time}.webp`&&(n.classList.add("show"),e.classList.remove("show"),qo=1-qo)},n.src=s,n.complete&&n.naturalWidth&&n.onload())}function Pi(s){let t=ca(),e=B.road==="track";_e("#roads button").forEach(a=>a.setAttribute("aria-current",a.dataset.id===B.road));let n=Z("#roads [aria-current=true]"),i=Z("#roads");n&&i.scrollTo({left:n.offsetLeft-i.clientWidth/2+n.offsetWidth/2,top:n.offsetTop-i.clientHeight/2+n.offsetHeight/2,behavior:s?"auto":"smooth"}),Z("#roadName").textContent=e0(),Z("#roadSay").textContent=t?t.say[B.way]:Xp[B.road],Z("#ways").hidden=Z("#froms").hidden=!t,Z("#modes").hidden=e,_e("#modes button").forEach(a=>{a.hidden=!!t&&a.dataset.id!=="free"&&a.dataset.id!=="score"});let r=Qh();if(t){let a=t[B.way],l=B.road+B.way;B.from[l]<a.length||(B.from[l]=0),Z("#froms").replaceChildren(...a.map(([c],h)=>{let u=document.createElement("button");return u.textContent=c,u.setAttribute("aria-pressed",h===B.from[l]),u.onclick=()=>{B.from[l]=h,le(),_e("#froms button").forEach(d=>d.setAttribute("aria-pressed",d===u))},u}))}for(let[a,l]of[["times","time"],["weas","wea"],["modes","mode"],["ways","way"]])_e(`#${a} button`).forEach(c=>c.setAttribute("aria-pressed",c.dataset.id===(l==="mode"?r:B[l])));Z("#road").style.setProperty("--pick",Kp[B.time]);let o=B.best[r==="score"?t0():`${r}.${B.road}`];Z("#best").textContent=e?"":r==="score"?`${t?"":`${an[B.road].limit>50?5:3} km\uB97C \uB2EC\uB9BD\uB2C8\uB2E4. `}100\uC810\uC5D0\uC11C \uC2DC\uC791\uD574 \uAD50\uD1B5 \uADDC\uCE59\uC744 \uC5B4\uAE30\uBA74 \uAE4E\uC785\uB2C8\uB2E4.${o?` \uAC00\uC7A5 \uB192\uC740 \uC810\uC218 ${o.v}\uC810`:""}`:r==="time"?`3 km\uB97C \uB2EC\uB9BD\uB2C8\uB2E4.${o?` \uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D ${cr(o.v)}, ${ia(o.car)}`:""}`:r==="coffee"?`2.4 km\uB97C \uCEE4\uD53C\uB97C \uB4E4\uACE0 \uAC11\uB2C8\uB2E4.${o?` \uAC00\uC7A5 \uB9CE\uC774 \uB0A8\uAE34 \uAE30\uB85D ${o.v}%, ${ia(o.car)}`:""}`:"",jp()}var i0=s=>{B.road=lr[(lr.indexOf(B.road)+s+lr.length)%lr.length],le(),Pi()};{let s=null,t=Z("#photo");t.addEventListener("pointerdown",e=>{s=e.clientX}),t.addEventListener("pointerup",e=>{if(s===null)return;let n=e.clientX-s;s=null,Math.abs(n)>40&&i0(n<0?1:-1)})}var ia=s=>(Ue.find(t=>t.id===s)||{}).name||"";function sa(){fr(),ta("road"),tc(),Pi(!0)}var Vl={};async function Qp(s){if(!Vl[s]){let t=await fetch(`./map/${s}.json?v=4`);if(!t.ok)throw new Error(t.status);Vl[s]=await t.json()}return Vl[s]}function tm(s){let t=Z("#best");t.textContent=s}async function Yl(s){Ie={},ps(" ",!0),fr();let t=pr();Jl(t),Z("#loadName").textContent=t.name;let e=Z("#loadBar");e.style.transform="scaleX(.02)",ta("load"),gn.busy(1),ge.trim(),te.start(),te.set(B.snd),te.quiet(!0),await new Promise(r=>setTimeout(r,60)),q||(q=new Wo(Me,te,{touch:Be,lite:fi}),q.post=zn,q.onDone=um,q.onNote=ki,q.onRule=lm),q.setQ(jl()),q.size(Pe,Te);let n=ca(),i={road:B.road,time:B.time,wea:B.wea,mode:Qh()};if(n){try{i.map=await Qp(B.way+B.road.slice(-1))}catch{sa(),tm("\uAE38 \uC790\uB8CC\uB97C \uBC1B\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");return}i.road="real",i.from=n[B.way][B.from[B.road+B.way]||0][1]}await q.load(t,Qo(),i,r=>{e.style.transform=`scaleX(${r})`}),q.km=1200+Ue.indexOf(t)*3711+(B.km[t.id]||0),q.view=B.view,q.fov=B.fov,te.car(t),mr=performance.now(),ta("hud"),em(),ze=!0,Nt.a.length=Nt.low=0,Nt.skip=40,setTimeout(()=>gn.busy(0),4e3),te.quiet(!1),te.set(B.snd),dr(!0),B.seen<2&&fm()}function em(){gt.clear(),Z("#count").textContent="",Z("#tip").hidden=!0,Z("#back").hidden=!0,Z("#stat").hidden=q.mode==="free"&&!q.world.road.map,Z("#turn").hidden=!0,gt.rev=!1,ic(),ra(),Z("[data-act=auto]").hidden=q.mode==="test",ur=0,Zl="",ui(!1),ha(),ec()}function ec(){Z("#arrows").hidden=B.steer!=="button",Z("#hud").classList.toggle("btn",B.steer==="button"),q&&q.spec&&ha()}function ha(){let s=q.view!=="seat";Z("#speed").hidden=!s,Z("#wheel").hidden=!s&&(Ye||B.steer!=="wheel"),Z("#hud").classList.toggle("out",s),Z("#hud").classList.toggle("rim",nc()),ua(),gr()}function gr(){let s=B.mir&&q.view==="seat",t=[];for(let[e,n]of[["#ml",-1],["#mr",1]]){let i=Z(e);if(i.hidden=!s,s){let r=i.getBoundingClientRect(),o=3;t.push({s:n,x:r.left+o,y:r.top+o,w:r.width-o*2,h:r.height-o*2,r:11})}}q.side=t}var nc=()=>!Z("#wheel").hidden,hr=0;function nm(s){if(!nc())return null;let t=Z("#wheel"),e=Z("#hud").getBoundingClientRect(),n=t.offsetWidth/2,i={x:e.left+t.offsetLeft+n,y:e.top+t.offsetTop+n,r:n};return Math.hypot(s.clientX-i.x,s.clientY-i.y)<n*(B.steer==="wheel"?1.5:1.15)||B.steer==="wheel"&&s.pointerType!=="mouse"&&s.clientX<Pe*.46&&s.clientY>Te*(Pe>Te?.36:.56)?i:null}function im(s){if(!nc())return;let t=gt.drag,e=Math.max(q.c.vx,0);t&&t.hub&&!q.auto?hr=t.ang:hr=kt(hr,q.auto?q.wheel||0:cc(q.feel.w,e)/ms(),20,s),Z("#wheel").style.transform=`rotate(${(hr+(q.rum||0)*1.6).toFixed(3)}rad)`}function ui(s){q&&(q.auto!==!!s&&ze&&te.hit(s?"auto":"off"),q.auto&&!s&&(q.blink=0),q.auto=!!s,s&&(q.grab=void 0),Z("[data-act=auto]").setAttribute("aria-pressed",!!s),ua(),Ko=0,Z("#pace").hidden=!s,yr="",s&&fa())}var yr="";function fa(){let s=q.world.c,t=fc(s,B),e=pa(s)+t+B.sty+(q.goal||"")+(q.why||"");if(e===yr)return;yr=e,q.pace.lo=B.lo,q.pace.hi=B.hi,q.pace.y=B.sty,Z("#pace b").textContent=(Ui(s)?wr:_r)[t].join("~"),Z("#pace span").textContent=`${pa(s)}${q.goal?` \uBAA9\uD45C ${q.goal}`:""}`,Z("#why").textContent=Z("#pace .mw").textContent=q.why||"\uC21C\uD56D",Z("#pace .mn").textContent=Z("#pace b").textContent;let n=_e("#pace .st");n[0].disabled=t<1,n[1].disabled=t>1,_e("#pace .sy").forEach((i,r)=>i.setAttribute("aria-pressed",r===B.sty))}function $o(s){B.sty=B.lo=B.hi=s,le(),yr="",q&&q.pace&&(Object.assign(q.pace,{lo:s,hi:s,y:s}),q.auto&&fa())}function gs(s){if(!q.auto)return;let t=Ui(q.world.c)?"hi":"lo";B[t]=N(B[t]+s,0,2),le(),fa()}function ua(){Z("#hud").classList.toggle("self",q.auto),Z("#hud").classList.toggle("fold",q.auto&&B.fold);{let s=Z("#pace .fd");s.setAttribute("aria-expanded",!B.fold),s.setAttribute("aria-label",B.fold?"\uC790\uC728\uC8FC\uD589 \uC18D\uB3C4 \uD3BC\uCE58\uAE30":"\uC790\uC728\uC8FC\uD589 \uC18D\uB3C4 \uC811\uAE30")}Z("#around").hidden=!q.auto||q.view==="seat"&&Pe>Te*1.15&&!!q.spec.cab.screen,Yt==="hud"&&gr()}var Ko=0;function sm(s){if(Ko-=s,Ko>0||!q.auto)return;Ko=.05,fa();let t=Z("#around"),e=Math.min(devicePixelRatio||1,2),n=Math.round(t.clientWidth*e),i=Math.round(t.clientHeight*e);if(!n)return;(t.width!==n||t.height!==i)&&(t.width=n,t.height=i);let r=t.getContext("2d");r.clearRect(0,0,n,i),Ul(r,n,i,q.around(),{cy:.8,far:40})}var qh=0,Jo=0;function ic(){Z("#gear").classList.toggle("r",!!gt.rev);let s=!!q&&!!q.c&&B.shift==="man"&&!q.c.d.ev;Z("#shift").hidden=!s}function ra(){Jo=q.blink;let s=_e("#blinks button");s[0].classList.toggle("on",Jo===-1),s[1].classList.toggle("on",Jo===1)}var Ie={},Yo=null,sc=()=>{try{speechSynthesis.cancel()}catch{}};function ps(s,t){if(!(!t&&(!B.voice||!B.snd)))try{let e=new SpeechSynthesisUtterance(s);e.lang="ko-KR",e.rate=1.04,e.volume=t?0:N(B.vol,0,1),Yo||(Yo=speechSynthesis.getVoices().find(n=>/^ko/i.test(n.lang))||null),Yo&&(e.voice=Yo),speechSynthesis.speaking&&speechSynthesis.cancel(),speechSynthesis.speak(e)}catch{}}var rm=s=>{let t=s.charCodeAt(s.length-1)-44032;return t>=0&&t<11172&&t%28&&t%28!==8?"\uC73C\uB85C":"\uB85C"},om=s=>s>0?"\uC624\uB978\uCABD\uC785\uB2C8\uB2E4":s<0?"\uC67C\uCABD\uC785\uB2C8\uB2E4":"\uC9C1\uC9C4\uC785\uB2C8\uB2E4";function am(s,t){if(t.state!=="go")return;let e=t.left??0;!Ie.on&&t.t>1.2&&(Ie.on=1,ps(`\uC548\uB0B4\uB97C \uC2DC\uC791\uD569\uB2C8\uB2E4. \uB3C4\uCC29\uC9C0\uAE4C\uC9C0 ${e>1500?Math.round(e/1e3)+"\uD0AC\uB85C\uBBF8\uD130":Math.round(e/100)*100+"\uBBF8\uD130"}\uC785\uB2C8\uB2E4.`));let n=s.world.road.next(s.s);if(n){let r=n.m+s.s|0,o=s.c.vx,a=Math.round(r/20);n.m<720&&n.m>420&&o>14&&Ie.a!==a?(Ie.a=a,ps(`${Math.round(n.m/100)*100}\uBBF8\uD130 \uC55E, ${n.name}${rm(n.name)} ${om(n.dir)}.`)):n.m<210&&n.m>60&&Ie.b!==a&&(Ie.b=a,Ie.a=a,ps(`\uC7A0\uC2DC \uB4A4 ${n.dir>0?"\uC624\uB978\uCABD":n.dir<0?"\uC67C\uCABD":"\uC9C1\uC9C4"}, ${n.name}\uC785\uB2C8\uB2E4.`))}let i=s.world.c.limit;i!==Ie.lim&&(Ie.lim&&t.t>6&&(Ie.lt=t.t),Ie.lim=i),Ie.lt&&t.t-Ie.lt>2.5&&(Ie.lt=0,!s.auto&&s.c.vx*3.6>i+5&&ps(`\uC81C\uD55C\uC18D\uB3C4 ${i}\uD0AC\uB85C\uBBF8\uD130 \uAD6C\uAC04\uC785\uB2C8\uB2E4.`)),e<300&&e>60&&!Ie.end&&(Ie.end=1,ps("\uACE7 \uB3C4\uCC29\uD569\uB2C8\uB2E4."))}var s0={speed:"\uC81C\uD55C\uC18D\uB3C4 \uB118\uAE40",red:"\uBE68\uAC04\uBD88\uC5D0 \uC9C0\uB098\uAC10",line:"\uC911\uC559\uC120 \uB118\uC74C",blink:"\uAE5C\uBE61\uC774 \uC5C6\uC774 \uCC28\uC120 \uBC14\uAFC8",brake:"\uAE09\uD558\uAC8C \uBA48\uCDA4",start:"\uAE09\uD558\uAC8C \uCD9C\uBC1C",gap:"\uC55E\uCC28\uC5D0 \uB108\uBB34 \uAC00\uAE4C\uC6C0",hit:"\uBD80\uB52A\uD798"};function lm(s,t){let e=Z("#stat");e.classList.remove("cut"),e.offsetWidth,e.classList.add("cut"),ki(`${s0[s]}, ${t}\uC810 \uAE4E\uC784`,2.4),te.hit("warn")}var ur=0,Zl="";function ki(s,t=2.6){Z("#tip").textContent=s,Z("#tip").hidden=!1,ur=t}var cm={1:"\uB05D\uAE4C\uC9C0 \uBC1F\uC544 100\uAE4C\uC9C0",2:"\uBE0C\uB808\uC774\uD06C\uB97C \uB05D\uAE4C\uC9C0",3:"\uACE0\uAE54 \uC0AC\uC774\uB97C \uBC88\uAC08\uC544 \uC9C0\uB098\uAE30"},Yh=0;function hm(s){im(s);let t=q,e=t.run;ur>0&&(ur-=s,ur<=0&&(Z("#tip").hidden=!0));let n=e.state==="count"&&e.wait>=0?String(e.n):e.state==="go"&&t.mode!=="free"&&t.mode!=="score"&&(e.time||0)<.7&&!(t.mode==="test"&&e.stage>1)?"\uCD9C\uBC1C":"";if(n!==Zl&&(Zl=n,Z("#count").innerHTML=n?`<span>${n}</span>`:""),t.mode==="time"||t.mode==="coffee"){let i=t.cup?Math.round(t.cup.userData.fill*100):0;nn(Z("#stat b"),t.mode==="time"?(e.time||0).toFixed(1):`\uCEE4\uD53C ${i}%`),nn(Z("#stat span"),t.mode==="time"?"":(e.time||0).toFixed(0)+"\uCD08"),Z("#stat s").style.transform=`scaleX(${e.prog||0})`,Z("#stat i").hidden=!1}if(t.mode==="score"&&!t.world.road.map&&(nn(Z("#stat b"),`${e.safe?e.safe.pt:100}\uC810`),nn(Z("#stat span"),`${((e.left??e.len)/1e3).toFixed(1)} km`),Z("#stat i").hidden=!1,Z("#stat s").style.transform=`scaleX(${e.prog||0})`),t.mode==="test"){Z("#stat i").hidden=!0;let i=e.stage||0;nn(Z("#stat b"),i===2?e.b0!=null?`${(t.c.dist-e.b0).toFixed(1)} m`:"":i?`${(e.time||0).toFixed(2)}`:""),nn(Z("#stat span"),cm[i]||""),i!==Yh&&(Yh=i,i===2&&ki(`0\uC5D0\uC11C 100\uAE4C\uC9C0 ${e.res.acc.toFixed(2)}\uCD08`,2.2),i===3&&ki(`\uBA48\uCD94\uB294 \uB370 ${e.res.brk.toFixed(1)} m`,2.6))}if(sm(s),t.world.road.map){am(t,e);let r=`${((e.left??0)/1e3).toFixed(1)} km`,o=t.world.road.name(t.s);if(t.mode==="score"?(nn(Z("#stat b"),`${e.safe?e.safe.pt:100}\uC810`),nn(Z("#stat span"),`${r}, ${o}`)):(nn(Z("#stat b"),r),nn(Z("#stat span"),o)),Z("#stat i").hidden=!1,Z("#stat s").style.transform=`scaleX(${e.prog||0})`,(qh=(qh+1)%12)===0){let a=t.world.road.next(t.s),l=!!a&&a.m<700;Z("#turn").hidden=!l,l&&(nn(Z("#turn b"),a.m>40?`${Math.round(a.m/10)*10} m`:"\uC9C0\uAE08"),nn(Z("#turn span"),a.name),Z("#turn").dataset.dir=a.dir)}}t.blink!==Jo&&ra(),Z("#back").hidden=!(t.stuck>2.2&&e.state!=="done"),t.view!=="seat"&&nn(Z("#speed b"),String(Math.round(Math.abs(t.c.vx*3.6)))),ys+=s,hi.classList.toggle("idle",ys>4)}var nn=(s,t)=>{s.textContent!==t&&(s.textContent=t)},ys=0;function fm(){B.seen++,le();let s=Z("#hint");s.innerHTML=Ye?"<p>\uD654\uC0B4\uD45C\uB098 WASD\uB85C \uC6B4\uC804, C \uBCF4\uB294 \uC790\uB9AC, P \uC790\uC728\uC8FC\uD589, H \uACBD\uC801</p>":`<p>${{drag:"\uD654\uBA74 \uC67C\uCABD\uC744 \uC606\uC73C\uB85C \uBC00\uBA74 \uD578\uB4E4",wheel:"\uC67C\uCABD \uD578\uB4E4\uC744 \uC7A1\uACE0 \uB3CC\uB9AC\uAE30",tilt:"\uD734\uB300\uD3F0\uC744 \uAE30\uC6B8\uC774\uBA74 \uD578\uB4E4",button:"\uD654\uC0B4\uD45C\uB85C \uD578\uB4E4"}[B.steer]}<br>\uD398\uB2EC\uC740 \uC704\uCABD\uC77C\uC218\uB85D \uC138\uAC8C</p>`,s.hidden=!1,s.style.opacity=1,setTimeout(()=>{s.style.opacity=0,setTimeout(()=>{s.hidden=!0},500)},5200)}function um(s){let t=q,e=t.spec,n=t.mode;B.km[e.id]=(B.km[e.id]||0)+t.c.dist/1e3;let i="",r="",o=`${n}.${B.road}`,a=B.best[o];if(s.trip||s.score){i="\uB3C4\uCC29";let l=s.safe,c=n==="score",h=c&&l&&l.man>40&&l.man>l.all*.3,u="";if(h){let d=t0(),f=B.best[d],p=!f||l.pt>f.v;p&&(B.best[d]={v:l.pt,car:e.id}),u=`<div class="safe"><b>\uC548\uC804 \uC6B4\uC804 ${l.pt}\uC810</b><span>${p?"\uAC00\uC7A5 \uB192\uC740 \uC810\uC218":`\uAC00\uC7A5 \uB192\uC740 \uC810\uC218\uB294 ${f.v}\uC810`}</span></div>`+(Object.keys(l.log).length?`<ul class="cuts">${Object.entries(l.log).map(([m,x])=>`<li><span>${s0[m]}</span><b>${x}\uBC88</b></li>`).join("")}</ul>`:"")}else c&&(u='<div class="safe"><span>\uC9C1\uC811 \uBAAC \uAE38\uC774 \uC9E7\uC544 \uC810\uC218\uB294 \uC5C6\uC5B4\uC694.</span></div>');r=`<div class="big">${cr(s.time)}</div><p>${e0()}, ${s.km.toFixed(1)} km</p><p>${e.name}, \uD3C9\uADE0 ${Math.round(s.km/Math.max(s.time,1)*3600)} km/h${s.hits&&!h?`, \uBD80\uB52A\uD798 ${s.hits}\uBC88`:""}</p>${u}`}else if(n==="time"){let l=!a||s.time<a.v;l&&(B.best[o]={v:Math.round(s.time*10)/10,car:e.id}),i=l?"\uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D":"\uB3C4\uCC29",r=`<div class="big">${cr(s.time)}</div><p>${an[B.road].name} 3 km, ${e.name}</p>${l?"":`<p>\uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D\uC740 ${cr(a.v)}, ${ia(a.car)}</p>`}<p>\uAC00\uC7A5 \uBE68\uB790\uC744 \uB54C ${Math.round(t.run.top)} km/h${s.hits?`, \uBD80\uB52A\uD798 ${s.hits}\uBC88`:""}</p>`}else if(n==="coffee"){let l=Math.round((s.cup||0)*100),c=l>0&&(!a||l>a.v);c&&(B.best[o]={v:l,car:e.id}),i=l<=2?"\uBE48 \uCEF5":l>97?"\uD55C \uBC29\uC6B8\uB3C4":"\uB3C4\uCC29",r=`<div class="big">${l}%</div><p>${l<=2?"\uCEE4\uD53C\uB97C \uB2E4 \uC3DF\uC558\uC5B4\uC694. \uAD7D\uC774 \uC55E\uC5D0\uC11C \uBBF8\uB9AC \uB2A6\uCDB0 \uBCF4\uC138\uC694.":l>97?"\uAC70\uC758 \uADF8\uB300\uB85C \uB4E4\uACE0 \uC654\uC5B4\uC694.":"\uB0A8\uC558\uC5B4\uC694. \uCD9C\uBC1C\uACFC \uBA48\uCDA4\uC774 \uBD80\uB4DC\uB7EC\uC6B8\uC218\uB85D \uB35C \uC3DF\uC544\uC694."}</p><p>${an[B.road].name}, ${e.name}, ${cr(s.time)}</p>${a&&!c?`<p>\uAC00\uC7A5 \uB9CE\uC774 \uB0A8\uAE34 \uAE30\uB85D\uC740 ${a.v}%, ${ia(a.car)}</p>`:""}`}else{let l=B.lab[e.id]=B.lab[e.id]||{};for(let h of["acc","brk","sla"])(l[h]===void 0||s[h]<l[h])&&(l[h]=Math.round(s[h]*100)/100);i=`${e.name} \uC2DC\uD5D8 \uACB0\uACFC`;let c=Ue.filter(h=>B.lab[h.id]).map(h=>{let u=h.id===e.id?s:B.lab[h.id];return[h,u]}).sort((h,u)=>h[1].acc-u[1].acc);r=`<div class="wrap"><table><tr><th></th><th>0\uC5D0\uC11C 100</th><th>\uAE09\uC81C\uB3D9</th><th>\uACE0\uAE54</th></tr>${c.map(([h,u])=>`<tr class="${h.id===e.id?"me":""}"><td>${h.name}</td><td>${u.acc.toFixed(2)}\uCD08</td><td>${u.brk.toFixed(1)} m</td><td>${u.sla.toFixed(1)}\uCD08</td></tr>`).join("")}</table></div>${s.miss?`<p>\uACE0\uAE54\uC744 ${s.miss}\uBC88 \uB193\uCE58\uAC70\uB098 \uAC74\uB4DC\uB824 1\uCD08\uC529 \uB354\uD588\uC5B4\uC694.</p>`:""}${c.length<2?"<p>\uB2E4\uB978 \uCC28\uB85C\uB3C4 \uC7AC\uBA74 \uC5EC\uAE30\uC5D0\uC11C \uACAC\uC904 \uC218 \uC788\uC5B4\uC694.</p>":""}`}le(),Z("#result h2").textContent=i,Z("#result .body").innerHTML=r,setTimeout(()=>{Yt==="hud"&&q.run.state==="done"&&(Z("#result").showModal(),gt.clear())},n==="coffee"&&!s.cup?900:1500)}var rc=[["sty","\uC790\uC728\uC8FC\uD589 \uC131\uD5A5",[["0","\uC548\uC804"],["1","\uBB34\uB09C"],["2","\uBE60\uB984"]]],["lo","\uC790\uC728\uC8FC\uD589 \uC77C\uBC18\uB3C4\uB85C",_r.map((s,t)=>[String(t),s.join("~")])],["hi","\uC790\uC728\uC8FC\uD589 \uACE0\uC18D\uB3C4\uB85C",wr.map((s,t)=>[String(t),s.join("~")])],["steer","\uD734\uB300\uD3F0 \uD578\uB4E4",[["wheel","\uD578\uB4E4"],["drag","\uBC00\uAE30"],["tilt","\uAE30\uC6B8\uC774\uAE30"],["button","\uB2E8\uCD94"]]],["help","\uCC28\uB85C \uB530\uB77C\uAC00\uAE30 \uB3C4\uC6C0",[["0","\uB044\uAE30"],["0.35","\uC870\uAE08"]]],["shift","\uAE30\uC5B4",[["auto","\uC790\uB3D9"],["man","\uC9C1\uC811"]]],["voice","\uAE38 \uC548\uB0B4 \uC18C\uB9AC",[["true","\uCF1C\uAE30"],["false","\uB044\uAE30"]]],["mir","\uC0AC\uC774\uB4DC\uBBF8\uB7EC \uD06C\uAC8C \uBCF4\uAE30",[["true","\uCF1C\uAE30"],["false","\uB044\uAE30"]]],["fov","\uC2DC\uC57C",[["0.88","\uC881\uAC8C"],["1","\uBCF4\uD1B5"],["1.12","\uB113\uAC8C"]]],["pic","\uADF8\uB9BC",[["low","\uAC00\uBCCD\uAC8C"],["auto","\uC790\uB3D9"],["high","\uC120\uBA85\uD558\uAC8C"]]]],r0=[["sens","\uD578\uB4E4 \uBBFC\uAC10\uB3C4",.5,1.8,"\uB454\uD558\uAC8C","\uC608\uBBFC\uD558\uAC8C"],["calm","\uBE60\uB97C \uB54C \uBBFC\uAC10\uB3C4",.5,1.5,"\uB454\uD558\uAC8C","\uC608\uBBFC\uD558\uAC8C"],["ret","\uD578\uB4E4 \uB3CC\uC544\uC624\uB294 \uD798",.3,2.2,"\uC57D\uD558\uAC8C","\uC138\uAC8C"],["kb",()=>Ye?"\uD0A4\uBCF4\uB4DC \uBC18\uC751":"\uB2E8\uCD94 \uBC18\uC751",.5,1.8,"\uCC9C\uCC9C\uD788","\uBE60\uB974\uAC8C"],["wsz","\uD578\uB4E4 \uD06C\uAE30",.75,1.25,"\uC791\uAC8C","\uD06C\uAC8C"]],dm=()=>{let s=Pe<=Te,t=s?N(Pe*.45,140,190):N(Te*.45,150,230),e=s?Pe-212:Te<=480?Te-188:1e3;return N(Math.floor(e/t*20)/20,1,1.25)},$l=()=>document.documentElement.style.setProperty("--ws",B.wsz);$l();var o0=s=>Math.round(s*100)+"%",pm=([s,t,e,n,i,r])=>(t=t.call?t():t,s==="wsz"&&(n=dm(),B.wsz=Math.min(B.wsz,n)),`<label class="sl"><b>${t}</b><output>${o0(B[s])}</output><input type="range" data-h="${s}" min="${e}" max="${n}" step="0.05" value="${B[s]}" aria-label="${t}"><i>${i}</i><i>${r}</i></label>`),Zh=()=>{let s=rc.find(t=>t[0]==="steer")[2];return`<div class="set hand"><b class="ti">\uD578\uB4E4\uB9C1</b><button class="sg re" data-re>\uCC98\uC74C \uAC12\uC73C\uB85C</button>${Be?`<div class="seg" role="group" aria-label="\uD734\uB300\uD3F0 \uD578\uB4E4">${s.map(([t,e])=>`<button class="sg" data-k="steer" data-v="${t}" aria-pressed="${B.steer===t}">${e}</button>`).join("")}</div>`:""}${r0.filter(([t])=>t==="wsz"?Be&&!Ye&&B.steer!=="tilt":t==="kb"?Ye||B.steer==="button":!0).map(pm).join("")}</div>`};async function mm(s){return s==="tilt"&&!await oa()?(ki("\uAE30\uC6B8\uAE30\uB97C \uC4F8 \uC218 \uC5C6\uC5B4\uC694"),!1):(B.steer=s,le(),ec(),!0)}function a0(){let s=Z("#ways2");s.hidden=!Be||Ye,!s.hidden&&(s.innerHTML=rc.find(t=>t[0]==="steer")[2].map(([t,e])=>`<button class="sg" data-v="${t}" aria-pressed="${B.steer===t}">${e}</button>`).join(""),s.onclick=async t=>{let e=t.target.closest(".sg");e&&await mm(e.dataset.v)&&a0()})}function gm(){let s=Z("#settings .body");s.innerHTML=Zh()+rc.filter(e=>e[0]!=="steer").map(([e,n,i])=>`<div class="set"><b>${n}</b><div class="seg" role="group" aria-label="${n}">${i.map(([r,o])=>`<button class="sg" data-k="${e}" data-v="${r}" aria-pressed="${String(B[e])===r}">${o}</button>`).join("")}</div></div>`).join("")+`<div class="set"><b>\uC18C\uB9AC \uD06C\uAE30</b><input type="range" min="0" max="1" step="0.05" value="${B.snd?B.vol:0}" aria-label="\uC18C\uB9AC \uD06C\uAE30"></div><div class="set"><b>\uC870\uC791</b><dl class="how">${(Be?[["\uD398\uB2EC \uC704\uCABD","\uB354 \uC138\uAC8C \uBC1F\uAE30"],["\uD654\uBA74 \uC704\uCABD \uBC00\uAE30","\uB458\uB7EC\uBCF4\uAE30"],["D, R","\uC55E\uC73C\uB85C, \uB4A4\uB85C"],["\uC790\uC728\uC8FC\uD589","\uC54C\uC544\uC11C \uC6B4\uC804, \uB458\uB808 \uCC28 \uBCF4\uAE30"]]:[["\uD654\uC0B4\uD45C, WASD","\uC6B4\uC804"],["\uC2A4\uD398\uC774\uC2A4","\uBE0C\uB808\uC774\uD06C"],["\uB9C8\uC6B0\uC2A4\uB85C \uB04C\uAE30","\uB458\uB7EC\uBCF4\uAE30"],["Z, X","\uAE30\uC5B4 \uB0B4\uB9AC\uAE30, \uC62C\uB9AC\uAE30"],["C","\uBCF4\uB294 \uC790\uB9AC"],["P","\uC790\uC728\uC8FC\uD589"],["-, +","\uC790\uC728\uC8FC\uD589 \uC18D\uB3C4"],["H","\uACBD\uC801"],["Q, E","\uAE5C\uBE61\uC774"],["R","\uAE38\uB85C \uB3CC\uC544\uAC00\uAE30"],["Esc","\uBA48\uCDA4"]]).map(([e,n])=>`<dt>${e}</dt><dd>${n}</dd>`).join("")}</dl></div><p class="src">\uCD9C\uD1F4\uADFC\uAE38\uC758 \uAE38\uACFC \uAC74\uBB3C \uC790\uB9AC\uB294 \uACF5\uAC1C \uC9C0\uB3C4\uC5D0\uC11C \uAC00\uC838\uC654\uC5B4\uC694.<br>\xA9 OpenStreetMap contributors, Overture Maps Foundation</p>`,s.onclick=async e=>{let n=e.target.closest(".sg");if(!n)return;if("re"in n.dataset){for(let[o]of r0)B[o]=1;le(),$l(),t();return}let i=n.dataset.k,r=n.dataset.v;if(i==="sty"){$o(+r),_e(".sg",s).forEach(o=>{/^(sty|lo|hi)$/.test(o.dataset.k)&&o.setAttribute("aria-pressed",o.dataset.v===r)});return}if(i==="steer"&&r==="tilt"&&!await oa()){ki("\uAE30\uC6B8\uAE30\uB97C \uC4F8 \uC218 \uC5C6\uC5B4\uC694");return}B[i]=i==="fov"||i==="sens"||i==="lo"||i==="hi"||i==="ret"||i==="help"?+r:r==="true"?!0:r==="false"?!1:r,q&&(i==="lo"||i==="hi")&&(q.pace[i]=B[i],yr=""),i==="shift"&&ic(),i==="mir"&&q&&q.spec&&Yt==="hud"&&gr(),i==="voice"&&!B.voice&&sc(),le(),_e(".sg",n.parentNode).forEach(o=>o.setAttribute("aria-pressed",o===n)),i==="fov"&&q&&(q.fov=B.fov),i==="pic"&&(Nt.stop=!1,Nt.top=Nt.tries=0,Nt.i=Be?1:0,xr=Ql[Nt.i],B.lv=Nt.i,le(),q&&q.setQ(jl()),Li(),Yt==="hud"&&q.render()),i==="steer"&&(ec(),gt.zero=null,t())};let t=()=>{Z(".hand",s).outerHTML=Zh()};s.oninput=e=>{let n=e.target.dataset.h;n&&(B[n]=+e.target.value,e.target.parentNode.querySelector("output").textContent=o0(B[n]),n==="wsz"&&($l(),Yt==="hud"&&gr()),le())},Z('input[aria-label="\uC18C\uB9AC \uD06C\uAE30"]',s).oninput=e=>{B.vol=+e.target.value,B.snd=B.vol>0,te.vol=B.vol,(ze||Yt==="garage")&&te.set(B.snd),oc(),le()},Z("#settings").showModal(),Z("#settings").scrollTop=0}var oc=()=>hi.classList.toggle("mute",!B.snd),Ye=!Be,Mn={},gt={gas:0,brk:0,left:0,right:0,st:0,drag:null,look:null,tilt:0,zero:null,clear(){this.gas=this.brk=this.left=this.right=this.st=0,this.drag=this.look=null;for(let s in Mn)Mn[s]=0;_e(".down").forEach(s=>s.classList.remove("down")),q&&(q.look.tx=q.look.ty=0)}};hi.classList.toggle("keys",Ye);var Kl=s=>{Ye!==s&&(Ye=s,hi.classList.toggle("keys",s),q&&q.spec&&Yt==="hud"&&ha())};async function oa(){try{return typeof DeviceOrientationEvent>"u"||DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=="granted"?!1:(gt.tiltOn||(gt.tiltOn=1,addEventListener("deviceorientation",s=>{if(s.beta===null)return;let t=(screen.orientation&&screen.orientation.angle)??window.orientation??0;gt.tilt=t===90?s.beta:t===270||t===-90?-s.beta:t===180?-s.gamma:s.gamma})),!0)}catch{return!1}}{let s=Z("#pad");s.addEventListener("pointerdown",e=>{ys=0;let n=e.pointerType!=="mouse";n&&Kl(!1),s.setPointerCapture(e.pointerId);let i={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),m:0},r=gt.drag?null:nm(e);r?(gt.drag=i,i.hub=r,i.a=Math.atan2(e.clientY-r.y,e.clientX-r.x),i.ang=i.ang0=hr,i.lx=e.clientX,i.lr=Math.hypot(e.clientX-r.x,e.clientY-r.y),i.mid=i.lr<r.r*.5||i.lr>r.r*1.3||e.clientY-r.y>r.r*.4):n&&B.steer==="drag"&&e.clientY>Te*.42&&!gt.drag?gt.drag=i:gt.look||(gt.look=i)}),s.addEventListener("pointermove",e=>{let n=gt.drag,i=gt.look;if(n&&n.id===e.pointerId&&n.hub){let r=e.clientX-n.hub.x,o=e.clientY-n.hub.y,a=Math.hypot(r,o),l=Math.atan2(o,r);n.m=Math.max(n.m,Math.hypot(e.clientX-n.x,e.clientY-n.y));let c=n.mid?(e.clientX-n.lx)/n.hub.r*1.75:Math.atan2(Math.sin(l-n.a),Math.cos(l-n.a))*N(a/(n.hub.r*.4),0,1)+(Math.abs(r)>a*.6?(a-n.lr)*Math.sign(r)/n.hub.r*1.2:0);n.a=l,n.lr=a,n.lx=e.clientX;let h=Mr(Math.max(q.c.vx,0))*1.06/ms();n.ang=N(n.ang+c,-h,h),q.auto?Math.abs(n.ang-n.ang0)>.16&&ui(!1):n.m>4&&(q.grab=n.ang)}else if(n&&n.id===e.pointerId){let r=N(Pe*.2,78,116)/ms(),o=(e.clientX-n.x)/r;Math.abs(o)>1&&(n.x=e.clientX-Math.sign(o)*r,o=Math.sign(o)),n.m=Math.max(n.m,Math.abs(e.clientX-n.x)),n.v=Math.abs(o)<.035?0:o,q.auto&&Math.abs(o)>.3&&ui(!1)}else i&&i.id===e.pointerId&&(i.m=Math.max(i.m,Math.hypot(e.clientX-i.x,e.clientY-i.y)),i.m>6&&(q.look.tx=N((e.clientX-i.x)/Math.min(Pe,900)*(Ye?3.2:-3.4),-2.5,2.5),q.look.ty=N((i.y-e.clientY)/Te*(Ye?1.2:-1.2),-.7,.45)))});let t=e=>{for(let n of["drag","look"]){let i=gt[n];i&&i.id===e.pointerId&&(gt[n]=null,n==="drag"&&(q.grab=void 0),n==="look"&&(q.look.tx=q.look.ty=0))}};s.addEventListener("pointerup",t),s.addEventListener("pointercancel",t);for(let e of _e("[data-hold]")){let n=e.dataset.hold,i=l=>{l.preventDefault(),ys=0,Kl(l.pointerType==="mouse"&&!Be);try{e.setPointerCapture(l.pointerId)}catch{}a(l),e.classList.add("down"),q.auto&&ui(!1)},r=()=>{gt[n]=0,e.style.setProperty("--p",0),e.classList.remove("down")},o=n==="gas"||n==="brk",a=l=>{let c=1;if(o){let h=e.getBoundingClientRect(),u=1-(l.clientY-h.top)/h.height;c=n==="brk"?N(.22+Math.max(0,u-.1)/.85*.78,.22,1):N(.32+Math.max(0,u-.12)/.72*.68,.32,1),e.style.setProperty("--p",c.toFixed(2))}gt[n]=c};e.addEventListener("pointerdown",i),o&&e.addEventListener("pointermove",l=>{e.classList.contains("down")&&a(l)}),e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("lostpointercapture",r),e.addEventListener("contextmenu",l=>l.preventDefault())}document.addEventListener("gesturestart",e=>e.preventDefault()),document.addEventListener("dblclick",e=>e.preventDefault()),document.addEventListener("contextmenu",e=>e.preventDefault())}var aa={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",Space:"d"};addEventListener("keydown",s=>{if(s.ctrlKey||s.metaKey||s.altKey)return;let t=s.code;if(Z("dialog[open]")){(t==="Escape"||t==="KeyP"&&Z("#pause").open)&&(s.preventDefault(),Z("#settings").open?Z("#settings").close():Z("#quit").open?Z("#quit").close():Z("#pause").open&&de.resume());return}if(Yt==="garage"){t==="ArrowLeft"?na(-1):t==="ArrowRight"?na(1):t==="Enter"&&s.target===hi&&sa();return}if(Yt==="road"){t==="Escape"?vr():/^Arrow/.test(t)?(i0(t==="ArrowDown"||t==="ArrowRight"?1:-1),s.preventDefault()):t==="Enter"&&s.target===hi&&Yl();return}if(Yt==="hud"){if(ys=0,Kl(!0),aa[t]){s.preventDefault(),t==="Space"&&document.activeElement!==hi&&document.activeElement.blur(),Mn[aa[t]]=1,q.auto&&!s.repeat&&ui(!1);return}s.repeat||(t==="KeyC"?de.view():t==="KeyP"?de.auto():t==="Minus"||t==="NumpadSubtract"?gs(-1):t==="Equal"||t==="NumpadAdd"?gs(1):t==="KeyH"?te.hit("horn"):t==="KeyX"?gt.shift=1:t==="KeyZ"?gt.shift=-1:t==="KeyR"?de.rescue():t==="Escape"?(s.preventDefault(),de.pause()):t==="KeyQ"?q.blink=q.blink===-1?0:-1:t==="KeyE"?q.blink=q.blink===1?0:1:t==="KeyM"&&de.sound())}});addEventListener("keyup",s=>{aa[s.code]&&(Mn[aa[s.code]]=0)});addEventListener("blur",()=>{Yt==="hud"&&gt.clear()});var $h=[];function l0(){let s=navigator.getGamepads&&[...navigator.getGamepads()].find(r=>r&&r.mapping==="standard");if(!s)return null;let t=s.buttons.map(r=>r.pressed),e=r=>t[r]&&!$h[r];Yt==="hud"&&(e(3)&&de.view(),e(2)&&de.auto(),e(12)&&gs(1),e(13)&&gs(-1),e(1)&&te.hit("horn"),e(5)&&(gt.shift=1),e(4)&&(gt.shift=-1),e(9)&&(ze?de.pause():de.resume())),$h=t;let n=s.axes[0],i=Math.abs(s.axes[2])>.15?s.axes[2]:0;return{st:Math.abs(n)>.08?Math.sign(n)*(Math.abs(n)-.08)/.92:0,gas:s.buttons[7].value,brk:s.buttons[6].value,look:i}}var ms=()=>B.sens*z(1,B.calm,N((Math.max(q.c.vx,0)-8)/20,0,1));function ym(s){q.feel.back=B.ret;let t=q.inp,e=l0(),n=0,i=!gt.drag;if(t.rim=!!(gt.drag&&gt.drag.hub),t.rim)n=N(gt.drag.ang*ms()/Mr(Math.max(q.c.vx,0)),-1,1);else if(gt.drag)n=gt.drag.v||0;else if(B.steer==="tilt"&&gt.tiltOn&&!Ye){let l=Math.abs(gt.tilt)<60?gt.tilt:0;n=Math.abs(l)<1.5?0:N((l-Math.sign(l)*1.5)/24*ms(),-1,1),i=!1}let r=(Mn.r||gt.right?1:0)-(Mn.l||gt.left?1:0),o=gt.kx||0;gt.kx=hc(o,r,q.c.vx,ms(),s,B.kb),r&&(n=gt.kx,i=!1,t.rim=!1),e&&Math.abs(e.st)>.01&&(n=e.st,i=!1),t.steer=n,t.free=i,t.tap=!!r,t.analog=1,t.touch=!Ye,t.digital=!!(Mn.u||Mn.d),t.thr=Math.max(Mn.u||0,gt.gas,e?e.gas:0),t.brk=Math.max(Mn.d||0,gt.brk,e?e.brk:0),t.rev=!!gt.rev&&!Ye;let a=t.steer*q.blink;q.blink&&!q.auto&&(a>.4?gt.turned=1:gt.turned&&Math.abs(t.steer)<.08&&(q.blink=0,gt.turned=0)),t.man=B.shift==="man"&&!q.c.d.ev,t.gear=gt.shift||0,gt.shift=0,t.assist=1,t.help=+B.help||0,e&&e.look?q.look.tx=e.look*2:e&&e.look===0&&gt.gpL&&(q.look.tx=0),gt.gpL=e&&e.look,q.auto&&e&&(e.gas>.2||e.brk>.2||Math.abs(e.st)>.3)&&ui(!1)}var c0=0;function Kh(){if(Hp)try{let s=parent.document.querySelector(".app-frame-back");if(s)return s.click(),!0}catch{}return!Vp&&document.referrer&&history.length>1?(history.go(ea?-2:-1),!0):!1}var de={back(){q&&q.mode==="free"&&!q.world.road.map?de.roads():de.pause()},leave(){Kh()||de.quit()},quit(){ze&&de.pause();for(let s of _e("dialog[open]"))s.id!=="pause"&&s.close();Z("#quit").showModal()},stay(){Z("#quit").close()},bye(){for(let s of _e("dialog[open]"))s.close();if(Yt==="hud"&&Wl(),ze=!1,te.quiet(!0),dr(!1),!Kh()){la=!0;try{window.close()}catch{}Z("#bye").hidden=!1}},reopen:()=>location.reload(),fold(){B.fold=!B.fold,le(),ua()},slower(){gs(-1)},faster(){gs(1)},sty0(){$o(0)},sty1(){$o(1)},sty2(){$o(2)},horn(){te.hit("horn")},gear(){gt.rev=!gt.rev,ic(),q.auto&&ui(!1)},up(){gt.shift=1},dn(){gt.shift=-1},bl(){q.blink=q.blink===-1?0:-1,ra()},br(){q.blink=q.blink===1?0:1,ra()},prev:()=>na(-1),next:()=>na(1),road:sa,roads:()=>{q&&Wl(),sa()},garage:()=>{Yt==="hud"&&Wl(),vr()},start:()=>Yl(),again:()=>Yl(!0),sound(){B.snd=!B.snd,B.snd&&B.vol<.05&&(B.vol=te.vol=.9),te.start(),te.set(B.snd),ze||te.quiet(!0),oc(),le()},settings:gm,close:()=>Z("#settings").close(),pause(){Yt!=="hud"||!ze||q.run.state==="done"||(ze=!1,sc(),c0=performance.now(),te.quiet(!0),gt.clear(),dr(!1),a0(),Z("#pause").showModal())},resume(){Z("#pause").open&&Z("#pause").close(),Yt==="hud"&&(te.start(),te.quiet(!1),mr=performance.now(),ze=!0,dr(!0))},view(){q.view=B.view=Go[(Go.indexOf(q.view)+1)%Go.length],le(),ha()},auto(){if(q.mode==="test"){ki("\uC2DC\uD5D8\uC7A5\uC5D0\uC11C\uB294 \uC9C1\uC811 \uC6B4\uC804\uD574\uC694");return}ui(!q.auto)},rescue(){q.rescue(),Z("#back").hidden=!0}};function Wl(){sc(),q&&q.c&&q.run&&q.run.state!=="done"&&(B.km[q.spec.id]=(B.km[q.spec.id]||0)+q.c.dist/1e3,le())}document.addEventListener("click",s=>{let t=s.target.closest("[data-act]");t&&(ys=0,de[t.dataset.act](),Yt==="hud"&&s.detail&&t.blur())});Z("#pause").addEventListener("cancel",s=>{s.preventDefault(),performance.now()-c0>300&&de.resume()});Z("#result").addEventListener("cancel",s=>s.preventDefault());for(let s of _e("dialog"))s.addEventListener("pointerdown",t=>{if(t.target!==s||s.id==="result")return;let e=s.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&(s.id==="pause"?de.resume():s.close())});document.addEventListener("visibilitychange",()=>{document.hidden&&(de.pause(),te.quiet(!0))});addEventListener("pagehide",()=>{de.pause(),te.quiet(!0)});var ci=null;async function dr(s){try{s&&navigator.wakeLock&&!ci?(ci=await navigator.wakeLock.request("screen"),ci.addEventListener("release",()=>{ci=null})):!s&&ci&&(ci.release(),ci=null)}catch{ci=null}}var la=!1;function xm(s){if(s.preventDefault(),la)return;la=!0,ze=!1,te.quiet(!0),document.hidden||gn.lower();let t=()=>{gn.again()||gn.fail("3D \uD654\uBA74\uC774 \uB04A\uACBC\uC5B4\uC694.<br>\uBE0C\uB77C\uC6B0\uC800\uB97C \uC644\uC804\uD788 \uB2EB\uC558\uB2E4\uAC00 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.","\uADF8\uB798\uD53D \uB04A\uAE40")};document.hidden?document.addEventListener("visibilitychange",()=>setTimeout(t,300),{once:!0}):setTimeout(t,600)}function h0(){if(!zn)return Me.render(ge.scene,ge.cam);zn.begin(),Me.render(ge.scene,ge.cam),zn.end({bloom:.22,vig:.16,con:.1,sat:1.04,sharp:.25,sh:[1,1,1],hi:[1,1,1]})}function f0(s){if(la)return;requestAnimationFrame(f0);let t=s-mr,e=Math.min(t/1e3,.3);if(mr=s,t>1500&&Yt==="hud"&&ze){de.pause();return}if(!(document.hidden||!(e>0))){if(Yt==="garage")ge.tick(Math.min(e,.05),s/1e3),h0();else if(Yt==="hud")if(ze){ym(e);let n=Math.min(e,.1);for(;n>1e-4;){let i=Math.min(n,.034);q.update(i),n-=i}hm(e),q.render(),$p(e)}else l0()}}var Zo=s=>{Z("#loadBar").style.transform=`scaleX(${s})`},Gl=()=>new Promise(s=>setTimeout(s,20));async function vm(){oc(),Jl(pr());let s=(n,i,r)=>Z("#"+n).replaceChildren(...Object.entries(i).map(([o,a])=>{let l=document.createElement("button");return l.textContent=a.name||a,l.dataset.id=o,l.onclick=()=>r(o),l}));s("names",Object.fromEntries(Ue.map(n=>[n.id,n.name])),n=>n0(n)),s("roads",Object.fromEntries(lr.map(n=>[n,jo[n]?Gp[n]:an[n].name])),n=>{B.road=n,le(),Pi()}),_e("#roads button").forEach(n=>{n.style.backgroundColor=Jp[n.dataset.id]||"#8f8074",n.innerHTML=`<img alt="" draggable="false"><span>${n.textContent}</span>`}),s("ways",{w:"\uCD9C\uADFC",h:"\uD1F4\uADFC"},n=>{B.way=n,le(),Pi()}),s("times",Il,n=>{B.time=n,le(),Pi()}),s("weas",sh,n=>{B.wea=n,le(),Pi()}),s("modes",Wp,n=>{B.mode=n,le(),Pi()});try{await Promise.race([Promise.all([document.fonts.load("400 40px 'Gasoek One'","\uC6B4\uC804\uC11D"),document.fonts.load("italic 900 40px 'Plate Narrow'","A"),document.fonts.load("italic 900 40px 'Plate'","A"),document.fonts.load("600 16px Pretendard","\uC6B4\uC804")]),new Promise(n=>setTimeout(n,2500))])}catch{}let t=Z("#gl"),e="";t.addEventListener("webglcontextcreationerror",n=>{e=n.statusMessage||""});for(let n of[{antialias:fi>1,powerPreference:"high-performance"},{antialias:!1}])try{Me=new Ro({canvas:t,stencil:!1,...n});break}catch(i){e=e||i.message}if(!Me){gn.lower(),gn.fail(typeof WebGL2RenderingContext>"u"?"\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uB294 3D \uD654\uBA74 \uAE30\uB2A5\uC774 \uC5C6\uC5B4\uC694.<br>\uC0AC\uD30C\uB9AC\uB098 \uD06C\uB86C\uC744 \uC0C8 \uBC84\uC804\uC73C\uB85C \uC62C\uB824 \uC8FC\uC138\uC694.":"3D \uD654\uBA74\uC744 \uCF1C\uC9C0 \uBABB\uD588\uC5B4\uC694.<br>\uBE0C\uB77C\uC6B0\uC800\uB97C \uC644\uC804\uD788 \uB2EB\uC558\uB2E4\uAC00 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.",e||"3D \uD654\uBA74 \uC5C6\uC74C");return}Me.shadowMap.enabled=!0,Me.shadowMap.type=fl,Me.toneMapping=Ml,Me.info.autoReset=!0,t.addEventListener("webglcontextlost",xm),(Me.extensions.has("EXT_color_buffer_float")||Me.extensions.has("EXT_color_buffer_half_float"))&&fi<2&&(zn=new ko(Me,4)),Zo(.35),await Gl(),ge=new Lo(Me),ge.keep=fi?1:Be?2:4,Pe=innerWidth,Te=innerHeight,ge.size(Pe,Te,260),Zo(.6),await Gl(),ge.show(pr(),Qo()),Zo(.8),await Gl(),zn&&zn.begin();try{await Do(Me,ge.scene,ge.cam)}catch{}Me.setRenderTarget(null),Zo(1),vr(),mr=performance.now(),ge.tick(.02,0),h0(),gn.ok=!0,gn.busy(0),requestAnimationFrame(f0),addEventListener("resize",Li),addEventListener("orientationchange",()=>{setTimeout(Li,80),setTimeout(Li,420)}),B.steer==="tilt"&&Be&&!(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)?oa():B.steer==="tilt"&&document.addEventListener("click",()=>oa(),{once:!0})}vm().catch(s=>gn.fail("\uC5EC\uB294 \uC911\uC5D0 \uBA48\uCDC4\uC5B4\uC694.<br>\uB2E4\uC2DC \uC5F4\uC5B4\uB3C4 \uAC19\uC73C\uBA74 \uC774 \uD654\uBA74\uC744 \uCC0D\uC5B4 \uBCF4\uB0B4 \uC8FC\uC138\uC694.",String(s&&s.message).slice(0,90)));"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{});var Jh=new URL(import.meta.url).searchParams.get("v"),Xl=0;async function u0(){if(!(!Jh||Yt!=="garage"||document.hidden||Date.now()-Xl<2e4)){Xl=Date.now();try{let s=await fetch("./ver.txt?t="+Xl,{cache:"no-store"}),t=s.ok?(await s.text()).trim():"";if(!/^\d+\.\d+\.\d+$/.test(t)||t===Jh||Yt!=="garage"||Z("dialog[open]")||sessionStorage.getItem("unjeonseok.ver")===t)return;sessionStorage.setItem("unjeonseok.ver",t),location.reload()}catch{}}}document.addEventListener("visibilitychange",()=>setTimeout(u0,300));window.__drive={S:B,get game(){return q}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
