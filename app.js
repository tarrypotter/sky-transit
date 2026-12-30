var Gu=0,th=1,Wu=2;var eh=1,Xa=2,Kn=3,mn=0,$e=1,De=2,vi=0,ls=1,_s=2,nh=3,ih=4,Xu=5,Ni=100,qu=101,$u=102,Yu=103,Zu=104,Ju=200,Ku=201,ju=202,Qu=203,fa=204,da=205,tf=206,ef=207,nf=208,sf=209,rf=210,of=211,af=212,lf=213,cf=214,qa=0,$a=1,Ya=2,cs=3,Za=4,Ja=5,Ka=6,ja=7,sh=0,hf=1,uf=2,Mn=0,ff=1,df=2,pf=3,ys=4,mf=5,gf=6,xf=7;var rh=300,Ms=301,bs=302,Qa=303,tl=304,co=306,hs=1e3,$n=1001,pa=1002,an=1003,vf=1004;var ho=1005;var gn=1006,el=1007;var jn=1008;var On=1009,oh=1010,ah=1011,cr=1012,nl=1013,ki=1014,zn=1015,_i=1016,il=1017,sl=1018,hr=1020,lh=35902,ch=35899,hh=1021,uh=1022,ln=1023,tr=1026,ur=1027,rl=1028,ol=1029,fh=1030,al=1031;var ll=1033,uo=33776,fo=33777,po=33778,mo=33779,cl=35840,hl=35841,ul=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37808,xl=37809,vl=37810,_l=37811,yl=37812,Ml=37813,bl=37814,wl=37815,Sl=37816,El=37817,Tl=37818,Al=37819,Rl=37820,Cl=37821,Il=36492,Pl=36494,Ll=36495,Dl=36283,Ul=36284,Nl=36285,Fl=36286;var Or=2300,ma=2301,ua=2302,Hc=2400,Vc=2401,Gc=2402;var _f=3200,yf=3201;var dh=0,Mf=1,Rn="",We="srgb",us="srgb-linear",zr="linear",pe="srgb";var os=7680;var Wc=519,bf=512,wf=513,Sf=514,ph=515,Ef=516,Tf=517,Af=518,Rf=519,Xc=35044;var mh="300 es",Nn=2e3,kr=2001;var pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dc=Math.PI/180,ga=180/Math.PI;function fr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[s&255]+Ze[s>>8&255]+Ze[s>>16&255]+Ze[s>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function cp(s,t){return(s%t+t)%t}function pc(s,t,e){return(1-e)*s+e*t}function Ar(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function on(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var gt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==p){let g=1-a,m=c*d+l*f+h*p+u*v,b=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let T=Math.sqrt(w),R=Math.atan2(T,m*b);g=Math.sin(g*R)/T,a=Math.sin(a*R)/T}let M=a*b;if(c=c*g+d*M,l=l*g+f*M,h=h*g+p*M,u=u*g+v*M,g===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-a*f,t[e+2]=l*p+h*f+a*d-c*u,t[e+3]=h*p-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new F,fu=new Fn,te=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],b=i[1],w=i[4],M=i[7],T=i[2],R=i[5],S=i[8];return r[0]=o*v+a*b+c*T,r[3]=o*g+a*w+c*R,r[6]=o*m+a*M+c*S,r[1]=l*v+h*b+u*T,r[4]=l*g+h*w+u*R,r[7]=l*m+h*M+u*S,r[2]=d*v+f*b+p*T,r[5]=d*g+f*w+p*R,r[8]=d*m+f*M+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gc.makeScale(t,e)),this}rotate(t){return this.premultiply(gc.makeRotation(-t)),this}translate(t,e){return this.premultiply(gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gc=new te;function gh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Cf(){let s=Hr("canvas");return s.style.display="block",s}var du={};function er(s){s in du||(du[s]=!0,console.warn(s))}function If(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pu=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){let s={enabled:!0,workingColorSpace:us,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(i.r=di(i.r),i.g=di(i.g),i.b=di(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rn?zr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[us]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),s}var he=hp();function di(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ks,xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ks===void 0&&(ks=Hr("canvas")),ks.width=t.width,ks.height=t.height;let i=ks.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=di(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},up=0,nr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(xc(i[o].image)):r.push(xc(i[o]))}else r=xc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function xc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fp=0,vc=new F,tn=class s extends pi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=$n,i=$n,r=gn,o=jn,a=ln,c=On,l=s.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=fr(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=rh;tn.DEFAULT_ANISOTROPY=1;var ve=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,M=(f+1)/2,T=(m+1)/2,R=(h+d)/4,S=(u+v)/4,x=(p+g)/4;return w>M&&w>T?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=R/n,r=S/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=R/i,r=x/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=S/r,i=x/r),this.set(n,i,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new tn(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _a=class extends tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(t.matrixWorld),this.union(zo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),ko.subVectors(this.max,Rr),Hs.subVectors(t.a,Rr),Vs.subVectors(t.b,Rr),Gs.subVectors(t.c,Rr),Ri.subVectors(Vs,Hs),Ci.subVectors(Gs,Vs),ns.subVectors(Hs,Gs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-ns.z,ns.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,ns.z,0,-ns.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-ns.y,ns.x,0];return!_c(e,Hs,Vs,Gs,ko)||(e=[1,0,0,0,1,0,0,0,1],!_c(e,Hs,Vs,Gs,ko))?!1:(Ho.crossVectors(Ri,Ci),e=[Ho.x,Ho.y,Ho.z],_c(e,Hs,Vs,Gs,ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new F,new F,new F,new F,new F,new F,new F,new F],Ln=new F,zo=new Yn,Hs=new F,Vs=new F,Gs=new F,Ri=new F,Ci=new F,ns=new F,Rr=new F,ko=new F,Ho=new F,is=new F;function _c(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){is.fromArray(s,r);let a=i.x*Math.abs(is.x)+i.y*Math.abs(is.y)+i.z*Math.abs(is.z),c=t.dot(is),l=e.dot(is),h=n.dot(is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var dp=new Yn,Cr=new F,yc=new F,Zn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Cr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(yc)),this.expandByPoint(Cr.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ci=new F,Mc=new F,Vo=new F,Ii=new F,bc=new F,Go=new F,wc=new F,ir=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Mc.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(Mc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Vo),a=Ii.dot(this.direction),c=-Ii.dot(Vo),l=Ii.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Mc).addScaledVector(Vo,d),f}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),i=ci.dot(ci)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,i,r){bc.subVectors(e,t),Go.subVectors(n,t),wc.crossVectors(bc,Go);let o=this.direction.dot(wc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);let c=a*this.direction.dot(Go.crossVectors(Ii,Go));if(c<0)return null;let l=a*this.direction.dot(bc.cross(Ii));if(l<0||c+l>o)return null;let h=-a*Ii.dot(wc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,d,f,p,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,d,f,p,v,g)}set(t,e,n,i,r,o,a,c,l,h,u,d,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),o=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,v=l*u;e[0]=d+v*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,v=a*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*c,f=o*l,p=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pp,t,mp)}lookAt(t,e,n){let i=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Pi.crossVectors(n,dn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Pi.crossVectors(n,dn)),Pi.normalize(),Wo.crossVectors(dn,Pi),i[0]=Pi.x,i[4]=Wo.x,i[8]=dn.x,i[1]=Pi.y,i[5]=Wo.y,i[9]=dn.y,i[2]=Pi.z,i[6]=Wo.z,i[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],b=n[3],w=n[7],M=n[11],T=n[15],R=i[0],S=i[4],x=i[8],_=i[12],y=i[1],E=i[5],C=i[9],D=i[13],B=i[2],O=i[6],G=i[10],U=i[14],N=i[3],X=i[7],q=i[11],tt=i[15];return r[0]=o*R+a*y+c*B+l*N,r[4]=o*S+a*E+c*O+l*X,r[8]=o*x+a*C+c*G+l*q,r[12]=o*_+a*D+c*U+l*tt,r[1]=h*R+u*y+d*B+f*N,r[5]=h*S+u*E+d*O+f*X,r[9]=h*x+u*C+d*G+f*q,r[13]=h*_+u*D+d*U+f*tt,r[2]=p*R+v*y+g*B+m*N,r[6]=p*S+v*E+g*O+m*X,r[10]=p*x+v*C+g*G+m*q,r[14]=p*_+v*D+g*U+m*tt,r[3]=b*R+w*y+M*B+T*N,r[7]=b*S+w*E+M*O+T*X,r[11]=b*x+w*C+M*G+T*q,r[15]=b*_+w*D+M*U+T*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+v*(+e*c*f-e*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+m*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],b=u*g*l-v*d*l+v*c*f-a*g*f-u*c*m+a*d*m,w=p*d*l-h*g*l-p*c*f+o*g*f+h*c*m-o*d*m,M=h*v*l-p*u*l+p*a*f-o*v*f-h*a*m+o*u*m,T=p*u*c-h*v*c-p*a*d+o*v*d+h*a*g-o*u*g,R=e*b+n*w+i*M+r*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/R;return t[0]=b*S,t[1]=(v*d*r-u*g*r-v*i*f+n*g*f+u*i*m-n*d*m)*S,t[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*m+n*c*m)*S,t[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*S,t[4]=w*S,t[5]=(h*g*r-p*d*r+p*i*f-e*g*f-h*i*m+e*d*m)*S,t[6]=(p*c*r-o*g*r-p*i*l+e*g*l+o*i*m-e*c*m)*S,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*f+e*c*f)*S,t[8]=M*S,t[9]=(p*u*r-h*v*r-p*n*f+e*v*f+h*n*m-e*u*m)*S,t[10]=(o*v*r-p*a*r+p*n*l-e*v*l-o*n*m+e*a*m)*S,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*S,t[12]=T*S,t[13]=(h*v*i-p*u*i+p*n*d-e*v*d-h*n*g+e*u*g)*S,t[14]=(p*a*i-o*v*i-p*n*c+e*v*c+o*n*g-e*a*g)*S,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,v=o*h,g=o*u,m=a*u,b=c*l,w=c*h,M=c*u,T=n.x,R=n.y,S=n.z;return i[0]=(1-(v+m))*T,i[1]=(f+M)*T,i[2]=(p-w)*T,i[3]=0,i[4]=(f-M)*R,i[5]=(1-(d+m))*R,i[6]=(g+b)*R,i[7]=0,i[8]=(p+w)*S,i[9]=(g-b)*S,i[10]=(1-(d+v))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ws.set(i[0],i[1],i[2]).length(),o=Ws.set(i[4],i[5],i[6]).length(),a=Ws.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Dn.copy(this);let l=1/r,h=1/o,u=1/a;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Nn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,v;if(c)p=r/(o-r),v=o*r/(o-r);else if(a===Nn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===kr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Nn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,v;if(c)p=1/(o-r),v=o/(o-r);else if(a===Nn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===kr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ws=new F,Dn=new me,pp=new F(0,0,0),mp=new F(1,1,1),Pi=new F,Wo=new F,dn=new F,gu=new me,xu=new Fn,vn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xu.setFromEuler(this),this.setFromQuaternion(xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gp=0,vu=new F,Xs=new Fn,hi=new me,Xo=new F,Ir=new F,xp=new F,vp=new Fn,_u=new F(1,0,0),yu=new F(0,1,0),Mu=new F(0,0,1),bu={type:"added"},_p={type:"removed"},qs={type:"childadded",child:null},Sc={type:"childremoved",child:null},Xe=class s extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new F,e=new vn,n=new Fn,i=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new te}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(_u,t)}rotateY(t){return this.rotateOnAxis(yu,t)}rotateZ(t){return this.rotateOnAxis(Mu,t)}translateOnAxis(t,e){return vu.copy(t).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_u,t)}translateY(t){return this.translateOnAxis(yu,t)}translateZ(t){return this.translateOnAxis(Mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xo.copy(t):Xo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Ir,Xo,this.up):hi.lookAt(Xo,Ir,this.up),this.quaternion.setFromRotationMatrix(hi),i&&(hi.extractRotation(i.matrixWorld),Xs.setFromRotationMatrix(hi),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),qs.child=t,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_p),Sc.child=t,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Xe.DEFAULT_UP=new F(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new F,ui=new F,Ec=new F,fi=new F,$s=new F,Ys=new F,wu=new F,Tc=new F,Ac=new F,Rc=new F,Cc=new ve,Ic=new ve,Pc=new ve,Ui=class s{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Un.subVectors(t,e),i.cross(Un);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Un.subVectors(i,e),ui.subVectors(n,e),Ec.subVectors(t,e);let o=Un.dot(Un),a=Un.dot(ui),c=Un.dot(Ec),l=ui.dot(ui),h=ui.dot(Ec),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Cc.setScalar(0),Ic.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(t,e),Ic.fromBufferAttribute(t,n),Pc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Cc,r.x),o.addScaledVector(Ic,r.y),o.addScaledVector(Pc,r.z),o}static isFrontFacing(t,e,n,i){return Un.subVectors(n,e),ui.subVectors(t,e),Un.cross(ui).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Un.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;$s.subVectors(i,n),Ys.subVectors(r,n),Tc.subVectors(t,n);let c=$s.dot(Tc),l=Ys.dot(Tc);if(c<=0&&l<=0)return e.copy(n);Ac.subVectors(t,i);let h=$s.dot(Ac),u=Ys.dot(Ac);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector($s,o);Rc.subVectors(t,r);let f=$s.dot(Rc),p=Ys.dot(Rc);if(p>=0&&f<=p)return e.copy(r);let v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ys,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return wu.subVectors(r,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(wu,a);let m=1/(g+v+d);return o=v*m,a=d*m,e.copy(n).addScaledVector($s,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},qo={h:0,s:0,l:0};function Lc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=he.workingColorSpace){if(t=cp(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Lc(o,r,t+1/3),this.g=Lc(o,r,t),this.b=Lc(o,r,t-1/3)}return he.colorSpaceToWorking(this,i),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=Pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return he.workingToColorSpace(Je.copy(this),t),Math.round(le(Je.r*255,0,255))*65536+Math.round(le(Je.g*255,0,255))*256+Math.round(le(Je.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Je.copy(this),e);let n=Je.r,i=Je.g,r=Je.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=We){he.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,i=Je.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(qo);let n=pc(Li.h,qo.h,e),i=pc(Li.s,qo.s,e),r=pc(Li.l,qo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Tt;Tt.NAMES=Pf;var yp=0,Jn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=ls,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=da,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fa&&(n.blendSrc=this.blendSrc),this.blendDst!==da&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fi=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new F,$o=new gt,Mp=0,re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ar(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=on(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ar(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ar(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ar(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ar(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),i=on(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),i=on(i,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xc&&(t.usage=this.usage),t}};var fs=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ds=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ot=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},bp=0,En=new me,Dc=new Xe,Zs=new F,pn=new Yn,Pr=new Yn,Ge=new F,Qt=class s extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gh(t)?ds:fs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Dc.lookAt(t),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(pn.min,Pr.min),pn.expandByPoint(Ge),Ge.addVectors(pn.max,Pr.max),pn.expandByPoint(Ge)):(pn.expandByPoint(Pr.min),pn.expandByPoint(Pr.max))}pn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ge.fromBufferAttribute(a,l),c&&(Zs.fromBufferAttribute(t,l),Ge.add(Zs)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let x=0;x<n.count;x++)a[x]=new F,c[x]=new F;let l=new F,h=new F,u=new F,d=new gt,f=new gt,p=new gt,v=new F,g=new F;function m(x,_,y){l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,x),f.fromBufferAttribute(r,_),p.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),p.sub(d);let E=1/(f.x*p.y-p.x*f.y);isFinite(E)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(E),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(E),a[x].add(v),a[_].add(v),a[y].add(v),c[x].add(g),c[_].add(g),c[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let x=0,_=b.length;x<_;++x){let y=b[x],E=y.start,C=y.count;for(let D=E,B=E+C;D<B;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let w=new F,M=new F,T=new F,R=new F;function S(x){T.fromBufferAttribute(i,x),R.copy(T);let _=a[x];w.copy(_),w.sub(T.multiplyScalar(T.dot(_))).normalize(),M.crossVectors(R,_);let E=M.dot(c[x])<0?-1:1;o.setXYZW(x,w.x,w.y,w.z,E)}for(let x=0,_=b.length;x<_;++x){let y=b[x],E=y.start,C=y.count;for(let D=E,B=E+C;D<B;D+=3)S(t.getX(D+0)),S(t.getX(D+1)),S(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new re(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Su=new me,ss=new ir,Yo=new Zn,Eu=new F,Zo=new F,Jo=new F,Ko=new F,Uc=new F,jo=new F,Tu=new F,Qo=new F,ee=class extends Xe{constructor(t=new Qt,e=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){jo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Uc.fromBufferAttribute(u,t),o?jo.addScaledVector(Uc,h):jo.addScaledVector(Uc.sub(e),h))}e.add(jo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(Yo.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Yo,Eu)===null||ss.origin.distanceToSquared(Eu)>(t.far-t.near)**2))&&(Su.copy(r).invert(),ss.copy(t.ray).applyMatrix4(Su),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=o[g.materialIndex],b=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=b,T=w;M<T;M+=3){let R=a.getX(M),S=a.getX(M+1),x=a.getX(M+2);i=ta(this,m,t,n,l,h,u,R,S,x),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let b=a.getX(g),w=a.getX(g+1),M=a.getX(g+2);i=ta(this,o,t,n,l,h,u,b,w,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=o[g.materialIndex],b=Math.max(g.start,f.start),w=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=b,T=w;M<T;M+=3){let R=M,S=M+1,x=M+2;i=ta(this,m,t,n,l,h,u,R,S,x),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let b=g,w=g+1,M=g+2;i=ta(this,o,t,n,l,h,u,b,w,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function wp(s,t,e,n,i,r,o,a){let c;if(t.side===$e?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===mn,a),c===null)return null;Qo.copy(a),Qo.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Qo);return l<e.near||l>e.far?null:{distance:l,point:Qo.clone(),object:s}}function ta(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Zo),s.getVertexPosition(c,Jo),s.getVertexPosition(l,Ko);let h=wp(s,t,e,n,Zo,Jo,Ko,Tu);if(h){let u=new F;Ui.getBarycoord(Tu,Zo,Jo,Ko,u),i&&(h.uv=Ui.getInterpolatedAttribute(i,a,c,l,u,new gt)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,a,c,l,u,new gt)),o&&(h.normal=Ui.getInterpolatedAttribute(o,a,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};Ui.getNormal(Zo,Jo,Ko,d.normal),h.face=d,h.barycoord=u}return h}var be=class s extends Qt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function p(v,g,m,b,w,M,T,R,S,x,_){let y=M/S,E=T/x,C=M/2,D=T/2,B=R/2,O=S+1,G=x+1,U=0,N=0,X=new F;for(let q=0;q<G;q++){let tt=q*E-D;for(let lt=0;lt<O;lt++){let ht=lt*y-C;X[v]=ht*b,X[g]=tt*w,X[m]=B,l.push(X.x,X.y,X.z),X[v]=0,X[g]=0,X[m]=R>0?1:-1,h.push(X.x,X.y,X.z),u.push(lt/S),u.push(1-q/x),U+=1}}for(let q=0;q<x;q++)for(let tt=0;tt<S;tt++){let lt=d+tt+O*q,ht=d+tt+O*(q+1),ot=d+(tt+1)+O*(q+1),Xt=d+(tt+1)+O*q;c.push(lt,ht,Xt),c.push(ht,ot,Xt),N+=6}a.addGroup(f,N,_),f+=N,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ws(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){let t={};for(let e=0;e<s.length;e++){let n=ws(s[e]);for(let i in n)t[i]=n[i]}return t}function Sp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function xh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Lf={clone:ws,merge:je},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Wr=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new F,Au=new gt,Ru=new gt,Ke=class extends Wr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,Au,Ru),e.subVectors(Ru,Au)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Js=-90,Ks=1,ya=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ke(Js,Ks,t,e);i.layers=this.layers,this.add(i);let r=new Ke(Js,Ks,t,e);r.layers=this.layers,this.add(r);let o=new Ke(Js,Ks,t,e);o.layers=this.layers,this.add(o);let a=new Ke(Js,Ks,t,e);a.layers=this.layers,this.add(a);let c=new Ke(Js,Ks,t,e);c.layers=this.layers,this.add(c);let l=new Ke(Js,Ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xr=class extends tn{constructor(t=[],e=Ms,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ma=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Xr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new be(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:vi});r.uniforms.tEquirect.value=e;let o=new ee(i,r),a=e.minFilter;return e.minFilter===jn&&(e.minFilter=gn),new ya(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Se=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ap={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ap)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var mi=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var rr=class extends tn{constructor(t=null,e=1,n=1,i,r,o,a,c,l=an,h=an,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class extends re{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new me,Cu=new me,ea=[],Iu=new Yn,Rp=new me,Lr=new ee,Dr=new Zn,Bn=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Rp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Iu.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Dr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),t.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,js),Cu.multiplyMatrices(n,js),Lr.matrixWorld=Cu,Lr.raycast(t,ea);for(let o=0,a=ea.length;o<a;o++){let c=ea[o];c.instanceId=r,c.object=this,e.push(c)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(i*this.count),i,this.count,rl,zn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nc=new F,Cp=new F,Ip=new te,qn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Nc.subVectors(n,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Nc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ip.getNormalMatrix(t),i=this.coplanarPoint(Nc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new Zn,Pp=new gt(.5,.5),na=new F,or=class{constructor(t=new qn,e=new qn,n=new qn,i=new qn,r=new qn,o=new qn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],b=r[12],w=r[13],M=r[14],T=r[15];if(i[0].setComponents(l-o,f-h,m-p,T-b).normalize(),i[1].setComponents(l+o,f+h,m+p,T+b).normalize(),i[2].setComponents(l+a,f+u,m+v,T+w).normalize(),i[3].setComponents(l-a,f-u,m-v,T-w).normalize(),n)i[4].setComponents(c,d,g,M).normalize(),i[5].setComponents(l-c,f-d,m-g,T-M).normalize();else if(i[4].setComponents(l-c,f-d,m-g,T-M).normalize(),e===Nn)i[5].setComponents(l+c,f+d,m+g,T+M).normalize();else if(e===kr)i[5].setComponents(c,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=Pp.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(na.x=i.normal.x>0?t.max.x:t.min.x,na.y=i.normal.y>0?t.max.y:t.min.y,na.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ba=class extends Jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wa=new F,Sa=new F,Pu=new me,Ur=new ir,ia=new Zn,Fc=new F,Lu=new F,Ea=class extends Xe{constructor(t=new Qt,e=new ba){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)wa.fromBufferAttribute(e,i-1),Sa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=wa.distanceTo(Sa);t.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(i),ia.radius+=r,t.ray.intersectsSphere(ia)===!1)return;Pu.copy(i).invert(),Ur.copy(t.ray).applyMatrix4(Pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=l){let m=h.getX(v),b=h.getX(v+1),w=sa(this,t,Ur,c,m,b,v);w&&e.push(w)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(f),m=sa(this,t,Ur,c,v,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=l){let m=sa(this,t,Ur,c,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=sa(this,t,Ur,c,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sa(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(wa.fromBufferAttribute(a,i),Sa.fromBufferAttribute(a,r),e.distanceSqToSegment(wa,Sa,Fc,Lu)>n)return;Fc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Fc);if(!(l<t.near||l>t.far))return{distance:l,point:Lu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Du=new F,Uu=new F,qr=class extends Ea{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Du.fromBufferAttribute(e,i),Uu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Du.distanceTo(Uu);t.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ta=class extends Jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nu=new me,qc=new ir,ra=new Zn,oa=new F,gi=class extends Xe{constructor(t=new Qt,e=new Ta){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(i),ra.radius+=r,t.ray.intersectsSphere(ra)===!1)return;Nu.copy(i).invert(),qc.copy(t.ray).applyMatrix4(Nu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,v=f;p<v;p++){let g=l.getX(p);oa.fromBufferAttribute(u,g),Fu(oa,g,c,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++)oa.fromBufferAttribute(u,p),Fu(oa,p,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fu(s,t,e,n,i,r,o){let a=qc.distanceSqToPoint(s);if(a<e){let c=new F;qc.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $r=class extends tn{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yr=class extends tn{constructor(t,e,n=ki,i,r,o,a=an,c=an,l,h=tr,u=1){if(h!==tr&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Zr=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Jr=class s extends Qt{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=n*2+r,v=i+1,g=new F,m=new F;for(let b=0;b<=p;b++){let w=0,M=0,T=0,R=0;if(b<=n){let _=b/n,y=_*Math.PI/2;M=-h-t*Math.cos(y),T=t*Math.sin(y),R=-t*Math.cos(y),w=_*u}else if(b<=n+r){let _=(b-n)/r;M=-h+_*e,T=t,R=0,w=u+_*d}else{let _=(b-n-r)/n,y=_*Math.PI/2;M=h+t*Math.sin(y),T=t*Math.cos(y),R=t*Math.sin(y),w=u+d+_*u}let S=Math.max(0,Math.min(1,w/f)),x=0;b===0?x=.5/i:b===p&&(x=-.5/i);for(let _=0;_<=i;_++){let y=_/i,E=y*Math.PI*2,C=Math.sin(E),D=Math.cos(E);m.x=-T*D,m.y=M,m.z=T*C,a.push(m.x,m.y,m.z),g.set(-T*D,R,T*C),g.normalize(),c.push(g.x,g.y,g.z),l.push(y+x,S)}if(b>0){let _=(b-1)*v;for(let y=0;y<i;y++){let E=_+y,C=_+y+1,D=b*v+y,B=b*v+y+1;o.push(E,C,D),o.push(C,B,D)}}}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Oe=class s extends Qt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],g=n/2,m=0;b(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function b(){let M=new F,T=new F,R=0,S=(e-t)/n;for(let x=0;x<=r;x++){let _=[],y=x/r,E=y*(e-t)+t;for(let C=0;C<=i;C++){let D=C/i,B=D*c+a,O=Math.sin(B),G=Math.cos(B);T.x=E*O,T.y=-y*n+g,T.z=E*G,u.push(T.x,T.y,T.z),M.set(O,S,G).normalize(),d.push(M.x,M.y,M.z),f.push(D,1-y),_.push(p++)}v.push(_)}for(let x=0;x<i;x++)for(let _=0;_<r;_++){let y=v[_][x],E=v[_+1][x],C=v[_+1][x+1],D=v[_][x+1];(t>0||_!==0)&&(h.push(y,E,D),R+=3),(e>0||_!==r-1)&&(h.push(E,C,D),R+=3)}l.addGroup(m,R,0),m+=R}function w(M){let T=p,R=new gt,S=new F,x=0,_=M===!0?t:e,y=M===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),p++;let E=p;for(let C=0;C<=i;C++){let B=C/i*c+a,O=Math.cos(B),G=Math.sin(B);S.x=_*G,S.y=g*y,S.z=_*O,u.push(S.x,S.y,S.z),d.push(0,y,0),R.x=O*.5+.5,R.y=G*.5*y+.5,f.push(R.x,R.y),p++}for(let C=0;C<i;C++){let D=T+C,B=E+C;M===!0?h.push(B,B+1,D):h.push(B+1,B,D),x+=3}l.addGroup(m,x,M===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new gt:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,i=[],r=[],o=[],a=new F,c=new me;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(le(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ar=class extends _n{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new gt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Aa=class extends ar{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var aa=new F,Bc=new vh,Oc=new vh,zc=new vh,Ra=class extends _n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new F){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(aa.subVectors(i[0],i[1]).add(i[0]),l=aa);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(aa.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=aa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Bc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,v,g),Oc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,v,g),zc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Oc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),zc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Bc.calc(c),Oc.calc(c),zc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new F().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bu(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Lp(s,t){let e=1-s;return e*e*t}function Dp(s,t){return 2*(1-s)*s*t}function Up(s,t){return s*s*t}function Fr(s,t,e,n){return Lp(s,t)+Dp(s,e)+Up(s,n)}function Np(s,t){let e=1-s;return e*e*e*t}function Fp(s,t){let e=1-s;return 3*e*e*s*t}function Bp(s,t){return 3*(1-s)*s*s*t}function Op(s,t){return s*s*s*t}function Br(s,t,e,n,i){return Np(s,t)+Fp(s,e)+Bp(s,n)+Op(s,i)}var Kr=class extends _n{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,i.x,r.x,o.x,a.x),Br(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends _n{constructor(t=new F,e=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new F){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,i.x,r.x,o.x,a.x),Br(t,i.y,r.y,o.y,a.y),Br(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jr=class extends _n{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends _n{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends _n{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,i.x,r.x,o.x),Fr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends _n{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,i.x,r.x,o.x),Fr(t,i.y,r.y,o.y),Fr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Bu(a,c.x,l.x,h.x,u.x),Bu(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new gt().fromArray(i))}return this}},$c=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:Ra,CubicBezierCurve:Kr,CubicBezierCurve3:Ca,EllipseCurve:ar,LineCurve:jr,LineCurve3:Ia,QuadraticBezierCurve:Qr,QuadraticBezierCurve3:Pa,SplineCurve:to}),La=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $c[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new $c[i.type]().fromJSON(i))}return this}},eo=class extends La{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jr(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Qr(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Kr(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new to(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new ar(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bi=class extends eo{constructor(t){super(t),this.uuid=fr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new eo().fromJSON(i))}return this}};function zp(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Df(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Wp(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return no(r,o,e,a,c,l,0),o}function Df(s,t,e,n,i){let r;if(i===e0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ou(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ou(o/n|0,s[o],s[o+1],r);return r&&lr(r,r.next)&&(so(r),r=r.next),r}function ps(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(lr(e,e.next)||Ae(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function no(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Zp(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Hp(s,n,i,r):kp(s)){t.push(c.i,s.i,l.i),so(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Vp(ps(s),t),no(s,t,e,n,i,r,2)):o===2&&Gp(s,t,e,n,i,r):no(ps(s),t,e,n,i,r,1);break}}}function kp(s){let t=s.prev,e=s,n=s.next;if(Ae(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),d=Math.max(i,r,o),f=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Nr(i,a,r,c,o,l,p.x,p.y)&&Ae(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Hp(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ae(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,c,l),p=Math.min(h,u,d),v=Math.max(a,c,l),g=Math.max(h,u,d),m=Yc(f,p,t,e,n),b=Yc(v,g,t,e,n),w=s.prevZ,M=s.nextZ;for(;w&&w.z>=m&&M&&M.z<=b;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=g&&w!==i&&w!==o&&Nr(a,h,c,u,l,d,w.x,w.y)&&Ae(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&Nr(a,h,c,u,l,d,M.x,M.y)&&Ae(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=g&&w!==i&&w!==o&&Nr(a,h,c,u,l,d,w.x,w.y)&&Ae(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=b;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==o&&Nr(a,h,c,u,l,d,M.x,M.y)&&Ae(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Vp(s,t){let e=s;do{let n=e.prev,i=e.next.next;!lr(n,i)&&Nf(n,e,e.next,i)&&io(n,i)&&io(i,n)&&(t.push(n.i,e.i,i.i),so(e),so(e.next),e=s=i),e=e.next}while(e!==s);return ps(e)}function Gp(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jp(o,a)){let c=Ff(o,a);o=ps(o,o.next),c=ps(c,c.next),no(o,t,e,n,i,r,0),no(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Wp(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Df(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Kp(l))}i.sort(Xp);for(let r=0;r<i.length;r++)e=qp(i[r],e);return e}function Xp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function qp(s,t){let e=$p(s,t);if(!e)return t;let n=Ff(e,s);return ps(n,n.next),ps(e,e.next)}function $p(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(lr(s,e))return e;do{if(lr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Uf(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);io(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Yp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Yp(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function Zp(s,t,e,n){let i=s;do i.z===0&&(i.z=Yc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Jp(i)}function Jp(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Yc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Kp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Uf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Nr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Uf(s,t,e,n,i,r,o,a)}function jp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Qp(s,t)&&(io(s,t)&&io(t,s)&&t0(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||lr(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function lr(s,t){return s.x===t.x&&s.y===t.y}function Nf(s,t,e,n){let i=ca(Ae(s,t,e)),r=ca(Ae(s,t,n)),o=ca(Ae(e,n,s)),a=ca(Ae(e,n,t));return!!(i!==r&&o!==a||i===0&&la(s,e,t)||r===0&&la(s,n,t)||o===0&&la(e,s,n)||a===0&&la(e,t,n))}function la(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ca(s){return s>0?1:s<0?-1:0}function Qp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Nf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function io(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function t0(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ff(s,t){let e=Zc(s.i,s.x,s.y),n=Zc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ou(s,t,e,n){let i=Zc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function so(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Zc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Jc=class{static triangulate(t,e,n=2){return zp(t,e,n)}},as=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];zu(t),ku(n,t);let o=t.length;e.forEach(zu);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,ku(n,e[c]);let a=Jc.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function zu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ku(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ms=class s extends Qt{constructor(t=new Bi([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Ot(i,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:n0,w,M=!1,T,R,S,x;m&&(w=m.getSpacedPoints(h),M=!0,d=!1,T=m.computeFrenetFrames(h,!1),R=new F,S=new F,x=new F),d||(g=0,f=0,p=0,v=0);let _=a.extractPoints(l),y=_.shape,E=_.holes;if(!as.isClockWise(y)){y=y.reverse();for(let Q=0,nt=E.length;Q<nt;Q++){let it=E[Q];as.isClockWise(it)&&(E[Q]=it.reverse())}}function D(Q){let it=10000000000000001e-36,et=Q[0];for(let pt=1;pt<=Q.length;pt++){let ct=pt%Q.length,_t=Q[ct],Kt=_t.x-et.x,Jt=_t.y-et.y,P=Kt*Kt+Jt*Jt,A=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(et.x),Math.abs(et.y)),W=it*A*A;if(P<=W){Q.splice(ct,1),pt--;continue}et=_t}}D(y),E.forEach(D);let B=E.length,O=y;for(let Q=0;Q<B;Q++){let nt=E[Q];y=y.concat(nt)}function G(Q,nt,it){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(nt,it)}let U=y.length;function N(Q,nt,it){let et,pt,ct,_t=Q.x-nt.x,Kt=Q.y-nt.y,Jt=it.x-Q.x,P=it.y-Q.y,A=_t*_t+Kt*Kt,W=_t*P-Kt*Jt;if(Math.abs(W)>Number.EPSILON){let Z=Math.sqrt(A),at=Math.sqrt(Jt*Jt+P*P),K=nt.x-Kt/Z,zt=nt.y+_t/Z,xt=it.x-P/at,Nt=it.y+Jt/at,Ft=((xt-K)*P-(Nt-zt)*Jt)/(_t*P-Kt*Jt);et=K+_t*Ft-Q.x,pt=zt+Kt*Ft-Q.y;let ut=et*et+pt*pt;if(ut<=2)return new gt(et,pt);ct=Math.sqrt(ut/2)}else{let Z=!1;_t>Number.EPSILON?Jt>Number.EPSILON&&(Z=!0):_t<-Number.EPSILON?Jt<-Number.EPSILON&&(Z=!0):Math.sign(Kt)===Math.sign(P)&&(Z=!0),Z?(et=-Kt,pt=_t,ct=Math.sqrt(A)):(et=_t,pt=Kt,ct=Math.sqrt(A/2))}return new gt(et/ct,pt/ct)}let X=[];for(let Q=0,nt=O.length,it=nt-1,et=Q+1;Q<nt;Q++,it++,et++)it===nt&&(it=0),et===nt&&(et=0),X[Q]=N(O[Q],O[it],O[et]);let q=[],tt,lt=X.concat();for(let Q=0,nt=B;Q<nt;Q++){let it=E[Q];tt=[];for(let et=0,pt=it.length,ct=pt-1,_t=et+1;et<pt;et++,ct++,_t++)ct===pt&&(ct=0),_t===pt&&(_t=0),tt[et]=N(it[et],it[ct],it[_t]);q.push(tt),lt=lt.concat(tt)}let ht;if(g===0)ht=as.triangulateShape(O,E);else{let Q=[],nt=[];for(let it=0;it<g;it++){let et=it/g,pt=f*Math.cos(et*Math.PI/2),ct=p*Math.sin(et*Math.PI/2)+v;for(let _t=0,Kt=O.length;_t<Kt;_t++){let Jt=G(O[_t],X[_t],ct);Pt(Jt.x,Jt.y,-pt),et===0&&Q.push(Jt)}for(let _t=0,Kt=B;_t<Kt;_t++){let Jt=E[_t];tt=q[_t];let P=[];for(let A=0,W=Jt.length;A<W;A++){let Z=G(Jt[A],tt[A],ct);Pt(Z.x,Z.y,-pt),et===0&&P.push(Z)}et===0&&nt.push(P)}}ht=as.triangulateShape(Q,nt)}let ot=ht.length,Xt=p+v;for(let Q=0;Q<U;Q++){let nt=d?G(y[Q],lt[Q],Xt):y[Q];M?(S.copy(T.normals[0]).multiplyScalar(nt.x),R.copy(T.binormals[0]).multiplyScalar(nt.y),x.copy(w[0]).add(S).add(R),Pt(x.x,x.y,x.z)):Pt(nt.x,nt.y,0)}for(let Q=1;Q<=h;Q++)for(let nt=0;nt<U;nt++){let it=d?G(y[nt],lt[nt],Xt):y[nt];M?(S.copy(T.normals[Q]).multiplyScalar(it.x),R.copy(T.binormals[Q]).multiplyScalar(it.y),x.copy(w[Q]).add(S).add(R),Pt(x.x,x.y,x.z)):Pt(it.x,it.y,u/h*Q)}for(let Q=g-1;Q>=0;Q--){let nt=Q/g,it=f*Math.cos(nt*Math.PI/2),et=p*Math.sin(nt*Math.PI/2)+v;for(let pt=0,ct=O.length;pt<ct;pt++){let _t=G(O[pt],X[pt],et);Pt(_t.x,_t.y,u+it)}for(let pt=0,ct=E.length;pt<ct;pt++){let _t=E[pt];tt=q[pt];for(let Kt=0,Jt=_t.length;Kt<Jt;Kt++){let P=G(_t[Kt],tt[Kt],et);M?Pt(P.x,P.y+w[h-1].y,w[h-1].x+it):Pt(P.x,P.y,u+it)}}}J(),j();function J(){let Q=i.length/3;if(d){let nt=0,it=U*nt;for(let et=0;et<ot;et++){let pt=ht[et];Ct(pt[2]+it,pt[1]+it,pt[0]+it)}nt=h+g*2,it=U*nt;for(let et=0;et<ot;et++){let pt=ht[et];Ct(pt[0]+it,pt[1]+it,pt[2]+it)}}else{for(let nt=0;nt<ot;nt++){let it=ht[nt];Ct(it[2],it[1],it[0])}for(let nt=0;nt<ot;nt++){let it=ht[nt];Ct(it[0]+U*h,it[1]+U*h,it[2]+U*h)}}n.addGroup(Q,i.length/3-Q,0)}function j(){let Q=i.length/3,nt=0;vt(O,nt),nt+=O.length;for(let it=0,et=E.length;it<et;it++){let pt=E[it];vt(pt,nt),nt+=pt.length}n.addGroup(Q,i.length/3-Q,1)}function vt(Q,nt){let it=Q.length;for(;--it>=0;){let et=it,pt=it-1;pt<0&&(pt=Q.length-1);for(let ct=0,_t=h+g*2;ct<_t;ct++){let Kt=U*ct,Jt=U*(ct+1),P=nt+et+Kt,A=nt+pt+Kt,W=nt+pt+Jt,Z=nt+et+Jt;ie(P,A,W,Z)}}}function Pt(Q,nt,it){c.push(Q),c.push(nt),c.push(it)}function Ct(Q,nt,it){fe(Q),fe(nt),fe(it);let et=i.length/3,pt=b.generateTopUV(n,i,et-3,et-2,et-1);L(pt[0]),L(pt[1]),L(pt[2])}function ie(Q,nt,it,et){fe(Q),fe(nt),fe(et),fe(nt),fe(it),fe(et);let pt=i.length/3,ct=b.generateSideWallUV(n,i,pt-6,pt-3,pt-2,pt-1);L(ct[0]),L(ct[1]),L(ct[3]),L(ct[1]),L(ct[2]),L(ct[3])}function fe(Q){i.push(c[Q*3+0]),i.push(c[Q*3+1]),i.push(c[Q*3+2])}function L(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return i0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new $c[i.type]().fromJSON(i)),new s(n,t.options)}},n0={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new gt(r,o),new gt(a,c),new gt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new gt(o,1-c),new gt(l,1-u),new gt(d,1-p),new gt(v,1-m)]:[new gt(a,1-c),new gt(h,1-u),new gt(f,1-p),new gt(g,1-m)]}};function i0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xi=class s extends Qt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let b=m*d-o;for(let w=0;w<l;w++){let M=w*u-r;p.push(M,-b,0),v.push(0,0,1),g.push(w/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<a;b++){let w=b+l*m,M=b+l*(m+1),T=b+1+l*(m+1),R=b+1+l*m;f.push(w,M,R),f.push(M,T,R)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var An=class s extends Qt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new F,d=new F,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let b=[],w=m/n,M=0;m===0&&o===0?M=.5/e:m===n&&c===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){let R=T/e;u.x=-t*Math.cos(i+R*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(i+R*r)*Math.sin(o+w*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(R+M,1-w),b.push(l++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let w=h[m][b+1],M=h[m][b],T=h[m+1][b],R=h[m+1][b+1];(m!==0||o>0)&&f.push(w,M,R),(m!==n-1||c<Math.PI)&&f.push(M,T,R)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gs=class s extends Qt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new F,u=new F,d=new F;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let v=p/i*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let v=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,b=(i+1)*f+p;o.push(v,g,b),o.push(g,m,b)}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var we=class extends Jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Da=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ua=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ha(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function s0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var xs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Na=class extends xs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vc:r=t,a=2*e-n;break;case Gc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vc:o=t,c=2*n-e;break;case Gc:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,b=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,w=(-1-f)*g+(1.5+f)*v+.5*p,M=f*g-f*v;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+b*o[l+T]+w*o[c+T]+M*o[u+T];return r}},Fa=class extends xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ba=class extends xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},yn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ha(e,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ha(t.times,Array),values:ha(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case ma:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&s0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ua,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=ma;var Oi=class extends yn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Or;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends yn{constructor(t,e,n,i){super(t,e,n,i)}};Oa.prototype.ValueTypeName="color";var za=class extends yn{constructor(t,e,n,i){super(t,e,n,i)}};za.prototype.ValueTypeName="number";var ka=class extends xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Fn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ro=class extends yn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends yn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Or;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends yn{constructor(t,e,n,i){super(t,e,n,i)}};Ha.prototype.ValueTypeName="vector";var Va=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Bf=new Va,Ga=class{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ao=class extends oo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},kc=new me,Hu=new F,Vu=new F,Kc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vu),e.updateMatrixWorld(),kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vs=class extends Wr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jc=class extends Kc{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new jc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wa=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var _h="\\[\\]\\.:\\/",r0=new RegExp("["+_h+"]","g"),yh="[^"+_h+"]",o0="[^"+_h.replace("\\.","")+"]",a0=/((?:WC+[\/:])*)/.source.replace("WC",yh),l0=/(WCOD+)?/.source.replace("WCOD",o0),c0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),h0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),u0=new RegExp("^"+a0+l0+c0+h0+"$"),f0=["material","materials","bones","map"],Qc=class{constructor(t,e,n){let i=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(r0,"")}static parseTrackName(t){let e=u0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);f0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Qc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $x=new Float32Array(1);function Mh(s,t,e,n){let i=d0(n);switch(e){case hh:return s*t;case rl:return s*t/i.components*i.byteLength;case ol:return s*t/i.components*i.byteLength;case fh:return s*t*2/i.components*i.byteLength;case al:return s*t*2/i.components*i.byteLength;case uh:return s*t*3/i.components*i.byteLength;case ln:return s*t*4/i.components*i.byteLength;case ll:return s*t*4/i.components*i.byteLength;case uo:case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hl:case fl:return Math.max(s,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(s,8)*Math.max(t,8)/2;case dl:case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ml:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Il:case Pl:case Ll:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Dl:case Ul:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Nl:case Fl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function d0(s){switch(s){case On:case oh:return{byteLength:1,components:1};case cr:case ah:case _i:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case ki:case nl:case zn:return{byteLength:4,components:1};case lh:case ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ad(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function y0(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let v=u[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,N0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,X0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,q0=`vec3 transformedNormal = objectNormal;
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
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",j0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vm=`PhysicalMaterial material;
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
#endif`,_m=`struct PhysicalMaterial {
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
}`,ym=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r1=`float getShadowMask() {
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
}`,o1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,l1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,h1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M1=`uniform sampler2D t2D;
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`#include <common>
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
}`,A1=`#if DEPTH_PACKING == 3200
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
}`,R1=`#define DISTANCE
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
}`,C1=`#define DISTANCE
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`uniform float scale;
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
}`,D1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,N1=`uniform vec3 diffuse;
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
}`,F1=`#define LAMBERT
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
}`,B1=`#define LAMBERT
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
}`,O1=`#define MATCAP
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
}`,z1=`#define MATCAP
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
}`,k1=`#define NORMAL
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
}`,H1=`#define NORMAL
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
}`,V1=`#define PHONG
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
}`,G1=`#define PHONG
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
}`,W1=`#define STANDARD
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
}`,X1=`#define STANDARD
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
}`,q1=`#define TOON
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
}`,$1=`#define TOON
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
}`,Y1=`uniform float size;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,J1=`#include <common>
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
}`,K1=`uniform vec3 color;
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
}`,j1=`uniform float rotation;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:M0,alphahash_pars_fragment:b0,alphamap_fragment:w0,alphamap_pars_fragment:S0,alphatest_fragment:E0,alphatest_pars_fragment:T0,aomap_fragment:A0,aomap_pars_fragment:R0,batching_pars_vertex:C0,batching_vertex:I0,begin_vertex:P0,beginnormal_vertex:L0,bsdfs:D0,iridescence_fragment:U0,bumpmap_pars_fragment:N0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:z0,color_fragment:k0,color_pars_fragment:H0,color_pars_vertex:V0,color_vertex:G0,common:W0,cube_uv_reflection_fragment:X0,defaultnormal_vertex:q0,displacementmap_pars_vertex:$0,displacementmap_vertex:Y0,emissivemap_fragment:Z0,emissivemap_pars_fragment:J0,colorspace_fragment:K0,colorspace_pars_fragment:j0,envmap_fragment:Q0,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:nm,envmap_physical_pars_fragment:dm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:om,fog_pars_fragment:am,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:fm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:xm,lights_physical_fragment:vm,lights_physical_pars_fragment:_m,lights_fragment_begin:ym,lights_fragment_maps:Mm,lights_fragment_end:bm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Tm,map_fragment:Am,map_pars_fragment:Rm,map_particle_fragment:Cm,map_particle_pars_fragment:Im,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Lm,morphinstance_vertex:Dm,morphcolor_vertex:Um,morphnormal_vertex:Nm,morphtarget_pars_vertex:Fm,morphtarget_vertex:Bm,normal_fragment_begin:Om,normal_fragment_maps:zm,normal_pars_fragment:km,normal_pars_vertex:Hm,normal_vertex:Vm,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:qm,iridescence_pars_fragment:$m,opaque_fragment:Ym,packing:Zm,premultiplied_alpha_fragment:Jm,project_vertex:Km,dithering_fragment:jm,dithering_pars_fragment:Qm,roughnessmap_fragment:t1,roughnessmap_pars_fragment:e1,shadowmap_pars_fragment:n1,shadowmap_pars_vertex:i1,shadowmap_vertex:s1,shadowmask_pars_fragment:r1,skinbase_vertex:o1,skinning_pars_vertex:a1,skinning_vertex:l1,skinnormal_vertex:c1,specularmap_fragment:h1,specularmap_pars_fragment:u1,tonemapping_fragment:f1,tonemapping_pars_fragment:d1,transmission_fragment:p1,transmission_pars_fragment:m1,uv_pars_fragment:g1,uv_pars_vertex:x1,uv_vertex:v1,worldpos_vertex:_1,background_vert:y1,background_frag:M1,backgroundCube_vert:b1,backgroundCube_frag:w1,cube_vert:S1,cube_frag:E1,depth_vert:T1,depth_frag:A1,distanceRGBA_vert:R1,distanceRGBA_frag:C1,equirect_vert:I1,equirect_frag:P1,linedashed_vert:L1,linedashed_frag:D1,meshbasic_vert:U1,meshbasic_frag:N1,meshlambert_vert:F1,meshlambert_frag:B1,meshmatcap_vert:O1,meshmatcap_frag:z1,meshnormal_vert:k1,meshnormal_frag:H1,meshphong_vert:V1,meshphong_frag:G1,meshphysical_vert:W1,meshphysical_frag:X1,meshtoon_vert:q1,meshtoon_frag:$1,points_vert:Y1,points_frag:Z1,shadow_vert:J1,shadow_frag:K1,sprite_vert:j1,sprite_frag:Q1},bt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Qn={basic:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:je([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:je([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:je([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:je([bt.points,bt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:je([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:je([bt.common,bt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:je([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:je([bt.sprite,bt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:je([bt.common,bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:je([bt.lights,bt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Qn.physical={uniforms:je([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Bl={r:0,b:0,g:0},Ss=new vn,tg=new me;function eg(s,t,e,n,i,r,o){let a=new Tt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function p(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function v(w){let M=!1,T=p(w);T===null?m(a,c):T&&T.isColor&&(m(T,1),M=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(w,M){let T=p(M);T&&(T.isCubeTexture||T.mapping===co)?(h===void 0&&(h=new ee(new be(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:ws(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ss.copy(M.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(Ss)),h.material.toneMapped=he.getTransfer(T.colorSpace)!==pe,(u!==T||d!==T.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ee(new xi(2,2),new Re({name:"BackgroundMaterial",uniforms:ws(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=he.getTransfer(T.colorSpace)!==pe,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,M){w.getRGB(Bl,xh(s)),n.buffers.color.setClear(Bl.r,Bl.g,Bl.b,M,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,m(a,c)},render:v,addToRenderList:g,dispose:b}}function ng(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(y,E,C,D,B){let O=!1,G=u(D,C,E);r!==G&&(r=G,l(r.object)),O=f(y,D,C,B),O&&p(y,D,C,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(y,E,C,D),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,E,C){let D=C.wireframe===!0,B=n[y.id];B===void 0&&(B={},n[y.id]=B);let O=B[E.id];O===void 0&&(O={},B[E.id]=O);let G=O[D];return G===void 0&&(G=d(c()),O[D]=G),G}function d(y){let E=[],C=[],D=[];for(let B=0;B<e;B++)E[B]=0,C[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:C,attributeDivisors:D,object:y,attributes:{},index:null}}function f(y,E,C,D){let B=r.attributes,O=E.attributes,G=0,U=C.getAttributes();for(let N in U)if(U[N].location>=0){let q=B[N],tt=O[N];if(tt===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),q===void 0||q.attribute!==tt||tt&&q.data!==tt.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function p(y,E,C,D){let B={},O=E.attributes,G=0,U=C.getAttributes();for(let N in U)if(U[N].location>=0){let q=O[N];q===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(q=y.instanceColor));let tt={};tt.attribute=q,q&&q.data&&(tt.data=q.data),B[N]=tt,G++}r.attributes=B,r.attributesNum=G,r.index=D}function v(){let y=r.newAttributes;for(let E=0,C=y.length;E<C;E++)y[E]=0}function g(y){m(y,0)}function m(y,E){let C=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;C[y]=1,D[y]===0&&(s.enableVertexAttribArray(y),D[y]=1),B[y]!==E&&(s.vertexAttribDivisor(y,E),B[y]=E)}function b(){let y=r.newAttributes,E=r.enabledAttributes;for(let C=0,D=E.length;C<D;C++)E[C]!==y[C]&&(s.disableVertexAttribArray(C),E[C]=0)}function w(y,E,C,D,B,O,G){G===!0?s.vertexAttribIPointer(y,E,C,B,O):s.vertexAttribPointer(y,E,C,D,B,O)}function M(y,E,C,D){v();let B=D.attributes,O=C.getAttributes(),G=E.defaultAttributeValues;for(let U in O){let N=O[U];if(N.location>=0){let X=B[U];if(X===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),X!==void 0){let q=X.normalized,tt=X.itemSize,lt=t.get(X);if(lt===void 0)continue;let ht=lt.buffer,ot=lt.type,Xt=lt.bytesPerElement,J=ot===s.INT||ot===s.UNSIGNED_INT||X.gpuType===nl;if(X.isInterleavedBufferAttribute){let j=X.data,vt=j.stride,Pt=X.offset;if(j.isInstancedInterleavedBuffer){for(let Ct=0;Ct<N.locationSize;Ct++)m(N.location+Ct,j.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ct=0;Ct<N.locationSize;Ct++)g(N.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let Ct=0;Ct<N.locationSize;Ct++)w(N.location+Ct,tt/N.locationSize,ot,q,vt*Xt,(Pt+tt/N.locationSize*Ct)*Xt,J)}else{if(X.isInstancedBufferAttribute){for(let j=0;j<N.locationSize;j++)m(N.location+j,X.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let j=0;j<N.locationSize;j++)g(N.location+j);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let j=0;j<N.locationSize;j++)w(N.location+j,tt/N.locationSize,ot,q,tt*Xt,tt/N.locationSize*j*Xt,J)}}else if(G!==void 0){let q=G[U];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(N.location,q);break;case 3:s.vertexAttrib3fv(N.location,q);break;case 4:s.vertexAttrib4fv(N.location,q);break;default:s.vertexAttrib1fv(N.location,q)}}}}b()}function T(){x();for(let y in n){let E=n[y];for(let C in E){let D=E[C];for(let B in D)h(D[B].object),delete D[B];delete E[C]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let C in E){let D=E[C];for(let B in D)h(D[B].object),delete D[B];delete E[C]}delete n[y.id]}function S(y){for(let E in n){let C=n[E];if(C[y.id]===void 0)continue;let D=C[y.id];for(let B in D)h(D[B].object),delete D[B];delete C[y.id]}}function x(){_(),o=!0,r!==i&&(r=i,l(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:x,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function ig(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*d[v];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function sg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==ln&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let x=S===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==On&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==zn&&!x)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:T,maxSamples:R}}function rg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new qn,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{let b=r?0:n,w=b*4,M=m.clippingState||null;c.value=M,M=h(p,d,w,f);for(let T=0;T!==w;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,p!==!0||g===null){let m=f+v*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,M=f;w!==v;++w,M+=4)o.copy(u[w]).applyMatrix4(b,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function og(s){let t=new WeakMap;function e(o,a){return a===Qa?o.mapping=Ms:a===tl&&(o.mapping=bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qa||a===tl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ma(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var pr=4,Of=[.125,.215,.35,.446,.526,.582],As=20,bh=new vs,zf=new Tt,wh=null,Sh=0,Eh=0,Th=!1,Ts=(1+Math.sqrt(5))/2,dr=1/Ts,kf=[new F(-Ts,dr,0),new F(Ts,dr,0),new F(-dr,0,Ts),new F(dr,0,Ts),new F(0,Ts,-dr),new F(0,Ts,dr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],ag=new F,gr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=ag}=r;wh=this._renderer.getRenderTarget(),Sh=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),Th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wh,Sh,Eh),this._renderer.xr.enabled=Th,t.scissorTest=!1,Ol(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wh=this._renderer.getRenderTarget(),Sh=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),Th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:_i,format:ln,colorSpace:us,depthBuffer:!1},i=Hf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lg(r)),this._blurMaterial=cg(r,t,e)}return i}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,bh)}_sceneToCubeUV(t,e,n,i,r){let c=new Ke(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(zf),u.toneMapping=Mn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let v=new Fi({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new ee(new be,v),m=!1,b=t.background;b?b.isColor&&(v.color.copy(b),t.background=null,m=!0):(v.color.copy(zf),m=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[w],r.y,r.z)):M===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[w]));let T=this._cubeSize;Ol(i,M*T,w>2?T:0,T,T),u.setRenderTarget(i),m&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ms||t.mapping===bs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ol(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,bh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kf[(i-r-1)%kf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ee(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*As-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):As;g>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${As}`);let m=[],b=0;for(let S=0;S<As;++S){let x=S/v,_=Math.exp(-x*x/2);m.push(_),S===0?b+=_:S<g&&(b+=2*_)}for(let S=0;S<m.length;S++)m[S]=m[S]/b;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=p,d.mipInt.value=w-n;let M=this._sizeLods[i],T=3*M*(i>w-pr?i-w+pr:0),R=4*(this._cubeSize-M);Ol(e,T,R,3*M,2*M),c.setRenderTarget(e),c.render(u,bh)}};function lg(s){let t=[],e=[],n=[],i=s,r=s-pr+1+Of.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-pr?c=Of[o-s+pr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,v=3,g=2,m=1,b=new Float32Array(v*p*f),w=new Float32Array(g*p*f),M=new Float32Array(m*p*f);for(let R=0;R<f;R++){let S=R%3*2/3-1,x=R>2?0:-1,_=[S,x,0,S+2/3,x,0,S+2/3,x+1,0,S,x,0,S+2/3,x+1,0,S,x+1,0];b.set(_,v*p*R),w.set(d,g*p*R);let y=[R,R,R,R,R,R];M.set(y,m*p*R)}let T=new Qt;T.setAttribute("position",new re(b,v)),T.setAttribute("uv",new re(w,g)),T.setAttribute("faceIndex",new re(M,m)),t.push(T),i>pr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hf(s,t,e){let n=new xn(s,t,e);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ol(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function cg(s,t,e){let n=new Float32Array(As),i=new F(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Vf(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Gf(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Fh(){return`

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
	`}function hg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Qa||c===tl,h=c===Ms||c===bs;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new gr(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new gr(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ug(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function fg(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,p=u.attributes.position,v=0;if(f!==null){let b=f.array;v=f.version;for(let w=0,M=b.length;w<M;w+=3){let T=b[w+0],R=b[w+1],S=b[w+2];d.push(T,R,R,S,S,T)}}else if(p!==void 0){let b=p.array;v=p.version;for(let w=0,M=b.length/3-1;w<M;w+=3){let T=w+0,R=w+1,S=w+2;d.push(T,R,R,S,S,T)}}else return;let g=new(gh(d)?ds:fs)(d,1);g.version=v;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function dg(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(d,f,p,v){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,p);let m=0;for(let b=0;b<p;b++)m+=f[b]*v[b];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function mg(s,t,e){let n=new WeakMap,i=new ve;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let _=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let M=a.attributes.position.count*w,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let R=new Float32Array(M*T*4*u),S=new Vr(R,M,T,u);S.type=zn,S.needsUpdate=!0;let x=w*4;for(let y=0;y<u;y++){let E=g[y],C=m[y],D=b[y],B=M*T*4*y;for(let O=0;O<E.count;O++){let G=O*x;f===!0&&(i.fromBufferAttribute(E,O),R[B+G+0]=i.x,R[B+G+1]=i.y,R[B+G+2]=i.z,R[B+G+3]=0),p===!0&&(i.fromBufferAttribute(C,O),R[B+G+4]=i.x,R[B+G+5]=i.y,R[B+G+6]=i.z,R[B+G+7]=0),v===!0&&(i.fromBufferAttribute(D,O),R[B+G+8]=i.x,R[B+G+9]=i.y,R[B+G+10]=i.z,R[B+G+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:S,size:new gt(M,T)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function gg(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ld=new tn,Wf=new Yr(1,1),cd=new Vr,hd=new _a,ud=new Xr,Xf=[],qf=[],$f=new Float32Array(16),Yf=new Float32Array(9),Zf=new Float32Array(4);function xr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Xf[i];if(r===void 0&&(r=new Float32Array(i),Xf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ke(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Hl(s,t){let e=qf[t];e===void 0&&(e=new Int32Array(t),qf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function xg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),ke(e,t)}}function _g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),ke(e,t)}}function yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),ke(e,t)}}function Mg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Zf.set(n),s.uniformMatrix2fv(this.addr,!1,Zf),ke(e,n)}}function bg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Yf.set(n),s.uniformMatrix3fv(this.addr,!1,Yf),ke(e,n)}}function wg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;$f.set(n),s.uniformMatrix4fv(this.addr,!1,$f),ke(e,n)}}function Sg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),ke(e,t)}}function Tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),ke(e,t)}}function Ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),ke(e,t)}}function Rg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),ke(e,t)}}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),ke(e,t)}}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),ke(e,t)}}function Lg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Wf.compareFunction=ph,r=Wf):r=ld,e.setTexture2D(t||r,i)}function Dg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||hd,i)}function Ug(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ud,i)}function Ng(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||cd,i)}function Fg(s){switch(s){case 5126:return xg;case 35664:return vg;case 35665:return _g;case 35666:return yg;case 35674:return Mg;case 35675:return bg;case 35676:return wg;case 5124:case 35670:return Sg;case 35667:case 35671:return Eg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return Rg;case 36294:return Cg;case 36295:return Ig;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}function Bg(s,t){s.uniform1fv(this.addr,t)}function Og(s,t){let e=xr(t,this.size,2);s.uniform2fv(this.addr,e)}function zg(s,t){let e=xr(t,this.size,3);s.uniform3fv(this.addr,e)}function kg(s,t){let e=xr(t,this.size,4);s.uniform4fv(this.addr,e)}function Hg(s,t){let e=xr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Vg(s,t){let e=xr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Gg(s,t){let e=xr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Wg(s,t){s.uniform1iv(this.addr,t)}function Xg(s,t){s.uniform2iv(this.addr,t)}function qg(s,t){s.uniform3iv(this.addr,t)}function $g(s,t){s.uniform4iv(this.addr,t)}function Yg(s,t){s.uniform1uiv(this.addr,t)}function Zg(s,t){s.uniform2uiv(this.addr,t)}function Jg(s,t){s.uniform3uiv(this.addr,t)}function Kg(s,t){s.uniform4uiv(this.addr,t)}function jg(s,t,e){let n=this.cache,i=t.length,r=Hl(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||ld,r[o])}function Qg(s,t,e){let n=this.cache,i=t.length,r=Hl(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||hd,r[o])}function t2(s,t,e){let n=this.cache,i=t.length,r=Hl(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ud,r[o])}function e2(s,t,e){let n=this.cache,i=t.length,r=Hl(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||cd,r[o])}function n2(s){switch(s){case 5126:return Bg;case 35664:return Og;case 35665:return zg;case 35666:return kg;case 35674:return Hg;case 35675:return Vg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return $g;case 5125:return Yg;case 36294:return Zg;case 36295:return Jg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return e2}}var Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fg(e.type)}},Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=n2(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function Jf(s,t){s.seq.push(t),s.map[t.id]=t}function i2(s,t,e){let n=s.name,i=n.length;for(Ah.lastIndex=0;;){let r=Ah.exec(n),o=Ah.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Jf(e,l===void 0?new Rh(a,s,t):new Ch(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Ih(a),Jf(e,u)),e=u}}}var mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);i2(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Kf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var s2=37297,r2=0;function o2(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var jf=new te;function a2(s){he._getMatrix(jf,he.workingColorSpace,s);let t=`mat3( ${jf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case zr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Qf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+o2(s.getShaderSource(t),a)}else return r}function l2(s,t){let e=a2(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c2(s,t){let e;switch(t){case ff:e="Linear";break;case df:e="Reinhard";break;case pf:e="Cineon";break;case ys:e="ACESFilmic";break;case gf:e="AgX";break;case xf:e="Neutral";break;case mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zl=new F;function h2(){he.getLuminanceCoefficients(zl);let s=zl.x.toFixed(4),t=zl.y.toFixed(4),e=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function f2(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d2(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function go(s){return s!==""}function td(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ed(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(s){return s.replace(p2,g2)}var m2=new Map;function g2(s,t){let e=oe[t];if(e===void 0){let n=m2.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ph(e)}var x2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(s){return s.replace(x2,v2)}function v2(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function id(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _2(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===eh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Xa?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function y2(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ms:case bs:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M2(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===bs&&(t="ENVMAP_MODE_REFRACTION"),t}function b2(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case sh:t="ENVMAP_BLENDING_MULTIPLY";break;case hf:t="ENVMAP_BLENDING_MIX";break;case uf:t="ENVMAP_BLENDING_ADD";break}return t}function w2(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function S2(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=_2(e),l=y2(e),h=M2(e),u=b2(e),d=w2(e),f=u2(e),p=f2(r),v=i.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(go).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(go).join(`
`),m.length>0&&(m+=`
`)):(g=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),m=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mn?"#define TONE_MAPPING":"",e.toneMapping!==Mn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Mn?c2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,l2("linearToOutputTexel",e.outputColorSpace),h2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),o=Ph(o),o=td(o,e),o=ed(o,e),a=Ph(a),a=td(a,e),a=ed(a,e),o=nd(o),a=nd(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=b+g+o,M=b+m+a,T=Kf(i,i.VERTEX_SHADER,w),R=Kf(i,i.FRAGMENT_SHADER,M);i.attachShader(v,T),i.attachShader(v,R),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function S(E){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(v)||"",D=i.getShaderInfoLog(T)||"",B=i.getShaderInfoLog(R)||"",O=C.trim(),G=D.trim(),U=B.trim(),N=!0,X=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,T,R);else{let q=Qf(i,T,"vertex"),tt=Qf(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+q+`
`+tt)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(G===""||U==="")&&(X=!1);X&&(E.diagnostics={runnable:N,programLog:O,vertexShader:{log:G,prefix:g},fragmentShader:{log:U,prefix:m}})}i.deleteShader(T),i.deleteShader(R),x=new mr(i,v),_=d2(i,v)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,s2)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r2++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=R,this}var E2=0,Lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dh(t),e.set(t,n)),n}},Dh=class{constructor(t){this.id=E2++,this.code=t,this.usedTimes=0}};function T2(s,t,e,n,i,r,o){let a=new Gr,c=new Lh,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,y,E,C,D){let B=C.fog,O=D.geometry,G=_.isMeshStandardMaterial?C.environment:null,U=(_.isMeshStandardMaterial?e:t).get(_.envMap||G),N=U&&U.mapping===co?U.image.height:null,X=p[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,tt=q!==void 0?q.length:0,lt=0;O.morphAttributes.position!==void 0&&(lt=1),O.morphAttributes.normal!==void 0&&(lt=2),O.morphAttributes.color!==void 0&&(lt=3);let ht,ot,Xt,J;if(X){let de=Qn[X];ht=de.vertexShader,ot=de.fragmentShader}else ht=_.vertexShader,ot=_.fragmentShader,c.update(_),Xt=c.getVertexShaderID(_),J=c.getFragmentShaderID(_);let j=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Pt=D.isInstancedMesh===!0,Ct=D.isBatchedMesh===!0,ie=!!_.map,fe=!!_.matcap,L=!!U,Q=!!_.aoMap,nt=!!_.lightMap,it=!!_.bumpMap,et=!!_.normalMap,pt=!!_.displacementMap,ct=!!_.emissiveMap,_t=!!_.metalnessMap,Kt=!!_.roughnessMap,Jt=_.anisotropy>0,P=_.clearcoat>0,A=_.dispersion>0,W=_.iridescence>0,Z=_.sheen>0,at=_.transmission>0,K=Jt&&!!_.anisotropyMap,zt=P&&!!_.clearcoatMap,xt=P&&!!_.clearcoatNormalMap,Nt=P&&!!_.clearcoatRoughnessMap,Ft=W&&!!_.iridescenceMap,ut=W&&!!_.iridescenceThicknessMap,Et=Z&&!!_.sheenColorMap,Yt=Z&&!!_.sheenRoughnessMap,kt=!!_.specularMap,wt=!!_.specularColorMap,se=!!_.specularIntensityMap,z=at&&!!_.transmissionMap,mt=at&&!!_.thicknessMap,yt=!!_.gradientMap,Dt=!!_.alphaMap,ft=_.alphaTest>0,st=!!_.alphaHash,Bt=!!_.extensions,jt=Mn;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(jt=s.toneMapping);let _e={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:ht,fragmentShader:ot,defines:_.defines,customVertexShaderID:Xt,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Ct,batchingColor:Ct&&D._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&D.instanceColor!==null,instancingMorph:Pt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:us,alphaToCoverage:!!_.alphaToCoverage,map:ie,matcap:fe,envMap:L,envMapMode:L&&U.mapping,envMapCubeUVHeight:N,aoMap:Q,lightMap:nt,bumpMap:it,normalMap:et,displacementMap:d&&pt,emissiveMap:ct,normalMapObjectSpace:et&&_.normalMapType===Mf,normalMapTangentSpace:et&&_.normalMapType===dh,metalnessMap:_t,roughnessMap:Kt,anisotropy:Jt,anisotropyMap:K,clearcoat:P,clearcoatMap:zt,clearcoatNormalMap:xt,clearcoatRoughnessMap:Nt,dispersion:A,iridescence:W,iridescenceMap:Ft,iridescenceThicknessMap:ut,sheen:Z,sheenColorMap:Et,sheenRoughnessMap:Yt,specularMap:kt,specularColorMap:wt,specularIntensityMap:se,transmission:at,transmissionMap:z,thicknessMap:mt,gradientMap:yt,opaque:_.transparent===!1&&_.blending===ls&&_.alphaToCoverage===!1,alphaMap:Dt,alphaTest:ft,alphaHash:st,combine:_.combine,mapUv:ie&&v(_.map.channel),aoMapUv:Q&&v(_.aoMap.channel),lightMapUv:nt&&v(_.lightMap.channel),bumpMapUv:it&&v(_.bumpMap.channel),normalMapUv:et&&v(_.normalMap.channel),displacementMapUv:pt&&v(_.displacementMap.channel),emissiveMapUv:ct&&v(_.emissiveMap.channel),metalnessMapUv:_t&&v(_.metalnessMap.channel),roughnessMapUv:Kt&&v(_.roughnessMap.channel),anisotropyMapUv:K&&v(_.anisotropyMap.channel),clearcoatMapUv:zt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:xt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&v(_.sheenRoughnessMap.channel),specularMapUv:kt&&v(_.specularMap.channel),specularColorMapUv:wt&&v(_.specularColorMap.channel),specularIntensityMapUv:se&&v(_.specularIntensityMap.channel),transmissionMapUv:z&&v(_.transmissionMap.channel),thicknessMapUv:mt&&v(_.thicknessMap.channel),alphaMapUv:Dt&&v(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(et||Jt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(ie||Dt),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:D.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:lt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:jt,decodeVideoTexture:ie&&_.map.isVideoTexture===!0&&he.getTransfer(_.map.colorSpace)===pe,decodeVideoTextureEmissive:ct&&_.emissiveMap.isVideoTexture===!0&&he.getTransfer(_.emissiveMap.colorSpace)===pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===De,flipSided:_.side===$e,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Bt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&_.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function m(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)y.push(E),y.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(b(y,_),w(y,_),y.push(s.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function b(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function w(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let y=p[_.type],E;if(y){let C=Qn[y];E=Lf.clone(C.uniforms)}else E=_.uniforms;return E}function T(_,y){let E;for(let C=0,D=h.length;C<D;C++){let B=h[C];if(B.cacheKey===y){E=B,++E.usedTimes;break}}return E===void 0&&(E=new S2(s,y,_,r),h.push(E)),E}function R(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function S(_){c.remove(_)}function x(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:M,acquireProgram:T,releaseProgram:R,releaseShaderCache:S,programs:h,dispose:x}}function A2(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function R2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function sd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function rd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,p,v,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,d,f,p,v,g){let m=o(u,d,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function c(u,d,f,p,v,g){let m=o(u,d,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||R2),n.length>1&&n.sort(d||sd),i.length>1&&i.sort(d||sd)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function C2(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new rd,s.set(n,[o])):i>=r.length?(o=new rd,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function I2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Tt};break;case"SpotLight":e={position:new F,direction:new F,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function P2(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var L2=0;function D2(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function U2(s){let t=new I2,e=P2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let i=new F,r=new me,o=new me;function a(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,b=0,w=0,M=0,T=0,R=0,S=0;l.sort(D2);for(let _=0,y=l.length;_<y;_++){let E=l[_],C=E.color,D=E.intensity,B=E.distance,O=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=C.r*D,u+=C.g*D,d+=C.b*D;else if(E.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(E.sh.coefficients[G],D);S++}else if(E.isDirectionalLight){let G=t.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let U=E.shadow,N=e.get(E);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=E.shadow.matrix,b++}n.directional[f]=G,f++}else if(E.isSpotLight){let G=t.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(C).multiplyScalar(D),G.distance=B,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,n.spot[v]=G;let U=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,U.updateMatrices(E),E.castShadow&&R++),n.spotLightMatrix[v]=U.matrix,E.castShadow){let N=e.get(E);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=O,M++}v++}else if(E.isRectAreaLight){let G=t.get(E);G.color.copy(C).multiplyScalar(D),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=G,g++}else if(E.isPointLight){let G=t.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),G.distance=E.distance,G.decay=E.decay,E.castShadow){let U=E.shadow,N=e.get(E);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,N.shadowCameraNear=U.camera.near,N.shadowCameraFar=U.camera.far,n.pointShadow[p]=N,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=E.shadow.matrix,w++}n.point[p]=G,p++}else if(E.isHemisphereLight){let G=t.get(E);G.skyColor.copy(E.color).multiplyScalar(D),G.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[m]=G,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let x=n.hash;(x.directionalLength!==f||x.pointLength!==p||x.spotLength!==v||x.rectAreaLength!==g||x.hemiLength!==m||x.numDirectionalShadows!==b||x.numPointShadows!==w||x.numSpotShadows!==M||x.numSpotMaps!==T||x.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+T-R,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=S,x.directionalLength=f,x.pointLength=p,x.spotLength=v,x.rectAreaLength=g,x.hemiLength=m,x.numDirectionalShadows=b,x.numPointShadows=w,x.numSpotShadows=M,x.numSpotMaps=T,x.numLightProbes=S,n.version=L2++)}function c(l,h){let u=0,d=0,f=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,b=l.length;m<b;m++){let w=l[m];if(w.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),u++}else if(w.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),f++}else if(w.isRectAreaLight){let M=n.rectArea[p];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(w.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function od(s){let t=new U2(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function N2(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new od(s),t.set(i,[a])):r>=o.length?(a=new od(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var F2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B2=`uniform sampler2D shadow_pass;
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
}`;function O2(s,t,e){let n=new or,i=new gt,r=new gt,o=new ve,a=new Da({depthPacking:yf}),c=new Ua,l={},h=e.maxTextureSize,u={[mn]:$e,[$e]:mn,[De]:De},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:F2,fragmentShader:B2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Qt;p.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ee(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eh;let m=this.type;this.render=function(R,S,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let _=s.getRenderTarget(),y=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),C=s.state;C.setBlending(vi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let D=m!==Kn&&this.type===Kn,B=m===Kn&&this.type!==Kn;for(let O=0,G=R.length;O<G;O++){let U=R[O],N=U.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let X=N.getFrameExtents();if(i.multiply(X),r.copy(N.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,N.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,N.mapSize.y=r.y)),N.map===null||D===!0||B===!0){let tt=this.type!==Kn?{minFilter:an,magFilter:an}:{};N.map!==null&&N.map.dispose(),N.map=new xn(i.x,i.y,tt),N.map.texture.name=U.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();let q=N.getViewportCount();for(let tt=0;tt<q;tt++){let lt=N.getViewport(tt);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),C.viewport(o),N.updateMatrices(U,tt),n=N.getFrustum(),M(S,x,N.camera,U,this.type)}N.isPointLightShadow!==!0&&this.type===Kn&&b(N,x),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(_,y,E)};function b(R,S){let x=t.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new xn(i.x,i.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(S,null,x,d,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(S,null,x,f,v,null)}function w(R,S,x,_){let y=null,E=x.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(E!==void 0)y=E;else if(y=x.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let C=y.uuid,D=S.uuid,B=l[C];B===void 0&&(B={},l[C]=B);let O=B[D];O===void 0&&(O=y.clone(),B[D]=O,S.addEventListener("dispose",T)),y=O}if(y.visible=S.visible,y.wireframe=S.wireframe,_===Kn?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:u[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,x.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let C=s.properties.get(y);C.light=x}return y}function M(R,S,x,_,y){if(R.visible===!1)return;if(R.layers.test(S.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Kn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,R.matrixWorld);let D=t.update(R),B=R.material;if(Array.isArray(B)){let O=D.groups;for(let G=0,U=O.length;G<U;G++){let N=O[G],X=B[N.materialIndex];if(X&&X.visible){let q=w(R,X,_,y);R.onBeforeShadow(s,R,S,x,D,q,N),s.renderBufferDirect(x,null,D,q,R,N),R.onAfterShadow(s,R,S,x,D,q,N)}}}else if(B.visible){let O=w(R,B,_,y);R.onBeforeShadow(s,R,S,x,D,O,null),s.renderBufferDirect(x,null,D,O,R,null),R.onAfterShadow(s,R,S,x,D,O,null)}}let C=R.children;for(let D=0,B=C.length;D<B;D++)M(C[D],S,x,_,y)}function T(R){R.target.removeEventListener("dispose",T);for(let x in l){let _=l[x],y=R.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var z2={[qa]:$a,[Ya]:Ka,[Za]:ja,[cs]:Ja,[$a]:qa,[Ka]:Ya,[ja]:Za,[Ja]:cs};function k2(s,t){function e(){let z=!1,mt=new ve,yt=null,Dt=new ve(0,0,0,0);return{setMask:function(ft){yt!==ft&&!z&&(s.colorMask(ft,ft,ft,ft),yt=ft)},setLocked:function(ft){z=ft},setClear:function(ft,st,Bt,jt,_e){_e===!0&&(ft*=jt,st*=jt,Bt*=jt),mt.set(ft,st,Bt,jt),Dt.equals(mt)===!1&&(s.clearColor(ft,st,Bt,jt),Dt.copy(mt))},reset:function(){z=!1,yt=null,Dt.set(-1,0,0,0)}}}function n(){let z=!1,mt=!1,yt=null,Dt=null,ft=null;return{setReversed:function(st){if(mt!==st){let Bt=t.get("EXT_clip_control");st?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),mt=st;let jt=ft;ft=null,this.setClear(jt)}},getReversed:function(){return mt},setTest:function(st){st?j(s.DEPTH_TEST):vt(s.DEPTH_TEST)},setMask:function(st){yt!==st&&!z&&(s.depthMask(st),yt=st)},setFunc:function(st){if(mt&&(st=z2[st]),Dt!==st){switch(st){case qa:s.depthFunc(s.NEVER);break;case $a:s.depthFunc(s.ALWAYS);break;case Ya:s.depthFunc(s.LESS);break;case cs:s.depthFunc(s.LEQUAL);break;case Za:s.depthFunc(s.EQUAL);break;case Ja:s.depthFunc(s.GEQUAL);break;case Ka:s.depthFunc(s.GREATER);break;case ja:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Dt=st}},setLocked:function(st){z=st},setClear:function(st){ft!==st&&(mt&&(st=1-st),s.clearDepth(st),ft=st)},reset:function(){z=!1,yt=null,Dt=null,ft=null,mt=!1}}}function i(){let z=!1,mt=null,yt=null,Dt=null,ft=null,st=null,Bt=null,jt=null,_e=null;return{setTest:function(de){z||(de?j(s.STENCIL_TEST):vt(s.STENCIL_TEST))},setMask:function(de){mt!==de&&!z&&(s.stencilMask(de),mt=de)},setFunc:function(de,ai,Xn){(yt!==de||Dt!==ai||ft!==Xn)&&(s.stencilFunc(de,ai,Xn),yt=de,Dt=ai,ft=Xn)},setOp:function(de,ai,Xn){(st!==de||Bt!==ai||jt!==Xn)&&(s.stencilOp(de,ai,Xn),st=de,Bt=ai,jt=Xn)},setLocked:function(de){z=de},setClear:function(de){_e!==de&&(s.clearStencil(de),_e=de)},reset:function(){z=!1,mt=null,yt=null,Dt=null,ft=null,st=null,Bt=null,jt=null,_e=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,b=null,w=null,M=null,T=null,R=null,S=new Tt(0,0,0),x=0,_=!1,y=null,E=null,C=null,D=null,B=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,U=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(N)[1]),G=U>=1):N.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),G=U>=2);let X=null,q={},tt=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),ht=new ve().fromArray(tt),ot=new ve().fromArray(lt);function Xt(z,mt,yt,Dt){let ft=new Uint8Array(4),st=s.createTexture();s.bindTexture(z,st),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<yt;Bt++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,Dt,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(mt+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return st}let J={};J[s.TEXTURE_2D]=Xt(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=Xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=Xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=Xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(s.DEPTH_TEST),o.setFunc(cs),it(!1),et(th),j(s.CULL_FACE),Q(vi);function j(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function vt(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function Pt(z,mt){return u[z]!==mt?(s.bindFramebuffer(z,mt),u[z]=mt,z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=mt),z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function Ct(z,mt){let yt=f,Dt=!1;if(z){yt=d.get(mt),yt===void 0&&(yt=[],d.set(mt,yt));let ft=z.textures;if(yt.length!==ft.length||yt[0]!==s.COLOR_ATTACHMENT0){for(let st=0,Bt=ft.length;st<Bt;st++)yt[st]=s.COLOR_ATTACHMENT0+st;yt.length=ft.length,Dt=!0}}else yt[0]!==s.BACK&&(yt[0]=s.BACK,Dt=!0);Dt&&s.drawBuffers(yt)}function ie(z){return p!==z?(s.useProgram(z),p=z,!0):!1}let fe={[Ni]:s.FUNC_ADD,[qu]:s.FUNC_SUBTRACT,[$u]:s.FUNC_REVERSE_SUBTRACT};fe[Yu]=s.MIN,fe[Zu]=s.MAX;let L={[Ju]:s.ZERO,[Ku]:s.ONE,[ju]:s.SRC_COLOR,[fa]:s.SRC_ALPHA,[rf]:s.SRC_ALPHA_SATURATE,[nf]:s.DST_COLOR,[tf]:s.DST_ALPHA,[Qu]:s.ONE_MINUS_SRC_COLOR,[da]:s.ONE_MINUS_SRC_ALPHA,[sf]:s.ONE_MINUS_DST_COLOR,[ef]:s.ONE_MINUS_DST_ALPHA,[of]:s.CONSTANT_COLOR,[af]:s.ONE_MINUS_CONSTANT_COLOR,[lf]:s.CONSTANT_ALPHA,[cf]:s.ONE_MINUS_CONSTANT_ALPHA};function Q(z,mt,yt,Dt,ft,st,Bt,jt,_e,de){if(z===vi){v===!0&&(vt(s.BLEND),v=!1);return}if(v===!1&&(j(s.BLEND),v=!0),z!==Xu){if(z!==g||de!==_){if((m!==Ni||M!==Ni)&&(s.blendEquation(s.FUNC_ADD),m=Ni,M=Ni),de)switch(z){case ls:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _s:s.blendFunc(s.ONE,s.ONE);break;case nh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ih:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case nh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,w=null,T=null,R=null,S.set(0,0,0),x=0,g=z,_=de}return}ft=ft||mt,st=st||yt,Bt=Bt||Dt,(mt!==m||ft!==M)&&(s.blendEquationSeparate(fe[mt],fe[ft]),m=mt,M=ft),(yt!==b||Dt!==w||st!==T||Bt!==R)&&(s.blendFuncSeparate(L[yt],L[Dt],L[st],L[Bt]),b=yt,w=Dt,T=st,R=Bt),(jt.equals(S)===!1||_e!==x)&&(s.blendColor(jt.r,jt.g,jt.b,_e),S.copy(jt),x=_e),g=z,_=!1}function nt(z,mt){z.side===De?vt(s.CULL_FACE):j(s.CULL_FACE);let yt=z.side===$e;mt&&(yt=!yt),it(yt),z.blending===ls&&z.transparent===!1?Q(vi):Q(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Dt=z.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ct(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):vt(s.SAMPLE_ALPHA_TO_COVERAGE)}function it(z){y!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),y=z)}function et(z){z!==Gu?(j(s.CULL_FACE),z!==E&&(z===th?s.cullFace(s.BACK):z===Wu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):vt(s.CULL_FACE),E=z}function pt(z){z!==C&&(G&&s.lineWidth(z),C=z)}function ct(z,mt,yt){z?(j(s.POLYGON_OFFSET_FILL),(D!==mt||B!==yt)&&(s.polygonOffset(mt,yt),D=mt,B=yt)):vt(s.POLYGON_OFFSET_FILL)}function _t(z){z?j(s.SCISSOR_TEST):vt(s.SCISSOR_TEST)}function Kt(z){z===void 0&&(z=s.TEXTURE0+O-1),X!==z&&(s.activeTexture(z),X=z)}function Jt(z,mt,yt){yt===void 0&&(X===null?yt=s.TEXTURE0+O-1:yt=X);let Dt=q[yt];Dt===void 0&&(Dt={type:void 0,texture:void 0},q[yt]=Dt),(Dt.type!==z||Dt.texture!==mt)&&(X!==yt&&(s.activeTexture(yt),X=yt),s.bindTexture(z,mt||J[z]),Dt.type=z,Dt.texture=mt)}function P(){let z=q[X];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function A(){try{s.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{s.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{s.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{s.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{s.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{s.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{s.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{s.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{s.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{s.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(z){ht.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),ht.copy(z))}function Yt(z){ot.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),ot.copy(z))}function kt(z,mt){let yt=l.get(mt);yt===void 0&&(yt=new WeakMap,l.set(mt,yt));let Dt=yt.get(z);Dt===void 0&&(Dt=s.getUniformBlockIndex(mt,z.name),yt.set(z,Dt))}function wt(z,mt){let Dt=l.get(mt).get(z);c.get(mt)!==Dt&&(s.uniformBlockBinding(mt,Dt,z.__bindingPointIndex),c.set(mt,Dt))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},X=null,q={},u={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,b=null,w=null,M=null,T=null,R=null,S=new Tt(0,0,0),x=0,_=!1,y=null,E=null,C=null,D=null,B=null,ht.set(0,0,s.canvas.width,s.canvas.height),ot.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:vt,bindFramebuffer:Pt,drawBuffers:Ct,useProgram:ie,setBlending:Q,setMaterial:nt,setFlipSided:it,setCullFace:et,setLineWidth:pt,setPolygonOffset:ct,setScissorTest:_t,activeTexture:Kt,bindTexture:Jt,unbindTexture:P,compressedTexImage2D:A,compressedTexImage3D:W,texImage2D:Ft,texImage3D:ut,updateUBOMapping:kt,uniformBlockBinding:wt,texStorage2D:xt,texStorage3D:Nt,texSubImage2D:Z,texSubImage3D:at,compressedTexSubImage2D:K,compressedTexSubImage3D:zt,scissor:Et,viewport:Yt,reset:se}}function H2(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,A){return f?new OffscreenCanvas(P,A):Hr("canvas")}function v(P,A,W){let Z=1,at=Jt(P);if((at.width>W||at.height>W)&&(Z=W/Math.max(at.width,at.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let K=Math.floor(Z*at.width),zt=Math.floor(Z*at.height);u===void 0&&(u=p(K,zt));let xt=A?p(K,zt):u;return xt.width=K,xt.height=zt,xt.getContext("2d").drawImage(P,0,0,K,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+K+"x"+zt+")."),xt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(P,A,W,Z,at=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=A;if(A===s.RED&&(W===s.FLOAT&&(K=s.R32F),W===s.HALF_FLOAT&&(K=s.R16F),W===s.UNSIGNED_BYTE&&(K=s.R8)),A===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.R8UI),W===s.UNSIGNED_SHORT&&(K=s.R16UI),W===s.UNSIGNED_INT&&(K=s.R32UI),W===s.BYTE&&(K=s.R8I),W===s.SHORT&&(K=s.R16I),W===s.INT&&(K=s.R32I)),A===s.RG&&(W===s.FLOAT&&(K=s.RG32F),W===s.HALF_FLOAT&&(K=s.RG16F),W===s.UNSIGNED_BYTE&&(K=s.RG8)),A===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RG8UI),W===s.UNSIGNED_SHORT&&(K=s.RG16UI),W===s.UNSIGNED_INT&&(K=s.RG32UI),W===s.BYTE&&(K=s.RG8I),W===s.SHORT&&(K=s.RG16I),W===s.INT&&(K=s.RG32I)),A===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RGB8UI),W===s.UNSIGNED_SHORT&&(K=s.RGB16UI),W===s.UNSIGNED_INT&&(K=s.RGB32UI),W===s.BYTE&&(K=s.RGB8I),W===s.SHORT&&(K=s.RGB16I),W===s.INT&&(K=s.RGB32I)),A===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),W===s.UNSIGNED_INT&&(K=s.RGBA32UI),W===s.BYTE&&(K=s.RGBA8I),W===s.SHORT&&(K=s.RGBA16I),W===s.INT&&(K=s.RGBA32I)),A===s.RGB&&(W===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),A===s.RGBA){let zt=at?zr:he.getTransfer(Z);W===s.FLOAT&&(K=s.RGBA32F),W===s.HALF_FLOAT&&(K=s.RGBA16F),W===s.UNSIGNED_BYTE&&(K=zt===pe?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(P,A){let W;return P?A===null||A===ki||A===hr?W=s.DEPTH24_STENCIL8:A===zn?W=s.DEPTH32F_STENCIL8:A===cr&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ki||A===hr?W=s.DEPTH_COMPONENT24:A===zn?W=s.DEPTH_COMPONENT32F:A===cr&&(W=s.DEPTH_COMPONENT16),W}function T(P,A){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==an&&P.minFilter!==gn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function R(P){let A=P.target;A.removeEventListener("dispose",R),x(A),A.isVideoTexture&&h.delete(A)}function S(P){let A=P.target;A.removeEventListener("dispose",S),y(A)}function x(P){let A=n.get(P);if(A.__webglInit===void 0)return;let W=P.source,Z=d.get(W);if(Z){let at=Z[A.__cacheKey];at.usedTimes--,at.usedTimes===0&&_(P),Object.keys(Z).length===0&&d.delete(W)}n.remove(P)}function _(P){let A=n.get(P);s.deleteTexture(A.__webglTexture);let W=P.source,Z=d.get(W);delete Z[A.__cacheKey],o.memory.textures--}function y(P){let A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let at=0;at<A.__webglFramebuffer[Z].length;at++)s.deleteFramebuffer(A.__webglFramebuffer[Z][at]);else s.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)s.deleteFramebuffer(A.__webglFramebuffer[Z]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let W=P.textures;for(let Z=0,at=W.length;Z<at;Z++){let K=n.get(W[Z]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(W[Z])}n.remove(P)}let E=0;function C(){E=0}function D(){let P=E;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),E+=1,P}function B(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function O(P,A){let W=n.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(W,P,A);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+A)}function G(P,A){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){J(W,P,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+A)}function U(P,A){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){J(W,P,A);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+A)}function N(P,A){let W=n.get(P);if(P.version>0&&W.__version!==P.version){j(W,P,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+A)}let X={[hs]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[pa]:s.MIRRORED_REPEAT},q={[an]:s.NEAREST,[vf]:s.NEAREST_MIPMAP_NEAREST,[ho]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[el]:s.LINEAR_MIPMAP_NEAREST,[jn]:s.LINEAR_MIPMAP_LINEAR},tt={[bf]:s.NEVER,[Rf]:s.ALWAYS,[wf]:s.LESS,[ph]:s.LEQUAL,[Sf]:s.EQUAL,[Af]:s.GEQUAL,[Ef]:s.GREATER,[Tf]:s.NOTEQUAL};function lt(P,A){if(A.type===zn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===gn||A.magFilter===el||A.magFilter===ho||A.magFilter===jn||A.minFilter===gn||A.minFilter===el||A.minFilter===ho||A.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,X[A.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,X[A.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,X[A.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,q[A.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,q[A.minFilter]),A.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,tt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===an||A.minFilter!==ho&&A.minFilter!==jn||A.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ht(P,A){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",R));let Z=A.source,at=d.get(Z);at===void 0&&(at={},d.set(Z,at));let K=B(A);if(K!==P.__cacheKey){at[K]===void 0&&(at[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),at[K].usedTimes++;let zt=at[P.__cacheKey];zt!==void 0&&(at[P.__cacheKey].usedTimes--,zt.usedTimes===0&&_(A)),P.__cacheKey=K,P.__webglTexture=at[K].texture}return W}function ot(P,A,W){return Math.floor(Math.floor(P/W)/A)}function Xt(P,A,W,Z){let K=P.updateRanges;if(K.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,W,Z,A.data);else{K.sort((ut,Et)=>ut.start-Et.start);let zt=0;for(let ut=1;ut<K.length;ut++){let Et=K[zt],Yt=K[ut],kt=Et.start+Et.count,wt=ot(Yt.start,A.width,4),se=ot(Et.start,A.width,4);Yt.start<=kt+1&&wt===se&&ot(Yt.start+Yt.count-1,A.width,4)===wt?Et.count=Math.max(Et.count,Yt.start+Yt.count-Et.start):(++zt,K[zt]=Yt)}K.length=zt+1;let xt=s.getParameter(s.UNPACK_ROW_LENGTH),Nt=s.getParameter(s.UNPACK_SKIP_PIXELS),Ft=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let ut=0,Et=K.length;ut<Et;ut++){let Yt=K[ut],kt=Math.floor(Yt.start/4),wt=Math.ceil(Yt.count/4),se=kt%A.width,z=Math.floor(kt/A.width),mt=wt,yt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,se),s.pixelStorei(s.UNPACK_SKIP_ROWS,z),e.texSubImage2D(s.TEXTURE_2D,0,se,z,mt,yt,W,Z,A.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,xt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Nt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ft)}}function J(P,A,W){let Z=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Z=s.TEXTURE_3D);let at=ht(P,A),K=A.source;e.bindTexture(Z,P.__webglTexture,s.TEXTURE0+W);let zt=n.get(K);if(K.version!==zt.__version||at===!0){e.activeTexture(s.TEXTURE0+W);let xt=he.getPrimaries(he.workingColorSpace),Nt=A.colorSpace===Rn?null:he.getPrimaries(A.colorSpace),Ft=A.colorSpace===Rn||xt===Nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let ut=v(A.image,!1,i.maxTextureSize);ut=Kt(A,ut);let Et=r.convert(A.format,A.colorSpace),Yt=r.convert(A.type),kt=w(A.internalFormat,Et,Yt,A.colorSpace,A.isVideoTexture);lt(Z,A);let wt,se=A.mipmaps,z=A.isVideoTexture!==!0,mt=zt.__version===void 0||at===!0,yt=K.dataReady,Dt=T(A,ut);if(A.isDepthTexture)kt=M(A.format===ur,A.type),mt&&(z?e.texStorage2D(s.TEXTURE_2D,1,kt,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,kt,ut.width,ut.height,0,Et,Yt,null));else if(A.isDataTexture)if(se.length>0){z&&mt&&e.texStorage2D(s.TEXTURE_2D,Dt,kt,se[0].width,se[0].height);for(let ft=0,st=se.length;ft<st;ft++)wt=se[ft],z?yt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,wt.width,wt.height,Et,Yt,wt.data):e.texImage2D(s.TEXTURE_2D,ft,kt,wt.width,wt.height,0,Et,Yt,wt.data);A.generateMipmaps=!1}else z?(mt&&e.texStorage2D(s.TEXTURE_2D,Dt,kt,ut.width,ut.height),yt&&Xt(A,ut,Et,Yt)):e.texImage2D(s.TEXTURE_2D,0,kt,ut.width,ut.height,0,Et,Yt,ut.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){z&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,kt,se[0].width,se[0].height,ut.depth);for(let ft=0,st=se.length;ft<st;ft++)if(wt=se[ft],A.format!==ln)if(Et!==null)if(z){if(yt)if(A.layerUpdates.size>0){let Bt=Mh(wt.width,wt.height,A.format,A.type);for(let jt of A.layerUpdates){let _e=wt.data.subarray(jt*Bt/wt.data.BYTES_PER_ELEMENT,(jt+1)*Bt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,jt,wt.width,wt.height,1,Et,_e)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,wt.width,wt.height,ut.depth,Et,wt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ft,kt,wt.width,wt.height,ut.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,wt.width,wt.height,ut.depth,Et,Yt,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ft,kt,wt.width,wt.height,ut.depth,0,Et,Yt,wt.data)}else{z&&mt&&e.texStorage2D(s.TEXTURE_2D,Dt,kt,se[0].width,se[0].height);for(let ft=0,st=se.length;ft<st;ft++)wt=se[ft],A.format!==ln?Et!==null?z?yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ft,0,0,wt.width,wt.height,Et,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,ft,kt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?yt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,wt.width,wt.height,Et,Yt,wt.data):e.texImage2D(s.TEXTURE_2D,ft,kt,wt.width,wt.height,0,Et,Yt,wt.data)}else if(A.isDataArrayTexture)if(z){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,kt,ut.width,ut.height,ut.depth),yt)if(A.layerUpdates.size>0){let ft=Mh(ut.width,ut.height,A.format,A.type);for(let st of A.layerUpdates){let Bt=ut.data.subarray(st*ft/ut.data.BYTES_PER_ELEMENT,(st+1)*ft/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,st,ut.width,ut.height,1,Et,Yt,Bt)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Et,Yt,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,kt,ut.width,ut.height,ut.depth,0,Et,Yt,ut.data);else if(A.isData3DTexture)z?(mt&&e.texStorage3D(s.TEXTURE_3D,Dt,kt,ut.width,ut.height,ut.depth),yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Et,Yt,ut.data)):e.texImage3D(s.TEXTURE_3D,0,kt,ut.width,ut.height,ut.depth,0,Et,Yt,ut.data);else if(A.isFramebufferTexture){if(mt)if(z)e.texStorage2D(s.TEXTURE_2D,Dt,kt,ut.width,ut.height);else{let ft=ut.width,st=ut.height;for(let Bt=0;Bt<Dt;Bt++)e.texImage2D(s.TEXTURE_2D,Bt,kt,ft,st,0,Et,Yt,null),ft>>=1,st>>=1}}else if(se.length>0){if(z&&mt){let ft=Jt(se[0]);e.texStorage2D(s.TEXTURE_2D,Dt,kt,ft.width,ft.height)}for(let ft=0,st=se.length;ft<st;ft++)wt=se[ft],z?yt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,Et,Yt,wt):e.texImage2D(s.TEXTURE_2D,ft,kt,Et,Yt,wt);A.generateMipmaps=!1}else if(z){if(mt){let ft=Jt(ut);e.texStorage2D(s.TEXTURE_2D,Dt,kt,ft.width,ft.height)}yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Yt,ut)}else e.texImage2D(s.TEXTURE_2D,0,kt,Et,Yt,ut);g(A)&&m(Z),zt.__version=K.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function j(P,A,W){if(A.image.length!==6)return;let Z=ht(P,A),at=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+W);let K=n.get(at);if(at.version!==K.__version||Z===!0){e.activeTexture(s.TEXTURE0+W);let zt=he.getPrimaries(he.workingColorSpace),xt=A.colorSpace===Rn?null:he.getPrimaries(A.colorSpace),Nt=A.colorSpace===Rn||zt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Ft=A.isCompressedTexture||A.image[0].isCompressedTexture,ut=A.image[0]&&A.image[0].isDataTexture,Et=[];for(let st=0;st<6;st++)!Ft&&!ut?Et[st]=v(A.image[st],!0,i.maxCubemapSize):Et[st]=ut?A.image[st].image:A.image[st],Et[st]=Kt(A,Et[st]);let Yt=Et[0],kt=r.convert(A.format,A.colorSpace),wt=r.convert(A.type),se=w(A.internalFormat,kt,wt,A.colorSpace),z=A.isVideoTexture!==!0,mt=K.__version===void 0||Z===!0,yt=at.dataReady,Dt=T(A,Yt);lt(s.TEXTURE_CUBE_MAP,A);let ft;if(Ft){z&&mt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,se,Yt.width,Yt.height);for(let st=0;st<6;st++){ft=Et[st].mipmaps;for(let Bt=0;Bt<ft.length;Bt++){let jt=ft[Bt];A.format!==ln?kt!==null?z?yt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt,0,0,jt.width,jt.height,kt,jt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt,se,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt,0,0,jt.width,jt.height,kt,wt,jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt,se,jt.width,jt.height,0,kt,wt,jt.data)}}}else{if(ft=A.mipmaps,z&&mt){ft.length>0&&Dt++;let st=Jt(Et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,se,st.width,st.height)}for(let st=0;st<6;st++)if(ut){z?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Et[st].width,Et[st].height,kt,wt,Et[st].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,se,Et[st].width,Et[st].height,0,kt,wt,Et[st].data);for(let Bt=0;Bt<ft.length;Bt++){let _e=ft[Bt].image[st].image;z?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt+1,0,0,_e.width,_e.height,kt,wt,_e.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt+1,se,_e.width,_e.height,0,kt,wt,_e.data)}}else{z?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,kt,wt,Et[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,se,kt,wt,Et[st]);for(let Bt=0;Bt<ft.length;Bt++){let jt=ft[Bt];z?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt+1,0,0,kt,wt,jt.image[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,Bt+1,se,kt,wt,jt.image[st])}}}g(A)&&m(s.TEXTURE_CUBE_MAP),K.__version=at.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function vt(P,A,W,Z,at,K){let zt=r.convert(W.format,W.colorSpace),xt=r.convert(W.type),Nt=w(W.internalFormat,zt,xt,W.colorSpace),Ft=n.get(A),ut=n.get(W);if(ut.__renderTarget=A,!Ft.__hasExternalTextures){let Et=Math.max(1,A.width>>K),Yt=Math.max(1,A.height>>K);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,K,Nt,Et,Yt,A.depth,0,zt,xt,null):e.texImage2D(at,K,Nt,Et,Yt,0,zt,xt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),ct(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,at,ut.__webglTexture,0,pt(A)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,at,ut.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(P,A,W){if(s.bindRenderbuffer(s.RENDERBUFFER,P),A.depthBuffer){let Z=A.depthTexture,at=Z&&Z.isDepthTexture?Z.type:null,K=M(A.stencilBuffer,at),zt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=pt(A);ct(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,K,A.width,A.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,K,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,K,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,zt,s.RENDERBUFFER,P)}else{let Z=A.textures;for(let at=0;at<Z.length;at++){let K=Z[at],zt=r.convert(K.format,K.colorSpace),xt=r.convert(K.type),Nt=w(K.internalFormat,zt,xt,K.colorSpace),Ft=pt(A);W&&ct(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft,Nt,A.width,A.height):ct(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft,Nt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Nt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(A.depthTexture);Z.__renderTarget=A,(!Z.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),O(A.depthTexture,0);let at=Z.__webglTexture,K=pt(A);if(A.depthTexture.format===tr)ct(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0);else if(A.depthTexture.format===ur)ct(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function ie(P){let A=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let Z=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Z){let at=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Z.removeEventListener("dispose",at)};Z.addEventListener("dispose",at),A.__depthDisposeCallback=at}A.__boundDepthTexture=Z}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let Z=P.texture.mipmaps;Z&&Z.length>0?Ct(A.__webglFramebuffer[0],P):Ct(A.__webglFramebuffer,P)}else if(W){A.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[Z]),A.__webglDepthbuffer[Z]===void 0)A.__webglDepthbuffer[Z]=s.createRenderbuffer(),Pt(A.__webglDepthbuffer[Z],P,!1);else{let at=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,K)}}else{let Z=P.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Pt(A.__webglDepthbuffer,P,!1);else{let at=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,K)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(P,A,W){let Z=n.get(P);A!==void 0&&vt(Z.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&ie(P)}function L(P){let A=P.texture,W=n.get(P),Z=n.get(A);P.addEventListener("dispose",S);let at=P.textures,K=P.isWebGLCubeRenderTarget===!0,zt=at.length>1;if(zt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=A.version,o.memory.textures++),K){W.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[xt]=[];for(let Nt=0;Nt<A.mipmaps.length;Nt++)W.__webglFramebuffer[xt][Nt]=s.createFramebuffer()}else W.__webglFramebuffer[xt]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let xt=0;xt<A.mipmaps.length;xt++)W.__webglFramebuffer[xt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(zt)for(let xt=0,Nt=at.length;xt<Nt;xt++){let Ft=n.get(at[xt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&ct(P)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let xt=0;xt<at.length;xt++){let Nt=at[xt];W.__webglColorRenderbuffer[xt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[xt]);let Ft=r.convert(Nt.format,Nt.colorSpace),ut=r.convert(Nt.type),Et=w(Nt.internalFormat,Ft,ut,Nt.colorSpace,P.isXRRenderTarget===!0),Yt=pt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,Et,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,W.__webglColorRenderbuffer[xt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Pt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),lt(s.TEXTURE_CUBE_MAP,A);for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Nt=0;Nt<A.mipmaps.length;Nt++)vt(W.__webglFramebuffer[xt][Nt],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Nt);else vt(W.__webglFramebuffer[xt],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);g(A)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let xt=0,Nt=at.length;xt<Nt;xt++){let Ft=at[xt],ut=n.get(Ft),Et=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Et=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Et,ut.__webglTexture),lt(Et,Ft),vt(W.__webglFramebuffer,P,Ft,s.COLOR_ATTACHMENT0+xt,Et,0),g(Ft)&&m(Et)}e.unbindTexture()}else{let xt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(xt,Z.__webglTexture),lt(xt,A),A.mipmaps&&A.mipmaps.length>0)for(let Nt=0;Nt<A.mipmaps.length;Nt++)vt(W.__webglFramebuffer[Nt],P,A,s.COLOR_ATTACHMENT0,xt,Nt);else vt(W.__webglFramebuffer,P,A,s.COLOR_ATTACHMENT0,xt,0);g(A)&&m(xt),e.unbindTexture()}P.depthBuffer&&ie(P)}function Q(P){let A=P.textures;for(let W=0,Z=A.length;W<Z;W++){let at=A[W];if(g(at)){let K=b(P),zt=n.get(at).__webglTexture;e.bindTexture(K,zt),m(K),e.unbindTexture()}}}let nt=[],it=[];function et(P){if(P.samples>0){if(ct(P)===!1){let A=P.textures,W=P.width,Z=P.height,at=s.COLOR_BUFFER_BIT,K=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,zt=n.get(P),xt=A.length>1;if(xt)for(let Ft=0;Ft<A.length;Ft++)e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let Nt=P.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ft=0;Ft<A.length;Ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),xt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);let ut=n.get(A[Ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ut,0)}s.blitFramebuffer(0,0,W,Z,0,0,W,Z,at,s.NEAREST),c===!0&&(nt.length=0,it.length=0,nt.push(s.COLOR_ATTACHMENT0+Ft),P.depthBuffer&&P.resolveDepthBuffer===!1&&(nt.push(K),it.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,it)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xt)for(let Ft=0;Ft<A.length;Ft++){e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);let ut=n.get(A[Ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ft,s.TEXTURE_2D,ut,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let A=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function pt(P){return Math.min(i.maxSamples,P.samples)}function ct(P){let A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _t(P){let A=o.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function Kt(P,A){let W=P.colorSpace,Z=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==us&&W!==Rn&&(he.getTransfer(W)===pe?(Z!==ln||at!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),A}function Jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=C,this.setTexture2D=O,this.setTexture2DArray=G,this.setTexture3D=U,this.setTextureCube=N,this.rebindTextures=fe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ct}function V2(s,t){function e(n,i=Rn){let r,o=he.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===il)return s.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===oh)return s.BYTE;if(n===ah)return s.SHORT;if(n===cr)return s.UNSIGNED_SHORT;if(n===nl)return s.INT;if(n===ki)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===_i)return s.HALF_FLOAT;if(n===hh)return s.ALPHA;if(n===uh)return s.RGB;if(n===ln)return s.RGBA;if(n===tr)return s.DEPTH_COMPONENT;if(n===ur)return s.DEPTH_STENCIL;if(n===rl)return s.RED;if(n===ol)return s.RED_INTEGER;if(n===fh)return s.RG;if(n===al)return s.RG_INTEGER;if(n===ll)return s.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===pl)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml||n===bl||n===wl||n===Sl||n===El||n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Pl||n===Ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Ul||n===Nl||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var G2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W2=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Re({vertexShader:G2,fragmentShader:W2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends pi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Uh,m={},b=e.getContextAttributes(),w=null,M=null,T=[],R=[],S=new gt,x=null,_=new Ke;_.viewport=new ve;let y=new Ke;y.viewport=new ve;let E=[_,y],C=new Wa,D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let j=T[J];return j===void 0&&(j=new sr,T[J]=j),j.getTargetRaySpace()},this.getControllerGrip=function(J){let j=T[J];return j===void 0&&(j=new sr,T[J]=j),j.getGripSpace()},this.getHand=function(J){let j=T[J];return j===void 0&&(j=new sr,T[J]=j),j.getHandSpace()};function O(J){let j=R.indexOf(J.inputSource);if(j===-1)return;let vt=T[j];vt!==void 0&&(vt.update(J.inputSource,J.frame,l||o),vt.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",U);for(let J=0;J<T.length;J++){let j=R[J];j!==null&&(R[J]=null,T[J].disconnect(j))}D=null,B=null,g.reset();for(let J in m)delete m[J];t.setRenderTarget(w),f=null,d=null,u=null,i=null,M=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",G),i.addEventListener("inputsourceschange",U),b.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Pt=null,Ct=null;b.depth&&(Ct=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=b.stencil?ur:tr,Pt=b.stencil?hr:ki);let ie={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ie),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new xn(d.textureWidth,d.textureHeight,{format:ln,type:On,depthTexture:new Yr(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new xn(f.framebufferWidth,f.framebufferHeight,{format:ln,type:On,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Xt.setContext(i),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(J){for(let j=0;j<J.removed.length;j++){let vt=J.removed[j],Pt=R.indexOf(vt);Pt>=0&&(R[Pt]=null,T[Pt].disconnect(vt))}for(let j=0;j<J.added.length;j++){let vt=J.added[j],Pt=R.indexOf(vt);if(Pt===-1){for(let ie=0;ie<T.length;ie++)if(ie>=R.length){R.push(vt),Pt=ie;break}else if(R[ie]===null){R[ie]=vt,Pt=ie;break}if(Pt===-1)break}let Ct=T[Pt];Ct&&Ct.connect(vt)}}let N=new F,X=new F;function q(J,j,vt){N.setFromMatrixPosition(j.matrixWorld),X.setFromMatrixPosition(vt.matrixWorld);let Pt=N.distanceTo(X),Ct=j.projectionMatrix.elements,ie=vt.projectionMatrix.elements,fe=Ct[14]/(Ct[10]-1),L=Ct[14]/(Ct[10]+1),Q=(Ct[9]+1)/Ct[5],nt=(Ct[9]-1)/Ct[5],it=(Ct[8]-1)/Ct[0],et=(ie[8]+1)/ie[0],pt=fe*it,ct=fe*et,_t=Pt/(-it+et),Kt=_t*-it;if(j.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Kt),J.translateZ(_t),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ct[10]===-1)J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Jt=fe+_t,P=L+_t,A=pt-Kt,W=ct+(Pt-Kt),Z=Q*L/P*Jt,at=nt*L/P*Jt;J.projectionMatrix.makePerspective(A,W,Z,at,Jt,P),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function tt(J,j){j===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(j.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let j=J.near,vt=J.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),C.near=y.near=_.near=j,C.far=y.far=_.far=vt,(D!==C.near||B!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,B=C.far),C.layers.mask=J.layers.mask|6,_.layers.mask=C.layers.mask&3,y.layers.mask=C.layers.mask&5;let Pt=J.parent,Ct=C.cameras;tt(C,Pt);for(let ie=0;ie<Ct.length;ie++)tt(Ct[ie],Pt);Ct.length===2?q(C,_,y):C.projectionMatrix.copy(_.projectionMatrix),lt(J,C,Pt)};function lt(J,j,vt){vt===null?J.matrix.copy(j.matrixWorld):(J.matrix.copy(vt.matrixWorld),J.matrix.invert(),J.matrix.multiply(j.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ga*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(J){return m[J]};let ht=null;function ot(J,j){if(h=j.getViewerPose(l||o),p=j,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Pt=!1;vt.length!==C.cameras.length&&(C.cameras.length=0,Pt=!0);for(let L=0;L<vt.length;L++){let Q=vt[L],nt=null;if(f!==null)nt=f.getViewport(Q);else{let et=u.getViewSubImage(d,Q);nt=et.viewport,L===0&&(t.setRenderTargetTextures(M,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(M))}let it=E[L];it===void 0&&(it=new Ke,it.layers.enable(L),it.viewport=new ve,E[L]=it),it.matrix.fromArray(Q.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Q.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(nt.x,nt.y,nt.width,nt.height),L===0&&(C.matrix.copy(it.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Pt===!0&&C.cameras.push(it)}let Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let L=u.getDepthInformation(vt[0]);L&&L.isValid&&L.texture&&g.init(L,i.renderState)}if(Ct&&Ct.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<vt.length;L++){let Q=vt[L].camera;if(Q){let nt=m[Q];nt||(nt=new Zr,m[Q]=nt);let it=u.getCameraImage(Q);nt.sourceTexture=it}}}}for(let vt=0;vt<T.length;vt++){let Pt=R[vt],Ct=T[vt];Pt!==null&&Ct!==void 0&&Ct.update(Pt,j,l||o)}ht&&ht(J,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let Xt=new ad;Xt.setAnimationLoop(ot),this.setAnimationLoop=function(J){ht=J},this.dispose=function(){}}},Es=new vn,X2=new me;function q2(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,xh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,b,w,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,b,w):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$e&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$e&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),w=b.envMap,M=b.envMapRotation;w&&(g.envMap.value=w,Es.copy(M),Es.x*=-1,Es.y*=-1,Es.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),g.envMapRotation.value.setFromMatrix4(X2.makeRotationFromEuler(Es)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,b,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $2(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,w){let M=w.program;n.uniformBlockBinding(b,M)}function l(b,w){let M=i[b.id];M===void 0&&(p(b),M=h(b),i[b.id]=M,b.addEventListener("dispose",g));let T=w.program;n.updateUBOMapping(b,T);let R=t.render.frame;r[b.id]!==R&&(d(b),r[b.id]=R)}function h(b){let w=u();b.__bindingPointIndex=w;let M=s.createBuffer(),T=b.__size,R=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,T,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,M),M}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let w=i[b.id],M=b.uniforms,T=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let R=0,S=M.length;R<S;R++){let x=Array.isArray(M[R])?M[R]:[M[R]];for(let _=0,y=x.length;_<y;_++){let E=x[_];if(f(E,R,_,T)===!0){let C=E.__offset,D=Array.isArray(E.value)?E.value:[E.value],B=0;for(let O=0;O<D.length;O++){let G=D[O],U=v(G);typeof G=="number"||typeof G=="boolean"?(E.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,C+B,E.__data)):G.isMatrix3?(E.__data[0]=G.elements[0],E.__data[1]=G.elements[1],E.__data[2]=G.elements[2],E.__data[3]=0,E.__data[4]=G.elements[3],E.__data[5]=G.elements[4],E.__data[6]=G.elements[5],E.__data[7]=0,E.__data[8]=G.elements[6],E.__data[9]=G.elements[7],E.__data[10]=G.elements[8],E.__data[11]=0):(G.toArray(E.__data,B),B+=U.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,w,M,T){let R=b.value,S=w+"_"+M;if(T[S]===void 0)return typeof R=="number"||typeof R=="boolean"?T[S]=R:T[S]=R.clone(),!0;{let x=T[S];if(typeof R=="number"||typeof R=="boolean"){if(x!==R)return T[S]=R,!0}else if(x.equals(R)===!1)return x.copy(R),!0}return!1}function p(b){let w=b.uniforms,M=0,T=16;for(let S=0,x=w.length;S<x;S++){let _=Array.isArray(w[S])?w[S]:[w[S]];for(let y=0,E=_.length;y<E;y++){let C=_[y],D=Array.isArray(C.value)?C.value:[C.value];for(let B=0,O=D.length;B<O;B++){let G=D[B],U=v(G),N=M%T,X=N%U.boundary,q=N+X;M+=X,q!==0&&T-q<U.storage&&(M+=T-q),C.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=U.storage}}}let R=M%T;return R>0&&(M+=T-R),b.__size=M,b.__cache={},this}function v(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function g(b){let w=b.target;w.removeEventListener("dispose",g);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function m(){for(let b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}var kl=class{constructor(t={}){let{canvas:e=Cf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,b=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,T=!1;this._outputColorSpace=We;let R=0,S=0,x=null,_=-1,y=null,E=new ve,C=new ve,D=null,B=new Tt(0),O=0,G=e.width,U=e.height,N=1,X=null,q=null,tt=new ve(0,0,G,U),lt=new ve(0,0,G,U),ht=!1,ot=new or,Xt=!1,J=!1,j=new me,vt=new F,Pt=new ve,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function fe(){return x===null?N:1}let L=n;function Q(I,H){return e.getContext(I,H)}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),L===null){let H="webgl2";if(L=Q(H,I),L===null)throw Q(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let nt,it,et,pt,ct,_t,Kt,Jt,P,A,W,Z,at,K,zt,xt,Nt,Ft,ut,Et,Yt,kt,wt,se;function z(){nt=new ug(L),nt.init(),kt=new V2(L,nt),it=new sg(L,nt,t,kt),et=new k2(L,nt),it.reversedDepthBuffer&&d&&et.buffers.depth.setReversed(!0),pt=new pg(L),ct=new A2,_t=new H2(L,nt,et,ct,it,kt,pt),Kt=new og(M),Jt=new hg(M),P=new y0(L),wt=new ng(L,P),A=new fg(L,P,pt,wt),W=new gg(L,A,P,pt),ut=new mg(L,it,_t),xt=new rg(ct),Z=new T2(M,Kt,Jt,nt,it,wt,xt),at=new q2(M,ct),K=new C2,zt=new N2(nt),Ft=new eg(M,Kt,Jt,et,W,f,c),Nt=new O2(M,W,it),se=new $2(L,pt,it,et),Et=new ig(L,nt,pt),Yt=new dg(L,nt,pt),pt.programs=Z.programs,M.capabilities=it,M.extensions=nt,M.properties=ct,M.renderLists=K,M.shadowMap=Nt,M.state=et,M.info=pt}z();let mt=new Nh(M,L);this.xr=mt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let I=nt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=nt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(I){I!==void 0&&(N=I,this.setSize(G,U,!1))},this.getSize=function(I){return I.set(G,U)},this.setSize=function(I,H,$=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=I,U=H,e.width=Math.floor(I*N),e.height=Math.floor(H*N),$===!0&&(e.style.width=I+"px",e.style.height=H+"px"),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(G*N,U*N).floor()},this.setDrawingBufferSize=function(I,H,$){G=I,U=H,N=$,e.width=Math.floor(I*$),e.height=Math.floor(H*$),this.setViewport(0,0,I,H)},this.getCurrentViewport=function(I){return I.copy(E)},this.getViewport=function(I){return I.copy(tt)},this.setViewport=function(I,H,$,Y){I.isVector4?tt.set(I.x,I.y,I.z,I.w):tt.set(I,H,$,Y),et.viewport(E.copy(tt).multiplyScalar(N).round())},this.getScissor=function(I){return I.copy(lt)},this.setScissor=function(I,H,$,Y){I.isVector4?lt.set(I.x,I.y,I.z,I.w):lt.set(I,H,$,Y),et.scissor(C.copy(lt).multiplyScalar(N).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(I){et.setScissorTest(ht=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){q=I},this.getClearColor=function(I){return I.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(I=!0,H=!0,$=!0){let Y=0;if(I){let V=!1;if(x!==null){let dt=x.texture.format;V=dt===ll||dt===al||dt===ol}if(V){let dt=x.texture.type,St=dt===On||dt===ki||dt===cr||dt===hr||dt===il||dt===sl,Ut=Ft.getClearColor(),Lt=Ft.getClearAlpha(),$t=Ut.r,Zt=Ut.g,Vt=Ut.b;St?(p[0]=$t,p[1]=Zt,p[2]=Vt,p[3]=Lt,L.clearBufferuiv(L.COLOR,0,p)):(v[0]=$t,v[1]=Zt,v[2]=Vt,v[3]=Lt,L.clearBufferiv(L.COLOR,0,v))}else Y|=L.COLOR_BUFFER_BIT}H&&(Y|=L.DEPTH_BUFFER_BIT),$&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Ft.dispose(),K.dispose(),zt.dispose(),ct.dispose(),Kt.dispose(),Jt.dispose(),W.dispose(),wt.dispose(),se.dispose(),Z.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Xn),mt.removeEventListener("sessionend",ou),ts.stop()};function yt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=pt.autoReset,H=Nt.enabled,$=Nt.autoUpdate,Y=Nt.needsUpdate,V=Nt.type;z(),pt.autoReset=I,Nt.enabled=H,Nt.autoUpdate=$,Nt.needsUpdate=Y,Nt.type=V}function ft(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function st(I){let H=I.target;H.removeEventListener("dispose",st),Bt(H)}function Bt(I){jt(I),ct.remove(I)}function jt(I){let H=ct.get(I).programs;H!==void 0&&(H.forEach(function($){Z.releaseProgram($)}),I.isShaderMaterial&&Z.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,$,Y,V,dt){H===null&&(H=Ct);let St=V.isMesh&&V.matrixWorld.determinant()<0,Ut=ip(I,H,$,Y,V);et.setMaterial(Y,St);let Lt=$.index,$t=1;if(Y.wireframe===!0){if(Lt=A.getWireframeAttribute($),Lt===void 0)return;$t=2}let Zt=$.drawRange,Vt=$.attributes.position,ce=Zt.start*$t,ge=(Zt.start+Zt.count)*$t;dt!==null&&(ce=Math.max(ce,dt.start*$t),ge=Math.min(ge,(dt.start+dt.count)*$t)),Lt!==null?(ce=Math.max(ce,0),ge=Math.min(ge,Lt.count)):Vt!=null&&(ce=Math.max(ce,0),ge=Math.min(ge,Vt.count));let Ce=ge-ce;if(Ce<0||Ce===1/0)return;wt.setup(V,Y,Ut,$,Lt);let ye,xe=Et;if(Lt!==null&&(ye=P.get(Lt),xe=Yt,xe.setIndex(ye)),V.isMesh)Y.wireframe===!0?(et.setLineWidth(Y.wireframeLinewidth*fe()),xe.setMode(L.LINES)):xe.setMode(L.TRIANGLES);else if(V.isLine){let Gt=Y.linewidth;Gt===void 0&&(Gt=1),et.setLineWidth(Gt*fe()),V.isLineSegments?xe.setMode(L.LINES):V.isLineLoop?xe.setMode(L.LINE_LOOP):xe.setMode(L.LINE_STRIP)}else V.isPoints?xe.setMode(L.POINTS):V.isSprite&&xe.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))xe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Gt=V._multiDrawStarts,Ee=V._multiDrawCounts,ue=V._multiDrawCount,un=Lt?P.get(Lt).bytesPerElement:1,zs=ct.get(Y).currentProgram.getUniforms();for(let fn=0;fn<ue;fn++)zs.setValue(L,"_gl_DrawID",fn),xe.render(Gt[fn]/un,Ee[fn])}else if(V.isInstancedMesh)xe.renderInstances(ce,Ce,V.count);else if($.isInstancedBufferGeometry){let Gt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ee=Math.min($.instanceCount,Gt);xe.renderInstances(ce,Ce,Ee)}else xe.render(ce,Ce)};function _e(I,H,$){I.transparent===!0&&I.side===De&&I.forceSinglePass===!1?(I.side=$e,I.needsUpdate=!0,Oo(I,H,$),I.side=mn,I.needsUpdate=!0,Oo(I,H,$),I.side=De):Oo(I,H,$)}this.compile=function(I,H,$=null){$===null&&($=I),m=zt.get($),m.init(H),w.push(m),$.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),I!==$&&I.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();let Y=new Set;return I.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let dt=V.material;if(dt)if(Array.isArray(dt))for(let St=0;St<dt.length;St++){let Ut=dt[St];_e(Ut,$,V),Y.add(Ut)}else _e(dt,$,V),Y.add(dt)}),m=w.pop(),Y},this.compileAsync=function(I,H,$=null){let Y=this.compile(I,H,$);return new Promise(V=>{function dt(){if(Y.forEach(function(St){ct.get(St).currentProgram.isReady()&&Y.delete(St)}),Y.size===0){V(I);return}setTimeout(dt,10)}nt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let de=null;function ai(I){de&&de(I)}function Xn(){ts.stop()}function ou(){ts.start()}let ts=new ad;ts.setAnimationLoop(ai),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(I){de=I,mt.setAnimationLoop(I),I===null?ts.stop():ts.start()},mt.addEventListener("sessionstart",Xn),mt.addEventListener("sessionend",ou),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(H),H=mt.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,H,x),m=zt.get(I,w.length),m.init(H),w.push(m),j.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ot.setFromProjectionMatrix(j,Nn,H.reversedDepth),J=this.localClippingEnabled,Xt=xt.init(this.clippingPlanes,J),g=K.get(I,b.length),g.init(),b.push(g),mt.enabled===!0&&mt.isPresenting===!0){let dt=M.xr.getDepthSensingMesh();dt!==null&&uc(dt,H,-1/0,M.sortObjects)}uc(I,H,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(X,q),ie=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ie&&Ft.addToRenderList(g,I),this.info.render.frame++,Xt===!0&&xt.beginShadows();let $=m.state.shadowsArray;Nt.render($,I,H),Xt===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,V=g.transmissive;if(m.setupLights(),H.isArrayCamera){let dt=H.cameras;if(V.length>0)for(let St=0,Ut=dt.length;St<Ut;St++){let Lt=dt[St];lu(Y,V,I,Lt)}ie&&Ft.render(I);for(let St=0,Ut=dt.length;St<Ut;St++){let Lt=dt[St];au(g,I,Lt,Lt.viewport)}}else V.length>0&&lu(Y,V,I,H),ie&&Ft.render(I),au(g,I,H);x!==null&&S===0&&(_t.updateMultisampleRenderTarget(x),_t.updateRenderTargetMipmap(x)),I.isScene===!0&&I.onAfterRender(M,I,H),wt.resetDefaultState(),_=-1,y=null,w.pop(),w.length>0?(m=w[w.length-1],Xt===!0&&xt.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function uc(I,H,$,Y){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ot.intersectsSprite(I)){Y&&Pt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(j);let St=W.update(I),Ut=I.material;Ut.visible&&g.push(I,St,Ut,$,Pt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ot.intersectsObject(I))){let St=W.update(I),Ut=I.material;if(Y&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Pt.copy(I.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Pt.copy(St.boundingSphere.center)),Pt.applyMatrix4(I.matrixWorld).applyMatrix4(j)),Array.isArray(Ut)){let Lt=St.groups;for(let $t=0,Zt=Lt.length;$t<Zt;$t++){let Vt=Lt[$t],ce=Ut[Vt.materialIndex];ce&&ce.visible&&g.push(I,St,ce,$,Pt.z,Vt)}}else Ut.visible&&g.push(I,St,Ut,$,Pt.z,null)}}let dt=I.children;for(let St=0,Ut=dt.length;St<Ut;St++)uc(dt[St],H,$,Y)}function au(I,H,$,Y){let V=I.opaque,dt=I.transmissive,St=I.transparent;m.setupLightsView($),Xt===!0&&xt.setGlobalState(M.clippingPlanes,$),Y&&et.viewport(E.copy(Y)),V.length>0&&Bo(V,H,$),dt.length>0&&Bo(dt,H,$),St.length>0&&Bo(St,H,$),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function lu(I,H,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new xn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?_i:On,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let dt=m.state.transmissionRenderTarget[Y.id],St=Y.viewport||E;dt.setSize(St.z*M.transmissionResolutionScale,St.w*M.transmissionResolutionScale);let Ut=M.getRenderTarget(),Lt=M.getActiveCubeFace(),$t=M.getActiveMipmapLevel();M.setRenderTarget(dt),M.getClearColor(B),O=M.getClearAlpha(),O<1&&M.setClearColor(16777215,.5),M.clear(),ie&&Ft.render($);let Zt=M.toneMapping;M.toneMapping=Mn;let Vt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),Xt===!0&&xt.setGlobalState(M.clippingPlanes,Y),Bo(I,$,Y),_t.updateMultisampleRenderTarget(dt),_t.updateRenderTargetMipmap(dt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let ge=0,Ce=H.length;ge<Ce;ge++){let ye=H[ge],xe=ye.object,Gt=ye.geometry,Ee=ye.material,ue=ye.group;if(Ee.side===De&&xe.layers.test(Y.layers)){let un=Ee.side;Ee.side=$e,Ee.needsUpdate=!0,cu(xe,$,Y,Gt,Ee,ue),Ee.side=un,Ee.needsUpdate=!0,ce=!0}}ce===!0&&(_t.updateMultisampleRenderTarget(dt),_t.updateRenderTargetMipmap(dt))}M.setRenderTarget(Ut,Lt,$t),M.setClearColor(B,O),Vt!==void 0&&(Y.viewport=Vt),M.toneMapping=Zt}function Bo(I,H,$){let Y=H.isScene===!0?H.overrideMaterial:null;for(let V=0,dt=I.length;V<dt;V++){let St=I[V],Ut=St.object,Lt=St.geometry,$t=St.group,Zt=St.material;Zt.allowOverride===!0&&Y!==null&&(Zt=Y),Ut.layers.test($.layers)&&cu(Ut,H,$,Lt,Zt,$t)}}function cu(I,H,$,Y,V,dt){I.onBeforeRender(M,H,$,Y,V,dt),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),V.onBeforeRender(M,H,$,Y,I,dt),V.transparent===!0&&V.side===De&&V.forceSinglePass===!1?(V.side=$e,V.needsUpdate=!0,M.renderBufferDirect($,H,Y,V,I,dt),V.side=mn,V.needsUpdate=!0,M.renderBufferDirect($,H,Y,V,I,dt),V.side=De):M.renderBufferDirect($,H,Y,V,I,dt),I.onAfterRender(M,H,$,Y,V,dt)}function Oo(I,H,$){H.isScene!==!0&&(H=Ct);let Y=ct.get(I),V=m.state.lights,dt=m.state.shadowsArray,St=V.state.version,Ut=Z.getParameters(I,V.state,dt,H,$),Lt=Z.getProgramCacheKey(Ut),$t=Y.programs;Y.environment=I.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(I.isMeshStandardMaterial?Jt:Kt).get(I.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,$t===void 0&&(I.addEventListener("dispose",st),$t=new Map,Y.programs=$t);let Zt=$t.get(Lt);if(Zt!==void 0){if(Y.currentProgram===Zt&&Y.lightsStateVersion===St)return uu(I,Ut),Zt}else Ut.uniforms=Z.getUniforms(I),I.onBeforeCompile(Ut,M),Zt=Z.acquireProgram(Ut,Lt),$t.set(Lt,Zt),Y.uniforms=Ut.uniforms;let Vt=Y.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Vt.clippingPlanes=xt.uniform),uu(I,Ut),Y.needsLights=rp(I),Y.lightsStateVersion=St,Y.needsLights&&(Vt.ambientLightColor.value=V.state.ambient,Vt.lightProbe.value=V.state.probe,Vt.directionalLights.value=V.state.directional,Vt.directionalLightShadows.value=V.state.directionalShadow,Vt.spotLights.value=V.state.spot,Vt.spotLightShadows.value=V.state.spotShadow,Vt.rectAreaLights.value=V.state.rectArea,Vt.ltc_1.value=V.state.rectAreaLTC1,Vt.ltc_2.value=V.state.rectAreaLTC2,Vt.pointLights.value=V.state.point,Vt.pointLightShadows.value=V.state.pointShadow,Vt.hemisphereLights.value=V.state.hemi,Vt.directionalShadowMap.value=V.state.directionalShadowMap,Vt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Vt.spotShadowMap.value=V.state.spotShadowMap,Vt.spotLightMatrix.value=V.state.spotLightMatrix,Vt.spotLightMap.value=V.state.spotLightMap,Vt.pointShadowMap.value=V.state.pointShadowMap,Vt.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Zt,Y.uniformsList=null,Zt}function hu(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=mr.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function uu(I,H){let $=ct.get(I);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function ip(I,H,$,Y,V){H.isScene!==!0&&(H=Ct),_t.resetTextureUnits();let dt=H.fog,St=Y.isMeshStandardMaterial?H.environment:null,Ut=x===null?M.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:us,Lt=(Y.isMeshStandardMaterial?Jt:Kt).get(Y.envMap||St),$t=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Zt=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Vt=!!$.morphAttributes.position,ce=!!$.morphAttributes.normal,ge=!!$.morphAttributes.color,Ce=Mn;Y.toneMapped&&(x===null||x.isXRRenderTarget===!0)&&(Ce=M.toneMapping);let ye=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xe=ye!==void 0?ye.length:0,Gt=ct.get(Y),Ee=m.state.lights;if(Xt===!0&&(J===!0||I!==y)){let Qe=I===y&&Y.id===_;xt.setState(Y,I,Qe)}let ue=!1;Y.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Ee.state.version||Gt.outputColorSpace!==Ut||V.isBatchedMesh&&Gt.batching===!1||!V.isBatchedMesh&&Gt.batching===!0||V.isBatchedMesh&&Gt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Gt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Gt.instancing===!1||!V.isInstancedMesh&&Gt.instancing===!0||V.isSkinnedMesh&&Gt.skinning===!1||!V.isSkinnedMesh&&Gt.skinning===!0||V.isInstancedMesh&&Gt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Gt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Gt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Gt.instancingMorph===!1&&V.morphTexture!==null||Gt.envMap!==Lt||Y.fog===!0&&Gt.fog!==dt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==xt.numPlanes||Gt.numIntersection!==xt.numIntersection)||Gt.vertexAlphas!==$t||Gt.vertexTangents!==Zt||Gt.morphTargets!==Vt||Gt.morphNormals!==ce||Gt.morphColors!==ge||Gt.toneMapping!==Ce||Gt.morphTargetsCount!==xe)&&(ue=!0):(ue=!0,Gt.__version=Y.version);let un=Gt.currentProgram;ue===!0&&(un=Oo(Y,H,V));let zs=!1,fn=!1,Tr=!1,Te=un.getUniforms(),wn=Gt.uniforms;if(et.useProgram(un.program)&&(zs=!0,fn=!0,Tr=!0),Y.id!==_&&(_=Y.id,fn=!0),zs||y!==I){et.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Te.setValue(L,"projectionMatrix",I.projectionMatrix),Te.setValue(L,"viewMatrix",I.matrixWorldInverse);let rn=Te.map.cameraPosition;rn!==void 0&&rn.setValue(L,vt.setFromMatrixPosition(I.matrixWorld)),it.logarithmicDepthBuffer&&Te.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Te.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),y!==I&&(y=I,fn=!0,Tr=!0)}if(V.isSkinnedMesh){Te.setOptional(L,V,"bindMatrix"),Te.setOptional(L,V,"bindMatrixInverse");let Qe=V.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Te.setValue(L,"boneTexture",Qe.boneTexture,_t))}V.isBatchedMesh&&(Te.setOptional(L,V,"batchingTexture"),Te.setValue(L,"batchingTexture",V._matricesTexture,_t),Te.setOptional(L,V,"batchingIdTexture"),Te.setValue(L,"batchingIdTexture",V._indirectTexture,_t),Te.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&Te.setValue(L,"batchingColorTexture",V._colorsTexture,_t));let Sn=$.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&ut.update(V,$,un),(fn||Gt.receiveShadow!==V.receiveShadow)&&(Gt.receiveShadow=V.receiveShadow,Te.setValue(L,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(wn.envMap.value=Lt,wn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(wn.envMapIntensity.value=H.environmentIntensity),fn&&(Te.setValue(L,"toneMappingExposure",M.toneMappingExposure),Gt.needsLights&&sp(wn,Tr),dt&&Y.fog===!0&&at.refreshFogUniforms(wn,dt),at.refreshMaterialUniforms(wn,Y,N,U,m.state.transmissionRenderTarget[I.id]),mr.upload(L,hu(Gt),wn,_t)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(mr.upload(L,hu(Gt),wn,_t),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Te.setValue(L,"center",V.center),Te.setValue(L,"modelViewMatrix",V.modelViewMatrix),Te.setValue(L,"normalMatrix",V.normalMatrix),Te.setValue(L,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Qe=Y.uniformsGroups;for(let rn=0,fc=Qe.length;rn<fc;rn++){let es=Qe[rn];se.update(es,un),se.bind(es,un)}}return un}function sp(I,H){I.ambientLightColor.needsUpdate=H,I.lightProbe.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function rp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(I,H,$){let Y=ct.get(I);Y.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ct.get(I.texture).__webglTexture=H,ct.get(I.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,H){let $=ct.get(I);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0};let op=L.createFramebuffer();this.setRenderTarget=function(I,H=0,$=0){x=I,R=H,S=$;let Y=!0,V=null,dt=!1,St=!1;if(I){let Lt=ct.get(I);if(Lt.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Lt.__webglFramebuffer===void 0)_t.setupRenderTarget(I);else if(Lt.__hasExternalTextures)_t.rebindTextures(I,ct.get(I.texture).__webglTexture,ct.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Vt=I.depthTexture;if(Lt.__boundDepthTexture!==Vt){if(Vt!==null&&ct.has(Vt)&&(I.width!==Vt.image.width||I.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(I)}}let $t=I.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(St=!0);let Zt=ct.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Zt[H])?V=Zt[H][$]:V=Zt[H],dt=!0):I.samples>0&&_t.useMultisampledRTT(I)===!1?V=ct.get(I).__webglMultisampledFramebuffer:Array.isArray(Zt)?V=Zt[$]:V=Zt,E.copy(I.viewport),C.copy(I.scissor),D=I.scissorTest}else E.copy(tt).multiplyScalar(N).floor(),C.copy(lt).multiplyScalar(N).floor(),D=ht;if($!==0&&(V=op),et.bindFramebuffer(L.FRAMEBUFFER,V)&&Y&&et.drawBuffers(I,V),et.viewport(E),et.scissor(C),et.setScissorTest(D),dt){let Lt=ct.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Lt.__webglTexture,$)}else if(St){let Lt=H;for(let $t=0;$t<I.textures.length;$t++){let Zt=ct.get(I.textures[$t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+$t,Zt.__webglTexture,$,Lt)}}else if(I!==null&&$!==0){let Lt=ct.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Lt.__webglTexture,$)}_=-1},this.readRenderTargetPixels=function(I,H,$,Y,V,dt,St,Ut=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ct.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&St!==void 0&&(Lt=Lt[St]),Lt){et.bindFramebuffer(L.FRAMEBUFFER,Lt);try{let $t=I.textures[Ut],Zt=$t.format,Vt=$t.type;if(!it.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-Y&&$>=0&&$<=I.height-V&&(I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ut),L.readPixels(H,$,Y,V,kt.convert(Zt),kt.convert(Vt),dt))}finally{let $t=x!==null?ct.get(x).__webglFramebuffer:null;et.bindFramebuffer(L.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(I,H,$,Y,V,dt,St,Ut=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ct.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&St!==void 0&&(Lt=Lt[St]),Lt)if(H>=0&&H<=I.width-Y&&$>=0&&$<=I.height-V){et.bindFramebuffer(L.FRAMEBUFFER,Lt);let $t=I.textures[Ut],Zt=$t.format,Vt=$t.type;if(!it.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ce),L.bufferData(L.PIXEL_PACK_BUFFER,dt.byteLength,L.STREAM_READ),I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ut),L.readPixels(H,$,Y,V,kt.convert(Zt),kt.convert(Vt),0);let ge=x!==null?ct.get(x).__webglFramebuffer:null;et.bindFramebuffer(L.FRAMEBUFFER,ge);let Ce=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await If(L,Ce,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ce),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,dt),L.deleteBuffer(ce),L.deleteSync(Ce),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,H=null,$=0){let Y=Math.pow(2,-$),V=Math.floor(I.image.width*Y),dt=Math.floor(I.image.height*Y),St=H!==null?H.x:0,Ut=H!==null?H.y:0;_t.setTexture2D(I,0),L.copyTexSubImage2D(L.TEXTURE_2D,$,0,0,St,Ut,V,dt),et.unbindTexture()};let ap=L.createFramebuffer(),lp=L.createFramebuffer();this.copyTextureToTexture=function(I,H,$=null,Y=null,V=0,dt=null){dt===null&&(V!==0?(er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=V,V=0):dt=0);let St,Ut,Lt,$t,Zt,Vt,ce,ge,Ce,ye=I.isCompressedTexture?I.mipmaps[dt]:I.image;if($!==null)St=$.max.x-$.min.x,Ut=$.max.y-$.min.y,Lt=$.isBox3?$.max.z-$.min.z:1,$t=$.min.x,Zt=$.min.y,Vt=$.isBox3?$.min.z:0;else{let Sn=Math.pow(2,-V);St=Math.floor(ye.width*Sn),Ut=Math.floor(ye.height*Sn),I.isDataArrayTexture?Lt=ye.depth:I.isData3DTexture?Lt=Math.floor(ye.depth*Sn):Lt=1,$t=0,Zt=0,Vt=0}Y!==null?(ce=Y.x,ge=Y.y,Ce=Y.z):(ce=0,ge=0,Ce=0);let xe=kt.convert(H.format),Gt=kt.convert(H.type),Ee;H.isData3DTexture?(_t.setTexture3D(H,0),Ee=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(_t.setTexture2DArray(H,0),Ee=L.TEXTURE_2D_ARRAY):(_t.setTexture2D(H,0),Ee=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);let ue=L.getParameter(L.UNPACK_ROW_LENGTH),un=L.getParameter(L.UNPACK_IMAGE_HEIGHT),zs=L.getParameter(L.UNPACK_SKIP_PIXELS),fn=L.getParameter(L.UNPACK_SKIP_ROWS),Tr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ye.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ye.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,$t),L.pixelStorei(L.UNPACK_SKIP_ROWS,Zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Vt);let Te=I.isDataArrayTexture||I.isData3DTexture,wn=H.isDataArrayTexture||H.isData3DTexture;if(I.isDepthTexture){let Sn=ct.get(I),Qe=ct.get(H),rn=ct.get(Sn.__renderTarget),fc=ct.get(Qe.__renderTarget);et.bindFramebuffer(L.READ_FRAMEBUFFER,rn.__webglFramebuffer),et.bindFramebuffer(L.DRAW_FRAMEBUFFER,fc.__webglFramebuffer);for(let es=0;es<Lt;es++)Te&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(I).__webglTexture,V,Vt+es),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(H).__webglTexture,dt,Ce+es)),L.blitFramebuffer($t,Zt,St,Ut,ce,ge,St,Ut,L.DEPTH_BUFFER_BIT,L.NEAREST);et.bindFramebuffer(L.READ_FRAMEBUFFER,null),et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||I.isRenderTargetTexture||ct.has(I)){let Sn=ct.get(I),Qe=ct.get(H);et.bindFramebuffer(L.READ_FRAMEBUFFER,ap),et.bindFramebuffer(L.DRAW_FRAMEBUFFER,lp);for(let rn=0;rn<Lt;rn++)Te?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Sn.__webglTexture,V,Vt+rn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Sn.__webglTexture,V),wn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qe.__webglTexture,dt,Ce+rn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qe.__webglTexture,dt),V!==0?L.blitFramebuffer($t,Zt,St,Ut,ce,ge,St,Ut,L.COLOR_BUFFER_BIT,L.NEAREST):wn?L.copyTexSubImage3D(Ee,dt,ce,ge,Ce+rn,$t,Zt,St,Ut):L.copyTexSubImage2D(Ee,dt,ce,ge,$t,Zt,St,Ut);et.bindFramebuffer(L.READ_FRAMEBUFFER,null),et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else wn?I.isDataTexture||I.isData3DTexture?L.texSubImage3D(Ee,dt,ce,ge,Ce,St,Ut,Lt,xe,Gt,ye.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(Ee,dt,ce,ge,Ce,St,Ut,Lt,xe,ye.data):L.texSubImage3D(Ee,dt,ce,ge,Ce,St,Ut,Lt,xe,Gt,ye):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,dt,ce,ge,St,Ut,xe,Gt,ye.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,dt,ce,ge,ye.width,ye.height,xe,ye.data):L.texSubImage2D(L.TEXTURE_2D,dt,ce,ge,St,Ut,xe,Gt,ye);L.pixelStorei(L.UNPACK_ROW_LENGTH,ue),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,un),L.pixelStorei(L.UNPACK_SKIP_PIXELS,zs),L.pixelStorei(L.UNPACK_SKIP_ROWS,fn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Tr),dt===0&&H.generateMipmaps&&L.generateMipmap(Ee),et.unbindTexture()},this.initRenderTarget=function(I){ct.get(I).__webglFramebuffer===void 0&&_t.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?_t.setTextureCube(I,0):I.isData3DTexture?_t.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?_t.setTexture2DArray(I,0):_t.setTexture2D(I,0),et.unbindTexture()},this.resetState=function(){R=0,S=0,x=null,et.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Rt=(s,t,e)=>s<t?t:s>e?e:s,At=(s,t,e)=>s+(t-s)*e,qe=(s,t,e)=>{let n=Rt((e-s)/(t-s),0,1);return n*n*(3-2*n)},Ue=(s,t,e,n)=>At(s,t,1-Math.exp(-e*n)),Vi=Math.PI*2;function He(s){let t=s>>>0||1,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,i)=>n+(i-n)*e(),e.int=(n,i)=>Math.floor(n+(i-n+1)*e()),e.pick=n=>n[Math.floor(e()*n.length)],e.sign=()=>e()<.5?-1:1,e}function Hi(s,t){let e=Math.imul(s|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Bh(s,t){let e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r);return At(At(Hi(e,n),Hi(e+1,n),o),At(Hi(e,n+1),Hi(e+1,n+1),o),a)*2-1}function Oh(s,t,e=4){let n=.5,i=0;for(let r=0;r<e;r++)i+=n*Bh(s,t),s=s*2.03+11.3,t=t*2.03-7.1,n*=.5;return i}function zh(s){let t=s.length,e=s.map(o=>o[0]),n=s.map(o=>o[1]),i=[],r=[];for(let o=0;o<t-1;o++)i.push((n[o+1]-n[o])/(e[o+1]-e[o]));r[0]=i[0],r[t-1]=i[t-2];for(let o=1;o<t-1;o++)r[o]=i[o-1]*i[o]<=0?0:2*i[o-1]*i[o]/(i[o-1]+i[o]);return o=>{if(o<=e[0])return n[0];if(o>=e[t-1])return n[t-1];let a=0;for(;o>e[a+1];)a++;let c=e[a+1]-e[a],l=(o-e[a])/c,h=l*l,u=h*l;return n[a]*(2*u-3*h+1)+c*r[a]*(u-2*h+l)+n[a+1]*(3*h-2*u)+c*r[a+1]*(u-h)}}var ae={uTime:{value:0},uFogA:{value:new Tt},uFogS:{value:new Tt},uSun:{value:new F(0,1,0)},uFogD:{value:.001},uWet:{value:0},uSnowy:{value:0},uNight:{value:0},uGlow:{value:.2},uLamp:{value:new F(0,0,0)},uLampC:{value:new Tt(1,.74,.46)},uHLp:{value:new F},uHLf:{value:new F(1,0,0)},uHLr:{value:new F(0,0,1)},uHL:{value:0},uTun:{value:new gt(-9e3,-9e3)},uSea:{value:new ve(0,0,0,0)},uCloud:{value:0}},Y2={dawn:{name:"\uC544\uCE68",sun:[.86,.2,.42],sunC:[1,.76,.56],sunI:2.6,top:[.17,.31,.56],mid:[.46,.58,.74],hor:[.98,.83,.72],glow:[1,.62,.38],gnd:[.24,.24,.24],fog:.0015,exp:1,env:.8,stars:0,night:.16,cloud:.5},day:{name:"\uB0AE",sun:[.42,.66,.52],sunC:[1,.955,.88],sunI:4.1,top:[.12,.31,.66],mid:[.35,.57,.85],hor:[.76,.86,.94],glow:[1,.95,.85],gnd:[.3,.29,.25],fog:78e-5,exp:.94,env:.62,stars:0,night:0,cloud:.5},dusk:{name:"\uB178\uC744",sun:[-.82,.13,.46],sunC:[1,.55,.27],sunI:3,top:[.13,.19,.41],mid:[.52,.42,.53],hor:[1,.61,.38],glow:[1,.42,.15],gnd:[.19,.16,.16],fog:.00125,exp:1.04,env:.8,stars:.05,night:.42,cloud:.56},night:{name:"\uBC24",sun:[-.4,.6,.5],sunC:[.5,.62,.95],sunI:.2,top:[.008,.014,.034],mid:[.018,.028,.058],hor:[.085,.08,.1],glow:[.06,.07,.11],gnd:[.012,.013,.017],fog:.0014,exp:1.3,env:1,stars:1,night:1,cloud:.42}};var fd=`
uniform vec3 uFogA, uFogS, uSun; uniform float uFogD;
vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
`,Z2=`
varying vec3 vDir; uniform vec3 top,mid,hor,glow,gnd,sunC,ridgeC; uniform float stars,cloud,uTime,overcast,sunDisk;
${fd}
float h1(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n2(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
void main(){
  vec3 d=normalize(vDir); float y=d.y; float sd=max(dot(d,uSun),0.);
  vec3 c=mix(hor,mid,smoothstep(0.,.22,y)); c=mix(c,top,smoothstep(.12,.75,y));
  float low=exp(-max(y,0.)*5.);
  c+=glow*(pow(sd,8.)*.5*low+pow(sd,48.)*.45);
  if(stars>0.&&y>0.){ vec2 q=d.xz/(1.+y)*190.; vec2 id=floor(q); float r=h1(id); vec2 f=fract(q)-.5-(vec2(h1(id+3.1),h1(id+7.7))-.5)*.7; float st=smoothstep(.13,.0,length(f))*step(.93,r)*(.35+.65*h1(id+1.7)); c+=st*stars*vec3(.8,.88,1.)*smoothstep(.02,.35,y)*.75; }
  c+=sunC*sunDisk*smoothstep(.99955,.99995,sd);
  if(y>.005){ // \uBB49\uAC8C\uAD6C\uB984: \uC544\uB798\uB294 \uC5B4\uB461\uACE0 \uD574 \uCABD \uAC00\uC7A5\uC790\uB9AC\uB294 \uBC1D\uB2E4
    vec2 q=d.xz/(y+.10)*1.15; q+=uTime*.0016; float m=fb(q*.8+fb(q*.5)*.9); float den=smoothstep(1.-cloud,1.-cloud+.26,m+.07)*smoothstep(.012,.15,y);
    float m2=fb((q+uSun.xz*.22)*.8+fb(q*.5)*.9); float lit=clamp((m-m2)*3.2+.62,0.,1.);
    vec3 cc=mix(mid*.62+hor*.30,hor*1.02+sunC*.34,lit); cc+=glow*pow(sd,5.)*.6; c=mix(c,cc,den*.9); }
  c=mix(c,mix(hor*.88,mid*.75+hor*.16,smoothstep(0.,.8,y)),overcast);
  float az=atan(d.x,-d.z);
  for(int i=0;i<3;i++){ float fi=float(i); float a=az*(3.2+fi*2.1)+fi*17.3; float hgt=(fb(vec2(a,fi*3.1))*.120+.012)*(1.-fi*.27);
    float edge=smoothstep(hgt+.0016,hgt-.0016,y)*step(-.02,y); vec3 rc=mix(ridgeC,fogColor(d),.80-fi*.2); c=mix(c,rc,edge); }
  c=mix(c,fogColor(d),smoothstep(.05,-.004,y)*.85);
  if(y<0.) c=mix(fogColor(d),gnd,smoothstep(0.,-.35,y));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,J2=new F,K2=new F,j2=new F,Vl=class{constructor(t){this.renderer=t;let e=()=>({value:new Tt});this.u={top:e(),mid:e(),hor:e(),glow:e(),gnd:e(),sunC:e(),ridgeC:e(),stars:{value:0},cloud:{value:.5},overcast:{value:0},sunDisk:{value:1},uTime:ae.uTime,uFogA:ae.uFogA,uFogS:ae.uFogS,uSun:ae.uSun,uFogD:ae.uFogD},this.mat=new Re({uniforms:this.u,side:$e,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vDir; void main(){ vDir=position; gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:Z2}),this.mesh=new ee(new An(10,32,24),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.sun=new lo(16777215,3),this.sun.castShadow=!0,this.hemi=new ao(16777215,4478276,.4),this.pm=new gr(t),this.env=null}shadow(t,e){let n=this.sun.shadow;n.mapSize.x!==t&&(n.mapSize.set(t,t),n.map&&(n.map.dispose(),n.map=null));let i=n.camera;i.left=i.bottom=-e,i.right=i.top=e,i.near=1,i.far=330,n.bias=-5e-4,n.normalBias=.05,n.radius=2,i.updateProjectionMatrix()}set(t,e,n){let i=Y2[t],r=this.u,o=e&&n==="winter",a=e?o?.84:.92:0;this.t=i,this.over=a;let c=(h,u)=>h.value.setRGB(u[0],u[1],u[2]);if(c(r.top,i.top),c(r.mid,i.mid),c(r.hor,i.hor),c(r.glow,i.glow),c(r.gnd,i.gnd),c(r.sunC,i.sunC),a){let h=(d,f)=>{let p=d.value,v=p.r*.3+p.g*.5+p.b*.2;p.lerp(new Tt(v*.94,v*.99,v*1.05),.75).multiplyScalar(f)},u=o?.88:.64;h(r.top,u*1.4),h(r.mid,u),h(r.hor,u),r.glow.value.multiplyScalar(.12),h(r.gnd,.9)}n==="winter"&&!a&&t==="day"&&(r.top.value.multiplyScalar(.95),r.hor.value.lerp(new Tt(.86,.88,.92),.4)),r.stars.value=i.stars*(1-a),r.cloud.value=a?.75:n==="autumn"?i.cloud-.08:i.cloud,r.overcast.value=a,r.ridgeC.value.copy(r.mid.value).multiplyScalar(.34),r.sunDisk.value=a?0:t==="night"?3:24,ae.uSun.value.set(...i.sun).normalize(),ae.uFogA.value.copy(r.hor.value).lerp(r.mid.value,.34),ae.uFogS.value.copy(ae.uFogA.value).lerp(r.glow.value,a?0:.55),t==="day"&&!a&&ae.uFogS.value.copy(ae.uFogA.value).multiplyScalar(1.12),ae.uFogD.value=i.fog*(o?2.7:e?2:1),ae.uWet.value=e&&!o?1:0,ae.uSnowy.value=n==="winter"?o?1:.55:0,ae.uNight.value=i.night,ae.uCloud.value=a?0:1,this.sunI=i.sunI*(1-a*.94),this.sun.color.setRGB(...i.sunC),this.sun.intensity=this.sunI,this.sun.castShadow=this.sunI>.4;{let h=this.hemi.color.copy(r.mid.value).lerp(r.hor.value,.45),u=h.r*.3+h.g*.55+h.b*.15;h.lerp(new Tt(u*1.03,u,u*.95),t==="night"?.2:.65)}this.hemi.groundColor.copy(r.gnd.value),this.hemi.intensity=t==="night"?1.5:.8,this.night=Math.max(i.night,a*.4),ae.uGlow.value=At(.28,1.5,this.night);let l=t==="night"?1:this.night>.3?.42:0;ae.uLamp.value.set(l*34,l*15,l),this.exposure=i.exp*(a?1.12:1),this.bakeEnv(i.env)}bakeEnv(t){let e=new mi,n=this.mesh.clone();e.add(n);let i=this.u.sunDisk.value;this.u.sunDisk.value=Math.min(i,6);let r=this.env;this.env=this.pm.fromScene(e,.012,.1,100),this.u.sunDisk.value=i,r&&r.dispose(),this.envI=t}follow(t,e=t){this.mesh.position.copy(t);let n=ae.uSun.value;if(this.sun.castShadow){let i=this.sun.shadow.camera,r=(i.right-i.left)/this.sun.shadow.mapSize.x,o=J2.set(0,1,0).cross(n).normalize(),a=K2.crossVectors(n,o),c=Math.round(e.dot(o)/r)*r,l=Math.round(e.dot(a)/r)*r,h=e.dot(n);e=j2.set(0,0,0).addScaledVector(o,c).addScaledVector(a,l).addScaledVector(n,h)}this.sun.position.set(e.x+n.x*150,e.y+n.y*150,e.z+n.z*150),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld()}},kh=`
float nh(vec2 p){ p=fract(p*vec2(233.34,851.73)); p+=dot(p,p+23.45); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(nh(i),nh(i+vec2(1,0)),f.x),mix(nh(i+vec2(0,1)),nh(i+vec2(1,1)),f.x),f.y); }`;function Ie(s,t={}){return s.fog=!1,s.forceSinglePass=!0,s.onBeforeCompile=e=>{for(let r in ae)e.uniforms[r]=ae[r];t.uniforms&&Object.assign(e.uniforms,t.uniforms);let n=[];t.rd&&n.push("#define RD"),t.noHL&&n.push("#define NOHL"),t.inside&&n.push("#define INSIDE"),t.define&&n.push(t.define);let i=n.join(`
`)+`
`;e.vertexShader=i+e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vWn; varying vec4 vRd;
#ifdef RD
attribute vec4 aRd;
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
${t.vEnd||""}
}`),e.fragmentShader=i+e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vWn; varying vec4 vRd;
uniform float uTime,uWet,uSnowy,uHL,uNight,uGlow,uCloud; uniform vec3 uLamp,uLampC,uHLp,uHLf,uHLr; uniform vec2 uTun;
${fd}${kh}
float gRough=1.,gMetal=0.; vec3 gEm=vec3(0.);
vec3 headLight(vec3 n,vec3 alb){ if(uHL<=0.) return vec3(0.); vec3 q=vWp-uHLp; float f=dot(q,uHLf); if(f<.3) return vec3(0.); float r=dot(q,uHLr)/f,e=q.y/f-uHLf.y; float d2=dot(q,q);
  float h=(exp(-r*r*5.)*.55+exp(-r*r*40.)*1.1)*(exp(-max(e,0.)*max(e,0.)*60.)*.8+.12)*exp(-max(-e,0.)*max(-e,0.)*5.); float nl=max(dot(n,-normalize(q)),0.); return vec3(1.,.95,.86)*uHL*h*900./(d2+140.)*(nl*.8+.2*sqrt(nl))*alb; }
vec3 lampField(vec3 n,vec3 alb){ if(uLamp.z<=0.) return vec3(0.); vec3 s=vec3(0.); float up=.35+.65*max(n.y,0.);
  float k=vRd.y/32.; for(int i=0;i<2;i++){ float ls=(floor(k)+float(i)+.0)*32.; vec3 L=vec3(-5.4-vRd.x,8.6-vRd.z,ls-vRd.y); float d2=dot(L,L); s+=uLampC*max(dot(n,vec3(0.,1.,0.))*.6+.4,0.)*uLamp.x/(d2+14.)*step(0.,L.y+.4)*(vRd.x>7.&&vRd.z>4.8?.35:1.); }
  if(vRd.z<4.9&&vRd.x>2.){ float q=abs(fract(vRd.y/12.)-.5)*12.; float dx=vRd.x-12.; s+=vec3(1.,.82,.6)*uLamp.y*up/(q*q+dx*dx*.8+(4.7-vRd.z)*(4.7-vRd.z)+5.); }
  return s*alb; }
${t.fHead||""}`).replace("#include <color_fragment>",`#include <color_fragment>
gRough=roughness; gMetal=metalness;
${t.frag||""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=gRough;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=gMetal;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${t.normal||""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=gEm;`).replace("#include <opaque_fragment>",`
vec3 gN=normalize(vWn),gV=normalize(cameraPosition-vWp),gA=diffuseColor.rgb;
#ifdef RD
{ float inT=smoothstep(uTun.x,uTun.x+9.,vRd.y)*smoothstep(uTun.y,uTun.y-9.,vRd.y); inT*=${t.tunAll?"1.":"step(vRd.z,13.6)*step(abs(vRd.x-2.6),18.)"}; 
  if(inT>0.){ float q=abs(fract(vRd.y/9.)-.5)*9.; vec3 tl=vec3(1.,.80,.55)*(.17+1.5/(q*q*.35+7.)); vec3 dark=gA*tl+totalEmissiveRadiance; outgoingLight=mix(outgoingLight,dark,inT); } 
  outgoingLight+=lampField(gN,gA)*(1.-inT); }
#endif
#ifndef NOHL
outgoingLight+=headLight(gN,gA);
#endif
${t.out||""}
#ifndef INSIDE
{ float fd=length(cameraPosition-vWp); float ff=1.-exp(-pow(fd*uFogD,1.35)); outgoingLight=mix(outgoingLight,fogColor(vWp-cameraPosition),ff); }
#endif
#include <opaque_fragment>`),s.userData.shader=e},s.customProgramCacheKey=()=>t.key||JSON.stringify(Object.keys(t))+(t.frag||"").length,s}var xo="float csh=mix(1.,smoothstep(.30,.62,ns(vWp.xz*.0055+uTime*.004)*.65+ns(vWp.xz*.017-uTime*.006)*.35)*.55+.45,uCloud*(1.-uNight));";var vo={A:{id:"A",name:"\uC0B0\uB0B4IC \u2194 \uC138\uC885 \uB9E5\uB3C4\uB0A0\uB4DC DT\uC810",km:58.6,len:6220.572490660107,ds:4.00036816119621,pts:[-105.1,224.5,-102.6,221.4,-100,218.4,-97.4,215.3,-94.8,212.3,-92.3,209.2,-89.7,206.1,-87.1,203.1,-84.6,200,-82,196.9,-79.4,193.9,-76.8,190.8,-74.3,187.7,-71.7,184.7,-69.1,181.6,-66.6,178.5,-64,175.5,-61.4,172.4,-58.8,169.3,-56.3,166.3,-53.7,163.2,-51.1,160.2,-48.6,157.1,-46,154,-43.4,151,-40.8,147.9,-38.3,144.8,-35.7,141.8,-33.1,138.7,-30.6,135.6,-28,132.6,-25.4,129.5,-22.8,126.4,-20.3,123.4,-17.7,120.3,-15.1,117.3,-12.6,114.2,-10,111.1,-7.4,108.1,-4.9,105,-2.3,101.9,.3,98.9,2.9,95.8,5.4,92.7,8,89.7,10.6,86.6,13.2,83.5,15.7,80.5,18.3,77.4,20.9,74.4,23.5,71.3,26.1,68.3,28.6,65.2,31.2,62.2,33.8,59.1,36.4,56,39,53,41.5,49.9,44.1,46.9,46.7,43.8,49.3,40.7,51.8,37.7,54.4,34.6,57,31.5,59.6,28.5,62.1,25.4,64.7,22.3,67.3,19.3,69.8,16.2,72.4,13.1,74.9,10.1,77.5,7,80.1,3.9,82.6,.8,85.2,-2.3,87.7,-5.3,90.3,-8.4,92.8,-11.5,95.3,-14.6,97.9,-17.7,100.4,-20.8,103,-23.9,105.5,-27,108,-30.1,110.6,-33.2,113.1,-36.3,115.6,-39.4,118.1,-42.5,120.7,-45.6,123.2,-48.7,125.7,-51.8,128.2,-54.9,130.7,-58.1,133.1,-61.3,135.4,-64.5,137.5,-67.9,139.5,-71.4,141.3,-75,142.9,-78.6,144.4,-82.3,145.8,-86.1,147.2,-89.8,148.6,-93.6,150,-97.3,151.4,-101.1,152.8,-104.8,154.2,-108.6,155.5,-112.3,156.9,-116.1,158.3,-119.8,159.7,-123.6,161.1,-127.3,162.5,-131.1,164,-134.8,165.4,-138.5,166.8,-142.3,168.2,-146,169.7,-149.8,171.1,-153.5,172.5,-157.2,174,-160.9,175.4,-164.7,176.9,-168.4,178.4,-172.1,179.8,-175.8,181.3,-179.6,182.8,-183.3,184.3,-187,185.8,-190.7,187.3,-194.4,188.8,-198.1,190.3,-201.8,191.8,-205.5,193.3,-209.2,194.9,-212.9,196.5,-216.6,198.2,-220.2,200,-223.7,202.1,-227.2,204.5,-230.4,207.1,-233.4,209.9,-236.2,213,-238.8,216.2,-241.2,219.4,-243.6,222.7,-245.9,226,-248.2,229.3,-250.4,232.6,-252.7,235.9,-254.9,239.2,-257.1,242.6,-259.3,245.9,-261.5,249.3,-263.7,252.6,-265.9,256,-268,259.4,-270.2,262.8,-272.3,266.1,-274.4,269.5,-276.5,272.9,-278.6,276.4,-280.7,279.8,-282.8,283.2,-284.9,286.6,-286.9,290.1,-288.9,293.6,-290.9,297.2,-292.7,300.8,-294.2,304.6,-295.5,308.5,-296.5,312.5,-297.1,316.4,-297.5,320.4,-297.6,324.4,-297.6,328.4,-297.6,332.4,-297.5,336.4,-297.4,340.4,-297.2,344.4,-297.1,348.4,-297,352.4,-296.8,356.4,-296.7,360.4,-296.5,364.4,-296.4,368.4,-296.2,372.4,-296,376.4,-295.8,380.4,-295.6,384.4,-295.3,388.4,-295.1,392.4,-294.8,396.4,-294.6,400.4,-294.3,404.4,-294,408.3,-293.7,412.3,-293.4,416.3,-293.1,420.3,-292.7,424.3,-292.4,428.3,-292,432.3,-291.6,436.2,-291.3,440.2,-290.9,444.2,-290.4,448.2,-290,452.2,-289.6,456.1,-289.1,460.1,-288.7,464.1,-288.2,468,-287.7,472,-287.2,476,-286.7,480,-286.2,483.9,-285.7,487.9,-285.2,491.9,-284.6,495.8,-284.1,499.8,-283.5,503.7,-283,507.7,-282.4,511.7,-281.8,515.6,-281.3,519.6,-280.7,523.5,-280.1,527.5,-279.5,531.4,-278.9,535.4,-278.2,539.3,-277.5,543.2,-276.7,547.1,-275.7,550.9,-274.5,554.7,-273.1,558.3,-271.5,561.9,-269.7,565.5,-267.9,569,-266,572.5,-264,576,-262.1,579.5,-260.1,582.9,-258.1,586.4,-256.2,589.9,-254.2,593.4,-252.3,596.9,-250.3,600.4,-248.3,603.9,-246.4,607.4,-244.4,610.8,-242.5,614.3,-240.5,617.8,-238.5,621.3,-236.6,624.8,-234.6,628.3,-232.7,631.9,-230.9,635.5,-229.3,639.3,-227.8,643.1,-226.6,647,-225.8,650.9,-225.2,654.9,-224.9,658.9,-224.7,662.9,-224.6,666.9,-224.7,670.9,-224.8,674.9,-224.9,678.9,-225.1,682.9,-225.4,686.9,-225.7,690.9,-226.1,694.8,-226.6,698.8,-227.2,702.7,-227.8,706.7,-228.6,710.6,-229.6,714.4,-230.6,718.2,-231.8,722,-233.1,725.7,-234.6,729.4,-236.2,733,-238,736.4,-240,739.8,-242.1,743.1,-244.4,746.3,-246.9,749.3,-249.5,752.2,-252.2,755,-255.1,757.6,-258.1,760.1,-261.2,762.5,-264.5,764.7,-267.8,766.8,-271.2,768.8,-274.7,770.6,-278.2,772.4,-281.8,774.1,-285.4,775.6,-289.1,777.1,-292.8,778.6,-296.6,779.9,-300.3,781.2,-304.1,782.5,-307.9,783.7,-311.7,784.9,-315.5,786,-319.4,787.2,-323.2,788.3,-327,789.4,-330.9,790.5,-334.7,791.7,-338.6,792.8,-342.4,793.9,-346.2,795.1,-350.1,796.3,-353.9,797.5,-357.7,798.8,-361.5,800.3,-365.2,801.8,-368.9,803.5,-372.5,805.4,-376.1,807.4,-379.5,809.6,-382.8,812.1,-386,814.8,-388.9,817.7,-391.7,820.8,-394.2,824.1,-396.4,827.6,-398.3,831.3,-399.9,835.1,-401.2,839,-402.2,842.9,-402.8,846.9,-403.1,850.9,-403,854.9,-402.6,858.8,-401.9,862.7,-400.9,866.5,-399.6,870.2,-398.1,873.8,-396.4,877.3,-394.5,880.7,-392.5,884.1,-390.3,887.4,-388,890.6,-385.7,893.8,-383.2,896.9,-380.7,900,-378.1,903,-375.6,906.1,-373,909.1,-370.3,912.1,-367.7,915.1,-365,918.1,-362.4,921,-359.7,924,-357,926.9,-354.2,929.8,-351.5,932.7,-348.7,935.6,-346,938.5,-343.2,941.4,-340.4,944.2,-337.6,947.1,-334.8,950,-332,952.8,-329.2,955.7,-326.4,958.5,-323.6,961.4,-320.8,964.3,-318.1,967.2,-315.3,970.1,-312.6,973,-309.8,975.9,-307.1,978.8,-304.3,981.7,-301.5,984.5,-298.7,987.3,-295.9,990.1,-293,992.9,-290.2,995.7,-287.3,998.5,-284.4,1001.3,-281.6,1004.1,-278.7,1006.9,-275.8,1009.7,-273,1012.4,-270.1,1015.2,-267.2,1018,-264.3,1020.8,-261.4,1023.5,-258.5,1026.3,-255.7,1029,-252.8,1031.8,-249.9,1034.6,-247,1037.3,-244,1040,-241.1,1042.8,-238.2,1045.5,-235.3,1048.3,-232.4,1051,-229.5,1053.7,-226.5,1056.4,-223.6,1059.2,-220.7,1061.9,-217.7,1064.6,-214.8,1067.3,-211.8,1070,-208.9,1072.7,-206,1075.4,-203,1078.1,-200.1,1080.8,-197.1,1083.5,-194.2,1086.2,-191.2,1088.9,-188.2,1091.6,-185.3,1094.3,-182.3,1097,-179.4,1099.7,-176.4,1102.4,-173.4,1105.1,-170.5,1107.7,-167.5,1110.4,-164.6,1113.1,-161.6,1115.8,-158.6,1118.5,-155.7,1121.2,-152.7,1123.9,-149.7,1126.6,-146.8,1129.3,-143.8,1131.9,-140.9,1134.6,-137.9,1137.3,-134.9,1140,-132,1142.7,-129,1145.4,-126.1,1148.1,-123.1,1150.8,-120.1,1153.5,-117.2,1156.2,-114.2,1158.9,-111.3,1161.6,-108.3,1164.3,-105.4,1167,-102.4,1169.7,-99.5,1172.4,-96.5,1175.1,-93.6,1177.8,-90.6,1180.5,-87.7,1183.2,-84.7,1185.9,-81.8,1188.6,-78.8,1191.3,-75.9,1194,-73,1196.7,-70,1199.5,-67.1,1202.2,-64.2,1204.9,-61.2,1207.6,-58.3,1210.4,-55.4,1213.1,-52.4,1215.8,-49.5,1218.5,-46.6,1221.3,-43.7,1224,-40.8,1226.8,-37.8,1229.5,-34.9,1232.2,-32,1235,-29.1,1237.7,-26.2,1240.5,-23.3,1243.2,-20.4,1246,-17.5,1248.8,-14.6,1251.5,-11.7,1254.3,-8.8,1257,-5.9,1259.8,-3,1262.6,-.1,1265.3,2.7,1268.1,5.6,1270.9,8.5,1273.7,11.4,1276.5,14.2,1279.3,17.1,1282,20,1284.8,22.8,1287.6,25.7,1290.4,28.6,1293.2,31.4,1296,34.3,1298.8,37.1,1301.7,40,1304.5,42.8,1307.3,45.7,1310.1,48.5,1312.9,51.3,1315.8,54.2,1318.6,57,1321.4,59.8,1324.3,62.6,1327.1,65.4,1330,68.3,1332.8,71.1,1335.7,73.9,1338.5,76.7,1341.4,79.5,1344.2,82.3,1347.1,85,1350,87.8,1352.8,90.6,1355.7,93.4,1358.6,96.2,1361.5,98.9,1364.4,101.7,1367.3,104.5,1370.2,107.2,1373.1,110,1376,112.7,1378.9,115.5,1381.8,118.2,1384.7,120.9,1387.7,123.7,1390.6,126.4,1393.5,129.1,1396.4,131.8,1399.4,134.6,1402.3,137.3,1405.3,140,1408.2,142.7,1411.2,145.3,1414.2,148,1417.1,150.7,1420.1,153.4,1423.1,156.1,1426.1,158.7,1429.1,161.4,1432.1,164,1435.1,166.7,1438.1,169.3,1441.1,172,1444.1,174.6,1447.1,177.2,1450.1,179.8,1453.2,182.4,1456.2,185,1459.2,187.6,1462.3,190.2,1465.4,192.8,1468.4,195.4,1471.5,197.9,1474.6,200.5,1477.6,203.1,1480.7,205.6,1483.8,208.1,1486.9,210.7,1490,213.2,1493.1,215.7,1496.2,218.2,1499.4,220.7,1502.5,223.2,1505.6,225.7,1508.8,228.2,1511.9,230.6,1515.1,233.1,1518.2,235.5,1521.4,238,1524.6,240.4,1527.8,242.8,1531,245.2,1534.2,247.6,1537.4,250,1540.6,252.4,1543.8,254.8,1547,257.1,1550.3,259.5,1553.5,261.8,1556.8,264.2,1560,266.5,1563.3,268.8,1566.6,271.1,1569.9,273.3,1573.2,275.6,1576.5,277.8,1579.8,280.1,1583.1,282.3,1586.5,284.5,1589.8,286.7,1593.2,288.9,1596.5,291.1,1599.9,293.2,1603.3,295.4,1606.7,297.5,1610.1,299.6,1613.5,301.7,1616.9,303.8,1620.3,305.8,1623.8,307.9,1627.2,309.9,1630.7,311.9,1634.2,313.9,1637.6,315.8,1641.1,317.8,1644.6,319.7,1648.2,321.6,1651.7,323.5,1655.2,325.4,1658.8,327.2,1662.3,329,1665.9,330.8,1669.5,332.6,1673.1,334.4,1676.7,336.1,1680.3,337.8,1683.9,339.5,1687.6,341.1,1691.2,342.8,1694.9,344.4,1698.6,346,1702.3,347.5,1706,349,1709.7,350.6,1713.4,352,1717.1,353.5,1720.8,354.9,1724.6,356.3,1728.4,357.6,1732.1,359,1735.9,360.3,1739.7,361.6,1743.5,362.8,1747.3,364,1751.1,365.2,1755,366.4,1758.8,367.5,1762.6,368.6,1766.5,369.7,1770.4,370.8,1774.2,371.8,1778.1,372.8,1782,373.7,1785.9,374.7,1789.8,375.6,1793.7,376.4,1797.6,377.3,1801.5,378.1,1805.4,378.9,1809.3,379.6,1813.3,380.4,1817.2,381.1,1821.2,381.8,1825.1,382.4,1829.1,383.1,1833,383.7,1837,384.2,1840.9,384.8,1844.9,385.3,1848.9,385.8,1852.8,386.3,1856.8,386.7,1860.8,387.1,1864.8,387.5,1868.8,387.9,1872.7,388.3,1876.7,388.6,1880.7,388.9,1884.7,389.2,1888.7,389.4,1892.7,389.7,1896.7,389.9,1900.7,390.1,1904.7,390.2,1908.7,390.4,1912.7,390.5,1916.7,390.6,1920.7,390.7,1924.7,390.8,1928.7,390.8,1932.7,390.8,1936.7,390.8,1940.7,390.8,1944.7,390.8,1948.7,390.7,1952.7,390.6,1956.7,390.5,1960.7,390.4,1964.7,390.3,1968.7,390.1,1972.7,390,1976.7,389.8,1980.7,389.6,1984.6,389.3,1988.6,389.1,1992.6,388.8,1996.6,388.5,2000.6,388.2,2004.6,387.9,2008.6,387.6,2012.6,387.3,2016.6,386.9,2020.5,386.5,2024.5,386.1,2028.5,385.7,2032.5,385.3,2036.5,384.9,2040.4,384.4,2044.4,383.9,2048.4,383.5,2052.3,383,2056.3,382.5,2060.3,381.9,2064.2,381.4,2068.2,380.8,2072.2,380.3,2076.1,379.7,2080.1,379.1,2084,378.5,2088,377.9,2091.9,377.2,2095.9,376.6,2099.8,375.9,2103.8,375.2,2107.7,374.6,2111.6,373.9,2115.6,373.2,2119.5,372.4,2123.5,371.7,2127.4,371,2131.3,370.2,2135.2,369.4,2139.2,368.7,2143.1,367.9,2147,367.1,2150.9,366.3,2154.8,365.5,2158.8,364.6,2162.7,363.8,2166.6,362.9,2170.5,362.1,2174.4,361.2,2178.3,360.3,2182.2,359.4,2186.1,358.5,2190,357.6,2193.9,356.7,2197.8,355.8,2201.7,354.9,2205.5,353.9,2209.4,353,2213.3,352,2217.2,351,2221.1,350.1,2225,349.1,2228.8,348.1,2232.7,347.1,2236.6,346.1,2240.4,345,2244.3,344,2248.2,343,2252,341.9,2255.9,340.9,2259.8,339.8,2263.6,338.8,2267.5,337.7,2271.3,336.6,2275.2,335.5,2279,334.5,2282.9,333.4,2286.7,332.2,2290.6,331.1,2294.4,330,2298.2,328.9,2302.1,327.8,2305.9,326.6,2309.7,325.5,2313.6,324.3,2317.4,323.2,2321.2,322,2325.1,320.9,2328.9,319.7,2332.7,318.5,2336.5,317.3,2340.3,316.1,2344.2,315,2348,313.8,2351.8,312.6,2355.6,311.3,2359.4,310.1,2363.2,308.9,2367,307.7,2370.8,306.5,2374.7,305.2,2378.5,304,2382.3,302.8,2386.1,301.5,2389.9,300.3,2393.7,299,2397.5,297.7,2401.3,296.5,2405.1,295.2,2408.8,293.9,2412.6,292.7,2416.4,291.4,2420.2,290.1,2424,288.8,2427.8,287.5,2431.6,286.3,2435.4,285,2439.1,283.7,2442.9,282.4,2446.7,281.1,2450.5,279.7,2454.3,278.4,2458.1,277.1,2461.8,275.8,2465.6,274.5,2469.4,273.2,2473.2,271.8,2476.9,270.5,2480.7,269.2,2484.5,267.9,2488.2,266.5,2492,265.2,2495.8,263.8,2499.6,262.5,2503.3,261.2,2507.1,259.8,2510.9,258.5,2514.6,257.1,2518.4,255.8,2522.2,254.4,2525.9,253.1,2529.7,251.7,2533.4,250.3,2537.2,249,2541,247.6,2544.7,246.3,2548.5,244.9,2552.3,243.5,2556,242.2,2559.8,240.8,2563.5,239.4,2567.3,238.1,2571.1,236.7,2574.8,235.3,2578.6,234,2582.3,232.6,2586.1,231.2,2589.8,229.8,2593.6,228.5,2597.4,227.1,2601.1,225.7,2604.9,224.4,2608.6,223,2612.4,221.6,2616.1,220.2,2619.9,218.8,2623.6,217.5,2627.4,216.1,2631.2,214.7,2634.9,213.3,2638.7,211.9,2642.4,210.6,2646.2,209.2,2649.9,207.8,2653.7,206.4,2657.4,205,2661.2,203.6,2664.9,202.2,2668.7,200.8,2672.4,199.4,2676.2,198,2679.9,196.6,2683.7,195.2,2687.4,193.8,2691.1,192.4,2694.9,190.9,2698.6,189.5,2702.3,188.1,2706.1,186.6,2709.8,185.2,2713.5,183.7,2717.2,182.2,2721,180.7,2724.7,179.3,2728.4,177.7,2732.1,176.2,2735.8,174.7,2739.5,173.2,2743.2,171.6,2746.8,170,2750.5,168.5,2754.2,166.9,2757.8,165.3,2761.5,163.6,2765.1,162,2768.8,160.3,2772.4,158.6,2776,156.9,2779.6,155.2,2783.2,153.5,2786.8,151.7,2790.4,149.9,2794,148.1,2797.5,146.3,2801.1,144.5,2804.6,142.6,2808.2,140.7,2811.7,138.8,2815.2,136.9,2818.7,135,2822.2,133,2825.7,131,2829.1,129,2832.6,127,2836,124.9,2839.4,122.9,2842.9,120.8,2846.3,118.7,2849.7,116.6,2853,114.4,2856.4,112.3,2859.8,110.1,2863.1,107.9,2866.4,105.7,2869.8,103.5,2873.1,101.3,2876.4,99,2879.7,96.7,2883,94.4,2886.2,92.1,2889.5,89.8,2892.7,87.5,2896,85.1,2899.2,82.8,2902.4,80.4,2905.6,78,2908.8,75.6,2912,73.2,2915.2,70.8,2918.4,68.3,2921.5,65.9,2924.7,63.4,2927.8,61,2931,58.5,2934.1,56,2937.2,53.5,2940.3,51,2943.5,48.4,2946.6,45.9,2949.6,43.4,2952.7,40.8,2955.8,38.3,2958.9,35.7,2961.9,33.1,2965,30.6,2968,28,2971.1,25.4,2974.1,22.8,2977.2,20.2,2980.2,17.5,2983.2,14.9,2986.2,12.3,2989.2,9.7,2992.2,7,2995.2,4.4,2998.2,1.7,3001.2,-.9,3004.2,-3.6,3007.2,-6.3,3010.2,-8.9,3013.1,-11.6,3016.1,-14.3,3019.1,-17,3022,-19.7,3025,-22.4,3027.9,-25.1,3030.9,-27.8,3033.8,-30.5,3036.8,-33.2,3039.7,-35.9,3042.7,-38.6,3045.6,-41.3,3048.5,-44,3051.5,-46.8,3054.4,-49.5,3057.3,-52.2,3060.2,-55,3063.2,-57.7,3066.1,-60.4,3069,-63.2,3071.9,-65.9,3074.8,-68.6,3077.7,-71.4,3080.7,-74.1,3083.6,-76.9,3086.5,-79.6,3089.4,-82.4,3092.3,-85.1,3095.2,-87.9,3098.1,-90.6,3101,-93.4,3103.9,-96.1,3106.8,-98.9,3109.7,-101.6,3112.6,-104.4,3115.5,-107.1,3118.4,-109.9,3121.3,-112.6,3124.2,-115.4,3127.1,-118.1,3130.1,-120.9,3133,-123.6,3135.9,-126.4,3138.8,-129.1,3141.7,-131.8,3144.6,-134.6,3147.5,-137.3,3150.4,-140.1,3153.3,-142.8,3156.3,-145.5,3159.2,-148.3,3162.1,-151,3165,-153.7,3168,-156.5,3170.9,-159.2,3173.8,-161.9,3176.8,-164.6,3179.7,-167.3,3182.6,-170.1,3185.6,-172.8,3188.5,-175.5,3191.5,-178.2,3194.4,-180.9,3197.4,-183.6,3200.4,-186.2,3203.3,-188.9,3206.3,-191.6,3209.3,-194.3,3212.2,-197,3215.2,-199.6,3218.2,-202.3,3221.2,-204.9,3224.2,-207.6,3227.2,-210.2,3230.2,-212.9,3233.2,-215.5,3236.2,-218.1,3239.3,-220.7,3242.3,-223.4,3245.3,-226,3248.4,-228.6,3251.4,-231.2,3254.5,-233.7,3257.5,-236.3,3260.6,-238.9,3263.7,-241.4,3266.8,-244,3269.9,-246.5,3273,-249,3276.1,-251.6,3279.2,-254.1,3282.3,-256.6,3285.4,-259.1,3288.6,-261.5,3291.7,-264,3294.9,-266.5,3298.1,-268.9,3301.2,-271.3,3304.4,-273.7,3307.6,-276.1,3310.8,-278.5,3314.1,-280.9,3317.3,-283.3,3320.5,-285.6,3323.8,-287.9,3327,-290.3,3330.3,-292.6,3333.6,-294.8,3336.9,-297.1,3340.2,-299.3,3343.5,-301.6,3346.9,-303.8,3350.2,-306,3353.6,-308.1,3357,-310.3,3360.3,-312.4,3363.8,-314.5,3367.2,-316.6,3370.6,-318.6,3374.1,-320.7,3377.5,-322.7,3381,-324.6,3384.5,-326.6,3388,-328.5,3391.5,-330.4,3395.1,-332.3,3398.6,-334.1,3402.2,-335.9,3405.8,-337.7,3409.4,-339.4,3413,-341.1,3416.7,-342.7,3420.3,-344.4,3424,-345.9,3427.7,-347.5,3431.4,-349,3435.1,-350.4,3438.8,-351.9,3442.6,-353.2,3446.4,-354.6,3450.2,-355.8,3454,-357.1,3457.8,-358.3,3461.6,-359.4,3465.5,-360.5,3469.4,-361.5,3473.2,-362.5,3477.1,-363.4,3481,-364.2,3485,-365,3488.9,-365.8,3492.8,-366.4,3496.8,-367,3500.8,-367.6,3504.7,-368,3508.7,-368.5,3512.7,-368.8,3516.7,-369.1,3520.7,-369.3,3524.7,-369.4,3528.7,-369.5,3532.7,-369.4,3536.7,-369.4,3540.7,-369.2,3544.7,-369,3548.7,-368.7,3552.6,-368.3,3556.6,-367.8,3560.6,-367.3,3564.5,-366.7,3568.5,-366,3572.4,-365.2,3576.3,-364.4,3580.2,-363.5,3584.1,-362.5,3587.9,-361.5,3591.8,-360.3,3595.6,-359.2,3599.4,-357.9,3603.2,-356.6,3606.9,-355.2,3610.7,-353.8,3614.4,-352.3,3618.1,-350.7,3621.7,-349.1,3625.4,-347.5,3629,-345.8,3632.6,-344,3636.2,-342.2,3639.7,-340.4,3643.3,-338.5,3646.8,-336.6,3650.3,-334.6,3653.7,-332.7,3657.2,-330.7,3660.6,-328.6,3664.1,-326.6,3667.5,-324.5,3670.9,-322.4,3674.3,-320.3,3677.7,-318.1,3681,-315.9,3684.2,-313.5,3687.4,-311.1,3690.4,-308.5,3693.3,-305.7,3696,-302.8,3698.6,-299.7,3701.2,-296.6,3703.6,-293.5,3706.1,-290.3,3708.4,-287.1,3710.8,-283.9,3713.2,-280.7,3715.5,-277.4,3717.8,-274.1,3720.1,-270.8,3722.4,-267.5,3724.6,-264.2,3726.8,-260.9,3728.9,-257.5,3731,-254.1,3733,-250.6,3735,-247.2,3737,-243.7,3738.8,-240.1,3740.6,-236.6,3742.4,-232.9,3744,-229.3,3745.6,-225.6,3747.1,-221.9,3748.5,-218.2,3749.7,-214.4,3750.9,-210.5,3752,-206.7,3752.9,-202.8,3753.7,-198.9,3754.4,-194.9,3754.9,-191,3755.2,-187,3755.4,-183,3755.4,-179,3755.2,-175,3754.9,-171,3754.4,-167,3753.7,-163.1,3752.8,-159.2,3751.7,-155.4,3750.4,-151.6,3748.9,-147.8,3747.3,-144.2,3745.5,-140.6,3743.5,-137.1,3741.4,-133.7,3739.2,-130.4,3736.8,-127.2,3734.2,-124.1,3731.6,-121.1,3728.8,-118.2,3726,-115.4,3723.1,-112.7,3720,-110.1,3716.9,-107.5,3713.8,-105.1,3710.6,-102.7,3707.3,-100.4,3703.9,-98.2,3700.6,-96.1,3697.1,-94,3693.7,-92,3690.2,-90,3686.7,-88.1,3683.1,-86.3,3679.6,-84.5,3676,-82.7,3672.4,-81,3668.7,-79.3,3665.1,-77.6,3661.5,-76,3657.8,-74.3,3654.1,-72.7,3650.5,-71.1,3646.8,-69.6,3643.1,-68,3639.4,-66.4,3635.8,-64.8,3632.1,-63.2,3628.4,-61.7,3624.8,-60,3621.1,-58.4,3617.5,-56.8,3613.8,-55.1,3610.2,-53.4,3606.6,-51.7,3603,-49.9,3599.5,-48.1,3595.9,-46.2,3592.4,-44.2,3589.1,-42,3585.9,-39.7,3582.8,-37.1,3579.9,-34.3,3577.2,-31.4,3574.7,-28.3,3572.4,-25,3570.4,-21.6,3568.6,-18,3567.2,-14.2,3566.1,-10.4,3565.3,-6.5,3564.9,-2.5,3564.8,1.5,3565.1,5.5,3565.7,9.4,3566.7,13.3,3568,17.1,3569.6,20.8,3571.6,24.2,3573.8,27.5,3576.3,30.6,3579.1,33.5,3582.2,36.1,3585.4,38.4,3588.9,40.5,3592.5,42.2,3596.2,43.7,3600,44.8,3603.9,45.7,3607.9,46.1,3611.9,46.3,3615.9,46.1,3619.9,45.7,3623.8,45.1,3627.8,44.3,3631.7,43.4,3635.5,42.4,3639.4,41.3,3643.2,40.1,3647,38.8,3650.7,37.4,3654.4,35.9,3658.1,34.3,3661.7,32.6,3665.3,30.9,3668.9,29.1,3672.5,27.3,3676,25.3,3679.4,23.4,3682.9,21.3,3686.3,19.3,3689.7,17.1,3693.1,15,3696.4,12.8,3699.7,10.5,3703,8.2,3706.2,5.9,3709.5,3.5,3712.7,1.1,3715.8,-1.3,3719,-3.8,3722.1,-6.3,3725.2,-8.8,3728.3,-11.3,3731.4,-13.9,3734.4,-16.5,3737.5,-19.1,3740.5,-21.7,3743.5,-24.4,3746.5,-27,3749.4,-29.7,3752.4,-32.4,3755.3,-35.1,3758.3,-37.9,3761.2,-40.6,3764.1,-43.3,3767,-46.1,3769.9,-48.8,3772.8,-51.6,3775.7,-54.4,3778.5,-57.2,3781.4,-59.9,3784.3,-62.7,3787.2,-65.5,3790,-68.3,3792.9,-71.1,3795.8,-73.9,3798.6,-76.6,3801.5,-79.4,3804.4,-82.2,3807.3,-85,3810.2,-87.7,3813.1,-90.5,3816,-93.3,3818.9,-96,3821.8,-98.7,3824.7,-101.5,3827.7,-104.2,3830.6,-106.9,3833.6,-109.6,3836.6,-112.2,3839.6,-114.9,3842.6,-117.5,3845.6,-120.1,3848.6,-122.7,3851.7,-125.3,3854.8,-127.9,3857.9,-130.4,3861,-132.9,3864.1,-135.4,3867.3,-137.8,3870.5,-140.2,3873.7,-142.6,3877,-144.9,3880.2,-147.3,3883.5,-149.5,3886.9,-151.7,3890.2,-153.9,3893.6,-156,3897,-158.1,3900.5,-160.1,3904,-162.1,3907.5,-164,3911,-165.8,3914.6,-167.6,3918.2,-169.3,3921.9,-170.9,3925.6,-172.5,3929.3,-173.9,3933.1,-175.3,3936.8,-176.6,3940.7,-177.8,3944.5,-178.9,3948.4,-179.9,3952.3,-180.8,3956.2,-181.6,3960.1,-182.3,3964.1,-182.9,3968.1,-183.4,3972.1,-183.7,3976,-184,3980,-184.2,3984,-184.3,3988,-184.2,3992,-184,3996,-183.8,4e3,-183.4,4004,-183,4008,-182.5,4011.9,-181.8,4015.8,-181.1,4019.7,-180.1,4023.6,-179,4027.3,-177.7,4031,-176,4034.5,-174.2,4037.9,-172,4041,-169.5,4044,-166.8,4046.7,-163.9,4049.1,-160.7,4051.2,-157.3,4053.1,-153.8,4054.7,-150.1,4056.1,-146.4,4057.2,-142.5,4058.2,-138.6,4059,-134.7,4059.6,-130.8,4060.2,-126.8,4060.6,-122.8,4060.9,-118.8,4061.1,-114.8,4061.1,-110.8,4060.9,-106.8,4060.6,-102.9,4060.1,-98.9,4059.5,-94.9,4058.8,-91,4057.8,-87.1,4056.8,-83.3,4055.6,-79.4,4054.3,-75.7,4052.8,-71.9,4051.2,-68.3,4049.5,-64.7,4047.7,-61.1,4045.7,-57.6,4043.7,-54.2,4041.5,-50.8,4039.3,-47.5,4037,-44.2,4034.6,-41,4032.2,-37.8,4029.6,-34.7,4027.1,-31.7,4024.4,-28.6,4021.8,-25.7,4019,-22.7,4016.3,-19.9,4013.5,-17,4010.6,-14.2,4007.7,-11.4,4004.9,-8.6,4001.9,-5.9,3999,-3.2,3996,-.5,3993,2.2,3990.1,4.8,3987.1,7.5,3984,10.1,3981,12.7,3978,15.3,3974.9,17.9,3971.9,20.5,3968.9,23.1,3965.8,25.7,3962.8,28.3,3959.7,30.9,3956.7,33.5,3953.7,36.1,3950.6,38.7,3947.6,41.3,3944.6,44,3941.6,46.6,3938.6,49.2,3935.6,51.9,3932.6,54.5,3929.6,57.2,3926.6,59.8,3923.6,62.5,3920.6,65.2,3917.7,67.9,3914.7,70.6,3911.8,73.3,3908.8,76,3905.9,78.7,3902.9,81.4,3900,84.2,3897.2,87,3894.4,89.8,3891.6,92.7,3888.9,95.6,3886.2,98.6,3883.5,101.5,3880.8,104.5,3878.1,107.4,3875.3,110.3,3872.6,113.3,3869.9,116.2,3867.2,119.1,3864.4,122.1,3861.7,125,3859,127.9,3856.3,130.9,3853.6,133.8,3850.8,136.7,3848.1,139.7,3845.4,142.6,3842.7,145.5,3840,148.5,3837.2,151.4,3834.5,154.3,3831.8,157.3,3829.1,160.2,3826.3,163.1,3823.6,166,3820.9,169,3818.2,171.9,3815.5,174.8,3812.7,177.8,3810,180.7,3807.3,183.6,3804.6,186.6,3801.8,189.5,3799.1,192.4,3796.4,195.4,3793.7,198.3,3791,201.2,3788.2,204.2,3785.5,207.1,3782.8,210,3780.1,212.9,3777.3,215.9,3774.6,218.8],st:[{name:"\uC0B0\uB0B4IC",en:"Sannae IC",s:170,land:"ic"},{name:"\uC625\uACC4\uB3D9",en:"Okgye-dong",s:382,land:"apart"},{name:"\uAC00\uC624\uB3D9",en:"Gao-dong",s:556.1,land:"shops"},{name:"\uD310\uC554",en:"Panam",s:678.1,land:"plaza"},{name:"\uB300\uB3D9\uC5ED",en:"Daedong Stn.",s:922.1,land:"subway"},{name:"\uB300\uC804\uC5ED",en:"Daejeon Stn.",s:1028.1,land:"ktx"},{name:"\uBCF5\uD569\uD130\uBBF8\uB110",en:"Bus Terminal",s:1318.1,land:"terminal"},{name:"\uD55C\uB0A8\uB300",en:"Hannam Univ.",s:1494.1,land:"campus"},{name:"\uC138\uC885 \uC815\uBD80\uCCAD\uC0AC",en:"Sejong Gov.",s:4704.4,land:"gov"},{name:"\uC138\uC885\uC6D4\uB4DC\uAD50\uD68C",en:"Sejong World Church",s:5136.5,land:"church"},{name:"\uACE0\uC6B4\uB3D9",en:"Goun-dong",s:5716.5,land:"resid"},{name:"\uC138\uC885 \uB9E5\uB3C4\uB0A0\uB4DC DT\uC810",en:"McDonald's DT",s:6050.6,land:"mcd"}],rivers:[{name:"\uAC11\uCC9C",s:2210.2,w:5},{name:"\uB300\uC804\uCC9C",s:376,w:2.5},{name:"\uB300\uC804\uCC9C",s:1470.1,w:2.5},{name:"\uB300\uB3D9\uCC9C",s:714.1,w:1.25},{name:"\uAE08\uAC15",s:3512.3,w:21.25}],border:3564.3,water:[{name:"\uAC11\uCC9C",w:5,p:[1099.6,1027.2,1290.4,607.6,1442.2,249.2,1637.2,-14,1974.6,-191.6,2176.4,-533,2249.8,-942.8]},{name:"\uC720\uB4F1\uCC9C",w:3.12,p:[322.6,565.4,763,360.8,1025.8,201.4,1239,68.6]},{name:"\uB300\uC804\uCC9C",w:2.5,p:[-71,-126.6,139.2,-67.8,341.8,-104.8,565.8,-159.4,683.2,-169.2,931.8,-302.4,1159,-461.4]},{name:"\uB300\uB3D9\uCC9C",w:1.25,p:[241.6,-312.6,405.2,-288.2,533.4,-263.4]},{name:"\uAE08\uAC15",w:21.25,p:[1855.6,-1896,1928.4,-1331,2068.8,-836.4,2340.6,-334.6,2612.4,123.8,3061.8,449.8,3589.2,740.2]}]},B:{id:"B",name:"\uB300\uC804\uC815\uBD80\uCCAD\uC0AC \u2194 \uC815\uBD80\uC138\uC885\uCCAD\uC0AC",km:27.6,len:3257.18468839955,ds:4.001455391154238,pts:[-57.1,-1547.4,-55.6,-1543.7,-54,-1540,-52.5,-1536.4,-50.9,-1532.7,-49.4,-1529,-47.8,-1525.3,-46.2,-1521.6,-44.7,-1517.9,-43.1,-1514.2,-41.6,-1510.5,-40,-1506.9,-38.5,-1503.2,-36.9,-1499.5,-35.4,-1495.8,-33.8,-1492.1,-32.3,-1488.4,-30.7,-1484.7,-29.2,-1481,-27.6,-1477.4,-26.1,-1473.7,-24.5,-1470,-22.9,-1466.3,-21.4,-1462.6,-19.8,-1458.9,-18.3,-1455.2,-16.7,-1451.5,-15.2,-1447.9,-13.6,-1444.2,-12.1,-1440.5,-10.5,-1436.8,-9,-1433.1,-7.4,-1429.4,-5.9,-1425.7,-4.3,-1422,-2.7,-1418.4,-1.2,-1414.7,.4,-1411,1.9,-1407.3,3.5,-1403.6,5,-1399.9,6.6,-1396.2,8.1,-1392.5,9.7,-1388.9,11.2,-1385.2,12.8,-1381.5,14.3,-1377.8,15.9,-1374.1,17.4,-1370.4,18.9,-1366.7,20.4,-1363,21.9,-1359.3,23.5,-1355.6,25,-1351.9,26.5,-1348.2,28,-1344.5,29.4,-1340.7,30.9,-1337,32.4,-1333.3,33.9,-1329.6,35.4,-1325.9,36.8,-1322.2,38.3,-1318.4,39.8,-1314.7,41.3,-1311,42.7,-1307.3,44.2,-1303.5,45.6,-1299.8,47.1,-1296.1,48.5,-1292.4,50,-1288.6,51.4,-1284.9,52.9,-1281.2,54.3,-1277.4,55.8,-1273.7,57.2,-1270,58.7,-1266.2,60.1,-1262.5,61.6,-1258.8,63,-1255,64.4,-1251.3,65.9,-1247.6,67.3,-1243.8,68.8,-1240.1,70.2,-1236.4,71.6,-1232.6,73.1,-1228.9,74.5,-1225.2,75.9,-1221.4,77.4,-1217.7,78.8,-1214,80.3,-1210.2,81.7,-1206.5,83.1,-1202.8,84.6,-1199,86,-1195.3,87.4,-1191.6,88.9,-1187.8,90.3,-1184.1,91.7,-1180.4,93.2,-1176.6,94.6,-1172.9,96.1,-1169.2,97.5,-1165.4,99,-1161.7,100.4,-1158,101.9,-1154.2,103.3,-1150.5,104.8,-1146.8,106.2,-1143,107.7,-1139.3,109.1,-1135.6,110.6,-1131.9,112,-1128.1,113.5,-1124.4,115,-1120.7,116.4,-1117,117.9,-1113.2,119.4,-1109.5,120.9,-1105.8,122.3,-1102.1,123.8,-1098.4,125.3,-1094.7,126.8,-1091,128.3,-1087.2,129.8,-1083.5,131.3,-1079.8,132.8,-1076.1,134.3,-1072.4,135.8,-1068.7,137.4,-1065,138.9,-1061.3,140.4,-1057.6,142,-1053.9,143.5,-1050.2,145.1,-1046.5,146.6,-1042.9,148.2,-1039.2,149.8,-1035.5,151.4,-1031.8,153,-1028.2,154.6,-1024.5,156.2,-1020.8,157.8,-1017.2,159.4,-1013.5,161.1,-1009.9,162.8,-1006.2,164.4,-1002.6,166.1,-999,167.8,-995.4,169.6,-991.8,171.3,-988.2,173.1,-984.6,174.9,-981,176.7,-977.4,178.6,-973.9,180.5,-970.4,182.4,-966.9,184.4,-963.4,186.4,-959.9,188.5,-956.5,190.6,-953.1,192.9,-949.8,195.2,-946.6,197.6,-943.4,200.1,-940.2,202.6,-937.1,205.2,-934.1,207.8,-931,210.3,-927.9,212.9,-924.9,215.4,-921.8,218,-918.7,220.5,-915.6,223,-912.5,225.6,-909.4,228.1,-906.3,230.7,-903.2,233.3,-900.2,236,-897.2,238.6,-894.2,241.4,-891.3,244.2,-888.4,247,-885.6,249.9,-882.9,252.9,-880.2,255.9,-877.6,259.1,-875.1,262.3,-872.7,265.5,-870.4,268.9,-868.2,272.3,-866.1,275.8,-864.2,279.4,-862.4,283,-860.7,286.6,-859.1,290.4,-857.6,294.2,-856.3,298,-855.1,301.8,-854,305.7,-853.1,309.6,-852.2,313.6,-851.5,317.5,-850.9,321.5,-850.4,325.5,-849.9,329.4,-849.6,333.4,-849.4,337.4,-849.2,341.4,-849.2,345.4,-849.2,349.4,-849.2,353.4,-849.4,357.4,-849.6,361.4,-849.9,365.4,-850.2,369.4,-850.6,373.4,-851.1,377.3,-851.6,381.3,-852.2,385.3,-852.8,389.2,-853.4,393.1,-854.1,397.1,-854.8,401,-855.6,404.9,-856.4,408.9,-857.2,412.8,-858,416.7,-858.8,420.6,-859.7,424.5,-860.6,428.4,-861.5,432.3,-862.4,436.2,-863.4,440.1,-864.3,443.9,-865.3,447.8,-866.3,451.7,-867.2,455.6,-868.2,459.4,-869.3,463.3,-870.3,467.2,-871.3,471,-872.4,474.9,-873.4,478.8,-874.5,482.6,-875.5,486.5,-876.6,490.3,-877.7,494.2,-878.8,498,-879.9,501.9,-881,505.7,-882.1,509.5,-883.3,513.4,-884.4,517.2,-885.5,521,-886.7,524.9,-887.8,528.7,-889,532.5,-890.2,536.4,-891.3,540.2,-892.5,544,-893.7,547.8,-894.9,551.6,-896.1,555.5,-897.3,559.3,-898.5,563.1,-899.7,566.9,-900.9,570.7,-902.1,574.5,-903.4,578.3,-904.6,582.1,-905.8,585.9,-907.1,589.7,-908.3,593.5,-909.6,597.3,-910.8,601.1,-912.1,604.9,-913.4,608.7,-914.6,612.5,-915.9,616.3,-917.2,620.1,-918.5,623.9,-919.7,627.7,-921,631.5,-922.3,635.3,-923.6,639,-924.9,642.8,-926.3,646.6,-927.6,650.4,-928.9,654.1,-930.2,657.9,-931.5,661.7,-932.9,665.5,-934.2,669.2,-935.6,673,-936.9,676.8,-938.3,680.5,-939.6,684.3,-941,688.1,-942.4,691.8,-943.7,695.6,-945.1,699.3,-946.5,703.1,-947.9,706.8,-949.3,710.6,-950.7,714.3,-952.1,718.1,-953.5,721.8,-954.9,725.5,-956.3,729.3,-957.8,733,-959.2,736.7,-960.7,740.5,-962.1,744.2,-963.6,747.9,-965,751.6,-966.5,755.3,-968,759.1,-969.5,762.8,-971,766.5,-972.6,770.2,-974.1,773.8,-975.7,777.5,-977.2,781.2,-978.8,784.9,-980.4,788.5,-982.1,792.1,-983.7,795.7,-985.5,799.3,-987.2,802.9,-989.1,806.4,-991,809.8,-993.1,813.2,-995.2,816.5,-997.5,819.7,-1e3,822.7,-1002.5,825.7,-1005.2,828.5,-1008.1,831.2,-1011,833.7,-1014.1,836.1,-1017.3,838.4,-1020.6,840.7,-1023.9,842.8,-1027.3,845,-1030.7,847.1,-1034,849.3,-1037.4,851.5,-1040.7,853.9,-1044,856.3,-1047.1,858.9,-1050.1,861.7,-1053.1,864.5,-1055.8,867.6,-1058.5,870.7,-1060.9,874,-1063.3,877.3,-1065.4,880.8,-1067.5,884.3,-1069.4,887.9,-1071.1,891.5,-1072.8,895.3,-1074.2,899,-1075.6,902.8,-1076.8,906.7,-1077.7,910.6,-1078.5,914.6,-1079.2,918.6,-1079.6,922.6,-1080,926.6,-1080.2,930.6,-1080.3,934.6,-1080.4,938.6,-1080.4,942.6,-1080.3,946.6,-1080.2,950.6,-1080,954.5,-1079.8,958.5,-1079.6,962.5,-1079.3,966.5,-1079.1,970.5,-1078.7,974.5,-1078.4,978.5,-1078,982.5,-1077.7,986.5,-1077.3,990.4,-1076.9,994.4,-1076.4,998.4,-1076,1002.4,-1075.6,1006.3,-1075.1,1010.3,-1074.6,1014.3,-1074.1,1018.3,-1073.7,1022.2,-1073.2,1026.2,-1072.7,1030.2,-1072.1,1034.1,-1071.6,1038.1,-1071.1,1042.1,-1070.6,1046,-1070,1050,-1069.5,1054,-1069,1057.9,-1068.4,1061.9,-1067.9,1065.9,-1067.3,1069.8,-1066.8,1073.8,-1066.2,1077.7,-1065.7,1081.7,-1065.1,1085.7,-1064.6,1089.6,-1064,1093.6,-1063.4,1097.6,-1062.9,1101.5,-1062.3,1105.5,-1061.8,1109.4,-1061.2,1113.4,-1060.6,1117.4,-1060.1,1121.3,-1059.5,1125.3,-1059,1129.3,-1058.4,1133.2,-1057.9,1137.2,-1057.3,1141.2,-1056.8,1145.1,-1056.2,1149.1,-1055.7,1153,-1055.2,1157,-1054.6,1161,-1054.1,1164.9,-1053.6,1168.9,-1053.1,1172.9,-1052.5,1176.8,-1052,1180.8,-1051.5,1184.8,-1051,1188.8,-1050.5,1192.7,-1050,1196.7,-1049.5,1200.7,-1049,1204.6,-1048.6,1208.6,-1048.1,1212.6,-1047.6,1216.6,-1047.2,1220.5,-1046.7,1224.5,-1046.3,1228.5,-1045.8,1232.5,-1045.4,1236.5,-1045,1240.4,-1044.6,1244.4,-1044.2,1248.4,-1043.8,1252.4,-1043.4,1256.4,-1043,1260.3,-1042.6,1264.3,-1042.3,1268.3,-1041.9,1272.3,-1041.6,1276.3,-1041.3,1280.3,-1040.9,1284.3,-1040.6,1288.3,-1040.3,1292.3,-1040.1,1296.2,-1039.8,1300.2,-1039.5,1304.2,-1039.3,1308.2,-1039.1,1312.2,-1038.9,1316.2,-1038.7,1320.2,-1038.5,1324.2,-1038.3,1328.2,-1038.2,1332.2,-1038.1,1336.2,-1038,1340.2,-1037.9,1344.2,-1037.8,1348.2,-1037.7,1352.2,-1037.7,1356.2,-1037.7,1360.2,-1037.7,1364.2,-1037.8,1368.2,-1037.8,1372.2,-1037.9,1376.2,-1038,1380.2,-1038.2,1384.2,-1038.4,1388.2,-1038.6,1392.2,-1038.8,1396.2,-1039.1,1400.2,-1039.4,1404.2,-1039.8,1408.2,-1040.1,1412.1,-1040.6,1416.1,-1041,1420.1,-1041.6,1424,-1042.1,1428,-1042.7,1431.9,-1043.4,1435.9,-1044.1,1439.8,-1044.9,1443.7,-1045.7,1447.6,-1046.5,1451.5,-1047.4,1455.4,-1048.4,1459.3,-1049.3,1463.2,-1050.4,1467,-1051.4,1470.9,-1052.5,1474.7,-1053.7,1478.5,-1054.8,1482.4,-1056,1486.2,-1057.3,1490,-1058.5,1493.7,-1059.8,1497.5,-1061.2,1501.3,-1062.5,1505,-1063.9,1508.8,-1065.3,1512.5,-1066.7,1516.3,-1068.2,1520,-1069.7,1523.7,-1071.2,1527.4,-1072.7,1531.1,-1074.2,1534.8,-1075.8,1538.4,-1077.4,1542.1,-1079,1545.7,-1080.6,1549.4,-1082.3,1553,-1083.9,1556.7,-1085.6,1560.3,-1087.3,1563.9,-1089,1567.5,-1090.8,1571.1,-1092.5,1574.7,-1094.3,1578.3,-1096,1581.9,-1097.8,1585.5,-1099.6,1589,-1101.4,1592.6,-1103.3,1596.1,-1105.1,1599.7,-1106.9,1603.2,-1108.8,1606.8,-1110.7,1610.3,-1112.6,1613.8,-1114.5,1617.3,-1116.4,1620.9,-1118.3,1624.4,-1120.2,1627.9,-1122.1,1631.4,-1124.1,1634.9,-1126,1638.4,-1128,1641.8,-1129.9,1645.3,-1131.9,1648.8,-1133.9,1652.3,-1135.9,1655.7,-1137.9,1659.2,-1139.9,1662.7,-1141.9,1666.1,-1143.9,1669.6,-1145.9,1673,-1147.9,1676.5,-1150,1679.9,-1152,1683.4,-1154,1686.8,-1156.1,1690.3,-1158.1,1693.7,-1160.2,1697.1,-1162.2,1700.6,-1164.3,1704,-1166.3,1707.4,-1168.4,1710.9,-1170.4,1714.3,-1172.5,1717.7,-1174.6,1721.1,-1176.6,1724.6,-1178.7,1728,-1180.8,1731.4,-1182.8,1734.9,-1184.9,1738.3,-1186.9,1741.7,-1189,1745.2,-1191.1,1748.6,-1193.1,1752,-1195.2,1755.5,-1197.2,1758.9,-1199.2,1762.4,-1201.3,1765.8,-1203.3,1769.3,-1205.3,1772.7,-1207.3,1776.2,-1209.3,1779.7,-1211.3,1783.2,-1213.2,1786.7,-1215.2,1790.2,-1217.1,1793.7,-1219,1797.2,-1220.9,1800.8,-1222.8,1804.3,-1224.6,1807.9,-1226.4,1811.5,-1228.1,1815.1,-1229.8,1818.8,-1231.4,1822.5,-1233,1826.2,-1234.5,1830,-1235.8,1833.8,-1237,1837.6,-1238.1,1841.5,-1239,1845.5,-1239.7,1849.4,-1240.2,1853.4,-1240.5,1857.4,-1240.7,1861.4,-1240.7,1865.4,-1240.6,1869.4,-1240.3,1873.4,-1239.8,1877.3,-1239.2,1881.3,-1238.4,1885.2,-1237.5,1889,-1236.3,1892.8,-1235,1896.5,-1233.6,1900.2,-1232,1903.8,-1230.4,1907.5,-1228.7,1911.1,-1227,1914.7,-1225.3,1918.4,-1223.7,1922.1,-1222.2,1925.9,-1220.9,1929.7,-1219.7,1933.6,-1218.8,1937.5,-1218,1941.5,-1217.5,1945.5,-1217.1,1949.5,-1217,1953.5,-1217,1957.5,-1217.2,1961.5,-1217.4,1965.4,-1217.8,1969.4,-1218.2,1973.4,-1218.7,1977.4,-1219.2,1981.3,-1219.8,1985.3,-1220.3,1989.2,-1220.9,1993.2,-1221.6,1997.1,-1222.2,2001.1,-1222.9,2005,-1223.5,2009,-1224.2,2012.9,-1224.9,2016.9,-1225.6,2020.8,-1226.3,2024.7,-1227.1,2028.7,-1227.8,2032.6,-1228.5,2036.5,-1229.3,2040.4,-1230.1,2044.4,-1230.9,2048.3,-1231.6,2052.2,-1232.4,2056.1,-1233.2,2060.1,-1234.1,2064,-1234.9,2067.9,-1235.7,2071.8,-1236.5,2075.7,-1237.4,2079.6,-1238.2,2083.5,-1239.1,2087.4,-1240,2091.3,-1240.8,2095.2,-1241.7,2099.1,-1242.6,2103,-1243.5,2106.9,-1244.4,2110.8,-1245.3,2114.7,-1246.2,2118.6,-1247.2,2122.5,-1248.1,2126.4,-1249.1,2130.3,-1250,2134.2,-1251,2138,-1252,2141.9,-1253,2145.8,-1254,2149.7,-1255,2153.5,-1256,2157.4,-1257,2161.3,-1258.1,2165.1,-1259.1,2169,-1260.2,2172.8,-1261.3,2176.7,-1262.4,2180.5,-1263.5,2184.4,-1264.6,2188.2,-1265.8,2192,-1266.9,2195.8,-1268.1,2199.6,-1269.4,2203.4,-1270.6,2207.2,-1271.9,2211,-1273.2,2214.8,-1274.6,2218.5,-1276,2222.2,-1277.5,2225.9,-1279.1,2229.6,-1280.7,2233.2,-1282.4,2236.7,-1284.3,2240.2,-1286.2,2243.7,-1288.2,2247.1,-1290.3,2250.5,-1292.5,2253.8,-1294.7,2257.1,-1297,2260.3,-1299.3,2263.5,-1301.7,2266.7,-1304.2,2269.8,-1306.6,2273,-1309.1,2276.1,-1311.6,2279.2,-1314.2,2282.2,-1316.8,2285.3,-1319.4,2288.3,-1322,2291.3,-1324.6,2294.3,-1327.3,2297.3,-1329.9,2300.3,-1332.6,2303.2,-1335.3,2306.2,-1338,2309.1,-1340.7,2312,-1343.5,2315,-1346.2,2317.9,-1348.9,2320.8,-1351.7,2323.7,-1354.4,2326.6,-1357.2,2329.5,-1360,2332.4,-1362.7,2335.3,-1365.5,2338.1,-1368.3,2341,-1371,2343.9,-1373.8,2346.8,-1376.6,2349.7,-1379.4,2352.5,-1382.2,2355.4,-1385,2358.3,-1387.7,2361.2,-1390.5,2364,-1393.3,2366.9,-1396.1,2369.8,-1398.8,2372.7,-1401.6,2375.6,-1404.4,2378.5,-1407.1,2381.4,-1409.9,2384.3,-1412.6,2387.2,-1415.4,2390.1,-1418.1,2393.1,-1420.8,2396,-1423.5,2399,-1426.2,2401.9,-1428.9,2404.9,-1431.6,2407.9,-1434.3,2410.9,-1436.9,2413.8,-1439.6,2416.8,-1442.3,2419.8,-1444.9,2422.8,-1447.6,2425.8,-1450.2,2428.8,-1452.9,2431.8,-1455.6,2434.8,-1458.2,2437.8,-1460.9,2440.8,-1463.5,2443.8,-1466.2,2446.7,-1468.9,2449.7,-1471.5,2452.7,-1474.2,2455.7,-1476.8,2458.7,-1479.5,2461.7,-1482.1,2464.7,-1484.8,2467.7,-1487.5,2470.7,-1490.1,2473.7,-1492.8,2476.6,-1495.4,2479.6,-1498.1,2482.6,-1500.8,2485.6,-1503.4,2488.6,-1506.1,2491.6,-1508.7,2494.6,-1511.4,2497.6,-1514.1,2500.6,-1516.7,2503.6,-1519.4,2506.6,-1522,2509.5,-1524.7,2512.5,-1527.3,2515.5,-1530,2518.5,-1532.7,2521.5,-1535.3,2524.5,-1538,2527.5,-1540.6,2530.5,-1543.3,2533.5,-1546,2536.5,-1548.6,2539.4,-1551.3],st:[{name:"\uB300\uC804\uC815\uBD80\uCCAD\uC0AC",en:"Daejeon Gov.",s:170,land:"govDaejeon"},{name:"\uC720\uC131\uC628\uCC9C",en:"Yuseong Oncheon",s:659.8,land:"onsen"},{name:"\uBC18\uC11D",en:"Banseok",s:1327.7,land:"banseok"},{name:"\uC678\uC0BC",en:"Oesam",s:1453.6,land:"oesam"},{name:"\uAE08\uB0A8",en:"Geumnam",s:2449.4,land:"geumnam"},{name:"\uC138\uC885\uD130\uBBF8\uB110",en:"Sejong Terminal",s:2557.4,land:"sejongTerminal"},{name:"\uB098\uC131",en:"Naseong",s:2851.3,land:"naseong"},{name:"\uC815\uBD80\uC138\uC885\uCCAD\uC0AC",en:"Sejong Gov.",s:3087.2,land:"govSejong"}],rivers:[{name:"\uAC11\uCC9C",s:491.9,w:5},{name:"\uAE08\uAC15",s:1929.5,w:21.25}],border:1991.5,water:[{name:"\uAC11\uCC9C",w:5,p:[-288,-339.4,-60.2,-740.2,123.2,-1083.6,341,-1328.2,693,-1474.6,924.6,-1796.8,1034.6,-2198.2]},{name:"\uC720\uB4F1\uCC9C",w:3.12,p:[-1020.4,-869,-563.2,-1033.4,-287.2,-1168.6,-63,-1281.8]},{name:"\uB300\uC804\uCC9C",w:2.5,p:[-1350.2,-1593.6,-1146.2,-1516.4,-941,-1535,-713,-1569.2,-595.2,-1568.6,-335.6,-1678.8,-95,-1816.8]},{name:"\uB300\uB3D9\uCC9C",w:1.25,p:[-1022.2,-1750.8,-861.2,-1711.8,-735.8,-1675.8]},{name:"\uAE08\uAC15",w:21.25,p:[727.4,-3183,749.4,-2613.8,844.6,-2108.6,1070.4,-1584.4,1300,-1103.4,1718.2,-738.4,2217.4,-401.8]}]}};var ti=27,yi=10.4,Rs=14,_r=5.7,Gi=.34,pd=1.06,kn=23,Mi={c:2.6,w:16.8,h:14.6},Q2={A:[[0,"edge"],[290,"apt"],[500,"shop"],[840,"down"],[1400,"campus"],[1610,"shop"],[1840,"works"],[2090,"park"],[2320,"farm"],[2700,"hill"],[3170,"farm"],[3400,"park"],[3650,"farm"],[4080,"park"],[4430,"new"],[5010,"new"],[5560,"aptn"],[5930,"edge"]],B:[[0,"gov"],[430,"park"],[560,"down"],[900,"shop"],[1180,"apt"],[1410,"village"],[1520,"hill"],[1840,"park"],[2030,"farm"],[2330,"shop"],[2520,"new"],[2980,"gov"]]},tx={A:[2800,3060],B:[1570,1775]},ni={edge:.25,apt:1,shop:1,down:1,campus:.7,works:.75,park:0,farm:0,hill:0,village:.35,new:1,aptn:1,gov:1},ex={edge:26,apt:0,shop:0,down:0,campus:5,works:2,park:6,farm:14,hill:64,village:20,new:0,aptn:3,gov:0},dd={\uAC11\uCC9C:26,\uC720\uB4F1\uCC9C:18,\uB300\uC804\uCC9C:15,\uB300\uB3D9\uCC9C:9,\uAE08\uAC15:76},vr=class{constructor(t){let e=this.R=vo[t];this.id=t,this.len=e.len,this.ds=e.ds;let n=this.n=e.pts.length/2,i=this.X=new Float32Array(n),r=this.Z=new Float32Array(n),o=this.K=new Float32Array(n),a=this.TX=new Float32Array(n),c=this.TZ=new Float32Array(n);for(let x=0;x<n;x++)i[x]=e.pts[x*2],r[x]=e.pts[x*2+1];for(let x=0;x<n;x++){let _=Math.max(0,x-1),y=Math.min(n-1,x+1),E=i[y]-i[_],C=r[y]-r[_],D=Math.hypot(E,C)||1;a[x]=E/D,c[x]=C/D}for(let x=0;x<n;x++){let _=Math.max(0,x-2),y=Math.min(n-1,x+2),E=Math.atan2(c[y],a[y])-Math.atan2(c[_],a[_]);E=Math.atan2(Math.sin(E),Math.cos(E)),o[x]=E/((y-_)*this.ds||1)}this.st=e.st.map((x,_)=>({...x,i:_,name:x.name==="\uC138\uC885 \uB9E5\uB3C4\uB0A0\uB4DC DT\uC810"?"\uBD09\uC548\uB9AC":x.name,en:x.land==="mcd"?"Bongan-ri":x.en.replace(/\s*Stn\.|\s*IC$/,"")})),this.tun=tx[t],this.zones=Q2[t];let l=He(t==="A"?21:34),h=[[0,0]],u=0;this.st.forEach((x,_)=>{if(_){let y=x.s-this.st[_-1].s;if(u=Rt(u+(l()-.5)*.03*Math.max(0,y-70),-1.6,7),y>700)for(let E=this.st[_-1].s+220;E<x.s-200;E+=230)h.push([E,this.inTun(E)||this.inTun(E+90)||this.inTun(E-90)?9:(l()-.35)*9])}h.push([x.s-34,u],[x.s+34,u])}),h.push([this.len,u]),h.sort((x,_)=>x[0]-_[0]);let d=zh(h),f=[[0,0]];this.st.forEach((x,_)=>{let y=this.st[_+1];if(f.push([x.s-36,0],[x.s+36,0]),y){let E=y.s-x.s;if(E>230)for(let C=x.s+110;C<y.s-100;C+=130)f.push([C,this.tun&&C>this.tun[0]-130&&C<this.tun[1]+130?0:Rt((E-200)/160,0,1)*(.6+l()*2.6)])}}),f.push([this.len,0]),f.sort((x,_)=>x[0]-_[0]);let p=zh(f),v=this.G=new Float32Array(n),g=this.H=new Float32Array(n),m=new Float32Array(n),b=new Uint8Array(n);for(let x=0;x<n;x++){let _=x*this.ds;v[x]=d(_),m[x]=p(_),b[x]=this.st.some(y=>Math.abs(y.s-_)<32)?1:0}let w=(x,_)=>{for(let y=0;y<2600;y++){let E=0;for(let C=1;C<n-1;C++)E=Math.max(E,Math.abs(x[C+1]-x[C])),b[C]||(x[C]=x[C]*.2+(x[C-1]+x[C+1])*.4);if(y>60&&E<_*this.ds)break}};w(v,.02),w(m,.013);for(let x=0;x<n;x++)g[x]=v[x]+_r+m[x];this.gf=x=>{let _=Rt(x/this.ds,0,n-1.001),y=Math.floor(_);return At(v[y],v[y+1],_-y)},this.rivers=e.water.filter(x=>dd[x.name]).map(x=>{let _=[];for(let E=0;E<x.p.length;E+=2)_.push([x.p[E],x.p[E+1]]);let y=_;for(let E=0;E<3;E++){let C=[y[0]];for(let D=0;D<y.length-1;D++){let B=y[D],O=y[D+1];C.push([B[0]*.75+O[0]*.25,B[1]*.75+O[1]*.25],[B[0]*.25+O[0]*.75,B[1]*.25+O[1]*.75])}C.push(y[y.length-1]),y=C}return{name:x.name,half:dd[x.name]/2,p:y,x:[]}}),this.cross=[];for(let x of this.rivers){for(let _=0;_<n-1;_++)for(let y=0;y<x.p.length-1;y++){let E=nx(i[_],r[_],i[_+1],r[_+1],x.p[y],x.p[y+1]);if(E!==null){let C=(_+E)*this.ds;x.x.push(C),this.cross.push({s:C,w:x,half:x.half})}}x.lv=(x.x.length?Math.min(...x.x.map(_=>this.gf(_))):0)-3.1}this.cross=this.cross.filter(x=>!this.st.some(_=>Math.abs(_.s-x.s)<40&&x.w.half<14)).sort((x,_)=>x.s-_.s),this.cell=60,this.grid=new Map;for(let x=0;x<n;x++){let _=Math.floor(i[x]/60)+":"+Math.floor(r[x]/60),y=this.grid.get(_);y||this.grid.set(_,y=[]),y.push(x)}this.xs=[];for(let x=60;x<this.len-60;x+=20){let _=this.zone(x);ni[_]<.9||this.xs.length&&x-this.xs[this.xs.length-1]<130||this.st.some(y=>Math.abs(y.s-x)<52)||this.cross.some(y=>Math.abs(y.s-x)<y.half+30)||Math.abs(this.kAt(x))>.008||this.xs.push(x)}let M=1e9,T=-1e9,R=1e9,S=-1e9;for(let x=0;x<n;x++)M=Math.min(M,i[x]),T=Math.max(T,i[x]),R=Math.min(R,r[x]),S=Math.max(S,r[x]);this.box={x0:M,x1:T,z0:R,z1:S}}inTun(t,e=0){return!!this.tun&&t>this.tun[0]-e&&t<this.tun[1]+e}zone(t){let e=this.zones[0][1];for(let[n,i]of this.zones)if(t>=n)e=i;else break;return e}mixZ(t,e,n=60){let i=0;for(let r=-2;r<=2;r++)i+=e[this.zone(Rt(t+r*n*.5,0,this.len))];return i/5}at(t,e={}){let n=Rt(t/this.ds,0,this.n-1.001),i=Math.floor(n),r=n-i,o=i+1,a=t<0?t:t>this.len?t-this.len:0,c=At(this.X[i],this.X[o],r),l=At(this.Z[i],this.Z[o],r),h=At(this.TX[i],this.TX[o],r),u=At(this.TZ[i],this.TZ[o],r),d=Math.hypot(h,u);return h/=d,u/=d,a&&(c+=h*a,l+=u*a),e.x=c,e.z=l,e.tx=h,e.tz=u,e.g=At(this.G[i],this.G[o],r),e.h=At(this.H[i],this.H[o],r),e.k=At(this.K[i],this.K[o],r),e.gr=(this.H[o]-this.H[i])/this.ds,e.a=Math.atan2(-u,h),e}kAt(t){let e=Rt(t/this.ds,0,this.n-1.001),n=Math.floor(e);return At(this.K[n],this.K[n+1],e-n)}pt(t,e,n){return n=this.at(t,n),n.px=n.x-n.tz*e,n.pz=n.z+n.tx*e,n}near(t,e,n=2){let i=Math.floor(t/60),r=Math.floor(e/60),o=1e18,a=-1;for(let h=-n;h<=n;h++)for(let u=-n;u<=n;u++){let d=this.grid.get(i+h+":"+(r+u));if(d)for(let f of d){let p=this.X[f]-t,v=this.Z[f]-e,g=p*p+v*v;g<o&&(o=g,a=f)}}if(a<0)return null;let c=t-this.X[a],l=e-this.Z[a];return{s:a*this.ds+c*this.TX[a]+l*this.TZ[a],u:-c*this.TZ[a]+l*this.TX[a],d:Math.sqrt(o)}}clear(t,e,n){let i=this.near(t,e,Math.ceil(n/60));return!i||i.d>n}river(t,e,n=60){let i=1e9,r=null;for(let o of this.rivers)for(let a=0;a<o.p.length-1;a++){let c=o.p[a],l=o.p[a+1],h=l[0]-c[0],u=l[1]-c[1],d=Rt(((t-c[0])*h+(e-c[1])*u)/(h*h+u*u),0,1),f=Math.hypot(t-c[0]-h*d,e-c[1]-u*d)-o.half;f<i&&(i=f,r=o)}return i<n?{d:i,w:r}:null}land(t,e,n=this.near(t,e,3)){let i=n?Rt(n.s,0,this.len):0,r=n?Math.abs(n.u-(n.u>0,0)):400,o=n?this.gf(i):1.5,a=n?this.mixZ(i,ex,90):10,c=o*(1-qe(120,420,r))+1.5*qe(120,420,r),l=Math.max(0,Oh(t*.0052+3.1,e*.0052-8.4,4)*.9+.36);c+=l*a*qe(30,170,r)+l*46*qe(210,520,r);let h=0;if(r<ti+5&&(h=.75),n&&this.inTun(n.s,-11)){let d=Math.min(n.s-this.tun[0],this.tun[1]-n.s);c=o+19+qe(0,70,d)*16+Oh(t*.02,e*.02,3)*9+l*20*qe(40,170,r),h=0}else if(n&&this.inTun(n.s,46)){let d=Math.max(this.tun[0]-n.s,n.s-this.tun[1]),f=1-qe(-12,46,d);c=Math.max(c,o+qe(ti-1,ti+34,r)*30*f)}let u=this.river(t,e,26);if(u&&!(n&&this.st.some(f=>Math.abs(f.s-n.s)<40)&&r<70&&u.w.half<14)){let f=u.w.lv-1.6,p=qe(20,-2,u.d);c=At(c,f,p),p>.05&&(h=Math.max(h,.2))}return c-h}};function nx(s,t,e,n,i,r){let o=e-s,a=n-t,c=r[0]-i[0],l=r[1]-i[1],h=o*l-a*c;if(Math.abs(h)<1e-9)return null;let u=((i[0]-s)*l-(i[1]-t)*c)/h,d=((i[0]-s)*a-(i[1]-t)*o)/h;return u>=0&&u<1&&d>=0&&d<1?u:null}var ei=12.6,Hh=.6,Gl=[ei+Hh,0,-(ei+Hh)],j_=ei*3+Hh*2,Wi=[3.3,-3.3],Cs=Gl.flatMap(s=>Wi.map(t=>s+t));var It=s=>{let t=new Tt(s);return[t.r,t.g,t.b]},k={conc:[.9,0,0,1],paint:[.55,.1,0,0],steel:[.36,.8,0,0],dark:[.6,.3,0,0],wood:[.62,0,0,2],panel:[.45,.25,0,3],glass:[.08,.2,0,4],lamp:[.5,0,.9,0],on:[.5,0,.5,5],matte:[.95,0,0,0]},Xi=class{constructor(t,e={}){this.L=t,this.b="g",this.w=0,this.P=[],this.N=[],this.C=[],this.A=[],this.R=[],this.I=[],this.UV=e.uv?[]:null,this._f={},this._s=NaN}on(t,e=this.w){return this.b=t,this.w=e,this}fr(t){return t!==this._s&&(this.L.at(t,this._f),this._s=t),this._f}get n(){return this.P.length/3}v(t,e,n,i,r,o,a,c,l){let h=this.fr(t),u=(this.b==="g"?h.g:this.b==="d"?h.h:this.b)+n;return this.P.push(h.x-h.tz*e,u,h.z+h.tx*e),this.N.push(h.tx*i-h.tz*r,o,h.tz*i+h.tx*r),this.R.push(e,t,u-h.g,this.w),this.C.push(a[0],a[1],a[2]),this.A.push(c[0],c[1],c[2],c[3]),this.UV&&this.UV.push(l[0],l[1]),this.P.length/3-1}tri(t,e,n){this.I.push(t,e,n)}quad(t,e,n,i){this.I.push(t,e,n,e,i,n)}prof(t,e,n,i,r,o={}){let a=Math.max(1,Math.ceil((n-e)/(o.step||4)-.01)),c=o.close,l=c?t.length:t.length-1,h=o.dh;for(let u=0;u<l;u++){let d=t[u],f=t[(u+1)%t.length],p=f[0]-d[0],v=f[1]-d[1],g=Math.hypot(p,v)||1,m=-v/g,b=p/g,w=-1,M=-1,T=o.cols&&o.cols[u]||i,R=o.mats&&o.mats[u]||r;for(let S=0;S<=a;S++){let x=e+(n-e)*S/a,_=h?h(x):0,y=this.v(x,d[0],d[1]+_,0,m,b,T,R,[x,0]),E=this.v(x,f[0],f[1]+_,0,m,b,T,R,[x,g]);S&&this.quad(w,M,y,E),w=y,M=E}}if(o.ends)for(let[u,d]of[[e,-1],[n,1]]){let f=t.map(p=>this.v(u,p[0],p[1]+(h?h(u):0),d,0,0,i,r,[0,0]));for(let p=1;p<t.length-1;p++)d>0?this.tri(f[0],f[p],f[p+1]):this.tri(f[0],f[p+1],f[p])}return this}box(t,e,n,i,r,o,a,c,l={}){return this.prof([[n,r],[n,o],[i,o],[i,r]],t,e,a,c,{close:!0,ends:!0,step:6,...l})}geo(t,e,n,i,r,o,a={}){let c=t.attributes.position,l=t.attributes.normal,h=t.attributes.color,u=this.n,d=Math.cos(a.ry||0),f=Math.sin(a.ry||0),p=a.s||1,v=a.sx||p,g=a.sy||p,m=a.sz||p;for(let b=0;b<c.count;b++){let w=c.getX(b)*v,M=c.getY(b)*g,T=c.getZ(b)*m,R=l.getX(b)/v,S=l.getZ(b)/m,x=l.getY(b)/g,_=Math.hypot(R,x,S)||1,y=w*d+T*f,E=T*d-w*f,C=(R*d+S*f)/_,D=(S*d-R*f)/_,B=h?[h.getX(b),h.getY(b),h.getZ(b)]:r;if(a.bend)this.v(e+y,n+E,i+M,C,D,x/_,B,o,[0,0]);else{let O=this.fr(e),G=(this.b==="g"?O.g:this.b==="d"?O.h:this.b)+i+M;this.P.push(O.x-O.tz*(n+E)+O.tx*y,G,O.z+O.tx*(n+E)+O.tz*y),this.N.push(O.tx*C-O.tz*D,x/_,O.tz*C+O.tx*D),this.R.push(n+E,e+y,G-O.g,this.w),this.C.push(B[0],B[1],B[2]),this.A.push(o[0],o[1],o[2],o[3])}}if(t.index)for(let b=0;b<t.index.count;b++)this.I.push(u+t.index.getX(b));else for(let b=0;b<c.count;b++)this.I.push(u+b);return this}wbox(t,e,n,i,r,o,a,c,l,h={}){let u=Math.cos(n),d=Math.sin(n),f=i/2,p=a/2,v=h.rd||[40,0,0,0],g=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0]];h.bottom&&g.push([0,-1,0]);for(let[m,b,w]of g){let M=this.n,T=m?[[m*f,r,m*p],[m*f,r,-m*p],[m*f,o,m*p],[m*f,o,-m*p]]:w?[[-w*f,r,w*p],[w*f,r,w*p],[-w*f,o,w*p],[w*f,o,w*p]]:b>0?[[-f,o,p],[f,o,p],[-f,o,-p],[f,o,-p]]:[[-f,r,-p],[f,r,-p],[-f,r,p],[f,r,p]];for(let R of T)this.P.push(t+R[0]*u+R[2]*d,R[1],e-R[0]*d+R[2]*u),this.N.push(m*u+w*d,b,-m*d+w*u),this.R.push(v[0],v[1],R[1]-r+(v[2]||0),this.w),this.C.push(c[0],c[1],c[2]),this.A.push(l[0],l[1],l[2],l[3]),this.UV&&this.UV.push(0,0);this.quad(M,M+1,M+2,M+3)}return this}make(){if(!this.I.length)return null;let t=new Qt,e=this.n,n=new Int8Array(e*4),i=new Uint8Array(e*4),r=new Uint8Array(e*4);for(let o=0;o<e;o++){for(let a=0;a<3;a++)n[o*4+a]=Math.round(this.N[o*3+a]*127),i[o*4+a]=Math.min(255,Math.round(Math.sqrt(Math.max(0,this.C[o*3+a]))*255));i[o*4+3]=255,r[o*4]=this.A[o*4]*255,r[o*4+1]=this.A[o*4+1]*255,r[o*4+2]=Math.min(255,this.A[o*4+2]*255),r[o*4+3]=this.A[o*4+3]*16+2}return t.setAttribute("position",new Ot(this.P,3)),t.setAttribute("normal",new re(n,4,!0)),t.setAttribute("aC",new re(i,4,!0)),t.setAttribute("aM",new re(r,4,!0)),t.setAttribute("aRd",new Ot(this.R,4)),this.UV&&t.setAttribute("uv",new Ot(this.UV,2)),t.setIndex(e>65535?new ds(this.I,1):new fs(this.I,1)),t.computeBoundingSphere(),t}},md="attribute vec4 aC,aM; varying vec4 vC,vM;",gd="vC=aC; vM=aM;",ix=`diffuseColor.rgb=vC.rgb*vC.rgb; float kd=floor(vM.w*255./16.+.01); gRough=vM.x; gMetal=vM.y; float dn=length(cameraPosition-vWp); vec3 an=abs(vWn);
vec2 wq=an.y>.6?vRd.xy:vec2(vRd.y,vRd.z)+vWp.xz*.13*step(an.y,.6)*step(30.,abs(vRd.x));
if(kd==1.){ float a=ns(wq*vec2(.35,.5))*.6+ns(wq*vec2(2.1,1.3))*.4; float st=ns(vec2(wq.x*1.7,wq.y*.16)); diffuseColor.rgb*=.80+a*.30; diffuseColor.rgb*=1.-.20*smoothstep(.55,.9,st)*step(an.y,.5); float j=abs(fract(vRd.y/3.)-.5); diffuseColor.rgb*=1.-.16*smoothstep(.006+fwidth(vRd.y)*.3,.0,.5-j)*step(dn,120.); }
else if(kd==2.){ float q=vRd.y*7.; float aa=fwidth(q); float g=smoothstep(.0,.10+aa,abs(fract(q)-.5)-.0)*.0+smoothstep(.36-aa,.48+aa,abs(fract(q)-.5)); float id=nh(vec2(floor(q),floor(vRd.x*.25))); diffuseColor.rgb*=(.80+.36*id)*mix(1.-g*.62,.82,smoothstep(.3,.9,aa)); diffuseColor.rgb*=.9+.2*ns(vec2(vRd.x*1.2,q*1.7)); }
else if(kd==3.){ float j=abs(fract(vRd.y/1.5)-.5); diffuseColor.rgb*=1.-.35*smoothstep(.012+fwidth(vRd.y)*.4,.0,.5-j)*step(dn,90.); diffuseColor.rgb*=.94+.1*ns(wq*.7); }
else if(kd==4.){ diffuseColor.rgb*=.5+.6*nh(floor(vWp.xy*.4)); }
gEm=diffuseColor.rgb*vM.z*(kd==5.?3.2:uGlow*3.4);
gRough=mix(gRough,gRough*.45,uWet*step(.6,vWn.y)*(1.-step(.5,vRd.w)));
{ float sn=uSnowy*smoothstep(.55,.85,vWn.y)*(1.-smoothstep(.2,.5,vRd.w))*step(kd,3.5)*(1.-gMetal*.4)*smoothstep(.95,.55,1.-uSnowy+ns(vWp.xz*.8)*.55); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.83,.88),sn*.92); }`,xd=(s={})=>Ie(new we({color:16777215,side:s.two?De:mn}),{rd:1,key:"static"+(s.two?2:"")+(s.key||""),vHead:md,vert:gd,fHead:"varying vec4 vC,vM;",frag:ix,out:"outgoingLight+=gA*vec3(1.,.84,.62)*vRd.w*uGlow*.62;"+(s.out||"")}),vd=()=>Ie(new we({color:16777215,transparent:!0,depthWrite:!1,side:De,envMapIntensity:1.5}),{rd:1,key:"glass",noHL:1,vHead:md,vert:gd,fHead:"varying vec4 vC,vM;",frag:"diffuseColor.rgb=vC.rgb*vC.rgb; gRough=.06; gMetal=.0; { float f=pow(1.-abs(dot(normalize(cameraPosition-vWp),normalize(vWn))),3.); diffuseColor.a=mix(vM.x,.72,f*.75); } gEm=diffuseColor.rgb*vM.z*uGlow;",out:"outgoingLight+=vec3(1.,.84,.62)*vRd.w*uGlow*.05;"});var Cn="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif";function Hn(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function ii(s,t={}){let e=new $r(s);return e.colorSpace=t.linear?Rn:We,e.anisotropy=t.aniso||4,t.repeat&&(e.wrapS=e.wrapT=hs),e}function Vh(s){return s.onUpdate=()=>{let t=s.image;t&&t.width>1&&!Vh.keep&&(s.onUpdate=null,t.width=t.height=1)},s}function _o(s,t,e,n={}){let i=new rr(s,t,e,ln);return i.colorSpace=n.srgb?We:Rn,i.wrapS=i.wrapT=n.clamp?$n:hs,i.magFilter=gn,i.minFilter=jn,i.generateMipmaps=!0,i.anisotropy=n.aniso||8,i.needsUpdate=!0,i}function yr(s,t,e){let n=Array.from({length:t*t},()=>e()),i=new Float32Array(s*s);for(let r=0;r<s;r++)for(let o=0;o<s;o++){let a=o/s*t,c=r/s*t,l=Math.floor(a),h=Math.floor(c),u=a-l,d=c-h;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=(p,v)=>n[v%t*t+p%t];i[r*s+o]=At(At(f(l,h),f(l+1,h),u),At(f(l,h+1),f(l+1,h+1),u),d)}return i}function _d(s,t,e){let n=new Uint8Array(t*t*4),i=(r,o)=>s[(o+t)%t*t+(r+t)%t];for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=(i(o-1,r)-i(o+1,r))*e,c=(i(o,r-1)-i(o,r+1))*e,l=Math.hypot(a,c,1),h=(r*t+o)*4;n[h]=(a/l*.5+.5)*255,n[h+1]=(c/l*.5+.5)*255,n[h+2]=(1/l*.5+.5)*255,n[h+3]=255}return n}function yd(){let t=He(5),e=yr(256,128,t),n=yr(256,32,t),i=yr(256,6,t),r=new Float32Array(256*256),o=new Uint8Array(256*256*4);for(let a=0;a<256*256;a++){let c=t();r[a]=e[a]*.6+c*.5+n[a]*.2;let l=108+(e[a]-.5)*30+(c-.5)*30+(n[a]-.5)*14+(i[a]-.5)*14+(c>.99?34:0);o[a*4]=l,o[a*4+1]=l,o[a*4+2]=l*1.015,o[a*4+3]=255}return{map:_o(o,256,256,{srgb:!0,aniso:8}),normalMap:_o(_d(r,256,.7),256,256)}}function Md(){let t=He(9),e=yr(256,100,t),n=yr(256,24,t),i=yr(256,5,t),r=new Float32Array(256*256),o=new Uint8Array(256*256*4);for(let a=0;a<256*256;a++){r[a]=e[a]*.7+n[a]*.8;let c=128+(e[a]-.5)*110+(n[a]-.5)*60+(i[a]-.5)*30;o[a*4]=Rt(c,0,255),o[a*4+1]=Rt(c*1,0,255),o[a*4+2]=Rt(c*.95,0,255),o[a*4+3]=255}return{map:_o(o,256,256,{srgb:!0}),normalMap:_o(_d(r,256,1.6),256,256)}}function bd(){let[t,e]=Hn(1024,512),n=He(77),i=(f,p,v)=>{e.save(),e.translate(f*256,p*256),e.beginPath(),e.rect(2,2,252,252),e.clip(),v(),e.restore()},r=(f,p,v,g,m,b)=>{e.save(),e.translate(f,p),e.rotate(m),e.fillStyle=b,e.beginPath(),e.moveTo(-v,0),e.quadraticCurveTo(0,-g,v,0),e.quadraticCurveTo(0,g,-v,0),e.fill(),e.restore()},o=(f,p=0)=>`rgb(${Rt(f*.94+p,0,255)|0},${Rt(f,0,255)|0},${Rt(f*.72,0,255)|0})`;i(0,0,()=>{e.strokeStyle="rgb(66,56,44)";for(let f=0;f<16;f++){let p=n()*6.28,v=40+n()*70;e.lineWidth=2.4,e.beginPath(),e.moveTo(128,134),e.quadraticCurveTo(128+Math.cos(p)*v*.5+n()*12,134+Math.sin(p)*v*.5,128+Math.cos(p)*v,134+Math.sin(p)*v),e.stroke()}for(let f=0;f<3;f++)for(let p=0;p<420;p++){let v=n()*6.28,g=Math.pow(n(),.55)*116*(.72+.28*Math.sin(v*5+1)),m=128+Math.cos(v)*g,b=128+Math.sin(v)*g*.92;r(m,b,5+n()*5,3.4+n()*3,n()*6.28,o(70+f*42+(128-b)*.32+n()*46,n()*12))}}),i(1,0,()=>{for(let f=0;f<15;f++){let p=-.1+f/14*3.34+(n()-.5)*.2,v=70+n()*52,g=Math.cos(p)*v,m=-Math.sin(p)*v*.86+40;e.strokeStyle="rgb(80,62,46)",e.lineWidth=2.2,e.beginPath(),e.moveTo(128,168),e.lineTo(128+g,128+m),e.stroke();for(let b=0;b<90;b++){let w=.2+n()*.85,M=128+g*w,T=168+(m-40)*w,R=p+(n()-.5)*2.6,S=11+n()*13;e.strokeStyle=o(64+n()*86+(128-T)*.25,0),e.lineWidth=1.3,e.beginPath(),e.moveTo(M,T),e.lineTo(M+Math.cos(R)*S,T-Math.sin(R)*S),e.stroke()}}}),i(2,0,()=>{e.strokeStyle="rgb(74,62,50)",e.lineWidth=9,e.beginPath(),e.moveTo(128,256),e.lineTo(128,130),e.stroke(),e.lineWidth=4;for(let p=0;p<7;p++)e.beginPath(),e.moveTo(128,190-p*9),e.lineTo(128+(p%2?1:-1)*(36+n()*26),140-p*11),e.stroke();let f=[];for(let p=0;p<15;p++){let v=n()*6.28,g=Math.sqrt(n());f.push([128+Math.cos(v)*g*68,100+Math.sin(v)*g*62,26+n()*20])}f.sort((p,v)=>v[1]-p[1]);for(let[p,v,g]of f)for(let m=0;m<230;m++){let b=n()*6.28,w=Math.pow(n(),.6)*g,M=p+Math.cos(b)*w,T=v+Math.sin(b)*w;r(M,T,2.6+n()*2.6,2+n()*1.6,n()*6.28,o(66+(v+g-T)/g*46+(128-v)*.34+n()*40,n()*10))}}),i(3,0,()=>{e.strokeStyle="rgb(78,60,46)",e.lineWidth=6,e.beginPath(),e.moveTo(128,256),e.lineTo(128,20),e.stroke();for(let f=0;f<26;f++){let p=226-f*8.3,v=(1-f/27)*78*(.8+n()*.35)+4;for(let g=0;g<120;g++){let m=(n()-.5)*2,b=128+m*v,w=p+Math.abs(m)*v*.34-n()*8;e.strokeStyle=o(48+(1-Math.abs(m))*26+n()*62,0),e.lineWidth=1.5,e.beginPath(),e.moveTo(b,w),e.lineTo(b+(m>0?1:-1)*(3+n()*7),w+3+n()*5),e.stroke()}}}),i(0,1,()=>{for(let f=0;f<260;f++){let p=14+n()*228,v=60+n()*165*(1-Math.abs(p-128)/190),g=(n()-.5)*60;e.strokeStyle=o(74+n()*118,8+n()*26),e.lineWidth=1.6+n()*2.2,e.beginPath(),e.moveTo(p,256),e.quadraticCurveTo(p+g*.2,256-v*.6,p+g,256-v),e.stroke()}}),i(1,1,()=>{for(let f=0;f<60;f++){let p=40+n()*176,v=130+n()*105,g=(n()-.3)*70;e.strokeStyle=`rgb(${150+n()*50|0},${132+n()*40|0},${88+n()*30|0})`,e.lineWidth=1.8,e.beginPath(),e.moveTo(p,256),e.quadraticCurveTo(p,256-v*.7,p+g,256-v),e.stroke();for(let m=0;m<24;m++){let b=n();e.strokeStyle=`rgba(${220+n()*35|0},${206+n()*30|0},${176+n()*30|0},.9)`,e.lineWidth=1.5;let w=p+g*(.72+b*.32),M=256-v*(.8+b*.22);e.beginPath(),e.moveTo(w,M),e.lineTo(w+4+n()*12,M+3+n()*9),e.stroke()}}}),i(2,1,()=>{for(let f=0;f<3;f++)for(let p=0;p<520;p++){let v=n()*3.3-.08,g=Math.pow(n(),.5)*(88+22*Math.sin(v*6)),m=128+Math.cos(v)*g*1.08,b=246-Math.sin(v)*g*1.35;r(m,b,4+n()*4,2.6+n()*2.4,n()*6.28,o(58+f*36+(250-b)*.3+n()*42,n()*10))}}),i(3,1,()=>{let f=(p,v,g,m,b)=>{if(m<6)return;let w=p+Math.cos(g)*m,M=v-Math.sin(g)*m;e.strokeStyle=`rgb(${88+n()*24|0},${76+n()*20|0},${66+n()*16|0})`,e.lineWidth=b,e.beginPath(),e.moveTo(p,v),e.lineTo(w,M),e.stroke();let T=b>5?3:2;for(let R=0;R<T;R++)f(w,M,g+(n()-.5)*1.25,m*(.66+n()*.2),b*.66)};f(128,256,1.57,54,9)});let a=e.getImageData(0,0,256*4,256*2),c=a.data,l=[];for(let f=0;f<2;f++)for(let p=0;p<4;p++){let v=0,g=0,m=0,b=0;for(let w=0;w<256;w+=3)for(let M=0;M<256;M+=3){let T=((f*256+w)*256*4+p*256+M)*4;c[T+3]>200&&(v+=c[T],g+=c[T+1],m+=c[T+2],b++)}l.push([v/b,g/b,m/b])}let h=new Uint8Array(c.length),u=256*4,d=256*2;for(let f=0;f<d;f++)for(let p=0;p<u;p++){let v=(f*u+p)*4,g=((d-1-f)*u+p)*4,m=l[(f>=256?4:0)+Math.floor(p/256)],b=c[v+3]/255;for(let w=0;w<3;w++)h[g+w]=At(m[w],c[v+w],b>.02?1:0);h[g+3]=c[v+3]}return _o(h,u,d,{srgb:!0,clamp:!0,aniso:2})}function wd(){let[s,t]=Hn(64,64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.12,"rgba(255,255,255,.62)"),e.addColorStop(.35,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),ii(s)}function In(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Qt,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Sd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let p=Sd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Sd(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new re(o,e,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let v=h.getComponent(d,p);a.setComponent(d+u,p,v)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Gh(s,t){let e=t?16:9,n=[],i=(l,h,u=0,d=0)=>{let f=l.attributes.position.count,p=new Float32Array(f*3);for(let v=0;v<f;v++)p.set([h,u,d],v*3);l.setAttribute("aP",new re(p,3)),l.deleteAttribute("uv"),n.push(l.index?l.toNonIndexed():l)},r=(l,h,u,d,f,p,v={})=>{let g=new Oe(h,l,u,e,1);return v.sz&&g.scale(1,1,v.sz),v.rz&&g.rotateZ(v.rz),g.translate(d,f,p),g},o=s?.02:0,a=s?.47:.84;if(i(r(.155,.19,.56,0,a+.3,0,{sz:1.28}),1),i(new An(.185,e,t?10:6).scale(1,.55,1.28).translate(0,a+.57,0),1),i(r(.05,.05,.1,0,a+.68,0),0),i(new An(.108,t?28:14,t?20:11).scale(1.02,1.2,.94).translate(.012,a+.82,0),0,0,a+.82),t)for(let l of[-1,1])i(new An(.024,8,6).scale(.7,1.2,.5).translate(.004,a+.8,l*.101),0);for(let l of[-1,1])s?(i(r(.085,.075,.44,.2,a+.02,l*.1,{rz:Math.PI/2}),2),i(r(.055,.07,.42,.42,.25,l*.1),2),i(new be(.24,.07,.09).translate(.46,.035,l*.1),4),i(r(.045,.05,.5,.12,a+.33,l*.235,{rz:.42}),1)):(i(r(.062,.085,.8,0,.44,l*.095),2,l,a),i(new be(.24,.075,.095).translate(.04,.038,l*.095),4,l,a),i(r(.042,.052,.56,0,a+.29,l*.262),1,-l*.8,a+.56),i(new An(.045,6,5).translate(0,a-.01,l*.268),0,-l*.8,a+.56));return s||i(new be(.15,.36,.27).translate(-.22,a+.36,0),5),In(n)}var Xl=null;function sx(){if(Xl)return Xl;let s=(t={})=>Ie(new we({roughness:.85,envMapIntensity:.7}),{key:"people"+(t.k||""),inside:t.inside,noHL:t.inside,vHead:"attribute vec3 aP; attribute vec4 iP; varying vec3 vK,vHd; varying vec4 vI; uniform float uTime;",vert:"vK=aP; vI=iP; vHd=vec3(9.); if(aP.x<.5&&aP.y==0.&&aP.z>.1){ vHd=(position-vec3(.012,aP.z,0.))/vec3(.11,.13,.101); vec3 hd=normalize(vHd); float fm=step(.5,fract(iP.y*5.3)); float hr=hd.y*.86-hd.x*.62-(fm>.5?.30*0.:.10)+(fm>.5?smoothstep(.2,-.5,hd.x)*.55:0.); transformed+=(hd*vec3(.10,.12,.10))*smoothstep(-.02,.22,hr)*(iP.w>1.5?.22:.13+.05*fm); } float ph=uTime*5.4*(.85+iP.y*.3)+iP.z*40.; if(iP.w>.5&&iP.w<1.5){ float a=sin(ph)*.46*aP.y; float dy=transformed.y-aP.z; if(aP.y!=0.){ transformed.x+=-dy*sin(a)*-1.; transformed.y=aP.z+dy*cos(a); } transformed.y+=abs(cos(ph))*.025; } else if(aP.y==0.){ transformed.x+=sin(uTime*.7+iP.z*30.)*.010*transformed.y; } if(aP.x>4.5&&iP.y>.45) transformed=vec3(0.,.9,0.);",fHead:"varying vec3 vK,vHd; varying vec4 vI;",frag:"float k=vI.x*13.; vec3 top=k<1.?vec3(.62,.60,.56):k<2.?vec3(.05,.06,.09):k<3.?vec3(.32,.10,.09):k<4.?vec3(.10,.17,.28):k<5.?vec3(.45,.36,.24):k<6.?vec3(.13,.20,.15):k<7.?vec3(.70,.55,.20):k<8.?vec3(.25,.25,.26):k<9.?vec3(.50,.27,.20):k<10.?vec3(.72,.71,.68):k<11.?vec3(.23,.30,.40):k<12.?vec3(.34,.22,.32):vec3(.12,.12,.12); float q=fract(vI.z*7.7)*5.; vec3 bot=q<1.?vec3(.05,.055,.07):q<2.?vec3(.09,.12,.19):q<3.?vec3(.33,.29,.22):q<4.?vec3(.16,.16,.16):vec3(.20,.24,.31); vec3 hair=mix(vec3(.018,.015,.013),vec3(.10,.055,.03),step(.75,fract(vI.y*9.1))); vec3 c=vK.x<.5?vec3(.56,.36,.25):vK.x<1.5?top:vK.x<2.5?bot:vK.x<3.5?hair:vK.x<4.5?mix(vec3(.03),vec3(.6),step(.6,fract(vI.z*3.3))):mix(vec3(.06,.07,.08),vec3(.35,.16,.10),step(.5,fract(vI.z*5.))); if(vI.w>1.5&&vK.x>.5&&vK.x<1.5){ c=vec3(.95,.34,.03); } if(vHd.x<5.){ vec3 hd=normalize(vHd); float fm=step(.5,fract(vI.y*5.3)),hr=hd.y*.86-hd.x*.62-(fm>.5?0.:.10)+(fm>.5?smoothstep(.2,-.5,hd.x)*.55:0.); float w=fwidth(hr)+.01; c=mix(vec3(.60,.39,.28),vec3(.42,.25,.17),step(.7,fract(vI.x*3.1))*.6); c=mix(c,c*vec3(1.08,.86,.82),smoothstep(.34,.1,length(vec2(hd.y+.22,abs(hd.z)-.45)))*step(0.,hd.x)*.6); if(hd.x>0.){ vec2 e=vec2(abs(hd.z)-.34,hd.y+.02); c=mix(c,vec3(.03,.022,.02),smoothstep(.085,.055,length(e*vec2(1.,.82)))); c=mix(c,hair*1.3,smoothstep(.030,.012,abs(hd.y-.17+e.x*e.x*.8))*smoothstep(.17,.13,abs(e.x))*.85); c=mix(c,vec3(.42,.17,.13),smoothstep(.026,.010,abs(hd.y+.46-hd.z*hd.z*.5))*smoothstep(.20,.12,abs(hd.z))); c*=1.-.12*smoothstep(.10,.03,abs(hd.z))*smoothstep(-.32,-.22,hd.y)*smoothstep(-.12,-.22,hd.y); } vec3 hc=vI.w>1.5?vec3(.86,.80,.10):hair; c=mix(c,hc,smoothstep(0.,w,hr)); } diffuseColor.rgb=c;",out:t.inside?"outgoingLight+=gA*vec3(1.,.95,.86)*(.10+.42*uNight+uInT*.4);".replace("uInT","0."):"outgoingLight+=gA*vec3(1.,.84,.62)*vI.w*0.+gA*vec3(1.,.84,.62)*uGlow*.42;"});return Xl={stand:Gh(!1),hi:Gh(!1,1),sit:Gh(!0,1),mat:s(),matIn:s({k:"in",inside:1})},Xl}function bi(s,t={}){let e=sx(),n=t.sit?e.sit:t.inside?e.hi:e.stand,i=new Qt;for(let l in n.attributes)i.setAttribute(l,n.attributes[l]);let r=new Float32Array(s*4),o=He(t.seed||5);for(let l=0;l<s;l++)r.set([o(),o(),o(),0],l*4);let a=new Tn(r,4);i.setAttribute("iP",a),i.userData.inst=1;let c=new Bn(i,t.inside?e.matIn:e.mat,s);return c.castShadow=!t.inside,c.receiveShadow=!0,c.frustumCulled=!1,c.userData.at=a,c.userData.put=(l,h,u,d,f,p=1,v=0)=>{let g=Math.cos(f)*p,m=Math.sin(f)*p;c.instanceMatrix.array.set([g,0,-m,0,0,p,0,0,m,0,g,0,h,u,d,1],l*16),r[l*4+3]!==v&&(r[l*4+3]=v,a.needsUpdate=!0),c.instanceMatrix.needsUpdate=!0},c}var cn=It("#ecebe6"),Ed=It("#b98552"),qi=It("#c2c7c9"),Fe=It("#2c3033"),yo=It("#b9b7b0"),rx=It("#e2ad12"),ql=It("#fff0d6"),Td=It("#c9c6bd"),Mo=It("#cfe3e4"),Wt=Gi+pd,wi=yi-1.43,Is=Rs+1.43,Id={ic:"\uC0B0\uB0B4 \uB098\uB4E4\uBAA9",apt:"\uC625\uACC4 \uC5B4\uB9B0\uC774\uACF5\uC6D0",shops:"\uC804\uD1B5\uC2DC\uC7A5",plaza:"\uD658\uC2B9 \uC815\uB958\uC7A5",subway:"\uB300\uB3D9\uC5ED 1\uBC88 \uCD9C\uAD6C",ktx:"\uB300\uC804\uC5ED",terminal:"\uBCF5\uD569\uD130\uBBF8\uB110",campus:"\uD55C\uB0A8\uB300\uD559\uAD50",gov:"\uC815\uBD80\uC138\uC885\uCCAD\uC0AC",church:"\uC138\uC885\uC6D4\uB4DC\uAD50\uD68C",resid:"\uACE0\uC6B4\uB730\uACF5\uC6D0",mcd:"\uB4DC\uB77C\uC774\uBE0C\uC2A4\uB8E8",govDaejeon:"\uC815\uBD80\uB300\uC804\uCCAD\uC0AC",onsen:"\uC720\uC131\uC628\uCC9C",banseok:"\uBC18\uC11D\uC5ED 3\uBC88 \uCD9C\uAD6C",oesam:"\uC678\uC0BC \uB9C8\uC744\uD68C\uAD00",geumnam:"\uAE08\uB0A8 \uB538\uAE30\uBC2D",sejongTerminal:"\uC138\uC885\uD130\uBBF8\uB110",naseong:"\uB098\uC131 \uC5B4\uBC18\uC544\uD2B8\uB9AC\uC6C0",govSejong:"\uC815\uBD80\uC138\uC885\uCCAD\uC0AC"};Id.naseong="\uB098\uC131\uB3D9 \uAC70\uB9AC";function ox(s,t){let[e,n]=Hn(1024,512),i=s.line,r=s.hueHex,o=i.st[t.i-1],a=i.st[t.i+1],c=Cn,l="#17191b",h=(d,f,p,v=800)=>{do n.font=`${v} ${f}px ${c}`,f-=2;while(n.measureText(d).width>p&&f>12)};n.fillStyle="#f7f6f1",n.fillRect(0,0,1024,256),n.fillStyle=r,n.fillRect(0,176,1024,52),n.fillStyle="#f7f6f1",n.beginPath(),n.arc(512,202,40,0,7),n.fill(),n.strokeStyle=r,n.lineWidth=11,n.beginPath(),n.arc(512,202,33,0,7),n.stroke(),n.textAlign="center",n.textBaseline="middle",n.fillStyle=l,n.font=`700 38px 'Barlow Semi Condensed',${c}`,n.fillText(String(t.i+1),512,204),h(t.name,96,560),n.fillText(t.name,512,72),n.font=`600 32px 'Barlow Semi Condensed',${c}`,n.fillText(t.en,512,138),n.fillStyle=i.id==="A"?l:"#fff",n.textAlign="left",o&&(h(o.name,36,330,700),n.fillText(o.name,34,203)),n.textAlign="right",a&&(h(a.name,36,300,700),n.fillText(a.name,960,203),n.beginPath(),n.moveTo(974,188),n.lineTo(996,202),n.lineTo(974,216),n.fill()),n.fillStyle="#0b0d0e",n.fillRect(0,256,512,128),n.textAlign="left",n.fillStyle="#ffb02e",n.font=`700 46px ${c}`,n.fillText(i.st[i.st.length-1].name,24,300),n.fillStyle="#8fe06a",n.textAlign="right",n.fillText("\uACE7 \uB3C4\uCC29",490,300),n.fillStyle="#ffb02e",n.textAlign="left",n.font=`600 34px ${c}`,n.fillText(t.i<i.st.length-1?`\uB2E4\uC74C \uC5ED ${a.name}`:"\uC774 \uC5ED\uC774 \uC885\uC810\uC785\uB2C8\uB2E4",24,352),n.fillStyle=r,n.fillRect(512,256,512,128),n.fillStyle=i.id==="A"?l:"#fff",n.textAlign="center",h(t.name,78,350),n.fillText(t.name,800,322),n.beginPath(),n.arc(576,320,40,0,7),n.fill(),n.fillStyle=r,n.fillRect(550,296,52,34),n.fillRect(558,336,10,10),n.fillRect(584,336,10,10),n.fillStyle=i.id==="A"?l:"#fff",n.fillRect(556,302,40,14);let u=Id[t.land]||t.name;return n.fillStyle="#20343c",n.fillRect(0,384,1024,128),n.fillStyle="#fff",h(u,88,940),n.fillText(u,512,450),Vh(ii(e,{aniso:8}))}var $l=[0,.5,1,1],Ad=[0,.25,.5,.5],Rd=[.5,.25,1,.5],bo=[0,0,1,.25];function*Pd(s,t,e,n,i,r,o,a){let c=s.line,l=e.s,h=s.hue,u=l-kn,d=l+kn,f={};s.hueHex="#"+new Tt(...h).getHexString();let p=t.Sn=new Xi(c,{uv:1}),v=Ie(new we({roughness:.45,side:De,map:ox(s,e)}),{rd:1,key:"sign",frag:"if(vRd.w<-.5&&diffuseColor.a<.5) discard;",out:"outgoingLight+=gA*(vRd.w<-.5?(headLight(vec3(0.,1.,0.),gA).r*0.+.18*uGlow+uHL*exp(-length(vWp-uHLp)*.018)*.9*step(0.,dot(vWp-uHLp,uHLf))):uGlow*.95*vRd.w);"});t.SnMat=v,yield,n.on("d",0),n.prof([[6.1,-.45],[6.1,0],[20.8,0],[20.8,-.45],[16.4,-1.1],[15.2,-1.75],[9.3,-1.75],[8.6,-1.1]],u-3,d+3,Td,k.conc,{close:!0,ends:!0}),n.on("d",1);let g=[.32,0,0,3];for(let[U,N]of[[6.2,wi],[Is,20.7]])n.prof([[U,0],[U,Wt],[N,Wt],[N,0]],u,d,yo,g,{ends:!0,step:4});n.prof([[wi-.06,Wt+.004],[wi,Wt+.004]],u,d,h,k.paint),n.prof([[Is,Wt+.004],[Is+.06,Wt+.004]],u,d,h,k.paint);for(let U of[wi-.72,Is+.42])n.prof([[U,Wt+.006],[U+.3,Wt+.006]],u+1,d-1,rx,k.matte);n.prof([[wi+.001,Wt-.16],[wi+.001,Wt-.34]],u,d,ql,[.5,0,.35,0]),yield;let m=5.1,b=21.9,w=U=>[At(m,b,U),5+2.7*Math.pow(Math.sin(Math.PI*Rt(U,0,1)),.72)-(U>.5,0)],M=U=>{let N=(U-l)/kn;return-.75*N*N+0},T=(U,N,X,q=0)=>{let tt=[];for(let lt=0;lt<=X;lt++){let ht=w(At(U,N,lt/X));tt.push([ht[0],ht[1]+q])}return tt},R=u-1.5,S=d+1.5;for(let[U,N]of[[0,.42],[.58,1]])n.on("d",0),n.prof(T(U,N,9,.3),R,S,cn,[.4,.15,0,3],{dh:M,step:3}),n.on("d",1),n.prof(T(U,N,9).reverse(),R,S,Ed,k.wood,{dh:M,step:3});n.on("d",.6);let x=w(0),_=w(1),y=w(.42),E=w(.58);n.prof([[x[0],x[1]],[x[0]-.12,x[1]+.15],[x[0],x[1]+.31]],R,S,h,k.paint,{dh:M,step:3}),n.prof([[_[0],_[1]+.31],[_[0]+.12,_[1]+.15],[_[0],_[1]]],R,S,h,k.paint,{dh:M,step:3}),n.prof([[y[0],y[1]+.31],[y[0],y[1]]],R,S,cn,k.paint,{dh:M,step:3}),n.prof([[E[0],E[1]],[E[0],E[1]+.31]],R,S,cn,k.paint,{dh:M,step:3});for(let[U,N]of[[R,-1],[S,1]])for(let[X,q]of[[0,.42],[.58,1]]){let tt=T(X,q,9),lt=tt.map(ht=>[n.v(U,ht[0],ht[1]+M(U),N,0,0,cn,k.paint),n.v(U,ht[0],ht[1]+.3+M(U),N,0,0,cn,k.paint)]);for(let ht=0;ht<lt.length-1;ht++)N<0?n.quad(lt[ht][0],lt[ht+1][0],lt[ht][1],lt[ht+1][1]):n.quad(lt[ht+1][0],lt[ht][0],lt[ht+1][1],lt[ht][1])}i.on("d",.5),i.prof(T(.42,.58,4,.2),R+.2,S-.2,Mo,[.22,0,.02,0],{dh:M,step:3}),yield;for(let U=u+1;U<=d;U+=4.2){let N=M(U),X=T(.015,.985,16,-.02),q=T(.015,.985,16,-.3);n.prof([...q.slice().reverse()],U-.07,U+.07,cn,k.paint,{dh:()=>N});for(let[tt,lt]of[[U-.07,-1],[U+.07,1]]){let ht=X.map((ot,Xt)=>[n.v(tt,q[Xt][0],q[Xt][1]+N,lt,0,0,cn,k.paint),n.v(tt,ot[0],ot[1]+N,lt,0,0,cn,k.paint)]);for(let ot=0;ot<ht.length-1;ot++)lt<0?n.quad(ht[ot][0],ht[ot+1][0],ht[ot][1],ht[ot+1][1]):n.quad(ht[ot+1][0],ht[ot][0],ht[ot+1][1],ht[ot][1])}}for(let U=u+3.1;U<=d-2;U+=8.4)for(let N of[6.75,18.6]){let X=(N-m)/(b-m),q=w(X)[1]-.25+M(U)-Wt;n.geo(s.g.cyl,U,N,Wt,cn,k.paint,{sx:.24,sz:.24,sy:q}),n.geo(s.g.cyl,U,N,Wt,Fe,k.dark,{sx:.34,sz:.34,sy:.12})}for(let U of[.17,.33,.67,.83]){let N=w(U);n.prof([[N[0]+.09,N[1]-.34],[N[0]-.09,N[1]-.34]],u+1,d-1,ql,[.5,0,.95,0],{dh:M,step:4}),n.prof([[N[0]-.09,N[1]-.34],[N[0]-.09,N[1]-.26],[N[0]+.09,N[1]-.26],[N[0]+.09,N[1]-.34]],u+1,d-1,Fe,k.dark,{dh:M,step:4})}yield;let C=Cs.map(U=>[l+U-.95,l+U+.95]).sort((U,N)=>U[0]-N[0]);for(let U of[wi-.16,Is+.16]){let N=u+1.2;for(let[X,q]of[...C,[d-1.2,0]]){if(X>N+.05){i.on("d",.4),i.box(N,X,U-.02,U+.02,Wt+.1,Wt+1.34,Mo,[.16,0,0,0],{ends:!1}),n.on("d",1),n.box(N,X,U-.04,U+.04,Wt+1.34,Wt+1.42,qi,k.steel),n.box(N,X,U-.05,U+.05,Wt,Wt+.12,qi,k.steel),n.box(N,X,U-.028,U+.028,Wt+.86,Wt+.95,h,k.paint,{ends:!1});for(let tt of[N,X])n.box(tt-.07,tt+.07,U-.1,U+.1,Wt,Wt+1.46,Fe,k.dark)}N=q}}n.on("d",1);for(let[U,N]of[[6.24,1],[20.62,-1]]){let X=(N>0,u+.4),q=d-.4;for(let[tt,lt]of N>0?[[X,q]]:[[X,l-10.6],[l-7.2,l+1.5],[l+5.4,q]]){i.on("d",.4),i.box(tt,lt,U-.02,U+.02,Wt+.2,Wt+2.3,Mo,[.13,0,0,0],{ends:!1}),n.on("d",1),n.box(tt,lt,U-.05,U+.05,Wt+2.3,Wt+2.38,qi,k.steel),n.box(tt,lt,U-.05,U+.05,Wt,Wt+.2,qi,k.steel);for(let ht=tt;ht<=lt+.01;ht+=(lt-tt)/Math.max(1,Math.round((lt-tt)/2.8)))n.box(ht-.04,ht+.04,U-.05,U+.05,Wt,Wt+2.3,qi,k.steel)}}for(let[U,N,X]of[[-13,6.72,1],[4,6.72,1],[-15,20.1,-1],[9.5,20.1,-1],[15.5,17.7,1]]){for(let q=0;q<4;q++)n.box(l+U+q*.62,l+U+q*.62+.54,N-.22,N+.22,Wt+.43,Wt+.48,q%2?h:Ed,q%2?k.paint:k.wood);n.box(l+U-.02,l+U+2.46,N-.05,N+.05,Wt+.36,Wt+.43,Fe,k.dark);for(let q of[.3,2.1])n.box(l+U+q,l+U+q+.08,N-.18,N+.18,Wt,Wt+.37,Fe,k.dark)}for(let[U,N]of[[-4.4,"#b7392f"],[-3.4,"#e9e6dc"]])n.box(l+U,l+U+.94,19.85,20.5,Wt,Wt+1.86,It(N),k.paint),n.prof([[19.84,Wt+.75],[19.84,Wt+1.66]],l+U+.1,l+U+.84,It("#e8f2f4"),[.4,0,.5,5]);yield;let D=(U,N,X,q,tt,lt,ht,ot=0)=>s.plate(p,U,N,X,q,tt,lt,"d",ht,1);for(let[U,N]of[[-15.5,18.2],[1.5,18.2],[13,18.2],[-15.5,7.35],[6,7.35]]){let X=N<8,q=X?2:3.6,tt=q/4,lt=Wt+(X?2.75:3.1);D(l+U-.05,N,lt,q,tt,$l,!1),D(l+U+.05,N,lt,q,tt,$l,!0),n.on("d",1),n.box(l+U-.045,l+U+.045,N-q/2-.03,N+q/2+.03,lt-tt/2-.03,lt+tt/2+.03,Fe,k.dark);for(let ht of[-1,1])n.box(l+U-.02,l+U+.02,N+ht*q*.36-.02,N+ht*q*.36+.02,lt+tt/2,lt+1.6,Fe,k.dark)}for(let U of[-6.5,9]){let tt=Wt+2.95;D(l+U-.05,17.4,tt,2.2,.55,Ad,!1),D(l+U+.05,17.4,tt,2.2,.55,Ad,!0),n.on("d",1),n.box(l+U-.045,l+U+.045,17.4-2.2/2-.04,17.4+2.2/2+.04,tt-.55/2-.04,tt+.55/2+.04,Fe,k.dark),n.box(l+U-.02,l+U+.02,17.4-.03,17.4+.03,tt+.55/2,tt+1.8,Fe,k.dark)}let B=(U,N,X,q,tt,lt,ht)=>{p.on("d",1);let ot=[1,1,1],Xt=[.5,0,0,0],J=ht,j=[[-1,0],[1,0],[-1,1],[1,1]].map(([vt,Pt])=>p.v(U+J*vt*q/2,N,X-tt/2+Pt*tt,0,ht,0,ot,Xt,[vt<0?lt[0]:lt[2],Pt?lt[3]:lt[1]]));p.quad(j[0],j[1],j[2],j[3])};for(let U of[-9,9.5])B(l+U,6.32,Wt+1.62,4.4,1.1,$l,1),n.on("d",1),n.box(l+U-2.26,l+U+2.26,6.2,6.3,Wt+1.02,Wt+2.22,Fe,k.dark);B(l+13.5,20.54,Wt+1.62,4.4,1.1,$l,-1),n.on("d",.4),n.box(l-4.3,l+4.3,5.02,5.2,4.6-0,6.5,Fe,k.dark),B(l,5,5.55,8.4,2.1*.8,Rd,-1),n.box(l-4.3,l+4.3,21.8,21.98,4.6,6.5,Fe,k.dark),B(l,22,5.55,8.4,2.1*.8,Rd,1),yield;{let U=Wt,N=20.9,X=23.7,q=22.4,tt=l+1.9,lt=l+15.2,ht=28;n.on("g",.7);let ot=_r+Wt,Xt=L=>At(ot,.15,Rt((L-tt-1.4)/(lt-tt-1.4),0,1));n.box(tt-.6,tt+1.4,20.6,X,ot-.35,ot,yo,k.conc);for(let L=0;L<ht;L++){let Q=At(tt+1.4,lt,L/ht),nt=Xt(Q),it=(lt-tt-1.4)/ht;n.prof([[N+.1,nt-.24],[q-.1,nt-.24]],Q,Q+it,yo,k.conc);let et=[[N+.1,nt-.24],[q-.1,nt-.24],[N+.1,nt-.24-ot/ht],[q-.1,nt-.24-ot/ht]].map(ct=>n.v(Q+it,ct[0],ct[1],1,0,0,L%2?yo:cn,k.conc));n.quad(et[2],et[3],et[0],et[1]),n.quad(et[3],et[2],et[1],et[0]),n.prof([[q+.15,nt-.2],[X-.2,nt-.2]],Q,Q+it,L%2?Fe:qi,k.steel);let pt=[[q+.15,nt-.2],[X-.2,nt-.2],[q+.15,nt-.2-ot/ht],[X-.2,nt-.2-ot/ht]].map(ct=>n.v(Q+it,ct[0],ct[1],1,0,0,Fe,k.steel));n.quad(pt[2],pt[3],pt[0],pt[1]),n.quad(pt[3],pt[2],pt[1],pt[0])}let J=L=>Xt(L)-ot;for(let L of[N,q,X])n.prof([[L-.06,ot-.9],[L-.06,ot-.05],[L+.06,ot-.05],[L+.06,ot-.9]],tt+1.4,lt,cn,k.paint,{dh:J,close:!0,ends:!0,step:2}),i.on("g",.4),i.prof([[L,ot-.05],[L,ot+.92]],tt+1.4,lt,Mo,[.16,0,0,0],{dh:J,step:2}),n.prof([[L-.05,ot+.92],[L-.05,ot+1],[L+.05,ot+1],[L+.05,ot+.92]],tt+1.4,lt,Fe,k.dark,{dh:J,close:!0,step:2});n.prof([[N-.2,ot+3],[N-.2,ot+3.14],[X+.25,ot+3.14],[X+.25,ot+3]],tt-.4,lt+.6,cn,k.panel,{dh:J,close:!0,ends:!0,step:2}),n.prof([[q+.2,ot+2.98],[q-.2,ot+2.98]],tt,lt,ql,[.5,0,.9,0],{dh:J,step:2});for(let L=tt;L<=lt+.1;L+=3.3)for(let Q of[N,X])n.box(L-.06,L+.06,Q-.06,Q+.06,J(L)+ot-.4,J(L)+ot+3.02,cn,k.paint);let j=l-10.3,vt=l-7.6,Pt=21.2,Ct=23.8,ie=ot+3;i.on("g",.7),i.box(j,vt,Pt,Ct,.4,ie,Mo,[.18,0,.05,0]),n.on("g",.7);for(let L of[j,vt])for(let Q of[Pt,Ct])n.box(L-.08,L+.08,Q-.08,Q+.08,0,ie,qi,k.steel);n.box(j-.15,vt+.15,Pt-.15,Ct+.15,ie,ie+.3,cn,k.paint),n.box(j-.15,vt+.15,Pt-.15,Ct+.15,0,.4,Td,k.conc);for(let L of[3.4,ot-.1])n.box(j,vt,Pt,Ct,L,L+.12,qi,k.steel);let fe=a()<.5?ot:.4;n.box(j+.2,vt-.2,Pt+.2,Ct-.2,fe,fe+.1,Fe,k.dark),n.box(j+.2,vt-.2,Pt+.2,Ct-.2,fe+2.3,fe+2.4,ql,[.5,0,1,0]),n.box(j+.3,vt-.3,20.6,Pt,ot-.3,ot,yo,k.conc),n.on("g",.35);for(let L=0;L<8;L++){let Q=l-20+L*.75;n.geo(Cd,Q,19.6,.5,Fe,k.dark,{ry:1.45}),n.geo(Cd,Q+.12,20.65,.5,Fe,k.dark,{ry:1.45}),n.box(Q+.02,Q+.08,19.65,20.6,.62,.68,L%3?h:It("#d8d5cc"),k.paint),n.box(Q+.03,Q+.07,19.95,20,.6,.98,Fe,k.dark),n.box(Q-.2,Q+.28,20.55,20.6,1.02,1.06,Fe,k.dark)}}for(let U=u+3;U<d;U+=9)for(let N of[8,19.4])c.pt(U,N,f),o.push([f.px,f.h+5.1,f.pz,.9,.62,.36,2.4]);yield;let O=s.lite?8:18+a.int(0,8),G=bi(O,{seed:e.i*31+7});for(let U=0;U<O;U++){let N=U%3===0,X=Cs[U%6]+(a()-.5)*2.6,q=N?Is+.8+a()*2.2:wi-.75-a()*1;c.pt(l+X,q,f),G.userData.put(U,f.px,f.h+Wt,f.pz,f.a+(N?Math.PI/2:-Math.PI/2)+(a()-.5)*.9,.93+a()*.13,0)}t.wait=G,t.waitN=O,t.g.add(G),t.st=e,s.stops=s.stops||new Map,s.stops.set(e.i,t),t.off=()=>{s.stops.get(e.i)===t&&s.stops.delete(e.i)};{let U=new Bn(s.gateGeo||(s.gateGeo=ax()),s.gateMat||(s.gateMat=Ie(new we({vertexColors:!0,roughness:.35,metalness:.2,transparent:!0,opacity:1}),{key:"gate",frag:"if(diffuseColor.b>.80&&diffuseColor.r<.7){ diffuseColor.a=.28; }",out:"outgoingLight+=gA*vec3(1.,.84,.62)*uGlow*.4;"})),Cs.length*4);U.renderOrder=2,U.castShadow=!1;let N=new me,X=new Tt(...h);t.gate=(q,tt)=>{let lt=0;for(let[ht,ot]of[[wi-.16,q],[Is+.16,tt]])for(let Xt of Cs)for(let J of[-1,1]){c.pt(l+Xt+J*(.475+ot*.86),ht,f);let j=Math.cos(f.a),vt=Math.sin(f.a);N.set(j,0,vt,f.px,0,1,0,f.h+Wt,-vt,0,j,f.pz,0,0,0,1),U.setMatrixAt(lt++,N)}U.instanceMatrix.needsUpdate=!0},t.gate(0,0),t.gateO=[0,0],U.computeBoundingSphere(),t.g.add(U)}}var Cd=new gs(.31,.022,5,16);function ax(){let s=[],t=[],e=[],n=[],i=(a,c,l,h,u,d,f)=>{let p=new be(c-a,h-l,d-u).translate((a+c)/2,(l+h)/2,(u+d)/2),v=s.length/3;s.push(...p.attributes.position.array),t.push(...p.attributes.normal.array);for(let g=0;g<24;g++)e.push(...f);for(let g of p.index.array)n.push(v+g)},r=[.55,.57,.58];i(-.47,.47,.02,.16,-.035,.035,r),i(-.47,.47,1.32,1.4,-.035,.035,r),i(-.47,-.41,.16,1.32,-.035,.035,r),i(.41,.47,.16,1.32,-.035,.035,r),i(-.41,.41,.16,1.32,-.012,.012,[.62,.8,.82]);let o=new Qt;return o.setAttribute("position",new Ot(s,3)),o.setAttribute("normal",new Ot(t,3)),o.setAttribute("color",new Ot(e,3)),o.setIndex(n),o}var Pe=It("#ecebe6"),Ld=It("#c9c6bd"),Wh=It("#b7bdc0"),wo=It("#2c3033"),Ps=It("#fff0d6"),lx=It("#8a4d38"),cx=It("#6f8f4d"),Yl=It("#33474e"),$i=It("#a5774a"),Dd=It("#4b4c4d"),Ud=[.09,.14,.04];function Nd(s,t,e,n,i,r,o,a,c,l){let h=s.line,u=e.s,d=s.hue,f={},p=t.Sn,v=h.gf(u);n.on("g",0),p.on("g",1);let g=(x,_,y,E,C,D,B={})=>{if(h.pt(u+x,_,f),!h.clear(f.px,f.pz,Math.min(Math.abs(_)-1,13))||h.river(f.px,f.pz,10))return null;let O={x:f.px,z:f.pz,y:h.land(f.px,f.pz)-.4+(Math.abs(_)-C/2<31?.75:0)+(B.y||0),a:f.a+(B.ry||0),sx:y,sy:E,sz:C,st:D,r:B.r??l(),s:u+x,u:_};return D>=0&&o.push(O),O},m=(x,_,y,E,C,D,B,O,G,U)=>{let N=Math.cos(x.a),X=Math.sin(x.a);n.wbox(x.x+_*N+y*X,x.z-_*X+y*N,x.a,E,x.y+C,x.y+D,B,O,G,{rd:[x.u,x.s,C,0],...U})},b=(x,_,y,E,C,D=!0)=>{let B=_<0?1:-1,O=[1,1,1],G=[.5,0,0,0],U=B>0?1:-1;p.on("g",.9);let N=[[-1,0],[1,0],[-1,1],[1,1]].map(([X,q])=>p.v(u+x+X*U*E/2,_+B*.07,y+q*C,0,B,0,O,G,[X<0?bo[0]:bo[2],q?bo[3]:bo[1]]));if(p.quad(N[0],N[1],N[2],N[3]),n.on("g",0),n.box(u+x-E/2-.08,u+x+E/2+.08,_-.06,_+.06,y-.08,y+C+.08,wo,k.dark),D)for(let X of[-E*.36,E*.36])n.box(u+x+X-.1,u+x+X+.1,_-.08,_+.08,0,y,wo,k.dark)},w=(x,_,y=0,E=1)=>{h.pt(u+x,_,f),a.push({x:f.px,y:f.g,z:f.pz,a:l()*6,k:E*(.85+l()*.3),t:y,r:l(),nr:1})},M=(x,_,y,E=0)=>{h.pt(u+x,_,f);let C={x:f.px,z:f.pz,y:f.g+.05,a:f.a+E,u:_,s:u+x};m(C,0,0,10.8,.45,3.1,2.45,y,k.paint),m(C,0,0,10.82,1.5,2.55,2.48,It("#14181a"),k.glass);for(let D of[-3.4,3.2])m(C,D,0,1,0,.9,2.3,wo,k.dark)},T=(x,_,y,E,C,D=Pe)=>{n.on("g",.5),n.prof([[y,C],[y,C+.28],[E,C+.42],[E,C]],u+x,u+_,D,k.panel,{close:!0,ends:!0}),n.prof([[(y+E)/2+.25,C-.01],[(y+E)/2-.25,C-.01]],u+x+1,u+_-1,Ps,[.5,0,.9,0]);for(let B=x+1.5;B<_;B+=5)n.geo(s.g.cyl,u+B,(y+E)/2,0,Wh,k.steel,{sx:.22,sz:.22,sy:C});n.on("g",0)},R={ic(){T(-22,6,-42,-30,6.2);for(let x of[-18,-13,-8,-3,2])n.box(u+x-1.1,u+x+1.1,-38,-34.6,0,2.7,Pe,k.panel);n.prof([[-46,.12],[-27,.12]],u-30,u+20,Dd,k.matte),b(-8,-29.6,6.9,11,1.38,!1)},apt(){for(let x=0;x<9;x++)w(-20+x*5,-17-x%3*3,x%4?0:2);for(let[x,_]of[[-6,-23],[2,-24]])n.box(u+x,u+x+3,_,_+3,.05,.12,It("#a4553f"),k.matte),n.box(u+x+.4,u+x+.6,_+1,_+1.2,0,2.4,d,k.paint),n.box(u+x+2.3,u+x+2.5,_+1,_+1.2,0,2.4,d,k.paint),n.box(u+x+.4,u+x+2.5,_+1,_+1.2,2.3,2.5,d,k.paint);b(10,-14.6,1.2,5.6,.7),R.towers(4,15,0)},towers(x,_,y){for(let E=0;E<x;E++){let C=g(-44+E*30,-52-E%2*16,26,(_+l.int(0,8))*2.9,11.5,y,{ry:E%2?.2:-.12});C&&m(C,0,0,8,C.sy,C.sy+3.2,6,Pe,k.matte)}},shops(){n.on("g",.8);let x=[];for(let _=0;_<=10;_++){let y=_/10*Math.PI;x.push([-22-Math.cos(y)*6,5+Math.sin(y)*2.4])}n.prof(x,u-22,u+20,Pe,k.panel),n.prof(x.slice().reverse().map(_=>[_[0],_[1]-.1]),u-22,u+20,Ps,[.6,0,.12,0]);for(let _=-21;_<21;_+=6)for(let y of[-28,-16])n.box(u+_-.12,u+_+.12,y-.12,y+.12,0,5,d,k.paint);n.on("g",0),b(0,-15.6,5,9,1.12,!1);for(let _=0;_<9;_++)n.box(u-20+_*4.4,u-17+_*4.4,-26,-23.4,0,1,$i,k.wood),n.box(u-20+_*4.4,u-17+_*4.4,-26,-23.6,1,1.25,[[.7,.2,.08],[.2,.42,.08],[.8,.5,.08],[.5,.1,.2]][_%4],k.matte);R.towers(3,13,0)},plaza(){T(-22,-2,-25,-18,4.4),T(2,22,-25,-18,4.4),M(-12,-16.4,It("#2f63a8")),M(12,-16.4,It("#3f8a4c")),b(0,-26,4.4,8,1),R.towers(3,16,0)},subway(){n.on("g",.9),n.box(u-8,u+6,-20.6,-15.6,0,1,Ld,k.conc),i.on("g",.8),i.box(u-8,u+6,-20.6,-15.6,1,3.6,It("#cfe3e4"),[.16,0,0,0]),n.prof([[-21,3.6],[-21,3.9],[-15.2,4.5],[-15.2,3.6]],u-8.6,u+7.4,d,k.paint,{close:!0,ends:!0}),n.on("g",0),b(12,-15,3.4,5.6,.7);for(let x=0;x<6;x++)w(-24+x*9,-24,0);R.towers(3,17,0)},ktx(){let x=g(0,-34,50,12,16,-1);if(x){m(x,0,0,50,0,11,16,Yl,k.glass);for(let y=-6;y<=6;y++)m(x,y*4,8.1,.35,0,11.4,.5,Pe,k.paint);m(x,0,8.2,50.4,5,5.5,.6,Pe,k.paint),m(x,0,8.15,49,.6,4.6,.1,Ps,[.5,0,.32,0])}n.on("g",.2);let _=[];for(let y=0;y<=12;y++){let E=y/12;_.push([-45+E*22,11+Math.sin(E*Math.PI)*3.2+E*2])}n.prof(_,u-28,u+28,Pe,k.panel,{step:6}),n.prof(_.slice().reverse().map(y=>[y[0],y[1]-.4]),u-28,u+28,$i,k.wood,{step:6}),n.on("g",0),b(0,-22.8,9.2,13,1.62,!1);for(let y of[-24,24]){let E=g(y,-78,24,92,24,1,{r:.71});E&&(m(E,0,0,25,92,95,25,Pe,k.panel),m(E,0,0,12,95,101,12,Wh,k.panel))}for(let y=0;y<7;y++)w(-27+y*9,-16.5,0,.9)},terminal(){let x=g(0,-34,46,15,18,1,{r:.33});x&&m(x,0,0,47,15,16,19,Pe,k.panel),T(-24,24,-24,-15.5,5.2);for(let _=0;_<5;_++)M(-18+_*9,-19.5,[It("#b5413a"),Pe,It("#2f63a8"),It("#e0a926"),It("#4b8f63")][_],Math.PI/2-.25);b(0,-24.8,9.8,13,1.62,!1)},campus(){for(let[x,_,y]of[[-30,26,11],[2,30,14.5],[34,22,11]]){let E=g(x,-42,_,y,14,3,{r:.12});E&&m(E,0,0,_+1,y,y+.6,15,Pe,k.matte)}for(let x of[-7,7])n.box(u+x-.8,u+x+.8,-16.2,-14.6,0,6.2,lx,k.matte),n.box(u+x-1,u+x+1,-16.4,-14.4,6.2,6.7,Pe,k.matte);b(0,-15,4.9,12,1.5,!1);for(let x=0;x<12;x++)w(-28+x*5.2,-20-x%2*8,x%3?0:1)},gov(){for(let x=0;x<6;x++){let _=-62+x*25,y=20+Math.sin(x*1.3)*5,E=g(_,-44-Math.sin(x*.8)*9,25.4,y,15,1,{ry:Math.cos(x*.8)*.26,r:.08});if(E){m(E,0,0,26,y,y+1,16.6,Pe,k.matte),m(E,0,0,25,y+1,y+1.25,15.4,cx,k.matte);for(let C=0;C<3;C++){let D=Math.cos(E.a),B=Math.sin(E.a),O=-9+C*9;a.push({x:E.x+O*D,y:E.y+y+1.1,z:E.z-O*B,a:C,k:.5,t:3,r:l()})}}}for(let x=0;x<12;x++)w(-30+x*5.4,-18-x%3*3,0,.9);b(0,-14.8,1,8,1)},church(){let x=g(2,-36,32,14,24,-1);if(x){m(x,0,0,32,0,11,24,Pe,k.panel),m(x,0,12.1,13,.4,9.6,.4,Yl,k.glass);for(let _=-3;_<=3;_++)m(x,_*2.1,12.4,.22,0,10.6,.5,$i,k.wood);m(x,0,0,33,11,11.7,25,It("#8b8f91"),k.panel),m(x,-4,0,18,11.7,14.6,16,Pe,k.panel),m(x,0,14.4,16,4.6,5,5.2,Pe,k.paint),m(x,0,14.4,15,4.52,4.6,4.6,Ps,[.5,0,.8,0]),m(x,19.5,7,4.2,0,27,4.2,Pe,k.panel),m(x,19.5,7,4.6,27,27.6,4.6,Wh,k.paint),m(x,19.5,7,.42,27.6,33.6,.42,Ps,[.5,0,.7,0]),m(x,19.5,7,2.9,31,31.42,.42,Ps,[.5,0,.7,0])}b(2,-21.2,5.4,9.6,1.2,!1);for(let _=0;_<10;_++)w(-24+_*5.4,-17.2,0,.85)},resid(){n.prof([[-40,.1],[-15,.1]],u-26,u+26,Ud,k.matte);for(let x=0;x<20;x++)w(-24+l()*48,-17-l()*20,l()<.3?2:0,.9);n.on("g",.4),n.box(u-3,u+3,-27,-21,.1,.5,$i,k.wood);for(let x of[-2.7,2.7])for(let _ of[-26.7,-21.3])n.box(u+x-.14,u+x+.14,_-.14,_+.14,.4,3.4,$i,k.wood);n.prof([[-28,3.3],[-24,5.4],[-20,3.3]],u-4,u+4,It("#4c4a45"),k.panel),n.on("g",0),b(12,-14.8,1.1,5.6,.7)},mcd(){let x=g(-2,-27,20,5.2,13,-1);x&&(m(x,0,0,20,0,5.2,13,It("#70665a"),k.panel),m(x,0,6.6,16,.5,3.4,.2,Yl,k.glass),m(x,0,6.72,15.4,.7,3.2,.05,Ps,[.5,0,.28,0]),m(x,0,0,21,5.2,5.9,14,It("#d9542b"),k.paint),m(x,0,7.6,17,3.7,3.95,2.4,$i,k.wood)),n.prof([[-36,.13],[-15,.13]],u-22,u+20,Dd,k.matte),n.box(u+12,u+12.4,-18.4,-18,0,8.4,wo,k.dark),b(12.2,-18,8.2,6.4,.8,!1),n.box(u+5,u+6.6,-20,-19.4,0,2.2,wo,k.dark)},govDaejeon(){for(let[x,_]of[[-40,-48],[-14,-58],[14,-58],[40,-48]]){let y=g(x,_,21,66,17,1,{r:.6});y&&(m(y,0,0,22,66,69,18,Pe,k.panel),m(y,-11.6,0,2.6,0,70,9,Pe,k.panel))}n.prof([[-40,.1],[-15,.1]],u-40,u+40,Ud,k.matte);for(let x=0;x<16;x++)w(-38+x*5,-17-x%3*5,x%5?0:2);b(0,-14.7,1.1,8,1)},onsen(){n.on("g",.8),n.box(u-9,u+9,-25,-17,0,.5,Ld,k.conc),n.box(u-7,u+7,-23.4,-18.6,.5,.52,[.1,.22,.22],[.06,0,.1,0]);for(let x of[-8.6,0,8.6])for(let _ of[-24.6,-17.4])n.box(u+x-.16,u+x+.16,_-.16,_+.16,.5,3.6,$i,k.wood);n.prof([[-26.4,3.4],[-21,5.6],[-15.6,3.4]],u-10.4,u+10.4,It("#3f4244"),k.panel),n.prof([[-15.6,3.36],[-21,5.5],[-26.4,3.36]],u-10.4,u+10.4,$i,k.wood),n.on("g",0),b(15,-14.8,2.6,6.4,.8);for(let[x,_]of[[-30,-46],[6,-50],[40,-46]]){let y=g(x,_,20,46+l()*16,17,2);y&&m(y,0,0,21,y.sy,y.sy+.9,18,Pe,k.matte)}for(let x=0;x<8;x++)w(-28+x*8,-14.6,0,.8)},banseok(){R.subway()},oesam(){let x=g(-6,-26,13,3.6,9,3,{r:.6});x&&s.gable(n,x,l);let _=g(12,-30,10,3.6,8,3);_&&s.gable(n,_,l),n.geo(s.g.cyl,u+24,-24,0,It("#5b4c3f"),k.matte,{sx:1.5,sz:1.5,sy:5});for(let y=0;y<5;y++)w(22+y*1.3,-25+y%3*1.6,1,1.5);b(-6,-19,2.6,5.6,.7)},geumnam(){for(let _=0;_<4;_++)s.green(n,t,u-24+_*0,-38-_*0,l);let x=g(4,-26,14,6.4,9,3);x&&s.gable(n,x,l),b(14,-15,2.6,5.6,.7);for(let _=0;_<8;_++)w(-26+_*7,-17,1)},sejongTerminal(){R.terminal()},naseong(){for(let[x,_,y]of[[-34,-44,62],[-8,-52,84],[20,-46,70],[44,-54,96]]){let E=g(x,_,19,y,19,5);E&&m(E,0,0,20,y,y+5,20,Pe,k.panel)}for(let x=0;x<2;x++)n.box(u-24,u+24,-26,-17.5,x*4.4,x*4.4+3.7,x?Yl:It("#3a3f42"),k.glass);for(let x=0;x<3;x++)n.box(u-25,u+25,-26.8,-16.6,x*4.4-.35,x*4.4+.12,Pe,k.paint);b(0,-16.4,9.2,9.6,1.2,!1);for(let x=0;x<8;x++)w(-26+x*7.4,-14.4,0,.7)},govSejong(){R.gov()}};(R[e.land]||R.apt)();let S=p.make();if(S){let x=new ee(S,t.SnMat);x.userData.own=1,x.receiveShadow=!0,t.g.add(x)}}var si=64,Vn=160,ri=F,hx={A:"#f2b705",B:"#1f8a5f"},ne={conc:It("#c9c6bd"),conc2:It("#a9a69d"),dark:It("#33373a"),white:It("#ecebe6"),steel:It("#b7bdc0"),rail:It("#8d9091"),slab:It("#9b9a93"),black:It("#16181a"),lamp:It("#fff0d2")},ux=`
float u=vRd.x,s=vRd.y,ur=vRd.w,dx=vX.x,bridge=vX.y; float au=fwidth(u)*.75+.004,as=fwidth(s)*.75+.01;
#define LN(c,w) (1.-smoothstep(w*.5-au*.5,w*.5+au,abs(u-(c))))
float big=ns(vRd.xy*vec2(.35,.11)+3.)*.6+ns(vRd.xy*vec2(1.3,.5))*.4; vec3 grain=texture2D(gt,vWp.xz*.23).rgb; vec3 g2=texture2D(at,vWp.xz*.42).rgb; vec3 c; gRough=.93; float wk=.4;
float cr=step(abs(dx),6.4)*step(-60.,dx);
if(u>-7.4&&u<6.){ c=vec3(.082,.080,.078)*(.55+g2.r*2.6)*mix(.82,1.12,big); float lx=mod(u+.7,3.35)-1.675; float tire=exp(-pow((abs(lx)-.78)*2.6,2.)); c*=1.-tire*.12-exp(-pow(lx*3.,2.))*.08; float ck=abs(ns(vRd.xy*vec2(.9,.33)+20.)-.5); c*=1.-.15*(1.-smoothstep(.0,.012+au*.2,ck))*smoothstep(.5,.75,ns(vRd.xy*.07+9.));
  float ad=abs(dx); float open=step(8.,ad); float ye=(LN(-.86,.12)+LN(-.54,.12))*step(13.,ad)+(LN(-7.05,.12)+LN(5.65,.12))*open; float wh=(LN(-4.05,.13)+LN(2.65,.13))*step(13.,ad)*(ad<34.?1.:step(fract(s/8.),.42));
  wh+=step(8.6,ad)*step(ad,12.2)*step(.5,fract((u+.1)/.95)); wh+=step(13.6,ad)*step(ad,14.1)*(dx<0.?step(-.4,u):step(u,-1.));
  float wear=smoothstep(.10,.5,ns(vRd.xy*vec2(5.,3.))+.35*ns(vRd.xy*17.)); wh=clamp(wh,0.,1.)*wear; ye=clamp(ye,0.,1.)*wear; c=mix(c,vec3(.72,.72,.69),wh*.92); c=mix(c,vec3(.70,.43,.05),ye*.92); gRough=mix(.93,.62,max(wh,ye)); wk=.35+.5*smoothstep(.45,.75,ns(vRd.xy*vec2(.45,.16)+40.))+tire*.2; }
else if((u>-7.72&&u<6.32)) { c=vec3(.40,.39,.37)*(.7+grain.r*.55); c*=1.-.35*(1.-smoothstep(.0,.03+as,abs(fract(s)-.5)*.0+abs(fract(s/1.)-.0))); }
else if(u>-12.2&&u<18.4){ vec2 q=vec2(u,s); if(u>14.6&&u<16.9){ c=vec3(.26,.105,.075)*(.6+g2.r*1.9)*mix(.85,1.1,big); float ln=max(LN(14.72,.08),LN(16.78,.08)); ln=max(ln,LN(15.75,.07)*step(fract(s/3.),.45)); c=mix(c,vec3(.66),ln*.85); }
  else { vec2 b=q/vec2(.22,.44); float row=floor(b.x); b.y+=mod(row,2.)*.5; vec2 f=fract(b); float jt=min(min(f.x,1.-f.x)*.22,min(f.y,1.-f.y)*.44); float t=nh(floor(b)); vec3 a1=mix(vec3(.30,.285,.265),vec3(.40,.375,.345),t); float bd=step(.72,ns(vec2(floor(u/1.32),floor(s/5.28))*1.7)); a1=mix(a1,vec3(.245,.235,.225),bd*.6); c=a1*mix(.86,1.08,big)*(.75+grain.r*.5); c*=mix(mix(.62,1.,smoothstep(.0,.012,jt)),.93,smoothstep(.02,.12,fwidth(u)+fwidth(s)*.5)); float ta=max(LN(-9.9,.3),LN(8.3,.3)); c=mix(c,vec3(.60,.43,.07)*(.8+.3*step(.3,fract(s*3.3))),ta*.9); }
  if(cr>0.) c=vec3(.082,.080,.078)*(.55+g2.r*2.6)*mix(.82,1.12,big); if(u>7.8&&u<17.) c*=.93; }
else { vec3 gr=uGrass*(.35+grain.g*1.5)*(.7+big*.6); vec3 pv=vec3(.27,.26,.245)*(.6+grain.r*.8)*mix(.85,1.1,big); vec2 f=fract(vec2(u,s)/2.4); pv*=1.-.18*(1.-smoothstep(.0,.02+au,min(f.x,1.-f.x)))-.18*(1.-smoothstep(.0,.02+as,min(f.y,1.-f.y))); float e=smoothstep(.42,.58,ur+(ns(vRd.xy*.2)-.5)*.3); c=mix(gr,pv,e); if(cr>0.&&ur>.4) c=vec3(.082,.080,.078)*(.55+g2.r*2.6); gRough=1.; }
if(bridge>.5&&(u<-12.6||u>18.8)) discard;
{ float under=smoothstep(7.2,9.,u)*smoothstep(17.6,15.6,u); gAO=1.-.42*under; }
{ float dry=smoothstep(7.4,8.6,u)*smoothstep(17.2,16.,u); float w=uWet*(1.-dry*.85); float pud=w*smoothstep(.3,.95,wk)*step(-7.4,u)*step(u,6.); c*=1.-w*.40-pud*.12; gRough=mix(gRough,mix(.45,.07,pud),w); gFlat=pud;
  float lx=mod(u+.7,3.35)-1.675; float tr=exp(-pow((abs(lx)-.76)*2.,2.))*step(-7.4,u)*step(u,6.); float sn=uSnowy*(1.-dry)*clamp(1.12-tr*1.5*step(-7.4,u)+(ns(vRd.xy*vec2(1.2,.5))-.5)*.7-step(-7.4,u)*step(u,6.)*(1.4-uSnowy*1.5)*.55,0.,1.); c=mix(c,vec3(.80,.83,.88)*mix(.9,1.05,big),sn*.93); gRough=mix(gRough,.8,sn); }
diffuseColor.rgb=c;`,fx=`
vec3 bn=abs(vBn); float u=bn.x>.5?vBp.z:vBp.x,v=vBp.y; float sd=floor(vBj.y*1024.+.5)/1024.; float W=floor((bn.x>.5?vBi.z:vBi.x)*32.+.5)/32.,H=vBi.y; float st=floor(vBj.x+.1); float side=step(.5,bn.x);
float hs=fract(sd*13.7),h2=fract(sd*37.3),h3=fract(sd*71.9); float px=fwidth(u)*.7+.008,py=fwidth(v)*.7+.008; float fade=smoothstep(1.4,.35,py);
vec3 wall=vec3(.6),glass=vec3(.03,.038,.044); float win=0.,lit=0.,mull=0.; vec3 lc=vec3(1.); float fh=3.1; vec2 id=vec2(0.); float gz=0.; 
if(st<.5){ // \uC544\uD30C\uD2B8: \uAC00\uB85C\uB85C \uC774\uC5B4\uC9C4 \uBC1C\uCF54\uB2C8 \uCC3D, \uC606\uBCBD\uC740 \uB9C9\uD78C \uBCBD\uC5D0 \uB760
  fh=2.9; vec3 base=mix(vec3(.80,.78,.73),vec3(.72,.70,.68),hs); vec3 acc=h2<.25?vec3(.50,.36,.26):h2<.5?vec3(.30,.36,.40):h2<.75?vec3(.58,.50,.38):vec3(.35,.40,.33); wall=base;
  float un=max(floor(W/11.5),1.); float uw=W/un; float x=(u+W*.5)/uw; float ux=fract(x)*uw; id=vec2(floor(x),floor(v/fh)); float fy=fract(v/fh)*fh;
  if(side<.5){ float core=step(abs(ux-uw*.5),1.35); float b0=step(.35,ux)*step(ux,uw-.35)*(1.-core); float wy=smoothstep(.95-py,.95+py,fy)*smoothstep(2.55+py,2.55-py,fy); win=b0*wy; id.x=id.x*2.+step(uw*.5,ux); mull=1.-smoothstep(.035,.035+px,abs(fract((ux+.2)/1.55)-.5)*1.55); 
    float slab=smoothstep(.16+py,.16,fy)+smoothstep(fh-.05-py,fh-.05,fy); wall=mix(wall,base*.86,b0*step(fy,.95)); wall*=1.-.22*slab*b0; if(core>0.){ wall=acc*1.05; win=smoothstep(.5,.5+px,.62-abs(ux-uw*.5))*smoothstep(1.2-py,1.2+py,fy)*smoothstep(2.3+py,2.3-py,fy); }
    lit=step(1.-.55*uNight,nh(id+sd*37.)); lc=mix(vec3(1.,.76,.48),vec3(.92,.96,1.),step(.6,nh(id.yx+sd*11.))); }
  else { float bnd=step(abs(u),W*.17); wall=mix(base,acc,bnd); float w2=step(abs(abs(u)-W*.33),.45); win=w2*smoothstep(1.2-py,1.2+py,fy)*smoothstep(2.3+py,2.3-py,fy); lit=step(1.-.35*uNight,nh(id+sd*17.)); lc=vec3(1.,.8,.55); }
  float top=step(H-fh*2.,v); wall=mix(wall,acc*.95,top*(1.-win)); float bot=step(v,fh*2.); wall=mix(wall,vec3(.42,.40,.37),bot); }
else if(st<1.5){ // \uC720\uB9AC \uC0AC\uC625
  fh=3.8; float cw=1.5; float n=max(floor(W/cw),1.); cw=W/n; id=vec2(floor((u+W*.5)/cw),floor(v/fh)); float fx=fract((u+W*.5)/cw)*cw,fy=fract(v/fh)*fh; wall=mix(vec3(.34,.35,.36),vec3(.62,.60,.56),step(.5,hs)); float fin=h2>.5?.16:.05; win=smoothstep(fin-px,fin+px,fx)*smoothstep(cw-px,cw-px*3.-.01,fx)*smoothstep(.75-py,.75+py,fy)*smoothstep(fh-.02,fh-.1-py,fy); glass=mix(vec3(.030,.050,.062),vec3(.045,.05,.05),hs); lit=step(1.-.5*uNight,nh(vec2(floor(id.x/3.),id.y)+sd*31.)); lc=mix(vec3(1.,.88,.7),vec3(.86,.94,1.),step(.5,nh(id.yy+sd))); }
else if(st<2.5){ // \uC0C1\uAC00
  fh=3.6; float cw=2.7; float n=max(floor(W/cw),1.); cw=W/n; id=vec2(floor((u+W*.5)/cw),floor(v/fh)); float fx=fract((u+W*.5)/cw)*cw,fy=fract(v/fh)*fh; wall=hs<.2?vec3(.34,.19,.14):hs<.4?vec3(.62,.59,.53):hs<.6?vec3(.27,.28,.30):hs<.8?vec3(.66,.64,.61):vec3(.45,.39,.32); float q=h2<.5?.0:.32; win=smoothstep(q-px,q+px,fx)*smoothstep(cw-q+px,cw-q-px,fx)*smoothstep(.95-py,.95+py,fy)*smoothstep(2.75+py,2.75-py,fy)*(side>.5?step(abs(u),W*.2):1.); mull=1.-smoothstep(.03,.03+px,abs(fx-cw*.5)); vec2 t=fract(vec2(u,v)/vec2(.3,.1)); if(hs<.2||hs>.8) wall*=mix(1.,.86+.14*step(.08,t.x)*step(.12,t.y),smoothstep(.10,.02,px)); lit=step(1.-.5*uNight,nh(id+sd*41.)); lc=mix(vec3(1.,.82,.58),vec3(.88,.95,1.),step(.45,nh(id.yx+sd*3.)));
  if(v<3.7&&side<.5){ float bay=max(floor(W/5.2),1.); float bx=(u+W*.5)/W*bay; float f=fract(bx); float bi=floor(bx); win=step(.03,f)*step(f,.97)*step(.25,v)*step(v,2.95); mull=1.-smoothstep(.04,.04+px,abs(fract(bx*3.)-.5)*W/bay/3.); glass=vec3(.05); lit=step(.22,nh(vec2(bi,sd*91.)))*(.25+.75*max(uNight,.12)); lc=mix(vec3(1.,.80,.56),vec3(.84,.93,1.),step(.6,nh(vec2(bi,sd*17.))))*(.45+.8*ns(vec2(u*1.8,v*1.4)+sd*20.)); wall=vec3(.16); } }
else if(st<3.5){ // \uBE4C\uB77C, \uB0AE\uC740 \uC9D1
  fh=2.8; float cw=3.1; float n=max(floor(W/cw),1.); cw=W/n; id=vec2(floor((u+W*.5)/cw),floor(v/fh)); float fx=fract((u+W*.5)/cw)*cw,fy=fract(v/fh)*fh; wall=hs<.45?vec3(.40,.22,.16):hs<.7?vec3(.62,.57,.49):vec3(.55,.53,.50); vec2 t=fract(vec2(u,v)/vec2(.24,.08)+vec2(.5*mod(floor(v/.08),2.),0.)); wall*=mix(.96,.84+.18*step(.07,t.x)*step(.14,t.y),smoothstep(.08,.015,px)); win=smoothstep(.75-px,.75+px,fx)*smoothstep(cw-.75+px,cw-.75-px,fx)*smoothstep(1.-py,1.+py,fy)*smoothstep(2.25+py,2.25-py,fy); mull=1.-smoothstep(.03,.03+px,abs(fx-cw*.5)); lit=step(1.-.5*uNight,nh(id+sd*29.)); lc=vec3(1.,.78,.5); }
else if(st<4.5){ // \uACF5\uC7A5, \uCC3D\uACE0
  wall=hs<.4?vec3(.46,.52,.56):hs<.7?vec3(.66,.66,.63):vec3(.35,.42,.44); wall*=.88+.14*step(.5,fract(u*1.6)); float hb=smoothstep(H*.62-py,H*.62+py,v)*smoothstep(H*.82+py,H*.82-py,v); win=hb*step(.06,fract(u/3.))*step(abs(u),W*.44); lit=.4*uNight; lc=vec3(1.,.9,.7); float dr=step(abs(fract(u/9.)-.5),.22)*step(v,4.2)*(1.-side); wall=mix(wall,vec3(.24,.27,.30)*(.8+.3*step(.5,fract(v*3.))),dr); }
else { // \uC0C8 \uB3C4\uC2DC\uC758 \uD0D1: \uCE35\uB9C8\uB2E4 \uC5C7\uAC08\uB9B0 \uD770 \uD2C0
  fh=3.3; float cw=2.2; float n=max(floor(W/cw),1.); cw=W/n; id=vec2(floor((u+W*.5)/cw),floor(v/fh)); float fx=fract((u+W*.5)/cw)*cw,fy=fract(v/fh)*fh; float k=nh(vec2(floor(id.x/2.),floor(id.y/3.))+sd*7.); wall=mix(vec3(.82,.81,.78),mix(vec3(.24,.25,.27),vec3(.55,.45,.34),step(.6,h2)),step(.62,k)); float e=.16+.5*step(.7,nh(id*vec2(1.,3.1)+sd)); win=smoothstep(.14-px,.14+px,fx)*smoothstep(cw-e+px,cw-e-px,fx)*smoothstep(.5-py,.5+py,fy)*smoothstep(3.02+py,3.02-py,fy); lit=step(1.-.52*uNight,nh(id+sd*53.)); lc=mix(vec3(1.,.80,.55),vec3(.90,.95,1.),step(.62,nh(id.yx+sd))); }
win*=step(bn.y,.5)*step(v,H-.45); float gr=ns(vec2(u*.5,v*.12)+sd*9.)*.22+ns(vec2(u*3.,v*.4))*.10; wall*=1.06-gr; wall*=mix(1.,.8,smoothstep(2.5,0.,v));
float jt=.55+.9*nh(id+3.3); vec3 gl=glass*(1.+.8*nh(id+9.)); float cur=step(.58,nh(id*1.7+sd*5.))*(1.-lit); gl=mix(gl,vec3(.34,.33,.30)*.5,cur*.55);
diffuseColor.rgb=mix(wall,mix(gl,wall*.5,mull*.75),win*mix(.88,1.,fade)); gRough=mix(.88,.06+.12*nh(id+5.),win*(1.-mull)*(1.-cur*.6)); gEm=lc*win*(1.-mull*.7)*lit*jt*uNight*.62; if(st>1.5&&st<2.5&&v<3.7&&side<.5) gEm=lc*win*(1.-mull*.6)*lit*.8; gEm*=mix(.72,1.,fade);
if(bn.y>.5){ diffuseColor.rgb=mix(vec3(.24,.27,.24),vec3(.33,.32,.30),step(.4,hs))*(.8+.35*ns(vBp.xz*.6)); gEm=vec3(0.); gRough=.95; if(st>3.5&&st<4.5) diffuseColor.rgb=wall*.8; }
gEm+=diffuseColor.rgb*vec3(1.,.72,.44)*exp(-v*.16)*uLamp.z*.16; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.83,.88),uSnowy*step(.5,bn.y)*.9);`,Zl=class{constructor(t,e,n={}){this.scene=t,this.r=e,this.root=new Se,t.add(this.root),this.lite=n.lite||0,this.chunks=new Map,this.tiles=new Map,this.season="summer",this.lines={};let i=yd(),r=Md();this.tx={as:i,gr:r,fol:bd(),glow:wd()},this.uS={uGrass:{value:new Tt},uField:{value:new Tt},uFieldB:{value:new Tt},uPaddy:{value:0},uF:{value:[0,1,2,3].map(()=>new Tt)},gt:{value:r.map},at:{value:i.map}},this.mats(),this.geos()}mats(){let t=this.uS;this.stat=xd(),this.glass=vd(),this.road=Ie(new we({map:this.tx.gr.map,roughness:.93,envMapIntensity:.9}),{rd:1,key:"road",uniforms:t,vHead:"attribute vec2 aX; varying vec2 vX;",vert:"vX=aX;",fHead:"varying vec2 vX; uniform sampler2D gt,at; uniform vec3 uGrass; float gFlat=0.,gAO=1.;",frag:ux,out:`reflectedLight.indirectDiffuse*=1.; outgoingLight*=mix(1.,gAO,.75); ${xo} outgoingLight*=mix(1.,csh,.8);`}),this.land=Ie(new we({map:this.tx.gr.map,normalMap:this.tx.gr.normalMap,roughness:1,envMapIntensity:.6}),{rd:1,key:"land",uniforms:t,vHead:"attribute vec4 aC; varying vec4 vC;",vert:"vC=aC;",fHead:"varying vec4 vC; uniform vec3 uGrass,uField,uFieldB; uniform float uPaddy; float gMir=0.;",frag:`if(vRd.w>.5&&vRd.y>uTun.x-.5&&vRd.y<uTun.y+.5&&abs(vRd.x-2.6)<16.6&&vRd.z<14.4) discard;
vec3 t=diffuseColor.rgb; float b=ns(vWp.xz*.35)*.5+ns(vWp.xz*1.7)*.3+ns(vWp.xz*.06)*.4; vec3 gr=uGrass*(.35+t.g*1.5)*(.62+b*.72); vec3 c=mix(gr,vC.rgb*vC.rgb*(.4+t.g*1.4)*(.7+b*.5),1.-vC.a);
float fw=clamp((vC.a-.55)*4.,0.,1.); if(fw>0.){ vec2 q=vWp.xz+vec2(ns(vWp.zz*.012)*18.,ns(vWp.xx*.014)*14.); vec2 sz=vec2(26.,58.); vec2 id=floor(q/sz); vec2 f=fract(q/sz)*sz; float e=min(min(f.x,sz.x-f.x),min(f.y,sz.y-f.y)); float k=nh(id); vec3 fc=mix(uField,uFieldB,smoothstep(.25,.8,k)); float row=.86+.2*smoothstep(.2,.8,abs(fract(f.x*.9)-.5)*2.)*smoothstep(.6,.1,fwidth(f.x)); fc*=row*(.55+t.g*.9)*(.85+.3*k); float bank=1.-smoothstep(.7,1.5+fwidth(e),e); fc=mix(fc,uGrass*(.4+t.g*1.2),bank); c=mix(c,fc,fw); float mir=uPaddy*fw*(1.-bank)*step(.35,k); c=mix(c,vec3(.05,.055,.04),mir*.8); gRough=mix(1.,.08,mir); gMir=mir; }
float sl=smoothstep(.86,.62,normalize(vWn).y); c=mix(c,vec3(.24,.21,.17)*(.4+t.g*1.2),sl*.6*(1.-fw)); c*=1.-uWet*.3; c=mix(c,vec3(.80,.83,.88)*(.8+.3*t.g),uSnowy*smoothstep(.55,.85,normalize(vWn).y)*smoothstep(1.,.5,1.-uSnowy+ns(vWp.xz*.5)*.6)*.94); diffuseColor.rgb=c;`,normal:"normal=normalize(mix(normal,normalize(vNormal),clamp(gMir+smoothstep(60.,240.,length(vViewPosition)),0.,1.)));",out:`${xo} outgoingLight*=csh;`}),this.bld=Ie(new we({color:16777215,envMapIntensity:1.15}),{key:"bld",vHead:"attribute vec4 iB; attribute vec2 iJ; varying vec4 vBi; varying vec2 vBj; varying vec3 vBp,vBn;",vert:"vBi=iB; vBj=iJ; vBp=position*iB.xyz; vBn=normal;",fHead:"varying vec4 vBi; varying vec2 vBj; varying vec3 vBp,vBn;",frag:fx,out:`${xo} outgoingLight*=mix(1.,csh,.6);`}),this.fol=Ie(new we({map:this.tx.fol,side:De,alphaTest:.42,roughness:1,envMapIntensity:.7}),{key:"fol",uniforms:t,vHead:"attribute vec2 iT; varying vec2 vT; uniform float uTime; varying float vHy;",vert:"vT=iT; vHy=position.y; { float sw=uTime*1.2+instanceMatrix[3].x*.7+instanceMatrix[3].z*.5; transformed.x+=sin(sw+position.y)*.016*position.y; transformed.z+=cos(sw*.8+position.x)*.011*position.y; }",fHead:"varying vec2 vT; varying float vHy; uniform vec3 uF[4];",frag:"float lu=dot(diffuseColor.rgb,vec3(.3,.6,.1)); vec3 tn=vT.x<.5?mix(uF[0],uF[1],step(.62,vT.y)):mix(uF[2],uF[3],step(.55,vT.y)); if(vT.x>1.5) tn=vec3(.30,.46,.20); if(vT.x>2.5) tn=uGrassT; tn*=.8+.4*fract(vT.y*17.3); vec3 raw=diffuseColor.rgb*.8; float leaf=smoothstep(.95,1.25,diffuseColor.g/max(diffuseColor.r,.001)); diffuseColor.rgb=mix(raw,tn*lu*2.35,vT.x>3.5?0.:max(leaf,.0)); gRough=1.; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.82,.87),step(.9,uSnowy)*clamp(.2+.55*smoothstep(-.35,.75,normalize(vWn).y)+(ns(vWp.xz*2.3+vWp.y*3.1)-.5)*.75,0.,.86));".replace("uGrassT","uF[1]"),normal:"normal=normalize(vNormal)*(gl_FrontFacing?1.:1.);",out:`outgoingLight+=gA*directionalLights[0].color*pow(max(dot(-gV,uSun),0.),3.)*.07; ${xo} outgoingLight*=mix(1.,csh,.7); gEm=vec3(0.); outgoingLight+=gA*uLampC*uLamp.z*.14*step(vT.x,.5);`}),this.trunk=Ie(new we({color:5983295,roughness:1,envMapIntensity:.5}),{key:"trunk"}),this.pts=new Re({transparent:!0,depthWrite:!1,blending:_s,uniforms:{map:{value:this.tx.glow},k:{value:400},uFogD:ae.uFogD,gain:{value:1}},vertexShader:"attribute vec4 aC; varying vec3 vC; uniform float k,uFogD; void main(){ vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; float d=-m.z; vC=aC.rgb*exp(-pow(d*uFogD*.8,1.35)); gl_PointSize=clamp(aC.a*k/max(d,.5),1.5,180.); }",fragmentShader:`uniform sampler2D map; uniform float gain; varying vec3 vC; void main(){ float a=texture2D(map,gl_PointCoord).a; a*=a; gl_FragColor=vec4(vC*a*gain,1.);
#include <colorspace_fragment>
}`}),this.water=new Re({uniforms:{...ae,hor:{value:new Tt},top:{value:new Tt},sunC:{value:new Tt}},vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vW; uniform float uTime,uWet,uFogD; uniform vec3 hor,top,sunC,uFogA,uFogS,uSun; vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }${kh}
      float wv(vec2 p){ float t=uTime*.5; return ns(p*.16+t*.12)*1.+ns(p*.55+vec2(t*.4,-t*.2))*.5+ns(p*1.7-t*.6)*.2; }
      void main(){ vec3 v=cameraPosition-vW; float d=length(v); v/=d; float e=.25+d*.004; vec2 p=vW.xz; float a=wv(p),b=wv(p+vec2(e,0.)),c=wv(p+vec2(0.,e)); float k=.5/(1.+d*.008); vec3 n=normalize(vec3((a-b)/e*k,1.,(a-c)/e*k)); float fr=.03+.97*pow(1.-max(dot(n,v),0.),5.); vec3 r=reflect(-v,n); r.y=abs(r.y); vec3 sky=mix(hor,top,smoothstep(0.,.55,r.y)); vec3 col=mix(vec3(.035,.065,.06)*(hor.g*1.3+.05),sky,fr); float s=max(dot(r,uSun),0.); col+=sunC*(pow(s,420.)*8.+pow(s,60.)*.4)*(1.-uWet); float ff=1.-exp(-pow(d*uFogD,1.35)); col=mix(col,fogColor(-v),ff); gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}),this.sign=Ie(new we({roughness:.5,side:De}),{rd:1,key:"sign",frag:"if(vRd.w<-.5&&diffuseColor.a<.5) discard;",out:"outgoingLight+=gA*(vRd.w<-.5?(headLight(vec3(0.,1.,0.),gA).r*0.+.18*uGlow+uHL*exp(-length(vWp-uHLp)*.018)*.9*step(0.,dot(vWp-uHLp,uHLf))):uGlow*.95*vRd.w);"}),this.signTex()}signTex(){let[t,e]=Hn(1024,1024),n=He(3);e.textAlign="center",e.textBaseline="middle";let i=["\uB9DB\uB098\uBD84\uC2DD","\uBCC4\uBE5B\uC57D\uAD6D","\uC624\uB298\uAF43\uC9D1","\uB2EC\uD33D\uC774\uCC45\uBC29","\uB3D9\uB124\uBE75\uC9D1","\uCCAD\uCD98\uD3EC\uCC28","24\uC2DC\uB9C8\uD2B8","\uD55C\uC194\uCE58\uACFC","\uBBF8\uC18C\uC548\uACFC","\uAC00\uC628\uB178\uB798\uBC29","\uC0C8\uBCBD\uAD6D\uBC25","\uC740\uD558\uC138\uD0C1","\uACE8\uBAA9\uCEE4\uD53C","\uBC14\uB978\uD55C\uC758\uC6D0","\uD558\uB298\uB3C5\uC11C\uC2E4","\uC61B\uB0A0\uD1B5\uB2ED","\uD574\uBB3C\uCE7C\uAD6D\uC218","\uC2A4\uD130\uB514\uCE74\uD398","\uD55C\uBE5B\uD0DC\uAD8C\uB3C4","\uC18C\uB9AC\uD53C\uC544\uB178","\uD070\uAE38\uBD80\uB3D9\uC0B0","\uB9CC\uB450\uC9D1","\uB2F9\uAD6C\uC7A5","\uBCFC\uB9C1\uC7A5","\uACE0\uAE30\uAD7D\uB294\uC9D1","\uCC38\uC0C8\uBC29\uC557\uAC04","\uB450\uBD80\uB9C8\uC744","\uB2E8\uACE8\uBBF8\uC6A9\uC2E4","\uB77C\uBA74\uC5F0\uAD6C\uC18C","\uCD08\uBC25\uC9D1","\uC804\uACE8\uC9D1","\uB728\uAC1C\uBC29"],r=[["#1b3f8f","#fff"],["#b92b27","#fff"],["#f3efe4","#23211d"],["#0f6b52","#fff"],["#e9ad1b","#231a06"],["#23262b","#ffd36b"],["#d95a26","#fff"],["#fff","#b9262e"],["#53307a","#fff"],["#111417","#9fe0ef"]];i.forEach((c,l)=>{let h=l%4*256,u=Math.floor(l/4)*64,d=r[l%r.length];e.fillStyle=d[0],e.fillRect(h,u,256,64),e.fillStyle=d[1],e.font=`800 ${c.length>5?40:46}px ${Cn}`,e.fillText(c,h+128,u+34,236)});for(let c=0;c<16;c++){let l=i[(c*5+2)%32],h=r[(c*3+1)%r.length],u=c*64;e.fillStyle=h[0],e.fillRect(u,512,64,256),e.fillStyle=h[1];let d=l.length,f=Math.min(48,236/d);e.font=`800 ${f}px ${Cn}`,[...l].forEach((p,v)=>e.fillText(p,u+32,640+(v-(d-1)/2)*f*1.05))}e.clearRect(0,768,1024,256),this.lim=[25,30,35,40,45,50,55,60,65,70,75,80,90],this.lim.forEach((c,l)=>{let h=l%8*128,u=768+Math.floor(l/8)*128;e.fillStyle="#f6f4ec",e.beginPath(),e.roundRect(h+4,u+4,120,120,14),e.fill(),e.fillStyle="#15171a",e.fillRect(h+4,u+98,120,26),e.font=`800 84px 'Barlow Semi Condensed',${Cn}`,e.fillText(c,h+64,u+54)});let o=640,a=896;e.fillStyle="#e8b400",e.beginPath(),e.moveTo(o+64,a+2),e.lineTo(o+126,a+64),e.lineTo(o+64,a+126),e.lineTo(o+2,a+64),e.fill(),e.fillStyle="#15171a",e.font=`800 58px ${Cn}`,e.fillText("3",o+64,a+68),e.fillStyle="#15171a",e.fillRect(o+128,a,128,128),e.fillStyle="#e8b400";for(let c=0;c<4;c++)e.fillRect(o+128,a+c*32,128,16);e.fillStyle="#fff",e.fillRect(o+256,a,128,128),e.fillStyle="#c62a2a",e.fillRect(o+256,a+40,128,48),this.sign.map=ii(t,{aniso:8}),this.sign.map.name="signs"}signUV(t){let e=(n,i,r,o)=>[n/1024,1-(i+o)/1024,(n+r)/1024,1-i/1024];if(t.h!==void 0)return e(t.h%4*256,Math.floor(t.h/4)*64,256,64);if(t.v!==void 0)return e(t.v*64,512,64,256);if(t.lim!==void 0){let n=Math.max(0,this.lim.indexOf(t.lim));return e(n%8*128+2,770+Math.floor(n/8)*128,124,124)}return e(640+t.x*128,896,128,128)}geos(){let t=this.g={},e=He(12),n=()=>({p:[],n:[],u:[],i:[]}),i=d=>{let f=new Qt;return f.setAttribute("position",new Ot(d.p,3)),f.setAttribute("normal",new Ot(d.n,3)),f.setAttribute("uv",new Ot(d.u,2)),f.setIndex(d.i),f},r=(d,f,p,v,g,m,b,w,M)=>{let T=b%4/4+.004,R=b<4?.504:.004,S=new vn(g,m,0,"YXZ"),x=d.p.length/3;for(let[_,y]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let E=new ri(_*p/2,y*v/2,0).applyEuler(S).add(f),C=E.clone().sub(w);C.y+=M,C.normalize(),d.p.push(E.x,E.y,E.z),d.n.push(C.x,C.y,C.z),d.u.push(T+(_+1)/2*.242,R+(y+1)/2*.492)}d.i.push(x,x+1,x+2,x+1,x+3,x+2)},o=(d,f,p,v)=>{let g=n(),m=new ri(0,v-p*.25,0);for(let b=0;b<d;b++){let w=e()*Vi,M=e(),T=Math.sqrt(1-Math.pow(M*2-1,2))*(.55+e()*.42);r(g,new ri(Math.cos(w)*T*f,v+(M-.5)*p,Math.sin(w)*T*f),2.4+e()*1.2,2.4+e()*1.2,(e()-.5)*1.3,e()*Vi,0,m,.4)}return i(g)};t.broad=o(26,2.2,3.9,4.7);let a=n(),c=new ri(0,6,0);for(let d=0;d<7;d++){let f=e()*Vi,p=4.4+d*.72,v=4-Math.floor(d/3);for(let g=0;g<v;g++){let m=f+g/v*Vi,b=(2.1-d*.18)*(.6+e()*.5);r(a,new ri(Math.cos(m)*b,p+e()*.4,Math.sin(m)*b),3,1.9,-.75+e()*.5,Math.PI/2-m,1,c,.5)}}t.pine=i(a);let l=(d,f,p)=>{let v=n(),g=new ri(0,p*.3,0);for(let m of[0,Math.PI/2])r(v,new ri(0,p/2-.15,0),f,p,0,m,d,g,.6);return i(v)};t.farB=l(2,7.6,8.4),t.farC=l(3,6,12.4),t.bare=l(7,6.4,7.6),t.bush=l(6,2.1,1.4),t.reed=l(5,1.6,2);let h=new Oe(.08,.17,4.6,7,1);h.translate(0,2.3,0),t.trunk=h;let u=new be(1,1,1);u.translate(0,.5,0),t.box=u,t.cyl=new Oe(.5,.5,1,12,1).translate(0,.5,0),t.ball=new An(.5,14,10)}setSeason(t){this.season=t;let e=(r,o)=>r.setRGB(o[0],o[1],o[2]),n=this.uS,i={spring:{g:[.115,.165,.045],f:[.2,.27,.09],fb:[.27,.21,.12],pad:1,t:[[1.05,.62,.72],[.34,.5,.16],[.36,.5,.18],[.24,.4,.15]]},summer:{g:[.07,.125,.03],f:[.13,.26,.045],fb:[.19,.3,.06],pad:0,t:[[.17,.31,.085],[.21,.35,.1],[.14,.27,.075],[.19,.31,.09]]},autumn:{g:[.165,.15,.055],f:[.52,.38,.1],fb:[.42,.33,.13],pad:0,t:[[1.02,.7,.08],[.74,.25,.07],[.6,.28,.08],[.3,.3,.09]]},winter:{g:[.2,.175,.115],f:[.34,.29,.2],fb:[.27,.22,.15],pad:0,t:[[.4,.33,.25],[.4,.33,.25],[.36,.3,.22],[.15,.24,.12]]}}[t];e(n.uGrass.value,i.g),e(n.uField.value,i.f),e(n.uFieldB.value,i.fb),n.uPaddy.value=i.pad,i.t.forEach((r,o)=>e(n.uF.value[o],r))}start(t,e){this.clear(),this.line=this.lines[t]||(this.lines[t]=new vr(t)),this.id=t,this.hue=It(hx[t]),this.setSeason(e),ae.uTun.value.set(...this.line.tun),this.rivers()}light(t){let e=this.water.uniforms;e.hor.value.copy(t.u.hor.value),e.top.value.copy(t.u.mid.value),e.sunC.value.copy(t.u.sunC.value).multiplyScalar(t.over?0:t.t.night===1?.5:1),this.pts.uniforms.gain.value=t.t.night===1?1:t.night>.3?.55:0,this.pts.visible=this.pts.uniforms.gain.value>0}clear(){for(let t of[this.chunks,this.tiles]){for(let[,e]of t)this.drop(e);t.clear()}this.job=null,this.rv&&(this.root.remove(this.rv),this.rv.traverse(t=>t.geometry&&t.geometry.dispose()),this.rv=null)}drop(t){this.root.remove(t.g),t.g.traverse(e=>{if(e.isInstancedMesh){let n=e.geometry;if(n.userData.inst){for(let i of Object.keys(n.attributes))n.attributes[i].isInstancedBufferAttribute||delete n.attributes[i];n.index=null,n.dispose()}e.dispose()}else e.geometry&&e.geometry.dispose();e.userData.own&&(e.material.map&&e.material.map.dispose(),e.material.dispose())}),t.off&&t.off()}rivers(){let t=this.rv=new Se;for(let e of this.line.rivers){let n=[],i=[];e.p.forEach((a,c)=>{let l=e.p[Math.max(0,c-1)],h=e.p[Math.min(e.p.length-1,c+1)],u=h[0]-l[0],d=h[1]-l[1],f=Math.hypot(u,d)||1,p=e.half+12;if(n.push(a[0]-d/f*p,e.lv,a[1]+u/f*p,a[0]+d/f*p,e.lv,a[1]-u/f*p),c){let v=c*2;i.push(v-2,v-1,v,v-1,v+1,v)}});let r=new Qt;r.setAttribute("position",new Ot(n,3)),i.push(...i.slice().reverse()),r.setIndex(i);let o=new ee(r,this.water);o.frustumCulled=!1,t.add(o)}this.root.add(t)}inst(t,e,n,i,r,o=!0){if(!i.length)return null;let a=i.length,c=r?new Qt:e;if(r){for(let u in e.attributes)c.setAttribute(u,e.attributes[u]);c.setIndex(e.index);for(let u in r){let[d,f]=r[u],p=new Float32Array(a*d);i.forEach((v,g)=>p.set(f(v),g*d)),c.setAttribute(u,new Tn(p,d))}c.userData.inst=1,c.boundingSphere=null}let l=new Bn(c,n,a),h=l.instanceMatrix.array;return i.forEach((u,d)=>{let f=Math.cos(u.a||0),p=Math.sin(u.a||0),v=u.sx||u.k||1,g=u.sy||u.k||1,m=u.sz||u.k||1;h.set([f*v,0,-p*v,0,0,g,0,0,p*m,0,f*m,0,u.x,u.y,u.z,1],d*16)}),l.castShadow=o,l.receiveShadow=!0,l.computeBoundingSphere(),t.add(l),l}trees(t,e,n){let i=this.season==="winter",r={iT:[2,d=>[d.t,d.r]]},o=[],a=[],c=[],l=[],h=[],u=[];for(let d of e)d.t===2?(n&&d.nr?a:c).push(d):d.t===3?u.push(d):i&&!(d.t===1&&d.r>.7)?h.push({...d,t:4}):i?c.push({...d,t:2}):n&&d.nr?o.push(d):l.push(d);this.inst(t,this.g.broad,this.fol,o,r),this.inst(t,this.g.pine,this.fol,a,r),this.inst(t,this.g.farB,this.fol,l,r,n),this.inst(t,this.g.farC,this.fol,c,r,n),this.inst(t,this.g.bare,this.fol,h,r,n),this.inst(t,this.g.bush,this.fol,u,r,!1),this.inst(t,this.g.trunk,this.trunk,[...o,...a],null)}update(t,e={}){let n=e.back??130,i=e.ahead??760,r=e.budget??3,o=this.line,a=Math.floor(Math.max(-si,t-n)/si),c=Math.floor(Math.min(o.len+si,t+i)/si),l=new Set;for(let v=a;v<=c;v++)l.add(v);for(let[v,g]of this.chunks)(v<a-1||v>c+1)&&(this.drop(g),this.chunks.delete(v));let h=e.radius??620,u=new Map,d={};for(let v=t-n;v<=t+i+80;v+=80){o.at(v,d);let g=Math.min(330,200+Math.abs(v-t)*.35),m=Math.ceil(g/Vn),b=Math.floor(d.x/Vn),w=Math.floor(d.z/Vn);for(let M=-m;M<=m;M++)for(let T=-m;T<=m;T++){let R=b+M,S=w+T,x=Math.hypot((R+.5)*Vn-d.x,(S+.5)*Vn-d.z);if(x<g+Vn*.75){let _=R+","+S,y=Math.abs(v-t)+x*.6;u.get(_)<=y||u.set(_,y)}}}for(let[v,g]of this.tiles)u.has(v)?g.old=0:(g.old=(g.old||0)+1,g.old>40&&(this.drop(g),this.tiles.delete(v)));let f=performance.now(),p=!1;for(;performance.now()-f<r;){if(!this.job){let v=null,g=1e9;for(let b of l)if(!this.chunks.has(b)){let w=Math.abs((b+.5)*si-t)*((b+.5)*si<t?1.6:1);w<g&&(g=w,v=["c",b])}for(let[b,w]of u)!this.tiles.has(b)&&w+30<g&&(g=w+30,v=["t",b]);if(!v){p=!0;break}let m={g:new Se,k:v[1]};v[0]==="c"?(this.chunks.set(v[1],m),this.job=this.chunk(m,v[1])):(this.tiles.set(v[1],m),this.job=this.tile(m,...v[1].split(",").map(Number))),this.jobC=m}this.job.next().done&&(this.jobC.g.traverse(v=>{v.matrixAutoUpdate=!1,v.updateMatrix()}),this.root.add(this.jobC.g),this.job=null)}return p}*tile(t,e,n){let i=this.line,r=16,o=Vn/r,a=e*Vn,c=n*Vn,l=r+3,h=new Float32Array(l*l),u=[],d=He(Hi(e,n)*1e9);for(let _=0;_<l;_++){for(let y=0;y<l;y++){let E=a+(y-1)*o,C=c+(_-1)*o,D=i.near(E,C,3);h[_*l+y]=i.land(E,C,D),u.push(D)}_%6===5&&(yield)}let f=[],p=[],v=[],g=[],m=[],b=[],w=[];for(let _=1;_<=r+1;_++)for(let y=1;y<=r+1;y++){let E=_*l+y,C=a+(y-1)*o,D=c+(_-1)*o,B=u[E],O=h[E-1]-h[E+1],G=h[E-l]-h[E+l],U=Math.hypot(O,2*o,G);f.push(C,h[E],D),p.push(O/U,2*o/U,G/U);let N=B?Rt(B.s,0,i.len):0,X=B?Math.abs(B.u):999,q=B?i.zone(N):"hill",tt=B?i.mixZ(N,ni)*qe(230,120,X):0,lt=1-2*o/U,ht=.5,ot=.3,Xt=.29,J=.27,j=B&&(q==="farm"||q==="park"||q==="village"||q==="edge")&&lt<.02&&X<260&&X>30?q==="farm"?1:q==="park"?0:.75:0;ht=j>.5?.85:At(.55,0,Rt(tt*1.25+Bh(C*.03,D*.03)*.25,0,1)),lt>.03&&(ot=.13,Xt=.13,J=.06,ht=Math.min(ht,.45)),v.push(Math.sqrt(ot)*255,Math.sqrt(Xt)*255,Math.sqrt(J)*255,ht*255),w.push(j),g.push(B?B.u:999,B?B.s:-999,B?h[E]-i.gf(N):0,B&&i.inTun(B.s,40)?1:0),m.push(C/5,D/5)}for(let _=0;_<r;_++)for(let y=0;y<r;y++){let E=_*(r+1)+y,C=E+1,D=E+r+1,B=D+1;b.push(E,D,C,C,D,B)}let M=new Qt;M.setAttribute("position",new Ot(f,3)),M.setAttribute("normal",new Ot(p,3)),M.setAttribute("uv",new Ot(m,2)),M.setAttribute("aC",new re(new Uint8Array(v),4,!0)),M.setAttribute("aRd",new Ot(g,4)),M.setIndex(b);let T=new ee(M,this.land);T.receiveShadow=!0,t.g.add(T),yield;let R=[],S=(_,y)=>{let E=(_-a)/o+1,C=(y-c)/o+1,D=Rt(Math.floor(E),0,l-2),B=Rt(Math.floor(C),0,l-2),O=E-D,G=C-B;return At(At(h[B*l+D],h[B*l+D+1],O),At(h[(B+1)*l+D],h[(B+1)*l+D+1],O),G)},x=this.lite?60:120;for(let _=0;_<x;_++){let y=a+d()*Vn,E=c+d()*Vn,C=i.near(y,E,3),D=C?Math.abs(C.u):999;if(D<34)continue;let B=S(y,E),O=C?i.gf(Rt(C.s,0,i.len)):1.5,G=C?i.zone(Rt(C.s,0,i.len)):"hill",U=B-O;if(i.river(y,E,14))continue;let X=qe(3.5,11,U),q=Math.max(X,G==="park"?.35:G==="campus"?.4:G==="edge"?.22:G==="new"?.12:.04);if(d()>q||X<.4&&ni[G]>.5&&D<130&&d()<.6)continue;let tt=d()<.34;R.push({x:y,y:B,z:E,a:d()*Vi,k:.85+d()*.75,t:tt?2:1,r:d()})}this.trees(t.g,R,!1)}free(t,e=30){return!this.line.st.some(i=>Math.abs(i.s-t)<e)}bridge(t){for(let e of this.line.cross)if(Math.abs(e.s-t)<e.half+15)return e;return null}*chunk(t,e){let n=this.line,i=e*si,r=i+si,o=He(e*7919+(this.id==="A"?11:77)),a=new Xi(n),c=new Xi(n),l=new Xi(n,{uv:1}),h=[],u=[],d=[],f={},p=this.hue;t.s0=i;let v=n.tun,g=S=>S>v[0]&&S<v[1];{let S=[-ti-5,-ti,-12.6,-12.2,-7.72,-7.7,-7.4,-7.38,5.98,6,6.3,6.32,14.6,18.4,18.8,ti,ti+5],x=[-1,.02,.1,.15,.15,.15,.02,0,0,.02,.15,.15,.15,.15,.1,.02,-1],_=[],y=[],E=[],C=[],D=[],B=[],O=si/4,G=S.length;for(let X=0;X<=O;X++){let q=i+X*4;n.at(q,f);let tt=99;for(let ot of n.xs)Math.abs(ot-q)<Math.abs(tt)&&(tt=q-ot);let lt=this.bridge(q)&&!n.st.some(ot=>Math.abs(ot.s-q)<38)?1:0,ht=n.mixZ(q,ni,40);for(let ot=0;ot<G;ot++)_.push(f.x-f.tz*S[ot],f.g+x[ot],f.z+f.tx*S[ot]),y.push(0,1,0),E.push(S[ot],q,x[ot],ht),C.push(tt,lt),B.push(q,S[ot]);if(X)for(let ot=0;ot<G-1;ot++){let Xt=(X-1)*G+ot,J=Xt+1,j=Xt+G,vt=j+1;D.push(Xt,J,j,J,vt,j)}}let U=new Qt;U.setAttribute("position",new Ot(_,3)),U.setAttribute("normal",new Ot(y,3)),U.setAttribute("uv",new Ot(B,2)),U.setAttribute("aRd",new Ot(E,4)),U.setAttribute("aX",new Ot(C,2)),U.setIndex(D);let N=new ee(U,this.road);N.receiveShadow=!0,t.g.add(N)}yield;let m=(S,x)=>[Math.max(S,i),Math.min(x,r)],b=S=>{let x=[],_=i;for(let y of n.st){let E=y.s-S,C=y.s+S;C<=i||E>=r||(E>_&&x.push([_,E]),_=Math.max(_,C))}return _<r&&x.push([_,r]),x};a.on("d");let w=[[7.5,-.28],[7.5,0],[17,0],[17,-.28],[15.1,-.62],[14.3,-1.75],[10.2,-1.75],[9.4,-.62]];for(let[S,x]of b(kn+3)){a.prof(w,S,x,ne.conc,k.conc,{close:!0});for(let[_,y]of[[7.5,1],[17,-1]]){let E=_+y*.16,C=_-y*.1,D=y>0?[[C,-.42],[C,1.02],[E,1.02],[E,0]]:[[E,0],[E,1.02],[C,1.02],[C,-.42]];a.prof(D,S,x,ne.white,k.panel),a.prof(y>0?[[C-.012,.6],[C-.012,.8]]:[[C+.012,.8],[C+.012,.6]],S,x,p,k.paint),a.prof(y>0?[[C-.02,1.02],[C,1.09],[E,1.09],[E,1.02]]:[[E,1.02],[E,1.09],[C,1.09],[C+.02,1.02]],S,x,ne.steel,k.steel)}}yield;for(let S of[yi,Rs]){a.prof([[S-1.25,0],[S-1.2,.16],[S+1.2,.16],[S+1.25,0]],i,r,ne.slab,k.conc);for(let x of[-.7175,.7175])a.prof([[S+x-.1,.16],[S+x-.036,.2],[S+x-.036,Gi],[S+x+.036,Gi],[S+x+.036,.2],[S+x+.1,.16]],i,r,ne.rail,k.steel,{mats:[k.dark,k.dark,[.16,.95,0,0],k.dark,k.dark],cols:[ne.dark,ne.dark,ne.steel,ne.dark,ne.dark]});for(let x=Math.ceil(i/.75)*.75;x<r-.01&&!this.lite;x+=1.5)for(let _ of[-.7175,.7175])a.box(x,x+.2,S+_-.17,S+_+.17,.16,.205,ne.dark,k.dark,{ends:!1})}a.prof([[12.02,0],[12.02,.22],[12.38,.22],[12.38,0]],i,r,ne.conc2,k.conc),yield;for(let S=Math.ceil((i+12)/24)*24-12;S<r;S+=24){if(g(S)){a.on("g"),a.box(S-.6,S+.6,11.2,13.3,-.4,_r-1.7,ne.conc,k.conc);continue}let x=this.bridge(S),_=x&&Math.abs(x.s-S)<x.half+8?x.w.lv-3-n.gf(S):-.6,y=n.at(S,f).h-f.g,E=n.st.some(O=>Math.abs(O.s-S)<kn+4);a.on("g");let C=.95;a.geo(dx,S,12.25,_,ne.conc,k.conc,{sx:1.5,sz:2.1,sy:y-2.5-_}),a.on("d");let D=E?6.6:8.6,B=E?19.6:15.9;for(let[O,G]of[[D,-1],[B,1]]);a.prof([[12.25-C-.15,-2.95],[D,E?-2.2:-2.15],[D,E?-1.7:-1.74],[B,E?-1.7:-1.74],[B,E?-2.2:-2.15],[12.25+C+.15,-2.95]],S-.85,S+.85,ne.conc,k.conc,{close:!0,ends:!0}),a.on("g"),_<-1&&a.box(S-1.6,S+1.6,10.6,13.9,_-1,x.w.lv-n.gf(S)+.4,ne.conc2,k.conc)}{let S=this.bridge(i+si/2)||this.bridge(i+4)||this.bridge(r-4);if(S&&!n.st.some(x=>Math.abs(x.s-S.s)<40)){let[x,_]=m(S.s-S.half-17,S.s+S.half+17);if(_>x){a.on("g"),a.prof([[-12.6,-.3],[-12.6,.12],[-12.3,.12]],x,_,ne.conc,k.conc),a.prof([[18.5,.12],[18.8,.12],[18.8,-.3],[15.6,-1.7],[-9.4,-1.7],[-12.6,-.3]],x,_,ne.conc,k.conc);for(let[y,E]of[[-12.45,1],[18.65,-1]]){for(let C of[.45,.8,1.12])a.prof([[y-.03,C],[y-.03,C+.06],[y+.03,C+.06],[y+.03,C]],x,_,ne.steel,k.steel,{close:!0});for(let C=Math.ceil(x/2)*2;C<_;C+=2)a.box(C,C+.08,y-.05,y+.05,.1,1.15,ne.steel,k.steel,{ends:!1})}for(let y=S.s-Math.floor(S.half/22)*22;y<S.s+S.half;y+=22)if(y>=i&&y<r)for(let E of[-8,1,10])a.geo(this.g.cyl,y,E,S.w.lv-4-n.gf(y),ne.conc,k.conc,{sx:1.6,sz:1.6,sy:n.gf(y)-S.w.lv+2.4})}}}r>v[0]-2&&i<v[1]+2&&this.tunnel(a,l,Math.max(i,v[0]),Math.min(r,v[1]),i,r),yield;for(let S=Math.ceil(i/32)*32;S<r;S+=32)g(S)||(a.on("g"),a.geo(this.g.cyl,S,-8.05,.1,ne.dark,k.dark,{sx:.17,sz:.17,sy:8.6}),a.box(S-.05,S+.05,-8.1,-5.2,8.62,8.72,ne.dark,k.dark),a.box(S-.14,S+.14,-6.2,-5,8.54,8.64,ne.lamp,[.5,0,1,0]),n.at(S,f),d.push([f.x+f.tz*5.5,f.g+8.5,f.z-f.tx*5.5,1.5,1.1,.7,3.2]));for(let S=Math.ceil((i+6)/12)*12-6;S<r;S+=12)this.free(S,kn+4)&&!g(S)&&(a.on("d"),a.box(S-.6,S+.6,11.9,12.5,-1.84,-1.75,ne.lamp,[.5,0,.8,0]));for(let S of n.xs)if(S>=i&&S<r){for(let[y,E,C]of[[-13.4,6.7,-1],[13.4,-8.2,1]]){a.on("g"),a.geo(this.g.cyl,S+y,E,.1,ne.dark,k.dark,{sx:.2,sz:.2,sy:5}),C<0?a.box(S+y-.07,S+y+.07,1,6.7,4.95,5.09,ne.dark,k.dark):a.box(S+y-.07,S+y+.07,-8.2,-3.2,5.35,5.49,ne.dark,k.dark);let D=C<0?2.2:-4.2,B=C<0?4.55:4.95;a.box(S+y-.14,S+y+.14,D-.75,D+.75,B,B+.42,ne.black,k.dark);let O=Hi(S,3)<.6;for(let G=0;G<3;G++){let U=O?G===2:G===0;a.geo(this.g.ball,S+y+C*.13,D-.48+G*.48,B+.21,U?O?[.1,.9,.5]:[1,.12,.06]:[.05,.05,.04],U?[.5,0,1,5]:k.dark,{sx:.12,sy:.3,sz:.3})}}let x=[],_=[];for(let y of[-1,1])for(let E=ti-3;E<=200;E+=8)for(let D of[-6.2,6.2]){n.at(S,f);let B=f.x-f.tz*y*E+f.tx*D,O=f.z+f.tx*y*E+f.tz*D;x.push([B,n.land(B,O)+(E>34?.12:.82),O,E,D,y])}this.lane(t.g,x)}for(let S of this.boards||[])S.s>=i&&S.s<r&&this.board(a,l,S);yield,this.town(t,i,r,o,a,l,u,h),yield;for(let S of n.st)S.s>=i&&S.s<r&&(yield*Pd(this,t,S,a,c,l,d,o),yield,Nd(this,t,S,a,c,l,u,h,d,o),yield);this.inst(t.g,this.g.box,this.bld,u,{iB:[4,S=>[S.sx,S.sy,S.sz,0]],iJ:[2,S=>[S.st,S.r]]}),this.trees(t.g,h,!0),yield;let M=a.make();if(M){let S=new ee(M,this.stat);S.castShadow=S.receiveShadow=!0,t.g.add(S)}let T=c.make();if(T){let S=new ee(T,this.glass);S.renderOrder=3,t.g.add(S)}let R=l.make();if(R){let S=new ee(R,this.sign);S.receiveShadow=!0,t.g.add(S)}if(d.length){let S=new Qt,x=new Float32Array(d.length*3),_=new Float32Array(d.length*4);d.forEach((E,C)=>{x.set(E.slice(0,3),C*3),_.set(E.slice(3),C*4)}),S.setAttribute("position",new re(x,3)),S.setAttribute("aC",new re(_,4));let y=new gi(S,this.pts);y.renderOrder=6,y.userData.night=1,t.g.add(y)}}lane(t,e){let n=[],i=[],r=[],o=[],a=[],c=[];e.forEach((u,d)=>{if(n.push(u[0],u[1],u[2]),i.push(0,1,0),r.push(u[4]*.95-.7,u[3],0,.5),o.push(40+u[3],0),c.push(0,0),d%2&&d>2&&e[d-2][5]===u[5]){let f=d-3;u[5]>0?a.push(f,f+2,f+1,f+1,f+2,f+3):a.push(f,f+1,f+2,f+1,f+3,f+2)}});let l=new Qt;l.setAttribute("position",new Ot(n,3)),l.setAttribute("normal",new Ot(i,3)),l.setAttribute("uv",new Ot(c,2)),l.setAttribute("aRd",new Ot(r,4)),l.setAttribute("aX",new Ot(o,2)),l.setIndex(a);let h=new ee(l,this.road);h.receiveShadow=!0,t.add(h)}board(t,e,n){t.on("d");let i=7.95,r=1.05;t.box(n.s-.04,n.s+.04,i-.04,i+.04,r,r+1.35,ne.dark,k.dark),this.plate(e,n.s-.06,i+.1,r+1,.78,.78,this.signUV({lim:n.v}),"d")}plate(t,e,n,i,r,o,a,c="d",l=!1,h=-1){t.on(c,h);let u=l?1:-1,d=[1,1,1],f=[.5,0,0,0],p=t.v(e,n-r/2,i-o/2,u,0,0,d,f,l?[a[2],a[1]]:[a[0],a[1]]),v=t.v(e,n+r/2,i-o/2,u,0,0,d,f,l?[a[0],a[1]]:[a[2],a[1]]),g=t.v(e,n-r/2,i+o/2,u,0,0,d,f,l?[a[2],a[3]]:[a[0],a[3]]),m=t.v(e,n+r/2,i+o/2,u,0,0,d,f,l?[a[0],a[3]]:[a[2],a[3]]);t.quad(p,v,g,m)}shop(t,e,n,i,r,o,a,c,l,h,u=1){let d=Math.cos(r),f=Math.sin(r),p=t.n,v=[1,1,1];for(let[g,m]of[[-1,-1],[1,-1],[-1,1],[1,1]])t.P.push(e+g*o/2*d,n+m*a/2,i-g*o/2*f),t.N.push(f,0,d),t.R.push(h,l,5,u),t.C.push(...v),t.A.push(.5,0,0,0),t.UV.push(g<0?c[0]:c[2],m<0?c[1]:c[3]);t.quad(p,p+1,p+2,p+3)}tunnel(t,e,n,i,r,o){let a=this.line,c=22,l=[];for(let u=0;u<=c;u++){let d=u/c*Math.PI;l.push([Mi.c+Math.cos(d)*Mi.w,Math.max(0,Math.sin(d))**.62*Mi.h-.1])}t.on("g");let h=It("#8f8c84");if(i>n){t.prof(l,n,i,h,k.conc,{step:8});for(let[u,d]of[[-10.6,8.6],[15.9,8.6]])for(let f=Math.ceil(n/9)*9+4.5-1.4;f<i-2.8;f+=9)t.box(f,f+2.8,u-.12,u+.12,d,d+.16,It("#ffcf94"),[.5,0,1,5]);for(let u of[1.2,1.28]);t.prof([[15.2,2.2],[15.2,2.5],[18.9,2.5]],n,i,ne.dark,k.dark)}for(let[u,d]of[[a.tun[0],-1],[a.tun[1],1]])if(u>=r&&u<o){let f=[[-40,-2],[-40,13],[-30,17],[-18,Mi.h+4.2],[24,Mi.h+4.2],[36,17],[46,13],[46,-2]],p=l.slice().reverse(),v=S=>{for(let x=1;x<f.length;x++)if(S<=f[x][0]&&f[x][0]>f[x-1][0])return At(f[x-1][1],f[x][1],(S-f[x-1][0])/(f[x][0]-f[x-1][0]));return-2},g=[-40,-30,-18,...p.map(S=>S[0]),24,36,46],m=S=>{if(S<=p[0][0]+.001||S>=p[p.length-1][0]-.001)return-2;for(let x=1;x<p.length;x++)if(S<=p[x][0]+1e-6)return At(p[x-1][1],p[x][1],(S-p[x-1][0])/(p[x][0]-p[x-1][0]||1));return-2};for(let S=0;S<g.length-1;S++){let x=g[S],_=g[S+1],y=[[x,m(x)],[_,m(_)],[x,v(x)],[_,v(_)]].map(E=>t.v(u,E[0],E[1],d,0,0,ne.conc,k.conc));d<0?t.quad(y[0],y[1],y[2],y[3]):t.quad(y[1],y[0],y[3],y[2])}let b=1.7,w=l.map(S=>{let x=S[0]-Mi.c,_=S[1],y=Math.hypot(x,_)||1;return[S[0]+x/y*.9,S[1]+_/y*.9]}),M=d<0?u-b:u,T=d<0?u:u+b;t.prof(w.slice().reverse(),M,T,ne.white,k.conc),t.prof(l,M,T,ne.white,k.conc);let R=d<0?M:T;for(let S=0;S<c;S++){let x=[l[S],w[S],l[S+1],w[S+1]].map(_=>t.v(R,_[0],_[1],d,0,0,this.hue,k.paint));d<0?t.quad(x[1],x[0],x[3],x[2]):t.quad(x[0],x[1],x[2],x[3])}t.prof([[-40,13],[-40,13.7],[-30,17.8],[-18,Mi.h+5],[24,Mi.h+5],[36,17.8],[46,13.7],[46,13]],d<0?u-.5:u,d<0?u:u+.5,ne.white,k.conc,{ends:!0})}}town(t,e,n,i,r,o,a,c){let l=this.line,h={},u=(p,v,g,m,b,w,M={})=>{if(!M.any&&l.inTun(p,60))return null;l.pt(p,v,h);let T=h.px,R=h.pz,S=Math.hypot(g,b)/2,x=l.near(T,R,3);if(!x||x.d<Math.min(Math.abs(v)-.5,20+b*.3)||Math.abs(x.s-p)>60&&x.d<30+S||l.river(T,R,S+6))return null;let y=l.land(T,R,x)+(Math.abs(v)-b/2<ti+4?.7:0)-.5,E={x:T,y,z:R,a:h.a+(M.ry||0),sx:g,sy:m,sz:b,st:w,r:i(),s:p,u:v};return a.push(E),E},d=(p,v)=>{let g=p.y+p.sy,m=[p.u,p.s,p.sy,0],b=Math.cos(p.a),w=Math.sin(p.a),M=(R,S)=>[p.x+R*b+S*w,p.z-R*w+S*b];r.w=0;let T=p.st===0||p.st===5?ne.white:ne.conc2;for(let[R,S,x,_]of[[0,p.sz/2-.12,p.sx,.24],[0,-p.sz/2+.12,p.sx,.24],[p.sx/2-.12,0,.24,p.sz],[-p.sx/2+.12,0,.24,p.sz]])r.wbox(...M(R,S),p.a,x,g,g+.9,_,T,k.matte,{rd:m});v==="apt"?r.wbox(...M(p.sx*0,0),p.a,Math.min(9,p.sx*.35),g,g+3.4,p.sz*.55,ne.white,k.matte,{rd:m}):(r.wbox(...M(p.sx*.22,p.sz*.1),p.a,3.4,g,g+2.8,3.2,ne.conc2,k.matte,{rd:m}),r.wbox(...M(-p.sx*.2,-p.sz*.15),p.a,1.6,g,g+1.9,1.6,p.r<.5?It("#c8a640"):It("#3f6f8a"),k.paint,{rd:m}),r.wbox(...M(-p.sx*.3,p.sz*.25),p.a,2,g,g+.9,.9,ne.steel,k.paint,{rd:m}))},f=(p,v)=>{let g=p.u<0?1:-1,m=Math.cos(p.a),b=Math.sin(p.a),w=p.sz/2+.16,M=Math.floor(p.sy/3.6),T=(x,_)=>[p.x+x*m+g*_*b,p.z-x*b+g*_*m],R=g>0?p.a:p.a+Math.PI,S=Math.max(1,Math.floor(p.sx/5.2));for(let x=0;x<S;x++)if(i()<.86){let _=T((x+.5)/S*p.sx-p.sx/2,w);this.shop(o,_[0],p.y+3.4,_[1],R,p.sx/S*.86,.86,this.signUV({h:i.int(0,31)}),p.s,p.u)}for(let x=1;x<Math.min(M,6);x++)if(i()<v){let _=T((i()-.5)*p.sx*.5,w);this.shop(o,_[0],p.y+x*3.6+.5,_[1],R,3.6+i()*2,.9,this.signUV({h:i.int(0,31)}),p.s,p.u)}if(M>2&&i()<.75){let x=i()<.5?-1:1,_=T(x*(p.sx/2-.5),w+.62),y=Math.min(6,p.sy*.45),E=this.signUV({v:i.int(0,15)});for(let C of[0,1])this.shop(o,_[0]+m*(C?.07:-.07),p.y+4.4+y/2,_[1]-b*(C?.07:-.07),p.a+(C?Math.PI/2:-Math.PI/2),1.05,y,E,p.s,p.u)}};for(let p of[-1,1]){let v=p<0?14.2:21.8,g=e+i()*3;for(;g<n-4;){let m=l.zone(g),b=l.mixZ(g,ni,40),w=l.xs.some(_=>Math.abs(_-g)<10),M=l.st.some(_=>Math.abs(_.s-g)<(p>0?36:25)),T=11+i()*11;if(w){g+=4;continue}let R=l.xs.find(_=>_>g&&_-9.5<g+T);R&&(T=R-9.5-g);let S=l.st.find(_=>_.s>g&&_.s-(p>0?36:25)<g+T);if(S&&(T=Math.min(T,S.s-(p>0?36:25)-g)),M||T<7){g+=3;continue}let x=i();if(m==="shop"||m==="down"||m==="campus"||m==="new"||m==="aptn"||m==="apt"||m==="gov")if(x<b*(m==="apt"||m==="gov"?.62:.93)){let _=11+i()*5,y=m==="down"?18+i()*34:m==="new"?16+i()*20:m==="shop"?10+i()*15:8+i()*10,E=m==="down"?i()<.42?1:2:m==="new"?i()<.55?5:i()<.5?1:2:i()<.86?2:3,C=Math.round(y/3.6)*3.6+.6,D=u(g+T/2,p*(v+_/2+(i()<.3?1.5:0)),T-.8,C,_,E);D&&(d(D),E===2&&f(D,m==="down"?.7:.55),E===1&&i()<.6&&r.wbox(D.x,D.z,D.a,D.sx*.6,D.y+D.sy,D.y+D.sy+4+i()*5,D.sz*.6,ne.dark,k.panel,{rd:[D.u,D.s,D.sy,0]}))}else for(let _=0;_<3;_++)l.pt(g+i()*T,p*(v+1+i()*9),h),c.push({x:h.px,y:h.g,z:h.pz,a:i()*6,k:.8+i()*.5,t:i()<.3?2:0,r:i(),nr:1});else if(m==="works"){if(x<.55){let _=18+i()*14;T=Math.min(T+14,34);let y=u(g+T/2,p*(v+7+_/2),T-3,8+i()*6,_,4);if(y){let E=y.y+y.sy;r.wbox(y.x,y.z,y.a,y.sx*.9,E,E+.8,y.sz*.3,ne.steel,k.panel,{rd:[y.u,y.s,9,0]})}}}else if(m==="village"||m==="edge"){if(x<.5){let _=8+i()*4,y=u(g+T/2,p*(v+4+i()*10+_/2),Math.min(T,11),3.4+(i()<.5?2.9:0),_,3,{ry:(i()-.5)*.4});y&&this.gable(r,y,i)}}else m==="farm"&&x<.16&&this.green(r,t,g+8,p*(v+26+i()*40),i);g+=T}}for(let p of[-1,1])for(let[v,g]of[[1,44],[2,88],[3,138],[4,190]]){let m=e+(v*17+(p>0?9:0))%23;for(;m<n;){let b=l.zone(m),w=l.mixZ(m,ni,40),M=16;if(l.xs.some(T=>Math.abs(T-m-6)<17)){m+=8;continue}if(i()<w){let T=p*(g+i()*10);if(b==="apt"||b==="aptn"||b==="new"&&v>1||b==="shop"&&v>2){M=34;let R=b==="apt"?15+i.int(0,5):20+i.int(0,9),S=11.5,x=u(m+M/2,T,24+i()*8,R*2.9,S,0,{ry:v%2?0:(i()-.5)*.5});if(x&&(d(x,"apt"),b!=="apt"&&i()<.6)){let _=x.sy-8.7,y=Math.cos(x.a),E=Math.sin(x.a),C=x.sx/2+5,D={...x,x:x.x+C*y+3*E,z:x.z-C*E+3*y,sx:10,sy:_,sz:14,r:i()};l.clear(D.x,D.z,32)&&a.push(D)}}else if(b==="down"||b==="new"||b==="gov"){M=24;let R=b==="gov"?18+i()*14:22+i()*46,S=u(m+M/2,T,15+i()*9,R,15+i()*8,b==="new"?5:i()<.55?1:2);S&&d(S)}else if(b==="shop"||b==="campus"||b==="village"||b==="edge"){if(M=15,v<4&&i()<(b==="edge"||b==="village"?.35:.9)){let R=5.6+i.int(0,3)*2.8,S=u(m+M/2,T,9+i()*4,R,9+i()*4,3);S&&(R<7?this.gable(r,S,i):d(S))}}else b==="works"&&(M=40,v<4&&u(m+M/2,T+p*8,24+i()*10,9+i()*7,22+i()*12,4))}m+=M+4+i()*6}}for(let p=Math.ceil(e/9)*9;p<n;p+=9){if(l.inTun(p,4)||l.xs.some(m=>Math.abs(m-p)<15)||this.bridge(p)&&!l.st.some(m=>Math.abs(m.s-p)<38))continue;let g=l.mixZ(p,ni,60);if(Math.abs((p%32+32)%32)>1.5&&(l.pt(p,-8.5,h),c.push({x:h.px,y:h.g,z:h.pz,a:i()*6,k:.86+i()*.22,t:0,r:Hi(Math.floor(p/260),5),nr:1})),!l.st.some(m=>Math.abs(m.s-p)<38)&&i()<.8&&(l.pt(p+i()*3,20.3+i()*.8,h),c.push({x:h.px,y:h.g,z:h.pz,a:i()*6,k:(g>.6?.72:.95)+i()*.3,t:g>.6?0:i()<.3?2:1,r:i(),nr:1})),g<.5)for(let m of[-1,1])i()<.5&&(l.pt(p+i()*8,m*(m<0?15+i()*10:23+i()*6),h),c.push({x:h.px,y:h.g-.1,z:h.pz,a:i()*6,k:.8+i()*.5,t:3,r:i()}))}}gable(t,e,n){let i=Math.cos(e.a),r=Math.sin(e.a),o=e.sx/2+.5,a=e.sz/2+.6,c=e.y+e.sy,l=1.6+e.sz*.12,h=n.pick(["#5d3b33","#3d4a55","#7a4632","#4c5a4a","#33363b"].map(It)),u=(f,p,v)=>[e.x+f*i+p*r,c+v,e.z-f*r+p*i],d=f=>{let p=new ri(...f[0]),v=new ri(...f[1]).sub(p),g=new ri(...f[2]).sub(p),m=v.cross(g).normalize(),b=t.n;for(let w of f)t.P.push(...w),t.N.push(m.x,m.y,m.z),t.R.push(e.u,e.s,e.sy,0),t.C.push(...h),t.A.push(...k.matte);t.tri(b,b+1,b+2),f.length>3&&t.tri(b,b+2,b+3)};d([u(-o,a,-.2),u(o,a,-.2),u(o,0,l),u(-o,0,l)]),d([u(o,-a,-.2),u(-o,-a,-.2),u(-o,0,l),u(o,0,l)]),d([u(o,a,-.2),u(o,-a,-.2),u(o,0,l)]),d([u(-o,-a,-.2),u(-o,a,-.2),u(-o,0,l)])}green(t,e,n,i,r){let o=this.line,a={};if(!o.inTun(n,70)){for(let c=0;c<4;c++){o.pt(n,i+Math.sign(i)*c*7.5,a);let l=o.near(a.px,a.pz,3);if(!l||l.d<34||o.river(a.px,a.pz,24))continue;let h=o.land(a.px,a.pz,l);t.on(h,0);let u=px;t.geo(u,n,i+Math.sign(i)*c*7.5,0,It("#dfe5e4"),[.35,0,.02,3],{})}t.on("g",0)}}},dx=(()=>{let s=new Oe(.5,.5,1,20,1,!0);return s.translate(0,.5,0),s})(),px=new Oe(3,3,34,14,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2+Math.PI/2);var Fd={W:1.36,T:3.62,B:.34,N:3.5},Bd={W:1.27,T:3.12,B:.3,N:1};function Jl(s,t,e){let n=[],i=s/2;n.push(-i);for(let d=-i+.12;d<i-t.N;d+=.9)n.push(d);let r=e?26:1;for(let d=0;d<=r;d++)n.push(e?i-t.N+t.N*Math.sin(d/r*Math.PI/2)*.9995:i);e||n.splice(n.length-2,0,i-.12);let o=[],a=[],c=40,l=e?1.12:0;n.forEach((d,f)=>{let p=e?Rt((d-(i-t.N))/t.N,0,1):0,v=t.W*Math.pow(1-Math.pow(p,2.7),1/2.5),g=l+(t.T-l)*Math.pow(1-Math.pow(p,2.15),1/1.75),m=e?l-(l-t.B)*Math.pow(1-Math.pow(p,3.4),1/3):t.B;e||(g=t.T,m=t.B),!e&&(f===0||f===n.length-1)&&(v-=.05,g-=.05),e&&f===0&&(v-=.05,g-=.05);let b=(g+m)/2,w=(g-m)/2;for(let M=0;M<=c;M++){let T=-Math.PI/2-M/c*Math.PI*2,R=Math.cos(T),S=Math.sin(T),x=At(.3,.62,p*p),_=Math.sign(R)*Math.pow(Math.abs(R),x)*v,y=b+Math.sign(S)*Math.pow(Math.abs(S),S>0?At(.42,.75,p):.3)*w;_*=1-.055*Rt((y-1.7)/1.9,0,1)-.03*Rt((1-y)/.7,0,1),o.push(d,y,_)}});let h=c+1;for(let d=0;d<n.length-1;d++)for(let f=0;f<c;f++){let p=d*h+f,v=p+1,g=p+h,m=g+1;a.push(p,v,g,v,m,g)}for(let[d,f]of e?[[0,-1]]:[[0,-1],[n.length-1,1]]){let p=o.length/3;o.push(n[d],1.9,0);for(let v=0;v<c;v++){let g=d*h+v;f<0?a.push(p,g+1,g):a.push(p,g,g+1)}}let u=new Qt;return u.setAttribute("position",new Ot(o,3)),u.setIndex(a),u.computeVertexNormals(),u}var mx=`
vec3 p=vLp,n=normalize(vLn); float L2=uCar.x,NZ=uCar.y,TOP=uCar.z; float isB=uCar.w; float px=fwidth(p.x)*.8+.004,py=fwidth(p.y)*.8+.004; float side=step(.35,abs(n.z)); float q=vCarN>.5?clamp((p.x-(L2-NZ))/NZ,0.,1.):0.;
#define BX(x,a,b,e) (smoothstep((a)-e,(a)+e,x)*smoothstep((b)+e,(b)-e,x))
vec3 ivory=vec3(.80,.785,.74); vec3 c=ivory; gRough=.30; gMetal=.0; float glass=0.,em=0.; vec3 ec=vec3(0.);
float y0=mix(1.62,1.52,q)-isB*.42,y1=mix(2.74,2.95,q)-isB*.18; float sill=1.12-isB*.32;
c=mix(c,uHue,BX(p.y,sill-.17,sill+.05,py)); c=mix(c,vec3(.075,.08,.085),smoothstep(sill-.50+py,sill-.50-py,p.y)); 
float a0=-L2+.42,a1=vCarN>.5?L2+1.:L2-.42; float band=BX(p.y,y0,y1,py)*BX(p.x,a0,a1,px); float cr=length(max(vec2(max(a0+.22-p.x,p.x-(a1-.22)),max(y0+.22-p.y,p.y-(y1-.22))),0.)); band*=smoothstep(.22+px,.22-px,cr)*max(side,step(.02,q));
float yt=TOP-.34-isB*.05; float fr=step(.12,n.x)*step(.001,q)*smoothstep(1.50-isB*.4-py,1.50-isB*.4+py,p.y)*smoothstep(yt+py,yt-py,p.y)*smoothstep(L2-NZ*.80-px,L2-NZ*.80+px,p.x-(p.y-1.5)*.0); glass=max(band,fr);
float dxx=1e3; for(int i=0;i<2;i++){ float d=p.x-(i==0?uDx.x:uDx.y); if(abs(d)<abs(dxx)) dxx=d; } float dr=BX(abs(dxx),-1.,.74,px)*BX(p.y,.98-isB*.35,3.06-isB*.28,py)*side; 
float op=(p.z>0.?uDoor.y:uDoor.x)*.70; float ad=abs(dxx);
if(dr>.5){ float lx=ad-op; if(lx<0.){ glass=0.; c=vec3(.05); ec=vec3(1.,.90,.74)*(.35+.4*smoothstep(1.,2.9,p.y))*(.6+.5*ns(p.xy*3.)); em=1.; gRough=.8; }
  else { c=uHue*.96; glass=BX(lx,.10,.60,px)*BX(p.y,1.72-isB*.5,2.76-isB*.25,py); c*=1.-.5*(1.-smoothstep(.0,.018+px,lx)); } }
{ float e=BX(abs(dxx),.735,.765,px)*BX(p.y,.98-isB*.35,3.08-isB*.28,py)*side; c=mix(c,vec3(.12),e*.8); glass*=1.-e; }
// \uC55E\uB4A4 \uB4F1: \uC720\uB9AC \uC544\uB798 \uAC00\uB290\uB2E4\uB780 \uB450 \uC904
float hl=step(.25,n.x)*BX(p.y,1.24-isB*.42,1.36-isB*.42,py)*smoothstep(.36,.40,abs(p.z))*step(.02,q); if(hl>0.){ c=mix(c,vec3(.5),hl); glass*=1.-hl; ec=mix(ec,vFlip>0.?vec3(1.,.96,.88)*uLight.x:vec3(1.,.05,.03)*uLight.y,hl); em=max(em,hl); }
// \uD589\uC120 \uD45C\uC2DC
vec2 lu=vec2(0.); float ld=0.; if(fr>.5&&p.y>2.36-isB*.2&&q<.95){ lu=vec2(.5-p.z/1.5,(p.y-(2.46-isB*.2))/.26); ld=1.; } else if(side>.5&&p.y>2.78-isB*.24){ lu=vec2((p.z>0.?1.:-1.)*p.x/1.5+.5,(p.y-(2.82-isB*.26))/.2); ld=1.-dr; }
if(ld>.5&&lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.){ vec3 t=texture2D(uLed,vec2(lu.x,lu.y*.5+(fr>.5?.5:0.))).rgb; ec=t*t*2.6; em=1.; c=vec3(.01); glass=0.; gRough=.2; }
if(n.y>.75&&q<.5){ c=mix(c,vec3(.52,.53,.52),smoothstep(.75,.85,n.y)); gRough=.55; }
{ float pj=min(abs(fract(p.x/2.1)-.5),.5); c*=1.-.10*smoothstep(.004+px*.5,.0,.5-pj)*side*(1.-glass); }
if(glass>0.){ float pil=1.-smoothstep(.028,.028+px,abs(fract((p.x+L2)/1.55)-.5)*1.55); vec3 gl=vec3(.016,.022,.026); gl+=pil*side*.012*step(q,.01); 
  float il=(.05+.95*uNight)*uIn; float win=side*step(q,.3); float hd=0.; if(win>.5){ float sx=p.x*1.25+(p.z>0.?7.:0.); float k=nh(vec2(floor(sx),vSeed+3.)); vec2 hq=vec2(fract(sx)-.5,(p.y-2.02+k*.12+isB*.4)*1.25); hd=step(.42,k)*smoothstep(.17,.14,length(hq*vec2(1.,.9))); hd=max(hd,step(.42,k)*smoothstep(.36,.32,length((hq+vec2(0.,.42))*vec2(1.,1.15)))); }
  vec3 inn=mix(vec3(1.,.86,.66),vec3(.95,.80,.6),ns(p.xy*2.))*(.45+.55*smoothstep(1.5,2.7,p.y)); inn*=1.-hd*.85; ec=mix(ec,mix(gl*0.,inn*il*.8,max(win,.12*step(.5,fr))),glass*(1.-em)); c=mix(c,gl+hd*win*vec3(.02),glass); em=max(em,glass); gRough=mix(gRough,.04,glass); }
{ float dirt=ns(vec2(p.x*1.4,p.y*.5+vSeed))*smoothstep(1.4,.4,p.y); c*=1.-dirt*.18*(1.-glass); }
gEm=ec*em; c=mix(c,vec3(.8,.83,.88),step(.9,uSnowy)*smoothstep(.8,.95,n.y)*.8); diffuseColor.rgb=c;`,Kl=class{constructor(t){this.w=t,this.led=Hn(256,64),this.ledT=ii(this.led[0],{aniso:4}),this.root=new Se,t.scene.add(this.root),this.kits={},this.all=[];let e=(n,i,r)=>{let o=n.attributes.position.count;n=n.index?n.toNonIndexed():n;let a=n.attributes.position.count,c=new Float32Array(a*3),l=new Float32Array(a*3);for(let h=0;h<a;h++)c.set(i,h*3),l.set([r[0],r[1],r[2]],h*3);for(let h of Object.keys(n.attributes))["position","normal"].includes(h)||n.deleteAttribute(h);return n.setAttribute("color",new re(c,3)),n.setAttribute("aQ",new re(l,3)),n};this.mk=e,this.under=Ie(new we({vertexColors:!0}),{key:"under",vHead:"attribute vec3 aQ; varying vec3 vQ;",vert:"vQ=aQ;",fHead:"varying vec3 vQ;",frag:"gRough=vQ.x; gMetal=vQ.y; gEm=diffuseColor.rgb*vQ.z;"})}geo(t){if(this.kits[t])return this.kits[t];let e=(o,a,c,l,h,u,d="#26292b",f=k.dark)=>this.mk(new be(o,a,c).translate(l,h,u),It(d),f),n=(o,a,c,l,h,u="#1b1d1e",d=k.dark)=>this.mk(new Oe(o,o,a,18).rotateX(Math.PI/2).translate(c,l,h),It(u),d),i=t==="bus"?Bd:Fd,r={};if(t==="train"){r.end=Jl(ei,i,!0),r.mid=Jl(ei,i,!1);let o=c=>[e(3,.24,1.9,c,.42,0),...[-.95,.95].flatMap(l=>[-.75,.75].map(h=>n(.4,.14,c+l,.4-0,h,"#55585a",k.steel))),...[-.98,.98].map(l=>e(2.7,.2,.14,c,.5,l,"#3a3e40"))],a=c=>[e(3.2,.24,1.5,c,3.7,0,"#b9bcbb",k.panel),e(2.6,.05,1.1,c,3.84,0,"#4b4f51")];r.uE=In([...o(-3.9),...o(2.7),...a(-3.6),...a(.6),e(3.4,.4,2.2,-.6,.5,0)]),r.uM=In([...o(-4),...o(4),...a(-3.4),...a(3.4),e(3.6,.4,2.2,0,.5,0)]),r.gang=In([0,1,2,3,4].map(c=>e(.1,c%2?2.62:2.74,c%2?2.2:2.36,(c-2)*.15,2.18,0,c%2?"#1c1e20":"#2b2e30",k.matte))),r.cars=Gl.map((c,l)=>({x:c,end:l!==1,flip:l===2,half:ei/2})),r.half=Gl[0]+ei/2,r.y=Gi,r.dx=Wi}else{r.end=Jl(9,i,!0),r.mid=Jl(9,i,!1);let a=c=>[-1,1].flatMap(l=>[n(.49,.3,c,.49,l*1.1),n(.27,.32,c,.49,l*1.11,"#9da2a4",k.steel),this.mk(new Oe(.62,.62,.05,22).rotateX(Math.PI/2).translate(c,.52,l*1.245),It("#0c0d0e"),k.matte)]);r.uE=In([...a(-2.6),...a(1.9),e(3,.2,1.6,-1.5,3.2,0,"#c4c6c4",k.panel),e(6,.3,2,0,.45,0)]),r.uM=r.uE,r.gang=In([0,1,2,3,4].map(c=>e(.12,c%2?2.3:2.42,c%2?2:2.16,(c-2)*.17,1.75,0,c%2?"#1c1e20":"#2b2e30",k.matte))),r.cars=[{x:4.9,end:!0,flip:!1,half:4.5},{x:-4.9,end:!0,flip:!0,half:4.5}],r.half=9.4,r.y=.17,r.dx=[1.6-1.9,-3.4],r.dx=[.35,-3.6],r.L=9}return this.kits[t]=r,r}make(t,e,n){let i=this.geo(t),r=new Se,o=t==="bus"?Bd:Fd,a={uHue:{value:new Tt(...this.w.hue)},uLed:{value:this.ledT},uDoor:{value:new gt},uLight:{value:new gt(1.6,1.2)},uIn:{value:1},uDx:{value:new gt(...i.dx)}},c=i.cars[0].half,l=[],h=(f,p)=>Ie(new we({color:16777215,roughness:.3,envMapIntensity:1.2}),{key:"body",uniforms:{...a,uCar:{value:new ve(c,o.N,o.T,t==="bus"?1:0)},uCN:{value:f?1:0},uFlip:{value:p?-1:1},uDoor:{value:p?new gt:a.uDoor.value}},vHead:"varying vec3 vLp,vLn;",vert:"vLp=position; vLn=normal;",fHead:"varying vec3 vLp,vLn; uniform vec3 uHue; uniform sampler2D uLed; uniform vec2 uDoor,uLight,uDx; uniform float uIn,uCN,uFlip; uniform vec4 uCar;",frag:`#define vCarN uCN
#define vFlip uFlip
#define vSeed (uFlip+uCN*3.)
`+mx});for(let f of i.cars){let p=new Se,v=new ee(f.end?i.end:i.mid,h(f.end,f.flip)),g=new ee(f.end?i.uE:i.uM,this.under);v.castShadow=g.castShadow=v.receiveShadow=!0,p.add(v,g),r.add(p),l.push({g:p,m:v,...f,un:g})}let u=i.cars.slice(1).map((f,p)=>{let v=new ee(i.gang,this.under);return v.castShadow=!0,r.add(v),{m:v,x:(i.cars[p].x-i.cars[p].half+f.x+f.half)/2}});this.root.add(r);let d={kind:t,g:r,K:i,u:a,cars:l,gangs:u,lane:e,dir:n,s:0,v:0,half:i.half,door:[0,0],roll:0,y:i.y,len:i.half*2};for(let f of l)f.flip&&(f.dv=f.m.material);return this.all.push(d),this.pose(d),d}kill(){for(let t of this.all){this.root.remove(t.g);for(let e of t.cars)e.m.material.dispose()}this.all.length=0}pose(t){let e=this.w.line,n={},i={},r=t.lane;for(let o of t.cars){let a=o.half*.64,c=t.s+o.x*t.dir;e.at(c+a,n),e.at(c-a,i);let l=n.x-n.tz*r,h=n.z+n.tx*r,u=i.x-i.tz*r,d=i.z+i.tx*r,f=Math.atan2(-(h-d),l-u),p=t.dir<0!=!!o.flip,v=Math.atan2(n.h-i.h,2*a);o.g.position.set((l+u)/2,(n.h+i.h)/2+t.y,(h+d)/2),o.g.rotation.set(0,f+(p?Math.PI:0),0,"YZX"),o.g.rotation.z=p?-v:v,o.g.rotation.x=(p?-1:1)*(t.roll||0),o.h=f}for(let o of t.gangs)e.at(t.s+o.x*t.dir,n),o.m.position.set(n.x-n.tz*r,n.h+t.y,n.z+n.tx*r),o.m.rotation.y=n.a;for(let o of t.cars){let a=t.dir<0!=!!o.flip,c=o.m.material.userData.dv||(o.m.material.userData.dv=null),l=o.v||(o.v=new gt);l.set(a?t.door[1]:t.door[0],a?t.door[0]:t.door[1]);let h=o.m.material.userData.shader;h&&(h.uniforms.uDoor.value=l,h.uniforms.uFlip.value=o.flip?-1:1)}}setLed(t,e){let[n,i]=this.led;i.fillStyle="#060708",i.fillRect(0,0,256,64),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffb12e";let r=(o,a)=>{let c=27;do i.font=`700 ${c}px ${Cn}`,c--;while(i.measureText(o).width>244&&c>10);i.fillText(o,128,a)};r(t,17),r(e||t,49),this.ledT.needsUpdate=!0}};var gx=["#e9e8e4","#dddfe0","#17191b","#2a2d31","#8d9296","#60666b","#23364d","#74261f","#cfc7b6","#39463c","#b8bcbe","#f2f1ec"].map(It);function So(s){let t=[],e=(r,o)=>{r=r.index?r.toNonIndexed():r,r.deleteAttribute("uv");let a=r.attributes.position.count,c=new Float32Array(a).fill(o);r.setAttribute("aP",new re(c,1)),t.push(r)},n=(r,o,a,c,l,h)=>{let u=new Bi;r.forEach((p,v)=>v?u.lineTo(p[0],p[1]):u.moveTo(p[0],p[1]));let d=new ms(u,{depth:1,bevelEnabled:!1,steps:4,curveSegments:4}),f=d.attributes.position;for(let p=0;p<f.count;p++){let v=f.getY(p),g=f.getZ(p)-.5,m=Rt((v-c)/(l-c),0,1),b=Math.abs(g)>.49?.94:1;f.setX(p,f.getX(p)*b),f.setZ(p,g*2*At(o,a,m*m)),b<1&&f.setY(p,c+(v-c)*.97+.01)}d.computeVertexNormals(),e(d,h)},i=s.L/2;n(s.body,s.W/2,s.W/2-.06,s.b0,s.b1,1),s.cab&&n(s.cab,s.W/2-.08,s.W/2-.26,s.b1-.02,s.H,2),s.roof&&n(s.roof,s.W/2-.25,s.W/2-.27,s.H-.05,s.H+.03,1);for(let r of s.wh)for(let o of[-1,1])e(new Oe(s.r,s.r,.24,14).rotateX(Math.PI/2).translate(r,s.r,o*(s.W/2-.1)),3),e(new Oe(s.r*.6,s.r*.6,.02,12).rotateX(Math.PI/2).translate(r,s.r,o*(s.W/2+.025)),6);for(let r of[-1,1])e(new be(.08,.14,.38).translate(i-.03,s.b0+(s.hl||.42),r*(s.W/2-.3)),4),e(new be(.08,.13,.42).translate(-i+.03,s.b0+(s.tl||.48),r*(s.W/2-.29)),5);return s.more&&s.more(e),In(t)}var xx=()=>[{g:So({L:4.6,W:1.84,H:1.44,b0:.22,b1:.86,r:.33,wh:[1.4,-1.36],body:[[-2.3,.3],[-2.28,.86],[-1.6,.93],[.95,.9],[2,.72],[2.3,.55],[2.28,.26],[-2.2,.24]],cab:[[-1.85,.88],[-1.05,1.4],[.05,1.42],[1.1,.86]],roof:[[-1,1.39],[-.9,1.44],[0,1.45],[.08,1.41]]}),hx:2.25,hy:.62,w:3},{g:So({L:4.65,W:1.9,H:1.66,b0:.28,b1:1,r:.37,wh:[1.42,-1.4],body:[[-2.3,.36],[-2.3,1.02],[.95,1.03],[2.05,.92],[2.32,.7],[2.3,.32],[-2.2,.3]],cab:[[-2.2,1],[-1.85,1.62],[.2,1.65],[1.2,1]],roof:[[-1.9,1.6],[-1.75,1.69],[.1,1.69],[.25,1.62]]}),hx:2.28,hy:.74,w:3},{g:So({L:3.6,W:1.6,H:1.5,b0:.22,b1:.9,r:.29,wh:[1.15,-1.15],body:[[-1.8,.3],[-1.8,.92],[.95,.92],[1.6,.74],[1.8,.5],[1.76,.26],[-1.7,.24]],cab:[[-1.72,.9],[-1.45,1.46],[.1,1.49],[1,.9]],roof:[[-1.45,1.44],[-1.35,1.52],[.05,1.53],[.15,1.46]]}),hx:1.76,hy:.6,w:1.4},{g:So({L:5.1,W:1.74,H:1.95,b0:.4,b1:1.12,r:.34,wh:[1.75,-1.35],body:[[-2.55,.62],[-2.55,.8],[1.1,.82],[1.12,1.14],[2.4,1.12],[2.55,.8],[2.5,.42],[1.2,.42]],cab:[[1.16,1.1],[1.2,1.9],[2,1.92],[2.42,1.1]],more:s=>{s(new be(3.5,.34,.05).translate(-.7,1,.85),1),s(new be(3.5,.34,.05).translate(-.7,1,-.85),1),s(new be(2.4,.7,1.3).translate(-.9,1.18,0),7)}}),hx:2.5,hy:.82,w:.9,fix:6},{g:So({L:10.6,W:2.45,H:3.05,b0:.32,b1:1.45,r:.46,wh:[3.2,-2.7],hl:.5,tl:.6,body:[[-5.3,.4],[-5.3,1.45],[5.28,1.45],[5.3,.36]],cab:[[-5.28,1.43],[-5.22,2.6],[5.16,2.6],[5.27,1.43]],more:s=>s(new be(10.4,.5,2.16).translate(0,2.82,0),1)}),hx:5.25,hy:.85,w:.8,slow:.8,bus:1}],Od=[{u:4.3,d:1,v:12.5},{u:1,d:1,v:14.5},{u:-2.4,d:-1,v:14},{u:-5.7,d:-1,v:12}],jl=class{constructor(t){this.w=t,this.K=xx(),this.r=He(77),this.list=[];let e=14;this.root=new Se,t.scene.add(this.root),this.mat=Ie(new we({roughness:.4,envMapIntensity:1.1}),{key:"cars",vHead:"attribute float aP; attribute vec4 iC; varying float vK; varying vec4 vCc;",vert:"vK=aP; vCc=iC;",fHead:"varying float vK; varying vec4 vCc;",frag:"float k=floor(vK+.5); vec3 c=vCc.rgb; gRough=.28; if(k==2.){ c=vec3(.018,.022,.026); gRough=.05; } else if(k==3.){ c=vec3(.02); gRough=.9; } else if(k==4.){ c=vec3(.7); gEm=vec3(1.,.95,.85)*(.05+2.6*uNight); } else if(k==5.){ c=vec3(.35,.02,.02); gEm=vec3(1.,.04,.02)*(.03+.9*uNight+vCc.a*2.2); } else if(k==6.){ c=vec3(.42,.43,.44); gRough=.35; gMetal=.8; } else if(k==7.){ c=vec3(.42,.34,.22); gRough=.9; } diffuseColor.rgb=c;"}),this.K.forEach(i=>{let r=new Qt;for(let o in i.g.attributes)r.setAttribute(o,i.g.attributes[o]);i.at=new Tn(new Float32Array(e*4),4),r.setAttribute("iC",i.at),i.m=new Bn(r,this.mat,e),i.m.castShadow=i.m.receiveShadow=!0,i.m.frustumCulled=!1,i.m.count=0,this.root.add(i.m)});let n=new Qt;this.P=new Float32Array(720),this.A=new Float32Array(960),n.setAttribute("position",new re(this.P,3)),n.setAttribute("aC",new re(this.A,4)),this.pts=new gi(n,t.pts),this.pts.frustumCulled=!1,this.pts.renderOrder=6,this.root.add(this.pts),this.o={},this.walk=bi(t.lite?12:34,{seed:9}),this.root.add(this.walk),this.W=[]}reset(t,e){let n=this.r,i=this.w.line;this.list=[];let r=this.K.map(()=>0);for(let o=0;o<e;o++){let a=n()*9.1,c=0;for(;c<this.K.length-1&&(a-=this.K[c].w,!(a<0));c++);if(r[c]>=13&&(c=0),r[c]>=13)continue;let l=r[c]++,h=this.K[c].bus?n()<.5?0:3:n.int(0,3),u=this.K[c].bus?[It("#2f63a8"),It("#3f8a4c"),It("#b5413a")][n.int(0,2)]:n.pick(gx);this.list.push({k:c,idx:l,ln:h,p:u,s:t-140+(o+n())/e*620,v:Od[h].v,f:.85+n()*.3,br:0})}this.K.forEach((o,a)=>{o.m.count=r[a]}),this.W=[];for(let o=0;o<this.walk.count;o++)this.W.push({s:t-120+n()*420,u:n()<.4?-9.2-n()*2.4:9.2+n()*4.8,d:n()<.5?1:-1,v:1+n()*.5,k:.9+n()*.16})}update(t,e,n){let i=this.w.line,r=this.o,o=150,a=520,c=0,l=(h,u,d,f,p,v,g)=>{c>=240||(this.P.set([h,u,d],c*3),this.A.set([f,p,v,g],c*4),c++)};for(let h of this.list){let u=this.K[h.k],d=Od[h.ln],f=d.v*h.f*(u.slow||1);for(let M of this.list)if(M!==h&&M.ln===h.ln){let T=(M.s-h.s)*d.d;T>0&&T<26&&(f=Math.min(f,Math.max(0,(T-8-(u.bus?4:0))*.8)))}for(let M of i.xs){let T=(M-d.d*15-h.s)*d.d;T>0&&T<40&&(n+M*.13)%26>15&&(f=Math.min(f,Math.max(0,(T-u.hx)*.7)))}let p=h.v;h.v=f<h.v?Ue(h.v,f,2.2,t):Math.min(f,h.v+2.2*t),h.v<.15&&f<.2&&(h.v=0),h.br=Ue(h.br,p-h.v>.6*t||h.v<.3?1:0,8,t),h.s+=h.v*t*d.d,(h.s>e+a||h.s>i.len-4)&&(h.s=Math.max(4,e-o)+this.r()*30),(h.s<e-o||h.s<4)&&(h.s=Math.min(i.len-5,e+a-this.r()*30)),i.pt(h.s,d.u,r);let v=(i.gf(h.s+1.5)-i.gf(h.s-1.5))/3*d.d,g=r.a+(d.d<0?Math.PI:0),m=Math.cos(g),b=Math.sin(g),w=r.g+.01;if(u.m.instanceMatrix.array.set([m,v,-b,0,0,1,0,0,b,0,m,0,r.px,w,r.pz,1],h.idx*16),u.at.array.set([h.p[0],h.p[1],h.p[2],h.br],h.idx*4),this.w.pts.visible)for(let M of[-.62,.62]){let T=u.hx+.1;l(r.px+m*T+b*M,w+u.hy,r.pz-b*T+m*M,1.1,1,.85,1.5),l(r.px-m*T+b*M,w+u.hy+.1,r.pz+b*T+m*M,.9+h.br,.05,.03,.8+h.br*.6)}}for(let h of this.K)h.m.instanceMatrix.needsUpdate=!0,h.at.needsUpdate=!0;this.pts.geometry.setDrawRange(0,c),c&&(this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.aC.needsUpdate=!0),this.W.forEach((h,u)=>{h.s+=h.v*h.d*t,(h.s<e-130||h.s<5)&&(h.s=Math.min(i.len-6,e+290)),(h.s>e+300||h.s>i.len-5)&&(h.s=Math.max(6,e-125)),i.pt(h.s,h.u,r);let d=i.inTun(h.s,30);this.walk.userData.put(u,r.px,d?-60:r.g+.15,r.pz,r.a+(h.d<0?Math.PI:0),h.k,1)})}};var vx="varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",_x=`varying vec2 vU; uniform sampler2D t; uniform vec2 px; uniform float first,ex; vec3 s(vec2 o){ return min(texture2D(t,vU+o*px).rgb,vec3(14.)); }
float w(vec3 c){ return first>.5?1./(1.+max(c.r,max(c.g,c.b))*ex):1.; }
void main(){ vec3 a=s(vec2(0.)),b=s(vec2(-1.,-1.)),c=s(vec2(1.,-1.)),d=s(vec2(-1.,1.)),e=s(vec2(1.,1.)); float wa=w(a)*4.,wb=w(b),wc=w(c),wd=w(d),we=w(e); vec3 q=(a*wa+b*wb+c*wc+d*wd+e*we)/(wa+wb+wc+wd+we);
 if(first>.5){ float l=max(q.r,max(q.g,q.b))*ex; q*=smoothstep(.75,2.6,l); } gl_FragColor=vec4(max(q,vec3(0.)),1.); }`,yx="varying vec2 vU; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=texture2D(t,vU+vec2(-px.x,0.)).rgb+texture2D(t,vU+vec2(px.x,0.)).rgb+texture2D(t,vU+vec2(0.,-px.y)).rgb+texture2D(t,vU+vec2(0.,px.y)).rgb; c=c*.125+texture2D(t,vU).rgb*.5; gl_FragColor=vec4(c*k,1.); }",Mx=`varying vec2 vU; uniform sampler2D t,g; uniform vec2 px,size; uniform float bloom,vig,sharp,uT,con,sat; uniform vec3 sh,hi;
float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
void main(){ vec3 c=texture2D(t,vU).rgb;
 if(sharp>0.){ vec3 a=texture2D(t,vU+vec2(px.x,0.)).rgb+texture2D(t,vU-vec2(px.x,0.)).rgb+texture2D(t,vU+vec2(0.,px.y)).rgb+texture2D(t,vU-vec2(0.,px.y)).rgb; a*=.25; vec3 d=c-a; float m=max(c.g,a.g)+.04; c+=clamp(d,-m*.22,m*.22)*sharp; }
 c=max(c,vec3(0.))+texture2D(g,vU).rgb*bloom; vec2 v=(vU-.5)*vec2(min(size.x/size.y,1.5),min(size.y/size.x,1.5)); c*=1.-vig*smoothstep(.12,.85,dot(v,v)*1.6);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 vec3 q=gl_FragColor.rgb; float l=dot(q,vec3(.2126,.7152,.0722)); q=mix(vec3(l),q,sat); q*=mix(sh,hi,smoothstep(.0,.55,l)); q=pow(max(q,vec3(0.)),vec3(mix(.86,1.,smoothstep(.0,.22,l)))); q=mix(q,q*q*(3.-2.*q)*1.02,con); gl_FragColor.rgb=max(q,vec3(0.));
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(h(gl_FragCoord.xy+fract(uT)*61.)-.5)*.012;
}`,Eo=class{static ok(t){return t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float")}constructor(t,e=4){this.r=t,this.samples=e,this.cam=new vs(-1,1,1,-1,0,1),this.scene=new mi;let n=new Qt;n.setAttribute("position",new Ot([-1,-1,0,3,-1,0,-1,3,0],3)),this.tri=new ee(n),this.tri.frustumCulled=!1,this.scene.add(this.tri),this.scene.matrixWorldAutoUpdate=!1;let i=(o,a,c={})=>new Re({vertexShader:vx,fragmentShader:o,uniforms:Object.fromEntries(Object.entries(a).map(([l,h])=>[l,{value:h}])),depthTest:!1,depthWrite:!1,toneMapped:!1,...c}),r=()=>new gt;this.down=i(_x,{t:null,px:r(),first:0,ex:1}),this.up=i(yx,{t:null,px:r(),k:1},{blending:_s,transparent:!0}),this.last=i(Mx,{t:null,g:null,px:r(),size:r(),bloom:.42,vig:.2,sharp:0,uT:0,con:.14,sat:1.08,sh:new F(1,1,1),hi:new F(1,1,1)},{toneMapped:!0}),this.rt=new xn(4,4,{type:_i,samples:e}),this.rt.texture.generateMipmaps=!1,this.mips=[];for(let o=0;o<5;o++){let a=new xn(4,4,{type:_i,depthBuffer:!1});a.texture.generateMipmaps=!1,this.mips.push(a)}this.w=this.h=0}size(){let t=this.r.getDrawingBufferSize(bx),e=Math.max(8,t.x),n=Math.max(8,t.y);e===this.w&&n===this.h||(this.w=e,this.h=n,this.rt.setSize(e,n),this.mips.forEach((i,r)=>i.setSize(Math.max(2,e>>r+1),Math.max(2,n>>r+1))))}pass(t,e){this.tri.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}begin(){this.size(),this.r.setRenderTarget(this.rt)}end(t={}){let e=this.r,n=this.down.uniforms,i=this.up.uniforms,r=this.last.uniforms,o=e.autoClear,a=e.shadowMap.autoUpdate;e.autoClear=!1,e.shadowMap.autoUpdate=!1,n.ex.value=e.toneMappingExposure;let c=this.rt;this.mips.forEach((l,h)=>{n.t.value=c.texture,n.px.value.set(1/c.width,1/c.height),n.first.value=h?0:1,this.pass(this.down,l),c=l});for(let l=this.mips.length-1;l>0;l--){let h=this.mips[l],u=this.mips[l-1];i.t.value=h.texture,i.px.value.set(1/h.width,1/h.height),i.k.value=.9,this.pass(this.up,u)}r.t.value=this.rt.texture,r.g.value=this.mips[0].texture,r.px.value.set(1/this.w,1/this.h),r.size.value.set(this.w,this.h),r.uT.value=(r.uT.value+.137)%1;for(let l in t)if(t[l]!==void 0){let h=r[l];h.value&&h.value.isVector3?h.value.set(...t[l]):h.value=t[l]}this.pass(this.last,null),e.autoClear=o,e.shadowMap.autoUpdate=a}dispose(){this.rt.dispose(),this.mips.forEach(t=>t.dispose())}},bx=new gt;async function Xh(s,t,e,n=1e4){let i=s.compile(t,e),r=performance.now();for(;i.size&&performance.now()-r<n;){for(let o of i){let a=s.properties.get(o).currentProgram;(!a||a.isReady())&&i.delete(o)}i.size&&await new Promise(o=>setTimeout(o,12))}}var bn=(s,t,e)=>new F(s,t,e),Co={uDark:{value:0},uAmb:{value:new Tt(.5,.5,.5)}},To=(s={})=>Ie(new we({vertexColors:!0,side:s.two?De:mn,envMapIntensity:s.env??.5,transparent:!!s.tr,opacity:s.op??1,depthWrite:!s.tr}),{key:"in"+(s.k||""),inside:1,noHL:1,uniforms:Co,vHead:"attribute vec3 aQ; varying vec3 vQ,vLp;",vert:"vQ=aQ; vLp=position;",fHead:"varying vec3 vQ,vLp; uniform float uDark; uniform vec3 uAmb;",frag:"gRough=vQ.x; gMetal=vQ.y; gEm=diffuseColor.rgb*vQ.z;"+(s.fab?"if(vQ.x>.95){ float f=ns(vLp.xz*90.+vLp.y*70.); diffuseColor.rgb*=.90+.18*f; }":""),out:s.cab?"outgoingLight*=mix(1.,.16,uDark); outgoingLight+=gA*uAmb*(.35+.35*max(gN.y,0.))*mix(1.,.10,uDark)+gA*vec3(.05,.055,.06)*uDark;":"float ao=.62+.38*smoothstep(1.05,2.2,vLp.y); outgoingLight*=mix(.8,.3,uDark); outgoingLight+=gA*(uAmb*.45*(1.-uDark)+vec3(1.,.93,.82)*(.30+.30*max(-0.,gN.y*.5+.5))*mix(.55,1.,uDark))*ao;"});function Mr(){let s=[],t=(e,n,i=[.7,0,0])=>{e=e.index?e.toNonIndexed():e;for(let l of Object.keys(e.attributes))["position","normal"].includes(l)||e.deleteAttribute(l);let r=e.attributes.position.count,o=new Float32Array(r*3),a=new Float32Array(r*3),c=Array.isArray(n)?n:It(n);for(let l=0;l<r;l++)o.set(c,l*3),a.set(i,l*3);return e.setAttribute("color",new re(o,3)),e.setAttribute("aQ",new re(a,3)),s.push(e),e};return{add:t,box:(e,n,i,r,o,a,c,l,h)=>{let u=new be(e,n,i);return h&&u.rotateZ(h),u.translate(r,o,a),t(u,c,l)},rod:(e,n,i,r,o,a=8)=>{let c=n.clone().sub(e),l=new Oe(i,i,c.length(),a,1);return l.applyQuaternion(new Fn().setFromUnitVectors(bn(0,1,0),c.clone().normalize())),l.translate((e.x+n.x)/2,(e.y+n.y)/2,(e.z+n.z)/2),t(l,r,o)},grid:(e,n,i,r,o)=>{let a=[],c=[];for(let h=0;h<=n;h++)for(let u=0;u<=i;u++)a.push(...e(h/n,u/i));for(let h=0;h<n;h++)for(let u=0;u<i;u++){let d=h*(i+1)+u,f=d+1,p=d+i+1,v=p+1;c.push(d,f,p,f,v,p)}let l=new Qt;return l.setAttribute("position",new Ot(a,3)),l.setIndex(c),l.computeVertexNormals(),t(l,r,o)},make:()=>In(s)}}var Ao=class{constructor(t){let e=this.g=new Se,n=Mr(),i="#1c2022",r="#2d3234",o=[.92,0,0],a="#"+new Tt(...t).getHexString(),c=b=>.16*b*b,l=[[5.86,1.56],[5.42,1.6],[5.18,1.6],[5.06,1.585],[4.62,1.4],[4.56,1.36],[4.54,1.28],[4.6,.7]];n.grid((b,w)=>{let M=At(1.22,-1.22,w),T=b*(l.length-1),R=Math.min(l.length-2,Math.floor(T)),S=T-R,x=At(l[R][0],l[R+1][0],S),_=At(l[R][1],l[R+1][1],S);return[x-(R>1||b>.3?c(M)*1.5:c(M)*.6),_,M]},21,24,i,o),n.grid((b,w)=>{let M=At(1.2,-1.2,w);return[4.6-c(M)*1.5+b*.05-.045,1.372+b*.03,M]},1,24,a,[.4,0,0]);{let b=new Bi,w=.66,M=.17,T=.05;b.moveTo(-w+T,-M),b.lineTo(w-T,-M),b.quadraticCurveTo(w,-M,w,-M+T),b.lineTo(w,M-T),b.quadraticCurveTo(w,M,w-T,M),b.lineTo(-w+T,M),b.quadraticCurveTo(-w,M,-w,M-T),b.lineTo(-w,-M+T),b.quadraticCurveTo(-w,-M,-w+T,-M);let R=new ms(b,{depth:.035,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2});R.rotateY(-Math.PI/2),R.rotateZ(-.36),R.translate(5.02,1.7,0),n.add(R,"#0c0e0f",[.35,.1,0])}for(let b of[-1,1])n.grid((w,M)=>{let T=At(5.72,3.7,Math.pow(w,.9)),R=At(1.5,3.42,Math.pow(w,.72)),S=.052+.03*w,x=M*Math.PI*2;return[T+Math.cos(x)*S*.8,R+Math.cos(x)*S*.8,b*(1.24-.13*w)+Math.sin(x)*S]},16,10,r,o),n.box(.13,2.4,.09,3.55,2.2,b*1.24,r,o),n.box(2.3,.1,.1,4.5,1.58,b*1.25,r,o),n.box(2.6,.55,.06,4.4,1.28,b*1.26,i,o);n.grid((b,w)=>{let M=At(-1.18,1.18,w),T=At(4.3,2.9,b),R=At(3.18,3.36,b)-M*M*.07;return[T-M*M*.18,R,M]},4,16,"#3a3f41",o),n.grid((b,w)=>{let M=At(-1.18,1.18,w);return[At(4.42,4.3,b)-M*M*.18,At(3.3,3.18,b)-M*M*.07,M]},1,16,i,o),n.box(.5,.03,.9,3.7,3.21,0,"#fff0d8",[.5,0,0]),[[.52,"#c9372c"],[.62,"#e8b321"],[.72,"#3f9a5c"],[.82,"#d9dcdc"]].forEach(([b,w])=>{let M=new Oe(.026,.028,.02,14);M.rotateZ(.4),M.translate(4.8-c(b)*1.5,1.492,b),n.add(M,w,[.4,0,.25])}),n.box(.16,.012,.26,4.8,1.482,.05,"#121516",[.5,0,0],.4),n.box(.2,.02,.16,4.8-c(.92)*1.5,1.462,-.92,"#121516",[.5,0,0],.4);let h=new ee(n.make(),To({cab:1,k:"cab",two:1,env:.35}));h.frustumCulled=!1,h.receiveShadow=!1,e.add(h);let u=Mr();u.rod(bn(0,0,0),bn(0,.15,0),.016,"#b9bfc1",[.3,.9,0],12);{let b=new Jr(.027,.13,4,12);b.rotateX(Math.PI/2),b.translate(0,.165,0),u.add(b,a,[.45,0,0])}this.lever=new ee(u.make(),To({cab:1,k:"cab",two:1,env:.35})),this.lever.position.set(4.78-c(.92)*1.5,1.45,-.92),e.add(this.lever),[this.c,this.x]=Hn(1024,256),this.tex=ii(this.c,{aniso:4});let d=new ee(new xi(1.24,.31),new Fi({map:this.tex,toneMapped:!1}));d.rotation.set(0,-Math.PI/2,0);let f=new Se;f.rotation.z=-.36,f.position.set(5.02,1.7,0),d.position.x=-.051,f.add(d),e.add(f),this.scr=d,this.u={uTime:ae.uTime,wet:{value:0},wp:{value:0},dir:{value:1},since:{value:9},sky:{value:new Tt},gnd:{value:new Tt},spd:{value:0}};let p=new ee(new xi(2.5,1.95),new Re({uniforms:this.u,transparent:!0,depthWrite:!1,side:De,vertexShader:"varying vec2 vU; void main(){ vU=(uv-.5)*vec2(2.5,1.95); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vU; uniform float uTime,wet,wp,dir,since,spd; uniform vec3 sky,gnd; float h(vec2 p){ p=fract(p*vec2(233.34,851.73)); p+=dot(p,p+23.45); return fract(p.x*p.y); }
      vec3 dr(vec2 p,float sz,float sd,float age){ vec2 g=p/sz,id=floor(g),f=fract(g)-.5; float r=h(id+sd); float per=2.5+r*5.,t=uTime/per+r*9.,k=floor(t); float rr=h(id+sd+k*1.7); vec2 o=(vec2(h(id+k+3.),h(id+k*2.+7.))-.5)*.62; float born=fract(t)*per; float vis=step(.36,rr)*smoothstep(0.,.05,min(born,age)); float R=(.10+.22*rr)*smoothstep(0.,.3,min(born,age)+.12); vec2 q=(f-o)*vec2(1.,.86); float d=length(q); return vec3(q/R,smoothstep(R,R*.72,d)*vis); }
      void main(){ float age=9.; vec2 q=vU-vec2(0.,-.92); float r=length(q),a=atan(q.x,q.y); float A=(a+1.25)/2.5; if(r<1.42&&r>.25&&A>0.&&A<1.){ float s=dir>0.?(wp>=A?(wp-A)*.6:9.):(wp<=A?(A-wp)*.6:9.); age=min(age,min(s+since,s>8.?9.:s+since)); }
        vec2 p=vU; p.y-=uTime*.002*spd; vec4 c=vec4(0.); for(int i=0;i<3;i++){ float sz=i==0?.042:i==1?.024:.013; vec3 d=dr(p+float(i)*3.7,sz,float(i)*11.,age); if(d.z>0.){ vec3 k=mix(gnd,sky,smoothstep(-.75,.55,-d.y)); k*=1.-.35*smoothstep(.6,1.,length(d.xy)); float al=d.z*(i==2?.26:.5); c.rgb=mix(c.rgb,k,al); c.a=max(c.a,al); } }
        float x=vU.x*24.,id=floor(x),rr=h(vec2(id,5.)),w=sin(vU.y*20.+rr*30.)*.22,l=smoothstep(.16,.04,abs(fract(x)-.5+w)),y=fract(vU.y*.8-uTime*(.10+.5*rr)*(.2+spd*.03)+rr); float al=l*smoothstep(.0,.08,y)*smoothstep(.45,.1,y)*step(.62,rr)*smoothstep(.4,1.4,age)*.3; c.rgb=mix(c.rgb,mix(gnd,sky,.72),al); c.a=max(c.a,al); c.a=max(c.a,(1.-smoothstep(0.,.35,age))*.07); gl_FragColor=vec4(c.rgb,c.a*wet);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));p.rotation.set(0,-Math.PI/2,0);let v=new Se;v.rotation.z=.62,v.position.set(5.05,2.45,0),v.add(p),p.renderOrder=8,this.glass=p,e.add(v);let g=Mr();g.box(.02,1.36,.018,0,.72,0,"#0b0c0d",[.6,0,0]),g.box(.025,.55,.032,-.01,.28,0,"#0b0c0d",[.6,0,0]);let m=new ee(g.make(),To({cab:1,k:"cab",two:1,env:.35}));m.material.transparent=!0,m.renderOrder=9,this.wiper=new Se,this.wiper.add(m),this.wiper.position.set(.05,-.92,0),v.add(this.wiper),this.wt=0,e.visible=!1}update(t,e){this.nz=At(this.nz||0,e.notch,1-Math.exp(-t*14)),this.lever.rotation.z=-this.nz*.115-.36,Co.uDark.value=e.dark;let n=this.u;if(n.wet.value=e.wet,n.spd.value=e.v,this.glass.visible=e.wet>0,n.sky.value.copy(e.sky.u.hor.value).multiplyScalar(e.dark>.6?.25:.95),n.gnd.value.copy(e.sky.u.gnd.value).lerp(e.sky.u.hor.value,.3).multiplyScalar(e.dark>.6?.3:.8),e.wet>0){let i=At(1.1,.25,Rt(e.v/22,0,1)),r=.72,o=r*2+i;this.wt=(this.wt+t)%o;let a=this.wt;a<r?(n.wp.value=.5-.5*Math.cos(Math.PI*a/r),n.dir.value=1,n.since.value=0):a<r*2?(n.wp.value=.5+.5*Math.cos(Math.PI*(a-r)/r),n.dir.value=-1,n.since.value=0):(n.wp.value=0,n.dir.value=-1,n.since.value=a-r*2)}else n.wp.value=0;this.wiper.rotation.x=e.wet>0?1.25-n.wp.value*2.5:1.545}draw(t){let e=this.x,n="'Barlow Semi Condensed',"+Cn;e.fillStyle="#0a0d0e",e.fillRect(0,0,1024,256),e.textBaseline="alphabetic";let i=512,r=212,o=178,a=Math.PI*1.06,c=Math.PI*1.94,l=90,h=d=>At(a,c,Rt(d/l,0,1));e.lineWidth=9,e.strokeStyle="#2a3032",e.beginPath(),e.arc(i,r,o,a,c),e.stroke(),e.strokeStyle=t.kmh>t.lim+1?"#ff4b36":t.hue,e.beginPath(),e.arc(i,r,o,a,h(t.kmh)),e.stroke(),e.strokeStyle="#ff4b36",e.lineWidth=5,e.beginPath(),e.arc(i,r,o+11,h(t.lim),c),e.stroke(),e.strokeStyle="#78828a",e.lineWidth=3;for(let d=0;d<=l;d+=10){let f=h(d),p=Math.cos(f),v=Math.sin(f);e.beginPath(),e.moveTo(i+p*(o-12),r+v*(o-12)),e.lineTo(i+p*(o-24),r+v*(o-24)),e.stroke()}e.textAlign="center",e.fillStyle="#fff",e.font=`700 128px ${n}`,e.fillText(Math.round(t.kmh),i,192),e.fillStyle="#8b959b",e.font=`600 26px ${n}`,e.fillText("km/h",i,226),e.textAlign="left",e.fillStyle="#8b959b",e.font=`600 25px ${n}`,e.fillText(t.at?"\uC774\uBC88 \uC5ED":"\uB2E4\uC74C \uC5ED",30,50),e.fillStyle="#fff";let u=50;do e.font=`700 ${u}px ${n}`,u-=2;while(e.measureText(t.next).width>270);e.fillText(t.next,30,104),e.fillStyle=t.hue,e.font=`700 46px ${n}`,e.fillText(t.dist,30,162),e.fillStyle=t.sec<0?"#ff6a55":"#b8c0c4",e.font=`600 32px ${n}`,e.fillText(t.sec<0?`${-t.sec}\uCD08 \uB2A6\uC74C`:`${t.sec}\uCD08 \uB0A8\uC74C`,30,208),e.fillStyle="#23292b",e.fillRect(30,226,250,7),e.fillStyle=t.hue,e.fillRect(30,226,250*Rt(t.prog,0,1),7),e.textAlign="right",e.fillStyle="#fff",e.font=`600 40px ${n}`,e.fillText(t.clock,994,54);for(let d=-4;d<=4;d++){let f=752+(d+4)*27,p=d===0?t.notch===0:d>0?t.notch>=d:t.notch<=d;e.fillStyle=p?d>0?"#58b56b":d<0?"#ff9d2e":"#fff":"#262c2e";let v=d===0?14:12+Math.abs(d)*9;e.fillRect(f,132-v,21,v)}e.fillStyle="#8b959b",e.font=`600 24px ${n}`,e.textAlign="left",e.fillText("\uC81C\uB3D9",752,160),e.textAlign="right",e.fillText("\uAC00\uC18D",991,160),e.fillStyle=t.door?"#ff9d2e":"#58b56b",e.beginPath(),e.arc(764,206,10,0,7),e.fill(),e.textAlign="left",e.fillStyle="#d8dee0",e.font=`600 30px ${n}`,e.fillText(t.door?"\uBB38 \uC5F4\uB9BC":"\uBB38 \uB2EB\uD798",784,217),t.nx&&(e.fillStyle="#0a0d0e",e.fillRect(744,172,262,64),e.textAlign="right",e.fillStyle="#ffce7a",e.fillText(t.nx,991,217)),this.tex.needsUpdate=!0}},Ro=class{constructor(t){let e=Mr(),n=Mr(),i="#"+new Tt(...t).getHexString(),r="#e3e0d8",o=ei/2-.12,a=1.06,c=[.75,0,0],l=[.25,.9,0];e.box(o*2,.04,2.5,0,a-.02,0,"#7c7f7e",[.55,0,0]),e.box(o*2,.005,.5,0,a+.003,0,"#5f6463",[.6,0,0]),e.grid((M,T)=>{let R=At(1.2,-1.2,T);return[At(-o,o,M),3.3-Math.pow(Math.abs(R)/1.2,4)*.22,R]},1,16,"#efede7",c);for(let M of[-.62,.62])e.box(o*2-.4,.03,.16,0,3.285,M,"#fff3dc",[.5,0,.9]);e.box(o*2-.2,.05,.4,0,3.27,0,"#d9d6cf",c);for(let M=-o+.5;M<o;M+=.35)e.box(.16,.012,.3,M,3.243,0,"#9da09f",c);let h=Wi.map(M=>[M-.72,M+.72]).sort((M,T)=>M[0]-T[0]),u=[[-o,h[0][0]],[h[0][1],h[1][0]],[h[1][1],o]];for(let M of[-1,1]){e.box(o*2,.36,.06,0,3.02,M*1.23,r,c),e.box(o*2,.05,.1,0,2.83,M*1.215,"#c9c6be",c);for(let[T,R]of u){let S=R-T,x=(T+R)/2;e.box(S,.62,.06,x,a+.31,M*1.25,r,c),e.box(S,.035,.11,x,1.66,M*1.235,"#b9b6ae",c);let _=Math.max(1,Math.round(S/1.6));for(let O=0;O<=_;O++)e.box(.09,1.2,.06,At(T+.045,R-.045,O/_),2.24,M*1.245,r,c);let y=T+(T===-o?.5:.18),E=R-(R===o?.5:.18),C=E-y,D=(y+E)/2;e.box(C,.11,.44,D,a+.4,M*.98,"#3c4a52",[1,0,0]),e.box(C,.46,.09,D,a+.74,M*1.17,"#3c4a52",[1,0,0],0),e.box(C,.035,.095,D,a+.985,M*1.17,i,[.6,0,0]),e.box(C,.3,.05,D,a+.2,M*1.1,"#8d908f",[.5,.3,0]);let B=Math.round(C/.5);for(let O=1;O<B;O++)e.box(.012,.115,.445,y+C*O/B,a+.403,M*.98,"#1f2324",[1,0,0]);for(let O of[y-.06,E+.06])e.rod(bn(O,a,M*.74),bn(O,3.26,M*.74),.017,"#cfd4d5",l),e.rod(bn(O,a+1.25,M*.74),bn(O,a+1.25,M*1.2),.014,"#cfd4d5",l),n.box(.018,.85,.42,O,a+.8,M*.98,"#dbe6e6",[.06,0,0]);e.rod(bn(y,2.92,M*.72),bn(E,2.92,M*.72),.015,"#cfd4d5",l),e.rod(bn(y,2.8,M*1.02),bn(E,2.8,M*1.02),.014,"#cfd4d5",l);for(let O=y+.3;O<E-.1;O+=.42){e.box(.022,.17,.008,O,2.83,M*.72,"#4a4e4f",c);let G=new gs(.052,.009,6,14);G.translate(O,2.7,M*.72),e.add(G,i,[.5,0,0])}}for(let T of Wi)e.box(1.5,.05,.12,T,a+.01,M*1.24,"#d9ab18",c)}for(let M of Wi)e.rod(bn(M,a,0),bn(M,3.26,0),.018,"#cfd4d5",l);for(let M of[-o,o])e.box(.08,2.24,.55,M,2.18,.96,r,c),e.box(.08,2.24,.55,M,2.18,-.96,r,c),e.box(.08,.3,1.5,M,3.15,0,r,c),e.box(.7,2.1,.06,M+Math.sign(M)*.3,2.1,.72,"#4b4f50",[1,0,0]),e.box(.7,2.1,.06,M+Math.sign(M)*.3,2.1,-.72,"#4b4f50",[1,0,0]);this.geo=e.make(),this.gl=n.make(),this.mat=To({k:"room",fab:1,two:1,env:.4}),this.gm=To({k:"rglass",tr:1,op:.22,two:1,env:1});let d=Mr(),f=2.02;d.box(.7,.62,.045,0,a+.31,0,i,[.45,.1,0]),d.box(.7,.26,.045,0,a+f-.13,0,i,[.45,.1,0]);for(let M of[-.295,.295])d.box(.11,f-.86,.045,M,a+.62+(f-.88)/2,0,i,[.45,.1,0]);d.box(.03,f,.05,.352,a+f/2,0,"#1a1d1e",c),this.leaf=d.make(),[this.c,this.x]=Hn(512,128),this.tex=ii(this.c,{aniso:4}),this.scr=new Fi({map:this.tex,toneMapped:!1}),this.g=new Se,this.cars=[0,1,2].map(M=>{let T=new Se,R=new ee(this.geo,this.mat),S=new ee(this.gl,this.gm);S.renderOrder=4,R.frustumCulled=S.frustumCulled=!1,T.add(R,S);let x=[];for(let _ of[-1,1])for(let y of Wi){for(let E of[-1,1]){let C=new ee(this.leaf,this.mat);C.scale.x=-E,C.position.set(y+E*.36,0,_*1.255),T.add(C),x.push({l:C,d:y,e:E,z:_})}if(M===1){let E=new ee(new xi(1.02,.255),this.scr);E.position.set(y,3.02,_*1.19),E.rotation.y=_>0?Math.PI:0,T.add(E)}}return T.userData.L=x,T.visible=!1,T});let p=21,v=M=>{let T=Math.sin(M*91.7)*43758.5;return T-Math.floor(T)},g=this.sit=bi(p,{sit:1,inside:1,seed:12}),m=[];for(let M of[-1,1])for(let[T,R]of[[-2.35,2.35],[-5.4,-4.5],[4.5,5.4]])for(let S=T;S<=R+.01;S+=.5)m.push([S,M]);let b=0;m.forEach(([M,T],R)=>{b<p&&v(R)<.62&&!(T>0&&Math.abs(M+.4)<.9)&&g.userData.put(b++,M,a,T*1.02,T>0?Math.PI/2:-Math.PI/2,.95+v(R+50)*.1)}),g.count=b,this.cars[1].add(g);let w=this.std=bi(5,{inside:1,seed:31});[[-3,.35,.4],[3.55,-.3,2.2],[1.5,.15,-1.2],[-4.2,-.2,3],[4.4,.3,1]].forEach((M,T)=>w.userData.put(T,M[0],a,M[1],M[2],.98)),this.cars[1].add(w)}attach(t){t.cars.forEach((e,n)=>{e.g.add(this.cars[n])})}show(t){for(let e of this.cars)e.visible=t}door(t,e){for(let n of this.cars)for(let i of n.userData.L)i.l.position.x=i.d+i.e*(.36+(i.z<0?t:e)*.7)}draw(t){let e=this.x,n=Cn;e.fillStyle="#0c1012",e.fillRect(0,0,512,128),e.fillStyle=t.hue,e.fillRect(0,0,512,34),e.textBaseline="middle",e.textAlign="left",e.fillStyle=t.ink,e.font=`700 22px ${n}`,e.fillText(t.at?"\uC774\uBC88 \uC5ED":"\uB2E4\uC74C \uC5ED",16,18),e.textAlign="right",e.fillText(`${t.end}\uD589`,496,18),e.textAlign="left",e.fillStyle="#fff";let i=58;do e.font=`800 ${i}px ${n}`,i-=2;while(e.measureText(t.next).width>330);e.fillText(t.next,16,74),e.fillStyle="#9aa5aa",e.font=`600 20px 'Barlow Semi Condensed',${n}`,e.fillText(t.en,18,112),e.textAlign="right",e.fillStyle="#ffce7a",e.font=`700 26px ${n}`,e.fillText(t.side,496,80),this.tex.needsUpdate=!0}};var Ql=class{constructor(t,e={}){this.r=t,this.lite=e.lite||0,this.touch=!!e.touch;let n=this.scene=new mi;n.matrixWorldAutoUpdate=!0,this.cam=new Ke(60,1,.12,5200),this.sky=new Vl(t),n.add(this.sky.mesh,this.sky.sun,this.sky.sun.target,this.sky.hemi),t.toneMapping=ys,t.outputColorSpace=We,t.shadowMap.enabled=!0,t.shadowMap.type=Xa,t.info.autoReset=!0,this.world=new Zl(n,t,{lite:this.lite}),this.fleet=new Kl(this.world),this.traffic=new jl(this.world),this.post=!this.lite&&Eo.ok(t)?new Eo(t,e.samples??4):null,this.q=2,this.t=0,this.focus=new F,this.range=95}setQ(t){this.q=t,this.sky.shadow(t>1?2048:1024,this.range)}load(t,e,n,i){this.fleet.kill(),this.world.start(t,n),this.look(e,n,i)}look(t,e,n){this.time=t,this.season=e,this.wet=n,this.sky.set(t,n,e),this.scene.environment=this.sky.env.texture,this.scene.environmentIntensity=this.sky.envI,this.world.light(this.sky),this.exp=this.sky.exposure,this.setQ(this.q)}size(t,e){this.W=t,this.H=e,this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.world.pts.uniforms.k.value=this.r.getDrawingBufferSize(new gt).y*.75,this.post&&this.post.size()}render(){let{r:t,scene:e,cam:n,sky:i}=this;if(ae.uTime.value=this.t,t.toneMappingExposure=this.exp*(this.expK||1),i.follow(n.position,this.focus),this.post){this.post.begin(),t.toneMapping=Mn,t.render(e,n),t.toneMapping=ys;let r=this.time;this.post.end({bloom:r==="night"?.62:r==="dusk"?.42:.26,sharp:this.q>1?0:.25,vig:.2,con:r==="day"?.24:.16,sat:r==="day"?1.08:1.1,sh:r==="night"?[.9,.97,1.12]:r==="dusk"?[.94,.95,1.08]:[1,1,1],hi:r==="dusk"?[1.05,1,.94]:r==="dawn"?[1.03,1,.97]:[1.02,1,.98]})}else t.render(e,n)}};var Si=3.6,wx=[.35,.65,.95,1.2],zd=[.4,.8,1.2,1.6],Sx=2.6,Ls=[{id:"A1",route:"A",from:0,to:4,name:"\uB300\uC804 \uC2DC\uB0B4 \uC9E7\uAC8C"},{id:"A2",route:"A",from:4,to:7,name:"\uB300\uB3D9\uC5ED\uC5D0\uC11C \uD55C\uB0A8\uB300"},{id:"A3",route:"A",from:7,to:11,name:"\uD55C\uB0A8\uB300\uC5D0\uC11C \uC138\uC885\uAE4C\uC9C0"},{id:"A0",route:"A",from:0,to:11,name:"\uB178\uC120 A \uC804 \uAD6C\uAC04"},{id:"B1",route:"B",from:0,to:3,name:"\uC815\uBD80\uCCAD\uC0AC\uC5D0\uC11C \uC678\uC0BC"},{id:"B2",route:"B",from:3,to:7,name:"\uC678\uC0BC\uC5D0\uC11C \uC815\uBD80\uC138\uC885\uCCAD\uC0AC"},{id:"B0",route:"B",from:0,to:7,name:"\uB178\uC120 B \uC804 \uAD6C\uAC04"}],$h=[[0,"\uC218\uC2B5 \uAE30\uAD00\uC0AC"],[300,"\uAE30\uAD00\uC0AC"],[900,"\uC120\uC784 \uAE30\uAD00\uC0AC"],[2e3,"\uC218\uC11D \uAE30\uAD00\uC0AC"],[4e3,"\uD558\uB298\uC5F4\uCC28 \uBA85\uC7A5"]],tc=s=>$h.filter(t=>t[0]<=s).pop()[1],qh=80;function ec(s){let e=Math.ceil(s.len/4),n=[];for(let a=0;a<=e;a++){let c=Math.abs(s.kAt(a*4)),l=3.6*Math.sqrt(1.5/Math.max(c,1e-5));n.push(Rt(Math.floor(l/10)*10,30,qh))}let i=n.map((a,c)=>Math.min(...n.slice(Math.max(0,c-4),c+5))),r=[];i.forEach((a,c)=>{a=a>60?qh:a;let l=r[r.length-1];l&&l.v===a?l.s1=(c+1)*4:r.push({s0:c*4,s1:(c+1)*4,v:a})});for(let a=0;a<6;a++)for(let c=1;c<r.length-1;c++){let l=r[c].s1-r[c].s0,h=r[c-1],u=r[c+1];l<130&&r[c].v>Math.max(h.v,u.v)?r[c].v=Math.max(h.v,u.v):l<70&&r[c].v>Math.min(h.v,u.v)&&(r[c].v=Math.min(h.v,u.v))}let o=[];return r.forEach(a=>{let c=o[o.length-1];c&&c.v===a.v?c.s1=a.s1:o.push({...a})}),o}var nc=(s,t)=>(s.find(e=>t<e.s1)||s[s.length-1]).v,kd=s=>s.slice(1).map((t,e)=>({s:t.s0-(t.v<s[e].v?6:-2),v:t.v}));function Yh(s,t,e,n=1){let i=Math.max(4,Math.ceil(e-t)),r=(e-t)/i,o=[];for(let c=0;c<=i;c++)o.push(nc(s,t+c*r)/Si*.93);o[0]=o[i]=0;for(let c=1;c<=i;c++)o[c]=Math.min(o[c],Math.sqrt(o[c-1]**2+2*.85*n*r));for(let c=i-1;c>=0;c--)o[c]=Math.min(o[c],Math.sqrt(o[c+1]**2+2*.78*n*r));let a=0;for(let c=0;c<i;c++)a+=r/Math.max(.35,(o[c]+o[c+1])/2);return Math.round(a+5)}function Ex(s,t,e,n){let i=Math.abs(s),r=i<=.4?40:i>5?0:Math.round(36-(i-.4)*6),o=t<=0?25:Math.max(0,Math.round(25-t*1.6)),a=Math.max(0,20-e*5),c=Math.max(0,Math.round(15-n*3));return{stop:r,time:o,ride:a,limit:c,sum:r+o+a+c}}var Zh=s=>s>=92?"S":s>=82?"A":s>=68?"B":"C";function Jh(s){let t=s.grip||1,e=Math.min(s.max||99,s.lim/Si-.7);e=Math.min(e,Math.sqrt(Math.max(0,2*.72*t*Math.max(0,s.d-.02))));for(let n of s.next||[])e=Math.min(e,Math.sqrt((n.v/Si-.7)**2+2*.65*t*Math.max(0,n.d-6)));return s.d<.6&&(e=Math.min(e,Math.max(.12,s.d*.9))),Rt((e-s.v)*1.6+(s.d<90&&e<s.v+.5&&s.v>.4&&s.v*s.v/(2*Math.max(s.d,.05))>.5?-Math.min(1.1,s.v*s.v/(2*Math.max(s.d,.05)))*.9:0),-1.3*t,.95)}var Io=class{constructor(t,e,n,i,r){this.L=t,this.Q=e,this.c=n,this.wet=!!i.wet,this.grip=i.wet?.78:1,this.ev=r,this.s=t.st[n.from].s,this.v=0,this.a=0,this.notch=0,this.eb=!1,this.i=n.from,this.phase="ready",this.t=4.2,this.legs=[],this.clock=0,this.dist=0,this.people=24,this.lastSign=0,this.lastFlip=-9,this.combo=0,this.trace=[],this.tr=0,this.auto=!1,this.usedAuto=!1,this.bonus=0,this.atc=0,this.door=1,this.jobs=this.workers(),this.leg0()}get next(){return Math.min(this.c.to,this.i+1)}goal(t=this.next){return this.L.st[t].s}workers(){let t=[];for(let e=this.c.from;e<this.c.to;e++){let n=this.L.st[e].s,i=this.L.st[e+1].s;if(i-n<210)continue;let r=i-n>1500?4:1;for(let o=0;o<r;o++){let a=At(n+130,i-90,r>1?(o+.5)/r:.52+e*37%10/60);this.L.inTun(a,20)||t.push({s:a,done:!1})}}return t}leg0(){this.leg=0,this.bumps=0,this.over=0,this.eb=!1,this.par=Yh(this.Q,this.s,this.goal(),this.grip),this.said=0}set(t){if(this.phase==="stop"||this.phase==="done"||this.auto)return!1;if(t=Rt(Math.round(t),-4,4),this.phase==="ready"&&t>0)return this.ev("wait"),!1;if(this.eb&&this.v>.05||this.atc>0&&t>-1||(this.eb=!1,t===this.notch))return!1;let e=Math.sign(t);return e&&this.lastSign&&e!==this.lastSign&&this.v>1&&(this.clock-this.lastFlip<1.2&&(this.bumps+=1,this.ev("flip")),this.lastFlip=this.clock),e&&(this.lastSign=e),this.notch=t,this.ev("notch"),!0}emergency(){this.phase!=="run"||this.v<.2||this.eb||(this.auto=!1,this.eb=!0,this.notch=-4,this.bumps+=2,this.ev("eb"))}horn(){let t=this.jobs.find(e=>!e.done&&e.s-this.s>14&&e.s-this.s<170);t&&(t.done=!0,this.bonus+=5,this.ev("wave",t))}setAuto(t){this.auto=t,t&&(this.usedAuto=!0,this.eb=!1),this.notch=0,this.ev("auto")}limit(){return nc(this.Q,this.s)}ahead(t=200){let e=this.limit();return this.Q.find(n=>n.s0>this.s&&n.v<e&&n.s0-this.s<t)}step(t){this.clock+=t;let e=this.L;if(this.phase==="ready"){this.t-=t,this.t<2&&this.door&&(this.door=0,this.ev("shut")),this.t<=0&&(this.phase="run",this.leg=0,this.ev("go"));return}if(this.phase==="stop"){this.t-=t,this.v=Math.max(0,this.v-1.8*t),this.s+=this.v*t,this.t<=0&&this.v<.05&&(this.i>=this.c.to?(this.phase="done",this.ev("done")):(this.phase="ready",this.t=2.6,this.notch=0,this.leg0(),this.ev("leg")));return}if(this.phase!=="run")return;this.leg+=t;let n=this.limit(),i=this.goal(),r=e.at(this.s,this._o||(this._o={})).gr,o=0;this.auto?(o=Jh({v:this.v,d:i-this.s,lim:n,next:this.Q.filter(u=>u.s0>this.s&&u.s0-this.s<220).map(u=>({d:u.s0-this.s,v:u.v})),grip:this.grip}),this.notch=o>.08?Rt(Math.ceil(o/.3),1,4):o<-.12?-Rt(Math.ceil(-o/.4),1,4):0):this.eb?o=-Sx*this.grip:this.atc>0?o=-1.1*this.grip:this.notch>0?o=wx[this.notch-1]*(.85+.15*this.grip)*Math.min(1,14/Math.max(14,this.v*1.1))*(this.v*Si>qh+6?0:1):this.notch<0&&(o=-zd[-this.notch-1]*this.grip);let a=this.v>.05?.016+this.v*this.v*32e-5:0;this.a+=(o-this.a)*Math.min(1,t*(this.eb?5:this.auto?6:2.7));let c=this.v;this.v=Math.max(0,this.v+(this.a-a-(this.auto?0:this.v>.05||this.notch>0?r*9.8*.55:0))*t),this.v<.035&&this.a<=0&&(this.v=0),this.s=Math.min(e.len-25,this.s+this.v*t),this.dist+=this.v*t;let l=this.v*Si;l>n+2?(this.over+=t*Math.min(2.5,(l-n)/8),(this.ot=(this.ot||0)-t)<=0&&(this.ot=1.5,this.ev("over")),l>n+12&&!this.atc&&!this.auto&&(this.atc=1,this.notch=Math.min(this.notch,-1),this.bumps+=1,this.ev("atc"))):this.ot=0,this.atc&&l<n-2&&(this.atc=0,this.notch=0,this.ev("notch")),(this.tr-=t)<=0&&(this.tr=.5,this.trace.push([this.s,l,n]));for(let u of this.jobs)!u.done&&u.s<this.s&&(u.done=!0,u.miss=!0);let h=this.s-i;!this.said&&-h<Math.max(150,this.v*14)&&(this.said=1,this.ev("near")),c>0&&this.v===0&&h>-5?(this.a<-1&&!this.eb&&(this.bumps+=1),this.arrive(h)):h>5?this.arrive(h,!0):this.v===0&&c>0&&h>-45&&this.ev("short",-h)}arrive(t,e){let n=this.leg-this.par,i=e?{stop:0,time:0,ride:Math.max(0,20-this.bumps*5),limit:Math.max(0,Math.round(15-this.over*3))}:Ex(t,n,this.bumps,this.over);i.sum===void 0&&(i.sum=i.ride+i.limit),i.i=this.next,i.name=this.L.st[i.i].name,i.e=t,i.late=Math.round(n),i.miss=!!e,i.perfect=!e&&i.stop===40,this.combo=i.perfect?this.combo+1:0,i.combo=this.combo,this.combo>1&&(this.bonus+=Math.min(10,this.combo*2)),this.legs.push(i),this.i=this.next,this.phase="stop",this.t=i.miss?3:5.2,this.notch=0,this.a=0,this.atc=0,i.miss||(this.door=1,this.people+=Math.round(6+i.sum/8)),this.ev("arrive",i)}result(){let t=this.legs.length||1,e=Math.round(this.legs.reduce((i,r)=>i+r.sum,0)/t),n=Math.round((e*t/4*(this.wet?1.2:1)+this.bonus)*(this.usedAuto?.2:1));return{avg:e,grade:Zh(e),gain:n,n:t,perfect:this.legs.filter(i=>i.perfect).length,best:Math.max(0,...this.legs.map(i=>i.combo))}}};function Hd(s){if(s.phase!=="run")return 0;let t=s.grip,e=s.goal()-s.s,n=s.v,i=n*Si,r=s.limit(),o=s.ahead(260),a=n*.38,c=n*n/(2*Math.max(.06,e-.05-a)),l=o&&i>o.v-2?(n*n-((o.v-2)/Si)**2)/(2*Math.max(.5,o.s0-s.s-a-3)):0,h=Math.max(c,l)/t;if(e<.45&&e>-5)return n>.03?n>.9?-3:-2:0;if(n<.05)return e<14?1:e<60?2:4;if(h>(s.notch<0?.34:.72)){let d=zd.findIndex(f=>f>=h*.98);return d<0?-4:-(d+1)}if(i>r)return i>r+3?-2:-1;if(i>r-5||o&&o.s0-s.s<60&&i>o.v-5)return 0;let u=Math.sqrt(2*.6*t*e);return n>u*.78?0:e<14?1:e<60?2:4}var Tx=new Tt(1.25,.86,.98),ic=class{constructor(t){let n=He(8),i=new Float32Array(1500*6),r=new Float32Array(1500*2);for(let l=0;l<1500;l++){let h=n(),u=n(),d=n();i.set([h,u,d,h,u,d],l*6),r.set([0,1],l*2)}let o=new Qt;o.setAttribute("position",new re(i,3)),o.setAttribute("aE",new re(r,1)),this.u={off:{value:new F},vel:{value:new F},cam:{value:new F},box:{value:new F(34,16,34)},col:{value:new Tt},a:{value:.35},inn:{value:1.6}},this.rain=new qr(o,new Re({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:"attribute float aE; uniform vec3 off,vel,cam,box; uniform float inn; varying float vA; void main(){ vec3 p=mod(position*box-off,box)-box*.5; p+=vel*aE*.028; float r=length(p.xz); vA=(1.-aE*.8)*smoothstep(17.,9.,r)*smoothstep(inn*.8,inn*1.6,r); gl_Position=projectionMatrix*viewMatrix*vec4(p+cam,1.); }",fragmentShader:`uniform vec3 col; uniform float a; varying float vA; void main(){ gl_FragColor=vec4(col,a*vA);
#include <colorspace_fragment>
}`})),this.rain.frustumCulled=!1,this.rain.renderOrder=7;let a=new Qt,c=new Float32Array(1400*3);for(let l=0;l<c.length;l++)c[l]=n();a.setAttribute("position",new re(c,3)),this.snow=new gi(a,new Re({uniforms:{...this.u,k:{value:600},big:{value:1},t:ae.uTime},transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 off,cam,box; uniform float k,t,inn,big; varying float vA; void main(){ vec3 p=mod(position*box-off+vec3(sin(t+position.y*30.)*.4,0.,cos(t*.8+position.x*30.)*.4),box)-box*.5; float r=length(p.xz); vA=smoothstep(17.,8.,r)*smoothstep(inn*.8,inn*1.6,r); vec4 m=viewMatrix*vec4(p+cam,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(k*big*.035/max(-m.z,.3),1.2,14.); }",fragmentShader:`uniform vec3 col; varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(col,smoothstep(.5,.15,d)*vA*.9);
#include <colorspace_fragment>
}`})),this.snow.frustumCulled=!1,this.snow.renderOrder=7,t.add(this.rain,this.snow),this.rain.visible=this.snow.visible=!1}update(t,e,n,i,r,o){if(this.rain.visible=i==="rain"&&!o,this.snow.visible=(i==="snow"||i==="petal")&&!o,i==="clear")return;let a=i==="petal";this.snow.geometry.setDrawRange(0,a?190:1400);let c=i==="rain"?13:a?.7:1.6,l=this.u,h=l.box.value;l.cam.value.copy(e),this.fall=((this.fall||0)-c*t)%h.y,l.off.value.set(e.x%h.x,e.y%h.y-this.fall,e.z%h.z),l.vel.value.set(-n.x,-c,-n.z),l.col.value.setScalar(At(.32,.8,r)),a&&l.col.value.multiply(Tx),this.snow.material.uniforms.big.value=a?1.5:1,l.a.value=At(.2,.34,r)}};var br=()=>new F,Ds={A:"#f2b705",B:"#1f8a5f"},Ax={A:"#17191b",B:"#ffffff"},Rx=Math.PI*2,Kh=6,Vd={dawn:7*3600+2400,day:13*3600+600,dusk:18*3600+300,night:21*3600+1200},sc=class{constructor(t,e){this.R=t,this.o=e,this.st=new Ql(t,e),this.cam=this.st.cam,this.w=this.st.world,this.weather=new ic(this.st.scene),this.cfg={},this.cabs={},this.sals={},this.view="chase",this.yaw=0,this.pit=0,this.zoom=1,this.shake=0,this.dark=0,this.pos=br(),this.look=br(),this.up=br(),this.fov=60,this.t=0,this.rand=He(5),this.shot=null,this.ev=()=>{},this.snap=!0,this.o1={},this.o2={},this.o3={},this.speed=1,this.mode="idle",this.auto=!1,this.k=0,this.men=bi(2,{seed:4,vest:1}),this.men.count=2,this.st.scene.add(this.men),this.wave=0}get L(){return this.w.line}get hex(){return Ds[this.cfg.line]}get ink(){return Ax[this.cfg.line]}async open(t,e,n=()=>{}){let i=this.token={},r=this.cfg,o=t.line!==r.line,a=t.season!==r.season||t.wet!==r.wet&&t.season==="winter",c=t.kind!==r.kind;this.cfg={...t};let l=this.st,h=this.w;if(o||a?(this.gone(),l.load(t.line,t.time,t.season,t.wet),this.Q=ec(this.L),h.boards=kd(this.Q)):((t.time!==r.time||t.wet!==r.wet)&&l.look(t.time,t.season,t.wet),c&&this.gone()),!this.me){let p=yi;this.me=l.fleet.make(t.kind,p,1),this.ot=[0,1].slice(0,this.o.lite?1:2).map(v=>{let g=l.fleet.make(v?"bus":"train",Rs,-1);return g.wait=0,g.stop=-1,g}),this.rig()}this.mode="idle",this.place(e);let u=Math.min(this.L.len,e+(this.o.lite?420:640))-Math.max(0,e-90),d=0,f=performance.now();for(;!h.update(e,{budget:26,ahead:this.o.lite?420:620,back:110});){if(this.token!==i)return!1;if(n(Math.min(.92,h.chunks.size/(this.o.lite?9:13)*.92)),await new Promise(p=>setTimeout(p,0)),++d>900||performance.now()-f>25e3)break}return this.frame(.016),await this.warm(()=>this.token!==i),this.token!==i?!1:(n(1),!0)}async warm(t){let{R:e,st:n}=this,i=n.post;try{i&&(i.begin(),e.toneMapping=Mn),await Xh(e,n.scene,this.cam)}catch{}finally{e.setRenderTarget(null),e.toneMapping=ys}if(t())return;let r=this.view,o=this.men.visible;for(let a of["cab","seat",r==="cab"||r==="seat"?"chase":r])if(this.view=a,this.shot=null,this.snap=!0,this.camera(.016),this.cabs1(.016),this.men.visible=!0,n.scene.updateMatrixWorld(!0),this.render(),await new Promise(c=>setTimeout(c,0)),t())break;this.men.visible=o,this.view=r,this.shot=null,this.snap=!0,this.snap2=!0}gone(){if(this.me){for(let t of["cab","sal"])this[t]&&((t==="cab"?[this.cab.g]:this.sal.cars).forEach(n=>n.removeFromParent()),this[t]=null);this.st.fleet.kill(),this.me=null,this.ot=[]}}rig(){let t=this.cfg.line,e=this.w.hue,n=this.cfg.kind==="bus";for(let i of Object.keys(this.cabs))if(i!==t){for(let r of[this.cabs[i].g,...this.sals[i].cars])r.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&(o.material.map&&o.material.map.dispose(),o.material.dispose())});delete this.cabs[i],delete this.sals[i]}this.cab=this.cabs[t]||(this.cabs[t]=new Ao(e)),this.sal=this.sals[t]||(this.sals[t]=new Ro(e)),this.me.cars[0].g.add(this.cab.g),this.cab.g.position.set(n?-1.75:0,n?-.42:0,0),this.cab.g.visible=!1,n?(this.me.cars[1].g.add(this.sal.cars[1]),this.sal.cars[1].position.set(0,-.62,0)):(this.sal.attach(this.me),this.sal.cars.forEach(i=>i.position.set(0,0,0))),this.sal.show(!1),this.inside=""}led(){let t=this.L.st[this.run?this.run.c.to:this.L.st.length-1].name;this.st.fleet.setLed(t,this.cfg.kind==="bus"?"\uAD11\uC5ED \uC804\uAE30\uBC84\uC2A4":"\uD558\uB298\uC5F4\uCC28")}place(t){let e=this.me;e.s=t,e.v=0,e.door=[0,0],this.dA=0,this.st.fleet.pose(e),this.ot.forEach((n,i)=>{n.s=Math.min(this.L.len-40,t+260+i*430),n.v=9,n.stop=-1,n.wait=0,this.st.fleet.pose(n)}),this.st.traffic.reset(t,this.o.lite?14:this.o.touch?26:34),this.snap=!0,this.shot=null}drive(t,e){this.mode="drive",this.auto=!1,this.speed=1,this.run=new Io(this.L,this.Q,t,{wet:this.cfg.wet},(n,i)=>this.on(n,i)),this.place(this.run.s),this.dA=1,this.setView(e&&e.view||"cab"),this.t0=Vd[this.cfg.time],this.led(),this.tellCab(!0)}watch(t={}){this.mode="watch";let e=this.L.st,n=t.from??0;this.run=new Io(this.L,this.Q,{id:"W",route:this.cfg.line,from:Math.min(n,e.length-2),to:e.length-1},{wet:this.cfg.wet},(i,r)=>this.on(i,r)),this.run.auto=!0,this.place(this.run.s),this.dA=1,this.t0=Vd[this.cfg.time],this.setView(t.view||"auto"),this.led(),this.tellCab(!0)}on(t,e){if(t==="arrive"&&!e.miss&&(this.board=0,this.bi=this.run.i),t==="wave"&&(this.wave=2.4),t==="done"&&this.mode==="watch"){this.ev("loop");return}this.ev(t,e)}setView(t){this.view=t,this.snap=!0,this.yaw=this.pit=0,this.zoom=1,this.shot=null}views(){return this.mode==="drive"?["cab","chase","side","top"]:["auto","chase","side","seat","cab","top","cut","free"]}drag(t,e){this.yaw-=t*.0052,this.pit=Rt(this.pit+e*.0052*.8,this.kind()==="in"?-.5:-.75,this.kind()==="in"?.5:1),this.view==="cab"&&(this.yaw=Rt(this.yaw,-1.5,1.5)),this.idle=0}pinch(t){this.zoom=Rt(this.zoom*t,.5,2.4)}kind(){let t=this.shot?this.shot.v:this.view;return t==="cab"||t==="seat"?"in":"out"}update(t){this.t+=t;let e=this.speed,n=this.run,i=this.L;for(let h=0;h<e;h++)n&&this.mode!=="idle"&&(n.step(t),this.me.s=n.s,this.me.v=n.v),this.others(t);this.st.t=this.t;let r=this.me;if(n){let h=n.door&&n.v<.05?1:0;this.dA=Rt((this.dA||0)+Math.sign(h-this.dA)*t*Math.max(1,e*.7)/1.5,0,1);let u=qe(0,1,this.dA);r.door[0]=u,this.gates(n.i,u,0),this.walkIn(t)}let o=i.at(r.s,this.o1),a=i.kAt(r.s),c=Rt(r.v/20,0,1);this.k=Ue(this.k,a,3,t),r.roll=Ue(r.roll,Rt(-this.k*r.v*r.v*.012,-.03,.03)+Math.sin(this.t*5.3)*.0022*c+Math.sin(this.t*8.9+1)*.0014*c,8,t);let l=this.st.fleet;l.pose(r);for(let h of this.ot)l.pose(h);this.st.traffic.update(Math.min(.1,t*Math.min(2,e)),r.s,this.t),this.mode==="drive"&&n?this.crew(t):this.men.visible=!1,this.tun=i.inTun(r.s+14,0)?1:0,this.dark=Ue(this.dark,this.tun,3.5,t),this.w.update(r.s,{budget:this.speed>2?5.5:2.6,ahead:this.o.lite?460:760,back:130}),this.camera(t),this.lights(t),this.cabs1(t),this.st.sky,this.tellCab()}frame(t){let e=this.st.fleet;e.pose(this.me),this.ot.forEach(n=>e.pose(n)),this.st.traffic.update(t,this.me.s,this.t),this.camera(t),this.lights(1)}others(t){let e=this.L,n=this.me.s;for(let i of this.ot){if(i.s<n-190||i.s<40){let l=Math.max(...this.ot.map(h=>h.s),n+520);i.s=l+260+this.rand()*240,i.v=12,i.stop=-1,i.wait=0,i.hold=i.s>e.len-40,i.g.visible=!i.hold,i.hold&&(i.s=e.len+200+this.rand()*260)}if(i.s>e.len-40){i.s-=12*t,i.g.visible=!1,i.s<=e.len-40&&(i.g.visible=!0);continue}let r=-1;for(let l=e.st.length-1;l>=0;l--)if(e.st[l].s<i.s+.5&&e.st[l].s>i.s-500&&l!==i.stop){r=l;break}if(i.wait>0){i.wait-=t;let l=qe(Kh,Kh-1.4,i.wait)*qe(.2,1.6,i.wait);i.door[1]=l,i.e=l,i.v=0;continue}i.door[1]=0;let o=r>=0?i.s-e.st[r].s:900,a=nc(this.Q,i.s);for(let l of this.ot)l!==i&&l.s<i.s&&(o=Math.min(o,i.s-l.s-60>0?i.s-l.s-60:.1));i.v=Math.max(0,i.v+Jh({v:i.v,d:o,lim:a,next:this.Q.filter(l=>l.s1<i.s&&i.s-l.s1<200).map(l=>({d:i.s-l.s1,v:l.v}))})*t),i.s-=i.v*t,r>=0&&i.s-e.st[r].s<.25&&i.v<.3&&(i.stop=r,i.wait=Kh);let c=i.s-n;Math.abs(c)<30&&(i.px||99)>0&&c<=0&&this.ev("cross"),i.px=c}}gates(t,e){let n=this.w.stops;if(n)for(let[i,r]of n){let o=i===t?e:0,a=this.ot.find(l=>l.wait>0&&l.stop===i),c=a&&a.e||0;(Math.abs(r.gateO[0]-o)>.004||Math.abs(r.gateO[1]-c)>.004)&&(r.gateO=[o,c],r.gate(o,c))}}walkIn(t){if(this.board===void 0||this.board<0)return;let e=this.w.stops&&this.w.stops.get(this.bi);if(!e){this.board=-1;return}this.board+=t*Math.max(1,this.speed*.6);let n=e.wait,i=n.instanceMatrix.array,r=this.L,o=this.o2,a=e.st.s;e.w0||(e.w0=i.slice());let c=!1;for(let l=0;l<e.waitN;l++){if(l%3===0)continue;let h=e.w0[l*16+12],u=e.w0[l*16+14],d=e.w0[l*16+13],f=this.board-1.3-l%5*.32;if(f<=0){c=!0;continue}let p=Cs[l%6];r.pt(a+p+(l%2-.5)*.7,yi-.2,o);let v=Math.hypot(o.px-h,o.pz-u),g=Rt(f*1.7/Math.max(.5,v),0,1);g<1&&(c=!0),n.userData.put(l,At(h,o.px,g),g>=.96?-60:d,At(u,o.pz,g),Math.atan2(-(o.pz-u),o.px-h),1,g<.96?1:0)}n.instanceMatrix.needsUpdate=!0,(!c||this.board>7)&&(this.board=-1)}crew(t){let e=this.run,n=this.L,i=this.o2,r=e.jobs.find(o=>o.s>e.s-20);if(this.wave=Math.max(0,this.wave-t),this.men.visible=!!r,!!r)for(let o=0;o<2;o++)n.pt(r.s+o*1.6,8.32,i),this.men.userData.put(o,i.px,i.h+.02+(this.wave>0?Math.abs(Math.sin(this.t*7+o))*.07:0),i.pz,i.a+(r.s>e.s?Math.PI:0)+(o?.5:-.3),1,2)}lights(t){let e=this.me,n=this.st.sky.night,i=Math.max(this.cfg.time==="night"?1:this.cfg.time==="dusk"?.4:0,this.dark),r=e.cars[0];ae.uHL.value=Ue(ae.uHL.value,i*.9,6,t);let o=r.g.matrixWorld.elements;r.g.updateMatrixWorld(!0);let a=r.half;ae.uHLp.value.set(o[12]+o[0]*a+o[4]*1.4,o[13]+o[1]*a+o[5]*1.4,o[14]+o[2]*a+o[6]*1.4),ae.uHLf.value.set(o[0],o[1]-.03,o[2]),ae.uHLr.value.set(o[8],o[9],o[10]),this.st.expK=At(1,this.cfg.time==="night"?1:1.5,this.dark*(this.kind()==="in"?1:.7)),Co.uDark.value=Math.max(this.cfg.time==="night"?.85:this.cfg.time==="dusk"?.35:0,this.dark)}cabs1(t){let e=this.shot?this.shot.v:this.view,n=this.me,i=this.cfg.kind==="bus";if(e!==this.inside||this.snap2){this.inside=e,this.snap2=!1;let r=e==="cab",o=e==="seat",a=o||e==="cut"&&!i;this.cab.g.visible=r,i?this.sal.cars[1].visible=a:this.sal.show(a),n.cars.forEach((c,l)=>{let h=i?r&&l===0||o&&l===1:r&&l===0||o;c.m.visible=!h,c.un.visible=!h||o&&!i}),n.gangs.forEach(c=>{c.m.visible=!o}),this.cam.near=e==="cut"?30:r||o?.06:.25,this.cam.updateProjectionMatrix()}e==="cab"&&this.cab.update(t,{notch:this.run?this.run.eb?-4.9:this.run.notch:0,wet:this.cfg.wet&&this.cfg.season!=="winter"?1:0,v:n.v,sky:this.st.sky,dark:Co.uDark.value,night:0}),(e==="seat"||e==="cut")&&this.sal.door(n.door[0],0)}tellCab(t){let e=this.run;if(!e||!t&&(this.tc=(this.tc||0)+1)%6)return;let n=this.shot?this.shot.v:this.view,i=this.L;if(n==="cab"||t){let a=this.state();this.cab.draw({kmh:a.kmh,lim:a.lim,next:a.at?i.st[e.i].name:i.st[e.next].name,at:a.at,dist:a.at?"\uCD9C\uBC1C \uC900\uBE44":a.dist>=1e3?(a.dist/1e3).toFixed(1)+" km":Math.max(0,Math.round(a.dist))+" m",sec:a.sec,notch:e.eb?-4:e.notch,door:e.door,clock:a.clock,hue:this.hex===Ds.B?"#3fc78c":this.hex,prog:a.prog,nx:a.nx?`${Math.max(0,Math.round(a.nx.d/10)*10)} m \uC55E ${a.nx.v}`:""})}let r=e.phase==="ready"||e.phase==="stop",o=e.i+"/"+r;if(o!==this.sk||t){this.sk=o;let a=i.st[r?e.i:e.next];this.sal.draw({hue:this.hex,ink:this.ink,at:r,next:a.name,en:a.en,end:i.st[e.c.to].name,side:"\uC67C\uCABD \uBB38"})}}state(){let t=this.run,e=this.L;if(!t)return null;let n=t.phase!=="run",i=e.st[t.i].s,r=t.goal(),o=t.ahead(200),a=Math.floor(this.t0+t.clock),c=Math.floor(a/3600)%24,l=Math.floor(a/60)%60,h=u=>String(u).padStart(2,"0");return{at:n,phase:t.phase,kmh:t.v*Si,lim:t.limit(),nx:o&&{d:o.s0-t.s,v:o.v},dist:r-t.s,sec:Math.round(t.par-t.leg),prog:n?0:Rt((t.s-i)/(r-i),0,1),clock:h(c)+":"+h(l),notch:t.notch,eb:t.eb,i:t.i,next:t.next,name:e.st[t.next].name,here:e.st[t.i].name,adv:t.auto?0:Hd(t),door:t.door,auto:t.auto,s:t.s,grade:e.at(t.s,this.o3).gr}}sound(){let t=this.run,e=this.L,n=this.me.s,i=t&&t.v>.05?t.eb?-1:t.notch/4:t&&t.notch>0?t.notch/4:0;return{v:this.me.v*Math.min(1,this.speed),a:0,power:i,k:this.k,tun:this.dark,inside:this.kind()==="in",wet:this.cfg.wet&&this.cfg.season!=="winter"?1:0,town:.35+.65*e.mixZ(n,ni),bus:this.cfg.kind==="bus",st:e.st.some(r=>Math.abs(r.s-n)<kn)?1:0}}P(t,e,n,i){let r=this.L,o=this.o2;return r.pt(Rt(t,-150,r.len+150),e,o),i.set(o.px,o.h+n,o.pz)}G(t,e,n,i){let r=this.L,o=this.o2;return r.pt(Rt(t,-150,r.len+150),e,o),i.set(o.px,o.g+n,o.pz)}pick(){let t=this.L,e=this.me.s,n=this.run,i=n?n.goal()-e:999,r=n&&(n.phase==="ready"||n.phase==="stop"),o=this.rand,a=this.shot&&this.shot.k,c,l=this.w.bridge(e+60)||this.w.bridge(e+10);if(t.inTun(e+40,30))c=a==="cab"?"seat":"cab";else if(r)c=a==="plat"?"front":"plat";else if(l)c=a==="river"?"orbit":"river";else if(i<150&&i>30)c="come";else{let d=["orbit","side","street","front","chase","seat","cab","high"].filter(f=>f!==a&&f!==this.l2);c=d[Math.floor(o()*d.length)]}this.l2=a;let h={cab:"cab",seat:"seat"},u={k:c,v:h[c]||"out",t:0,len:7+o()*3,s:e+34+this.me.v*2.4,side:o()<.5?-1:1,a:o()*Rx,i:n?n.next:0};if(c==="plat"&&(u.len=5.5),c==="come"&&(u.s=t.st[n.next].s,u.len=14),(c==="side"||c==="street")&&(u.s=e+26+this.me.v*3,u.len=8),c==="river"){u.len=10;let d=this.w.bridge(e+60)||this.w.bridge(e+10),f=this.o2,p=0;for(let v of[1,-1])for(let g=36;g<=90;g+=6)for(let m of[0,10,-10,20,-20,32,-32]){t.pt(d.s+m,12+v*g,f);let b=t.river(f.px,f.pz,0);b&&b.d<-5&&g>Math.abs(p)&&(p=v*g,u.x=f.px,u.z=f.pz,u.y=b.w.lv+3.2)}p||(u.k=c="orbit"),u.s=d.s}this.snapshot&&this.snapshot(c),this.shot=u,this.snap=!0}camera(t){let e=this.L,n=this.me,i=n.s,r=this.pos,o=this.look,a=br(),c=br(),l=58,h=0,u=0,d=this.cam.aspect<.8,f=this.view;this.idle=(this.idle||0)+t,f==="auto"?((!this.shot||(this.shot.t+=t)>this.shot.len/Math.min(1.6,this.speed)||this.shot.v==="out"&&["side","street","come","river"].includes(this.shot.k)&&i-this.shot.s>70)&&this.pick(),f=this.shot.k):this.shot=null;let p=this.shot||this.fix||(this.fix={t:0,side:1,a:0,s:0}),v=n.cars[0],g=this.cfg.kind==="bus";if(f==="cab"){v.g.updateMatrixWorld(!0),v.g.localToWorld(a.set((g?-1.75:0)+3.42,2.42-(g?.42:0),0));let T=26+n.v*1.5;this.P(i+n.half+T,yi,2,c),this.snap&&(r.copy(a),o.copy(c)),r.copy(a),o.x=Ue(o.x,c.x,9,t),o.y=Ue(o.y,c.y,9,t),o.z=Ue(o.z,c.z,9,t),l=d?74:56,h=1}else if(f==="seat"){let T=n.cars[1];T.g.updateMatrixWorld(!0);let S=(this.shot?Math.sin(p.t*.12)*.2-.25:0)+this.yaw*1.25,x=g?-.62:0;T.g.localToWorld(r.set(-.4,2.4+x,.64)),T.g.localToWorld(o.set(-.4+Math.sin(-S)*-9,2.12+x+this.pit*-9,.64-Math.cos(S)*9)),l=d?76:62,h=2}else if(f==="chase"||f==="high"||f==="free"||f==="orbit"){let T=f==="high"?62:f==="orbit"?44:f==="free"?40:30,R=f==="high"?.62:f==="orbit"?.24:f==="free"?.35:.26,S=f==="orbit"?p.a+this.t*.07:f==="free"?.7:f==="high"?.5:-.24;d&&(T*=1.25),R=Rt(R+this.pit,.02,1.42),S+=this.yaw*(f==="free"?1.6:1.2),T/=this.zoom;let x=f==="chase"?6:0;this.P(i+x,12.2,1.6,c),e.at(i,this.o3);let _=this.o3.a+Math.PI+S;a.set(c.x+Math.cos(_)*Math.cos(R)*T,c.y+Math.sin(R)*T,c.z-Math.sin(_)*Math.cos(R)*T);let y=f==="orbit"||f==="chase"?e.st.reduce((C,D)=>Math.min(C,Math.abs(D.s-i)),999):999;if(y<62){let C=qe(62,34,y);this.P(i-(f==="chase"?25:-20),-7.5+this.yaw*4,4.2+this.pit*8,this.up),a.lerp(this.up,C),this.P(i+6,10.4,1.7,this.up),c.lerp(this.up,C)}e.inTun(i,25)&&(this.P(i-26,12.2,3.6,a),this.P(i+20,11,1.6,c));let E=e.near(a.x,a.z,40);if(E){let C=e.land(a.x,a.z,E)+1.4;a.y<C&&(a.y=C)}u=f==="free"?9:5,l=52}else if(f==="front")this.P(i+n.half+15,p.side>0?4.6:21,2.4+p.t*.25,a),this.P(i+4,11.4,1.6,c),u=12,l=50;else if(f==="top")this.P(i+4,12,d?92/this.zoom:74/this.zoom,a),this.P(i+6,12,0,c),e.at(i,this.o3),a.x-=Math.cos(this.o3.a)*7,a.z+=Math.sin(this.o3.a)*7,u=6,l=46;else if(f==="cut")e.at(i+1,this.o3),this.P(i-32,d?9.5:7.5,2.7,a),this.P(i+20,d?9.5:7.5,d?9.6:2.7,c),u=0,l=(d?38:32)/this.zoom;else if(f==="plat"){let T=this.run?this.run.i:0,R=e.st[T].s;this.P(R-17+p.t*1.3,7.2,2.9,a),this.P(R+7,9.2,1.9,c),l=60}else if(f==="come")this.P(p.s+15.5,7.35,2.8,a),this.P(Math.max(i+n.half,p.s-40),10.2,1.7,c),l=46;else if(f==="river")a.set(p.x,p.y+p.t*.12,p.z),this.P(i,12,2.6,c),l=37;else if(f==="street")this.G(p.s,p.side>0?24.5:-9.4,1.75,a),this.P(i,12,1.2,c),l=54;else{if(!this.shot&&(this.snap||i-p.s>46||i<p.s-220||n.v<.1&&Math.abs(i-p.s)>120)){p.s=i+(n.v<1?22:34+n.v*2.6),p.side=-p.side,p.h=[2.4,5.2,9][Math.floor(this.rand()*3)];for(let S of e.st)Math.abs(S.s-p.s)<32&&(p.s=S.s+34);this.snap=!0}let T=e.inTun(p.s,20),R=p.h||3.2;T?this.P(p.s,12.2,3.9,a):this.P(p.s,p.side>0?29:-6.5,R,a),this.P(i+Rt(p.s-i,-n.half,n.half)*.6,11,1.5,c),l=44/this.zoom,d&&(l*=1.2)}h||(this.snap||!u?(r.copy(a),o.copy(c),f!=="chase"&&f!=="free"&&(u=0)):(r.x=Ue(r.x,a.x,u,t),r.y=Ue(r.y,a.y,u,t),r.z=Ue(r.z,a.z,u,t),o.x=Ue(o.x,c.x,u*1.6,t),o.y=Ue(o.y,c.y,u*1.6,t),o.z=Ue(o.z,c.z,u*1.6,t),n.v>6&&this.speed>1&&(r.lerp(a,.5),o.lerp(c,.5)))),this.snap=!1;let m=this.cam;if(m.position.copy(r),f==="top"?(e.at(i,this.o3),m.up.set(Math.cos(this.o3.a),.001,-Math.sin(this.o3.a))):m.up.set(0,1,0),m.lookAt(o),f==="cab"){this.yw=Ue(this.yw||0,this.yaw,12,t),this.pt=Ue(this.pt||0,this.pit,12,t),this.idle>2.2&&(this.yaw=Ue(this.yaw,0,3,t),this.pit=Ue(this.pit,0,3,t)),m.rotateY(-0+this.yw),m.rotateX(-.055-this.pt+(d?-.06:0)),m.rotateZ(-n.roll*.6);let T=Rt(n.v/22,0,1);m.position.y+=Math.sin(this.t*11)*.004*T}(this.fov!==l||this.lastF!==m.aspect)&&(this.fov=l,this.lastF=m.aspect,m.fov=d&&!h?Math.min(76,l*1.3):l,m.updateProjectionMatrix()),this.P(i+10,11,0,this.st.focus),this.vel=this.vel||br(),e.at(i,this.o3);let b=h||f==="chase"?n.v:0;this.vel.set(this.o3.tx*b,0,this.o3.tz*b);let w=this.cfg,M=w.wet?w.season==="winter"?"snow":"rain":w.season==="spring"&&w.time!=="night"?"petal":"clear";this.weather.u.inn.value=f==="cab"?3.4:f==="seat"?3:1.2,this.weather.update(t,m.position,this.vel,M,w.time==="night"?.15:w.time==="day"?1:.55,e.inTun(i,-5)&&this.dark>.5||f==="cut")}render(){this.st.render()}size(t,e){this.st.size(t,e),this.lastF=0}};var rc=class{constructor(){this.on=!0,this.vol=.9,this.voice=!0,this.ctx=null,this.q=[]}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e;try{e=this.ctx=new t({latencyHint:"interactive"})}catch{return}try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}let n=e.sampleRate,i=(b,w)=>{let M=e.createGain();return M.gain.value=b,w&&M.connect(w),M},r=(b,w,M,T)=>{let R=e.createBiquadFilter();return R.type=b,R.frequency.value=w,R.Q.value=M,T&&R.connect(T),R};this.out=i(this.on?this.vol:0);let o=e.createDynamicsCompressor();o.threshold.value=-16,o.ratio.value=3.2,this.out.connect(o),o.connect(e.destination),this.in=r("lowpass",18e3,.5,this.out),this.bus=i(1,this.in),this.fx=i(1,this.out);let a=Math.round(n*1.5),c=e.createBuffer(2,a,n);for(let b=0;b<2;b++){let w=c.getChannelData(b),M=0;for(let T=0;T<a;T++){let R=T/n;M+=(Math.random()*2-1-M)*.35,w[T]=M*Math.exp(-R*3.6)*(R<.008?0:1)}}let l=e.createConvolver();l.buffer=c,this.rev=i(.05),this.bus.connect(this.rev),this.fxr=i(.16,l),this.fx.connect(this.fxr),this.rev.connect(l),l.connect(this.out);let h=(b,w)=>{let M=Math.round(n*b),T=e.createBuffer(1,M,n),R=T.getChannelData(0),S=0,x=0,_=0;for(let E=0;E<M;E++){let C=Math.random()*2-1;w?(S=.997*S+C*.029,x=.985*x+C*.032,_=.95*_+C*.048,R[E]=(S+x+_)*2.2):R[E]=C}let y=Math.round(n*.1);for(let E=0;E<y;E++){let C=E/y;R[E]=R[E]*C+R[M-y+E]*(1-C)}return T},u=(b,w,M=1)=>{let T=e.createBufferSource();return T.buffer=b,T.loop=!0,T.playbackRate.value=M,T.connect(w),T.start(0,Math.random()*b.duration*.8),T},d=h(3.1,1),f=h(2.3,0);this.wh=f,this.mg=i(0,this.bus);let p=this.mf=r("bandpass",700,.8,this.mg);this.osc=[["sawtooth",.5],["square",.22],["triangle",.9]].map(([b,w])=>{let M=e.createOscillator();M.type=b,M.frequency.value=80;let T=i(w,p);return M.connect(T),M.start(),M}),this.gg=i(0,this.bus);let v=r("lowpass",900,.7,this.gg);this.gear=e.createOscillator(),this.gear.type="triangle",this.gear.connect(v),this.gear.start(),this.roll=i(0,this.bus),this.rf=r("lowpass",420,.6,this.roll),u(d,this.rf),this.wind=i(0,this.bus),this.wf=r("bandpass",900,.5,this.wind),u(d,this.wf,1.3),this.sq=i(0,this.bus);let g=r("bandpass",2350,16,this.sq),m=r("bandpass",3560,20,this.sq);u(f,g),u(f,m,.9),this.brk=i(0,this.bus),u(f,r("bandpass",1500,2.2,this.brk),.8),this.city=i(0,this.out),u(d,r("lowpass",520,.4,this.city),.7),this.rain=i(0,this.out),u(f,r("highpass",1700,.3,r("lowpass",8200,.3,this.rain)),.9),this.aux=i(0,this.out),u(d,r("lowpass",210,1.4,this.aux),.5)}set(t){this.on=t,this.ctx&&this.out.gain.setTargetAtTime(t?this.vol:0,this.ctx.currentTime,.05),t||this.hush()}quiet(t){this.muted=t,this.ctx&&this.out.gain.setTargetAtTime(t||!this.on?0:this.vol,this.ctx.currentTime,.12),t&&this.hush()}tone(t,e,n,i,r="sine",o=this.fx){let a=this.ctx,c=a.createOscillator(),l=a.createGain(),h=a.currentTime+e;c.type=r,c.frequency.value=t,l.gain.setValueAtTime(1e-4,h),l.gain.linearRampToValueAtTime(i,h+.012),l.gain.exponentialRampToValueAtTime(1e-4,h+n),c.connect(l),l.connect(o),c.start(h),c.stop(h+n+.05)}hiss(t,e,n,i,r,o=.8){let a=this.ctx,c=a.createBufferSource(),l=a.createBiquadFilter(),h=a.createGain(),u=a.currentTime+t;c.buffer=this.wh,l.type="bandpass",l.Q.value=o,l.frequency.setValueAtTime(i,u),l.frequency.exponentialRampToValueAtTime(r,u+e),h.gain.setValueAtTime(1e-4,u),h.gain.linearRampToValueAtTime(n,u+.03),h.gain.exponentialRampToValueAtTime(1e-4,u+e),c.connect(l),l.connect(h),h.connect(this.fx),c.start(u,Math.random()),c.stop(u+e+.05)}hit(t){if(!this.ctx||this.muted||!this.on)return;let e=(...i)=>this.tone(...i),n=(...i)=>this.hiss(...i);if(t==="notch")n(0,.04,.1,2600,1800,2),e(210,0,.05,.05,"triangle");else if(t==="open")[0,.32].forEach(i=>{e(1046,i,.28,.07),e(1318,i+.12,.3,.06)}),n(.25,.7,.1,700,300,1.2),n(.95,.12,.12,300,160,1);else if(t==="shut"){for(let i=0;i<4;i++)e(1568,i*.17,.1,.05,"triangle");n(.6,.7,.09,320,700,1.2),n(1.28,.1,.2,260,120,1)}else if(t==="air")n(0,.9,.12,5200,2400,.6);else if(t==="go")e(784,0,.16,.07,"triangle"),e(1175,.15,.4,.07,"triangle");else if(t==="warn")e(988,0,.09,.05,"square"),e(988,.14,.09,.05,"square");else if(t==="atc")e(620,0,.5,.05,"square"),e(622,0,.5,.04,"square");else if(t==="perfect")[784,988,1175,1568].forEach((i,r)=>e(i,r*.085,.4,.06,"triangle"));else if(t==="good")[784,1047].forEach((i,r)=>e(i,r*.1,.3,.05,"triangle"));else if(t==="end")[523,659,784,1047,1319].forEach((i,r)=>e(i,r*.12,.6,.055,"triangle"));else if(t==="tap")e(520,0,.05,.03,"triangle");else if(t==="horn")for(let[i,r]of[[392,.09],[494,.08],[587,.06]])this.tone(i,0,.75,r,"sawtooth",this.hornF||(this.hornF=(()=>{let o=this.ctx.createBiquadFilter();return o.type="lowpass",o.frequency.value=1500,o.connect(this.fx),o})()));else t==="chime"?[[659,0],[784,.22],[988,.44],[784,.66]].forEach(([i,r])=>{e(i,r,.8,.05),e(i*2,r,.4,.012)}):t==="pass"&&n(0,1.6,.35,260,900,.5)}say(t,e=1100){!this.on||!this.voice||this.muted||!window.speechSynthesis||(clearTimeout(this.st),this.st=setTimeout(()=>{try{let n=window.speechSynthesis;n.cancel();let i=new SpeechSynthesisUtterance(t);i.lang="ko-KR",i.rate=.98,i.pitch=1.05,i.volume=Math.min(1,this.vol*.9);let r=n.getVoices().find(o=>/^ko/i.test(o.lang));r&&(i.voice=r),n.speak(i)}catch{}},e))}hush(){clearTimeout(this.st);try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch{}}run(t){if(!this.ctx)return;let e=this.ctx.currentTime,n=(h,u,d=.08)=>h.setTargetAtTime(u,e,d),i=t.v,r=Math.abs(t.power),o,a=[0,1,2,3,4,5,6,7];if(i<7){let h=[1,1.125,1.25,1.3333333333333333,1.5,1.6666666666666667,1.875,2,2.25,2.5],u=Rt(i/7*10,0,9.999);o=174*h[Math.floor(u)]}else i<13?o=174*1.5*(i/7)*1.25:o=174*1.25*(i/13)*1.6;let c=t.bus?.55:1;this.osc[0].frequency.setTargetAtTime(o*c,e,.018),this.osc[1].frequency.setTargetAtTime(o*2.005*c,e,.018),this.osc[2].frequency.setTargetAtTime(o*.5*c,e,.03),n(this.mf.frequency,380+o*1.6,.1),n(this.mg.gain,i<.05?0:(r*.13+.01)*(t.inside?.7:1)*(i>16?.7:1),.09),this.gear.frequency.setTargetAtTime(60+i*31,e,.05),n(this.gg.gain,Math.min(1,i/5)*(.018+r*.02));let l=Rt(i/22,0,1.2);n(this.roll.gain,Math.pow(l,1.2)*(t.bus?.34:.55)*(1+t.tun*.9),.12),n(this.rf.frequency,170+l*620+t.tun*260,.2),n(this.wind.gain,l*l*.24*(t.inside?.45:1),.15),n(this.sq.gain,t.bus?0:Rt((Math.abs(t.k)-.0075)*120,0,1)*Rt((i-4)/8,0,1)*(t.wet?.05:.16),.2),n(this.brk.gain,t.power<-.1&&i>.15?.035*-t.power*Rt((7-i)/5,.15,1):0,.1),n(this.city.gain,t.town*.16*(t.inside?.45:1)*(1-t.tun),.5),n(this.rain.gain,t.wet*(1-t.tun)*(t.inside?.05:.035),.4),n(this.aux.gain,.14,.5),n(this.in.frequency,t.inside?5200:18e3,.2),n(this.rev.gain,.04+t.tun*.5+(t.st||0)*.1,.25)}};var Ht=(s,t=document)=>t.querySelector(s),cc=(s,t=document)=>[...t.querySelectorAll(s)],hn=document.body,Zd="skytransit.v1",oc=/[?&]touch\b/.test(location.search)||matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches,Cx=matchMedia("(display-mode: standalone),(display-mode: fullscreen)").matches||navigator.standalone===!0,oi=window.__boot||{lite:0,ok:!1,busy(){},lower(){},again(){return!1},fail(){},reset(){}},Bs=oi.lite,tu=()=>new Promise(s=>setTimeout(s,0)),rt={best:{},pts:0,runs:0,km:0,perfect:0,snd:!0,course:"A1",rain:!1,line:"A",kind:"train",time:"day",season:"spring",wet:!1,vol:.9,voice:!0,pic:"auto",assist:!0,view:"cab",stamps:{},seen:0};try{let s=JSON.parse(localStorage.getItem(Zd));s&&typeof s=="object"&&(Object.assign(rt,s),"wet"in s||(rt.wet=!!s.rain),!("line"in s)&&Ls.some(t=>t.id===s.course)&&(rt.line=Ls.find(t=>t.id===s.course).route))}catch{}{let s=(t,e,n)=>{e.includes(rt[t])||(rt[t]=n)};s("line",["A","B"],"A"),s("kind",["train","bus"],"train"),s("time",["dawn","day","dusk","night"],"day"),s("season",["spring","summer","autumn","winter"],"spring"),s("pic",["auto","high","low"],"auto"),s("view",["cab","chase","side","top"],"cab");for(let t of["pts","runs","km","perfect","seen"])rt[t]=Number(rt[t])||0;for(let t of["best","stamps"])(!rt[t]||typeof rt[t]!="object")&&(rt[t]={});rt.vol=Rt(Number(rt.vol)||0,0,1),Ls.some(t=>t.id===rt.course&&t.route===rt.line)||(rt.course=rt.line+"1")}var Wn=()=>{rt.rain=rt.wet;try{localStorage.setItem(Zd,JSON.stringify(rt))}catch{}},Ix={};for(let s in vo)Ix[s]=vo[s].st.map(t=>t.name);var Fo=()=>Ls.find(s=>s.id===rt.course),Lo={time:{dawn:"\uC544\uCE68",day:"\uB0AE",dusk:"\uB178\uC744",night:"\uBC24"},season:{spring:"\uBD04",summer:"\uC5EC\uB984",autumn:"\uAC00\uC744",winter:"\uACA8\uC6B8"},kind:{train:"\uC5F4\uCC28",bus:"\uC804\uAE30\uBC84\uC2A4"},view:{cab:"\uC6B4\uC804\uC11D",chase:"\uB4A4\uC5D0\uC11C",side:"\uAE38\uAC00",top:"\uC704\uC5D0\uC11C",auto:"\uC601\uC0C1\uCC98\uB7FC",seat:"\uAC1D\uC2E4",cut:"\uB2E8\uBA74",free:"\uB3CC\uB824 \uBCF4\uAE30"}},Jd={A:"\uC0B0\uB0B4\uC5D0\uC11C \uC138\uC885",B:"\uC815\uBD80\uCCAD\uC0AC \uC0AC\uC774"},Zi,Mt,qt=new rc,Le="boot",Ns=0,Fs=0,Ji=0,Ki=0,Gn=1,sn=!1,Er=0,Kd=!1,Ti=!1,Uo=0;qt.vol=rt.vol;qt.on=rt.snd;qt.voice=rt.voice;hn.classList.toggle("mute",!rt.snd);hn.dataset.line=rt.line;function jd(){let s=Le==="home"||Le==="boot";if(Ns=innerWidth,Fs=innerHeight,Ji=Ns,Ki=Fs,s){let t=Ht("#board").getBoundingClientRect();Ns>Fs&&Ns>=560?Ji=Math.max(120,Math.round(Ns-(t.width||Ns/2))):Ki=Math.max(120,Math.round(Fs-(t.height||Fs/2)+8))}}function Px(){let s=Bs?7e5:rt.pic==="high"?oc?24e5:5e6:oc?13e5:26e5;return Math.min(Math.min(devicePixelRatio||1,2),Math.sqrt(s/Math.max(1,Ji*Ki)))*(rt.pic==="low"?.68:rt.pic==="high"?1:Gn)}function Ai(){if(jd(),!Zi)return;let s=Zi.domElement;s.style.width=Ji+"px",s.style.height=Ki+"px",Zi.setPixelRatio(Px()),Zi.setSize(Ji,Ki,!1),Mt&&Mt.size(Ji,Ki)}var iu=()=>Bs||rt.pic==="low"||rt.pic==="auto"&&Gn<.7?1:2,Ve={n:0,t:0,calm:0,tries:0,last:0,stop:!1};function Lx(s){if(rt.pic!=="auto"||Ti||document.hidden||s>.2||(Ve.n++,Ve.t+=s,Ve.n<40))return;let t=Ve.t/Ve.n*1e3;if(Ve.n=Ve.t=0,!Ve.stop)if(t>20.5&&Gn>.5){if(Ve.tries>=2&&t>Ve.last*.95){Gn=1,Ve.stop=!0,Mt.st.setQ(iu()),Ai();return}Ve.last=t,Ve.tries++,Gn=Math.max(.5,Gn*(t>30?.76:.88)),Ve.calm=0,Gn<.8&&Mt.st.q>1&&Mt.st.setQ(1),Ai()}else t<17.8&&(Ve.tries=0,Gn<1&&++Ve.calm>16&&(Ve.calm=-30,Gn=Math.min(1,Gn*1.06),Ai()))}function ac(s){Le=s,hn.dataset.screen=s;for(let t of["home","hud"])Ht("#"+t).hidden=t!==s;for(let t of cc("dialog"))t.open&&t.close();hn.classList.remove("quiet"),s!=="hud"&&(sn=!1,qt.quiet(!0),hc(!1)),Ai()}var No=0,Po=()=>{No||(No=1,history.pushState({d:1},""))};addEventListener("popstate",()=>{No=0;let s=Ht("dialog[open]");if(Le==="load"){Po();return}if(Le==="hud"){s&&s.id==="settings"?(Po(),Be.close()):s&&(s.id==="pause"||s.id==="result")?Be.home():s?(Po(),s.close(),sn=!0,qt.quiet(!1)):Mt.mode==="drive"?(Po(),Be.pause()):Be.home();return}s&&s.close()});function Dx(){No&&(No=0,history.back()),ac("home"),Os(),Ai(),Do()}var Gd={},Wd={},Qi=s=>Gd[s]||(Gd[s]=new vr(s)),Ux=s=>Wd[s]||(Wd[s]=ec(Qi(s))),Nx=s=>{let t=0;for(let e=s.from;e<s.to;e++)t+=Yh(Ux(s.route),Qi(s.route).st[e].s,Qi(s.route).st[e+1].s)+7;return Math.max(1,Math.round(t/60))},Xd={};function Os(){hn.dataset.line=rt.line,Ht("[data-act=leave]").hidden=Cx||history.length<2||!document.referrer,document.title="\uD558\uB298\uC815\uAC70\uC7A5",Ht("#lines").innerHTML=["A","B"].map(n=>`<button data-l="${n}" aria-pressed="${n===rt.line}"><b>${n}</b>${Jd[n]}</button>`).join("");let s=Fo();Ht("#courses").innerHTML=Ls.filter(n=>n.route===rt.line).map(n=>{let i=rt.best[n.id],r=Xd[n.id]||(Xd[n.id]=Nx(n));return`<button data-c="${n.id}" aria-pressed="${n===s}"><span>${n.name}</span><small>\uC5ED ${n.to-n.from+1}\uAC1C, ${r}\uBD84</small><em aria-label="${i?"\uCD5C\uACE0 "+i+"\uC810":"\uAE30\uB85D \uC5C6\uC74C"}">${i?Zh(i):""}</em></button>`}).join("");let t=(n,i)=>{Ht(`[data-o=${n}]`).innerHTML=i.map(([r,o])=>`<button data-v="${r}" aria-pressed="${String(rt[n])===String(r)}">${o}</button>`).join("")};t("kind",Object.entries(Lo.kind)),t("time",Object.entries(Lo.time)),t("season",Object.entries(Lo.season)),t("wet",[["false","\uB9D1\uC74C"],["true",rt.season==="winter"?"\uB208":"\uBE44"]]);let e=$h.find(n=>n[0]>rt.pts);Ht("#rank").innerHTML=rt.runs?`<b>${tc(rt.pts)}</b>, ${Math.round(rt.pts).toLocaleString()}\uC810${e?`. ${(e[0]-Math.round(rt.pts)).toLocaleString()}\uC810 \uB354 \uBAA8\uC73C\uBA74 ${e[1]}`:""}`:"\uCC98\uC74C\uC774\uBA74 \uC9E7\uC740 \uAD6C\uAC04\uBD80\uD130 \uBAB0\uC544 \uBCF4\uC138\uC694.",Qd()}function Qd(){let s=Ht("#map"),t=Math.max(200,s.clientWidth||320),e=Qi(rt.line).st,n=Fo(),i=e.length,r=h=>7+(t-14)*h/(i-1),o=Ds[rt.line],a=r(n.from),c=r(n.to),l=(h,u)=>{let d=r(h),f=d<t*.3?"start":d>t*.7?"end":"middle";return`<text x="${f==="start"?d-7:f==="end"?d+7:d}" y="${u}" text-anchor="${f}">${e[h].name}</text>`};s.innerHTML=`<svg viewBox="0 0 ${t} 46" aria-hidden="true"><path d="M7 12H${t-7}" stroke="#d2d0c7" stroke-width="5"/><path d="M${a} 12H${c}" stroke="${o}" stroke-width="7"/>${e.map((h,u)=>{let d=u>=n.from&&u<=n.to;return`<circle cx="${r(u)}" cy="12" r="${d?5.5:4}" fill="#f7f6f1" stroke="${d?"#15181a":"#b9b7ad"}" stroke-width="2.5"/>`}).join("")}${l(n.from,38)}${l(n.to,38)}</svg>`}var su=()=>({line:rt.line,kind:rt.kind,time:rt.time,season:rt.season,wet:rt.wet}),jh=0;async function Do(){let s=++jh;if(!Ti){Ti=!0;try{for(let t=0;t!==jh;){t=jh;let e=su(),n=Mt.cfg,i=e.line!==n.line||e.season!==n.season||e.kind!==n.kind,r=Qi(e.line).st,o=Fo().from,a=i||Mt.mode!=="watch"||Uo!==o;if(a&&hn.classList.add("dim"),i&&await new Promise(c=>setTimeout(c,260)),await Mt.open(e,a?r[o].s:Mt.me.s),Le!=="home")break;a?(Uo=o,Mt.watch({from:o,view:"auto"}),Mt.speed=1):Mt.mode="watch"}}finally{Ti=!1,hn.classList.remove("dim")}}}async function Sr(s,t){qt.start(),qt.hit("tap");try{document.activeElement&&document.activeElement.blur()}catch{}ac("load"),Po();let e=Fo(),n=Qi(rt.line).st,i=t??e.from;Ht("#loadName").textContent=`${n[s==="drive"?e.to:n.length-1].name}\uD589`,Ht("#loadSay").textContent=s==="drive"?`${n[e.from].name}\uC5D0\uC11C \uCD9C\uBC1C`:`${n[i].name}\uC5D0\uC11C \uD0C0\uC694`;let r=Ht("#loadBar").style;r.transform="scaleX(.05)",await tu();for(let a=0;a<400&&Ti;a++)await new Promise(c=>setTimeout(c,30));Ti=!0;let o=!1;try{o=await Mt.open(su(),n[Math.min(i,n.length-1)].s,a=>{r.transform=`scaleX(${a})`})}finally{Ti=!1}o&&(hn.dataset.mode=s,ac("hud"),nu(),Uo=-1,s==="drive"?(Mt.drive(e,{view:rt.view}),Mt.run.help=rt.assist,Bx()):(Mt.watch({from:i,view:"auto"}),Ht("#tip").hidden=!0),lc(),Ye={},sn=!0,ji=0,Er=performance.now(),qt.quiet(!1),hc(!0),Ei(""),Ht("#mark").hidden=!0,Ht("#gauge").hidden=!0,ru(),s==="drive"&&qt.hit("chime"))}function lc(){Ht("#views").innerHTML=Mt.views().map(s=>`<button data-v="${s}" aria-pressed="${s===Mt.view}">${Lo.view[s]}</button>`).join(""),Ht("#spd").innerHTML=[1,2,5].map(s=>`<button data-s="${s}" aria-pressed="${s===Mt.speed}" aria-label="${s}\uBC30 \uBE60\uB974\uAE30">${s}\uBC30</button>`).join("")}var Pn=9,Fx=["\uB808\uBC84\uB97C <b>\uC704\uB85C</b> \uBC00\uBA74 \uCD9C\uBC1C\uD574\uC694.","\uB808\uBC84\uB97C <b>\uAC00\uC6B4\uB370</b>\uC5D0 \uB450\uBA74 \uBBF8\uB044\uB7EC\uC9C0\uB4EF \uB2EC\uB824\uC694.<br>\uB178\uB780 \uD654\uC0B4\uD45C\uAC00 \uC88B\uC740 \uC790\uB9AC\uC608\uC694.","<b>\uC544\uB798\uB85C</b> \uB2F9\uAE30\uBA74 \uBA48\uCDB0\uC694.<br>\uC544\uB798\uCABD \uB208\uAE08\uC758 \uAC00\uC6B4\uB370\uC5D0 \uB9DE\uCDB0 \uC138\uC6CC \uBCF4\uC138\uC694."];function Bx(){Pn=rt.seen?9:0,Ht("#tip").hidden=!0}function Ox(s){if(Pn>2)return;let t=Ht("#tip");if(Pn===0&&s.phase==="run")s.notch>0&&s.kmh>12&&(Pn=1);else if(Pn===1&&s.dist<95)Pn=2;else if(Pn===2&&s.at){Pn=9,rt.seen=1,Wn(),t.hidden=!0;return}let e=s.phase==="run"&&(Pn!==1||s.kmh>12);(t.hidden===e||t.dataset.i!==String(Pn))&&(t.dataset.i=Pn,t.innerHTML=Fx[Pn],t.hidden=!e)}var Ye={},ji=0,qd=0,$d=0,Us=(s,t,e)=>{Ye[t]!==e&&(Ye[t]=e,Ht(s).textContent=e)};function Ei(s,t,e=2100){let n=Ht("#msg");clearTimeout(qd),n.hidden=!s,s&&(n.textContent=s,n.classList.toggle("bad",!!t),n.style.animation="none",n.offsetWidth,n.style.animation="",qd=setTimeout(()=>{n.hidden=!0},e))}function Yd(s,t,e=3300){let n=Ht("#mark");clearTimeout($d),n.hidden=!1,Ht("b",n).textContent=s,Ht("span",n).textContent=t,$d=setTimeout(()=>{n.hidden=!0},e)}var zx=s=>s>=1e3?(s/1e3).toFixed(1)+" km":Math.max(0,Math.round(s))+" m";function ru(){let s=Mt.state();if(!s)return;let t=s.at&&s.i>=Mt.run.c.to;Us("#sgk","k",s.at?"\uC774\uBC88 \uC5ED":"\uB2E4\uC74C \uC5ED"),Us("#sgn","n",s.at?s.here:s.name),Us("#sgd","d",s.at?"":zx(s.dist));let e=s.at?t?"\uB3C4\uCC29":s.door?"\uBB38 \uC5F4\uB9BC":"\uACE7 \uCD9C\uBC1C":Mt.mode==="drive"?s.sec<0?`${-s.sec}\uCD08 \uB2A6\uC74C`:`${s.sec}\uCD08 \uB0A8\uC74C`:`${Math.round(s.kmh)} km/h`;Us("#sgt","t",e),Ye.late!==(s.sec<0&&!s.at)&&(Ye.late=s.sec<0&&!s.at,Ht("#sgt").classList.toggle("late",Ye.late&&Mt.mode==="drive"));let n=s.prog.toFixed(3);if(Ye.p!==n&&(Ye.p=n,Ht("#sgp").style.transform=`scaleX(${n})`),Mt.mode!=="drive")return;Us("#kmh","v",String(Math.round(s.kmh))),Us("#lim","l",String(s.lim));let i=s.kmh>s.lim+1.5;Ye.o!==i&&(Ye.o=i,Ht("#meter").classList.toggle("over",i));let r=s.nx?`${Math.max(10,Math.round(s.nx.d/10)*10)} m \uC55E ${s.nx.v}`:"";Ye.x!==r&&(Ye.x=r,Ht("#nx").textContent=r,Ht("#nx").hidden=!r),kx(s);let o=Ht("#gauge"),a=s.phase==="run"&&s.dist<26;if(o.hidden===a&&(o.hidden=!a),a){let c=Rt(50-s.dist/25*46,4,96)+(s.dist<0?-s.dist/5*40:0);Ht("em",o).style.left=Math.min(97,c)+"%",Us("#gauge b","g",Math.abs(s.dist)<.4?"\uC5EC\uAE30":s.dist>0?s.dist.toFixed(1)+" m":`${(-s.dist).toFixed(1)} m \uC9C0\uB0A8`)}Ox(s)}var nn=Ht("#lever"),eu=s=>{let t=nn.clientHeight||306,e=(t-46)/8;return 23+(4-s)*e};function nu(){Ht(".slots",nn).innerHTML=[4,3,2,1,0,-1,-2,-3,-4].map(s=>`<i class="${s>0?"f":s<0?"b":"o"}" style="top:${eu(s)}px;left:${s?12+(4-Math.abs(s))*4:8}px"></i>`).join("")+"<span>\uAC00\uC18D</span><span>\uC81C\uB3D9</span>",Ye.lv=null}function kx(s){let t=s.eb?-4:s.notch,e=t+"/"+s.eb+"/"+nn.clientHeight;if(Ye.lv!==e){Ye.lv=e;let i=Ht(".grip",nn);i.style.top=eu(t)+"px",Ht("b",i).textContent=s.eb?"\uBE44\uC0C1":t>0?"+"+t:t,nn.className="d"+(s.eb?" eb":t>0?" up":t<0?" dn":""),nn.setAttribute("aria-valuenow",t),nn.setAttribute("aria-valuetext",t>0?`\uAC00\uC18D ${t}`:t<0?`\uC81C\uB3D9 ${-t}`:"\uAC00\uC6B4\uB370")}let n=rt.assist&&s.phase==="run"&&s.adv!==t?s.adv:null;if(Ye.ad!==n){Ye.ad=n;let i=Ht(".adv",nn);i.hidden=n===null,n!==null&&(i.style.top=eu(n)+"px")}}{let s=null,t=i=>{let r=nn.getBoundingClientRect(),o=(r.height-46)/8;return Rt(Math.round(4-(i.clientY-r.top-23)/o),-4,4)},e=i=>{Mt&&Mt.run&&sn&&Mt.run.set(i)};nn.addEventListener("pointerdown",i=>{s=i.pointerId;try{nn.setPointerCapture(s)}catch{}e(t(i)),i.preventDefault()}),nn.addEventListener("pointermove",i=>{i.pointerId===s&&e(t(i))});let n=i=>{i.pointerId===s&&(s=null)};nn.addEventListener("pointerup",n),nn.addEventListener("pointercancel",n),nn.addEventListener("lostpointercapture",n)}function Hx(s,t){let e=Le==="hud"&&sn,n=Mt.run,i=Mt.mode==="drive";if(s==="loop"){Le==="hud"?Sr("watch",0):(Uo=-1,Do());return}if(!e)return;let r=Mt.L.st;if(s==="notch")qt.hit("notch");else if(s==="go")qt.hit("go"),n.leg<.1&&qt.say(`\uB2E4\uC74C \uC5ED\uC740 ${r[n.next].name}\uC785\uB2C8\uB2E4.`,1500);else if(s==="shut")qt.hit("shut");else if(s==="near")qt.hit("chime"),qt.say(`\uC774\uBC88 \uC5ED\uC740 ${r[n.next].name}\uC785\uB2C8\uB2E4. \uB0B4\uB9AC\uC2E4 \uBB38\uC740 \uC67C\uCABD\uC785\uB2C8\uB2E4.`,1300);else if(s==="cross")qt.hit("pass");else if(s==="eb")qt.hit("air"),Qh(60),Ei("\uBE44\uC0C1 \uC81C\uB3D9",!0);else if(s==="arrive"){if(t.miss){i&&Yd("\uC5ED\uC744 \uC9C0\uB098\uCCE4\uC5B4\uC694","\uB2E4\uC74C \uC5ED\uC5D0\uC11C \uB2E4\uC2DC \uB9DE\uCDB0 \uBD10\uC694");return}if(qt.hit("air"),setTimeout(()=>{sn&&qt.hit("open")},350),i){let o=Math.round(Math.abs(t.e)*100);t.perfect?(rt.stamps[rt.line]||(rt.stamps[rt.line]={}),rt.stamps[rt.line][t.i]=(rt.stamps[rt.line][t.i]||0)+1,rt.perfect++,Wn(),qt.hit("perfect"),Qh(25)):qt.hit(t.sum>67?"good":"tap"),Yd(t.perfect?t.combo>1?`\uC815\uD655\uD788 \uC130\uC5B4\uC694, ${t.combo}\uBC88\uC9F8`:"\uC815\uD655\uD788 \uC130\uC5B4\uC694":o<100?`${o} cm ${t.e>0?"\uC9C0\uB098\uC11C":"\uBAA8\uC790\uB77C\uAC8C"} \uC130\uC5B4\uC694`:`${(o/100).toFixed(1)} m ${t.e>0?"\uC9C0\uB098\uC11C":"\uBAA8\uC790\uB77C\uAC8C"} \uC130\uC5B4\uC694`,`${t.sum}\uC810, ${t.late<=0?"\uC81C\uC2DC\uAC04\uC5D0 \uB3C4\uCC29":t.late+"\uCD08 \uB2A6\uC74C"}`)}}else if(i)s==="wait"?Ei("\uBB38\uC774 \uB2EB\uD788\uBA74 \uCD9C\uBC1C\uD560 \uC218 \uC788\uC5B4\uC694"):s==="over"?(qt.hit("warn"),n.atc||Ei("\uC81C\uD55C \uC18D\uB3C4\uB97C \uB118\uC5C8\uC5B4\uC694",!0,1600)):s==="atc"?(qt.hit("atc"),Qh(80),Ei("\uB108\uBB34 \uBE68\uB77C\uC11C \uC800\uC808\uB85C \uC81C\uB3D9\uD574\uC694",!0,2600)):s==="flip"?Ei("\uAC00\uC18D\uACFC \uC81C\uB3D9\uC744 \uAE09\uD558\uAC8C \uBC14\uAFE8\uC5B4\uC694"):s==="short"?Ei(`\uC870\uAE08 \uB354 \uAC00\uC57C \uD574\uC694, ${t.toFixed(1)} m`):s==="wave"?Ei("\uC791\uC5C5\uD558\uB358 \uBD84\uB4E4\uC774 \uC190\uC744 \uD754\uB4E4\uC5B4\uC694, 5\uC810"):s==="done"&&Vx();else return}var Qh=s=>{try{rt.snd&&navigator.vibrate&&navigator.vibrate(s)}catch{}};function Vx(){ru();let s=Mt.run,t=s.result(),e=s.c,n=rt.pts,i=rt.best[e.id]||0;!s.help&&!s.usedAuto&&(t.gain=Math.round(t.gain*1.15));let r=s.dist*8/1e3,o=tc(n);rt.pts+=t.gain,rt.runs++,rt.km+=r,t.avg>i&&(rt.best[e.id]=t.avg),Wn(),sn=!1,qt.hit("end");let a=tc(rt.pts),c=Mt.L.st,l=Ht("#result");Ht(".body",l).innerHTML=`<div class="top3"><b class="gr">${t.grade}</b><div>${t.avg>i?'<span class="new">\uC0C8 \uAE30\uB85D</span>':""}<h2 tabindex="-1" autofocus>${e.name}</h2><p>\uD3C9\uADE0 ${t.avg}\uC810${i?`, \uC9C0\uAE08\uAE4C\uC9C0 \uCD5C\uACE0 ${Math.max(i,t.avg)}\uC810`:""}</p></div></div><canvas id="graph" aria-label="\uB2EC\uB9B0 \uC18D\uB3C4\uC640 \uC81C\uD55C \uC18D\uB3C4 \uADF8\uB9BC"></canvas><table class="leg"><thead><tr><th>\uC5ED</th><th>\uC815\uCC28</th><th>\uC2DC\uAC04</th><th>\uC810\uC218</th></tr></thead><tbody>${s.legs.map(p=>`<tr><td>${p.name}</td><td>${p.miss?"\uC9C0\uB098\uCE68":p.perfect?"\uC815\uD655":(p.e>0?"+":"\u2212")+(Math.abs(p.e)<1?Math.round(Math.abs(p.e)*100)+" cm":Math.abs(p.e).toFixed(1)+" m")}</td><td>${p.miss?"":p.late<=0?"\uC81C\uC2DC\uAC04":p.late+"\uCD08 \uB2A6\uC74C"}</td><td>${p.sum}</td></tr>`).join("")}</tbody></table><p class="sum"><span><b>${t.gain}\uC810</b> \uC5BB\uC74C</span><span>\uC815\uD655\uD55C \uC815\uCC28 <b>${t.perfect}\uBC88</b></span><span><b>${a}</b>${a!==o?"\uB85C \uC62C\uB790\uC5B4\uC694":""}</span></p>`;let h=Ls.filter(p=>p.route===e.route),u=h.findIndex(p=>p.id===e.id),d=h[(u+1)%h.length],f=Ht("[data-act=next]",l);f.textContent=`${d.name} \uB2EC\uB9AC\uAE30`,f.dataset.c=d.id,setTimeout(()=>{qt.quiet(!0),wr("#result"),tp(s)},700)}function tp(s){let t=Ht("#graph"),e=Math.min(devicePixelRatio||1,2),n=t.clientWidth,i=t.clientHeight;if(!n)return;t.width=n*e,t.height=i*e;let r=t.getContext("2d");r.scale(e,e);let o=s.trace,a=o.length?o[0][0]:0,c=s.s,l=d=>1+(d-a)/Math.max(1,c-a)*(n-2),h=d=>i-18-d/85*(i-26);r.strokeStyle="#dedcd4",r.lineWidth=1.5,r.beginPath(),r.moveTo(0,h(0)),r.lineTo(n,h(0)),r.stroke(),r.strokeStyle="#d8371f",r.lineWidth=2,r.beginPath();let u=null;o.forEach(([d,,f])=>{u===null?r.moveTo(l(d),h(f)):(r.lineTo(l(d),h(u)),r.lineTo(l(d),h(f))),u=f}),r.stroke(),r.beginPath(),r.moveTo(l(a),h(0)),o.forEach(([d,f])=>r.lineTo(l(d),h(f))),r.lineTo(l(c),h(0)),r.closePath(),r.fillStyle=Ds[rt.line]+"55",r.fill(),r.strokeStyle="#15181a",r.lineWidth=2.2,r.lineJoin="round",r.stroke(),r.fillStyle="#6b7173",r.font="500 12px Pretendard,sans-serif",r.textBaseline="bottom",r.fillText("\uB2EC\uB9B0 \uC18D\uB3C4",0,i),r.fillStyle="#d8371f",r.fillText("\uC81C\uD55C \uC18D\uB3C4",62,i);for(let d=s.c.from;d<=s.c.to;d++){let f=l(Mt.L.st[d].s);r.fillStyle="#15181a",r.fillRect(Rt(f,1,n-3)-1,h(0)-3,3,7)}}function wr(s){let t=Ht(s);if(!t.open)try{t.showModal()}catch{t.setAttribute("open","")}t.scrollTop=0}function Gx(){let s=(t,e,n,i)=>`<div class="set"><span>${t}${e?`<small>${e}</small>`:""}</span>${i?`<div class="seg" role="group" aria-label="${t}">${i.map(([r,o])=>`<button data-k="${n}" data-v="${r}" aria-pressed="${String(rt[n])===String(r)}">${o}</button>`).join("")}</div>`:""}</div>`;Ht("#settings .body").innerHTML=`<div class="set"><span>\uC18C\uB9AC</span><input type="range" min="0" max="100" value="${rt.snd?Math.round(rt.vol*100):0}" aria-label="\uC18C\uB9AC \uD06C\uAE30"></div>`+s("\uC548\uB0B4 \uBC29\uC1A1","\uC5ED \uC774\uB984\uC744 \uC77D\uC5B4 \uC918\uC694","voice",[["true","\uCF1C\uAE30"],["false","\uB044\uAE30"]])+s("\uB808\uBC84 \uB3C4\uC6B0\uBBF8","\uB044\uACE0 \uBAB0\uBA74 \uC810\uC218\uAC00 15% \uB354\uD574\uC838\uC694","assist",[["true","\uCF1C\uAE30"],["false","\uB044\uAE30"]])+s("\uD654\uC9C8",Bs?"\uC9C0\uAE08\uC740 \uAC00\uBCCD\uAC8C \uC5F4\uB824 \uC788\uC5B4\uC694":"","pic",[["auto","\uC790\uB3D9"],["high","\uB192\uAC8C"],["low","\uAC00\uBCCD\uAC8C"]])+(Bs?'<button data-act="full" style="width:100%;min-height:50px;background:#e6e4dc;font-weight:700;border-radius:5px;margin:4px 0 12px">\uC6D0\uB798 \uD654\uC9C8\uB85C \uB2E4\uC2DC \uC5F4\uAE30</button>':"")+(oc?"":'<div class="set"><span>\uC790\uD310<small>\uC704\uC544\uB798 \uD654\uC0B4\uD45C \uB808\uBC84, \uC2A4\uD398\uC774\uC2A4 \uBE44\uC0C1 \uC81C\uB3D9, H \uACBD\uC801, C \uC2DC\uC810, P \uBA48\uCDA4</small></span></div>')}function Wx(){let s=0,t=0,e=["A","B"].map(n=>{let i=rt.stamps[n]||{};return`<h3>${n}\uC120 ${Jd[n]}</h3><div class="stl">${Qi(n).st.map((r,o)=>{t++;let a=i[o]||0;return a&&s++,`<div class="stp${a?" got":""}" style="--x:${n==="A"?"#b98500":Ds.B};--q:${o*47%24-12}deg"><i>${a?`<span>${n}${o+1}<small>${a}\uBC88</small></span>`:n+(o+1)}</i>${r.name}</div>`}).join("")}</div>`}).join("");Ht("#stamps .body").innerHTML=`<p>\uC5ED\uC5D0 40 cm \uC548\uC73C\uB85C \uC815\uD655\uD788 \uC138\uC6B0\uBA74 \uADF8 \uC5ED\uC758 \uB3C4\uC7A5\uC744 \uBC1B\uC544\uC694. ${t}\uAC1C \uAC00\uC6B4\uB370 ${s}\uAC1C\uB97C \uBAA8\uC558\uC5B4\uC694.</p>${e}`}function ep(){let s=Mt.L,t=[];for(let b=0;b<=s.len;b+=24){let w=s.at(b,{});t.push([w.x,w.z])}let e=s.st.map(b=>{let w=s.at(b.s,{});return[w.x,w.z]}),n=s.at(Mt.me.s,{}),i=[1e9,1e9,-1e9,-1e9];for(let b of t)i=[Math.min(i[0],b[0]),Math.min(i[1],b[1]),Math.max(i[2],b[0]),Math.max(i[3],b[1])];let r=i[2]-i[0],o=i[3]-i[1],a=o>r*1.35&&Ns>Fs,c=b=>a?[b[1],-b[0]]:b,l=a?[i[1],-i[2],i[3],-i[0]]:i,h=460/Math.max(l[2]-l[0],(l[3]-l[1])*.8),u=b=>{let w=c(b);return[(w[0]-l[0])*h+70,(w[1]-l[1])*h+30]},d=(l[2]-l[0])*h+140,f=(l[3]-l[1])*h+60,p=-99,v=1,g=e.map((b,w)=>{let[M,T]=u(b);v=w&&Math.hypot(M-u(e[w-1])[0],T-u(e[w-1])[1])<34?-v:1,p=T;let S=v>0?M<d-110:M<110;return`<g data-i="${w}" role="button" tabindex="0" aria-label="${s.st[w].name}\uC5D0\uC11C \uD0C0\uAE30"><circle cx="${M}" cy="${T}" r="22" fill="transparent"/><circle cx="${M}" cy="${T}" r="7" fill="#f7f6f1" stroke="#15181a" stroke-width="3"/><text x="${M+(S?14:-14)}" y="${T+5}" text-anchor="${S?"start":"end"}">${s.st[w].name}</text></g>`}).join(""),m=u([n.x,n.z]);Ht("#route .body").innerHTML=`<p>\uC5ED\uC744 \uB204\uB974\uBA74 \uADF8 \uC5ED\uC5D0\uC11C \uB2E4\uC2DC \uD0C0\uC694.</p><svg viewBox="0 0 ${d.toFixed(0)} ${f.toFixed(0)}" style="max-height:${Math.max(240,Fs-210)}px"><path d="M${t.map(b=>u(b).map(w=>w.toFixed(1)).join(" ")).join("L")}" fill="none" stroke="${Ds[rt.line]}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>${g}<circle cx="${m[0]}" cy="${m[1]}" r="9" fill="#d8371f" stroke="#fff" stroke-width="3"/></svg>`}var Be={leave(){history.back()},drive(){Sr("drive")},watch(){Sr("watch")},again(){Sr(Mt.mode==="watch"?"watch":"drive")},next(s){rt.course=s.dataset.c,Wn(),Sr("drive")},pause(){Le!=="hud"||!sn||(sn=!1,qt.quiet(!0),wr("#pause"))},resume(){for(let s of cc("dialog"))s.open&&s.close();Le==="hud"&&(sn=!0,Er=performance.now(),qt.start(),qt.quiet(!1),hc(!0))},back(){Mt.mode==="drive"?Be.pause():Be.home()},home(){qt.hush(),Dx()},close(s){let t=s?s.closest("dialog"):Ht("dialog[open]");t.close(),Le==="hud"?t.id==="settings"&&Mt.mode==="drive"?wr("#pause"):Be.resume():Os()},settings(){Gx(),Le==="hud"&&Ht("#pause").close(),wr("#settings")},stamps(){Wx(),wr("#stamps")},route(){sn=!1,qt.quiet(!0),ep(),wr("#route")},sound(){rt.snd=!rt.snd,rt.snd&&rt.vol<.05&&(rt.vol=.9),Wn(),qt.vol=rt.vol,qt.set(rt.snd),hn.classList.toggle("mute",!rt.snd),rt.snd&&qt.start()},view(){let s=Mt.views(),t=s[(s.indexOf(Mt.view)+1)%s.length];Mt.setView(t),rt.view=t,Wn(),Ei(Lo.view[t],!1,900),qt.hit("tap")},horn(){qt.hit("horn"),Mt.run&&Mt.run.horn()},eb(){Mt.run&&Mt.run.emergency()},full(){oi.reset(),location.reload()}};document.addEventListener("click",s=>{let t=s.target.closest&&s.target.closest("#route g[data-i]");if(t){Ht("#route").close(),Sr("watch",+t.dataset.i);return}let e=s.target.closest&&s.target.closest("button");if(e){if(e.dataset.act){let n=Be[e.dataset.act];n&&n(e);return}if(e.dataset.l){if(rt.line===e.dataset.l)return;rt.line=e.dataset.l,rt.course=rt.line+"1",Wn(),Os(),Do()}else if(e.dataset.c)rt.course=e.dataset.c,Wn(),Os(),Do();else if(e.parentNode.dataset.o){let n=e.parentNode.dataset.o,i=e.dataset.v;rt[n]=n==="wet"?i==="true":i,Wn(),Os(),Do()}else if(e.dataset.k){let n=e.dataset.k,i=e.dataset.v;rt[n]=i==="true"?!0:i==="false"?!1:i,Wn();for(let r of cc("button",e.parentNode))r.setAttribute("aria-pressed",r===e);n==="voice"&&(qt.voice=rt.voice,rt.voice||qt.hush()),n==="pic"&&(Gn=1,Ve.stop=!1,Ve.tries=0,Mt.st.setQ(iu()),Ai()),n==="assist"&&Mt.run&&rt.assist&&(Mt.run.help=!0)}else e.parentNode.id==="views"?(Mt.setView(e.dataset.v),lc(),ji=0):e.parentNode.id==="spd"&&(Mt.speed=+e.dataset.s,lc(),ji=0)}});document.addEventListener("input",s=>{s.target.type==="range"&&(rt.vol=s.target.value/100,rt.snd=rt.vol>0,Wn(),qt.vol=rt.vol,qt.start(),qt.set(rt.snd),qt.ctx&&Le!=="hud"&&(qt.muted=!1),hn.classList.toggle("mute",!rt.snd))});document.addEventListener("change",s=>{s.target.type==="range"&&qt.hit("good")});for(let s of cc("dialog"))s.addEventListener("cancel",t=>{t.preventDefault(),s.id==="result"?Be.home():s.id==="pause"?Be.resume():Be.close()}),s.addEventListener("click",t=>{if(t.target!==s||s.id==="result")return;let e=s.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&(s.id==="pause"?Be.resume():Be.close())});addEventListener("keydown",s=>{if(Le!=="hud"||s.metaKey||s.ctrlKey||s.altKey)return;let t=s.key,e=Mt.run;if(Ht("dialog[open]")){(t==="p"||t==="P")&&Ht("#pause").open&&Be.resume();return}if(t==="Escape"||t==="p"||t==="P"){s.preventDefault(),Be.back();return}if(Mt.mode==="drive")t==="ArrowUp"||t==="w"||t==="W"?(e.set(e.notch+1),s.preventDefault()):t==="ArrowDown"||t==="s"||t==="S"?(e.set(e.notch-1),s.preventDefault()):t==="0"||t==="n"?e.set(0):t===" "?(s.preventDefault(),s.repeat||Be.eb()):(t==="h"||t==="H")&&!s.repeat?Be.horn():(t==="c"||t==="C")&&!s.repeat&&Be.view();else if(t==="c"||t==="C"){let n=Mt.views();Mt.setView(n[(n.indexOf(Mt.view)+1)%n.length]),lc(),ji=0}});{let s=Ht("#pad"),t=new Map,e=0,n=0;s.addEventListener("pointerdown",r=>{t.set(r.pointerId,[r.clientX,r.clientY]),e=0;try{s.setPointerCapture(r.pointerId)}catch{}}),s.addEventListener("pointermove",r=>{let o=t.get(r.pointerId);if(!o)return;let a=r.clientX-o[0],c=r.clientY-o[1];if(t.set(r.pointerId,[r.clientX,r.clientY]),e+=Math.abs(a)+Math.abs(c),t.size===1)Mt.drag(a,c);else{let[l,h]=[...t.values()],u=Math.hypot(l[0]-h[0],l[1]-h[1]);n&&Mt.pinch(u/n),n=u}});let i=r=>{t.delete(r.pointerId)&&(n=0,r.type==="pointerup"&&e<8&&!t.size&&Mt.mode==="watch"&&(hn.classList.toggle("quiet"),ji=hn.classList.contains("quiet")?99:0))};s.addEventListener("pointerup",i),s.addEventListener("pointercancel",i),s.addEventListener("wheel",r=>{Mt.pinch(r.deltaY>0?.92:1.087)},{passive:!0})}for(let s of["gesturestart","dblclick","contextmenu"])document.addEventListener(s,t=>{t.target.closest&&t.target.closest("input")||t.preventDefault()},{passive:!1});var Yi=null;async function hc(s){try{s&&navigator.wakeLock&&!Yi?(Yi=await navigator.wakeLock.request("screen"),Yi.addEventListener("release",()=>{Yi=null})):!s&&Yi&&(Yi.release(),Yi=null)}catch{Yi=null}}document.addEventListener("visibilitychange",()=>{oi.busy(0),Er=performance.now(),document.hidden?Le==="hud"&&(sn&&Mt.mode==="drive"?Be.pause():qt.quiet(!0)):Le==="hud"&&sn&&(qt.start(),qt.quiet(!1),hc(!0))});document.addEventListener("pointerdown",()=>{qt.ctx&&qt.ctx.state!=="running"&&qt.start()},!0);function Xx(s){if(s.preventDefault(),Kd=!0,oi.lower(),document.hidden){let t=()=>{document.hidden||location.reload()};document.addEventListener("visibilitychange",t)}else oi.again()||oi.fail("\uD654\uBA74\uC744 \uADF8\uB9AC\uB2E4 \uBA48\uCDC4\uC5B4\uC694.<br>\uB2E4\uB978 \uC571\uC774\uB098 \uD0ED\uC744 \uBA87 \uAC1C \uB2EB\uACE0 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.","\uADF8\uB9BC\uD310 \uB04A\uAE40")}function np(s){if(Kd)return;requestAnimationFrame(np);let t=Math.min((s-Er)/1e3,.3);if(Er=s,!(document.hidden||!(t>0)||Ti)&&(Le==="home"||Le==="hud"&&(sn||Mt.mode==="watch")&&!Ht("dialog[open]"))){let e=Math.min(t,.1);for(;e>1e-4;){let n=Math.min(e,.034);if(Mt.update(n),e-=n,Le==="hud"&&!sn&&Mt.mode==="drive")break}if(Ti)return;Le==="hud"&&(ru(),qt.run(Mt.sound()),Mt.mode==="watch"&&(ji+=t)>6&&ji<90&&(ji=99,hn.classList.add("quiet"))),Mt.render(),Lx(t)}}async function qx(){let s=Ht("#loadBar").style,t=a=>{s.transform=`scaleX(${a})`};if(t(.08),hn.dataset.line=rt.line,!("noModule"in document.createElement("script")))return;let e=Ht("#gl");try{Zi=new kl({canvas:e,antialias:Bs===1,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch{oi.fail("\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 3D \uD654\uBA74\uC744 \uC5F4 \uC218 \uC5C6\uC5B4\uC694.<br>\uD06C\uB86C\uC774\uB098 \uC0AC\uD30C\uB9AC\uB85C \uC5F4\uC5B4 \uC8FC\uC138\uC694.","3D\uB97C \uBABB \uC500");return}e.addEventListener("webglcontextlost",Xx),t(.15);try{await Promise.race([Promise.all([document.fonts.load("800 30px Pretendard","\uD558\uB298\uC815\uAC70\uC7A5"),document.fonts.load("700 30px 'Barlow Semi Condensed'","0123")]),new Promise(a=>setTimeout(a,3500))])}catch{}t(.3),await tu(),Mt=new sc(Zi,{lite:Bs,touch:oc,samples:Bs?0:4}),Mt.ev=Hx,Mt.st.setQ(iu()),Os(),Ht("#home").hidden=!1,jd(),Ht("#home").hidden=!0,Le="boot",Zi.setPixelRatio(1),Zi.setSize(Ji,Ki,!1),Mt.size(Ji,Ki),t(.4),await tu();let n=Fo().from;if(!await Mt.open(su(),Qi(rt.line).st[n].s,a=>t(.4+a*.58)))return;Uo=n,Mt.watch({from:n,view:"auto"}),nu(),ac("home"),Os(),Ai(),Mt.update(.016),Mt.render(),t(1),oi.ok=!0,oi.busy(0),Er=performance.now(),requestAnimationFrame(np);let r=0,o=()=>{Ai(),clearTimeout(r),r=setTimeout(()=>{Ai(),nu(),Le==="home"&&Qd(),Ht("#route").open&&ep(),Ht("#result").open&&tp(Mt.run)},160)};addEventListener("resize",o),addEventListener("orientationchange",()=>setTimeout(o,260)),window.visualViewport&&visualViewport.addEventListener("resize",o)}qx().catch(s=>{throw oi.fail("\uC5EC\uB294 \uC911\uC5D0 \uBA48\uCDC4\uC5B4\uC694.<br>\uB2E4\uC2DC \uC5F4\uC5B4\uB3C4 \uAC19\uC73C\uBA74 \uC774 \uD654\uBA74\uC744 \uCC0D\uC5B4 \uBCF4\uB0B4 \uC8FC\uC138\uC694.",String(s&&s.message||s).slice(0,90)),s});window.__sky={get game(){return Mt},S:rt,act:Be};"serviceWorker"in navigator&&location.protocol==="https:"&&!/[?&]nosw\b/.test(location.search)&&addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
