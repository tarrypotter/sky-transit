var E0=0,zc=1,T0=2;var Oc=1,Pa=2,Qn=3,di=0,Ke=1,_e=2,vi=0,ts=1,so=2,Hc=3,Vc=4,A0=5,Pi=100,R0=101,C0=102,I0=103,P0=104,L0=200,D0=201,F0=202,U0=203,ta=204,ea=205,k0=206,N0=207,B0=208,z0=209,O0=210,H0=211,V0=212,W0=213,G0=214,La=0,Da=1,Fa=2,es=3,Ua=4,ka=5,Na=6,Ba=7,Wc=0,X0=1,q0=2,yi=0,Y0=1,Z0=2,$0=3,za=4,J0=5,K0=6,j0=7;var Gc=300,us=301,fs=302,Oa=303,Ha=304,ro=306,ns=1e3,Zn=1001,na=1002,gn=1003,Q0=1004;var oo=1005;var sn=1006,Va=1007;var ti=1008;var Wn=1009,Xc=1010,qc=1011,Zs=1012,Wa=1013,ki=1014,Gn=1015,$s=1016,Ga=1017,Xa=1018,Js=1020,Yc=35902,Zc=35899,$c=1021,Jc=1022,xn=1023,ks=1026,Ks=1027,qa=1028,Ya=1029,Kc=1030,Za=1031;var $a=1033,ao=33776,lo=33777,co=33778,ho=33779,Ja=35840,Ka=35841,ja=35842,Qa=35843,tl=36196,el=37492,nl=37496,il=37808,sl=37809,rl=37810,ol=37811,al=37812,ll=37813,cl=37814,hl=37815,ul=37816,fl=37817,dl=37818,pl=37819,ml=37820,gl=37821,xl=36492,vl=36494,yl=36495,_l=36283,bl=36284,Ml=36285,wl=36286;var Ir=2300,ia=2301,Qo=2302,Ac=2400,Rc=2401,Cc=2402;var tu=3200,eu=3201;var jc=0,nu=1,Fn="",nn="srgb",is="srgb-linear",Pr="linear",be="srgb";var ji=7680;var Ic=519,iu=512,su=513,ru=514,Qc=515,ou=516,au=517,lu=518,cu=519,Pc=35044;var th="300 es",Hn=2e3,Lr=2001;var pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ql=Math.PI/180,sa=180/Math.PI;function js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function Zf(i,t){return(i%t+t)%t}function tc(i,t,e){return(1-e)*i+e*t}function yr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,w=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let E=Math.sqrt(y),M=Math.atan2(E,p*w);g=Math.sin(g*M)/E,a=Math.sin(a*M)/E}let _=a*w;if(c=c*g+d*_,l=l*g+f*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new O,Zh=new mi,ne=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],w=s[1],y=s[4],_=s[7],E=s[2],M=s[5],S=s[8];return r[0]=o*x+a*w+c*E,r[3]=o*g+a*y+c*M,r[6]=o*p+a*_+c*S,r[1]=l*x+h*w+u*E,r[4]=l*g+h*y+u*M,r[7]=l*p+h*_+u*S,r[2]=d*x+f*w+m*E,r[5]=d*g+f*y+m*M,r[8]=d*p+f*_+m*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nc.makeScale(t,e)),this}rotate(t){return this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nc=new ne;function eh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hu(){let i=Dr("canvas");return i.style.display="block",i}var $h={};function Ns(i){i in $h||($h[i]=!0,console.warn(i))}function uu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){let i={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[is]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:Jh,fromXYZ:Kh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Jh,fromXYZ:Kh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var xe=$f();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ms,ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ms===void 0&&(Ms=Dr("canvas")),Ms.width=t.width,Ms.height=t.height;let s=Ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jf=0,Bs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ic(s[o].image)):r.push(ic(s[o]))}else r=ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kf=0,sc=new O,hn=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=sn,o=ti,a=xn,c=Wn,l=i.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=js(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Gc;hn.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(f+1)/2,E=(p+1)/2,M=(h+d)/4,S=(u+x)/4,A=(m+g)/4;return y>_&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=S/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=S/r,s=A/r),this.set(n,s,r,e),this}let w=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new hn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fr=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),Ro.subVectors(this.max,_r),ws.subVectors(t.a,_r),Ss.subVectors(t.b,_r),Es.subVectors(t.c,_r),Si.subVectors(Ss,ws),Ei.subVectors(Es,Ss),Zi.subVectors(ws,Es);let e=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Zi.z,Zi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Zi.z,0,-Zi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Zi.y,Zi.x,0];return!rc(e,ws,Ss,Es,Ro)||(e=[1,0,0,0,1,0,0,0,1],!rc(e,ws,Ss,Es,Ro))?!1:(Co.crossVectors(Si,Ei),e=[Co.x,Co.y,Co.z],rc(e,ws,Ss,Es,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new O,new O,new O,new O,new O,new O,new O,new O],Bn=new O,Ao=new $n,ws=new O,Ss=new O,Es=new O,Si=new O,Ei=new O,Zi=new O,_r=new O,Ro=new O,Co=new O,$i=new O;function rc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$i.fromArray(i,r);let a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=t.dot($i),l=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var jf=new $n,br=new O,oc=new O,Jn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(oc)),this.expandByPoint(br.copy(t.center).sub(oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},li=new O,ac=new O,Io=new O,Ti=new O,lc=new O,Po=new O,cc=new O,zs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ac.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(ac);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=Ti.dot(this.direction),c=-Ti.dot(Io),l=Ti.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ac).addScaledVector(Io,d),f}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){lc.subVectors(e,t),Po.subVectors(n,t),cc.crossVectors(lc,Po);let o=this.direction.dot(cc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,t);let c=a*this.direction.dot(Po.crossVectors(Ti,Po));if(c<0)return null;let l=a*this.direction.dot(lc.cross(Ti));if(l<0||c+l>o)return null;let h=-a*Ti.dot(cc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qf,t,td)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ai.crossVectors(n,Sn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ai.crossVectors(n,Sn)),Ai.normalize(),Lo.crossVectors(Sn,Ai),s[0]=Ai.x,s[4]=Lo.x,s[8]=Sn.x,s[1]=Ai.y,s[5]=Lo.y,s[9]=Sn.y,s[2]=Ai.z,s[6]=Lo.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],w=n[3],y=n[7],_=n[11],E=n[15],M=s[0],S=s[4],A=s[8],v=s[12],b=s[1],T=s[5],C=s[9],P=s[13],D=s[2],N=s[6],k=s[10],V=s[14],z=s[3],K=s[7],ct=s[11],dt=s[15];return r[0]=o*M+a*b+c*D+l*z,r[4]=o*S+a*T+c*N+l*K,r[8]=o*A+a*C+c*k+l*ct,r[12]=o*v+a*P+c*V+l*dt,r[1]=h*M+u*b+d*D+f*z,r[5]=h*S+u*T+d*N+f*K,r[9]=h*A+u*C+d*k+f*ct,r[13]=h*v+u*P+d*V+f*dt,r[2]=m*M+x*b+g*D+p*z,r[6]=m*S+x*T+g*N+p*K,r[10]=m*A+x*C+g*k+p*ct,r[14]=m*v+x*P+g*V+p*dt,r[3]=w*M+y*b+_*D+E*z,r[7]=w*S+y*T+_*N+E*K,r[11]=w*A+y*C+_*k+E*ct,r[15]=w*v+y*P+_*V+E*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],w=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,y=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,_=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,E=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,M=e*w+n*y+s*_+r*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return t[0]=w*S,t[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*p-n*d*p)*S,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*S,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*S,t[4]=y*S,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*S,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*S,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*S,t[8]=_*S,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*p-e*u*p)*S,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*S,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*S,t[12]=E*S,t[13]=(h*x*s-m*u*s+m*n*d-e*x*d-h*n*g+e*u*g)*S,t[14]=(m*a*s-o*x*s-m*n*c+e*x*c+o*n*g-e*a*g)*S,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,w=c*l,y=c*h,_=c*u,E=n.x,M=n.y,S=n.z;return s[0]=(1-(x+p))*E,s[1]=(f+_)*E,s[2]=(m-y)*E,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(d+p))*M,s[6]=(g+w)*M,s[7]=0,s[8]=(m+y)*S,s[9]=(g-w)*S,s[10]=(1-(d+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),a=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let l=1/r,h=1/o,u=1/a;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Hn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Hn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Lr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Hn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Lr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ts=new O,zn=new ue,Qf=new O(0,0,0),td=new O(1,1,1),Ai=new O,Lo=new O,Sn=new O,jh=new ue,Qh=new mi,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ed=0,t0=new O,As=new mi,ci=new ue,Do=new O,Mr=new O,nd=new O,id=new mi,e0=new O(1,0,0),n0=new O(0,1,0),i0=new O(0,0,1),s0={type:"added"},sd={type:"removed"},Rs={type:"childadded",child:null},hc={type:"childremoved",child:null},ze=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new un,n=new mi,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new ne}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(e0,t)}rotateY(t){return this.rotateOnAxis(n0,t)}rotateZ(t){return this.rotateOnAxis(i0,t)}translateOnAxis(t,e){return t0.copy(t).applyQuaternion(this.quaternion),this.position.add(t0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(e0,t)}translateY(t){return this.translateOnAxis(n0,t)}translateZ(t){return this.translateOnAxis(i0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Do.copy(t):Do.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Mr,Do,this.up):ci.lookAt(Do,Mr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),As.setFromRotationMatrix(ci),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(s0),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sd),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(s0),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,id,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ze.DEFAULT_UP=new O(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new O,hi=new O,uc=new O,ui=new O,Cs=new O,Is=new O,r0=new O,fc=new O,dc=new O,pc=new O,mc=new Ee,gc=new Ee,xc=new Ee,Ii=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),hi.subVectors(n,e),uc.subVectors(t,e);let o=On.dot(On),a=On.dot(hi),c=On.dot(uc),l=hi.dot(hi),h=hi.dot(uc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(o,ui.y),c.addScaledVector(a,ui.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return mc.setScalar(0),gc.setScalar(0),xc.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,n),xc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mc,r.x),o.addScaledVector(gc,r.y),o.addScaledVector(xc,r.z),o}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),hi.subVectors(t,e),On.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),On.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Cs.subVectors(s,n),Is.subVectors(r,n),fc.subVectors(t,n);let c=Cs.dot(fc),l=Is.dot(fc);if(c<=0&&l<=0)return e.copy(n);dc.subVectors(t,s);let h=Cs.dot(dc),u=Is.dot(dc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Cs,o);pc.subVectors(t,r);let f=Cs.dot(pc),m=Is.dot(pc);if(m>=0&&f<=m)return e.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Is,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return r0.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(r0,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Cs,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Zf(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vc(o,r,t+1/3),this.g=vc(o,r,t),this.b=vc(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=fu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return xe.workingToColorSpace(en.copy(this),t),Math.round(ae(en.r*255,0,255))*65536+Math.round(ae(en.g*255,0,255))*256+Math.round(ae(en.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=nn){xe.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Fo);let n=tc(Ri.h,Fo.h,e),s=tc(Ri.s,Fo.s,e),r=tc(Ri.l,Fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Ct;Ct.NAMES=fu;var rd=0,Kn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=js(),this.name="",this.type="Material",this.blending=ts,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=ea,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==ea&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},rn=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new O,Uo=new _t,od=0,me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:od++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Uo.fromBufferAttribute(this,e),Uo.applyMatrix3(t),this.setXY(e,Uo.x,Uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yr(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yr(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yr(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pc&&(t.usage=this.usage),t}};var kr=class extends me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Nr=class extends me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Nt=class extends me{constructor(t,e,n){super(new Float32Array(t),e,n)}},ad=0,Pn=new ue,yc=new ze,Ps=new O,En=new $n,wr=new $n,$e=new O,te=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eh(t)?Nr:kr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return yc.lookAt(t),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(En.min,wr.min),En.expandByPoint($e),$e.addVectors(En.max,wr.max),En.expandByPoint($e)):(En.expandByPoint(wr.min),En.expandByPoint(wr.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$e.fromBufferAttribute(a,l),c&&(Ps.fromBufferAttribute(t,l),$e.add(Ps)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new me(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new O,c[A]=new O;let l=new O,h=new O,u=new O,d=new _t,f=new _t,m=new _t,x=new O,g=new O;function p(A,v,b){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,v),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(T),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(T),a[A].add(x),a[v].add(x),a[b].add(x),c[A].add(g),c[v].add(g),c[b].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,v=w.length;A<v;++A){let b=w[A],T=b.start,C=b.count;for(let P=T,D=T+C;P<D;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new O,_=new O,E=new O,M=new O;function S(A){E.fromBufferAttribute(s,A),M.copy(E);let v=a[A];y.copy(v),y.sub(E.multiplyScalar(E.dot(v))).normalize(),_.crossVectors(M,v);let T=_.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,T)}for(let A=0,v=w.length;A<v;++A){let b=w[A],T=b.start,C=b.count;for(let P=T,D=T+C;P<D;P+=3)S(t.getX(P+0)),S(t.getX(P+1)),S(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new me(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},o0=new ue,Ji=new zs,ko=new Jn,a0=new O,No=new O,Bo=new O,zo=new O,_c=new O,Oo=new O,l0=new O,Ho=new O,Ft=class extends ze{constructor(t=new te,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Oo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(_c.fromBufferAttribute(u,t),o?Oo.addScaledVector(_c,h):Oo.addScaledVector(_c.sub(e),h))}e.add(Oo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(ko.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(ko,a0)===null||Ji.origin.distanceToSquared(a0)>(t.far-t.near)**2))&&(o0.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(o0),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],w=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=w,E=y;_<E;_+=3){let M=a.getX(_),S=a.getX(_+1),A=a.getX(_+2);s=Vo(this,p,t,n,l,h,u,M,S,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let w=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=Vo(this,o,t,n,l,h,u,w,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],w=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=w,E=y;_<E;_+=3){let M=_,S=_+1,A=_+2;s=Vo(this,p,t,n,l,h,u,M,S,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let w=g,y=g+1,_=g+2;s=Vo(this,o,t,n,l,h,u,w,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ld(i,t,e,n,s,r,o,a){let c;if(t.side===Ke?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===di,a),c===null)return null;Ho.copy(a),Ho.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ho);return l<e.near||l>e.far?null:{distance:l,point:Ho.clone(),object:i}}function Vo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,No),i.getVertexPosition(c,Bo),i.getVertexPosition(l,zo);let h=ld(i,t,e,n,No,Bo,zo,l0);if(h){let u=new O;Ii.getBarycoord(l0,No,Bo,zo,u),s&&(h.uv=Ii.getInterpolatedAttribute(s,a,c,l,u,new _t)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,a,c,l,u,new _t)),o&&(h.normal=Ii.getInterpolatedAttribute(o,a,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};Ii.getNormal(No,Bo,zo,d.normal),h.face=d,h.barycoord=u}return h}var Je=class i extends te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2));function m(x,g,p,w,y,_,E,M,S,A,v){let b=_/S,T=E/A,C=_/2,P=E/2,D=M/2,N=S+1,k=A+1,V=0,z=0,K=new O;for(let ct=0;ct<k;ct++){let dt=ct*T-P;for(let gt=0;gt<N;gt++){let Vt=gt*b-C;K[x]=Vt*w,K[g]=dt*y,K[p]=D,l.push(K.x,K.y,K.z),K[x]=0,K[g]=0,K[p]=M>0?1:-1,h.push(K.x,K.y,K.z),u.push(gt/S),u.push(1-ct/A),V+=1}}for(let ct=0;ct<A;ct++)for(let dt=0;dt<S;dt++){let gt=d+dt+N*ct,Vt=d+dt+N*(ct+1),qt=d+(dt+1)+N*(ct+1),Wt=d+(dt+1)+N*ct;c.push(gt,Vt,Wt),c.push(Vt,qt,Wt),z+=6}a.addGroup(f,z,v),f+=z,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=ds(i[e]);for(let s in n)t[s]=n[s]}return t}function cd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var du={clone:ds,merge:on},hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hd,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Br=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new O,c0=new _t,h0=new _t,Ge=class extends Br{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ql*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(Ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,c0,h0),e.subVectors(h0,c0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ql*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ls=-90,Ds=1,la=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(Ls,Ds,t,e);s.layers=this.layers,this.add(s);let r=new Ge(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let o=new Ge(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let a=new Ge(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let c=new Ge(Ls,Ds,t,e);c.layers=this.layers,this.add(c);let l=new Ge(Ls,Ds,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zr=class extends hn{constructor(t=[],e=us,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ca=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Je(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:vi});r.uniforms.tEquirect.value=e;let o=new Ft(s,r),a=e.minFilter;return e.minFilter===ti&&(e.minFilter=sn),new la(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},he=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},fd={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var jn=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Hs=class extends hn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=gn,h=gn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class extends me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new ue,u0=new ue,Wo=[],f0=new $n,dd=new ue,Sr=new Ft,Er=new Jn,Li=class extends Ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),f0.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(f0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Er.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),u0.multiplyMatrices(n,Fs),Sr.matrixWorld=u0,Sr.raycast(t,Wo);for(let o=0,a=Wo.length;o<a;o++){let c=Wo[o];c.instanceId=r,c.object=this,e.push(c)}Wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(s*this.count),s,this.count,qa,Gn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bc=new O,pd=new O,md=new ne,Yn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bc.subVectors(n,e).cross(pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(bc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||md.getNormalMatrix(t),s=this.coplanarPoint(bc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Jn,gd=new _t(.5,.5),Go=new O,Vs=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],w=r[12],y=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-o,f-h,p-m,E-w).normalize(),s[1].setComponents(l+o,f+h,p+m,E+w).normalize(),s[2].setComponents(l+a,f+u,p+x,E+y).normalize(),s[3].setComponents(l-a,f-u,p-x,E-y).normalize(),n)s[4].setComponents(c,d,g,_).normalize(),s[5].setComponents(l-c,f-d,p-g,E-_).normalize();else if(s[4].setComponents(l-c,f-d,p-g,E-_).normalize(),e===Hn)s[5].setComponents(l+c,f+d,p+g,E+_).normalize();else if(e===Lr)s[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=gd.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ws=class extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ha=new O,ua=new O,d0=new ue,Tr=new zs,Xo=new Jn,Mc=new O,p0=new O,fa=class extends ze{constructor(t=new te,e=new Ws){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ha.fromBufferAttribute(e,s-1),ua.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ha.distanceTo(ua);t.setAttribute("lineDistance",new Nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,t.ray.intersectsSphere(Xo)===!1)return;d0.copy(s).invert(),Tr.copy(t.ray).applyMatrix4(d0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),w=h.getX(x+1),y=qo(this,t,Tr,c,p,w,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=qo(this,t,Tr,c,x,g,m-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=qo(this,t,Tr,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=qo(this,t,Tr,c,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ha.fromBufferAttribute(a,s),ua.fromBufferAttribute(a,r),e.distanceSqToSegment(ha,ua,Mc,p0)>n)return;Mc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Mc);if(!(l<t.near||l>t.far))return{distance:l,point:p0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var m0=new O,g0=new O,ss=class extends fa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)m0.fromBufferAttribute(e,s),g0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+m0.distanceTo(g0);t.setAttribute("lineDistance",new Nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var da=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},x0=new ue,Lc=new zs,Yo=new Jn,Zo=new O,xi=class extends ze{constructor(t=new te,e=new da){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;x0.copy(s).invert(),Lc.copy(t.ray).applyMatrix4(x0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);Zo.fromBufferAttribute(u,g),v0(Zo,g,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Zo.fromBufferAttribute(u,m),v0(Zo,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function v0(i,t,e,n,s,r,o){let a=Lc.distanceSqToPoint(i);if(a<e){let c=new O;Lc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Or=class extends hn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hr=class extends hn{constructor(t,e,n=ki,s,r,o,a=gn,c=gn,l,h=ks,u=1){if(h!==ks&&h!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vr=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Wr=class i extends te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,h=new _t;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Te=class i extends te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;w(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function w(){let _=new O,E=new O,M=0,S=(e-t)/n;for(let A=0;A<=r;A++){let v=[],b=A/r,T=b*(e-t)+t;for(let C=0;C<=s;C++){let P=C/s,D=P*c+a,N=Math.sin(D),k=Math.cos(D);E.x=T*N,E.y=-b*n+g,E.z=T*k,u.push(E.x,E.y,E.z),_.set(N,S,k).normalize(),d.push(_.x,_.y,_.z),f.push(P,1-b),v.push(m++)}x.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let b=x[v][A],T=x[v+1][A],C=x[v+1][A+1],P=x[v][A+1];(t>0||v!==0)&&(h.push(b,T,P),M+=3),(e>0||v!==r-1)&&(h.push(T,C,P),M+=3)}l.addGroup(p,M,0),p+=M}function y(_){let E=m,M=new _t,S=new O,A=0,v=_===!0?t:e,b=_===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;let T=m;for(let C=0;C<=s;C++){let D=C/s*c+a,N=Math.cos(D),k=Math.sin(D);S.x=v*k,S.y=g*b,S.z=v*N,u.push(S.x,S.y,S.z),d.push(0,b,0),M.x=N*.5+.5,M.y=k*.5*b+.5,f.push(M.x,M.y),m++}for(let C=0;C<s;C++){let P=E+C,D=T+C;_===!0?h.push(D,D+1,P):h.push(D+1,D,P),A+=3}l.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gr=class i extends Te{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new _t:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new ue;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Gs=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pa=class extends Gs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var $o=new O,wc=new ih,Sc=new ih,Ec=new ih,Xs=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:($o.subVectors(s[0],s[1]).add(s[0]),l=$o);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($o.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$o),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),wc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Sc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),Ec.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Sc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ec.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(wc.calc(c),Sc.calc(c),Ec.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function y0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function xd(i,t){let e=1-i;return e*e*t}function vd(i,t){return 2*(1-i)*i*t}function yd(i,t){return i*i*t}function Rr(i,t,e,n){return xd(i,t)+vd(i,e)+yd(i,n)}function _d(i,t){let e=1-i;return e*e*e*t}function bd(i,t){let e=1-i;return 3*e*e*i*t}function Md(i,t){return 3*(1-i)*i*i*t}function wd(i,t){return i*i*i*t}function Cr(i,t,e,n,s){return _d(i,t)+bd(i,e)+Md(i,n)+wd(i,s)}var Xr=class extends Tn{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,s.x,r.x,o.x,a.x),Cr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ma=class extends Tn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,s.x,r.x,o.x,a.x),Cr(t,s.y,r.y,o.y,a.y),Cr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qr=class extends Tn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Tn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends Tn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,s.x,r.x,o.x),Rr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Tn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,s.x,r.x,o.x),Rr(t,s.y,r.y,o.y),Rr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(y0(a,c.x,l.x,h.x,u.x),y0(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},xa=Object.freeze({__proto__:null,ArcCurve:pa,CatmullRomCurve3:Xs,CubicBezierCurve:Xr,CubicBezierCurve3:ma,EllipseCurve:Gs,LineCurve:qr,LineCurve3:ga,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:Zr,SplineCurve:$r}),va=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new xa[s.type]().fromJSON(s))}return this}},rs=class extends va{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qr(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Yr(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Xr(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Gs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qs=class extends rs{constructor(t){super(t),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new rs().fromJSON(s))}return this}};function Sd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=pu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Cd(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Jr(r,o,e,a,c,l,0),o}function pu(i,t,e,n,s){let r;if(s===Od(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=_0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=_0(o/n|0,i[o],i[o+1],r);return r&&Ys(r,r.next)&&(jr(r),r=r.next),r}function os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ys(e,e.next)||De(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Jr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Fd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Td(i,n,s,r):Ed(i)){t.push(c.i,i.i,l.i),jr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Ad(os(i),t),Jr(i,t,e,n,s,r,2)):o===2&&Rd(i,t,e,n,s,r):Jr(os(i),t,e,n,s,r,1);break}}}function Ed(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ar(s,a,r,c,o,l,m.x,m.y)&&De(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Td(i,t,e,n){let s=i.prev,r=i,o=i.next;if(De(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(h,u,d),x=Math.max(a,c,l),g=Math.max(h,u,d),p=Dc(f,m,t,e,n),w=Dc(x,g,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=w;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ar(a,h,c,u,l,d,y.x,y.y)&&De(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ar(a,h,c,u,l,d,_.x,_.y)&&De(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ar(a,h,c,u,l,d,y.x,y.y)&&De(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=w;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ar(a,h,c,u,l,d,_.x,_.y)&&De(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ad(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ys(n,s)&&gu(n,e,e.next,s)&&Kr(n,s)&&Kr(s,n)&&(t.push(n.i,e.i,s.i),jr(e),jr(e.next),e=i=s),e=e.next}while(e!==i);return os(e)}function Rd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nd(o,a)){let c=xu(o,a);o=os(o,o.next),c=os(c,c.next),Jr(o,t,e,n,s,r,0),Jr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Cd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=pu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(kd(l))}s.sort(Id);for(let r=0;r<s.length;r++)e=Pd(s[r],e);return e}function Id(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Pd(i,t){let e=Ld(i,t);if(!e)return t;let n=xu(e,i);return os(n,n.next),os(e,e.next)}function Ld(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ys(i,e))return e;do{if(Ys(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&mu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Kr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Dd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Dd(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function Fd(i,t,e,n){let s=i;do s.z===0&&(s.z=Dc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ud(s)}function Ud(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Dc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function kd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function mu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ar(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&mu(i,t,e,n,s,r,o,a)}function Nd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Bd(i,t)&&(Kr(i,t)&&Kr(t,i)&&zd(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||Ys(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ys(i,t){return i.x===t.x&&i.y===t.y}function gu(i,t,e,n){let s=Ko(De(i,t,e)),r=Ko(De(i,t,n)),o=Ko(De(e,n,i)),a=Ko(De(e,n,t));return!!(s!==r&&o!==a||s===0&&Jo(i,e,t)||r===0&&Jo(i,n,t)||o===0&&Jo(e,i,n)||a===0&&Jo(e,t,n))}function Jo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ko(i){return i>0?1:i<0?-1:0}function Bd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&gu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Kr(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function zd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xu(i,t){let e=Fc(i.i,i.x,i.y),n=Fc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _0(i,t,e,n){let s=Fc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Od(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Uc=class{static triangulate(t,e,n=2){return Sd(t,e,n)}},Qi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];b0(t),M0(n,t);let o=t.length;e.forEach(b0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,M0(n,e[c]);let a=Uc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function b0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function M0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qr=class i extends te{constructor(t=new qs([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Nt(s,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Hd,y,_=!1,E,M,S,A;p&&(y=p.getSpacedPoints(h),_=!0,d=!1,E=p.computeFrenetFrames(h,!1),M=new O,S=new O,A=new O),d||(g=0,f=0,m=0,x=0);let v=a.extractPoints(l),b=v.shape,T=v.holes;if(!Qi.isClockWise(b)){b=b.reverse();for(let pt=0,at=T.length;pt<at;pt++){let ut=T[pt];Qi.isClockWise(ut)&&(T[pt]=ut.reverse())}}function P(pt){let ut=10000000000000001e-36,ht=pt[0];for(let Et=1;Et<=pt.length;Et++){let bt=Et%pt.length,At=pt[bt],Zt=At.x-ht.x,Xt=At.y-ht.y,F=Zt*Zt+Xt*Xt,R=Math.max(Math.abs(At.x),Math.abs(At.y),Math.abs(ht.x),Math.abs(ht.y)),Z=ut*R*R;if(F<=Z){pt.splice(bt,1),Et--;continue}ht=At}}P(b),T.forEach(P);let D=T.length,N=b;for(let pt=0;pt<D;pt++){let at=T[pt];b=b.concat(at)}function k(pt,at,ut){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),pt.clone().addScaledVector(at,ut)}let V=b.length;function z(pt,at,ut){let ht,Et,bt,At=pt.x-at.x,Zt=pt.y-at.y,Xt=ut.x-pt.x,F=ut.y-pt.y,R=At*At+Zt*Zt,Z=At*F-Zt*Xt;if(Math.abs(Z)>Number.EPSILON){let tt=Math.sqrt(R),yt=Math.sqrt(Xt*Xt+F*F),it=at.x-Zt/tt,L=at.y+At/tt,H=ut.x-F/yt,W=ut.y+Xt/yt,J=((H-it)*F-(W-L)*Xt)/(At*F-Zt*Xt);ht=it+At*J-pt.x,Et=L+Zt*J-pt.y;let G=ht*ht+Et*Et;if(G<=2)return new _t(ht,Et);bt=Math.sqrt(G/2)}else{let tt=!1;At>Number.EPSILON?Xt>Number.EPSILON&&(tt=!0):At<-Number.EPSILON?Xt<-Number.EPSILON&&(tt=!0):Math.sign(Zt)===Math.sign(F)&&(tt=!0),tt?(ht=-Zt,Et=At,bt=Math.sqrt(R)):(ht=At,Et=Zt,bt=Math.sqrt(R/2))}return new _t(ht/bt,Et/bt)}let K=[];for(let pt=0,at=N.length,ut=at-1,ht=pt+1;pt<at;pt++,ut++,ht++)ut===at&&(ut=0),ht===at&&(ht=0),K[pt]=z(N[pt],N[ut],N[ht]);let ct=[],dt,gt=K.concat();for(let pt=0,at=D;pt<at;pt++){let ut=T[pt];dt=[];for(let ht=0,Et=ut.length,bt=Et-1,At=ht+1;ht<Et;ht++,bt++,At++)bt===Et&&(bt=0),At===Et&&(At=0),dt[ht]=z(ut[ht],ut[bt],ut[At]);ct.push(dt),gt=gt.concat(dt)}let Vt;if(g===0)Vt=Qi.triangulateShape(N,T);else{let pt=[],at=[];for(let ut=0;ut<g;ut++){let ht=ut/g,Et=f*Math.cos(ht*Math.PI/2),bt=m*Math.sin(ht*Math.PI/2)+x;for(let At=0,Zt=N.length;At<Zt;At++){let Xt=k(N[At],K[At],bt);kt(Xt.x,Xt.y,-Et),ht===0&&pt.push(Xt)}for(let At=0,Zt=D;At<Zt;At++){let Xt=T[At];dt=ct[At];let F=[];for(let R=0,Z=Xt.length;R<Z;R++){let tt=k(Xt[R],dt[R],bt);kt(tt.x,tt.y,-Et),ht===0&&F.push(tt)}ht===0&&at.push(F)}}Vt=Qi.triangulateShape(pt,at)}let qt=Vt.length,Wt=m+x;for(let pt=0;pt<V;pt++){let at=d?k(b[pt],gt[pt],Wt):b[pt];_?(S.copy(E.normals[0]).multiplyScalar(at.x),M.copy(E.binormals[0]).multiplyScalar(at.y),A.copy(y[0]).add(S).add(M),kt(A.x,A.y,A.z)):kt(at.x,at.y,0)}for(let pt=1;pt<=h;pt++)for(let at=0;at<V;at++){let ut=d?k(b[at],gt[at],Wt):b[at];_?(S.copy(E.normals[pt]).multiplyScalar(ut.x),M.copy(E.binormals[pt]).multiplyScalar(ut.y),A.copy(y[pt]).add(S).add(M),kt(A.x,A.y,A.z)):kt(ut.x,ut.y,u/h*pt)}for(let pt=g-1;pt>=0;pt--){let at=pt/g,ut=f*Math.cos(at*Math.PI/2),ht=m*Math.sin(at*Math.PI/2)+x;for(let Et=0,bt=N.length;Et<bt;Et++){let At=k(N[Et],K[Et],ht);kt(At.x,At.y,u+ut)}for(let Et=0,bt=T.length;Et<bt;Et++){let At=T[Et];dt=ct[Et];for(let Zt=0,Xt=At.length;Zt<Xt;Zt++){let F=k(At[Zt],dt[Zt],ht);_?kt(F.x,F.y+y[h-1].y,y[h-1].x+ut):kt(F.x,F.y,u+ut)}}}nt(),q();function nt(){let pt=s.length/3;if(d){let at=0,ut=V*at;for(let ht=0;ht<qt;ht++){let Et=Vt[ht];Dt(Et[2]+ut,Et[1]+ut,Et[0]+ut)}at=h+g*2,ut=V*at;for(let ht=0;ht<qt;ht++){let Et=Vt[ht];Dt(Et[0]+ut,Et[1]+ut,Et[2]+ut)}}else{for(let at=0;at<qt;at++){let ut=Vt[at];Dt(ut[2],ut[1],ut[0])}for(let at=0;at<qt;at++){let ut=Vt[at];Dt(ut[0]+V*h,ut[1]+V*h,ut[2]+V*h)}}n.addGroup(pt,s.length/3-pt,0)}function q(){let pt=s.length/3,at=0;Rt(N,at),at+=N.length;for(let ut=0,ht=T.length;ut<ht;ut++){let Et=T[ut];Rt(Et,at),at+=Et.length}n.addGroup(pt,s.length/3-pt,1)}function Rt(pt,at){let ut=pt.length;for(;--ut>=0;){let ht=ut,Et=ut-1;Et<0&&(Et=pt.length-1);for(let bt=0,At=h+g*2;bt<At;bt++){let Zt=V*bt,Xt=V*(bt+1),F=at+ht+Zt,R=at+Et+Zt,Z=at+Et+Xt,tt=at+ht+Xt;Qt(F,R,Z,tt)}}}function kt(pt,at,ut){c.push(pt),c.push(at),c.push(ut)}function Dt(pt,at,ut){pe(pt),pe(at),pe(ut);let ht=s.length/3,Et=w.generateTopUV(n,s,ht-3,ht-2,ht-1);B(Et[0]),B(Et[1]),B(Et[2])}function Qt(pt,at,ut,ht){pe(pt),pe(at),pe(ht),pe(at),pe(ut),pe(ht);let Et=s.length/3,bt=w.generateSideWallUV(n,s,Et-6,Et-3,Et-2,Et-1);B(bt[0]),B(bt[1]),B(bt[3]),B(bt[1]),B(bt[2]),B(bt[3])}function pe(pt){s.push(c[pt*3+0]),s.push(c[pt*3+1]),s.push(c[pt*3+2])}function B(pt){r.push(pt.x),r.push(pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xa[s.type]().fromJSON(s)),new i(n,t.options)}},Hd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new _t(r,o),new _t(a,c),new _t(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new _t(o,1-c),new _t(l,1-u),new _t(d,1-m),new _t(x,1-p)]:[new _t(a,1-c),new _t(h,1-u),new _t(f,1-m),new _t(g,1-p)]}};function Vd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var as=class i extends te{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new O,d=new _t,f=new O,m=new O,x=new O,g=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let w=0;w<=e;w++){let y=n+w*h*s,_=Math.sin(y),E=Math.cos(y);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*_,u.y=t[M].y,u.z=t[M].x*E,o.push(u.x,u.y,u.z),d.x=w/e,d.y=M/(t.length-1),a.push(d.x,d.y);let S=c[3*M+0]*_,A=c[3*M+1],v=c[3*M+0]*E;l.push(S,A,v)}}for(let w=0;w<e;w++)for(let y=0;y<t.length-1;y++){let _=y+w*t.length,E=_,M=_+t.length,S=_+t.length+1,A=_+1;r.push(E,M,A),r.push(S,A,M)}this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("uv",new Nt(a,2)),this.setAttribute("normal",new Nt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ue=class i extends te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let w=p*d-o;for(let y=0;y<l;y++){let _=y*u-r;m.push(_,-w,0),x.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){let y=w+l*p,_=w+l*(p+1),E=w+1+l*(p+1),M=w+1+l*p;f.push(y,_,M),f.push(_,E,M)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Vn=class i extends te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,d=new O,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let w=[],y=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let M=E/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(M+_,1-y),w.push(l++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let y=h[p][w+1],_=h[p][w],E=h[p+1][w],M=h[p+1][w+1];(p!==0||o>0)&&f.push(y,_,M),(p!==n-1||c<Math.PI)&&f.push(_,E,M)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dn=class i extends te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new O,u=new O,d=new O;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,w=(s+1)*f+m;o.push(x,g,w),o.push(g,p,w)}this.setIndex(o),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var to=class i extends te{constructor(t=new Zr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new _t,h=new O,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),w(),p()}function g(y){h=t.getPointAt(y/e,h);let _=o.normals[y],E=o.binormals[y];for(let M=0;M<=s;M++){let S=M/s*Math.PI*2,A=Math.sin(S),v=-Math.cos(S);c.x=v*_.x+A*E.x,c.y=v*_.y+A*E.y,c.z=v*_.z+A*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let E=(s+1)*(y-1)+(_-1),M=(s+1)*y+(_-1),S=(s+1)*y+_,A=(s+1)*(y-1)+_;m.push(E,M,A),m.push(M,S,A)}}function w(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new xa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ie=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Di=class extends ie{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ya=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_a=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function jo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ba=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rc:r=t,a=2*e-n;break;case Cc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rc:o=t,c=2*n-e;break;case Cc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,w=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+w*o[l+E]+y*o[c+E]+_*o[u+E];return r}},Ma=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},wa=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jo(e,this.TimeBufferType),this.values=jo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jo(t.times,Array),values:jo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ba(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case ia:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Wd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=ia;var Fi=class extends An{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Ir;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="color";var Ea=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Ea.prototype.ValueTypeName="number";var Ta=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)mi.slerpFlat(r,0,o,l-a,o,l,c);return r}},eo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends An{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Ir;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Aa.prototype.ValueTypeName="vector";var Ra=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vu=new Ra,Ca=class{constructor(t){this.manager=t!==void 0?t:vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},cs=class extends no{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Tc=new ue,w0=new O,S0=new O,kc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;w0.setFromMatrixPosition(t.matrixWorld),e.position.copy(w0),S0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(S0),e.updateMatrixWorld(),Tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var io=class extends Br{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nc=class extends kc{constructor(){super(new io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends no{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Nc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ia=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var sh="\\[\\]\\.:\\/",Gd=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",Xd="[^"+sh.replace("\\.","")+"]",qd=/((?:WC+[\/:])*)/.source.replace("WC",rh),Yd=/(WCOD+)?/.source.replace("WCOD",Xd),Zd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),$d=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),Jd=new RegExp("^"+qd+Yd+Zd+$d+"$"),Kd=["material","materials","bones","map"],Bc=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gd,"")}static parseTrackName(t){let e=Jd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Bc;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sv=new Float32Array(1);function oh(i,t,e,n){let s=jd(n);switch(e){case $c:return i*t;case qa:return i*t/s.components*s.byteLength;case Ya:return i*t/s.components*s.byteLength;case Kc:return i*t*2/s.components*s.byteLength;case Za:return i*t*2/s.components*s.byteLength;case Jc:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case $a:return i*t*4/s.components*s.byteLength;case ao:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:case Qa:return Math.max(i,16)*Math.max(t,8)/4;case Ja:case ja:return Math.max(i,8)*Math.max(t,8)/2;case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xl:case vl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _l:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ml:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jd(i){switch(i){case Wn:case Xc:return{byteLength:1,components:1};case Zs:case qc:case $s:return{byteLength:2,components:1};case Ga:case Xa:return{byteLength:2,components:4};case ki:case Wa:case Gn:return{byteLength:4,components:1};case Yc:case Zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Vu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rp(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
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
#endif`,lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pp=`#ifdef USE_BATCHING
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
#endif`,mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yp=`#ifdef USE_IRIDESCENCE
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
#endif`,_p=`#ifdef USE_BUMPMAP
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cp=`#define PI 3.141592653589793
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
} // validated`,Ip=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yp=`#ifdef USE_GRADIENTMAP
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
}`,Zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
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
#endif`,sm=`struct PhysicalMaterial {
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
}`,rm=`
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mm=`#if defined( USE_POINTS_UV )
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
#endif`,gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rm=`#ifdef USE_NORMALMAP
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
#endif`,Cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,pg=`#define DISTANCE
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`uniform float scale;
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,bg=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,wg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define STANDARD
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
}`,Ig=`#define STANDARD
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
}`,Pg=`#define TOON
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
}`,Lg=`#define TOON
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
}`,Dg=`uniform float size;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:op,alphahash_pars_fragment:ap,alphamap_fragment:lp,alphamap_pars_fragment:cp,alphatest_fragment:hp,alphatest_pars_fragment:up,aomap_fragment:fp,aomap_pars_fragment:dp,batching_pars_vertex:pp,batching_vertex:mp,begin_vertex:gp,beginnormal_vertex:xp,bsdfs:vp,iridescence_fragment:yp,bumpmap_pars_fragment:_p,clipping_planes_fragment:bp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:wp,clipping_planes_vertex:Sp,color_fragment:Ep,color_pars_fragment:Tp,color_pars_vertex:Ap,color_vertex:Rp,common:Cp,cube_uv_reflection_fragment:Ip,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Lp,displacementmap_vertex:Dp,emissivemap_fragment:Fp,emissivemap_pars_fragment:Up,colorspace_fragment:kp,colorspace_pars_fragment:Np,envmap_fragment:Bp,envmap_common_pars_fragment:zp,envmap_pars_fragment:Op,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:jp,envmap_vertex:Vp,fog_vertex:Wp,fog_pars_vertex:Gp,fog_fragment:Xp,fog_pars_fragment:qp,gradientmap_pars_fragment:Yp,lightmap_pars_fragment:Zp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Jp,lights_pars_begin:Kp,lights_toon_fragment:Qp,lights_toon_pars_fragment:tm,lights_phong_fragment:em,lights_phong_pars_fragment:nm,lights_physical_fragment:im,lights_physical_pars_fragment:sm,lights_fragment_begin:rm,lights_fragment_maps:om,lights_fragment_end:am,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:um,map_fragment:fm,map_pars_fragment:dm,map_particle_fragment:pm,map_particle_pars_fragment:mm,metalnessmap_fragment:gm,metalnessmap_pars_fragment:xm,morphinstance_vertex:vm,morphcolor_vertex:ym,morphnormal_vertex:_m,morphtarget_pars_vertex:bm,morphtarget_vertex:Mm,normal_fragment_begin:wm,normal_fragment_maps:Sm,normal_pars_fragment:Em,normal_pars_vertex:Tm,normal_vertex:Am,normalmap_pars_fragment:Rm,clearcoat_normal_fragment_begin:Cm,clearcoat_normal_fragment_maps:Im,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Lm,opaque_fragment:Dm,packing:Fm,premultiplied_alpha_fragment:Um,project_vertex:km,dithering_fragment:Nm,dithering_pars_fragment:Bm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Om,shadowmap_pars_fragment:Hm,shadowmap_pars_vertex:Vm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Gm,skinbase_vertex:Xm,skinning_pars_vertex:qm,skinning_vertex:Ym,skinnormal_vertex:Zm,specularmap_fragment:$m,specularmap_pars_fragment:Jm,tonemapping_fragment:Km,tonemapping_pars_fragment:jm,transmission_fragment:Qm,transmission_pars_fragment:tg,uv_pars_fragment:eg,uv_pars_vertex:ng,uv_vertex:ig,worldpos_vertex:sg,background_vert:rg,background_frag:og,backgroundCube_vert:ag,backgroundCube_frag:lg,cube_vert:cg,cube_frag:hg,depth_vert:ug,depth_frag:fg,distanceRGBA_vert:dg,distanceRGBA_frag:pg,equirect_vert:mg,equirect_frag:gg,linedashed_vert:xg,linedashed_frag:vg,meshbasic_vert:yg,meshbasic_frag:_g,meshlambert_vert:bg,meshlambert_frag:Mg,meshmatcap_vert:wg,meshmatcap_frag:Sg,meshnormal_vert:Eg,meshnormal_frag:Tg,meshphong_vert:Ag,meshphong_frag:Rg,meshphysical_vert:Cg,meshphysical_frag:Ig,meshtoon_vert:Pg,meshtoon_frag:Lg,points_vert:Dg,points_frag:Fg,shadow_vert:Ug,shadow_frag:kg,sprite_vert:Ng,sprite_frag:Bg},Pt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ei={basic:{uniforms:on([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:on([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:on([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:on([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:on([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:on([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:on([Pt.points,Pt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:on([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:on([Pt.common,Pt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:on([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:on([Pt.sprite,Pt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:on([Pt.common,Pt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:on([Pt.lights,Pt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ei.physical={uniforms:on([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Sl={r:0,b:0,g:0},ps=new un,zg=new ue;function Og(i,t,e,n,s,r,o){let a=new Ct(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,E=m(y);E===null?p(a,c):E&&E.isColor&&(p(E,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let E=m(_);E&&(E.isCubeTexture||E.mapping===ro)?(h===void 0&&(h=new Ft(new Je(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:ds(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ps.copy(_.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(ps)),h.material.toneMapped=xe.getTransfer(E.colorSpace)!==be,(u!==E||d!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Ft(new Ue(2,2),new Oe({name:"BackgroundMaterial",uniforms:ds(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=xe.getTransfer(E.colorSpace)!==be,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(Sl,nh(i)),n.buffers.color.setClear(Sl.r,Sl.g,Sl.b,_,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g,dispose:w}}function Hg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,T,C,P,D){let N=!1,k=u(P,C,T);r!==k&&(r=k,l(r.object)),N=f(b,P,C,D),N&&m(b,P,C,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(b,T,C,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,T,C){let P=C.wireframe===!0,D=n[b.id];D===void 0&&(D={},n[b.id]=D);let N=D[T.id];N===void 0&&(N={},D[T.id]=N);let k=N[P];return k===void 0&&(k=d(c()),N[P]=k),k}function d(b){let T=[],C=[],P=[];for(let D=0;D<e;D++)T[D]=0,C[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:C,attributeDivisors:P,object:b,attributes:{},index:null}}function f(b,T,C,P){let D=r.attributes,N=T.attributes,k=0,V=C.getAttributes();for(let z in V)if(V[z].location>=0){let ct=D[z],dt=N[z];if(dt===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),ct===void 0||ct.attribute!==dt||dt&&ct.data!==dt.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function m(b,T,C,P){let D={},N=T.attributes,k=0,V=C.getAttributes();for(let z in V)if(V[z].location>=0){let ct=N[z];ct===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor));let dt={};dt.attribute=ct,ct&&ct.data&&(dt.data=ct.data),D[z]=dt,k++}r.attributes=D,r.attributesNum=k,r.index=P}function x(){let b=r.newAttributes;for(let T=0,C=b.length;T<C;T++)b[T]=0}function g(b){p(b,0)}function p(b,T){let C=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;C[b]=1,P[b]===0&&(i.enableVertexAttribArray(b),P[b]=1),D[b]!==T&&(i.vertexAttribDivisor(b,T),D[b]=T)}function w(){let b=r.newAttributes,T=r.enabledAttributes;for(let C=0,P=T.length;C<P;C++)T[C]!==b[C]&&(i.disableVertexAttribArray(C),T[C]=0)}function y(b,T,C,P,D,N,k){k===!0?i.vertexAttribIPointer(b,T,C,D,N):i.vertexAttribPointer(b,T,C,P,D,N)}function _(b,T,C,P){x();let D=P.attributes,N=C.getAttributes(),k=T.defaultAttributeValues;for(let V in N){let z=N[V];if(z.location>=0){let K=D[V];if(K===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),K!==void 0){let ct=K.normalized,dt=K.itemSize,gt=t.get(K);if(gt===void 0)continue;let Vt=gt.buffer,qt=gt.type,Wt=gt.bytesPerElement,nt=qt===i.INT||qt===i.UNSIGNED_INT||K.gpuType===Wa;if(K.isInterleavedBufferAttribute){let q=K.data,Rt=q.stride,kt=K.offset;if(q.isInstancedInterleavedBuffer){for(let Dt=0;Dt<z.locationSize;Dt++)p(z.location+Dt,q.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Dt=0;Dt<z.locationSize;Dt++)g(z.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let Dt=0;Dt<z.locationSize;Dt++)y(z.location+Dt,dt/z.locationSize,qt,ct,Rt*Wt,(kt+dt/z.locationSize*Dt)*Wt,nt)}else{if(K.isInstancedBufferAttribute){for(let q=0;q<z.locationSize;q++)p(z.location+q,K.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let q=0;q<z.locationSize;q++)g(z.location+q);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let q=0;q<z.locationSize;q++)y(z.location+q,dt/z.locationSize,qt,ct,dt*Wt,dt/z.locationSize*q*Wt,nt)}}else if(k!==void 0){let ct=k[V];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(z.location,ct);break;case 3:i.vertexAttrib3fv(z.location,ct);break;case 4:i.vertexAttrib4fv(z.location,ct);break;default:i.vertexAttrib1fv(z.location,ct)}}}}w()}function E(){A();for(let b in n){let T=n[b];for(let C in T){let P=T[C];for(let D in P)h(P[D].object),delete P[D];delete T[C]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let T=n[b.id];for(let C in T){let P=T[C];for(let D in P)h(P[D].object),delete P[D];delete T[C]}delete n[b.id]}function S(b){for(let T in n){let C=n[T];if(C[b.id]===void 0)continue;let P=C[b.id];for(let D in P)h(P[D].object),delete P[D];delete C[b.id]}}function A(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function Vg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Wg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==xn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===$s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Wn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Gn&&!A)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:E,maxSamples:M}}function Gg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Yn,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let w=r?0:n,y=w*4,_=p.clippingState||null;c.value=_,_=h(m,d,y,f);for(let E=0;E!==y;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(w,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Xg(i){let t=new WeakMap;function e(o,a){return a===Oa?o.mapping=us:a===Ha&&(o.mapping=fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oa||a===Ha)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ca(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var tr=4,yu=[.125,.215,.35,.446,.526,.582],xs=20,ah=new io,_u=new Ct,lh=null,ch=0,hh=0,uh=!1,gs=(1+Math.sqrt(5))/2,Qs=1/gs,bu=[new O(-gs,Qs,0),new O(gs,Qs,0),new O(-Qs,0,gs),new O(Qs,0,gs),new O(0,gs,-Qs),new O(0,gs,Qs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],qg=new O,Ni=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=qg}=r;lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lh,ch,hh),this._renderer.xr.enabled=uh,t.scissorTest=!1,El(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:$s,format:xn,colorSpace:is,depthBuffer:!1},s=Mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yg(r)),this._blurMaterial=Zg(r,t,e)}return s}_compileMaterial(t){let e=new Ft(this._lodPlanes[0],t);this._renderer.compile(e,ah)}_sceneToCubeUV(t,e,n,s,r){let c=new Ge(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(_u),u.toneMapping=yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new rn({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new Ft(new Je,x),p=!1,w=t.background;w?w.isColor&&(x.color.copy(w),t.background=null,p=!0):(x.color.copy(_u),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let E=this._cubeSize;El(s,_*E,y>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===us||t.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;El(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ah)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bu[(s-r-1)%bu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ft(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):xs;g>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xs}`);let p=[],w=0;for(let S=0;S<xs;++S){let A=S/x,v=Math.exp(-A*A/2);p.push(v),S===0?w+=v:S<g&&(w+=2*v)}for(let S=0;S<p.length;S++)p[S]=p[S]/w;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let _=this._sizeLods[s],E=3*_*(s>y-tr?s-y+tr:0),M=4*(this._cubeSize-_);El(e,E,M,3*_,2*_),c.setRenderTarget(e),c.render(u,ah)}};function Yg(i){let t=[],e=[],n=[],s=i,r=i-tr+1+yu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-tr?c=yu[o-i+tr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,w=new Float32Array(x*m*f),y=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let M=0;M<f;M++){let S=M%3*2/3-1,A=M>2?0:-1,v=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];w.set(v,x*m*M),y.set(d,g*m*M);let b=[M,M,M,M,M,M];_.set(b,p*m*M)}let E=new te;E.setAttribute("position",new me(w,x)),E.setAttribute("uv",new me(y,g)),E.setAttribute("faceIndex",new me(_,p)),t.push(E),s>tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mu(i,t,e){let n=new Ln(i,t,e);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function El(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Zg(i,t,e){let n=new Float32Array(xs),s=new O(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function wu(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Su(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function bh(){return`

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
	`}function $g(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oa||c===Ha,h=c===us||c===fs;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ni(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ni(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Jg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Kg(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let w=f.array;x=f.version;for(let y=0,_=w.length;y<_;y+=3){let E=w[y+0],M=w[y+1],S=w[y+2];d.push(E,M,M,S,S,E)}}else if(m!==void 0){let w=m.array;x=m.version;for(let y=0,_=w.length/3-1;y<_;y+=3){let E=y+0,M=y+1,S=y+2;d.push(E,M,M,S,S,E)}}else return;let g=new(eh(d)?Nr:kr)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function jg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let w=0;w<m;w++)p+=f[w]*x[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t1(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let v=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*E*4*u),S=new Fr(M,_,E,u);S.type=Gn,S.needsUpdate=!0;let A=y*4;for(let b=0;b<u;b++){let T=g[b],C=p[b],P=w[b],D=_*E*4*b;for(let N=0;N<T.count;N++){let k=N*A;f===!0&&(s.fromBufferAttribute(T,N),M[D+k+0]=s.x,M[D+k+1]=s.y,M[D+k+2]=s.z,M[D+k+3]=0),m===!0&&(s.fromBufferAttribute(C,N),M[D+k+4]=s.x,M[D+k+5]=s.y,M[D+k+6]=s.z,M[D+k+7]=0),x===!0&&(s.fromBufferAttribute(P,N),M[D+k+8]=s.x,M[D+k+9]=s.y,M[D+k+10]=s.z,M[D+k+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:S,size:new _t(_,E)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function e1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Wu=new hn,Eu=new Hr(1,1),Gu=new Fr,Xu=new aa,qu=new zr,Tu=[],Au=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Iu=new Float32Array(4);function nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tu[s];if(r===void 0&&(r=new Float32Array(s),Tu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rl(i,t){let e=Au[t];e===void 0&&(e=new Int32Array(t),Au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function o1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Iu.set(n),i.uniformMatrix2fv(this.addr,!1,Iu),qe(e,n)}}function a1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Cu.set(n),i.uniformMatrix3fv(this.addr,!1,Cu),qe(e,n)}}function l1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Ru.set(n),i.uniformMatrix4fv(this.addr,!1,Ru),qe(e,n)}}function c1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function d1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function x1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Eu.compareFunction=Qc,r=Eu):r=Wu,e.setTexture2D(t||r,s)}function v1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xu,s)}function y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qu,s)}function _1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gu,s)}function b1(i){switch(i){case 5126:return n1;case 35664:return i1;case 35665:return s1;case 35666:return r1;case 35674:return o1;case 35675:return a1;case 35676:return l1;case 5124:case 35670:return c1;case 35667:case 35671:return h1;case 35668:case 35672:return u1;case 35669:case 35673:return f1;case 5125:return d1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return _1}}function M1(i,t){i.uniform1fv(this.addr,t)}function w1(i,t){let e=nr(t,this.size,2);i.uniform2fv(this.addr,e)}function S1(i,t){let e=nr(t,this.size,3);i.uniform3fv(this.addr,e)}function E1(i,t){let e=nr(t,this.size,4);i.uniform4fv(this.addr,e)}function T1(i,t){let e=nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A1(i,t){let e=nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R1(i,t){let e=nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C1(i,t){i.uniform1iv(this.addr,t)}function I1(i,t){i.uniform2iv(this.addr,t)}function P1(i,t){i.uniform3iv(this.addr,t)}function L1(i,t){i.uniform4iv(this.addr,t)}function D1(i,t){i.uniform1uiv(this.addr,t)}function F1(i,t){i.uniform2uiv(this.addr,t)}function U1(i,t){i.uniform3uiv(this.addr,t)}function k1(i,t){i.uniform4uiv(this.addr,t)}function N1(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Wu,r[o])}function B1(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xu,r[o])}function z1(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||qu,r[o])}function O1(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gu,r[o])}function H1(i){switch(i){case 5126:return M1;case 35664:return w1;case 35665:return S1;case 35666:return E1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return I1;case 35668:case 35672:return P1;case 35669:case 35673:return L1;case 5125:return D1;case 36294:return F1;case 36295:return U1;case 36296:return k1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return O1}}var dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b1(e.type)}},ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H1(e.type)}},mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},fh=/(\w+)(\])?(\[|\.)?/g;function Pu(i,t){i.seq.push(t),i.map[t.id]=t}function V1(i,t,e){let n=i.name,s=n.length;for(fh.lastIndex=0;;){let r=fh.exec(n),o=fh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Pu(e,l===void 0?new dh(a,i,t):new ph(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new mh(a),Pu(e,u)),e=u}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);V1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Lu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var W1=37297,G1=0;function X1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Du=new ne;function q1(i){xe._getMatrix(Du,xe.workingColorSpace,i);let t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Pr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+X1(i.getShaderSource(t),a)}else return r}function Y1(i,t){let e=q1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Z1(i,t){let e;switch(t){case Y0:e="Linear";break;case Z0:e="Reinhard";break;case $0:e="Cineon";break;case za:e="ACESFilmic";break;case K0:e="AgX";break;case j0:e="Neutral";break;case J0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tl=new O;function $1(){xe.getLuminanceCoefficients(Tl);let i=Tl.x.toFixed(4),t=Tl.y.toFixed(4),e=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function K1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function uo(i){return i!==""}function Uu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ku(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(i){return i.replace(Q1,ex)}var tx=new Map;function ex(i,t){let e=re[t];if(e===void 0){let n=tx.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gh(e)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(nx,ix)}function ix(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function sx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pa?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function rx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case us:case fs:t="ENVMAP_TYPE_CUBE";break;case ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ox(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===fs&&(t="ENVMAP_MODE_REFRACTION"),t}function ax(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wc:t="ENVMAP_BLENDING_MULTIPLY";break;case X0:t="ENVMAP_BLENDING_MIX";break;case q0:t="ENVMAP_BLENDING_ADD";break}return t}function lx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=sx(e),l=rx(e),h=ox(e),u=ax(e),d=lx(e),f=J1(e),m=K1(r),x=s.createProgram(),g,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(uo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(uo).join(`
`),p.length>0&&(p+=`
`)):(g=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),p=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?re.tonemapping_pars_fragment:"",e.toneMapping!==yi?Z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Y1("linearToOutputTexel",e.outputColorSpace),$1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),o=gh(o),o=Uu(o,e),o=ku(o,e),a=gh(a),a=Uu(a,e),a=ku(a,e),o=Nu(o),a=Nu(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=w+g+o,_=w+p+a,E=Lu(s,s.VERTEX_SHADER,y),M=Lu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(E)||"",D=s.getShaderInfoLog(M)||"",N=C.trim(),k=P.trim(),V=D.trim(),z=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,M);else{let ct=Fu(s,E,"vertex"),dt=Fu(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+ct+`
`+dt)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||V==="")&&(K=!1);K&&(T.diagnostics={runnable:z,programLog:N,vertexShader:{log:k,prefix:g},fragmentShader:{log:V,prefix:p}})}s.deleteShader(E),s.deleteShader(M),A=new er(s,x),v=j1(s,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,W1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=M,this}var hx=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vh(t),e.set(t,n)),n}},vh=class{constructor(t){this.id=hx++,this.code=t,this.usedTimes=0}};function ux(i,t,e,n,s,r,o){let a=new Ur,c=new xh,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,b,T,C,P){let D=C.fog,N=P.geometry,k=v.isMeshStandardMaterial?C.environment:null,V=(v.isMeshStandardMaterial?e:t).get(v.envMap||k),z=V&&V.mapping===ro?V.image.height:null,K=m[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let ct=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,dt=ct!==void 0?ct.length:0,gt=0;N.morphAttributes.position!==void 0&&(gt=1),N.morphAttributes.normal!==void 0&&(gt=2),N.morphAttributes.color!==void 0&&(gt=3);let Vt,qt,Wt,nt;if(K){let le=ei[K];Vt=le.vertexShader,qt=le.fragmentShader}else Vt=v.vertexShader,qt=v.fragmentShader,c.update(v),Wt=c.getVertexShaderID(v),nt=c.getFragmentShaderID(v);let q=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),kt=P.isInstancedMesh===!0,Dt=P.isBatchedMesh===!0,Qt=!!v.map,pe=!!v.matcap,B=!!V,pt=!!v.aoMap,at=!!v.lightMap,ut=!!v.bumpMap,ht=!!v.normalMap,Et=!!v.displacementMap,bt=!!v.emissiveMap,At=!!v.metalnessMap,Zt=!!v.roughnessMap,Xt=v.anisotropy>0,F=v.clearcoat>0,R=v.dispersion>0,Z=v.iridescence>0,tt=v.sheen>0,yt=v.transmission>0,it=Xt&&!!v.anisotropyMap,L=F&&!!v.clearcoatMap,H=F&&!!v.clearcoatNormalMap,W=F&&!!v.clearcoatRoughnessMap,J=Z&&!!v.iridescenceMap,G=Z&&!!v.iridescenceThicknessMap,X=tt&&!!v.sheenColorMap,st=tt&&!!v.sheenRoughnessMap,j=!!v.specularMap,xt=!!v.specularColorMap,Tt=!!v.specularIntensityMap,U=yt&&!!v.transmissionMap,ot=yt&&!!v.thicknessMap,lt=!!v.gradientMap,Mt=!!v.alphaMap,mt=v.alphaTest>0,ft=!!v.alphaHash,It=!!v.extensions,Jt=yi;v.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Jt=i.toneMapping);let ve={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:Vt,fragmentShader:qt,defines:v.defines,customVertexShaderID:Wt,customFragmentShaderID:nt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Dt,batchingColor:Dt&&P._colorsTexture!==null,instancing:kt,instancingColor:kt&&P.instanceColor!==null,instancingMorph:kt&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:is,alphaToCoverage:!!v.alphaToCoverage,map:Qt,matcap:pe,envMap:B,envMapMode:B&&V.mapping,envMapCubeUVHeight:z,aoMap:pt,lightMap:at,bumpMap:ut,normalMap:ht,displacementMap:d&&Et,emissiveMap:bt,normalMapObjectSpace:ht&&v.normalMapType===nu,normalMapTangentSpace:ht&&v.normalMapType===jc,metalnessMap:At,roughnessMap:Zt,anisotropy:Xt,anisotropyMap:it,clearcoat:F,clearcoatMap:L,clearcoatNormalMap:H,clearcoatRoughnessMap:W,dispersion:R,iridescence:Z,iridescenceMap:J,iridescenceThicknessMap:G,sheen:tt,sheenColorMap:X,sheenRoughnessMap:st,specularMap:j,specularColorMap:xt,specularIntensityMap:Tt,transmission:yt,transmissionMap:U,thicknessMap:ot,gradientMap:lt,opaque:v.transparent===!1&&v.blending===ts&&v.alphaToCoverage===!1,alphaMap:Mt,alphaTest:mt,alphaHash:ft,combine:v.combine,mapUv:Qt&&x(v.map.channel),aoMapUv:pt&&x(v.aoMap.channel),lightMapUv:at&&x(v.lightMap.channel),bumpMapUv:ut&&x(v.bumpMap.channel),normalMapUv:ht&&x(v.normalMap.channel),displacementMapUv:Et&&x(v.displacementMap.channel),emissiveMapUv:bt&&x(v.emissiveMap.channel),metalnessMapUv:At&&x(v.metalnessMap.channel),roughnessMapUv:Zt&&x(v.roughnessMap.channel),anisotropyMapUv:it&&x(v.anisotropyMap.channel),clearcoatMapUv:L&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:H&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:G&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:X&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:st&&x(v.sheenRoughnessMap.channel),specularMapUv:j&&x(v.specularMap.channel),specularColorMapUv:xt&&x(v.specularColorMap.channel),specularIntensityMapUv:Tt&&x(v.specularIntensityMap.channel),transmissionMapUv:U&&x(v.transmissionMap.channel),thicknessMapUv:ot&&x(v.thicknessMap.channel),alphaMapUv:Mt&&x(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ht||Xt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(Qt||Mt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Rt,skinning:P.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:gt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:Qt&&v.map.isVideoTexture===!0&&xe.getTransfer(v.map.colorSpace)===be,decodeVideoTextureEmissive:bt&&v.emissiveMap.isVideoTexture===!0&&xe.getTransfer(v.emissiveMap.colorSpace)===be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_e,flipSided:v.side===Ke,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:It&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&v.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function p(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)b.push(T),b.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(w(b,v),y(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function w(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function y(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let b=m[v.type],T;if(b){let C=ei[b];T=du.clone(C.uniforms)}else T=v.uniforms;return T}function E(v,b){let T;for(let C=0,P=h.length;C<P;C++){let D=h[C];if(D.cacheKey===b){T=D,++T.usedTimes;break}}return T===void 0&&(T=new cx(i,b,v,r),h.push(T)),T}function M(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function S(v){c.remove(v)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:S,programs:h,dispose:A}}function fx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||dx),n.length>1&&n.sort(d||zu),s.length>1&&s.sort(d||zu)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function px(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ou,i.set(n,[o])):s>=r.length?(o=new Ou,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function mx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Ct};break;case"SpotLight":e={position:new O,direction:new O,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function gx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xx=0;function vx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yx(i){let t=new mx,e=gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new ue,o=new ue;function a(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,w=0,y=0,_=0,E=0,M=0,S=0;l.sort(vx);for(let v=0,b=l.length;v<b;v++){let T=l[v],C=T.color,P=T.intensity,D=T.distance,N=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=C.r*P,u+=C.g*P,d+=C.b*P;else if(T.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(T.sh.coefficients[k],P);S++}else if(T.isDirectionalLight){let k=t.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let V=T.shadow,z=e.get(T);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=T.shadow.matrix,w++}n.directional[f]=k,f++}else if(T.isSpotLight){let k=t.get(T);k.position.setFromMatrixPosition(T.matrixWorld),k.color.copy(C).multiplyScalar(P),k.distance=D,k.coneCos=Math.cos(T.angle),k.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),k.decay=T.decay,n.spot[x]=k;let V=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,V.updateMatrices(T),T.castShadow&&M++),n.spotLightMatrix[x]=V.matrix,T.castShadow){let z=e.get(T);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=N,_++}x++}else if(T.isRectAreaLight){let k=t.get(T);k.color.copy(C).multiplyScalar(P),k.halfWidth.set(T.width*.5,0,0),k.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=k,g++}else if(T.isPointLight){let k=t.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),k.distance=T.distance,k.decay=T.decay,T.castShadow){let V=T.shadow,z=e.get(T);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=T.shadow.matrix,y++}n.point[m]=k,m++}else if(T.isHemisphereLight){let k=t.get(T);k.skyColor.copy(T.color).multiplyScalar(P),k.groundColor.copy(T.groundColor).multiplyScalar(P),n.hemi[p]=k,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==w||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+E-M,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=S,A.directionalLength=f,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=w,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=S,n.version=xx++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Hu(i){let t=new yx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function _x(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Hu(i),t.set(s,[a])):r>=o.length?(a=new Hu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mx=`uniform sampler2D shadow_pass;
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
}`;function wx(i,t,e){let n=new Vs,s=new _t,r=new _t,o=new Ee,a=new ya({depthPacking:eu}),c=new _a,l={},h=e.maxTextureSize,u={[di]:Ke,[Ke]:di,[_e]:_e},d=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:bx,fragmentShader:Mx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new te;m.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ft(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oc;let p=this.type;this.render=function(M,S,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let v=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),C=i.state;C.setBlending(vi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=p!==Qn&&this.type===Qn,D=p===Qn&&this.type!==Qn;for(let N=0,k=M.length;N<k;N++){let V=M[N],z=V.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let K=z.getFrameExtents();if(s.multiply(K),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,z.mapSize.y=r.y)),z.map===null||P===!0||D===!0){let dt=this.type!==Qn?{minFilter:gn,magFilter:gn}:{};z.map!==null&&z.map.dispose(),z.map=new Ln(s.x,s.y,dt),z.map.texture.name=V.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let ct=z.getViewportCount();for(let dt=0;dt<ct;dt++){let gt=z.getViewport(dt);o.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),C.viewport(o),z.updateMatrices(V,dt),n=z.getFrustum(),_(S,A,z.camera,V,this.type)}z.isPointLightShadow!==!0&&this.type===Qn&&w(z,A),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(v,b,T)};function w(M,S){let A=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ln(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,A,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,A,f,x,null)}function y(M,S,A,v){let b=null,T=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)b=T;else if(b=A.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let C=b.uuid,P=S.uuid,D=l[C];D===void 0&&(D={},l[C]=D);let N=D[P];N===void 0&&(N=b.clone(),D[P]=N,S.addEventListener("dispose",E)),b=N}if(b.visible=S.visible,b.wireframe=S.wireframe,v===Qn?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:u[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=i.properties.get(b);C.light=A}return b}function _(M,S,A,v,b){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===Qn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let P=t.update(M),D=M.material;if(Array.isArray(D)){let N=P.groups;for(let k=0,V=N.length;k<V;k++){let z=N[k],K=D[z.materialIndex];if(K&&K.visible){let ct=y(M,K,v,b);M.onBeforeShadow(i,M,S,A,P,ct,z),i.renderBufferDirect(A,null,P,ct,M,z),M.onAfterShadow(i,M,S,A,P,ct,z)}}}else if(D.visible){let N=y(M,D,v,b);M.onBeforeShadow(i,M,S,A,P,N,null),i.renderBufferDirect(A,null,P,N,M,null),M.onAfterShadow(i,M,S,A,P,N,null)}}let C=M.children;for(let P=0,D=C.length;P<D;P++)_(C[P],S,A,v,b)}function E(M){M.target.removeEventListener("dispose",E);for(let A in l){let v=l[A],b=M.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var Sx={[La]:Da,[Fa]:Na,[Ua]:Ba,[es]:ka,[Da]:La,[Na]:Fa,[Ba]:Ua,[ka]:es};function Ex(i,t){function e(){let U=!1,ot=new Ee,lt=null,Mt=new Ee(0,0,0,0);return{setMask:function(mt){lt!==mt&&!U&&(i.colorMask(mt,mt,mt,mt),lt=mt)},setLocked:function(mt){U=mt},setClear:function(mt,ft,It,Jt,ve){ve===!0&&(mt*=Jt,ft*=Jt,It*=Jt),ot.set(mt,ft,It,Jt),Mt.equals(ot)===!1&&(i.clearColor(mt,ft,It,Jt),Mt.copy(ot))},reset:function(){U=!1,lt=null,Mt.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,lt=null,Mt=null,mt=null;return{setReversed:function(ft){if(ot!==ft){let It=t.get("EXT_clip_control");ft?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),ot=ft;let Jt=mt;mt=null,this.setClear(Jt)}},getReversed:function(){return ot},setTest:function(ft){ft?q(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(ft){lt!==ft&&!U&&(i.depthMask(ft),lt=ft)},setFunc:function(ft){if(ot&&(ft=Sx[ft]),Mt!==ft){switch(ft){case La:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case Ua:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=ft}},setLocked:function(ft){U=ft},setClear:function(ft){mt!==ft&&(ot&&(ft=1-ft),i.clearDepth(ft),mt=ft)},reset:function(){U=!1,lt=null,Mt=null,mt=null,ot=!1}}}function s(){let U=!1,ot=null,lt=null,Mt=null,mt=null,ft=null,It=null,Jt=null,ve=null;return{setTest:function(le){U||(le?q(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(le){ot!==le&&!U&&(i.stencilMask(le),ot=le)},setFunc:function(le,Ve,We){(lt!==le||Mt!==Ve||mt!==We)&&(i.stencilFunc(le,Ve,We),lt=le,Mt=Ve,mt=We)},setOp:function(le,Ve,We){(ft!==le||It!==Ve||Jt!==We)&&(i.stencilOp(le,Ve,We),ft=le,It=Ve,Jt=We)},setLocked:function(le){U=le},setClear:function(le){ve!==le&&(i.clearStencil(le),ve=le)},reset:function(){U=!1,ot=null,lt=null,Mt=null,mt=null,ft=null,It=null,Jt=null,ve=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,w=null,y=null,_=null,E=null,M=null,S=new Ct(0,0,0),A=0,v=!1,b=null,T=null,C=null,P=null,D=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,V=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=V>=2);let K=null,ct={},dt=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),Vt=new Ee().fromArray(dt),qt=new Ee().fromArray(gt);function Wt(U,ot,lt,Mt){let mt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(U,ft),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<lt;It++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(ot+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return ft}let nt={};nt[i.TEXTURE_2D]=Wt(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=Wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=Wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=Wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(es),ut(!1),ht(zc),q(i.CULL_FACE),pt(vi);function q(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Rt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function kt(U,ot){return u[U]!==ot?(i.bindFramebuffer(U,ot),u[U]=ot,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ot),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Dt(U,ot){let lt=f,Mt=!1;if(U){lt=d.get(ot),lt===void 0&&(lt=[],d.set(ot,lt));let mt=U.textures;if(lt.length!==mt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,It=mt.length;ft<It;ft++)lt[ft]=i.COLOR_ATTACHMENT0+ft;lt.length=mt.length,Mt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(lt)}function Qt(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let pe={[Pi]:i.FUNC_ADD,[R0]:i.FUNC_SUBTRACT,[C0]:i.FUNC_REVERSE_SUBTRACT};pe[I0]=i.MIN,pe[P0]=i.MAX;let B={[L0]:i.ZERO,[D0]:i.ONE,[F0]:i.SRC_COLOR,[ta]:i.SRC_ALPHA,[O0]:i.SRC_ALPHA_SATURATE,[B0]:i.DST_COLOR,[k0]:i.DST_ALPHA,[U0]:i.ONE_MINUS_SRC_COLOR,[ea]:i.ONE_MINUS_SRC_ALPHA,[z0]:i.ONE_MINUS_DST_COLOR,[N0]:i.ONE_MINUS_DST_ALPHA,[H0]:i.CONSTANT_COLOR,[V0]:i.ONE_MINUS_CONSTANT_COLOR,[W0]:i.CONSTANT_ALPHA,[G0]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(U,ot,lt,Mt,mt,ft,It,Jt,ve,le){if(U===vi){x===!0&&(Rt(i.BLEND),x=!1);return}if(x===!1&&(q(i.BLEND),x=!0),U!==A0){if(U!==g||le!==v){if((p!==Pi||_!==Pi)&&(i.blendEquation(i.FUNC_ADD),p=Pi,_=Pi),le)switch(U){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,y=null,E=null,M=null,S.set(0,0,0),A=0,g=U,v=le}return}mt=mt||ot,ft=ft||lt,It=It||Mt,(ot!==p||mt!==_)&&(i.blendEquationSeparate(pe[ot],pe[mt]),p=ot,_=mt),(lt!==w||Mt!==y||ft!==E||It!==M)&&(i.blendFuncSeparate(B[lt],B[Mt],B[ft],B[It]),w=lt,y=Mt,E=ft,M=It),(Jt.equals(S)===!1||ve!==A)&&(i.blendColor(Jt.r,Jt.g,Jt.b,ve),S.copy(Jt),A=ve),g=U,v=!1}function at(U,ot){U.side===_e?Rt(i.CULL_FACE):q(i.CULL_FACE);let lt=U.side===Ke;ot&&(lt=!lt),ut(lt),U.blending===ts&&U.transparent===!1?pt(vi):pt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Mt=U.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),bt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function ht(U){U!==E0?(q(i.CULL_FACE),U!==T&&(U===zc?i.cullFace(i.BACK):U===T0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),T=U}function Et(U){U!==C&&(k&&i.lineWidth(U),C=U)}function bt(U,ot,lt){U?(q(i.POLYGON_OFFSET_FILL),(P!==ot||D!==lt)&&(i.polygonOffset(ot,lt),P=ot,D=lt)):Rt(i.POLYGON_OFFSET_FILL)}function At(U){U?q(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function Zt(U){U===void 0&&(U=i.TEXTURE0+N-1),K!==U&&(i.activeTexture(U),K=U)}function Xt(U,ot,lt){lt===void 0&&(K===null?lt=i.TEXTURE0+N-1:lt=K);let Mt=ct[lt];Mt===void 0&&(Mt={type:void 0,texture:void 0},ct[lt]=Mt),(Mt.type!==U||Mt.texture!==ot)&&(K!==lt&&(i.activeTexture(lt),K=lt),i.bindTexture(U,ot||nt[U]),Mt.type=U,Mt.texture=ot)}function F(){let U=ct[K];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function R(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function L(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(U){Vt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Vt.copy(U))}function st(U){qt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),qt.copy(U))}function j(U,ot){let lt=l.get(ot);lt===void 0&&(lt=new WeakMap,l.set(ot,lt));let Mt=lt.get(U);Mt===void 0&&(Mt=i.getUniformBlockIndex(ot,U.name),lt.set(U,Mt))}function xt(U,ot){let Mt=l.get(ot).get(U);c.get(ot)!==Mt&&(i.uniformBlockBinding(ot,Mt,U.__bindingPointIndex),c.set(ot,Mt))}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,ct={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,w=null,y=null,_=null,E=null,M=null,S=new Ct(0,0,0),A=0,v=!1,b=null,T=null,C=null,P=null,D=null,Vt.set(0,0,i.canvas.width,i.canvas.height),qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:Rt,bindFramebuffer:kt,drawBuffers:Dt,useProgram:Qt,setBlending:pt,setMaterial:at,setFlipSided:ut,setCullFace:ht,setLineWidth:Et,setPolygonOffset:bt,setScissorTest:At,activeTexture:Zt,bindTexture:Xt,unbindTexture:F,compressedTexImage2D:R,compressedTexImage3D:Z,texImage2D:J,texImage3D:G,updateUBOMapping:j,uniformBlockBinding:xt,texStorage2D:H,texStorage3D:W,texSubImage2D:tt,texSubImage3D:yt,compressedTexSubImage2D:it,compressedTexSubImage3D:L,scissor:X,viewport:st,reset:Tt}}function Tx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _t,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,R){return f?new OffscreenCanvas(F,R):Dr("canvas")}function x(F,R,Z){let tt=1,yt=Xt(F);if((yt.width>Z||yt.height>Z)&&(tt=Z/Math.max(yt.width,yt.height)),tt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let it=Math.floor(tt*yt.width),L=Math.floor(tt*yt.height);u===void 0&&(u=m(it,L));let H=R?m(it,L):u;return H.width=it,H.height=L,H.getContext("2d").drawImage(F,0,0,it,L),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+it+"x"+L+")."),H}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),F;return F}function g(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function w(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(F,R,Z,tt,yt=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let it=R;if(R===i.RED&&(Z===i.FLOAT&&(it=i.R32F),Z===i.HALF_FLOAT&&(it=i.R16F),Z===i.UNSIGNED_BYTE&&(it=i.R8)),R===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.R8UI),Z===i.UNSIGNED_SHORT&&(it=i.R16UI),Z===i.UNSIGNED_INT&&(it=i.R32UI),Z===i.BYTE&&(it=i.R8I),Z===i.SHORT&&(it=i.R16I),Z===i.INT&&(it=i.R32I)),R===i.RG&&(Z===i.FLOAT&&(it=i.RG32F),Z===i.HALF_FLOAT&&(it=i.RG16F),Z===i.UNSIGNED_BYTE&&(it=i.RG8)),R===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RG8UI),Z===i.UNSIGNED_SHORT&&(it=i.RG16UI),Z===i.UNSIGNED_INT&&(it=i.RG32UI),Z===i.BYTE&&(it=i.RG8I),Z===i.SHORT&&(it=i.RG16I),Z===i.INT&&(it=i.RG32I)),R===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Z===i.UNSIGNED_INT&&(it=i.RGB32UI),Z===i.BYTE&&(it=i.RGB8I),Z===i.SHORT&&(it=i.RGB16I),Z===i.INT&&(it=i.RGB32I)),R===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Z===i.UNSIGNED_INT&&(it=i.RGBA32UI),Z===i.BYTE&&(it=i.RGBA8I),Z===i.SHORT&&(it=i.RGBA16I),Z===i.INT&&(it=i.RGBA32I)),R===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),R===i.RGBA){let L=yt?Pr:xe.getTransfer(tt);Z===i.FLOAT&&(it=i.RGBA32F),Z===i.HALF_FLOAT&&(it=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(it=L===be?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(F,R){let Z;return F?R===null||R===ki||R===Js?Z=i.DEPTH24_STENCIL8:R===Gn?Z=i.DEPTH32F_STENCIL8:R===Zs&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ki||R===Js?Z=i.DEPTH_COMPONENT24:R===Gn?Z=i.DEPTH_COMPONENT32F:R===Zs&&(Z=i.DEPTH_COMPONENT16),Z}function E(F,R){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==gn&&F.minFilter!==sn?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function M(F){let R=F.target;R.removeEventListener("dispose",M),A(R),R.isVideoTexture&&h.delete(R)}function S(F){let R=F.target;R.removeEventListener("dispose",S),b(R)}function A(F){let R=n.get(F);if(R.__webglInit===void 0)return;let Z=F.source,tt=d.get(Z);if(tt){let yt=tt[R.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&v(F),Object.keys(tt).length===0&&d.delete(Z)}n.remove(F)}function v(F){let R=n.get(F);i.deleteTexture(R.__webglTexture);let Z=F.source,tt=d.get(Z);delete tt[R.__cacheKey],o.memory.textures--}function b(F){let R=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let yt=0;yt<R.__webglFramebuffer[tt].length;yt++)i.deleteFramebuffer(R.__webglFramebuffer[tt][yt]);else i.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)i.deleteFramebuffer(R.__webglFramebuffer[tt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Z=F.textures;for(let tt=0,yt=Z.length;tt<yt;tt++){let it=n.get(Z[tt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(Z[tt])}n.remove(F)}let T=0;function C(){T=0}function P(){let F=T;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),T+=1,F}function D(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function N(F,R){let Z=n.get(F);if(F.isVideoTexture&&At(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Z.__version!==F.version){let tt=F.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(Z,F,R);return}}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+R)}function k(F,R){let Z=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){nt(Z,F,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+R)}function V(F,R){let Z=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){nt(Z,F,R);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+R)}function z(F,R){let Z=n.get(F);if(F.version>0&&Z.__version!==F.version){q(Z,F,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+R)}let K={[ns]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},ct={[gn]:i.NEAREST,[Q0]:i.NEAREST_MIPMAP_NEAREST,[oo]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Va]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},dt={[iu]:i.NEVER,[cu]:i.ALWAYS,[su]:i.LESS,[Qc]:i.LEQUAL,[ru]:i.EQUAL,[lu]:i.GEQUAL,[ou]:i.GREATER,[au]:i.NOTEQUAL};function gt(F,R){if(R.type===Gn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===sn||R.magFilter===Va||R.magFilter===oo||R.magFilter===ti||R.minFilter===sn||R.minFilter===Va||R.minFilter===oo||R.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,K[R.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,K[R.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,K[R.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,ct[R.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,ct[R.minFilter]),R.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,dt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===gn||R.minFilter!==oo&&R.minFilter!==ti||R.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Vt(F,R){let Z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",M));let tt=R.source,yt=d.get(tt);yt===void 0&&(yt={},d.set(tt,yt));let it=D(R);if(it!==F.__cacheKey){yt[it]===void 0&&(yt[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),yt[it].usedTimes++;let L=yt[F.__cacheKey];L!==void 0&&(yt[F.__cacheKey].usedTimes--,L.usedTimes===0&&v(R)),F.__cacheKey=it,F.__webglTexture=yt[it].texture}return Z}function qt(F,R,Z){return Math.floor(Math.floor(F/Z)/R)}function Wt(F,R,Z,tt){let it=F.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,Z,tt,R.data);else{it.sort((G,X)=>G.start-X.start);let L=0;for(let G=1;G<it.length;G++){let X=it[L],st=it[G],j=X.start+X.count,xt=qt(st.start,R.width,4),Tt=qt(X.start,R.width,4);st.start<=j+1&&xt===Tt&&qt(st.start+st.count-1,R.width,4)===xt?X.count=Math.max(X.count,st.start+st.count-X.start):(++L,it[L]=st)}it.length=L+1;let H=i.getParameter(i.UNPACK_ROW_LENGTH),W=i.getParameter(i.UNPACK_SKIP_PIXELS),J=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let G=0,X=it.length;G<X;G++){let st=it[G],j=Math.floor(st.start/4),xt=Math.ceil(st.count/4),Tt=j%R.width,U=Math.floor(j/R.width),ot=xt,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Tt,U,ot,lt,Z,tt,R.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,H),i.pixelStorei(i.UNPACK_SKIP_PIXELS,W),i.pixelStorei(i.UNPACK_SKIP_ROWS,J)}}function nt(F,R,Z){let tt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(tt=i.TEXTURE_3D);let yt=Vt(F,R),it=R.source;e.bindTexture(tt,F.__webglTexture,i.TEXTURE0+Z);let L=n.get(it);if(it.version!==L.__version||yt===!0){e.activeTexture(i.TEXTURE0+Z);let H=xe.getPrimaries(xe.workingColorSpace),W=R.colorSpace===Fn?null:xe.getPrimaries(R.colorSpace),J=R.colorSpace===Fn||H===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let G=x(R.image,!1,s.maxTextureSize);G=Zt(R,G);let X=r.convert(R.format,R.colorSpace),st=r.convert(R.type),j=y(R.internalFormat,X,st,R.colorSpace,R.isVideoTexture);gt(tt,R);let xt,Tt=R.mipmaps,U=R.isVideoTexture!==!0,ot=L.__version===void 0||yt===!0,lt=it.dataReady,Mt=E(R,G);if(R.isDepthTexture)j=_(R.format===Ks,R.type),ot&&(U?e.texStorage2D(i.TEXTURE_2D,1,j,G.width,G.height):e.texImage2D(i.TEXTURE_2D,0,j,G.width,G.height,0,X,st,null));else if(R.isDataTexture)if(Tt.length>0){U&&ot&&e.texStorage2D(i.TEXTURE_2D,Mt,j,Tt[0].width,Tt[0].height);for(let mt=0,ft=Tt.length;mt<ft;mt++)xt=Tt[mt],U?lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,xt.width,xt.height,X,st,xt.data):e.texImage2D(i.TEXTURE_2D,mt,j,xt.width,xt.height,0,X,st,xt.data);R.generateMipmaps=!1}else U?(ot&&e.texStorage2D(i.TEXTURE_2D,Mt,j,G.width,G.height),lt&&Wt(R,G,X,st)):e.texImage2D(i.TEXTURE_2D,0,j,G.width,G.height,0,X,st,G.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){U&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,j,Tt[0].width,Tt[0].height,G.depth);for(let mt=0,ft=Tt.length;mt<ft;mt++)if(xt=Tt[mt],R.format!==xn)if(X!==null)if(U){if(lt)if(R.layerUpdates.size>0){let It=oh(xt.width,xt.height,R.format,R.type);for(let Jt of R.layerUpdates){let ve=xt.data.subarray(Jt*It/xt.data.BYTES_PER_ELEMENT,(Jt+1)*It/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Jt,xt.width,xt.height,1,X,ve)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,xt.width,xt.height,G.depth,X,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,j,xt.width,xt.height,G.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,xt.width,xt.height,G.depth,X,st,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,j,xt.width,xt.height,G.depth,0,X,st,xt.data)}else{U&&ot&&e.texStorage2D(i.TEXTURE_2D,Mt,j,Tt[0].width,Tt[0].height);for(let mt=0,ft=Tt.length;mt<ft;mt++)xt=Tt[mt],R.format!==xn?X!==null?U?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,xt.width,xt.height,X,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,j,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,xt.width,xt.height,X,st,xt.data):e.texImage2D(i.TEXTURE_2D,mt,j,xt.width,xt.height,0,X,st,xt.data)}else if(R.isDataArrayTexture)if(U){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,j,G.width,G.height,G.depth),lt)if(R.layerUpdates.size>0){let mt=oh(G.width,G.height,R.format,R.type);for(let ft of R.layerUpdates){let It=G.data.subarray(ft*mt/G.data.BYTES_PER_ELEMENT,(ft+1)*mt/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,G.width,G.height,1,X,st,It)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,X,st,G.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,G.width,G.height,G.depth,0,X,st,G.data);else if(R.isData3DTexture)U?(ot&&e.texStorage3D(i.TEXTURE_3D,Mt,j,G.width,G.height,G.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,X,st,G.data)):e.texImage3D(i.TEXTURE_3D,0,j,G.width,G.height,G.depth,0,X,st,G.data);else if(R.isFramebufferTexture){if(ot)if(U)e.texStorage2D(i.TEXTURE_2D,Mt,j,G.width,G.height);else{let mt=G.width,ft=G.height;for(let It=0;It<Mt;It++)e.texImage2D(i.TEXTURE_2D,It,j,mt,ft,0,X,st,null),mt>>=1,ft>>=1}}else if(Tt.length>0){if(U&&ot){let mt=Xt(Tt[0]);e.texStorage2D(i.TEXTURE_2D,Mt,j,mt.width,mt.height)}for(let mt=0,ft=Tt.length;mt<ft;mt++)xt=Tt[mt],U?lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,X,st,xt):e.texImage2D(i.TEXTURE_2D,mt,j,X,st,xt);R.generateMipmaps=!1}else if(U){if(ot){let mt=Xt(G);e.texStorage2D(i.TEXTURE_2D,Mt,j,mt.width,mt.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,X,st,G)}else e.texImage2D(i.TEXTURE_2D,0,j,X,st,G);g(R)&&p(tt),L.__version=it.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function q(F,R,Z){if(R.image.length!==6)return;let tt=Vt(F,R),yt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Z);let it=n.get(yt);if(yt.version!==it.__version||tt===!0){e.activeTexture(i.TEXTURE0+Z);let L=xe.getPrimaries(xe.workingColorSpace),H=R.colorSpace===Fn?null:xe.getPrimaries(R.colorSpace),W=R.colorSpace===Fn||L===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let J=R.isCompressedTexture||R.image[0].isCompressedTexture,G=R.image[0]&&R.image[0].isDataTexture,X=[];for(let ft=0;ft<6;ft++)!J&&!G?X[ft]=x(R.image[ft],!0,s.maxCubemapSize):X[ft]=G?R.image[ft].image:R.image[ft],X[ft]=Zt(R,X[ft]);let st=X[0],j=r.convert(R.format,R.colorSpace),xt=r.convert(R.type),Tt=y(R.internalFormat,j,xt,R.colorSpace),U=R.isVideoTexture!==!0,ot=it.__version===void 0||tt===!0,lt=yt.dataReady,Mt=E(R,st);gt(i.TEXTURE_CUBE_MAP,R);let mt;if(J){U&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Tt,st.width,st.height);for(let ft=0;ft<6;ft++){mt=X[ft].mipmaps;for(let It=0;It<mt.length;It++){let Jt=mt[It];R.format!==xn?j!==null?U?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It,0,0,Jt.width,Jt.height,j,Jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It,Tt,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It,0,0,Jt.width,Jt.height,j,xt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It,Tt,Jt.width,Jt.height,0,j,xt,Jt.data)}}}else{if(mt=R.mipmaps,U&&ot){mt.length>0&&Mt++;let ft=Xt(X[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Tt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(G){U?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,X[ft].width,X[ft].height,j,xt,X[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Tt,X[ft].width,X[ft].height,0,j,xt,X[ft].data);for(let It=0;It<mt.length;It++){let ve=mt[It].image[ft].image;U?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It+1,0,0,ve.width,ve.height,j,xt,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It+1,Tt,ve.width,ve.height,0,j,xt,ve.data)}}else{U?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,j,xt,X[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Tt,j,xt,X[ft]);for(let It=0;It<mt.length;It++){let Jt=mt[It];U?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It+1,0,0,j,xt,Jt.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It+1,Tt,j,xt,Jt.image[ft])}}}g(R)&&p(i.TEXTURE_CUBE_MAP),it.__version=yt.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Rt(F,R,Z,tt,yt,it){let L=r.convert(Z.format,Z.colorSpace),H=r.convert(Z.type),W=y(Z.internalFormat,L,H,Z.colorSpace),J=n.get(R),G=n.get(Z);if(G.__renderTarget=R,!J.__hasExternalTextures){let X=Math.max(1,R.width>>it),st=Math.max(1,R.height>>it);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,it,W,X,st,R.depth,0,L,H,null):e.texImage2D(yt,it,W,X,st,0,L,H,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),bt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,yt,G.__webglTexture,0,Et(R)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,yt,G.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(F,R,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,F),R.depthBuffer){let tt=R.depthTexture,yt=tt&&tt.isDepthTexture?tt.type:null,it=_(R.stencilBuffer,yt),L=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=Et(R);bt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H,it,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,H,it,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,it,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,F)}else{let tt=R.textures;for(let yt=0;yt<tt.length;yt++){let it=tt[yt],L=r.convert(it.format,it.colorSpace),H=r.convert(it.type),W=y(it.internalFormat,L,H,it.colorSpace),J=Et(R);Z&&bt(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,W,R.width,R.height):bt(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,W,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,W,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(F,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(R.depthTexture);tt.__renderTarget=R,(!tt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),N(R.depthTexture,0);let yt=tt.__webglTexture,it=Et(R);if(R.depthTexture.format===ks)bt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0);else if(R.depthTexture.format===Ks)bt(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Qt(F){let R=n.get(F),Z=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){let tt=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),tt){let yt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,tt.removeEventListener("dispose",yt)};tt.addEventListener("dispose",yt),R.__depthDisposeCallback=yt}R.__boundDepthTexture=tt}if(F.depthTexture&&!R.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let tt=F.texture.mipmaps;tt&&tt.length>0?Dt(R.__webglFramebuffer[0],F):Dt(R.__webglFramebuffer,F)}else if(Z){R.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[tt]),R.__webglDepthbuffer[tt]===void 0)R.__webglDepthbuffer[tt]=i.createRenderbuffer(),kt(R.__webglDepthbuffer[tt],F,!1);else{let yt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=R.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,it)}}else{let tt=F.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),kt(R.__webglDepthbuffer,F,!1);else{let yt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,it)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(F,R,Z){let tt=n.get(F);R!==void 0&&Rt(tt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Qt(F)}function B(F){let R=F.texture,Z=n.get(F),tt=n.get(R);F.addEventListener("dispose",S);let yt=F.textures,it=F.isWebGLCubeRenderTarget===!0,L=yt.length>1;if(L||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=R.version,o.memory.textures++),it){Z.__webglFramebuffer=[];for(let H=0;H<6;H++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[H]=[];for(let W=0;W<R.mipmaps.length;W++)Z.__webglFramebuffer[H][W]=i.createFramebuffer()}else Z.__webglFramebuffer[H]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let H=0;H<R.mipmaps.length;H++)Z.__webglFramebuffer[H]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(L)for(let H=0,W=yt.length;H<W;H++){let J=n.get(yt[H]);J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&bt(F)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let H=0;H<yt.length;H++){let W=yt[H];Z.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[H]);let J=r.convert(W.format,W.colorSpace),G=r.convert(W.type),X=y(W.internalFormat,J,G,W.colorSpace,F.isXRRenderTarget===!0),st=Et(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,X,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,Z.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(Z.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),gt(i.TEXTURE_CUBE_MAP,R);for(let H=0;H<6;H++)if(R.mipmaps&&R.mipmaps.length>0)for(let W=0;W<R.mipmaps.length;W++)Rt(Z.__webglFramebuffer[H][W],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,W);else Rt(Z.__webglFramebuffer[H],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);g(R)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(L){for(let H=0,W=yt.length;H<W;H++){let J=yt[H],G=n.get(J),X=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(X=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,G.__webglTexture),gt(X,J),Rt(Z.__webglFramebuffer,F,J,i.COLOR_ATTACHMENT0+H,X,0),g(J)&&p(X)}e.unbindTexture()}else{let H=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(H=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,tt.__webglTexture),gt(H,R),R.mipmaps&&R.mipmaps.length>0)for(let W=0;W<R.mipmaps.length;W++)Rt(Z.__webglFramebuffer[W],F,R,i.COLOR_ATTACHMENT0,H,W);else Rt(Z.__webglFramebuffer,F,R,i.COLOR_ATTACHMENT0,H,0);g(R)&&p(H),e.unbindTexture()}F.depthBuffer&&Qt(F)}function pt(F){let R=F.textures;for(let Z=0,tt=R.length;Z<tt;Z++){let yt=R[Z];if(g(yt)){let it=w(F),L=n.get(yt).__webglTexture;e.bindTexture(it,L),p(it),e.unbindTexture()}}}let at=[],ut=[];function ht(F){if(F.samples>0){if(bt(F)===!1){let R=F.textures,Z=F.width,tt=F.height,yt=i.COLOR_BUFFER_BIT,it=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=n.get(F),H=R.length>1;if(H)for(let J=0;J<R.length;J++)e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,L.__webglMultisampledFramebuffer);let W=F.texture.mipmaps;W&&W.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglFramebuffer);for(let J=0;J<R.length;J++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,L.__webglColorRenderbuffer[J]);let G=n.get(R[J]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,Z,tt,0,0,Z,tt,yt,i.NEAREST),c===!0&&(at.length=0,ut.length=0,at.push(i.COLOR_ATTACHMENT0+J),F.depthBuffer&&F.resolveDepthBuffer===!1&&(at.push(it),ut.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let J=0;J<R.length;J++){e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,L.__webglColorRenderbuffer[J]);let G=n.get(R[J]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let R=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Et(F){return Math.min(s.maxSamples,F.samples)}function bt(F){let R=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function At(F){let R=o.render.frame;h.get(F)!==R&&(h.set(F,R),F.update())}function Zt(F,R){let Z=F.colorSpace,tt=F.format,yt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Z!==is&&Z!==Fn&&(xe.getTransfer(Z)===be?(tt!==xn||yt!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),R}function Xt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=N,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=z,this.rebindTextures=pe,this.setupRenderTarget=B,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=bt}function Ax(i,t){function e(n,s=Fn){let r,o=xe.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xc)return i.BYTE;if(n===qc)return i.SHORT;if(n===Zs)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===$s)return i.HALF_FLOAT;if(n===$c)return i.ALPHA;if(n===Jc)return i.RGB;if(n===xn)return i.RGBA;if(n===ks)return i.DEPTH_COMPONENT;if(n===Ks)return i.DEPTH_STENCIL;if(n===qa)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===Kc)return i.RG;if(n===Za)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===ao||n===lo||n===co||n===ho)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===Ka||n===ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===el)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===vl||n===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xl)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===bl||n===Ml||n===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cx=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oe({vertexShader:Rx,fragmentShader:Cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ft(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new yh,p={},w=e.getContextAttributes(),y=null,_=null,E=[],M=[],S=new _t,A=null,v=new Ge;v.viewport=new Ee;let b=new Ge;b.viewport=new Ee;let T=[v,b],C=new Ia,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let q=E[nt];return q===void 0&&(q=new Os,E[nt]=q),q.getTargetRaySpace()},this.getControllerGrip=function(nt){let q=E[nt];return q===void 0&&(q=new Os,E[nt]=q),q.getGripSpace()},this.getHand=function(nt){let q=E[nt];return q===void 0&&(q=new Os,E[nt]=q),q.getHandSpace()};function N(nt){let q=M.indexOf(nt.inputSource);if(q===-1)return;let Rt=E[q];Rt!==void 0&&(Rt.update(nt.inputSource,nt.frame,l||o),Rt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",V);for(let nt=0;nt<E.length;nt++){let q=M[nt];q!==null&&(M[nt]=null,E[nt].disconnect(q))}P=null,D=null,g.reset();for(let nt in p)delete p[nt];t.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",V),w.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,kt=null,Dt=null;w.depth&&(Dt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=w.stencil?Ks:ks,kt=w.stencil?Js:ki);let Qt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ln(d.textureWidth,d.textureHeight,{format:xn,type:Wn,depthTexture:new Hr(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Rt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ln(f.framebufferWidth,f.framebufferHeight,{format:xn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(nt){for(let q=0;q<nt.removed.length;q++){let Rt=nt.removed[q],kt=M.indexOf(Rt);kt>=0&&(M[kt]=null,E[kt].disconnect(Rt))}for(let q=0;q<nt.added.length;q++){let Rt=nt.added[q],kt=M.indexOf(Rt);if(kt===-1){for(let Qt=0;Qt<E.length;Qt++)if(Qt>=M.length){M.push(Rt),kt=Qt;break}else if(M[Qt]===null){M[Qt]=Rt,kt=Qt;break}if(kt===-1)break}let Dt=E[kt];Dt&&Dt.connect(Rt)}}let z=new O,K=new O;function ct(nt,q,Rt){z.setFromMatrixPosition(q.matrixWorld),K.setFromMatrixPosition(Rt.matrixWorld);let kt=z.distanceTo(K),Dt=q.projectionMatrix.elements,Qt=Rt.projectionMatrix.elements,pe=Dt[14]/(Dt[10]-1),B=Dt[14]/(Dt[10]+1),pt=(Dt[9]+1)/Dt[5],at=(Dt[9]-1)/Dt[5],ut=(Dt[8]-1)/Dt[0],ht=(Qt[8]+1)/Qt[0],Et=pe*ut,bt=pe*ht,At=kt/(-ut+ht),Zt=At*-ut;if(q.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Zt),nt.translateZ(At),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Dt[10]===-1)nt.projectionMatrix.copy(q.projectionMatrix),nt.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Xt=pe+At,F=B+At,R=Et-Zt,Z=bt+(kt-Zt),tt=pt*B/F*Xt,yt=at*B/F*Xt;nt.projectionMatrix.makePerspective(R,Z,tt,yt,Xt,F),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function dt(nt,q){q===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(q.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let q=nt.near,Rt=nt.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),C.near=b.near=v.near=q,C.far=b.far=v.far=Rt,(P!==C.near||D!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,D=C.far),C.layers.mask=nt.layers.mask|6,v.layers.mask=C.layers.mask&3,b.layers.mask=C.layers.mask&5;let kt=nt.parent,Dt=C.cameras;dt(C,kt);for(let Qt=0;Qt<Dt.length;Qt++)dt(Dt[Qt],kt);Dt.length===2?ct(C,v,b):C.projectionMatrix.copy(v.projectionMatrix),gt(nt,C,kt)};function gt(nt,q,Rt){Rt===null?nt.matrix.copy(q.matrixWorld):(nt.matrix.copy(Rt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(q.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(q.projectionMatrix),nt.projectionMatrixInverse.copy(q.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=sa*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(nt){c=nt,d!==null&&(d.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(nt){return p[nt]};let Vt=null;function qt(nt,q){if(h=q.getViewerPose(l||o),m=q,h!==null){let Rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let kt=!1;Rt.length!==C.cameras.length&&(C.cameras.length=0,kt=!0);for(let B=0;B<Rt.length;B++){let pt=Rt[B],at=null;if(f!==null)at=f.getViewport(pt);else{let ht=u.getViewSubImage(d,pt);at=ht.viewport,B===0&&(t.setRenderTargetTextures(_,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(_))}let ut=T[B];ut===void 0&&(ut=new Ge,ut.layers.enable(B),ut.viewport=new Ee,T[B]=ut),ut.matrix.fromArray(pt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(pt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(at.x,at.y,at.width,at.height),B===0&&(C.matrix.copy(ut.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),kt===!0&&C.cameras.push(ut)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let B=u.getDepthInformation(Rt[0]);B&&B.isValid&&B.texture&&g.init(B,s.renderState)}if(Dt&&Dt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let B=0;B<Rt.length;B++){let pt=Rt[B].camera;if(pt){let at=p[pt];at||(at=new Vr,p[pt]=at);let ut=u.getCameraImage(pt);at.sourceTexture=ut}}}}for(let Rt=0;Rt<E.length;Rt++){let kt=M[Rt],Dt=E[Rt];kt!==null&&Dt!==void 0&&Dt.update(kt,q,l||o)}Vt&&Vt(nt,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),m=null}let Wt=new Vu;Wt.setAnimationLoop(qt),this.setAnimationLoop=function(nt){Vt=nt},this.dispose=function(){}}},ms=new un,Ix=new ue;function Px(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,nh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,w,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ke&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ke&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=t.get(p),y=w.envMap,_=w.envMapRotation;y&&(g.envMap.value=y,ms.copy(_),ms.x*=-1,ms.y*=-1,ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),g.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(ms)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,w,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,y){let _=y.program;n.uniformBlockBinding(w,_)}function l(w,y){let _=s[w.id];_===void 0&&(m(w),_=h(w),s[w.id]=_,w.addEventListener("dispose",g));let E=y.program;n.updateUBOMapping(w,E);let M=t.render.frame;r[w.id]!==M&&(d(w),r[w.id]=M)}function h(w){let y=u();w.__bindingPointIndex=y;let _=i.createBuffer(),E=w.__size,M=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let y=s[w.id],_=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,S=_.length;M<S;M++){let A=Array.isArray(_[M])?_[M]:[_[M]];for(let v=0,b=A.length;v<b;v++){let T=A[v];if(f(T,M,v,E)===!0){let C=T.__offset,P=Array.isArray(T.value)?T.value:[T.value],D=0;for(let N=0;N<P.length;N++){let k=P[N],V=x(k);typeof k=="number"||typeof k=="boolean"?(T.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,C+D,T.__data)):k.isMatrix3?(T.__data[0]=k.elements[0],T.__data[1]=k.elements[1],T.__data[2]=k.elements[2],T.__data[3]=0,T.__data[4]=k.elements[3],T.__data[5]=k.elements[4],T.__data[6]=k.elements[5],T.__data[7]=0,T.__data[8]=k.elements[6],T.__data[9]=k.elements[7],T.__data[10]=k.elements[8],T.__data[11]=0):(k.toArray(T.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,y,_,E){let M=w.value,S=y+"_"+_;if(E[S]===void 0)return typeof M=="number"||typeof M=="boolean"?E[S]=M:E[S]=M.clone(),!0;{let A=E[S];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return E[S]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function m(w){let y=w.uniforms,_=0,E=16;for(let S=0,A=y.length;S<A;S++){let v=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,T=v.length;b<T;b++){let C=v[b],P=Array.isArray(C.value)?C.value:[C.value];for(let D=0,N=P.length;D<N;D++){let k=P[D],V=x(k),z=_%E,K=z%V.boundary,ct=z+K;_+=K,ct!==0&&E-ct<V.storage&&(_+=E-ct),C.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=V.storage}}}let M=_%E;return M>0&&(_+=E-M),w.__size=_,w.__cache={},this}function x(w){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function g(w){let y=w.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Al=class{constructor(t={}){let{canvas:e=hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,w=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=nn;let M=0,S=0,A=null,v=-1,b=null,T=new Ee,C=new Ee,P=null,D=new Ct(0),N=0,k=e.width,V=e.height,z=1,K=null,ct=null,dt=new Ee(0,0,k,V),gt=new Ee(0,0,k,V),Vt=!1,qt=new Vs,Wt=!1,nt=!1,q=new ue,Rt=new O,kt=new Ee,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function pe(){return A===null?z:1}let B=n;function pt(I,Y){return e.getContext(I,Y)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),B===null){let Y="webgl2";if(B=pt(Y,I),B===null)throw pt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let at,ut,ht,Et,bt,At,Zt,Xt,F,R,Z,tt,yt,it,L,H,W,J,G,X,st,j,xt,Tt;function U(){at=new Jg(B),at.init(),j=new Ax(B,at),ut=new Wg(B,at,t,j),ht=new Ex(B,at),ut.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),Et=new Qg(B),bt=new fx,At=new Tx(B,at,ht,bt,ut,j,Et),Zt=new Xg(_),Xt=new $g(_),F=new rp(B),xt=new Hg(B,F),R=new Kg(B,F,Et,xt),Z=new e1(B,R,F,Et),G=new t1(B,ut,At),H=new Gg(bt),tt=new ux(_,Zt,Xt,at,ut,xt,H),yt=new Px(_,bt),it=new px,L=new _x(at),J=new Og(_,Zt,Xt,ht,Z,f,c),W=new wx(_,Z,ut),Tt=new Lx(B,Et,ut,ht),X=new Vg(B,at,Et),st=new jg(B,at,Et),Et.programs=tt.programs,_.capabilities=ut,_.extensions=at,_.properties=bt,_.renderLists=it,_.shadowMap=W,_.state=ht,_.info=Et}U();let ot=new _h(_,B);this.xr=ot,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let I=at.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=at.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(I){I!==void 0&&(z=I,this.setSize(k,V,!1))},this.getSize=function(I){return I.set(k,V)},this.setSize=function(I,Y,Q=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=I,V=Y,e.width=Math.floor(I*z),e.height=Math.floor(Y*z),Q===!0&&(e.style.width=I+"px",e.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(k*z,V*z).floor()},this.setDrawingBufferSize=function(I,Y,Q){k=I,V=Y,z=Q,e.width=Math.floor(I*Q),e.height=Math.floor(Y*Q),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(dt)},this.setViewport=function(I,Y,Q,et){I.isVector4?dt.set(I.x,I.y,I.z,I.w):dt.set(I,Y,Q,et),ht.viewport(T.copy(dt).multiplyScalar(z).round())},this.getScissor=function(I){return I.copy(gt)},this.setScissor=function(I,Y,Q,et){I.isVector4?gt.set(I.x,I.y,I.z,I.w):gt.set(I,Y,Q,et),ht.scissor(C.copy(gt).multiplyScalar(z).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(I){ht.setScissorTest(Vt=I)},this.setOpaqueSort=function(I){K=I},this.setTransparentSort=function(I){ct=I},this.getClearColor=function(I){return I.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,Q=!0){let et=0;if(I){let $=!1;if(A!==null){let St=A.texture.format;$=St===$a||St===Za||St===Ya}if($){let St=A.texture.type,Lt=St===Wn||St===ki||St===Zs||St===Js||St===Ga||St===Xa,Ht=J.getClearColor(),Ut=J.getClearAlpha(),$t=Ht.r,Kt=Ht.g,Gt=Ht.b;Lt?(m[0]=$t,m[1]=Kt,m[2]=Gt,m[3]=Ut,B.clearBufferuiv(B.COLOR,0,m)):(x[0]=$t,x[1]=Kt,x[2]=Gt,x[3]=Ut,B.clearBufferiv(B.COLOR,0,x))}else et|=B.COLOR_BUFFER_BIT}Y&&(et|=B.DEPTH_BUFFER_BIT),Q&&(et|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),J.dispose(),it.dispose(),L.dispose(),bt.dispose(),Zt.dispose(),Xt.dispose(),Z.dispose(),xt.dispose(),Tt.dispose(),tt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",We),ot.removeEventListener("sessionend",oi),qi.stop()};function lt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let I=Et.autoReset,Y=W.enabled,Q=W.autoUpdate,et=W.needsUpdate,$=W.type;U(),Et.autoReset=I,W.enabled=Y,W.autoUpdate=Q,W.needsUpdate=et,W.type=$}function mt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ft(I){let Y=I.target;Y.removeEventListener("dispose",ft),It(Y)}function It(I){Jt(I),bt.remove(I)}function Jt(I){let Y=bt.get(I).programs;Y!==void 0&&(Y.forEach(function(Q){tt.releaseProgram(Q)}),I.isShaderMaterial&&tt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,Q,et,$,St){Y===null&&(Y=Dt);let Lt=$.isMesh&&$.matrixWorld.determinant()<0,Ht=Vf(I,Y,Q,et,$);ht.setMaterial(et,Lt);let Ut=Q.index,$t=1;if(et.wireframe===!0){if(Ut=R.getWireframeAttribute(Q),Ut===void 0)return;$t=2}let Kt=Q.drawRange,Gt=Q.attributes.position,ce=Kt.start*$t,Me=(Kt.start+Kt.count)*$t;St!==null&&(ce=Math.max(ce,St.start*$t),Me=Math.min(Me,(St.start+St.count)*$t)),Ut!==null?(ce=Math.max(ce,0),Me=Math.min(Me,Ut.count)):Gt!=null&&(ce=Math.max(ce,0),Me=Math.min(Me,Gt.count));let Fe=Me-ce;if(Fe<0||Fe===1/0)return;xt.setup($,et,Ht,Q,Ut);let Ae,Se=X;if(Ut!==null&&(Ae=F.get(Ut),Se=st,Se.setIndex(Ae)),$.isMesh)et.wireframe===!0?(ht.setLineWidth(et.wireframeLinewidth*pe()),Se.setMode(B.LINES)):Se.setMode(B.TRIANGLES);else if($.isLine){let Yt=et.linewidth;Yt===void 0&&(Yt=1),ht.setLineWidth(Yt*pe()),$.isLineSegments?Se.setMode(B.LINES):$.isLineLoop?Se.setMode(B.LINE_LOOP):Se.setMode(B.LINE_STRIP)}else $.isPoints?Se.setMode(B.POINTS):$.isSprite&&Se.setMode(B.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))Se.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Yt=$._multiDrawStarts,Pe=$._multiDrawCounts,ye=$._multiDrawCount,Mn=Ut?F.get(Ut).bytesPerElement:1,bs=bt.get(et).currentProgram.getUniforms();for(let wn=0;wn<ye;wn++)bs.setValue(B,"_gl_DrawID",wn),Se.render(Yt[wn]/Mn,Pe[wn])}else if($.isInstancedMesh)Se.renderInstances(ce,Fe,$.count);else if(Q.isInstancedBufferGeometry){let Yt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Pe=Math.min(Q.instanceCount,Yt);Se.renderInstances(ce,Fe,Pe)}else Se.render(ce,Fe)};function ve(I,Y,Q){I.transparent===!0&&I.side===_e&&I.forceSinglePass===!1?(I.side=Ke,I.needsUpdate=!0,To(I,Y,Q),I.side=di,I.needsUpdate=!0,To(I,Y,Q),I.side=_e):To(I,Y,Q)}this.compile=function(I,Y,Q=null){Q===null&&(Q=I),p=L.get(Q),p.init(Y),y.push(p),Q.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),I!==Q&&I.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let et=new Set;return I.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let St=$.material;if(St)if(Array.isArray(St))for(let Lt=0;Lt<St.length;Lt++){let Ht=St[Lt];ve(Ht,Q,$),et.add(Ht)}else ve(St,Q,$),et.add(St)}),p=y.pop(),et},this.compileAsync=function(I,Y,Q=null){let et=this.compile(I,Y,Q);return new Promise($=>{function St(){if(et.forEach(function(Lt){bt.get(Lt).currentProgram.isReady()&&et.delete(Lt)}),et.size===0){$(I);return}setTimeout(St,10)}at.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let le=null;function Ve(I){le&&le(I)}function We(){qi.stop()}function oi(){qi.start()}let qi=new Vu;qi.setAnimationLoop(Ve),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(I){le=I,ot.setAnimationLoop(I),I===null?qi.stop():qi.start()},ot.addEventListener("sessionstart",We),ot.addEventListener("sessionend",oi),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(Y),Y=ot.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,Y,A),p=L.get(I,y.length),p.init(Y),y.push(p),q.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),qt.setFromProjectionMatrix(q,Hn,Y.reversedDepth),nt=this.localClippingEnabled,Wt=H.init(this.clippingPlanes,nt),g=it.get(I,w.length),g.init(),w.push(g),ot.enabled===!0&&ot.isPresenting===!0){let St=_.xr.getDepthSensingMesh();St!==null&&Kl(St,Y,-1/0,_.sortObjects)}Kl(I,Y,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(K,ct),Qt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Qt&&J.addToRenderList(g,I),this.info.render.frame++,Wt===!0&&H.beginShadows();let Q=p.state.shadowsArray;W.render(Q,I,Y),Wt===!0&&H.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=g.opaque,$=g.transmissive;if(p.setupLights(),Y.isArrayCamera){let St=Y.cameras;if($.length>0)for(let Lt=0,Ht=St.length;Lt<Ht;Lt++){let Ut=St[Lt];Gh(et,$,I,Ut)}Qt&&J.render(I);for(let Lt=0,Ht=St.length;Lt<Ht;Lt++){let Ut=St[Lt];Wh(g,I,Ut,Ut.viewport)}}else $.length>0&&Gh(et,$,I,Y),Qt&&J.render(I),Wh(g,I,Y);A!==null&&S===0&&(At.updateMultisampleRenderTarget(A),At.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(_,I,Y),xt.resetDefaultState(),v=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],Wt===!0&&H.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Kl(I,Y,Q,et){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||qt.intersectsSprite(I)){et&&kt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(q);let Lt=Z.update(I),Ht=I.material;Ht.visible&&g.push(I,Lt,Ht,Q,kt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||qt.intersectsObject(I))){let Lt=Z.update(I),Ht=I.material;if(et&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),kt.copy(I.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),kt.copy(Lt.boundingSphere.center)),kt.applyMatrix4(I.matrixWorld).applyMatrix4(q)),Array.isArray(Ht)){let Ut=Lt.groups;for(let $t=0,Kt=Ut.length;$t<Kt;$t++){let Gt=Ut[$t],ce=Ht[Gt.materialIndex];ce&&ce.visible&&g.push(I,Lt,ce,Q,kt.z,Gt)}}else Ht.visible&&g.push(I,Lt,Ht,Q,kt.z,null)}}let St=I.children;for(let Lt=0,Ht=St.length;Lt<Ht;Lt++)Kl(St[Lt],Y,Q,et)}function Wh(I,Y,Q,et){let $=I.opaque,St=I.transmissive,Lt=I.transparent;p.setupLightsView(Q),Wt===!0&&H.setGlobalState(_.clippingPlanes,Q),et&&ht.viewport(T.copy(et)),$.length>0&&Eo($,Y,Q),St.length>0&&Eo(St,Y,Q),Lt.length>0&&Eo(Lt,Y,Q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Gh(I,Y,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new Ln(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?$s:Wn,minFilter:ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let St=p.state.transmissionRenderTarget[et.id],Lt=et.viewport||T;St.setSize(Lt.z*_.transmissionResolutionScale,Lt.w*_.transmissionResolutionScale);let Ht=_.getRenderTarget(),Ut=_.getActiveCubeFace(),$t=_.getActiveMipmapLevel();_.setRenderTarget(St),_.getClearColor(D),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),Qt&&J.render(Q);let Kt=_.toneMapping;_.toneMapping=yi;let Gt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),Wt===!0&&H.setGlobalState(_.clippingPlanes,et),Eo(I,Q,et),At.updateMultisampleRenderTarget(St),At.updateRenderTargetMipmap(St),at.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Me=0,Fe=Y.length;Me<Fe;Me++){let Ae=Y[Me],Se=Ae.object,Yt=Ae.geometry,Pe=Ae.material,ye=Ae.group;if(Pe.side===_e&&Se.layers.test(et.layers)){let Mn=Pe.side;Pe.side=Ke,Pe.needsUpdate=!0,Xh(Se,Q,et,Yt,Pe,ye),Pe.side=Mn,Pe.needsUpdate=!0,ce=!0}}ce===!0&&(At.updateMultisampleRenderTarget(St),At.updateRenderTargetMipmap(St))}_.setRenderTarget(Ht,Ut,$t),_.setClearColor(D,N),Gt!==void 0&&(et.viewport=Gt),_.toneMapping=Kt}function Eo(I,Y,Q){let et=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,St=I.length;$<St;$++){let Lt=I[$],Ht=Lt.object,Ut=Lt.geometry,$t=Lt.group,Kt=Lt.material;Kt.allowOverride===!0&&et!==null&&(Kt=et),Ht.layers.test(Q.layers)&&Xh(Ht,Y,Q,Ut,Kt,$t)}}function Xh(I,Y,Q,et,$,St){I.onBeforeRender(_,Y,Q,et,$,St),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),$.onBeforeRender(_,Y,Q,et,I,St),$.transparent===!0&&$.side===_e&&$.forceSinglePass===!1?($.side=Ke,$.needsUpdate=!0,_.renderBufferDirect(Q,Y,et,$,I,St),$.side=di,$.needsUpdate=!0,_.renderBufferDirect(Q,Y,et,$,I,St),$.side=_e):_.renderBufferDirect(Q,Y,et,$,I,St),I.onAfterRender(_,Y,Q,et,$,St)}function To(I,Y,Q){Y.isScene!==!0&&(Y=Dt);let et=bt.get(I),$=p.state.lights,St=p.state.shadowsArray,Lt=$.state.version,Ht=tt.getParameters(I,$.state,St,Y,Q),Ut=tt.getProgramCacheKey(Ht),$t=et.programs;et.environment=I.isMeshStandardMaterial?Y.environment:null,et.fog=Y.fog,et.envMap=(I.isMeshStandardMaterial?Xt:Zt).get(I.envMap||et.environment),et.envMapRotation=et.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,$t===void 0&&(I.addEventListener("dispose",ft),$t=new Map,et.programs=$t);let Kt=$t.get(Ut);if(Kt!==void 0){if(et.currentProgram===Kt&&et.lightsStateVersion===Lt)return Yh(I,Ht),Kt}else Ht.uniforms=tt.getUniforms(I),I.onBeforeCompile(Ht,_),Kt=tt.acquireProgram(Ht,Ut),$t.set(Ut,Kt),et.uniforms=Ht.uniforms;let Gt=et.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Gt.clippingPlanes=H.uniform),Yh(I,Ht),et.needsLights=Gf(I),et.lightsStateVersion=Lt,et.needsLights&&(Gt.ambientLightColor.value=$.state.ambient,Gt.lightProbe.value=$.state.probe,Gt.directionalLights.value=$.state.directional,Gt.directionalLightShadows.value=$.state.directionalShadow,Gt.spotLights.value=$.state.spot,Gt.spotLightShadows.value=$.state.spotShadow,Gt.rectAreaLights.value=$.state.rectArea,Gt.ltc_1.value=$.state.rectAreaLTC1,Gt.ltc_2.value=$.state.rectAreaLTC2,Gt.pointLights.value=$.state.point,Gt.pointLightShadows.value=$.state.pointShadow,Gt.hemisphereLights.value=$.state.hemi,Gt.directionalShadowMap.value=$.state.directionalShadowMap,Gt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Gt.spotShadowMap.value=$.state.spotShadowMap,Gt.spotLightMatrix.value=$.state.spotLightMatrix,Gt.spotLightMap.value=$.state.spotLightMap,Gt.pointShadowMap.value=$.state.pointShadowMap,Gt.pointShadowMatrix.value=$.state.pointShadowMatrix),et.currentProgram=Kt,et.uniformsList=null,Kt}function qh(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=er.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function Yh(I,Y){let Q=bt.get(I);Q.outputColorSpace=Y.outputColorSpace,Q.batching=Y.batching,Q.batchingColor=Y.batchingColor,Q.instancing=Y.instancing,Q.instancingColor=Y.instancingColor,Q.instancingMorph=Y.instancingMorph,Q.skinning=Y.skinning,Q.morphTargets=Y.morphTargets,Q.morphNormals=Y.morphNormals,Q.morphColors=Y.morphColors,Q.morphTargetsCount=Y.morphTargetsCount,Q.numClippingPlanes=Y.numClippingPlanes,Q.numIntersection=Y.numClipIntersection,Q.vertexAlphas=Y.vertexAlphas,Q.vertexTangents=Y.vertexTangents,Q.toneMapping=Y.toneMapping}function Vf(I,Y,Q,et,$){Y.isScene!==!0&&(Y=Dt),At.resetTextureUnits();let St=Y.fog,Lt=et.isMeshStandardMaterial?Y.environment:null,Ht=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:is,Ut=(et.isMeshStandardMaterial?Xt:Zt).get(et.envMap||Lt),$t=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Kt=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Gt=!!Q.morphAttributes.position,ce=!!Q.morphAttributes.normal,Me=!!Q.morphAttributes.color,Fe=yi;et.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=_.toneMapping);let Ae=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Se=Ae!==void 0?Ae.length:0,Yt=bt.get(et),Pe=p.state.lights;if(Wt===!0&&(nt===!0||I!==b)){let cn=I===b&&et.id===v;H.setState(et,I,cn)}let ye=!1;et.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Pe.state.version||Yt.outputColorSpace!==Ht||$.isBatchedMesh&&Yt.batching===!1||!$.isBatchedMesh&&Yt.batching===!0||$.isBatchedMesh&&Yt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Yt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Yt.instancing===!1||!$.isInstancedMesh&&Yt.instancing===!0||$.isSkinnedMesh&&Yt.skinning===!1||!$.isSkinnedMesh&&Yt.skinning===!0||$.isInstancedMesh&&Yt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Yt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Yt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Yt.instancingMorph===!1&&$.morphTexture!==null||Yt.envMap!==Ut||et.fog===!0&&Yt.fog!==St||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==H.numPlanes||Yt.numIntersection!==H.numIntersection)||Yt.vertexAlphas!==$t||Yt.vertexTangents!==Kt||Yt.morphTargets!==Gt||Yt.morphNormals!==ce||Yt.morphColors!==Me||Yt.toneMapping!==Fe||Yt.morphTargetsCount!==Se)&&(ye=!0):(ye=!0,Yt.__version=et.version);let Mn=Yt.currentProgram;ye===!0&&(Mn=To(et,Y,$));let bs=!1,wn=!1,vr=!1,Le=Mn.getUniforms(),Cn=Yt.uniforms;if(ht.useProgram(Mn.program)&&(bs=!0,wn=!0,vr=!0),et.id!==v&&(v=et.id,wn=!0),bs||b!==I){ht.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Le.setValue(B,"projectionMatrix",I.projectionMatrix),Le.setValue(B,"viewMatrix",I.matrixWorldInverse);let pn=Le.map.cameraPosition;pn!==void 0&&pn.setValue(B,Rt.setFromMatrixPosition(I.matrixWorld)),ut.logarithmicDepthBuffer&&Le.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Le.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,wn=!0,vr=!0)}if($.isSkinnedMesh){Le.setOptional(B,$,"bindMatrix"),Le.setOptional(B,$,"bindMatrixInverse");let cn=$.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Le.setValue(B,"boneTexture",cn.boneTexture,At))}$.isBatchedMesh&&(Le.setOptional(B,$,"batchingTexture"),Le.setValue(B,"batchingTexture",$._matricesTexture,At),Le.setOptional(B,$,"batchingIdTexture"),Le.setValue(B,"batchingIdTexture",$._indirectTexture,At),Le.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&Le.setValue(B,"batchingColorTexture",$._colorsTexture,At));let In=Q.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&G.update($,Q,Mn),(wn||Yt.receiveShadow!==$.receiveShadow)&&(Yt.receiveShadow=$.receiveShadow,Le.setValue(B,"receiveShadow",$.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Cn.envMap.value=Ut,Cn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&Y.environment!==null&&(Cn.envMapIntensity.value=Y.environmentIntensity),wn&&(Le.setValue(B,"toneMappingExposure",_.toneMappingExposure),Yt.needsLights&&Wf(Cn,vr),St&&et.fog===!0&&yt.refreshFogUniforms(Cn,St),yt.refreshMaterialUniforms(Cn,et,z,V,p.state.transmissionRenderTarget[I.id]),er.upload(B,qh(Yt),Cn,At)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(er.upload(B,qh(Yt),Cn,At),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Le.setValue(B,"center",$.center),Le.setValue(B,"modelViewMatrix",$.modelViewMatrix),Le.setValue(B,"normalMatrix",$.normalMatrix),Le.setValue(B,"modelMatrix",$.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let cn=et.uniformsGroups;for(let pn=0,jl=cn.length;pn<jl;pn++){let Yi=cn[pn];Tt.update(Yi,Mn),Tt.bind(Yi,Mn)}}return Mn}function Wf(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function Gf(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,Y,Q){let et=bt.get(I);et.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),bt.get(I.texture).__webglTexture=Y,bt.get(I.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:Q,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let Q=bt.get(I);Q.__webglFramebuffer=Y,Q.__useDefaultFramebuffer=Y===void 0};let Xf=B.createFramebuffer();this.setRenderTarget=function(I,Y=0,Q=0){A=I,M=Y,S=Q;let et=!0,$=null,St=!1,Lt=!1;if(I){let Ut=bt.get(I);if(Ut.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(B.FRAMEBUFFER,null),et=!1;else if(Ut.__webglFramebuffer===void 0)At.setupRenderTarget(I);else if(Ut.__hasExternalTextures)At.rebindTextures(I,bt.get(I.texture).__webglTexture,bt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Gt=I.depthTexture;if(Ut.__boundDepthTexture!==Gt){if(Gt!==null&&bt.has(Gt)&&(I.width!==Gt.image.width||I.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(I)}}let $t=I.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Lt=!0);let Kt=bt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Kt[Y])?$=Kt[Y][Q]:$=Kt[Y],St=!0):I.samples>0&&At.useMultisampledRTT(I)===!1?$=bt.get(I).__webglMultisampledFramebuffer:Array.isArray(Kt)?$=Kt[Q]:$=Kt,T.copy(I.viewport),C.copy(I.scissor),P=I.scissorTest}else T.copy(dt).multiplyScalar(z).floor(),C.copy(gt).multiplyScalar(z).floor(),P=Vt;if(Q!==0&&($=Xf),ht.bindFramebuffer(B.FRAMEBUFFER,$)&&et&&ht.drawBuffers(I,$),ht.viewport(T),ht.scissor(C),ht.setScissorTest(P),St){let Ut=bt.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ut.__webglTexture,Q)}else if(Lt){let Ut=Y;for(let $t=0;$t<I.textures.length;$t++){let Kt=bt.get(I.textures[$t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+$t,Kt.__webglTexture,Q,Ut)}}else if(I!==null&&Q!==0){let Ut=bt.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ut.__webglTexture,Q)}v=-1},this.readRenderTargetPixels=function(I,Y,Q,et,$,St,Lt,Ht=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut){ht.bindFramebuffer(B.FRAMEBUFFER,Ut);try{let $t=I.textures[Ht],Kt=$t.format,Gt=$t.type;if(!ut.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-et&&Q>=0&&Q<=I.height-$&&(I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ht),B.readPixels(Y,Q,et,$,j.convert(Kt),j.convert(Gt),St))}finally{let $t=A!==null?bt.get(A).__webglFramebuffer:null;ht.bindFramebuffer(B.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(I,Y,Q,et,$,St,Lt,Ht=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut)if(Y>=0&&Y<=I.width-et&&Q>=0&&Q<=I.height-$){ht.bindFramebuffer(B.FRAMEBUFFER,Ut);let $t=I.textures[Ht],Kt=$t.format,Gt=$t.type;if(!ut.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ce),B.bufferData(B.PIXEL_PACK_BUFFER,St.byteLength,B.STREAM_READ),I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ht),B.readPixels(Y,Q,et,$,j.convert(Kt),j.convert(Gt),0);let Me=A!==null?bt.get(A).__webglFramebuffer:null;ht.bindFramebuffer(B.FRAMEBUFFER,Me);let Fe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await uu(B,Fe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ce),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,St),B.deleteBuffer(ce),B.deleteSync(Fe),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,Q=0){let et=Math.pow(2,-Q),$=Math.floor(I.image.width*et),St=Math.floor(I.image.height*et),Lt=Y!==null?Y.x:0,Ht=Y!==null?Y.y:0;At.setTexture2D(I,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Lt,Ht,$,St),ht.unbindTexture()};let qf=B.createFramebuffer(),Yf=B.createFramebuffer();this.copyTextureToTexture=function(I,Y,Q=null,et=null,$=0,St=null){St===null&&($!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=$,$=0):St=0);let Lt,Ht,Ut,$t,Kt,Gt,ce,Me,Fe,Ae=I.isCompressedTexture?I.mipmaps[St]:I.image;if(Q!==null)Lt=Q.max.x-Q.min.x,Ht=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,$t=Q.min.x,Kt=Q.min.y,Gt=Q.isBox3?Q.min.z:0;else{let In=Math.pow(2,-$);Lt=Math.floor(Ae.width*In),Ht=Math.floor(Ae.height*In),I.isDataArrayTexture?Ut=Ae.depth:I.isData3DTexture?Ut=Math.floor(Ae.depth*In):Ut=1,$t=0,Kt=0,Gt=0}et!==null?(ce=et.x,Me=et.y,Fe=et.z):(ce=0,Me=0,Fe=0);let Se=j.convert(Y.format),Yt=j.convert(Y.type),Pe;Y.isData3DTexture?(At.setTexture3D(Y,0),Pe=B.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(At.setTexture2DArray(Y,0),Pe=B.TEXTURE_2D_ARRAY):(At.setTexture2D(Y,0),Pe=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Y.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Y.unpackAlignment);let ye=B.getParameter(B.UNPACK_ROW_LENGTH),Mn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),bs=B.getParameter(B.UNPACK_SKIP_PIXELS),wn=B.getParameter(B.UNPACK_SKIP_ROWS),vr=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ae.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ae.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$t),B.pixelStorei(B.UNPACK_SKIP_ROWS,Kt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Gt);let Le=I.isDataArrayTexture||I.isData3DTexture,Cn=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let In=bt.get(I),cn=bt.get(Y),pn=bt.get(In.__renderTarget),jl=bt.get(cn.__renderTarget);ht.bindFramebuffer(B.READ_FRAMEBUFFER,pn.__webglFramebuffer),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,jl.__webglFramebuffer);for(let Yi=0;Yi<Ut;Yi++)Le&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,bt.get(I).__webglTexture,$,Gt+Yi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,bt.get(Y).__webglTexture,St,Fe+Yi)),B.blitFramebuffer($t,Kt,Lt,Ht,ce,Me,Lt,Ht,B.DEPTH_BUFFER_BIT,B.NEAREST);ht.bindFramebuffer(B.READ_FRAMEBUFFER,null),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||I.isRenderTargetTexture||bt.has(I)){let In=bt.get(I),cn=bt.get(Y);ht.bindFramebuffer(B.READ_FRAMEBUFFER,qf),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,Yf);for(let pn=0;pn<Ut;pn++)Le?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,In.__webglTexture,$,Gt+pn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,In.__webglTexture,$),Cn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,cn.__webglTexture,St,Fe+pn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,cn.__webglTexture,St),$!==0?B.blitFramebuffer($t,Kt,Lt,Ht,ce,Me,Lt,Ht,B.COLOR_BUFFER_BIT,B.NEAREST):Cn?B.copyTexSubImage3D(Pe,St,ce,Me,Fe+pn,$t,Kt,Lt,Ht):B.copyTexSubImage2D(Pe,St,ce,Me,$t,Kt,Lt,Ht);ht.bindFramebuffer(B.READ_FRAMEBUFFER,null),ht.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Cn?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(Pe,St,ce,Me,Fe,Lt,Ht,Ut,Se,Yt,Ae.data):Y.isCompressedArrayTexture?B.compressedTexSubImage3D(Pe,St,ce,Me,Fe,Lt,Ht,Ut,Se,Ae.data):B.texSubImage3D(Pe,St,ce,Me,Fe,Lt,Ht,Ut,Se,Yt,Ae):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,St,ce,Me,Lt,Ht,Se,Yt,Ae.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,St,ce,Me,Ae.width,Ae.height,Se,Ae.data):B.texSubImage2D(B.TEXTURE_2D,St,ce,Me,Lt,Ht,Se,Yt,Ae);B.pixelStorei(B.UNPACK_ROW_LENGTH,ye),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,bs),B.pixelStorei(B.UNPACK_SKIP_ROWS,wn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,vr),St===0&&Y.generateMipmaps&&B.generateMipmap(Pe),ht.unbindTexture()},this.initRenderTarget=function(I){bt.get(I).__webglFramebuffer===void 0&&At.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?At.setTextureCube(I,0):I.isData3DTexture?At.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?At.setTexture2DArray(I,0):At.setTexture2D(I,0),ht.unbindTexture()},this.resetState=function(){M=0,S=0,A=null,ht.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var an=[{id:"yuseong",name:"\uC720\uC131",kind:"\uC804\uAE30 \uC2A4\uD3EC\uCE20 \uC138\uB2E8",say:"\uC18C\uB9AC \uC5C6\uC774 \uBC00\uC5B4\uBD99\uC774\uACE0, \uB0AE\uAC8C \uAE54\uB824 \uB3C8\uB2E4.",wall:"#0e4a4f",ink:"#ff6a3d",plate:"158\uD5C8 2021",ev:1,colors:["#c8431f","#d9dcd8","#10383d","#141619","#8a93a0"],flake:.6,body:{L:4.94,W:1.98,H:1.36,wb:2.92,fo:.92,R:.365,tw:.27,sill:.17,roofW:1.14,shoulder:.915,noseLow:.15,tailLow:.24,noseW:.74,tailW:.82,nose:.75,tail:.5,fendF:.055,fendR:.05,flareF:.035,flareR:.06,wasp:.965,crown:.02,rim:.77,gb:.94,top:[["n0",.5],["n0.1",.6],["n0.5",.72],["f0.1",.795],["f0.75",.885],["r-0.9",.905],["r0.1",.945],["r0.6",.93],["t-0.12",.89],["t0",.8]],roof:[["f0.42",.86],["f0.8",1.03],["f1.35",1.25],["f1.85",1.352],["f2.2",1.36],["r-0.35",1.3],["r0.25",1.13],["r0.72",.945]],plateFy:.3,plateRy:.42,plateF:.02},wheel:{t:"turbine",n:10,w:.15,c:3422268,cal:15317321,r:.34,m:.8},skin:{ws:"f1.42",rw:"r-0.25",roofGlass:1,flush:1,hood:"n0.32",dlo:[["f0.78",.935],["f1.42",1.235],["f1.95",1.29],["r-0.55",1.255],["r0.02",1.13],["r0.3",1],["r0.12",.965],["r-1",.925]],pillars:["f1.93"],doors:[[["f0.62",.86],["f0.6",.5],["f0.72",.24],["f1.9",.24],["f1.93",.6],["f1.93",.92]],[["f1.93",.6],["f1.95",.25],["r-0.62",.25],["r-0.42",.5],["r-0.2",.72],["r-0.12",.94]]],handles:[["f1.76",.79],["r-0.5",.815]],draw(i,t,e){e("front",()=>{i.fill("front",[[-.1,.17],[.5,.17],[.66,.24],[.6,.31],[-.1,.29]],...i.BLK),i.slats("front",[[-.1,.17],[.6,.17],[.6,.3],[-.1,.3]],0,5,"h","rgba(255,255,255,.10)"),i.fill("front",[[.71,.22],[.84,.25],[.86,.47],[.78,.45]],...i.BLK),i.fill("front",[[.32,.555],[.6,.585],[.99,.73],[.99,.645],[.7,.535],[.5,.515]],...i.GLASS),i.glow("front",[[.34,.55],[.6,.572],[.97,.7]],.012,"#00ff00",0,1),i.glow("front",[[.64,.548],[.72,.56],[.78,.6],[.7,.585]],.004,"#00ff00",1),i.line("front",[[0,.5],[.32,.52]],.007,"rgba(0,0,0,.55)")}),e("side",()=>{i.fill("side",i.Zs([["n0.05",.56],["n0.35",.655],["n0.62",.735],["n0.5",.64],["n0.2",.545]]),...i.GLASS),i.glow("side",i.Zs([["n0.08",.6],["n0.35",.68],["n0.6",.728]]),.011,"#00ff00",0,1),i.glow("side",i.Zs([["n0.62",.733],["n0.9",.77]]),.006,"#0000ff",0),i.fill("side",i.Zs([["f0.52",.32],["f0.6",.7],["f0.55",.72],["f0.44",.4]]),...i.BLK),i.glow("side",i.Zs([["t-0.55",.875],["t-0.2",.85],["t0",.79]]),.014,"#ff0000",0,1),i.fill("side",i.Zs([["r0.55",.17],["t0.1",.2],["t0.1",.42],["r0.7",.32]]),...i.BLK)}),e("back",()=>{i.fill("back",[[-.1,.735],[.5,.745],[.96,.83],[.98,.78],[.55,.695],[-.1,.68]],...i.GLASS),i.glow("back",[[-.1,.708],[.3,.712],[.6,.735],[.99,.808]],.015,"#ff0000",0,1),i.glow("back",[[.72,.74],[.98,.79]],.012,"#ff00ff",0),i.fill("back",[[-.1,.24],[.8,.24],[.86,.36],[.6,.5],[-.1,.5]],...i.BLK);for(let n=0;n<5;n++)i.line("back",[[.1+n*.13,.24],[.09+n*.115,.34]],.012,"#26282b",[0,.5,.2])}),e("top",()=>{i.fill("top",i.Zs([["n0.3",.56],["n0.62",.7],["n0.85",.82],["n0.7",.86],["n0.3",.7]]),...i.GLASS),i.glow("top",i.Zs([["n0.25",.6],["n0.6",.76],["n0.8",.84]]),.012,"#00ff00",0,1),i.line("top",i.Zs([["f0.35",.3],["n0.5",.22]]),.01,"rgba(0,0,0,.25)")})}},extra:(i,t)=>[...t.mirrors(i,.965,i.zf+.93,.2,.115),{g:t.rbox(1.2,.02,.16,.008,0,.955,i.zT-.1,.12),m:"black"}]},{id:"solgae",name:"\uC194\uAC1C",kind:"\uC2A4\uD3EC\uCE20 \uC138\uB2E8",say:"\uB4B7\uBC14\uD034\uAC00 \uBC00\uACE0 \uC55E\uCF54\uAC00 \uBA3C\uC800 \uB3C8\uB2E4. \uC9C1\uB82C 6\uAE30\uD1B5.",wall:"#6d1f2b",ink:"#f3e4cf",plate:"37\uB098 6060",colors:["#5c1420","#22303f","#c9ccca","#17181a","#a5793b"],flake:.55,body:{L:4.8,W:1.88,H:1.42,wb:2.88,fo:.8,R:.345,tw:.25,sill:.17,roofW:1.12,shoulder:.93,noseLow:.16,tailLow:.24,noseW:.84,tailW:.87,nose:.42,tail:.4,fendF:.02,fendR:.03,flareF:.03,flareR:.045,crown:.045,rim:.76,mid:.99,top:[["n0",.6],["n0.06",.7],["n0.3",.8],["f0.2",.905],["f1",.985],["f1.4",.965],["r-0.6",.985],["r0.3",1.035],["t-0.2",1.03],["t-0.04",.99],["t0",.9]],roof:[["f0.98",.99],["f1.2",1.13],["f1.62",1.365],["f2",1.418],["f2.45",1.41],["r0.0",1.3],["r0.62",1.045]],plateFy:.4,plateRy:.6},wheel:{t:"twin",n:5,w:.13,c:10330790,cal:2379919},skin:{ws:"f1.64",rw:"r-0.12",trim:"black",hood:"n0.2",dlo:[["f1.02",1],["f1.6",1.3],["f2.1",1.36],["r-0.4",1.335],["r0.02",1.21],["r0.26",1.08],["r0.16",1.045],["r-0.7",1.015]],pillars:["f2.12"],doors:[[["f0.84",.95],["f0.76",.55],["f0.84",.26],["f2.0",.24],["f2.1",.6],["f2.12",1]],[["f2.12",.6],["f2.12",.25],["r-0.5",.25],["r-0.38",.6],["r-0.12",.8],["r0.0",1.02]]],handles:[["f1.92",.87],["r-0.36",.885]],draw(i,t,e){e("front",()=>{i.fill("front",[[-.1,.52],[.18,.55],[.56,.64],[.6,.71],[.4,.745],[-.1,.72]],...i.BLK),i.slats("front",[[-.1,.5],[.6,.6],[.6,.74],[-.1,.74]],0,16,"d","rgba(255,255,255,.22)"),i.line("front",[[-.1,.515],[.18,.545],[.57,.635]],.01,...i.CHR),i.fill("front",[[-.1,.2],[.62,.2],[.7,.3],[.5,.35],[-.1,.34]],...i.BLK),i.fill("front",[[.72,.22],[.88,.25],[.86,.42],[.74,.36]],...i.BLK),i.fill("front",[[.6,.655],[.95,.76],[.95,.68],[.66,.605]],...i.GLASS),i.glow("front",[[.63,.648],[.9,.724]],.012,"#00ff00",0),i.glow("front",[[.67,.622],[.92,.69]],.012,"#00ff00",0)}),e("side",()=>{i.fill("side",i.Zs([["n0",.66],["n0.34",.76],["n0.46",.79],["n0.3",.7],["n0",.6]]),...i.GLASS),i.glow("side",i.Zs([["n0.02",.655],["n0.36",.755]]),.012,"#00ff00",0),i.line("side",i.Zs([["f0.4",.8],["f1.6",.835],["r0.2",.86],["t-0.1",.86]]),.02,"rgba(0,0,0,.10)"),i.fill("side",i.Zs([["f0.5",.62],["f0.62",.78],["f0.72",.79],["f0.6",.6]]),...i.BLK),i.fill("side",i.Zs([["t-0.34",.9],["t0",.92],["t0",.78],["t-0.2",.8]]),"#3a0508",[0,.1,0]),i.glow("side",i.Zs([["t-0.3",.885],["t0",.895]]),.02,"#ff0000",0)}),e("back",()=>{i.fill("back",[[.42,.9],[.95,.93],[.95,.77],[.8,.75],[.76,.84],[.42,.85]],"#3a0508",[0,.1,0]),i.glow("back",[[.44,.878],[.9,.9],[.92,.79]],.022,"#ff0000",0),i.fill("back",[[-.1,.24],[.8,.24],[.78,.38],[-.1,.4]],...i.BLK);for(let n of[.5,.64])i.line("back",[[n,.31],[n+.001,.311]],.1,...i.CHR),i.line("back",[[n,.31],[n+.001,.311]],.078,"#050505",[0,.9,0])}),e("top",()=>{i.line("top",i.Zs([["f0.9",.42],["n0.3",.3]]),.012,"rgba(0,0,0,.2)"),i.fill("top",i.Zs([["n0.05",.66],["n0.4",.86],["n0.4",.95],["n0.0",.9]]),...i.GLASS),i.glow("top",i.Zs([["n0.08",.7],["n0.38",.88]]),.012,"#00ff00",0)})}},extra:(i,t)=>[...t.mirrors(i,1.045,i.zf+1.2,.2,.125),{g:t.rbox(1.3,.018,.1,.008,0,1.05,i.zT-.08,.2),m:"black"}]},{id:"gureum",name:"\uAD6C\uB984",kind:"\uB300\uD615 \uC138\uB2E8",say:"\uB178\uBA74\uC774 \uC0AC\uB77C\uC9C4\uB2E4. \uC11C\uB450\uB974\uC9C0 \uC54A\uB294 8\uAE30\uD1B5.",wall:"#d9cdb8",ink:"#24303f",plate:"01\uAC00 1000",colors:["#18222f","#ded6c6","#3b2d28","#0f1011","#6d7f86"],flake:.35,body:{L:5.34,W:1.96,H:1.51,wb:3.24,fo:.88,R:.37,tw:.255,sill:.19,roofW:1.18,shoulder:.945,noseLow:.19,tailLow:.26,noseW:.86,tailW:.86,nose:.38,tail:.5,planExp:2.9,flareF:.012,flareR:.02,crown:.05,rim:.77,mid:.995,top:[["n0",.74],["n0.05",.86],["n0.24",.92],["f0.4",1],["f1.1",1.055],["f1.6",1.03],["r-0.6",1.04],["r0.4",1.065],["t-0.3",1.02],["t-0.05",.95],["t0",.84]],roof:[["f1.06",1.06],["f1.3",1.2],["f1.76",1.455],["f2.2",1.508],["f2.9",1.5],["r0.05",1.4],["r0.6",1.17],["r0.8",1.07]],plateFy:.36,plateRy:.52},wheel:{t:"dish",n:16,w:.1,c:13225424,r:.16,deep:.9},skin:{ws:"f1.8",rw:"r-0.1",trim:"chrome",hood:"n0.16",dlo:[["f1.12",1.075],["f1.72",1.39],["f2.3",1.445],["r-0.5",1.425],["r0.08",1.29],["r0.36",1.13],["r0.22",1.1],["r-1",1.075]],pillars:["f2.32"],doors:[[["f0.9",1],["f0.84",.55],["f0.92",.27],["f2.3",.26],["f2.32",.6],["f2.32",1.05]],[["f2.32",.6],["f2.32",.27],["r-0.52",.27],["r-0.4",.6],["r-0.12",.85],["r0.04",1.08]]],handles:[["f2.12",.91],["r-0.4",.92]],draw(i,t,e){e("front",()=>{i.fill("front",[[-.1,.42],[.44,.42],[.5,.5],[.48,.84],[-.1,.85]],...i.CHR);for(let n=0;n<6;n++){let s=n*.08+.004,r=n%2?0:.012,o=n%2?.012:0;i.fill("front",[[s-.004,.44+r],[s+.076,.44+o],[s+.076,.83-o],[s-.004,.83-r]],n%2?"#4a4036":"#8b7760",[0,.32,.85]);for(let a=1;a<4;a++)i.line("front",[[s,.44+a*.1+r*(1-a/2)],[s+.074,.44+a*.1+o*(1-a/2)]],.004,"rgba(0,0,0,.5)")}i.fill("front",[[.58,.66],[.92,.68],[.92,.83],[.6,.8]],...i.GLASS,0);for(let n=0;n<3;n++)i.glow("front",[[.63+n*.1,.69+n*.004],[.7+n*.1,.693+n*.004],[.7+n*.1,.785+n*.006],[.63+n*.1,.78+n*.006]],0,n===1?"#00b000":"#00ff00",1);i.fill("front",[[-.1,.22],[.8,.22],[.84,.29],[-.1,.31]],...i.BLK),i.line("front",[[.54,.26],[.86,.27]],.012,...i.CHR)}),e("side",()=>{i.fill("side",i.Zs([["n0",.68],["n0.3",.7],["n0.3",.84],["n0",.82]]),...i.GLASS),i.glow("side",i.Zs([["n0.1",.71],["n0.22",.715],["n0.22",.8],["n0.1",.79]]),0,"#00ff00",1),i.line("side",i.Zs([["f0.6",.33],["r-0.55",.33]]),.018,...i.CHR),i.line("side",i.Zs([["n0.4",.86],["f1",.93],["r-0.4",.955],["t-0.3",.93]]),.007,"rgba(255,255,255,.55)",[.6,.25,.5]),i.fill("side",i.Zs([["t-0.2",.93],["t0",.92],["t0",.66],["t-0.12",.66]]),"#3a0508",[0,.1,0]),i.glow("side",i.Zs([["t-0.12",.89],["t-0.06",.69]]),.02,"#ff0000",0)}),e("back",()=>{i.fill("back",[[.66,.92],[.96,.92],[.96,.64],[.76,.64],[.72,.78]],"#3a0508",[0,.1,0]);for(let n=0;n<3;n++)i.glow("back",[[.75+n*.07,.89],[.8+n*.05,.67]],.02,"#ff0000",0);i.line("back",[[-.1,.8],[.68,.8]],.014,...i.CHR),i.fill("back",[[-.1,.26],[.86,.26],[.84,.35],[-.1,.37]],...i.BLK),i.fill("back",[[.52,.285],[.78,.285],[.76,.335],[.54,.335]],...i.CHR)}),e("top",()=>{i.line("top",i.Zs([["f1",0],["n0.2",0]]),.02,"rgba(0,0,0,.18)"),i.fill("top",i.Zs([["f1.86",0],["f1.86",.42],["f2.7",.42],["f2.7",0]]),...i.GLASS)})}},extra:(i,t)=>[...t.mirrors(i,1.115,i.zf+1.32,.215,.14)]},{id:"dambi",name:"\uB2F4\uBE44",kind:"\uC5D4\uC9C4\uC774 \uB4A4\uC5D0 \uC788\uB294 \uC2A4\uD3EC\uCE20\uCE74",say:"\uB4F1 \uB4A4\uC5D0\uC11C \uC6B8\uACE0, \uB4A4\uAFC8\uCE58\uB85C \uB3C8\uB2E4. \uC218\uD3C9\uB300\uD5A5 6\uAE30\uD1B5.",wall:"#c9a227",ink:"#1b1a17",plate:"88\uB2E4 4319",colors:["#d39a13","#e6e3da","#5b2a1e","#20242a","#4f6b58"],flake:.15,body:{L:4.3,W:1.86,H:1.26,wb:2.44,fo:.92,R:.34,tw:.27,sill:.15,roofW:1.08,shoulder:.9,noseLow:.14,tailLow:.24,noseW:.72,tailW:.92,nose:.6,tail:.22,fendF:.05,fendR:.07,flareF:.05,flareR:.085,wasp:.955,crown:.02,rim:.74,gb:.93,roofW2:1,top:[["n0",.46],["n0.08",.56],["n0.45",.66],["f0.1",.76],["f0.7",.855],["f1.1",.85],["r-0.5",.9],["r0.2",.925],["t-0.1",.9],["t0",.83]],roof:[["f0.62",.86],["f0.9",1.03],["f1.24",1.215],["f1.6",1.258],["f2.0",1.235],["r0.1",1.1],["r0.62",.98],["t-0.16",.925]],plateFy:.3,plateRy:.42},wheel:{t:"taper",n:6,w:.16,c:9274217,cal:1842204,r:.35},skin:{ws:"f1.28",rw:"f2.2",noRear:1,trim:"black",hood:"n0.3",dlo:[["f0.7",.885],["f1.2",1.15],["f1.66",1.2],["r-0.5",1.165],["r-0.12",1],["r-0.3",.945]],pillars:[],doors:[[["f0.62",.82],["f0.58",.5],["f0.7",.23],["r-0.62",.23],["r-0.5",.5],["r-0.46",.94]]],handles:[["r-0.66",.82]],draw(i,t,e){e("front",()=>{i.fill("front",[[.44,.5],[.88,.57],[.9,.52],[.48,.455]],...i.GLASS),i.glow("front",[[.47,.482],[.6,.502]],.024,"#00ff00",0),i.glow("front",[[.68,.514],[.82,.536]],.024,"#00ff00",0),i.fill("front",[[-.1,.16],[.4,.16],[.46,.27],[-.1,.27]],...i.BLK),i.fill("front",[[.54,.17],[.84,.19],[.84,.34],[.6,.3]],...i.BLK),i.slats("front",[[.54,.17],[.84,.19],[.84,.34],[.6,.3]],0,5,"h","rgba(255,255,255,.12)")}),e("side",()=>{i.fill("side",i.Zs([["n0.1",.525],["n0.5",.61],["n0.52",.57],["n0.1",.47]]),...i.GLASS),i.glow("side",i.Zs([["n0.16",.52],["n0.42",.575]]),.018,"#00ff00",0),i.fill("side",i.Zs([["r-0.5",.56],["r-0.44",.86],["r-0.3",.88],["r-0.38",.62]]),...i.BLK);for(let n=0;n<5;n++)i.line("side",i.Zs([[`r${-.06+n*.09}`,.985-n*.012],[`r${0+n*.09}`,.945-n*.008]]),.02,"#0b0b0b",[0,.6,0]);i.glow("side",i.Zs([["t-0.16",.78],["t0",.77]]),.02,"#ff0000",0)}),e("back",()=>{i.fill("back",[[-.1,.63],[.98,.63],[.98,.82],[-.1,.84]],...i.BLK),i.slats("back",[[-.1,.63],[.6,.63],[.6,.82],[-.1,.84]],0,9,"h","rgba(255,255,255,.2)"),i.glow("back",[[.62,.68],[.95,.68],[.95,.78],[.62,.78]],0,"#500000",1),i.glow("back",[[.64,.705],[.93,.705]],.016,"#ff0000",0),i.glow("back",[[.64,.75],[.93,.75]],.016,"#ff0000",0),i.fill("back",[[-.1,.24],[.84,.24],[.8,.36],[-.1,.36]],...i.BLK);for(let n of[.08,.22])i.line("back",[[n,.3],[n+.001,.3]],.12,...i.CHR),i.line("back",[[n,.3],[n+.001,.3]],.09,"#050505",[0,.9,0])}),e("top",()=>{i.fill("top",i.Zs([["f2.2",-.1],["f2.2",.42],["t-0.2",.52],["t-0.2",-.1]]),...i.BLK);for(let n=0;n<9;n++)i.line("top",i.Zs([[`f${2.3+n*.125}`,0],[`f${2.3+n*.125}`,.4+n*.01]]),.045,"#3a3c3f",[0,.45,.4]);i.fill("top",i.Zs([["n0.22",.5],["n0.55",.82],["n0.5",.88],["n0.18",.6]]),...i.GLASS),i.glow("top",i.Zs([["n0.24",.56],["n0.46",.78]]),.02,"#00ff00",0)})}},extra:(i,t)=>[...t.mirrors(i,.93,i.zf+.84,.18,.115),{g:t.rbox(1.44,.022,.2,.01,0,1,i.zT-.1,.1),m:"paint"},{g:t.rbox(.03,.12,.1,.01,-.5,.94,i.zT-.1),m:"black"},{g:t.rbox(.03,.12,.1,.01,.5,.94,i.zT-.1),m:"black"}]},{id:"salk",name:"\uC0B4\uCFA1\uC774",kind:"\uB124\uBC14\uD034\uAD74\uB9BC \uC65C\uAC74",say:"\uC816\uC740 \uAE38\uB3C4 \uB208\uAE38\uB3C4 \uBC1C\uD1B1\uC744 \uBC15\uACE0 \uB098\uAC04\uB2E4. 5\uAE30\uD1B5 \uD130\uBCF4.",wall:"#5e6b2f",ink:"#efe9d6",plate:"53\uB77C 0405",colors:["#6f7276","#7d8a35","#e4e3df","#1b1d1f","#8b2f1e"],flake:.3,body:{L:4.62,W:1.93,H:1.46,wb:2.78,fo:.88,R:.345,tw:.26,sill:.17,roofW:1.2,shoulder:.93,noseLow:.15,tailLow:.23,noseW:.84,tailW:.9,nose:.42,tail:.3,fendF:.03,fendR:.02,flareF:.085,flareR:.095,wasp:.955,crown:.04,rim:.76,mid:1,top:[["n0",.62],["n0.05",.74],["n0.3",.84],["f0.3",.93],["f0.95",.99],["f1.4",.97],["r0.1",1.03],["t-0.06",1],["t0",.88]],roof:[["f0.92",1],["f1.15",1.15],["f1.55",1.38],["f2",1.448],["r-0.2",1.445],["r0.45",1.39],["r0.72",1.25],["t-0.1",1.03]],plateFy:.42,plateRy:.62},wheel:{t:"taper",n:7,w:.12,c:2829615,cal:12070940,r:.4,m:.7},skin:{ws:"f1.6",rw:"r0.42",trim:"black",hood:"n0.18",dlo:[["f0.98",1.015],["f1.52",1.32],["f2",1.39],["r-0.1",1.385],["r0.4",1.33],["r0.6",1.12],["r0.45",1.07],["r-0.6",1.04]],pillars:["f2.05","r0.06"],doors:[[["f0.82",.95],["f0.78",.55],["f0.86",.26],["f2.0",.25],["f2.05",.6],["f2.05",1.02]],[["f2.05",.6],["f2.06",.26],["r-0.5",.26],["r-0.4",.6],["r-0.1",.86],["r0.04",1.05]]],handles:[["f1.86",.885],["r-0.32",.9]],draw(i,t,e){e("front",()=>{i.fill("front",[[-.1,.36],[.52,.36],[.62,.52],[.5,.66],[-.1,.66]],...i.BLK),i.slats("front",[[-.1,.36],[.62,.36],[.62,.66],[-.1,.66]],0,9,"v","rgba(255,255,255,.13)"),i.line("front",[[-.1,.51],[.6,.51]],.05,"#fff",[1,.4,0]),i.fill("front",[[.7,.2],[.94,.23],[.94,.5],[.76,.44]],...i.BLK),i.fill("front",[[.62,.7],[.96,.77],[.96,.62],[.68,.59]],...i.GLASS);for(let n=0;n<3;n++)i.glow("front",[[.72+n*.075,.71+n*.012],[.69+n*.08,.625]],.015,"#00ff00",0);i.fill("front",[[-.1,.17],[.66,.17],[.66,.24],[-.1,.26]],...i.BLK)}),e("side",()=>{i.fill("side",i.Zs([["n0",.76],["n0.4",.81],["n0.38",.7],["n0",.62]]),...i.GLASS);for(let n=0;n<3;n++)i.glow("side",i.Zs([[`n${.12+n*.09}`,.755+n*.01],[`n${.08+n*.09}`,.665+n*.01]]),.014,"#00ff00",0);i.line("side",i.Zs([["f0.45",.36],["r-0.45",.42]]),.02,"rgba(0,0,0,.16)"),i.fill("side",i.Zs([["f0.42",.64],["f0.5",.74],["f0.74",.75],["f0.7",.66]]),...i.BLK),i.fill("side",i.Zs([["t-0.3",.95],["t0",.95],["t0",.82],["t-0.22",.84]]),"#3a0508",[0,.1,0]);for(let n=0;n<3;n++)i.glow("side",i.Zs([[`t${-.22+n*.08}`,.93],[`t${-.19+n*.08}`,.85]]),.016,"#ff0000",0)}),e("back",()=>{i.fill("back",[[.4,.95],[.97,.96],[.97,.82],[.5,.83]],"#3a0508",[0,.1,0]);for(let n=0;n<5;n++)i.glow("back",[[.5+n*.1,.935],[.55+n*.1,.845]],.018,"#ff0000",0);i.fill("back",[[-.1,.23],[.84,.23],[.9,.36],[.7,.44],[-.1,.44]],...i.BLK);for(let n of[.52,.68])i.line("back",[[n,.32],[n+.001,.32]],.12,"#55585b",[0,.3,1]),i.line("back",[[n,.32],[n+.001,.32]],.09,"#050505",[0,.9,0])}),e("top",()=>{i.fill("top",i.Zs([["f0.2",0],["f0.2",.2],["f0.5",.26],["f0.5",0]]),...i.BLK),i.fill("top",i.Zs([["n0.1",.7],["n0.36",.9],["n0.3",1],["n0.0",.9]]),...i.GLASS)})}},extra:(i,t)=>[...t.mirrors(i,1.06,i.zf+1.14,.21,.135,"black"),{g:t.rbox(1.24,.03,.3,.014,0,1.415,i.zr+.62,.1),m:"paint"},...[-1,1].map(e=>({g:t.tube([[e*.56,1.45,i.zf+1.9],[e*.58,1.49,i.zf+2.1],[e*.58,1.49,i.zr+.1],[e*.56,1.43,i.zr+.35]],.014),m:"black"})),{g:t.rbox(.5,.05,.3,.02,0,.965,i.zf+.36,.09),m:"paint"}]},{id:"goyo",name:"\uACE0\uC694",kind:"\uC804\uAE30 \uC138\uB2E8",say:"\uACC4\uAE30\uD310\uB3C4 \uBC84\uD2BC\uB3C4 \uC5C6\uB2E4. \uBC14\uB78C \uC18C\uB9AC\uB9CC \uB0A8\uB294\uB2E4.",wall:"#e4e5e1",ink:"#3d4a4f",plate:"204\uD638 7788",ev:1,colors:["#e9e8e3","#aebdc4","#3e4a50","#d5b9a4","#17191b"],flake:.25,body:{L:4.7,W:1.87,H:1.44,wb:2.9,fo:.82,R:.345,tw:.24,sill:.17,roofW:1.14,shoulder:.93,noseLow:.18,tailLow:.26,noseW:.72,tailW:.8,nose:.75,tail:.6,planExp:2.2,flareF:.012,flareR:.018,crown:.045,rim:.75,top:[["n0",.56],["n0.08",.67],["n0.4",.79],["f0.2",.89],["f0.75",.965],["f1.4",.955],["r-0.2",1],["r0.5",1.03],["t-0.12",1],["t0",.9]],roof:[["f0.6",.955],["f0.95",1.13],["f1.45",1.355],["f1.95",1.438],["f2.4",1.43],["r-0.05",1.34],["r0.5",1.15],["t-0.22",1.01]],plateFy:.36,plateRy:.5},wheel:{t:"aero",n:6,w:.1,c:14474975,r:.45,m:.3},skin:{ws:"f1.5",rw:"r-0.1",roofGlass:1,flush:1,hood:"n0.34",dlo:[["f0.78",.99],["f1.4",1.27],["f1.95",1.37],["r-0.4",1.34],["r0.12",1.2],["r0.46",1.06],["r0.3",1.03],["r-0.8",.985]],pillars:["f1.98"],doors:[[["f0.72",.92],["f0.68",.55],["f0.78",.26],["f1.95",.25],["f1.98",.6],["f1.98",.98]],[["f1.98",.6],["f1.99",.26],["r-0.54",.26],["r-0.4",.56],["r-0.12",.82],["r-0.02",1]]],handles:[["f1.8",.86],["r-0.4",.875]],draw(i,t,e){e("front",()=>{i.fill("front",[[.42,.565],[.86,.6],[.86,.645],[.42,.61]],...i.GLASS,1),i.glow("front",[[.46,.588],[.82,.62]],.02,"#00ff00",0),i.fill("front",[[-.1,.19],[.62,.19],[.66,.25],[-.1,.27]],...i.BLK,0)}),e("side",()=>{i.fill("side",i.Zs([["n0.05",.61],["n0.36",.675],["n0.36",.72],["n0.05",.655]]),...i.GLASS,1),i.glow("side",i.Zs([["n0.1",.64],["n0.32",.69]]),.018,"#00ff00",0),i.glow("side",i.Zs([["t-0.36",.86],["t0",.855]]),.018,"#ff0000",0)}),e("back",()=>{i.fill("back",[[.4,.83],[.95,.835],[.95,.88],[.4,.875]],"#2a0506",[0,.1,0],1),i.glow("back",[[.45,.853],[.94,.857]],.02,"#ff0000",0),i.fill("back",[[-.1,.26],[.7,.26],[.74,.34],[-.1,.36]],...i.BLK,0)}),e("top",()=>{i.fill("top",i.Zs([["n0.2",.5],["n0.6",.8],["n0.55",.86],["n0.16",.6]]),...i.GLASS,1),i.glow("top",i.Zs([["n0.24",.58],["n0.5",.78]]),.018,"#00ff00",0)})}},extra:(i,t)=>[...t.mirrors(i,1.03,i.zf+.98,.19,.11)]},{id:"dungji",name:"\uB465\uC9C0",kind:"\uAC00\uC871\uC6A9 \uD070 \uCC28",say:"\uB192\uC774 \uC549\uC544 \uBA40\uB9AC \uBCF8\uB2E4. \uBD80\uB4DC\uB7FD\uACE0 \uB4EC\uC9C1\uD558\uB2E4.",wall:"#8fa48a",ink:"#fbf6e9",plate:"312\uBB34 5512",colors:["#6f8474","#efeee9","#37474f","#8c5a3c","#1c1e20"],flake:.3,body:{L:4.92,W:1.95,H:1.75,wb:2.96,fo:.88,R:.375,tw:.25,sill:.25,roofW:1.34,shoulder:.95,noseLow:.24,tailLow:.32,noseW:.86,tailW:.9,nose:.42,tail:.3,planExp:2.9,flareF:.03,flareR:.035,crown:.055,crownR:.06,rim:.74,mid:1,top:[["n0",.82],["n0.05",.96],["n0.3",1.04],["f0.4",1.11],["f0.85",1.15],["f1.4",1.13],["r0.1",1.15],["t-0.05",1.13],["t0",1]],roof:[["f0.82",1.155],["f1.04",1.33],["f1.42",1.63],["f1.85",1.735],["r-0.4",1.75],["r0.5",1.71],["r0.8",1.62],["t-0.06",1.16]],plateFy:.5,plateRy:.86},wheel:{t:"spoke",n:5,w:.26,c:11186355,r:.3},skin:{ws:"f1.46",rw:"r0.68",trim:"chrome",clad:.1,hood:"n0.16",dlo:[["f0.9",1.18],["f1.36",1.55],["f1.8",1.665],["r-0.4",1.68],["r0.42",1.64],["r0.62",1.24],["r0.5",1.19]],pillars:["f1.98","r-0.02"],doors:[[["f0.74",1.1],["f0.7",.66],["f0.76",.36],["f1.95",.35],["f1.98",.7],["f1.98",1.17]],[["f1.98",.7],["f1.98",.36],["r-0.5",.36],["r-0.42",.7],["r-0.1",.94],["r-0.03",1.18]]],handles:[["f1.8",1.02],["r-0.34",1.03]],draw(i,t,e){e("front",()=>{i.fill("front",[[-.1,.62],[.5,.62],[.54,.68],[.54,.84],[.5,.88],[-.1,.88]],...i.BLK);for(let n=0;n<5;n++)for(let s=0;s<9;s++)i.line("front",[[.03+s*.06,.655+n*.048],[.05+s*.06,.655+n*.048]],.014,"#9aa0a3",[0,.25,.9]);for(let n of[.76])i.fill("front",[[.62,n-.09],[.92,n-.08],[.92,n+.11],[.62,n+.1]],...i.GLASS),i.glow("front",[[.66,n-.055],[.87,n-.05],[.87,n+.075],[.66,n+.07]],.016,"#001000",1),i.glow("front",[[.66,n-.055],[.87,n-.05],[.87,n+.075],[.66,n+.07],[.66,n-.055]],.016,"#00ff00",0),i.glow("front",[[.73,n],[.8,n+.003]],.05,"#00e000",0);i.fill("front",[[-.1,.26],[.88,.26],[.88,.4],[.6,.44],[-.1,.44]],...i.MAT)}),e("side",()=>{i.fill("side",i.Zs([["n0",.68],["n0.24",.7],["n0.24",.88],["n0",.87]]),...i.GLASS),i.fill("side",i.Zs([["t-0.2",1.08],["t0",1.08],["t0",.84],["t-0.2",.84]]),"#3a0508",[0,.1,0]),i.glow("side",i.Zs([["t-0.16",1.05],["t0",1.05]]),.014,"#ff0000",0),i.glow("side",i.Zs([["t-0.16",.87],["t0",.87]]),.014,"#ff0000",0)}),e("back",()=>{i.fill("back",[[.62,1.08],[.97,1.08],[.97,.84],[.62,.84]],"#3a0508",[0,.1,0]),i.glow("back",[[.66,1.05],[.95,1.05],[.95,.87],[.66,.87],[.66,1.05]],.018,"#ff0000",0),i.fill("back",[[-.1,.32],[.9,.32],[.9,.48],[-.1,.5]],...i.MAT)})}},extra:(i,t)=>[...t.mirrors(i,1.24,i.zf+1.06,.225,.165),...[-1,1].map(e=>({g:t.tube([[e*.66,1.72,i.zf+1.75],[e*.67,1.785,i.zf+1.95],[e*.67,1.795,i.zr+.2],[e*.66,1.72,i.zr+.45]],.018),m:"chrome"}))]},{id:"bawi",name:"\uBC14\uC704",kind:"\uD5D8\uB85C\uC6A9 \uCC28",say:"\uAE38\uC774 \uB05D\uB098\uB294 \uB370\uC11C \uC2DC\uC791\uD55C\uB2E4. \uBB35\uC9C1\uD55C \uB514\uC824.",wall:"#b5652b",ink:"#1f1a15",plate:"71\uBCF4 8008",colors:["#b8643a","#cbb98f","#4a5a43","#e6e4dc","#23262a"],flake:0,body:{L:4.46,W:1.92,H:1.92,wb:2.68,fo:.72,R:.43,tw:.29,sill:.42,roofW:1.5,shoulder:.97,noseLow:.46,tailLow:.48,noseW:.93,tailW:.95,nose:.16,tail:.12,planExp:3,flareF:.02,flareR:.02,crown:.03,crownR:.03,rim:.6,mid:1,inset:-.04,top:[["n0",1],["n0.03",1.13],["n0.12",1.17],["f0.8",1.215],["f1.1",1.2],["r0",1.2],["t-0.02",1.2],["t0",1.1]],roof:[["f0.74",1.225],["f0.8",1.36],["f1.0",1.82],["f1.16",1.9],["r-0.4",1.92],["r0.5",1.9],["t-0.12",1.86],["t-0.02",1.22]],plateFy:.62,plateRy:.62},wheel:{t:"disc",n:8,w:.08,c:2763564,r:.5,m:.6},skin:{ws:"f1.02",rw:"t-0.13",trim:"black",clad:.09,hood:"n0.08",roofCol:["#ece8dc",[0,.4,0]],dlo:[["f0.92",1.24],["f1.06",1.76],["f1.2",1.82],["r0.62",1.82],["t-0.12",1.8],["t-0.12",1.26]],pillars:["f1.82","r-0.0"],doors:[[["f0.72",1.16],["f0.72",.6],["f0.8",.5],["f1.78",.5],["f1.82",.6],["f1.82",1.24]],[["f1.82",.6],["f1.86",.5],["r-0.52",.5],["r-0.44",.8],["r-0.06",1],["r-0.0",1.24]]],handles:[["f1.68",1.08],["r-0.2",1.08]],draw(i,t,e){e("front",()=>{i.fill("front",[[-.1,.8],[.9,.8],[.9,1.06],[-.1,1.06]],...i.MAT);for(let n of[.87,.93,.99])i.line("front",[[-.1,n],[.52,n]],.022,"#fff",[1,.5,0]);i.fill("front",[[.6,.83],[.86,.83],[.86,1.03],[.6,1.03]],...i.GLASS),i.glow("front",[[.63,.86],[.83,1]],.026,"#00ff00",0),i.glow("front",[[.83,.86],[.63,1]],.026,"#00ff00",0),i.fill("front",[[-.1,.46],[1,.46],[1,.72],[-.1,.74]],...i.MAT)}),e("side",()=>{i.line("side",i.Zs([["f0.5",1.12],["t-0.1",1.12]]),.012,"rgba(0,0,0,.35)"),i.fill("side",i.Zs([["f0.46",.94],["f0.66",.94],["f0.66",1.08],["f0.46",1.08]]),...i.MAT),i.glow("side",i.Zs([["t-0.08",1],["t-0.02",.88]]),.03,"#ff0000",0)}),e("back",()=>{i.fill("back",[[.76,.82],[.93,.82],[.93,1.08],[.76,1.08]],"#3a0508",[0,.1,0]),i.glow("back",[[.79,.85],[.9,1.05]],.026,"#ff0000",0),i.glow("back",[[.9,.85],[.79,1.05]],.026,"#ff0000",0),i.fill("back",[[-.1,.48],[1,.48],[1,.72],[-.1,.72]],...i.MAT)}),e("top",()=>{i.fill("top",i.Zs([["f0.1",.1],["f0.1",.42],["f0.62",.42],["f0.62",.1]]),...i.MAT)})}},extra:(i,t)=>{let e=[...t.mirrors(i,1.36,i.zf+.98,.2,.2,"black",.03)],n=1.99,s=i.zf+1.2,r=i.zT-.16;for(let o of[-1,1])e.push({g:t.tube([[o*.68,n,s],[o*.68,n,(s+r)/2],[o*.68,n,r]],.018),m:"black"});for(let o=0;o<6;o++)e.push({g:t.rbox(1.36,.022,.05,.01,0,n,s+(r-s)*o/5),m:"black"});e.push({g:t.rbox(1.2,.075,.07,.02,0,2.03,s-.05),m:"black"});for(let o=0;o<6;o++)e.push({g:t.rbox(.15,.05,.02,.01,-.475+o*.19,2.03,s-.085),m:"chrome"});return e.push({g:t.rbox(1.86,.16,.16,.03,0,.6,i.zN-.03),m:"black"}),e.push({g:t.tube([[-.36,.6,i.zN-.12],[-.36,.98,i.zN-.1],[.36,.98,i.zN-.1],[.36,.6,i.zN-.12]],.024,30),m:"black"}),e}},{id:"beom",name:"\uBC94",kind:"\uC288\uD37C\uCE74",say:"\uAE68\uC6B0\uC9C0 \uB9D0 \uAC83. 9\uCC9C \uD68C\uC804\uAE4C\uC9C0 \uD3EC\uD6A8\uD558\uB294 10\uAE30\uD1B5.",wall:"#17130f",ink:"#f08a12",plate:"01\uD638 1010",colors:["#e07b0c","#efece4","#2c3a2e","#111214","#a11621"],flake:.25,body:{L:4.58,W:2.03,H:1.15,wb:2.68,fo:1.02,R:.355,tw:.31,sill:.13,roofW:.98,shoulder:.9,noseLow:.12,tailLow:.26,noseW:.8,tailW:.93,nose:.6,tail:.18,fendF:.055,fendR:.06,flareF:.03,flareR:.05,wasp:.94,crown:0,crownR:.03,rim:.78,gb:.9,top:[["n0",.3],["n0.06",.4],["n0.5",.56],["f0.0",.68],["f0.4",.77],["f0.9",.8],["r-0.6",.86],["r0.1",.9],["t-0.1",.86],["t0",.78]],roof:[["f0.24",.73],["f0.6",.89],["f1.12",1.1],["f1.5",1.146],["f1.85",1.12],["r-0.2",1.02],["r0.3",.94],["t-0.24",.89]],plateFy:.22,plateRy:.36},wheel:{t:"twin",n:5,w:.12,c:1842463,cal:15763986,r:.3},skin:{ws:"f1.16",rw:"f1.9",noRear:1,trim:"black",hood:"n0.3",dlo:[["f0.56",.83],["f1.08",1.04],["f1.5",1.085],["f1.86",1.05],["r-0.34",.92],["f1.7",.875]],pillars:[],doors:[[["f0.5",.78],["f0.52",.45],["f0.66",.2],["f1.7",.2],["f1.86",.5],["f1.8",.87]]],handles:[],draw(i,t,e){e("front",()=>{i.fill("front",[[.4,.13],[.95,.15],[.98,.36],[.62,.27]],...i.BLK),i.fill("front",[[-.1,.13],[.34,.13],[.3,.2],[-.1,.2]],...i.BLK);for(let n=0;n<3;n++)i.glow("front",[[.62+n*.1,.4+n*.03],[.74+n*.09,.39+n*.035]],.013,"#00ff00",0)}),e("side",()=>{i.fill("side",i.Zs([["f1.62",.3],["f1.72",.82],["r-0.36",.86],["r-0.44",.55],["r-0.6",.3]]),...i.BLK),i.slats("side",i.Zs([["f1.62",.3],["f1.72",.82],["r-0.36",.86],["r-0.44",.55],["r-0.6",.3]]),0,7,"d","rgba(255,255,255,.12)");for(let n=0;n<6;n++){let s=.62+n*.17;i.fill("side",i.Zs([[`f${s}`,.16],[`f${s+.06}`,.16],[`f${s+.14}`,.33-n%2*.05],[`f${s+.05}`,.27]]),...i.BLK)}i.fill("side",i.Zs([["n0.36",.46],["n0.86",.64],["n0.8",.55],["n0.45",.41]]),...i.GLASS);for(let n=0;n<3;n++)i.glow("side",i.Zs([[`n${.42+n*.12}`,.445+n*.03],[`n${.5+n*.12}`,.51+n*.035]]),.014,"#00ff00",0);i.fill("side",i.Zs([["r0.48",.2],["t0",.24],["t0",.5],["r0.52",.42]]),...i.BLK),i.glow("side",i.Zs([["t-0.2",.76],["t0",.74]]),.014,"#ff0000",0)}),e("back",()=>{i.fill("back",[[-.1,.26],[1,.26],[1,.72],[-.1,.76]],...i.BLK),i.slats("back",[[-.1,.5],[1,.5],[1,.7],[-.1,.7]],0,7,"h","rgba(255,255,255,.12)");for(let n=0;n<3;n++)i.glow("back",[[.55+n*.13,.69],[.66+n*.12,.6]],.02,"#ff0000",0);for(let n of[.1,.24])i.line("back",[[n,.55],[n+.001,.55]],.13,"#8d7b5c",[0,.25,1]),i.line("back",[[n,.55],[n+.001,.55]],.1,"#030303",[0,.9,0])}),e("top",()=>{i.fill("top",i.Zs([["f1.92",-.1],["f1.92",.34],["t-0.22",.46],["t-0.22",-.1]]),...i.BLK);for(let n=0;n<5;n++)i.fill("top",i.Zs([[`f${2+n*.26}`,0],[`f${2.12+n*.26}`,0],[`f${2.26+n*.26}`,.38],[`f${2.12+n*.26}`,.38]]),"#fff",[1,.4,0]);i.fill("top",i.Zs([["n0.34",.56],["n0.9",.8],["n0.8",.9],["n0.34",.78]]),...i.GLASS);for(let n=0;n<3;n++)i.glow("top",i.Zs([[`n${.42+n*.14}`,.66+n*.05],[`n${.5+n*.14}`,.8+n*.03]]),.016,"#00ff00",0);i.fill("top",i.Zs([["f0.12",.12],["f-0.3",.2],["f-0.3",.5],["f0.1",.42]]),...i.BLK)})}},extra:(i,t)=>[...t.mirrors(i,.93,i.zf+.7,.19,.1,"black",.08),{g:t.rbox(1.7,.022,.26,.01,0,1.08,i.zT-.14,.12),m:"black"},...[-1,1].map(e=>({g:t.rbox(.025,.22,.2,.01,e*.6,.97,i.zT-.16,.2),m:"black"})),{g:t.rbox(1.76,.02,.2,.008,0,.115,i.zN+.12),m:"black"}]},{id:"dokkaebi",name:"\uB3C4\uAE68\uBE44",kind:"\uC7A5\uB09C\uAFB8\uB7EC\uAE30 \uC804\uAE30\uCC28",say:"\uC804\uAE30\uCC28\uC778\uB370 \uC5D4\uC9C4 \uC18C\uB9AC\uB97C \uD749\uB0B4 \uB0B8\uB2E4. \uBCC0\uC18D\uD558\uB294 \uCC99\uB3C4 \uD55C\uB2E4.",wall:"#2433d6",ink:"#c8ff3e",plate:"66\uD5C8 0666",ev:1,colors:["#2b49e0","#c8ff3e","#f0f0ee","#121318","#d13c8c"],flake:.4,body:{L:4.36,W:1.92,H:1.5,wb:2.76,fo:.78,R:.36,tw:.27,sill:.18,roofW:1.2,shoulder:.93,noseLow:.16,tailLow:.25,noseW:.86,tailW:.92,nose:.4,tail:.24,fendF:.03,fendR:.05,flareF:.07,flareR:.09,wasp:.95,crown:.04,rim:.74,mid:1,top:[["n0",.68],["n0.05",.79],["n0.24",.87],["f0.3",.945],["f0.8",.99],["f1.3",.985],["r-0.1",1.04],["r0.4",1.06],["t-0.06",1.03],["t0",.92]],roof:[["f0.7",.995],["f1.0",1.18],["f1.4",1.41],["f1.85",1.49],["r-0.4",1.475],["r0.22",1.4],["r0.5",1.27],["t-0.12",1.06]],plateFy:.4,plateRy:.5},wheel:{t:"taper",n:5,w:.2,c:1381914,cal:13172542,r:.35,m:.7},skin:{ws:"f1.44",rw:"r0.2",trim:"black",roofCol:["#101114",[0,.2,.1]],flush:1,hood:"n0.16",dlo:[["f0.82",1.02],["f1.36",1.33],["f1.8",1.42],["r-0.4",1.405],["r0.14",1.26],["r0.06",1.12],["r-0.6",1.05]],pillars:["f1.9"],doors:[[["f0.72",.95],["f0.68",.55],["f0.76",.28],["f1.86",.27],["f1.9",.6],["f1.9",1.04]],[["f1.9",.6],["f1.92",.28],["r-0.52",.28],["r-0.42",.6],["r-0.14",.9],["r-0.1",1.08]]],handles:[["f1.72",.9],["r-0.36",.92]],draw(i,t,e){let n=(s,r,o,a,c,l)=>{let h=[];for(let u=0;u<=28;u++){let d=u/28*6.283;h.push([r+Math.cos(d)*a,o+Math.sin(d)*a])}i.glow(s,h,c,l,0)};e("front",()=>{i.fill("front",[[-.1,.62],[.95,.66],[.95,.83],[-.1,.77]],...i.BLK),n("front",.7,.735,.066,.015,"#00ff00"),i.glow("front",[[.7,.7],[.675,.735],[.7,.78],[.722,.735]],0,"#00c000",1,1);for(let s=0;s<6;s++)i.glow("front",[[.05+s*.09,.69],[.07+s*.09,.725]],.01,"#006000",0);i.fill("front",[[-.1,.18],[.6,.18],[.8,.26],[.84,.48],[.7,.44],[.56,.34],[-.1,.34]],...i.BLK),i.line("front",[[-.1,.17],[.86,.17]],.02,"#c8ff3e",[0,.4,0])}),e("side",()=>{i.fill("side",i.Zs([["n0",.83],["n0.36",.83],["n0.3",.7],["n0",.66]]),...i.BLK),i.glow("side",i.Zs([["n0.06",.76],["n0.24",.775]]),.014,"#00ff00",0),i.line("side",i.Zs([["f0.44",.235],["r-0.44",.235]]),.02,"#c8ff3e",[0,.4,0]),i.fill("side",i.Zs([["t-0.24",.99],["t0",.99],["t0",.82],["t-0.2",.82]]),...i.BLK),i.glow("side",i.Zs([["t-0.18",.905],["t0",.905]]),.018,"#ff0000",0)}),e("back",()=>{i.fill("back",[[-.1,.8],[.97,.8],[.97,.99],[-.1,.96]],...i.BLK),n("back",.72,.89,.062,.017,"#ff0000"),i.glow("back",[[.72,.85],[.69,.885],[.72,.93],[.745,.885]],0,"#c00000",1,1);for(let s=0;s<5;s++)i.glow("back",[[.05+s*.1,.87],[.07+s*.1,.9]],.01,"#a00000",0);i.fill("back",[[-.1,.25],[.9,.25],[.92,.42],[-.1,.42]],...i.BLK),i.line("back",[[-.1,.24],[.86,.24]],.02,"#c8ff3e",[0,.4,0])}),e("top",()=>{i.fill("top",i.Zs([["f0.1",.2],["f0.5",.24],["f0.46",.42],["f0.14",.34]]),...i.BLK)})}},extra:(i,t)=>{let e=[...t.mirrors(i,1.06,i.zf+1,.2,.125,"black")];for(let n of[-1,1])e.push({g:t.tube([[n*.4,1.4,i.zr+.3],[n*.48,1.47,i.zr+.44],[n*.54,1.53,i.zr+.58]],.03,16,10),m:"black"});return e.push({g:t.rbox(1.24,.028,.3,.012,0,1.43,i.zr+.4,.14),m:"black"}),e}},{id:"mulgyeol",name:"\uBB3C\uACB0",kind:"\uC804\uAE30 \uCFE0\uD398",say:"\uB465\uAE00\uAC8C \uC774\uC5B4\uC9C0\uB294 \uC120. \uD398\uB2EC \uD558\uB098\uB85C \uBB3C \uD750\uB974\uB4EF \uAC04\uB2E4.",wall:"#2d6c78",ink:"#e9f3ea",plate:"129\uD558 3030",ev:1,colors:["#7fb5ae","#e8e6de","#25424a","#c88f73","#1a1d1f"],flake:.45,body:{L:4.76,W:1.93,H:1.55,wb:2.92,fo:.84,R:.375,tw:.25,sill:.21,roofW:1.18,shoulder:.92,noseLow:.2,tailLow:.3,noseW:.78,tailW:.84,nose:.6,tail:.5,fendF:.03,fendR:.045,flareF:.035,flareR:.05,wasp:.96,crown:.04,rim:.76,top:[["n0",.62],["n0.08",.75],["n0.4",.88],["f0.1",.97],["f0.7",1.03],["f1.5",.985],["r-0.6",1],["r0.1",1.075],["r0.6",1.07],["t-0.1",1.01],["t0",.9]],roof:[["f0.6",1.03],["f0.92",1.2],["f1.4",1.44],["f1.85",1.54],["f2.3",1.545],["r0.0",1.43],["r0.5",1.25],["t-0.22",1.06]],plateFy:.4,plateRy:.54},wheel:{t:"turbine",n:7,w:.2,c:11844539,r:.3},skin:{ws:"f1.46",rw:"r-0.02",roofGlass:1,flush:1,hood:"n0.28",dlo:[["f0.8",1.05],["f1.36",1.36],["f1.85",1.475],["r-0.4",1.445],["r0.1",1.29],["r0.36",1.13],["r0.2",1.1],["r-0.6",1.03],["f1.6",1.015]],pillars:["f1.98"],doors:[[["f0.72",.98],["f0.68",.6],["f0.78",.31],["f1.95",.3],["f1.98",.6],["f1.98",1.02]],[["f1.98",.6],["f1.99",.31],["r-0.52",.31],["r-0.4",.6],["r-0.14",.88],["r-0.04",1.05]]],handles:[["f1.8",.92],["r-0.36",.93]],draw(i,t,e){let n=(s,r,o,a,c,l=0,h=40)=>{let u=[];for(let d=0;d<=h;d++){let f=d/h;u.push([s+(r-s)*f,o+Math.sin(f*c*6.283+l)*a])}return u};e("front",()=>{i.fill("front",[[0,.6],[.9,.66],[.92,.735],[0,.67]],...i.GLASS,1),i.glow("front",n(.02,.9,.665,.018,1.5).map(([s,r],o)=>[s,r+s*.035]),.013,"#00ff00",0),i.fill("front",[[-.1,.21],[.7,.21],[.78,.28],[.6,.33],[-.1,.33]],...i.BLK,0)}),e("side",()=>{let s=n(t.zf+.42,t.zr-.42,.4,.035,1);i.fill("side",[[t.zf+.42,.1],...s,[t.zr-.42,.1]],"#1b2426",[0,.4,.1]),i.fill("side",i.Zs([["n0.05",.7],["n0.5",.81],["n0.5",.86],["n0.05",.76]]),...i.GLASS,1),i.glow("side",n(t.zN+.06,t.zN+.48,.73,.01,1).map(([r,o])=>[r,o+(r-t.zN)*.2]),.012,"#00ff00",0),i.glow("side",n(t.zT-.5,t.zT,.9,.012,1),.014,"#ff0000",0)}),e("back",()=>{i.fill("back",[[-.1,.84],[.98,.86],[.98,.945],[-.1,.92]],...i.GLASS,0),i.glow("back",n(0,.98,.892,.02,1.5),.016,"#ff0000",0),i.fill("back",[[-.1,.3],[.8,.3],[.84,.42],[-.1,.42]],...i.BLK)}),e("top",()=>{i.fill("top",i.Zs([["n0.24",.56],["n0.75",.84],["n0.68",.9],["n0.2",.66]]),...i.GLASS,1),i.glow("top",i.Zs([["n0.28",.62],["n0.5",.77],["n0.68",.85]]),.013,"#00ff00",0,1)})}},extra:(i,t)=>[...t.mirrors(i,1.1,i.zf+1,.2,.12)]},{id:"baram",name:"\uBC14\uB78C",kind:"\uC9C0\uBD95 \uC5C6\uB294 \uACBD\uB7C9 \uC2A4\uD3EC\uCE20\uCE74",say:"\uAC00\uBCCD\uB2E4. \uBA38\uB9AC \uC704\uB85C \uD558\uB298\uC774 \uC9C0\uB098\uAC04\uB2E4. 4\uAE30\uD1B5 \uC218\uB3D9.",wall:"#a9cfe4",ink:"#b3202a",plate:"46\uB9C8 1989",colors:["#b3202a","#9cc3d6","#f1ecdf","#1f3a2e","#15171a"],flake:0,body:{L:3.96,W:1.73,H:1.21,wb:2.32,fo:.76,R:.31,tw:.2,sill:.17,roofW:1,shoulder:.9,noseLow:.17,tailLow:.28,noseW:.72,tailW:.76,nose:.6,tail:.55,planExp:2.1,fendF:.045,fendR:.05,flareF:.02,flareR:.03,wasp:.96,crown:.045,rim:.7,top:[["n0",.46],["n0.07",.58],["n0.35",.7],["f0.1",.79],["f0.7",.865],["f1.1",.85],["r-0.4",.86],["r0.1",.9],["r0.5",.86],["t-0.1",.77],["t0",.68]],roof:[["f0.72",.87],["f1.1",1.18],["f1.2",1.21],["r0.02",.9]],plateFy:.3,plateRy:.42},wheel:{t:"spoke",n:8,w:.12,c:13817043,r:.3,deep:.6},skin:{open:1,ws:"f1.1",rw:"r-0.1",hood:"n0.3",dlo:null,doors:[[["f0.72",.84],["f0.68",.5],["f0.78",.24],["r-0.62",.24],["r-0.46",.5],["r-0.44",.88]]],handles:[["r-0.6",.78]],trim:"chrome",draw(i,t,e){let n=(s,r,o,a,c,l,h)=>{let u=[];for(let d=0;d<24;d++){let f=d/24*6.283,m=Math.cos(f)*a,x=Math.sin(f)*c;u.push([r+m*Math.cos(l)-x*Math.sin(l),o+m*Math.sin(l)+x*Math.cos(l)])}h(u)};e("front",()=>{i.fill("front",[[-.1,.24],[.26,.24],[.4,.3],[.36,.42],[-.1,.44]],...i.BLK,1),i.line("front",[[-.1,.335],[.37,.335]],.012,...i.CHR),n("front",.66,.56,.115,.066,.3,s=>{i.fill("front",s,...i.GLASS)}),n("front",.66,.56,.062,.046,.3,s=>i.glow("front",s,0,"#00ff00",1)),i.fill("front",[[.52,.22],[.72,.24],[.72,.31],[.54,.29]],...i.BLK,1)}),e("side",()=>{n("side",t.zN+.3,.6,.14,.05,.35,s=>i.fill("side",s,...i.GLASS)),i.line("side",i.Zs([["f0.44",.6],["f0.64",.64]]),.03,...i.BLK),n("side",t.zT-.14,.66,.05,.045,0,s=>i.glow("side",s,0,"#ff0000",1))}),e("back",()=>{n("back",.62,.66,.062,.05,0,s=>{i.fill("back",s,"#3a0508",[0,.1,0]),i.glow("back",s,0,"#ff0000",1)}),n("back",.46,.655,.045,.042,0,s=>{i.fill("back",s,"#3a0508",[0,.1,0]),i.glow("back",s,0,"#900000",1)}),i.fill("back",[[-.1,.28],[.6,.28],[.62,.33],[-.1,.34]],...i.BLK),i.line("back",[[.4,.31],[.401,.31]],.09,...i.CHR),i.line("back",[[.4,.31],[.401,.31]],.065,"#050505",[0,.9,0])}),e("top",()=>{n("top",t.zN+.42,.66,.15,.07,.6,s=>i.fill("top",s,...i.GLASS)),n("top",t.zN+.42,.66,.08,.045,.6,s=>i.glow("top",s,0,"#00ff00",1))})}},extra:(i,t)=>{let e=i.zf+.76,n=.66;return[...t.mirrors(i,.93,i.zf+.92,.15,.1,"chrome"),{g:t.tube([[-n,.87,e],[-n+.05,1.12,e+.27],[-n+.12,1.2,e+.36],[0,1.215,e+.36],[n-.12,1.2,e+.36],[n-.05,1.12,e+.27],[n,.87,e]],.017,60),m:"chrome"},...[-1,1].map(s=>({g:t.tube([[s*.34-.18,.86,i.zr-.14],[s*.34-.16,1.06,i.zr-.16],[s*.34,1.12,i.zr-.17],[s*.34+.16,1.06,i.zr-.16],[s*.34+.18,.86,i.zr-.14]],.022,30),m:"chrome"}))]}}];var Bi=(i,t,e=28)=>new Te(i,i,t,e).rotateX(Math.PI/2),je=(i,t,e,n,s,r=0)=>i.rbox(t,e,.003,.0012,n,s,0,0,0,r),Yu={yuseong:{ey:1.115,ez:.36,top:"#23292a",low:"#2c3536",trim:{t:"carbon",c:0,k:9},acc:"#ff6a3d",amb:"#ff6a3d",roof:"#33383a",seat:"#8d3a22",sleeve:"#20282b",metal:"#8d9294",glassRoof:1,dash:{crest:-.262,edgeY:-.33,trimH:.05,hood:.018,hoodW:.24,tilt:.03,drop:.03,wave:.012,wavePh:1.2},vents:[{x:.36,w:.42,h:.018,n:1,y:-.012},{x:.86,w:.26,h:.018,n:1,y:-.012},{x:-.31,w:.16,h:.018,n:1,y:-.012}],cluster:{t:"panel",style:"comet",w:.4,h:.112,curve:.035,z:-.79,y:-.3},screen:{w:.29,h:.115,x:.4,y:-.385,z:-.66,r:.03,rx:-.3,col:{line:"#ff7a4a",bg:"#07100f"}},wheel:{t:3,R:.178,g:.0172,flat:.82,y:-.34,z:-.5,tilt:.33,split:1,mark:1},gear:"stub",console:{y:-.5,rise:.06,w:.23},mark:i=>[Bi(.006,.004).translate(.014,.004,0),...[0,1,2].map(t=>je(i,.03-t*.006,.0022,-.006-t*.002,.009-t*.005,.12))]},solgae:{ey:1.175,ez:.42,top:"#26282b",low:"#4c1a20",trim:{t:"alu",c:"#8c9093",k:2},acc:"#c23a3f",amb:"#ff3b2f",roof:"#3a3d42",seat:"#5a1a20",sleeve:"#a9a8a4",dash:{hood:.05,hoodW:.2,hoodP:5,tilt:.09,trimH:.07},vents:[{x:.3,w:.13,h:.05,n:5},{x:.44,w:.13,h:.05,n:5},{x:-.33,w:.13,h:.05,n:5},{x:1.02,w:.15,h:.05,n:5}],cluster:{t:"dials",w:.32,h:.13,ink:"#f4efe4",needle:"#ff3a24",face:"#0c0c0d",face1:"#1a1b1d",dials:[{x:-.093,y:.002,r:.057,src:"spd",max:280,major:7,minor:4,div:1,fs:.155,label:"km/h"},{x:.093,y:.002,r:.057,src:"rpm",max:8e3,major:8,div:1e3,redFrom:7e3,label:"\xD71000"}],lcd:{w:.052,h:.088,y:0}},screen:{w:.24,h:.125,x:.39,y:-.272,z:-.685,ry:-.3,col:{line:"#ff5b4a",bg:"#121214"}},wheel:{t:3,R:.18,g:.0182,mark:0,split:1},paddle:"black",gear:"lever",console:{x:0},mark:i=>[je(i,.03,.005,-.012,.004,.45),je(i,.03,.005,.012,.004,-.45),je(i,.012,.004,0,-.006)]},gureum:{ey:1.235,ez:.52,top:"#2a3340",low:"#a3947a",trim:{t:"wood",c:"#6a4426",dark:"#26140a",k:1.3,open:1.4,r:.5},acc:"#c8b08a",amb:"#ffd9a0",roof:"#b8ad98",seat:"#a89a80",topT:"leather",sleeve:"#2b3340",metal:"#cfc4ae",dash:{crest:-.265,edgeY:-.32,trimH:.135,hood:.028,hoodW:.25,tilt:0,drop:0,lowY:-.62},vents:[{x:.24,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:.54,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:-.36,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"},{x:1.1,w:.028,h:.1,dir:"v",n:2,m:"metal",frame:"metal"}],cluster:{t:"dials",w:.36,h:.13,ink:"#2b2620",needle:"#8c2f1c",face:"#efe6d2",face1:"#faf4e6",bg:"#20262e",red:"#8c2f1c",ringM:"metal",rim:.06,dials:[{x:-.108,y:0,r:.056,src:"spd",max:260,major:13,minor:2,skip:2,fs:.15,weight:500},{x:.108,y:0,r:.056,src:"rpm",max:7e3,major:7,minor:2,div:1e3,weight:500,redFrom:6200}],lcd:{w:.075,h:.092,bg:"#20262e",ink:"#f3e8cf"}},screen:{w:.215,h:.115,x:.39,y:-.418,z:-.672,rx:-.12,ry:-.06,r:.006,col:{line:"#e9c488",bg:"#1a212a"}},wheel:{t:2,R:.192,g:.0155,col:"#a99c84",hub:"#a99c84",bump:0,y:-.35,tilt:.45},gear:"knob",console:{w:.28,rise:.12,y:-.56},mark:i=>[Bi(.009,.003).translate(-.007,0,0),Bi(.011,.003).translate(.006,.003,0),je(i,.034,.004,0,-.008)],extra:({add:i,KIT:t,prof:e,E:n,face:s})=>{let r=s(n.x+.39,0,0),o=new Dn(.021,.003,10,30);o.translate(r[0],r[1]+.004,r[2]+.01),i("metal",o);let a=Bi(.02,.006);a.translate(r[0],r[1]+.004,r[2]+.008),i("seat",a),i("black",t.rbox(.0018,.013,.002,8e-4,r[0],r[1]+.009,r[2]+.013),t.rbox(.011,.0018,.002,8e-4,r[0]+.004,r[1]+.004,r[2]+.013))}},dambi:{ey:1.045,ez:.38,top:"#2a2824",low:"#4b3a22",trim:{t:"cloth",c:"#7a6428",k:9},acc:"#d39a13",roof:"#35332f",seat:"#6b5524",seatT:"cloth",sleeve:"#7b2d20",metal:"#c5b48a",dash:{crest:-.25,edgeY:-.285,trimH:.085,hood:.045,hoodW:.17,hoodP:2.4,tilt:0,crestZ:-.9,edgeZ:-.69},vents:[{t:"round",x:.27,r:.032},{t:"round",x:.43,r:.032},{t:"round",x:-.29,r:.032},{t:"round",x:.98,r:.032}],cluster:{t:"dials",w:.33,h:.16,y:-.312,ink:"#f6e6a8",needle:"#fff1c4",face:"#121110",face1:"#1d1b18",ringM:"metal",dials:[{x:0,y:.004,r:.07,src:"rpm",max:9e3,major:9,div:1e3,redFrom:8400,fs:.16,skip:1},{x:-.116,y:-.012,r:.043,src:"spd",max:320,major:8,minor:2,skip:2,fs:.2},{x:.116,y:-.012,r:.043,src:"fuel",max:100,major:4,minor:2,fs:.2,label:"\uAE30\uB984",ly:.45}],lcd:{w:.034,h:.036,y:-.034,bg:"#121110",ink:"#f6e6a8"}},wheel:{t:3,R:.176,g:.0175,y:-.33,z:-.5,tilt:.36,mark:1},paddle:"black",gear:"lever",console:{w:.17,y:-.56,rise:.05},rear:{w:.2,h:.05},mark:i=>[je(i,.026,.004,0,.006),je(i,.018,.004,.004,0),je(i,.01,.004,.008,-.006)]},salk:{ey:1.215,ez:.42,top:"#282b25",low:"#34382e",trim:{t:"alu",c:"#5d6350",k:2},acc:"#cfe36a",amb:"#cfe36a",roof:"#3a3d34",seat:"#3a4030",seatT:"cloth",sleeve:"#9a9586",dash:{hood:.036,hoodW:.23,hoodP:8,trimH:.06,tilt:.05,edgeY:-.31,lowY:-.58},vents:[{x:.29,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:.46,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:-.33,w:.14,h:.044,n:6,dir:"v",slant:.35},{x:.98,w:.16,h:.044,n:7,dir:"v",slant:.35}],cluster:{t:"panel",style:"wideDial",w:.33,h:.13,curve:.004},screen:{w:.235,h:.135,x:.39,y:-.268,z:-.69,ry:-.24,r:.006,col:{line:"#cfe36a",bg:"#11140e"}},wheel:{t:3,R:.18,g:.0178,flat:.86,split:1,mark:1},paddle:"black",gear:"stub",console:{y:-.55},mark:i=>[0,1,2].map(t=>je(i,.004,.026-t*.004,-.01+t*.01,0,-.3)),extra:({add:i,KIT:t,E:e})=>{i("black",t.rbox(.05,.05,.04,.02,e.x-.36,e.y-.15,e.z-.76,0,.5));let n=new Dn(.023,.003,8,26);n.rotateY(.5),n.translate(e.x-.35,e.y-.15,e.z-.738),i("metal",n)}},goyo:{ey:1.2,ez:.44,top:"#8d928d",low:"#a5a79f",topT:"cloth",trim:{t:"wood",c:"#c9b28c",dark:"#8b7350",k:1.2,open:.7,r:.7},acc:"#aab4b4",roof:"#b9b9b2",seat:"#a7a8a1",stitch:0,sleeve:"#968c79",metal:"#c4c8c8",glassRoof:1,line:"low",dash:{crest:-.29,edgeY:-.33,trimH:.07,hood:0,tilt:0,drop:0,crestZ:-.95},vents:[{car:1,x:0,w:1.36,h:.01,n:1,y:-.026}],cluster:{t:"strip"},wheel:{t:"one",R:.18,g:.0172,col:"#8b8f8b",hub:"#a3a59f",sq:2.7,bump:0,y:-.355,stitch:0,markM:"metal"},console:{low:1,y:-.68,rise:.02,w:.2},mark:i=>[je(i,.03,.003,0,0)]},dungji:{ey:1.49,ez:.36,top:"#3f4a47",low:"#8f8579",topT:"cloth",lowT:"cloth",trim:{t:"wood",c:"#c39a68",dark:"#6b4826",k:1.4,r:.6},acc:"#e6dcc4",amb:"#fff0cf",roof:"#aaa497",seat:"#a89c8e",seatT:"cloth",sleeve:"#7d8f7a",dash:{crest:-.29,edgeY:-.33,trimH:.07,hood:.03,hoodW:.2,drop:0,tilt:0,crestZ:-.98,lowY:-.62},vents:[{x:.28,w:.12,h:.05,n:4,frame:"metal"},{x:.45,w:.12,h:.05,n:4,frame:"metal"},{x:-.35,w:.12,h:.05,n:4,frame:"metal"},{x:1.06,w:.14,h:.05,n:4,frame:"metal"}],cluster:{t:"panel",style:"calm",w:.27,h:.118,curve:0,cy:-.322},screen:{w:.23,h:.2,x:.4,y:-.325,z:-.675,r:.03,back:"trim",col:{line:"#8fc98a",bg:"#18211f"}},wheel:{t:3,R:.188,g:.0165,col:"#4a4f4c",hub:"#8f8579",y:-.37,z:-.5,tilt:.52},gear:"knob",console:{y:-.66,w:.26,rise:.05},rear:{w:.25,h:.066},mark:i=>[new Dn(.012,.0022,8,24,Math.PI).rotateZ(Math.PI),Bi(.004,.004).translate(-.004,-.003,0),Bi(.004,.004).translate(.005,-.003,0)]},bawi:{ey:1.665,ez:.2,top:"#26231f",low:"#3a352e",trim:{t:"paint",c:"#b8643a",k:2},acc:"#d9a066",roof:"#a09b8f",seat:"#7b6a50",seatT:"cloth",sleeve:"#8a4a2a",metal:"#6f7376",pil:.8,dash:{crest:-.27,edgeY:-.285,trimH:.15,crestZ:-.8,edgeZ:-.7,faceZ:-.69,hood:.012,hoodW:.2,hoodP:8,tilt:0,drop:0,lowY:-.6,lowZ:-.68},vents:[{t:"round",x:.25,r:.04,n:4,m:"black"},{t:"round",x:.53,r:.04,n:4,m:"black"},{t:"round",x:-.33,r:.036,n:4,m:"black"},{t:"round",x:1.08,r:.04,n:4,m:"black"}],cluster:{t:"dials",w:.31,h:.13,cy:-.362,z:-.61,ink:"#2a241c",needle:"#c2481c",face:"#e6dcc4",face1:"#f0e8d5",ringM:"black",rim:.09,dials:[{x:-.088,y:0,r:.053,src:"spd",max:200,major:10,minor:2,skip:2,fs:.19,weight:700},{x:.088,y:0,r:.053,src:"rpm",max:5e3,major:5,minor:4,div:1e3,redFrom:4300,fs:.22,weight:700}],lcd:{w:.05,h:.08,bg:"#15130f",ink:"#ffb347"}},screen:{w:.17,h:.12,x:.39,y:-.375,z:-.673,rx:-.03,ry:0,r:.004,col:{line:"#ffb347",bg:"#17130e"}},wheel:{t:3,R:.197,g:.0185,y:-.375,z:-.47,tilt:.55,col:"#1c1b19"},gear:"stick",console:{y:-.72,w:.22,rise:.03},mark:i=>[je(i,.03,.016,0,-.002),je(i,.016,.01,-.002,.009)],extra:({add:i,KIT:t,E:e,d:n})=>{let s=e.z-.63,r=e.y-.36;i("low",t.tube([[e.x+.72,r,s-.05],[e.x+.74,r,s],[e.x+.9,r,s+.005],[e.x+.98,r,s],[e.x+1,r,s-.05]],.015,24,10));for(let a of[.16,.62,.68,1.16])for(let c of[.02,-.105]){let l=Bi(.0065,.008,6);l.translate(e.x+a,e.y-.335+c-.005,e.z-.7),i("metal",l)}let o=new Vn(.03,20,14);o.translate(e.x+.38,e.y-.245,e.z-.8),i("gloss",o),i("black",t.rbox(.07,.02,.05,.008,e.x+.38,e.y-.272,e.z-.8))}},beom:{ey:.935,ez:.2,ex:.34,top:"#25211c",low:"#2f2a24",trim:{t:"carbon",c:0,k:9},acc:"#f08a12",amb:"#ff8a1c",roof:"#2a251f",seat:"#241f1a",sleeve:"#121212",metal:"#8a7a5e",pil:1.15,dash:{crest:-.235,edgeY:-.29,trimH:.055,hood:.026,hoodW:.19,hoodP:6,tilt:.06,drop:.05,crestZ:-.86,edgeZ:-.66,faceZ:-.65,lowZ:-.52,lowY:-.5},vents:[{x:.24,w:.11,h:.036,n:5,dir:"v",slant:-.6},{x:.42,w:.11,h:.036,n:5,dir:"v",slant:-.6},{x:-.3,w:.11,h:.036,n:5,dir:"v",slant:.6},{x:.86,w:.14,h:.036,n:6,dir:"v",slant:-.6}],cluster:{t:"panel",style:"tiger",w:.3,h:.11,curve:.004,z:-.76,y:-.288},wheel:{t:"V",R:.17,g:.0188,flat:.72,flatT:.9,y:-.315,z:-.46,tilt:.24,mark:1},paddle:"trim",gear:0,console:{y:-.4,rise:-.06,w:.26,z0:-.62},rear:{w:.18,h:.045},mark:i=>[je(i,.004,.022,-.009,0,-.35),je(i,.004,.028,0,0,0),je(i,.004,.022,.009,0,.35)],extra:({add:i,KIT:t,E:e})=>{let n=e.x+.34;for(let s=0;s<5;s++){let r=e.z-.5+0,o=e.y-.385;i("metal",t.tube([[n-.09+s*.045,o,r-.03],[n-.09+s*.045,o+.022,r-.018]],.0036,4,8)),i("black",t.rbox(.03,.006,.03,.002,n-.09+s*.045,o-.002,r-.03))}i("acc",t.rbox(.05,.02,.034,.006,n,e.y-.39,e.z-.42))}},dokkaebi:{ey:1.235,ez:.42,top:"#25273a",low:"#2b2f52",trim:{t:"gloss",c:"#2b49e0",k:2},acc:"#c8ff3e",amb:"#7a5cff",roof:"#2c2e40",seat:"#23264a",seatT:"cloth",sleeve:"#c8ff3e",metal:"#8f96c8",dash:{crest:-.275,edgeY:-.32,trimH:.05,hood:.022,hoodW:.21,wave:0,drop:0,tilt:.05},vents:[{t:"round",x:.31,y:-.09,r:.027,m:"acc"},{t:"round",x:.45,y:-.09,r:.027,m:"acc"},{t:"round",x:-.31,y:-.02,r:.027,m:"acc"},{t:"round",x:1.02,y:-.02,r:.027,m:"acc"}],cluster:{t:"panel",style:"flame",w:.34,h:.128,curve:.012,y:-.312,hz:20},screen:{w:.2,h:.14,x:.39,y:-.27,z:-.685,r:.035,back:"trim",col:{line:"#c8ff3e",bg:"#0d0f1c"}},wheel:{t:3,R:.178,g:.0178,flat:.8,col:"#16171f",mark:1},paddle:"acc",gear:"stub",console:{y:-.6,w:.22},mark:i=>[new Dn(.011,.0024,8,26),je(i,.0045,.011,-.008,.015,.4),je(i,.0045,.011,.008,.015,-.4)]},mulgyeol:{ey:1.29,ez:.42,top:"#1e3336",low:"#97a59d",trim:{t:"cloth",c:"#5f9992",k:9},acc:"#e9f3ea",amb:"#9ff0dc",roof:"#a3aba2",seat:"#a9bfb6",seatT:"cloth",sleeve:"#ab9f8b",glassRoof:1,dash:{crest:-.285,edgeY:-.33,trimH:.085,hood:.014,hoodW:.24,hoodP:2,wave:.024,wavePh:2.6,tilt:0,drop:.02},vents:[{x:.36,w:.5,h:.013,n:1,y:-.02},{x:-.33,w:.14,h:.013,n:1,y:-.02},{x:.98,w:.24,h:.013,n:1,y:-.02}],cluster:{t:"panel",style:"wave",w:.3,h:.108,curve:.016,y:-.312},screen:{w:.155,h:.215,x:.37,y:-.395,z:-.645,rx:-.38,r:.02,col:{line:"#8ff0d6",bg:"#0c1b1d"}},wheel:{t:2,R:.182,g:.0168,col:"#2a4245",hub:"#2a4245",sq:2.3,sqk:.98},gear:"knob",console:{y:-.6,w:.24,rise:.18},mark:i=>[i.tube([[-.016,0,0],[-.008,.005,0],[0,0,0],[.008,-.005,0],[.016,0,0]],.0018,20,6)]},baram:{ey:1.045,ez:.32,ex:.33,top:"#201c19",low:"#5a3420",trim:{t:"paint",c:"#b3202a",k:2},acc:"#e8d9bb",roof:"#333",seat:"#6d3f25",sleeve:"#b5b1a5",metal:"#cfd3d3",dash:{crest:-.25,edgeY:-.27,trimH:.13,hood:.03,hoodW:.16,hoodP:2.4,tilt:0,drop:0,crestZ:-.84,edgeZ:-.67,faceZ:-.67,lowY:-.52,lowZ:-.62},vents:[{t:"round",x:.6,r:.028},{t:"round",x:-.26,r:.028},{t:"round",x:.88,r:.028}],cluster:{t:"dials",w:.3,h:.125,cy:-.335,bg:"#7d1a20",hoodM:"trim",ink:"#23201c",needle:"#b3202a",face:"#efe7d3",face1:"#f8f2e2",ringM:"metal",rim:.08,dials:[{x:-.076,y:0,r:.052,src:"spd",max:220,major:11,minor:2,skip:2,fs:.17,weight:500},{x:.076,y:0,r:.052,src:"rpm",max:8e3,major:8,minor:2,div:1e3,redFrom:7200,weight:500,fs:.19}],lcd:{w:.03,h:.034,bg:"#23201c",ink:"#efe7d3",y:-.03}},wheel:{t:"thin",R:.182,g:.0132,rimM:"wood",col:"#8a4a20",bump:0,y:-.33,z:-.47,tilt:.3,stitch:0,dish:-.012},gear:"stick",console:{y:-.52,w:.17,rise:0},rear:{w:.18,h:.046},mark:i=>[i.tube([[-.016,.004,0],[0,.007,0],[.013,.002,0]],.0016,14,6),i.tube([[-.012,-.004,0],[.002,-.001,0],[.016,-.006,0]],.0016,14,6)],extra:({add:i,KIT:t,E:e,face:n})=>{for(let[s,r]of[[.32,.024],[.4,.024],[.48,.024]]){let o=n(e.x+s,-.095,.004),a=new Dn(r,.0032,8,28);a.translate(...o),i("metal",a);let c=Bi(r,.004);c.translate(...o),i("acc",c),i("black",t.rbox(.0022,r*.8,.003,8e-4,o[0]+r*.2,o[1]+r*.2,o[2]+.004,0,0,-.7))}}}};var vt=(i,t,e)=>i<t?t:i>e?e:i,rt=(i,t,e)=>i+(t-i)*e,Bt=(i,t,e)=>{let n=vt((e-i)/(t-i),0,1);return n*n*(3-2*n)},we=(i,t,e,n)=>rt(i,t,1-Math.exp(-e*n)),Ce=Math.PI*2;function ke(i){let t=i>>>0||1,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,s)=>n+(s-n)*e(),e.int=(n,s)=>Math.floor(n+(s-n+1)*e()),e.pick=n=>n[Math.floor(e()*n.length)],e.sign=()=>e()<.5?-1:1,e}function ir(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function vn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return rt(rt(ir(e,n),ir(e+1,n),o),rt(ir(e,n+1),ir(e+1,n+1),o),a)*2-1}function _i(i,t,e=4){let n=.5,s=0;for(let r=0;r<e;r++)s+=n*vn(i,t),i=i*2.03+11.3,t=t*2.03-7.1,n*=.5;return s}function sr(i){let t=i.length,e=i.map(o=>o[0]),n=i.map(o=>o[1]),s=[],r=[];for(let o=0;o<t-1;o++)s.push((n[o+1]-n[o])/(e[o+1]-e[o]));r[0]=s[0],r[t-1]=s[t-2];for(let o=1;o<t-1;o++)r[o]=s[o-1]*s[o]<=0?0:2*s[o-1]*s[o]/(s[o-1]+s[o]);return o=>{if(o<=e[0])return n[0];if(o>=e[t-1])return n[t-1];let a=0;for(;o>e[a+1];)a++;let c=e[a+1]-e[a],l=(o-e[a])/c,h=l*l,u=h*l;return n[a]*(2*u-3*h+1)+c*r[a]*(u-2*h+l)+n[a+1]*(3*h-2*u)+c*r[a+1]*(u-h)}}var ee=2,Ye=96,vs={coast:{name:"\uD574\uC548\uAE38",limit:60,lanes:1,laneW:3.5,median:0,shoulder:1.6,lamp:0,maxTurn:.95,traffic:.5,tSpeed:15,y0:24,yMin:11,yMax:46,start:0,seg(i,t){let e=i();if(t.n%9===7)return{len:i.range(150,230),k:0,g:0,tag:"tunnel"};if(t.n%9===3)return{len:i.range(110,170),k:i.sign()/420,g:0,tag:"bridge"};if(e<.25)return{len:i.range(60,150),k:0,g:i.range(-.03,.03)};let n=i.range(55,210);return{len:Math.min(n*i.range(.5,1.15),170),k:1/n,turn:!0,g:i.range(-.045,.045)}},profile(i,t,e,n){let s=_i(t*.012,e*.012,4);if(i>0){let o=Bt(0,26+s*10,i);return rt(n-.5,-7,o)+s*3*Bt(4,14,i)*(1-o)}let r=-i;return n+Bt(1.5,9,r)*(3.2+s*3)+Bt(8,70,r)*(26+s*22)+Bt(50,300,r)*(60+50*s)}},pass:{name:"\uACE0\uAC2F\uAE38",limit:50,lanes:1,laneW:3.3,median:0,shoulder:1.1,lamp:0,maxTurn:1.06,traffic:.3,tSpeed:11,y0:300,yMin:120,yMax:700,seg(i,t){let e=i(),s=(Math.floor(t.s/2600)%2?-1:1)*i.range(.03,.078);if(e<.16)return{len:i.range(50,110),k:0,g:s};if(e<.52){let o=i.range(19,32);return{len:o*i.range(1.5,2.3),k:1/o,turn:!0,g:s*.6,tag:"hair"}}let r=i.range(42,120);return{len:r*i.range(.6,1.1),k:1/r,turn:!0,g:s}},side(i){return vn(i*.0011,3.7)>-.1?1:-1},profile(i,t,e,n){let s=_i(t*.014,e*.014,4),r=vn(e*.0016,3.7),o=vt(r*5,-1,1),a=i*o,c=Math.abs(i),l=Bt(.8,7,c)*(2.6+s*2.4)+Bt(5,60,c)*(24+s*16)+Bt(40,280,c)*(90+70*s),h=-Bt(1.5,16,c)*(4+s*2)-Bt(8,80,c)*(30+s*14)-Bt(60,300,c)*(40-70*s);return n+(a>0?rt(0,h,Math.abs(o)):rt(0,l,Math.abs(o)))}},highway:{name:"\uACE0\uC18D\uB3C4\uB85C",limit:110,lanes:3,laneW:3.6,median:2.6,shoulder:3.2,lamp:0,maxTurn:.5,traffic:1.5,tSpeed:27,y0:60,yMin:40,yMax:110,seg(i,t){let e=t.n%7;if(e===4)return{len:i.range(520,900),k:0,g:0,tag:"tunnel"};if(e===2)return{len:i.range(260,420),k:i.sign()/2600,g:0,tag:"bridge"};let n=i.range(750,1900);return{len:i.range(240,520),k:i()<.25?0:1/n,turn:!0,g:i.range(-.026,.026)}},profile(i,t,e,n){let s=_i(t*.006,e*.006,4),r=Math.abs(i),o=vn(e*.004,i>0?9.1:2.3);return n+Bt(1,14,r)*(o*6-1.2)+Bt(20,120,r)*(s*20+4)+Bt(120,420,r)*(55+80*s)}},city:{name:"\uC2DC\uB0B4",limit:50,lanes:2,laneW:3.2,median:0,shoulder:.6,lamp:32,maxTurn:.34,traffic:1.6,tSpeed:12.5,y0:30,yMin:22,yMax:40,cross:288,seg(i,t){if(i()<.45)return{len:i.range(120,260),k:0,g:i.range(-.012,.012)};let e=i.range(260,620);return{len:i.range(70,150),k:1/e,turn:!0,g:i.range(-.015,.015)}},profile(i,t,e,n){return n+.02}},forest:{name:"\uC232\uAE38",limit:30,lanes:1,laneW:2.75,median:0,shoulder:.5,lamp:0,maxTurn:1,dirt:!0,traffic:0,tSpeed:6,y0:200,yMin:120,yMax:420,seg(i,t){if(i()<.22)return{len:i.range(30,80),k:0,g:i.range(-.07,.07)};let e=i.range(20,85);return{len:e*i.range(.6,1.3),k:1/e,turn:!0,g:i.range(-.09,.09)}},profile(i,t,e,n){let s=_i(t*.02,e*.02,4),r=Math.abs(i),o=vn(e*.003,5.1);return n+Bt(.3,3.5,r)*(.35+s*.8)+Bt(3,30,r)*(s*7+(i>0?o:-o)*9)+Bt(30,200,r)*((i>0?o:-o)*40+s*30)}},track:{name:"\uC2DC\uD5D8\uC7A5",limit:0,lanes:2,laneW:4.5,median:0,shoulder:2.5,lamp:0,maxTurn:.1,oneway:!0,traffic:0,tSpeed:0,y0:20,yMin:19,yMax:21,seg(){return{len:2e3,k:0,g:0}},profile(i,t,e,n){let s=Math.abs(i),r=_i(t*.006,e*.006,4);return n-.05+Bt(150,420,s)*(24+50*r)}}},Cl=class{constructor(t,e=7){this.id=t,this.c=vs[t],this.r=ke(e*7919+13);let n=this.c;this.half=n.lanes*n.laneW+n.median/2,this.X=[],this.Y=[],this.Z=[],this.T=[],this.K=[],this.G=[],this.zones=[],this.st={n:0,s:0},this.x=0,this.y=n.y0,this.z=60,this.th=0,this.k=0,this.g=0,this.kt=0,this.gt=0,this.left=160,this.turn=1,this.base=0,this.ensure(1500)}get length(){return this.X.length*ee}ensure(t){let e=this.c;for(;this.X.length*ee<t;){if(this.left<=0){let o=e.seg(this.r,this.st);this.st.n++;let a=o.k;if(o.turn){let l=o.len*o.k,h=this.r()<.74?-this.turn:this.turn;this.th*h>0&&Math.abs(this.th)+l>e.maxTurn&&(h=-h);let u=e.maxTurn-this.th*h;l>u&&(o.len=Math.max(u/o.k,12)),a=o.k*h,this.turn=h}else(o.tag==="tunnel"||o.tag==="bridge")&&(a=o.k);this.kt=a,this.left=o.len,this.gt=o.g||0,this.y>e.yMax-6&&this.gt>0&&(this.gt=-this.gt),this.y<e.yMin+6&&this.gt<0&&(this.gt=-this.gt);let c=this.X.length*ee;this.st.s=c,o.tag&&this.zones.push({type:o.tag,s0:o.tag==="hair"?c:c+26,s1:c+o.len,dir:Math.sign(a)})}let n=e.lanes>1?60:Math.max(Math.abs(this.kt),Math.abs(this.k))>.027?10:18,s=this.kt;Math.abs(this.th+this.k*n)>e.maxTurn&&(this.th+this.k*n)*s>0&&(s=0),this.k+=(s-this.k)*(ee/n),this.g+=(this.gt-this.g)*(ee/45),this.X.push(this.x),this.Y.push(this.y),this.Z.push(this.z),this.T.push(this.th),this.K.push(this.k),this.G.push(this.g);let r=this.th+this.k*ee/2;this.x+=Math.sin(r)*ee,this.z-=Math.cos(r)*ee,this.y+=this.g*ee,this.th+=this.k*ee,this.left-=ee}}at(t,e={}){t=Math.max(0,t),this.ensure(t+10);let n=t/ee,s=Math.floor(n),r=n-s;for(let[o,a]of[["x",this.X],["y",this.Y],["z",this.Z],["th",this.T],["k",this.K],["g",this.G]])e[o]=rt(a[s],a[s+1],r);return e}pos(t,e,n={}){return this.at(t,n),n.x+=Math.cos(n.th)*e,n.z+=Math.sin(n.th)*e,n}project(t,e,n){let s=vt(Math.round(n/ee),1,this.X.length-2),r=1e9,o=s;for(let d=Math.max(0,s-14);d<=Math.min(this.X.length-2,s+14);d++){let f=t-this.X[d],m=e-this.Z[d],x=f*f+m*m;x<r&&(r=x,o=d)}let a=this.T[o],c=t-this.X[o],l=e-this.Z[o],h=c*Math.sin(a)-l*Math.cos(a),u=c*Math.cos(a)+l*Math.sin(a);return{s:o*ee+h,d:u}}zone(t,e){for(let n=this.zones.length-1;n>=0;n--){let s=this.zones[n];if(s.type===e&&t>=s.s0&&t<=s.s1)return s}return null}index(t){let e=0,n=this.Z.length-1;for(;n-e>1;){let s=e+n>>1;this.Z[s]>t?e=s:n=s}return e}height(t,e,n){let s=this.c,r=n===void 0?this.index(e):n,o=Math.abs(t-this.X[r]),a=Math.min(90,Math.ceil(o/ee)+3),c=o>60?4:o>24?2:1,l=1e12,h=r,u=0,d=0;for(let A=Math.max(0,r-a);A<=Math.min(this.X.length-1,r+a);A+=c){let v=t-this.X[A],b=e-this.Z[A],T=v*v+b*b;T<l&&(l=T,h=A);let C=1/(T*T+4);u+=C*this.Y[A],d+=C}let f=u/d,m=this.T[h],x=(t-this.X[h])*Math.cos(m)+(e-this.Z[h])*Math.sin(m)>=0?1:-1,g=Math.sqrt(l),p=this.half+s.shoulder,w=h*ee,y=g-p,_=this.zoneW(w,"tunnel",2)>0;if(y<=(_?2.4:.3)){let A=f-.35,v=this.zoneW(w,"bridge",14);return v>0&&(A-=v*this.bridgeDepth()),A}let E=s.profile(x*y,t,e,f);E=rt(f-.35,E,_?1:Bt(.2,1.6,y));let M=this.zoneW(w,"bridge",22);M>0&&(E=rt(E,Math.min(E,f-this.bridgeDepth()),M*Bt(140,40,y)));let S=this.zoneW(w,"tunnel",2);return S>0&&(E=rt(E,Math.max(E,f+15+_i(t*.02,e*.02,3)*10),S)),E}bridgeDepth(){return this.id==="coast"?40:22}zoneW(t,e,n){let s=0;for(let r=this.zones.length-1;r>=0;r--){let o=this.zones[r];if(o.type===e){if(o.s1<t-60)break;s=Math.max(s,Bt(o.s0-.01,o.s0+n,t)*(1-Bt(o.s1-n,o.s1+.01,t)))}}return s}};var se={uTime:{value:0},uFogA:{value:new Ct},uFogS:{value:new Ct},uSun:{value:new O(0,1,0)},uFogD:{value:.001},uWet:{value:0},uSnow:{value:0},uLamp:{value:new Ee(32,8,8.5,0)},uLampC:{value:new Ct(1,.78,.5)},uLampP:{value:Array.from({length:4},()=>new Ee(0,-100,0,0))},uHLp:{value:new O},uHLf:{value:new O(0,0,-1)},uHLr:{value:new O(1,0,0)},uHL:{value:0},uHLc:{value:new Ct(1,.97,.9)},uBrake:{value:0},uTunC:{value:new Ct(1,.8,.52)},uCar:{value:new ue},uCabin:{value:new Ee(1,1,1.3,-.5)},uTunIn:{value:0},uAmb:{value:new Ct(0,0,0)}},Mh={dawn:{name:"\uC0C8\uBCBD",sun:[-.85,.09,-.52],sunC:[1,.66,.5],sunI:1.5,top:[.16,.25,.46],mid:[.5,.55,.68],hor:[.93,.74,.66],glow:[1,.55,.35],gnd:[.2,.2,.22],fog:.0021,exp:1.12,env:.75,stars:.1,night:.35,cloud:.5},day:{name:"\uB0AE",sun:[.5,.68,-.38],sunC:[1,.955,.88],sunI:3.6,top:[.13,.32,.68],mid:[.36,.58,.86],hor:[.74,.84,.93],glow:[1,.95,.85],gnd:[.25,.26,.24],fog:85e-5,exp:.92,env:.8,stars:0,night:0,cloud:.48},dusk:{name:"\uD574\uC9C8\uB158",sun:[.36,.115,-.92],sunC:[1,.56,.27],sunI:3,top:[.13,.2,.42],mid:[.52,.42,.52],hor:[1,.6,.35],glow:[1,.42,.14],gnd:[.18,.15,.15],fog:.00125,exp:1,env:.75,stars:.05,night:.3,cloud:.55},night:{name:"\uBC24",sun:[-.4,.6,-.5],sunC:[.5,.62,.95],sunI:.16,top:[.006,.011,.028],mid:[.014,.022,.046],hor:[.04,.05,.08],glow:[.05,.06,.1],gnd:[.008,.009,.012],fog:.0016,exp:1.35,env:1,stars:1,night:1,cloud:.4}},Zu={clear:{name:"\uB9D1\uC74C"},rain:{name:"\uBE44"},snow:{name:"\uB208"}},$u=`
uniform vec3 uFogA, uFogS, uSun; uniform float uFogD;
vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
`,Dx=`
varying vec3 vDir; uniform vec3 top,mid,hor,glow,gnd,sunC; uniform float stars,cloud,uTime,overcast,ridge,ridge2,sea,sunDisk; uniform vec3 ridgeC;
${$u}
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
}`,Fx=new O,Ux=new O,kx=new O,Il=class{constructor(t){this.renderer=t,this.u={top:{value:new Ct},mid:{value:new Ct},hor:{value:new Ct},glow:{value:new Ct},gnd:{value:new Ct},sunC:{value:new Ct},stars:{value:0},cloud:{value:.5},overcast:{value:0},ridge:{value:1},ridge2:{value:1},sea:{value:0},sunDisk:{value:1},ridgeC:{value:new Ct(.1,.14,.17)},uTime:se.uTime,uFogA:se.uFogA,uFogS:se.uFogS,uSun:se.uSun,uFogD:se.uFogD},this.mat=new Oe({uniforms:this.u,side:Ke,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vDir; void main(){ vDir=position; gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:Dx}),this.mesh=new Ft(new Vn(10,32,24),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,this.sun=new hs(16777215,3),this.sun.castShadow=!0,this.hemi=new cs(16777215,4478276,.4),this.pm=new Ni(t),this.env=null}shadow(t,e){let n=this.sun.shadow;n.mapSize.set(t,t);let s=n.camera;s.left=s.bottom=-e,s.right=s.top=e,s.near=1,s.far=160,n.bias=-35e-5,n.normalBias=.022,n.radius=2.2,s.updateProjectionMatrix()}set(t,e,n){let s=Mh[t],r=this.u,o=e==="clear"?0:e==="rain"?.92:.86;this.t=s,this.over=o;let a=(c,l)=>c.value.setRGB(l[0],l[1],l[2]);if(a(r.top,s.top),a(r.mid,s.mid),a(r.hor,s.hor),a(r.glow,s.glow),a(r.gnd,s.gnd),a(r.sunC,s.sunC),o){let c=(h,u)=>{let d=h.value,f=d.r*.3+d.g*.5+d.b*.2;d.lerp(new Ct(f*.94,f*.99,f*1.05),.75).multiplyScalar(u)},l=e==="rain"?.62:.86;c(r.top,l*1.4),c(r.mid,l),c(r.hor,l),r.glow.value.multiplyScalar(.12),c(r.gnd,.9)}n==="city"&&t==="night"&&(r.hor.value.setRGB(.11,.09,.09),r.mid.value.setRGB(.03,.032,.05)),r.stars.value=s.stars*(1-o),r.cloud.value=o?.75:s.cloud,r.overcast.value=o,r.sea.value=n==="coast"?1:0,r.ridge.value=n==="coast"?.5:n==="city"?.75:n==="pass"?1.5:1,r.ridgeC.value.copy(r.mid.value).multiplyScalar(.34),r.sunDisk.value=o?0:t==="night"?3:24,se.uSun.value.set(...s.sun).normalize(),se.uFogA.value.copy(r.hor.value).lerp(r.mid.value,.32),se.uFogS.value.copy(se.uFogA.value).lerp(r.glow.value,o?0:.62),t==="day"&&!o&&se.uFogS.value.copy(se.uFogA.value).multiplyScalar(1.12),se.uFogD.value=s.fog*(e==="rain"?2.6:e==="snow"?3.6:1)*(n==="forest"?1.7:n==="highway"?.8:1),se.uWet.value=e==="rain"?1:0,se.uSnow.value=e==="snow"?1:0,this.sunI=s.sunI*(1-o*.94),this.sun.color.setRGB(...s.sunC),this.sun.intensity=this.sunI,this.sun.castShadow=this.sunI>.4,this.hemi.color.copy(r.mid.value).lerp(r.hor.value,.4),this.hemi.groundColor.copy(r.gnd.value),this.hemi.intensity=t==="night"?1.3:.85,this.night=Math.max(s.night,o*.35),this.exposure=s.exp*(o?1.12:1),this.bakeEnv(s.env)}bakeEnv(t){let e=new jn,n=this.mesh.clone();e.add(n);let s=this.u.sunDisk.value;this.u.sunDisk.value=Math.min(s,6);let r=this.env;this.env=this.pm.fromScene(e,.012,.1,100),this.u.sunDisk.value=s,r&&r.dispose(),this.envI=t}follow(t,e=t){this.mesh.position.copy(t);let n=se.uSun.value;if(this.sun.castShadow){let s=this.sun.shadow.camera,r=(s.right-s.left)/this.sun.shadow.mapSize.x,o=Fx.set(0,1,0).cross(n).normalize(),a=Ux.crossVectors(n,o),c=Math.round(e.dot(o)/r)*r,l=Math.round(e.dot(a)/r)*r,h=e.dot(n);e=kx.set(0,0,0).addScaledVector(o,c).addScaledVector(a,l).addScaledVector(n,h)}this.sun.position.set(e.x+n.x*80,e.y+n.y*80,e.z+n.z*80),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld()}};function fe(i,t={}){return i.fog=!1,i.onBeforeCompile=e=>{for(let r in se)e.uniforms[r]=se[r];t.uniforms&&Object.assign(e.uniforms,t.uniforms);let n=[];t.rd&&n.push("#define RD"),t.ird&&n.push("#define IRD"),t.cabin&&n.push("#define CABIN"),t.road&&n.push("#define ROAD"),t.ground&&n.push("#define GROUND"),t.near&&n.push("#define NEARL"),t.retro&&n.push("#define RETRO"),t.snow&&n.push("#define SNOWY"),t.tun&&n.push("#define TUN"),t.define&&n.push(t.define);let s=n.join(`
`)+`
`;e.vertexShader=s+e.vertexShader.replace("#include <common>",`#include <common>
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
}`),e.fragmentShader=s+e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vWn; varying vec4 vRd;
uniform float uTime,uWet,uSnow,uHL,uTunIn; uniform vec4 uLamp; uniform vec3 uLampC,uHLp,uHLf,uHLr,uHLc,uTunC,uAmb; uniform vec4 uLampP[4]; uniform mat4 uCar; uniform vec4 uCabin;
${$u}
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
#include <opaque_fragment>`),i.userData.shader=e},i.customProgramCacheKey=()=>JSON.stringify([t.rd,t.ird,t.cabin,t.road,t.ground,t.near,t.retro,t.snow,t.tun,t.define,t.key])+(t.frag||"").length+(t.emis||"").length+(t.vert||"").length+(t.rough||"").length,i}var fo=new O;function kn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;fo.copy(t),fo[n]=0,fo.normalize();let l=.5*o/(o+a),h=1-fo.angleTo(i)/c;return Math.sign(fo[e])===1?h*l:a/(o+a)+l+l*(1-h)}var po=class i extends Je{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new O,l=new O,h=new O(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new O,g=.5/o;for(let p=0,w=0;p<u.length;p+=3,w+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[w+0]=kn(x,l,"z","y",r,n),f[w+1]=1-kn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[w+0]=1-kn(x,l,"z","y",r,n),f[w+1]=1-kn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[w+0]=1-kn(x,l,"x","z",r,t),f[w+1]=kn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[w+0]=1-kn(x,l,"x","z",r,t),f[w+1]=1-kn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[w+0]=1-kn(x,l,"x","y",r,t),f[w+1]=1-kn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[w+0]=kn(x,l,"x","y",r,t),f[w+1]=1-kn(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Xn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new te,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Ju(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=Ju(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Ju(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new me(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var yn="'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif";function Ze(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function He(i,t={}){let e=new Or(i);return e.colorSpace=t.linear?Fn:nn,e.anisotropy=t.aniso||4,t.repeat&&(e.wrapS=e.wrapT=ns),e}function _s(i){return i.onUpdate=()=>{let t=i.image;t&&t.width>1&&!_s.keep&&(i.onUpdate=null,t.width=t.height=1)},i}function ys(i,t,e,n={}){let s=new Hs(i,t,e,xn);return s.colorSpace=n.srgb?nn:Fn,s.wrapS=s.wrapT=n.clamp?Zn:ns,s.magFilter=sn,s.minFilter=ti,s.generateMipmaps=!0,s.anisotropy=n.aniso||8,s.needsUpdate=!0,s}function rr(i,t,e){let n=Array.from({length:t*t},()=>e()),s=new Float32Array(i*i);for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=o/i*t,c=r/i*t,l=Math.floor(a),h=Math.floor(c),u=a-l,d=c-h;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=(m,x)=>n[x%t*t+m%t];s[r*i+o]=rt(rt(f(l,h),f(l+1,h),u),rt(f(l,h+1),f(l+1,h+1),u),d)}return s}function Pl(i,t,e){let n=new Uint8Array(t*t*4),s=(r,o)=>i[(o+t)%t*t+(r+t)%t];for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=(s(o-1,r)-s(o+1,r))*e,c=(s(o,r-1)-s(o,r+1))*e,l=Math.hypot(a,c,1),h=(r*t+o)*4;n[h]=(a/l*.5+.5)*255,n[h+1]=(c/l*.5+.5)*255,n[h+2]=(1/l*.5+.5)*255,n[h+3]=255}return n}function Ku(){let t=ke(5),e=rr(256,128,t),n=rr(256,32,t),s=rr(256,6,t),r=new Float32Array(256*256),o=new Uint8Array(256*256*4);for(let a=0;a<256*256;a++){let c=t();r[a]=e[a]*.6+c*.5+n[a]*.2;let l=108+(e[a]-.5)*30+(c-.5)*30+(n[a]-.5)*14+(s[a]-.5)*14+(c>.99?34:0);o[a*4]=l,o[a*4+1]=l,o[a*4+2]=l*1.015,o[a*4+3]=255}return{map:ys(o,256,256,{srgb:!0,aniso:8}),normalMap:ys(Pl(r,256,.7),256,256)}}function ju(){let t=ke(9),e=rr(256,100,t),n=rr(256,24,t),s=rr(256,5,t),r=new Float32Array(256*256),o=new Uint8Array(256*256*4);for(let a=0;a<256*256;a++){r[a]=e[a]*.7+n[a]*.8;let c=128+(e[a]-.5)*110+(n[a]-.5)*60+(s[a]-.5)*30;o[a*4]=vt(c,0,255),o[a*4+1]=vt(c*1,0,255),o[a*4+2]=vt(c*.95,0,255),o[a*4+3]=255}return{map:ys(o,256,256,{srgb:!0}),normalMap:ys(Pl(r,256,1.6),256,256)}}function Qu(i=1){let e=ke(21),n=new Float32Array(256*256).fill(9),s=[];for(let c=0;c<900;c++)s.push([e()*256,e()*256]);let r=16,o={};for(let c of s){let l=Math.floor(c[0]/r)+","+Math.floor(c[1]/r);(o[l]=o[l]||[]).push(c)}let a=256/r;for(let c=0;c<256;c++)for(let l=0;l<256;l++){let h=99,u=99,d=Math.floor(l/r),f=Math.floor(c/r);for(let m=-1;m<2;m++)for(let x=-1;x<2;x++)for(let g of o[(d+x+a)%a+","+(f+m+a)%a]||[]){let p=Math.abs(g[0]-l),w=Math.abs(g[1]-c);p>256/2&&(p=256-p),w>256/2&&(w=256-w);let y=Math.hypot(p,w);y<h?(u=h,h=y):y<u&&(u=y)}n[c*256+l]=Math.min((u-h)/3,1)+e()*.08}return ys(Pl(n,256,1.4*i),256,256)}function tf(){let t=ke(4),e=new Float32Array(16384);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=s%8,o=n%8,a=(Math.floor(s/8)+Math.floor(n/8))%2;e[n*128+s]=Math.sin(a?(r+.5)/8*3.14:(o+.5)/8*3.14)+t()*.35}return ys(Pl(e,128,1.3),128,128)}function ef(i,t,e=1,n=1){let[s,r]=Ze(512,256),o=ke(e);r.fillStyle=i,r.fillRect(0,0,512,256);for(let a=0;a<230;a++){let c=o()*256,l=o()*.22+.03;r.strokeStyle=o()<.72?t:"#fff3da",r.globalAlpha=o()<.72?l:l*.35,r.lineWidth=o()*1.8+.3,r.beginPath();let h=o()*9,u=o()*5+1;for(let d=0;d<=512;d+=16)r.lineTo(d,c+Math.sin(d/512*6.28+h)*u+Math.sin(d/256*6.28+c*.03)*3);r.stroke()}r.globalAlpha=.5*n,r.strokeStyle=t;for(let a=0;a<700;a++){let c=o()*512,l=o()*256;r.lineWidth=.6,r.beginPath(),r.moveTo(c,l),r.lineTo(c+4+o()*14,l),r.stroke()}return r.globalAlpha=1,He(s,{repeat:!0})}function nf(){let[i,t]=Ze(64,64);t.fillStyle="#0c0d0f",t.fillRect(0,0,64,64);for(let e=0;e<8;e++)for(let n=0;n<8;n++){let s=(n+e)%4<2,r=s?t.createLinearGradient(n*8,0,n*8+8,0):t.createLinearGradient(0,e*8,0,e*8+8);r.addColorStop(0,"#15171a"),r.addColorStop(.5,s?"#3a3e44":"#25282d"),r.addColorStop(1,"#101214"),t.fillStyle=r,t.fillRect(n*8,e*8,8,8)}return He(i,{repeat:!0})}function sf(){let[t,e]=Ze(1024,512),n=ke(77),s=(f,m,x)=>{e.save(),e.translate(f*256,m*256),e.beginPath(),e.rect(2,2,252,252),e.clip(),x(),e.restore()},r=(f,m,x,g,p,w)=>{e.save(),e.translate(f,m),e.rotate(p),e.fillStyle=w,e.beginPath(),e.moveTo(-x,0),e.quadraticCurveTo(0,-g,x,0),e.quadraticCurveTo(0,g,-x,0),e.fill(),e.restore()},o=(f,m=0)=>`rgb(${vt(f*.94+m,0,255)|0},${vt(f,0,255)|0},${vt(f*.72,0,255)|0})`;s(0,0,()=>{e.strokeStyle="rgb(66,56,44)";for(let f=0;f<16;f++){let m=n()*6.28,x=40+n()*70;e.lineWidth=2.4,e.beginPath(),e.moveTo(128,134),e.quadraticCurveTo(128+Math.cos(m)*x*.5+n()*12,134+Math.sin(m)*x*.5,128+Math.cos(m)*x,134+Math.sin(m)*x),e.stroke()}for(let f=0;f<3;f++)for(let m=0;m<420;m++){let x=n()*6.28,g=Math.pow(n(),.55)*116*(.72+.28*Math.sin(x*5+1)),p=128+Math.cos(x)*g,w=128+Math.sin(x)*g*.92;r(p,w,5+n()*5,3.4+n()*3,n()*6.28,o(70+f*42+(128-w)*.32+n()*46,n()*12))}}),s(1,0,()=>{for(let f=0;f<15;f++){let m=-.1+f/14*3.34+(n()-.5)*.2,x=70+n()*52,g=Math.cos(m)*x,p=-Math.sin(m)*x*.86+40;e.strokeStyle="rgb(80,62,46)",e.lineWidth=2.2,e.beginPath(),e.moveTo(128,168),e.lineTo(128+g,128+p),e.stroke();for(let w=0;w<90;w++){let y=.2+n()*.85,_=128+g*y,E=168+(p-40)*y,M=m+(n()-.5)*2.6,S=11+n()*13;e.strokeStyle=o(64+n()*86+(128-E)*.25,0),e.lineWidth=1.3,e.beginPath(),e.moveTo(_,E),e.lineTo(_+Math.cos(M)*S,E-Math.sin(M)*S),e.stroke()}}}),s(2,0,()=>{e.strokeStyle="rgb(74,62,50)",e.lineWidth=9,e.beginPath(),e.moveTo(128,256),e.lineTo(128,130),e.stroke(),e.lineWidth=4;for(let m=0;m<7;m++)e.beginPath(),e.moveTo(128,190-m*9),e.lineTo(128+(m%2?1:-1)*(36+n()*26),140-m*11),e.stroke();let f=[];for(let m=0;m<15;m++){let x=n()*6.28,g=Math.sqrt(n());f.push([128+Math.cos(x)*g*68,100+Math.sin(x)*g*62,26+n()*20])}f.sort((m,x)=>x[1]-m[1]);for(let[m,x,g]of f)for(let p=0;p<230;p++){let w=n()*6.28,y=Math.pow(n(),.6)*g,_=m+Math.cos(w)*y,E=x+Math.sin(w)*y;r(_,E,2.6+n()*2.6,2+n()*1.6,n()*6.28,o(66+(x+g-E)/g*46+(128-x)*.34+n()*40,n()*10))}}),s(3,0,()=>{e.strokeStyle="rgb(78,60,46)",e.lineWidth=6,e.beginPath(),e.moveTo(128,256),e.lineTo(128,20),e.stroke();for(let f=0;f<26;f++){let m=226-f*8.3,x=(1-f/27)*78*(.8+n()*.35)+4;for(let g=0;g<120;g++){let p=(n()-.5)*2,w=128+p*x,y=m+Math.abs(p)*x*.34-n()*8;e.strokeStyle=o(48+(1-Math.abs(p))*26+n()*62,0),e.lineWidth=1.5,e.beginPath(),e.moveTo(w,y),e.lineTo(w+(p>0?1:-1)*(3+n()*7),y+3+n()*5),e.stroke()}}}),s(0,1,()=>{for(let f=0;f<260;f++){let m=14+n()*228,x=60+n()*165*(1-Math.abs(m-128)/190),g=(n()-.5)*60;e.strokeStyle=o(74+n()*118,8+n()*26),e.lineWidth=1.6+n()*2.2,e.beginPath(),e.moveTo(m,256),e.quadraticCurveTo(m+g*.2,256-x*.6,m+g,256-x),e.stroke()}}),s(1,1,()=>{for(let f=0;f<60;f++){let m=40+n()*176,x=130+n()*105,g=(n()-.3)*70;e.strokeStyle=`rgb(${150+n()*50|0},${132+n()*40|0},${88+n()*30|0})`,e.lineWidth=1.8,e.beginPath(),e.moveTo(m,256),e.quadraticCurveTo(m,256-x*.7,m+g,256-x),e.stroke();for(let p=0;p<24;p++){let w=n();e.strokeStyle=`rgba(${220+n()*35|0},${206+n()*30|0},${176+n()*30|0},.9)`,e.lineWidth=1.5;let y=m+g*(.72+w*.32),_=256-x*(.8+w*.22);e.beginPath(),e.moveTo(y,_),e.lineTo(y+4+n()*12,_+3+n()*9),e.stroke()}}}),s(2,1,()=>{for(let f=0;f<3;f++)for(let m=0;m<520;m++){let x=n()*3.3-.08,g=Math.pow(n(),.5)*(88+22*Math.sin(x*6)),p=128+Math.cos(x)*g*1.08,w=246-Math.sin(x)*g*1.35;r(p,w,4+n()*4,2.6+n()*2.4,n()*6.28,o(58+f*36+(250-w)*.3+n()*42,n()*10))}}),s(3,1,()=>{let f=(m,x,g,p,w)=>{if(p<6)return;let y=m+Math.cos(g)*p,_=x-Math.sin(g)*p;e.strokeStyle=`rgb(${88+n()*24|0},${76+n()*20|0},${66+n()*16|0})`,e.lineWidth=w,e.beginPath(),e.moveTo(m,x),e.lineTo(y,_),e.stroke();let E=w>5?3:2;for(let M=0;M<E;M++)f(y,_,g+(n()-.5)*1.25,p*(.66+n()*.2),w*.66)};f(128,256,1.57,54,9)});let a=e.getImageData(0,0,256*4,256*2),c=a.data,l=[];for(let f=0;f<2;f++)for(let m=0;m<4;m++){let x=0,g=0,p=0,w=0;for(let y=0;y<256;y+=3)for(let _=0;_<256;_+=3){let E=((f*256+y)*256*4+m*256+_)*4;c[E+3]>200&&(x+=c[E],g+=c[E+1],p+=c[E+2],w++)}l.push([x/w,g/w,p/w])}let h=new Uint8Array(c.length),u=256*4,d=256*2;for(let f=0;f<d;f++)for(let m=0;m<u;m++){let x=(f*u+m)*4,g=((d-1-f)*u+m)*4,p=l[(f>=256?4:0)+Math.floor(m/256)],w=c[x+3]/255;for(let y=0;y<3;y++)h[g+y]=rt(p[y],c[x+y],w>.02?1:0);h[g+3]=c[x+3]}return ys(h,u,d,{srgb:!0,clamp:!0,aniso:2})}function rf(){let[i,t]=Ze(64,64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.12,"rgba(255,255,255,.62)"),e.addColorStop(.35,"rgba(255,255,255,.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),He(i)}var de={W:2048,H:1024,side:[0,0,1536,560],top:[0,568,1536,448],front:[1544,0,500,500],back:[1544,512,500,500]};function go(i){let t=-i.wb/2,e=i.wb/2,n=t-i.fo,s=n+i.L,r=i.W/2,o={b:i,zf:t,zr:e,zN:n,zT:s,w2:r},a=x=>typeof x=="string"?{n,t:s,f:t,r:e}[x[0]]+parseFloat(x.slice(1)||0):x;o.top=sr(i.top.map(([x,g])=>[a(x),g])),o.roof=sr(i.roof.map(([x,g])=>[a(x),g])),o.gz0=a(i.roof[0][0]),o.gz1=a(i.roof[i.roof.length-1][0]);let c=i.nose||.5,l=i.tail||.35,h=i.noseW||.8,u=i.tailW||.86,d=i.planExp||2.4;o.w=x=>{let g=1;x<n+c&&(g=rt(h,1,Math.pow(1-Math.pow(1-vt((x-n)/c,0,1),d),1/d))),x>s-l&&(g=Math.min(g,rt(u,1,Math.pow(1-Math.pow(1-vt((s-x)/l,0,1),d),1/d))));let p=rt(1,i.wasp||1,Math.exp(-Math.pow((x-(t+e)/2)/.75,2)));return r*g*p};let f=i.noseLow||.24,m=i.tailLow||.3;return o.arch=i.R*1.09,o.bot=x=>{let g=i.sill;g=rt(g,f,1-Bt(n,t-o.arch*.9,x)),g=rt(g,m,Bt(e+o.arch*.9,s,x));for(let p of[t,e]){let w=Math.abs(x-p);w<o.arch&&(g=Math.max(g,i.R+Math.sqrt(o.arch*o.arch-w*w)-0))}return g},o.flare=x=>(i.flareF??.03)*Math.exp(-Math.pow((x-t)/(i.R*1.5),2))+(i.flareR??.04)*Math.exp(-Math.pow((x-e)/(i.R*1.6),2)),o.fend=x=>(i.fendF||0)*Math.exp(-Math.pow((x-t)/.55,2))+(i.fendR||0)*Math.exp(-Math.pow((x-e)/.6,2)),o}var hf=(i,t)=>{let e=i.length-1,n=t*e,s=Math.min(Math.floor(n),e-1),r=n-s,o=f=>i[vt(f,0,e)],a=Nx(1-r)/6,c=(3*r*r*r-6*r*r+4)/6,l=(-3*r*r*r+3*r*r+3*r+1)/6,h=r*r*r/6,u=s===0?[2*i[0][0]-i[1][0],2*i[0][1]-i[1][1]]:o(s-1),d=s===e-1?[2*i[e][0]-i[e-1][0],2*i[e][1]-i[e-1][1]]:o(s+2);return[a*u[0]+c*o(s)[0]+l*o(s+1)[0]+h*d[0],a*u[1]+c*o(s)[1]+l*o(s+1)[1]+h*d[1]]},Nx=i=>i*i*i;function or(i,t,e){let n=i.b,s=i.w(t),r=i.bot(t),o=Math.max(i.top(t),r+.03),a=o-r,c=i.flare(t),l=i.fend(t),h=n.shoulder||.93,u=f=>r+a*f,d=n.crown??.035;return hf([[s*.93,r],[s*.985+c*.7,u(.1)],[s+c,u(.36)],[s*(n.mid||.985)+c*.8,u(.62)],[s*rt(1,h,.35)+c*.6,u(.86)+l*.5],[s*h*.97+c*.2,o+l*1.1],[s*.66,o+d*.35+l*.35],[s*.33,o+d*.85],[0,o+d]],e)}function bi(i,t,e){let n=i.b,s=i.top(t)+(n.crown??.035)*.2,r=Math.max(i.roof(t),s+.004),o=r-s,a=i.w(t)*(n.shoulder||.93)*(n.gb||.95),c=n.H-i.top(0),l=rt(a,n.roofW/2,vt(o/c,0,1)),h=vt(o/.3,0,1),u=(n.crownR??.05)*vt(o/.4,0,1);return hf([[a,s],[rt(a,l,.4),s+(o-u)*.42],[rt(a,l,.86),s+(o-u)*.86],[l-.05*h,s+o-u*.8],[l*.62,r-u*.22],[l*.3,r],[0,r]],e)}var wh=(i,t,e,n,s)=>{t[e*2]=(de[i][0]+vt(n,.004,.996)*de[i][2])/de.W,t[e*2+1]=1-(de[i][1]+vt(s,.007,.993)*de[i][3])/de.H},uf=(i,t,e,n,s,r,o)=>{s=Math.abs(s),t==="side"?wh(t,e,n,(o-i.zN)/i.b.L,1-r/2.05):t==="top"?wh(t,e,n,(o-i.zN)/i.b.L,s/1.1):wh(t,e,n,s/1.1,1-r/2.05)};function af(i,t,e,n,s){let r=n+1,o=e.length,a=new Float32Array(o*r*3),c=[];e.forEach((y,_)=>{for(let E=0;E<=n;E++){let M=t(i,y,E/n);a.set([M[0],M[1],y],(_*r+E)*3)}});for(let y=0;y<o-1;y++)for(let _=0;_<n;_++){let E=y*r+_;c.push(E,E+1,E+r,E+1,E+r+1,E+r)}let l=new te;l.setAttribute("position",new me(a,3)),l.setIndex(c),l.computeVertexNormals();let h=l.attributes.normal;for(let y=0;y<o;y++){let _=y*r+n,E=h.getY(_),M=h.getZ(_),S=Math.hypot(E,M)||1;h.setXYZ(_,0,E/S,M/S)}let u=(y,_)=>{let E=[0,0,0];for(let S of[y*r+_,y*r+_+1,(y+1)*r+_,(y+1)*r+_+1])E[0]+=h.getX(S),E[1]+=h.getY(S),E[2]+=h.getZ(S);let M=Math.hypot(...E)||1;return E.map(S=>S/M)},d=0;for(;e[d]<(e[0]+e[o-1])/2;)d++;let f=0;for(;f<n&&u(d,f)[1]<.62;)f++;let m=e.map((y,_)=>{if(_>=o-1||t!==or)return 0;let E=0,M=0;for(let S=1;S<f;S++){let A=u(_,S);E+=Math.abs(A[0]),M+=Math.abs(A[2])}return M>E?_<o/2?1:2:0}),x=[],g=[],p=[];for(let y of[1,-1])for(let _=0;_<o-1;_++)for(let E=0;E<n;E++){if(s&&!s((e[_]+e[_+1])/2,(E+.5)/n))continue;let M=u(_,E),S=E>=f?"top":"side";m[_]?S=M[1]>.5?"top":m[_]===1?"front":"back":S==="top"&&M[1]<.42&&t===or&&(S=M[2]<0?"front":"back");let A=_*r+E,v=y>0?[A,A+1,A+r,A+1,A+r+1,A+r]:[A,A+r,A+1,A+1,A+r,A+r+1];for(let b of v){let T=a[b*3],C=a[b*3+1],P=a[b*3+2];x.push(T*y,C,P),g.push(h.getX(b)*y,h.getY(b),h.getZ(b)),uf(i,S,p,p.length/2,T,C,P)}}let w=new te;return w.setAttribute("position",new Nt(x,3)),w.setAttribute("normal",new Nt(g,3)),w.setAttribute("uv",new Nt(p,2)),w}function Bx(i,t,e){let n=i.toNonIndexed(),s=n.attributes.position,r=new Float32Array(s.count*2);for(let o=0;o<s.count;o++)uf(t,e,r,o,s.getX(o),s.getY(o),s.getZ(o));return n.setAttribute("uv",new me(r,2)),n}function mo(i,t,e=0){let n=e?.5:1,s=b=>{let[T,C]=Ze(de.W*b,de.H*b);return C.scale(b,b),[T,C]},[r,o]=s(n),[a,c]=s(n*(mo.lite?.5:1)),[l,h]=s(n*(mo.lite?.5:1)),u=t.b,d=u.L,f=2.05;o.fillStyle="#fff",o.fillRect(0,0,de.W,de.H),c.fillStyle="rgb(255,60,30)",c.fillRect(0,0,de.W,de.H),h.fillStyle="#000",h.fillRect(0,0,de.W,de.H);let m={side:(b,T)=>[de.side[0]+(b-t.zN)/d*de.side[2],de.side[1]+(1-T/f)*de.side[3]],top:(b,T)=>[de.top[0]+(b-t.zN)/d*de.top[2],de.top[1]+T/1.1*de.top[3]],front:(b,T)=>[de.front[0]+b/1.1*de.front[2],de.front[1]+(1-T/f)*de.front[3]],back:(b,T)=>[de.back[0]+b/1.1*de.back[2],de.back[1]+(1-T/f)*de.back[3]]},x={side:de.side[2]/d,top:de.top[2]/d,front:de.front[2]/1.1,back:de.back[2]/1.1},g=(b,T)=>{let C=de[b];for(let P of[o,c,h])P.save(),P.beginPath(),P.rect(...C),P.clip();T();for(let P of[o,c,h])P.restore()},p=(b,T,C,P,D)=>{b.beginPath();let N=C.map(k=>m[T](k[0],k[1]));if(D){let k=N.length,V=(z,K)=>[(z[0]+K[0])/2,(z[1]+K[1])/2];if(P){let z=V(N[k-1],N[0]);b.moveTo(...z);for(let K=0;K<k;K++)b.quadraticCurveTo(...N[K],...V(N[K],N[(K+1)%k]))}else{b.moveTo(...N[0]);for(let z=1;z<k-1;z++)b.quadraticCurveTo(...N[z],...z===k-2?N[k-1]:V(N[z],N[z+1]))}}else N.forEach((k,V)=>V?b.lineTo(...k):b.moveTo(...k));P&&b.closePath()},w={fill(b,T,C,P,D=0){p(o,b,T,1,D),o.fillStyle=C,o.fill(),p(c,b,T,1,D),c.fillStyle=`rgb(${P[0]*255},${P[1]*255},${P[2]*255})`,c.fill(),p(h,b,T,1,D),h.fillStyle="#000",h.fill()},line(b,T,C,P,D,N=0){for(let[k,V]of[[o,P],[c,D&&`rgb(${D[0]*255},${D[1]*255},${D[2]*255})`]])V&&(p(k,b,T,0,N),k.lineWidth=C*x[b],k.lineCap="round",k.lineJoin="round",k.strokeStyle=V,k.stroke())},glow(b,T,C,P,D,N=0){p(h,b,T,D,N),D&&(h.fillStyle=P,h.fill()),C&&(h.lineWidth=C*x[b],h.lineCap="round",h.lineJoin="round",h.strokeStyle=P,h.stroke())},cut(b,T,C=0){w.line(b,T,.014,"rgba(12,12,14,.35)",null,C),w.line(b,T,.006,"rgba(5,5,6,.95)",[.1,.9,0],C)},slats(b,T,C,P,D,N){o.save(),p(o,b,T,1,C),o.clip();let k=T.map(dt=>m[b](...dt)),V=Math.min(...k.map(dt=>dt[0])),z=Math.max(...k.map(dt=>dt[0])),K=Math.min(...k.map(dt=>dt[1])),ct=Math.max(...k.map(dt=>dt[1]));o.strokeStyle=N,o.lineWidth=2;for(let dt=1;dt<P;dt++){let gt=dt/P;o.beginPath(),D==="h"?(o.moveTo(V,rt(K,ct,gt)),o.lineTo(z,rt(K,ct,gt))):D==="v"?(o.moveTo(rt(V,z,gt),K),o.lineTo(rt(V,z,gt),ct)):(o.moveTo(rt(V-(ct-K),z,gt),ct),o.lineTo(rt(V,z+(ct-K),gt),K)),o.stroke()}o.restore()},x:o,o:c,e:h,V:m,sc:x},y=["#0a0d10",[0,.06,0]],_=["#0c0d0e",[0,.35,.1]],E=["#17181a",[0,.85,0]],M=["#d9dde0",[0,.16,1]];Object.assign(w,{GLASS:y,BLK:_,MAT:E,CHR:M});let S=b=>typeof b=="string"?{n:t.zN,t:t.zT,f:t.zf,r:t.zr}[b[0]]+parseFloat(b.slice(1)||0):b,A=b=>b.map(([T,C])=>[S(T),C]);w.Zs=A,w.tz=S;let v=i.skin;return g("top",()=>{let b=t.gz0,T=t.gz1,C=S(v.ws||0),P=S(v.rw||0),D=u.roofW/2,N=z=>{let K=vt((z-b)/(C-b),0,1);return rt(t.w(b)*(u.shoulder||.93)*(u.gb||.95)-.1,D-.09,K)},k=z=>{let K=vt((T-z)/(T-P),0,1);return rt(t.w(T)*(u.shoulder||.93)*(u.gb||.95)-.16,D-.13,K)};if(!v.open){let z=[];for(let ct=0;ct<=8;ct++){let dt=rt(b+.02,C,ct/8);z.push([dt,N(dt)])}w.fill("top",[[b-.03,-.1],[b-.03,N(b)+.02],...z,[C+.02,-.1]],..._),w.fill("top",[[b+.05,-.1],...z.slice(1).map(([ct,dt])=>[ct-0,dt-.035]),[C-.03,-.1]],...y);let K=[];for(let ct=0;ct<=8;ct++){let dt=rt(P,T-.02,ct/8);K.push([dt,k(dt)])}v.noRear||(w.fill("top",[[P-.02,-.1],...K,[T+.02,-.1]],..._),w.fill("top",[[P+.03,-.1],...K.map(([ct,dt])=>[ct+0,dt-.035]),[T-.06,-.1]],...y)),v.roofGlass&&w.fill("top",[[C+.05,-.1],[C+.05,D-.13],[P-.06,D-.14],[P-.06,-.1]],...y),v.roofCol&&w.fill("top",[[C+.02,-.1],[C+.02,D+.1],[P-.02,D+.1],[P-.02,-.1]],...v.roofCol)}let V=S(v.hood||"n0.25");w.cut("top",[[b-.04,0],[b-.05,t.w(b)*.8],[rt(b,V,.5),t.w(rt(b,V,.5))*.8],[V+.12,t.w(V)*.72],[V,0]],1),w.cut("top",[[T+.05,0],[T+.05,t.w(T)*.74],[t.zT-.12,t.w(t.zT-.12)*.76],[t.zT-.05,0]])}),g("side",()=>{if(v.clad){let T=[];for(let C=0;C<=240;C++){let P=rt(t.zN,t.zT,C/240),D=Math.min(Math.abs(P-t.zf),Math.abs(P-t.zr));T.push([P,t.bot(P)+(D<t.arch?.05:v.clad)])}w.fill("side",[[t.zN-.1,0],...T,[t.zT+.1,0]],...E);for(let C of[t.zf,t.zr]){let P=[];for(let D=0;D<=24;D++){let N=Math.PI*D/24;P.push([C+Math.cos(N)*(t.arch+.055+v.clad*.12),u.R+Math.sin(N)*(t.arch+.055+v.clad*.12)])}w.fill("side",[[C+t.arch+.1,0],...P,[C-t.arch-.1,0]],...E)}}else{let b=[];for(let T=0;T<=240;T++){let C=rt(t.zN,t.zT,T/240),P=Math.min(Math.abs(C-t.zf),Math.abs(C-t.zr));b.push([C,t.bot(C)+(P<t.arch?.012:.045)])}w.fill("side",[[t.zN-.1,0],...b,[t.zT+.1,0]],..._)}if(v.dlo&&!v.open){let b=A(v.dlo);v.trim&&w.line("side",[...b,b[0],b[1]],.045,v.trim==="chrome"?M[0]:_[0],v.trim==="chrome"?M[1]:_[1],0),w.fill("side",b,..._);let T=b.reduce((P,D)=>P+D[0],0)/b.length,C=b.reduce((P,D)=>P+D[1],0)/b.length;w.fill("side",b.map(([P,D])=>[P+vt(T-P,-.03,.03),D+vt(C-D,-.022,.022)]),...y);for(let P of v.pillars||[]){let D=S(P);w.fill("side",[[D-.035,.6],[D-.005,2],[D+.05,2],[D+.03,.6]],..._)}}for(let b of v.doors||[])w.cut("side",A(b),1);for(let[b,T]of v.handles||[]){let C=S(b);v.flush?(w.line("side",[[C-.09,T],[C+.09,T]],.03,"rgba(0,0,0,.35)"),w.line("side",[[C-.085,T],[C+.085,T]],.018,"#e9e9e9")):(w.line("side",[[C-.08,T-.012],[C+.08,T-.012]],.034,"rgba(0,0,0,.45)"),w.line("side",[[C-.09,T],[C+.09,T]],.02,...v.trim==="chrome"?M:["#fff"]))}}),v.draw(w,t,g),{map:_s(He(r,{aniso:8})),orm:_s(He(a,{linear:1,aniso:4})),em:_s(He(l,{linear:1}))}}function Sh(i,t,e={}){let n={uPaint:{value:new Ct(t)},uFlake:{value:e.flake||0},uOrm:{value:i.orm},uEm:{value:i.em},uHead:{value:0},uTail:{value:0},uTurn:{value:new _t}},s=fe(new Di({map:i.map,roughness:1,metalness:1,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1,shadowSide:_e}),{near:1,key:"paint",uniforms:n,fHead:"uniform vec3 uPaint; uniform float uFlake,uHead,uTail; uniform vec2 uTurn; uniform sampler2D uOrm,uEm; vec4 gO; varying float vSide;",vHead:"varying float vSide;",vert:"vSide=position.x;",frag:"gO=texture2D(uOrm,vMapUv); { vec3 pc=uPaint; float fl=nh(floor(vMapUv*3000.)); pc*=1.+uFlake*(fl-.4)*.16; diffuseColor.rgb*=mix(vec3(1.),pc,smoothstep(0.,.3,gO.r)); }",rough:"roughnessFactor=mix(gO.g,.34,gO.r);",emis:"metalnessFactor=mix(gO.b,uFlake*.55,gO.r); { vec3 q=texture2D(uEm,vMapUv).rgb; totalEmissiveRadiance+=q.g*vec3(1.,.97,.92)*uHead+q.r*vec3(1.,.035,.02)*uTail+q.b*vec3(1.,.36,.02)*(vSide<0.?uTurn.x:uTurn.y); }"});return s.userData.u=n,s}function ar(i,t=0){let e=go(i.body),n=i.body,s=[],r=t?26:74,o=M=>s.push(M);for(let M=0;M<=r;M++){let S=M/r;o(rt(e.zN,e.zT,S))}for(let M=1;M<(t?4:12);M++){let S=Math.pow(M/(t?4:12),2)*.32;o(e.zN+S),o(e.zT-S)}for(let M of[e.zf,e.zr])for(let S=0;S<=(t?6:16);S++)o(M-e.arch*Math.cos(Math.PI*S/(t?6:16))*.9999);s.sort((M,S)=>M-S);let a=s.filter((M,S)=>!S||M-s[S-1]>.0015),c=t?9:26,l=e.gz0,h=e.gz1,u=[];u.push(af(e,or,a,c,i.skin.open?(M,S)=>!(M>l+.02&&M<h-.02&&or(e,M,S)[0]<e.w(M)*.86):(M,S)=>!(M>l+.1&&M<h-.12&&or(e,M,S)[0]<bi(e,M,0)[0]-.012)));for(let[M,S]of[[e.zN,1],[e.zT,-1]]){let A=[],v=[];for(let D=0;D<=c;D++)A.push(or(e,M,D/c));let b=[],T=[],C=8;for(let D=0;D<=c;D++)for(let N=-C;N<=C;N++){let k=A[D];b.push(k[0]*N/C,k[1],M-S*.045*(1-Math.pow(Math.abs(N/C),3))*Math.sin(Math.PI*vt(D/c,0,1)))}for(let D=0;D<c;D++)for(let N=0;N<2*C;N++){let k=D*(2*C+1)+N,V=k+1,z=k+2*C+1,K=z+1;S>0?T.push(k,z,V,V,z,K):T.push(k,V,z,V,K,z)}let P=new te;P.setAttribute("position",new Nt(b,3)),P.setIndex(T),P.computeVertexNormals(),u.push(Bx(P,e,S>0?"front":"back"))}if(!i.skin.open){let M=[];for(let S=0;S<=(t?16:46);S++)M.push(rt(l,h,S/(t?16:46)));u.push(af(e,bi,M,t?7:20))}let d=new he,f=Xn(u.map(M=>{for(let S in M.attributes)["position","normal","uv"].includes(S)||M.deleteAttribute(S);return M})),m=mo(i,e,t),x=Sh(m,i.colors[0],{flake:i.flake??.5}),g=new Ft(f,x);g.castShadow=!0,g.receiveShadow=!t,d.add(g);let p=fe(new ie({color:723724,roughness:.95}),{near:1,key:"dark"}),w=[];for(let M of[e.zf,e.zr]){let S=new Te(e.arch*.975,e.arch*.975,n.W*.76,t?10:20,1,!1);S.rotateZ(Math.PI/2),S.translate(0,n.R,M),w.push(S.toNonIndexed())}{let M=new Je(n.W*.84,.1,n.L*.86);M.translate(0,n.sill+.08,(e.zN+e.zT)/2),w.push(M.toNonIndexed())}let y=new Ft(Xn(w),p);y.castShadow=!0,d.add(y),d.userData={S:e,mat:x,mesh:g,dark:p,wheels:[],tx:m,well:y};let _={paint:[],black:[],chrome:[]};for(let M of i.extra?i.extra(e,jt):[])_[M.m||"black"].push(M.g.index?M.g.toNonIndexed():M.g);for(let M in _)if(_[M].length){let S=M==="paint"?Hx(i,x):M==="chrome"?zx():Ox(),A=new Ft(Xn(_[M].map(v=>{for(let b in v.attributes)["position","normal","uv"].includes(b)||v.deleteAttribute(b);return v})),S);A.castShadow=!0,A.userData.kind=M,d.add(A),(d.userData.extra=d.userData.extra||[]).push(A)}let E=Wx(i,t);for(let[M,S]of[[-1,e.zf],[1,e.zf],[-1,e.zr],[1,e.zr]]){let A=new he,v=new he;v.add(...E.map(b=>b.clone())),M<0&&(v.rotation.y=Math.PI),A.add(v),A.position.set(M*(n.W/2-n.tw/2-(n.inset??.015)),n.R,S),A.userData.spin=v,d.add(A),d.userData.wheels.push(A)}if(!t)for(let[M,S,A]of[[e.zN-.052+(n.plateF||0),Math.PI,n.plateFy??.36],[e.zT+.052-(n.plateR||0),0,n.plateRy??.55]]){let v=new Ft(new Ue(.52,.11),Vx(i.plate,i.ev));v.position.set(0,A,M),v.rotation.y=S,d.add(v)}return d}var lf,cf,zx=()=>lf||(lf=fe(new ie({color:14672870,roughness:.16,metalness:1}),{near:1,key:"chr"})),Ox=()=>cf||(cf=fe(new ie({color:1184532,roughness:.42,metalness:.1}),{near:1,key:"blk"}));function Hx(i,t){let e=fe(new Di({color:i.colors[0],roughness:.34,metalness:(i.flake??.5)*.55,clearcoat:1,clearcoatRoughness:.05}),{near:1,key:"pext"});return t.userData.ext=e,e}var jt={rbox(i,t,e,n,s,r,o,a=0,c=0,l=0){let h=new po(i,t,e,3,Math.min(n,i/2,t/2,e/2)*.98);return h.applyMatrix4(new ue().makeRotationFromEuler(new un(a,c,l))),h.translate(s,r,o),h},tube(i,t,e=24,n=8){return new to(new Xs(i.map(r=>new O(...r))),e,t,n)},mirrors(i,t,e,n=.2,s=.13,r="paint",o=.02){let a=[];i.mir={x:i.w(e)+o+n*.42,y:t,z:e,w:n,h:s};for(let c of[-1,1]){let l=c*(i.w(e)+o+n*.42),h=new Vn(1,18,12),u=h.attributes.position;for(let d=0;d<u.count;d++){let f=u.getX(d),m=u.getY(d),x=u.getZ(d),g=p=>Math.sign(p)*Math.pow(Math.abs(p),.7);u.setXYZ(d,g(f)*n/2,g(m)*s/2,x>0?.02:x*.11)}h.computeVertexNormals(),h.translate(l,t,e),a.push({g:h,m:r}),a.push({g:jt.rbox(.12,.03,.06,.012,c*(i.w(e)+o-.02),t-s*.42,e-.01),m:"black"})}return a}};function Vx(i,t){let[e,n]=Ze(520,110);return n.fillStyle=t?"#b9dcf5":"#f4f4f0",n.fillRect(0,0,520,110),n.strokeStyle="#222",n.lineWidth=4,n.strokeRect(5,5,510,100),n.fillStyle="#15181c",n.font=`800 82px ${yn}`,n.textAlign="center",n.textBaseline="middle",n.fillText(i||"12\uAC00 3456",260,59,470),fe(new ie({map:He(e),roughness:.6}),{near:1,key:"plate"})}function Wx(i,t=0){let e=i.body,n=e.R,s=e.tw,r=n*(e.rim||.74),o=i.wheel,a=t?18:48,c=S=>{let A=new as(S.map(v=>new _t(v[0],v[1])),a);return A.rotateZ(-Math.PI/2),A},l=s/2,h=c([[r*.98,-l*.82],[r*1.05,-l*.98],[n*.93,-l*1.02],[n*.985,-l*.86],[n,-l*.55],[n,l*.55],[n*.985,l*.86],[n*.93,l*1.02],[r*1.05,l*.98],[r*.98,l*.82]]),u=c([[r*.88,-l*.8],[r*.93,0],[r*.95,l*.72],[r*.985,l*.86],[r,l*.8]]),d=[],f=[],m=(S,A)=>(A?f:d).push(S.index?S.toNonIndexed():S);m(u);let x=l*.62,g=(S,A,v,b,T,C,P,D=.03)=>{let N=new Je(1,1,1,1,1,3),k=N.attributes.position;for(let V=0;V<k.count;V++){let z=k.getZ(V)+.5,K=rt(A,v,z);k.setXYZ(V,rt(C,P,z*z)+k.getX(V)*D,k.getY(V)*K*(k.getX(V)>0?.72:1),rt(b,T,z))}return N.computeVertexNormals(),N.rotateX(S),N};if(o.t==="disc"||o.t==="aero"){m(c([[.001,x*.9],[r*.35,x*.98],[r*.8,x*1.05],[r*.93,x*.95]]));for(let S=0;S<o.n;S++)m(g(S/o.n*Ce,o.w*n*.6,o.w*n,r*.42,r*.9,x*1.02,x*1.06,.012),o.t==="disc"?0:1)}else for(let S=0;S<o.n;S++){let A=S/o.n*Ce;if(o.t==="twin")m(g(A-.1,o.w*n*.6,o.w*n*.55,r*.16,r*.95,x*.75,x*1.15)),m(g(A+.1,o.w*n*.6,o.w*n*.55,r*.16,r*.95,x*.75,x*1.15));else if(o.t==="turbine"){let v=g(0,o.w*n,o.w*n*1.3,r*.2,r*.94,x*.9,x*1,.02);v.rotateX(A);let b=v.attributes.position;for(let T=0;T<b.count;T++){let C=b.getY(T),P=b.getZ(T),D=Math.hypot(C,P),N=D/r*.55,k=Math.cos(N),V=Math.sin(N);b.setY(T,C*k-P*V),b.setZ(T,C*V+P*k)}v.computeVertexNormals(),m(v)}else m(g(A,o.w*n*(o.t==="taper"?1.5:1),o.w*n*(o.t==="taper"?.6:1),r*.14,r*.95,x*(o.deep??.8),x*1.12,.035))}m(c([[.001,x*1.06],[r*.13,x*1.02],[r*.17,x*.7]]));{let S=c([[r*.3,-l*.1],[r*.78,-l*.1],[r*.78,l*.06],[r*.3,l*.06]]);m(S,1)}let p=S=>Xn(S.map(A=>{for(let v in A.attributes)["position","normal","uv"].includes(v)||A.deleteAttribute(v);return A})),w=(S,A,v,b)=>fe(new ie({color:S,roughness:A,metalness:v,side:_e}),{near:1,key:b}),y=new Ft(h.toNonIndexed(),w(1315861,.88,0,"tire")),_=new Ft(p(d),w(o.c||12041409,o.r??.28,o.m??.95,"rim")),E=new Ft(p(f),w(4869199,.5,.8,"disc"));y.castShadow=!0;let M=[y,_,E];if(!t&&o.cal){let S=new po(s*.4,r*.34,r*.62,2,.015);S.translate(l*.1,0,-r*.6),M.push(new Ft(S,w(o.cal,.35,.1,"cal")))}return M}var Ll=class{constructor(t){this.r=t;let e=this.scene=new jn,n=new Ni(t),s=new jn;s.background=new Ct(.1,.1,.105);let r=(m,x,g,p,w,y)=>{let _=new Ft(new Ue(m,x),new rn({color:new Ct(y,y,y),side:_e}));_.position.set(g,p,w),_.lookAt(0,0,0),s.add(_)};r(9,2.4,0,6,.5,9),r(1.2,7,-7,2.6,2,5),r(1.2,7,7,2.6,2,4),r(7,1,0,2.6,8,3);let o=new Ft(new Ue(40,40).rotateX(-Math.PI/2),new rn({color:new Ct(.22,.22,.22)}));o.position.y=-1.2,s.add(o),this.env=n.fromScene(s,.02).texture,e.environment=this.env,e.environmentIntensity=1,this.key=new hs(16777215,1.5),this.key.position.set(-3,9,5),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),Object.assign(this.key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:22}),this.key.shadow.radius=9,this.key.shadow.blurSamples=16,this.key.shadow.bias=-6e-4,this.key.shadow.intensity=.75,e.add(this.key,new cs(16777215,8947848,.5));let a=5,c=[],l=[],h=14,u=60,d=[[46,0]];for(let m=0;m<=h;m++){let x=m/h*Math.PI/2;d.push([-4.6-Math.sin(x)*a,a-Math.cos(x)*a])}d.push([-9.6,30]),d.forEach(([m,x])=>c.push(-u,x,m,u,x,m));for(let m=0;m<d.length-1;m++)l.push(m*2,m*2+1,m*2+2,m*2+1,m*2+3,m*2+2);let f=new te;f.setAttribute("position",new Nt(c,3)),f.setIndex(l),f.computeVertexNormals(),this.wall=new Ft(f,new ie({roughness:.95,envMapIntensity:.55})),this.wall.receiveShadow=!0,e.add(this.wall);{let[m,x]=Ze(256,256),g=x.createRadialGradient(128,128,20,128,128,126);g.addColorStop(0,"rgba(0,0,0,.62)"),g.addColorStop(.55,"rgba(0,0,0,.34)"),g.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=g,x.fillRect(0,0,256,256),this.ao=new Ft(new Ue(3.1,6.3).rotateX(-Math.PI/2),new rn({map:He(m),transparent:!0,depthWrite:!1,toneMapped:!1})),this.ao.position.y=.006}this.txt=new Ft(new Ue(1,1),new rn({transparent:!0,depthWrite:!1})),this.txt.position.set(0,3.1,-4.5),e.add(this.txt),this.turn=new he,e.add(this.turn),this.turn.add(this.ao),this.cam=new Ge(26,1,.1,120),this.yaw=.62,this.yawT=.62,this.lift=0,this.cache=new Map,this.wc=new Ct,this.slide=0}name(t){let[e,n]=Ze(2048,900);n.fillStyle=t.ink,n.textAlign="center",n.textBaseline="middle";let s=t.name.length,r=s>2?640:820;n.font=`400 ${r}px 'Gasoek One','Pretendard',sans-serif`;let o=n.measureText(t.name),a=o.actualBoundingBoxAscent,c=o.actualBoundingBoxDescent;this.txtH=a+c,this.txtR=(o.actualBoundingBoxLeft+o.actualBoundingBoxRight)/this.txtH,n.fillText(t.name,1024,450+(a-c)/2),this.txt.material.map&&this.txt.material.map.dispose(),this.txt.material.map=_s(He(e,{aniso:8})),this.txt.material.needsUpdate=!0}show(t,e,n=0){let s=this.cache.get(t.id);if(!s)for(s=ar(t),this.cache.set(t.id,s);this.cache.size>(this.keep||4);){let o=[...this.cache.keys()].find(a=>a!==t.id&&a!==this.id)??[...this.cache.keys()].find(a=>a!==t.id);this.drop(o)}this.car&&this.car!==s&&this.turn.remove(this.car),this.car=s,this.id=t.id,this.spec=t,this.turn.add(s),this.paint(e);let r=s.userData.mat.userData.u;r.uHead.value=2.2,r.uTail.value=1.2,this.name(t),this.wall.material.color.set(t.wall),this.wc.set(t.wall),this.scene.background=this.wc.clone(),this.slide=n*9,this.ao.scale.set(t.body.W/1.9,1,t.body.L/4.8),this.ao.position.z=(s.userData.S.zN+s.userData.S.zT)/2,this.turn.position.z=0}trim(){let t=this.keep;this.keep=1;for(let e of[...this.cache.keys()])e!==this.id&&this.drop(e);this.keep=t}drop(t){let e=this.cache.get(t);e&&(this.cache.delete(t),e===this.car&&this.turn.remove(e),e.traverse(n=>{n.geometry&&n.geometry.dispose();let s=n.material;if(s){s.map&&s.map.dispose();let r=s.userData.u;r&&r.uOrm&&(r.uOrm.value.dispose(),r.uEm.value.dispose()),s.dispose()}}))}paint(t){let e=this.car.userData.mat;e.userData.u.uPaint.value.set(t),e.userData.ext&&e.userData.ext.color.set(t)}size(t,e,n){this.w=t,this.h=e,this.bottom=n;let s=t/e;this.cam.aspect=s,this.cam.updateProjectionMatrix()}tick(t,e){this.yaw=we(this.yaw,this.yawT+Math.sin(e*.22)*.06,6,t),this.slide=we(this.slide,0,7,t);let n=this.w/this.h,s=n<.9;this.turn.rotation.y=-Math.PI+this.yaw,this.turn.position.x=this.slide;let r=s?40:26;this.cam.fov!==r&&(this.cam.fov=r,this.cam.updateProjectionMatrix());let o=Math.tan(r*Math.PI/360),a=(this.h-this.bottom)/this.h,c=s?5.3:6.4,l=Math.max(c/(2*o*n),(s?4.4:2.95)/(2*o*Math.max(a,.4))),h=1.5+this.lift,u=1-2*a*(s?.72:.74),d=Math.atan2(.62-h,l)-Math.atan(u*o);this.cam.position.set(0,h,l),this.cam.rotation.set(d,0,0);let f=l+4.5,m=2*o*f,x=Math.min(m*a*(s?.36:.5),2*o*n*f*.92/this.txtR),g=x*2048/this.txtH;this.txt.scale.set(g,g*900/2048,1);let p=1-2*a*(s?.33:.36);if(this.txt.position.y=h+f*Math.tan(d+Math.atan(p*o)),this.car)for(let w of this.car.userData.wheels)w.userData.spin.rotation.x=this.slide*1.2}};var Rn=O;var Eh=4.6,_n=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.r=[],this.i=[]}v(t,e,n,s,r,o,a,c,l,h){return this.p.push(t,e,n),this.n.push(s,r,o),this.u.push(a,c),l&&this.r.push(l[0],l[1],l[2]||0,l[3]||0),h&&this.c.push(h[0],h[1],h[2]),this.p.length/3-1}q(t,e,n,s){this.i.push(t,e,n,e,s,n)}make(){let t=new te;return t.setAttribute("position",new Nt(this.p,3)),t.setAttribute("normal",new Nt(this.n,3)),t.setAttribute("uv",new Nt(this.u,2)),this.r.length&&t.setAttribute("aRd",new Nt(this.r,4)),this.c.length&&t.setAttribute("color",new Nt(this.c,3)),t.setIndex(this.i),t}get empty(){return!this.i.length}},Gx=i=>`
float d=vRd.x, s=vRd.y, g=vRd.z; float ad=abs(d);
float HALF=${(i.lanes*i.laneW+i.median/2).toFixed(3)}, EDGE=${(i.lanes*i.laneW+i.median/2+i.shoulder).toFixed(3)}, LW=${i.laneW.toFixed(3)}, MED=${(i.median/2).toFixed(3)};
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
  for(int i=1;i<${i.lanes};i++) paint+=LA(MED+float(i)*LW,.13)*step(fract(s/12.),.5);
#elif CLASS==3
  yellow=LA(.14,.12)+LA(EDGE-.45,.10)*.9; for(int i=1;i<${i.lanes};i++) paint+=LA(float(i)*LW,.12)*step(fract(s/8.),.42);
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
diffuseColor.rgb=asp;`,Xx=`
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
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.83,.88),uSnow*max(step(.5,bn.y)*.9,.0));`,Dl=class{constructor(t,e){this.scene=t,this.renderer=e,this.chunks=new Map,this.queue=[],this.root=new he,t.add(this.root);let n=Ku(),s=ju();this.tx={as:n,gr:s,fol:sf(),glow:rf()},this.uB={value:new Rn(0,0,0)},this.dummy=new ze,this.common()}common(){let t=this.tx.fol,e="float gRough=1.,gRetro=0.,gWetK=.5,gFlat=0.; vec3 gEm=vec3(0.);";this.head=e,this.fol=fe(new ie({map:t,side:_e,alphaTest:.42,roughness:1,metalness:0,envMapIntensity:.75}),{ird:1,key:"fol",normal:"normal=normalize(vNormal);",vert:"float sway=uTime*1.3+instanceMatrix[3].x*.7+instanceMatrix[3].z*.5; transformed.x+=sin(sway+position.y)*.018*position.y; transformed.z+=cos(sway*.8+position.x)*.012*position.y;",vHead:"uniform float uTime;",frag:"diffuseColor.rgb*=1.5; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.82,.87),uSnow*smoothstep(.0,.8,normalize(vWn).y+.25)*.75);",out:"outgoingLight+=gA*directionalLights[0].color*pow(max(dot(-gV,uSun),0.),3.)*.09*(1.-vRd.w);"}),this.trunk=fe(new ie({color:5917244,roughness:1,envMapIntensity:.5}),{ird:1,key:"trunk"}),this.steel=fe(new ie({color:12172994,roughness:.48,metalness:.75,side:_e}),{rd:1,key:"steel"}),this.conc=fe(new ie({color:11052704,roughness:.92,side:_e,map:this.tx.gr.map}),{rd:1,tun:1,key:"conc",frag:"diffuseColor.rgb*=3.6; diffuseColor.rgb*=1.-.3*ns(vWp.xz*.6+vWp.y*.4)*smoothstep(.3,.9,ns(vWp.xz*.15)+.2); diffuseColor.rgb*=1.-uWet*.25;"}),this.prop=fe(new ie({vertexColors:!1,roughness:.7,metalness:.1}),{ird:1,key:"prop"}),this.wire=new Ws({color:1382427,transparent:!0,opacity:.55,fog:!1}),this.pointMat=new Oe({transparent:!0,depthWrite:!1,blending:so,uniforms:{map:{value:this.tx.glow},k:{value:400},uFogD:se.uFogD,gain:{value:1}},vertexShader:"attribute vec4 aC; varying vec3 vC; uniform float k,uFogD; void main(){ vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; float d=-m.z; vC=aC.rgb*exp(-pow(d*uFogD*.8,1.35)); gl_PointSize=clamp(aC.a*k/max(d,.5),1.5,220.); }",fragmentShader:`uniform sampler2D map; uniform float gain; varying vec3 vC; void main(){ float a=texture2D(map,gl_PointCoord).a; a*=a; gl_FragColor=vec4(vC*a*gain,1.);
#include <colorspace_fragment>
}`}),this.portalMat=this.conc,this.buildSigns(),this.geos()}buildSigns(){let[t,e]=Ze(1024,512);e.textAlign="center",e.textBaseline="middle";let n=(h,u,d,f,m)=>{e.save(),e.translate(h*128,u*128),m(d*128,f*128),e.restore()};[30,50,60,110].forEach((h,u)=>n(u,0,1,1,()=>{e.fillStyle="#c9201f",e.beginPath(),e.arc(64,64,62,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(64,64,48,0,7),e.fill(),e.fillStyle="#111",e.font=`700 ${h>99?46:60}px ${yn}`,e.fillText(h,64,68)})),[1,-1].forEach((h,u)=>n(4+u,0,1,1,()=>{e.lineJoin="round",e.beginPath(),e.moveTo(64,10),e.lineTo(122,114),e.lineTo(6,114),e.closePath(),e.lineWidth=12,e.strokeStyle="#c9201f",e.fillStyle="#f6c21c",e.stroke(),e.fill(),e.strokeStyle="#111",e.lineWidth=9,e.beginPath(),e.moveTo(64-h*12,100),e.bezierCurveTo(64-h*12,72,64+h*14,76,64+h*12,48),e.stroke(),e.fillStyle="#111",e.beginPath(),e.moveTo(64+h*12,36),e.lineTo(64+h*12+12,54),e.lineTo(64+h*12-12,54),e.fill()})),[1,-1].forEach((h,u)=>n(6+u,0,1,1,()=>{e.fillStyle="#f3bd17",e.fillRect(14,2,100,124),e.fillStyle="#141414",e.beginPath();let d=f=>64+h*f;e.moveTo(d(-30),10),e.lineTo(d(4),10),e.lineTo(d(38),64),e.lineTo(d(4),118),e.lineTo(d(-30),118),e.lineTo(d(4),64),e.fill()}));let s=(h,u,d,f,m)=>n(h,u,4,1.5,(x,g)=>{e.fillStyle="#0b6b41",e.fillRect(0,0,x,g),e.strokeStyle="#fff",e.lineWidth=5,e.strokeRect(8,8,x-16,g-16),e.fillStyle="#fff",e.textAlign="left",e.font=`700 66px ${yn}`,e.fillText(d[0],40,62),e.fillText(f[0],40,134),e.textAlign="right",e.fillText(d[1],x-92,62),e.fillText(f[1],x-92,134),e.font=`600 34px ${yn}`,e.fillText("km",x-34,72),e.fillText("km",x-34,144)});s(0,1,["\uC2E0\uD0C4\uC9C4","8"],["\uB300\uC804","19"]),s(4,1,["\uC138\uC885","27"],["\uCC9C\uC548","58"]),s(0,2.5,["\uD68C\uB355\uBD84\uAE30\uC810","3"],["\uC11C\uB300\uC804","14"]),s(4,2.5,["\uD310\uAD50","121"],["\uC11C\uC6B8","138"]),this.signTex=He(t,{aniso:8}),this.sign=fe(new ie({map:this.signTex,roughness:.5,side:_e,alphaTest:.5}),{rd:1,retro:1,key:"sign",out:"if(!gl_FrontFacing) outgoingLight=vec3(.18)*(.2+outgoingLight.g*.5);"});let[r,o]=Ze(1024,1024),a=ke(3);o.textAlign="center",o.textBaseline="middle";let c=["\uB9DB\uB098\uBD84\uC2DD","\uBCC4\uBE5B\uC57D\uAD6D","\uC624\uB298\uAF43\uC9D1","\uB2EC\uD33D\uC774\uCC45\uBC29","\uB3D9\uB124\uBE75\uC9D1","\uCCAD\uCD98\uD3EC\uCC28","24\uC2DC\uB9C8\uD2B8","\uD55C\uC194\uCE58\uACFC","\uBBF8\uC18C\uC548\uACFC","\uAC00\uC628\uB178\uB798\uBC29","\uC0C8\uBCBD\uAD6D\uBC25","\uC740\uD558\uC138\uD0C1","\uACE8\uBAA9\uCEE4\uD53C","\uBC14\uB978\uD55C\uC758\uC6D0","\uD558\uB298\uB3C5\uC11C\uC2E4","\uC61B\uB0A0\uD1B5\uB2ED","\uD574\uBB3C\uCE7C\uAD6D\uC218","\uC2A4\uD130\uB514\uCE74\uD398","\uD55C\uBE5B\uD0DC\uAD8C\uB3C4","\uC18C\uB9AC\uD53C\uC544\uB178","\uD070\uAE38\uBD80\uB3D9\uC0B0","\uB9CC\uB450\uC9D1","\uB2F9\uAD6C\uC7A5","\uBCFC\uB9C1\uC7A5","\uACE0\uAE30\uAD7D\uB294\uC9D1","\uCC38\uC0C8\uBC29\uC557\uAC04","\uB450\uBD80\uB9C8\uC744","\uB2E8\uACE8\uBBF8\uC6A9\uC2E4","\uB77C\uBA74\uC5F0\uAD6C\uC18C","\uCD08\uBC25\uC9D1","\uC804\uACE8\uC9D1","\uB728\uAC1C\uBC29"],l=[["#1b3f8f","#fff"],["#c62a2a","#fff"],["#f3efe4","#23211d"],["#0f6b52","#fff"],["#f2b51d","#231a06"],["#23262b","#ffd36b"],["#e8612c","#fff"],["#fff","#c2262e"],["#5b2a86","#fff"],["#111417","#7fe3ff"]];c.forEach((h,u)=>{let d=u%4*256,f=Math.floor(u/4)*64,m=l[u%l.length];o.fillStyle=m[0],o.fillRect(d,f,256,64),o.fillStyle=m[1],o.font=`800 ${h.length>5?40:46}px ${yn}`,o.fillText(h,d+128,f+34,236)});for(let h=0;h<16;h++){let u=c[(h*5+2)%32],d=l[(h*3+1)%l.length],f=h*64;o.fillStyle=d[0],o.fillRect(f,512,64,256),o.fillStyle=d[1];let m=u.length,x=Math.min(48,236/m);o.font=`800 ${x}px ${yn}`,[...u].forEach((g,p)=>o.fillText(g,f+32,640+(p-(m-1)/2)*x*1.05))}this.shopTex=He(r,{aniso:4}),this.shop=fe(new ie({map:this.shopTex,roughness:.5,side:_e}),{rd:1,key:"shop",uniforms:{uB:this.uB},fHead:"uniform vec3 uB;",out:"outgoingLight+=gA*uB.z*1.25*vRd.w;"})}geos(){let t=(d,f,m,x,g,p,w,y,_)=>{let E=w%4/4+.004,M=w<4?.504:.004,S=.242,A=.492,v=new un(g,p,0,"YXZ"),b=d.p.length/3;for(let[T,C]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let P=new Rn(T*m/2,C*x/2,0).applyEuler(v).add(f),D=P.clone().sub(y);D.y+=_,D.normalize(),d.v(P.x,P.y,P.z,D.x,D.y,D.z,E+(T+1)/2*S,M+(C+1)/2*A)}d.q(b,b+1,b+2,b+3)},e=ke(12),n=this.g={},s=(d,f,m,x)=>{let g=new _n,p=new Rn(0,x-m*.25,0);for(let w=0;w<d;w++){let y=e()*Ce,_=e(),E=Math.sqrt(1-Math.pow(_*2-1,2))*(.55+e()*.42);t(g,new Rn(Math.cos(y)*E*f,x+(_-.5)*m,Math.sin(y)*E*f),2.5+e()*1.3,2.5+e()*1.3,(e()-.5)*1.3,e()*Ce,0,p,.4)}return g.make()};n.broad=s(30,2.7,4.6,5.1),n.broad2=s(24,2.2,5.6,5.9);let r=new _n;{let d=new Rn(0,6,0);for(let f=0;f<7;f++){let m=e()*Ce,x=5.2+f*.72,g=4-Math.floor(f/3);for(let p=0;p<g;p++){let w=m+p/g*Ce,y=(2.1-f*.18)*(.6+e()*.5);t(r,new Rn(Math.cos(w)*y,x+e()*.4,Math.sin(w)*y),3,1.9,-.75+e()*.5,Math.PI/2-w,1,d,.5)}}}n.pine=r.make();let o=new _n;{let d=new Rn(0,3,0);for(let f=0;f<11;f++){let m=1.6+f*.95,x=3*(1-f/12.5),g=e()*Ce;for(let p=0;p<4;p++){let w=g+p/4*Ce;t(o,new Rn(Math.cos(w)*x*.42,m,Math.sin(w)*x*.42),x*1.15,x*.95,-.5,Math.PI/2-w,1,d,.35)}}}n.con=o.make();let a=(d,f,m)=>{let x=new _n,g=new Rn(0,m*.3,0);for(let p of[0,Math.PI/2])t(x,new Rn(0,m/2,0),f,m,0,p,d,g,.6);return x.make()};n.farB=a(2,7.6,8.4),n.farC=a(3,6,12.4),n.bare=a(7,7.4,8.4),n.grass=a(4,.85,.5),n.reed=a(5,1.3,1.9),n.bush=a(6,2.1,1.5);let c=new Te(.1,.2,5.4,7,1);c.translate(0,2.7,0),n.trunk=c;let l=new Je(1,1,1);l.translate(0,.5,0),n.box=l;let h=new Te(.5,.5,1,10,1);h.translate(0,.5,0),n.cyl=h;let u=new Te(.03,.17,.7,14,1);u.translate(0,.37,0),n.cone=u}start(t,e){this.clear(),this.road=new Cl(t,e),this.id=t;let n=this.c=this.road.c,s=t==="city"?3:t==="highway"?2:t==="track"?4:1,r=this.tx.as;if(this.roadMat&&(this.roadMat.dispose(),this.landMat.dispose()),this.roadMat=fe(new ie({map:r.map,normalMap:r.normalMap,normalScale:new _t(.55,.55),roughness:.93,metalness:0,envMapIntensity:.9}),{rd:1,tun:1,road:1,key:"road"+t,define:`#define CLASS ${s}
${n.dirt?`#define DIRT
`:""}${t==="city"?`#define WALK
`:""}`,fHead:this.head,frag:Gx(n),rough:"roughnessFactor=gRough;",normal:"normal=normalize(mix(normal,normalize(vNormal),clamp(gFlat*.94+uSnow*.5,0.,1.)));",out:`outgoingLight+=gRetro*headLight(vec3(0.,1.,0.),gV,1.,gA)*2.2;
{ if(uWet>0.){ // \uC816\uC740 \uB178\uBA74\uC5D0 \uBE44\uCE58\uB294 \uBD88\uBE5B
 vec3 R=reflect(-gV,mix(gN,vec3(0.,1.,0.),.9)); for(int i=0;i<4;i++){ vec4 P=uLampP[i]; if(P.w<=0.) continue; vec3 L=normalize(P.xyz-vWp); float m=pow(max(dot(normalize(vec3(R.x,R.y*.22,R.z)),normalize(vec3(L.x,L.y*.22,L.z))),0.),900.); outgoingLight+=uLampC*m*(.25+gFlat)*2.2*(1.-gRough); } } }`}),this.landMat=fe(new ie({map:this.tx.gr.map,normalMap:this.tx.gr.normalMap,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.7}),{rd:1,ground:1,key:"land",frag:"diffuseColor.rgb*=4.4; { float b=ns(vWp.xz*.35)*.5+ns(vWp.xz*1.7)*.3+ns(vWp.xz*.06)*.4; diffuseColor.rgb*=.62+b*.72; } diffuseColor.rgb*=1.-uWet*.3; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.83,.88),uSnow*smoothstep(.45,.8,normalize(vWn).y)*.95);"}),this.bMat||(this.bMat=fe(new ie({color:16777215,roughness:.9,metalness:0}),{key:"bld",vHead:"attribute vec4 iB; varying vec4 vBi; varying vec3 vBp,vBn;",vert:"vBi=iB; vBp=position*vec3(iB.x,iB.y,iB.z); vBn=normal;",uniforms:{uB:this.uB},fHead:this.head+"varying vec4 vBi; varying vec3 vBp,vBn; uniform vec3 uB;",frag:Xx,rough:"roughnessFactor=gRough;",emis:"totalEmissiveRadiance+=gEm;"})),!this.sea){this.seaMat=new Oe({uniforms:{...se,hor:{value:new Ct},top:{value:new Ct},sunC:{value:new Ct}},vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vW; uniform float uTime,uWet; uniform vec3 hor,top,sunC; uniform vec3 uFogA,uFogS,uSun; uniform float uFogD;
          vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
          float h1(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
          float wv(vec2 p){ float t=uTime*.7; return n2(p*.09+t*.12)*1.2+n2(p*.31+vec2(t*.3,-t*.2))*.5+n2(p*.95-t*.5)*.22+n2(p*2.7+t)*.08; }
          void main(){ vec3 v=cameraPosition-vW; float d=length(v); v/=d; float e=.35+d*.004; vec2 p=mod(vW.xz,4096.); float a=wv(p),b=wv(p+vec2(e,0.)),c=wv(p+vec2(0.,e)); float k=1.1/(1.+d*.006); vec3 n=normalize(vec3((a-b)/e*k,1.,(a-c)/e*k));
            float fr=.02+.98*pow(1.-max(dot(n,v),0.),5.); vec3 r=reflect(-v,n); r.y=abs(r.y); vec3 sky=mix(hor,top,smoothstep(0.,.55,r.y)); vec3 deep=mix(vec3(.012,.06,.075),top*.12,.35)*(hor.g*1.6+.05);
            vec3 col=mix(deep,sky,fr); float s=max(dot(r,uSun),0.); col+=sunC*(pow(s,420.)*9.+pow(s,60.)*.5)*(1.-uWet); float ff=1.-exp(-pow(d*uFogD*.8,1.35)); col=mix(col,fogColor(-v),ff); gl_FragColor=vec4(col,1.);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`});let o=new Ue(1,1);o.rotateX(-Math.PI/2),this.sea=new Ft(o,this.seaMat),this.sea.scale.set(9e3,1,9e3),this.sea.position.y=0,this.sea.frustumCulled=!1,this.scene.add(this.sea)}this.sea.visible=t==="coast",this.ahead=t==="highway"?1150:t==="pass"?760:t==="forest"?480:t==="city"?720:960,this.behind=140}light(t,e){let n=t.night,s=e==="night"?1:n,r=this.id==="city";if(se.uLamp.value.set(this.c.lamp||32,this.road.half+this.c.shoulder-.6+0,8.6,r?e==="night"?36:n>.25?13:0:0),this.uB.value.set(e==="night"?1:n*.9,e==="night"?1.35:n*1.6,e==="night"?1.25:.3+n),this.pointMat.uniforms.gain.value=e==="night"?1:n>.25?.75:0,this.sea.visible){let o=this.seaMat.uniforms;o.hor.value.copy(t.u.hor.value),o.top.value.copy(t.u.mid.value),o.sunC.value.copy(t.u.sunC.value).multiplyScalar(t.over?0:e==="night"?.5:1)}}clear(){for(let[,t]of this.chunks)this.drop(t);this.chunks.clear(),this.job=null}drop(t){this.root.remove(t.g),t.g.traverse(e=>{if(e.isInstancedMesh&&e.geometry.userData.part){let n=e.geometry;n.index=null;for(let s in n.attributes)n.attributes[s].isInstancedBufferAttribute||delete n.attributes[s];n.dispose()}e.userData.own&&e.geometry&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()})}update(t,e=3){let n=Math.max(0,Math.floor((t-this.behind)/Ye)),s=Math.floor((t+this.ahead)/Ye);for(let[o,a]of this.chunks)(o<n||o>s+1)&&(this.drop(a),this.chunks.delete(o));let r=performance.now();for(;performance.now()-r<e;){if(!this.job){let o=-1;for(let c=n;c<=s;c++)if(!this.chunks.has(c)){o=c;break}if(o<0)return!0;let a={k:o,g:new he,pts:[],sig:null};this.chunks.set(o,a),this.job=this.build(a)}this.job.next().done&&(this.job=null)}return!1}surf(t,e,n=this._o||(this._o={})){this.road.at(t,n);let s=this.c.lanes>1?vt(n.k*14,-.05,.05):vt(n.k*1.6,-.055,.055),r=n.y-e*s;return this.id==="city"&&Math.abs(e)>this.road.half+this.c.shoulder&&(r+=.15),n.sy=r,n.bank=s,n}add(t,e,n,s={}){let r=new Ft(e,n);return r.userData.own=!0,r.castShadow=!!s.cast,r.receiveShadow=s.recv!==!1,r.position.copy(t.o),t.g.add(r),r}inst(t,e,n,s,r={}){if(!s.length)return;let o=new Li(e,n,s.length),a=this.dummy,c=new Float32Array(s.length*4),l=r.b?new Float32Array(s.length*4):null;s.forEach((u,d)=>{a.position.set(u.x-t.o.x,u.y-t.o.y,u.z-t.o.z),a.rotation.set(u.rx||0,u.ry||0,u.rz||0,"YXZ"),u.sc?a.scale.set(u.sc[0],u.sc[1],u.sc[2]):a.scale.setScalar(u.s||1),a.updateMatrix(),o.setMatrixAt(d,a.matrix),u.c&&o.setColorAt(d,qx.setRGB(u.c[0],u.c[1],u.c[2])),c.set([u.d||0,u.ls||0,u.h||0,u.t||0],d*4),l&&l.set(u.b,d*4)});let h=new te;h.userData.part=1,h.index=e.index;for(let u in e.attributes)h.setAttribute(u,e.attributes[u]);if(h.setAttribute("iRd",new gi(c,4)),l)for(let u=0;u<l.length;u++)l[u]=u%4===3?Math.round(l[u]*1024)/1024:Math.round(l[u]*32)/32;return l&&h.setAttribute("iB",new gi(l,4)),o.geometry=h,o.position.copy(t.o),o.castShadow=!!r.cast,o.receiveShadow=r.recv!==!1,t.g.add(o),o}*build(t){let e=this.road,n=this.c,s=this.id,r=t.k*Ye,o=Ye/ee,a=ke(t.k*7717+31+s.length*97),c=e.half,l=c+n.shoulder,h=s==="city";e.ensure(r+Ye*3);let u=r/ee;t.o=new Rn(e.X[u],e.Y[u],e.Z[u]),t.s0=r;let d=t.o,f=E=>e.zone(E,"tunnel")?1:0,m=h&&t.k%3===1;t.cross=m;let x=[];for(let E=0;E<=o;E++){let M=this.surf(r+E*ee,0,{});M.ct=Math.cos(M.th),M.st=Math.sin(M.th),M.t=f(r+E*ee),x.push(M)}let g=(E,M,S)=>{let A=x[E];return[A.x+A.ct*M-d.x,A.y-M*A.bank+S-d.y,A.z+A.st*M-d.z]},p=(E,M,S,A,v,b,T=0,C=0,P=o,D=.5)=>{let N,k;for(let V=C;V<=P;V++){let z=x[V],K=g(V,M,S),ct=g(V,A,v),dt=z.ct*b[0],gt=z.st*b[0],Vt=b[1],qt=V*ee,Wt=T==="nt"?0:z.t,nt=typeof T=="number"?T:0,q=E.v(...K,dt,Vt,gt,(M+S)*D,qt*D,[M,qt,nt||S,Wt]),Rt=E.v(...ct,dt,Vt,gt,(A+v)*D,qt*D,[A,qt,nt||v,Wt]);V>C&&E.q(N,k,q,Rt),N=q,k=Rt}},w=new _n,y=m?-.02:-1e-4,_=n.lanes>1?[-l,-c,-c/2,0,c/2,c,l]:[-l,-c,0,c,l];for(let E=0;E<_.length-1;E++)p(w,_[E],0,_[E+1],0,[0,1],y);if(h){let E=m?[[0,19],[29,o]]:[[0,o]];for(let[M,S]of E)for(let A of[-1,1]){let v=(b,T,C,P,D)=>A>0?p(w,b,T,C,P,D,y,M,S):p(w,-C,P,-b,T,[-D[0],D[1]],y,M,S);v(l,0,l+.02,.15,[-1,.3]),v(l+.02,.15,l+Eh,.17,[0,1]),v(l+Eh,.17,l+90,.1,[0,1])}if(m)for(let M of[-1,1]){let S=[l,l+30,l+70,l+170];for(let A=0;A<3;A++){let v=w.p.length/3;for(let[b,T]of[[38,19],[58,29]])for(let C of[S[A],S[A+1]]){let P=g(T,M*C,0);w.v(...P,0,1,0,C*.25,b*.25,[M*C,b,.02,0])}M>0?w.q(v,v+1,v+2,v+3):w.q(v+1,v,v+3,v+2)}}}else p(w,l,0,l+1.1,-.9,[.6,.8],y),p(w,-l-1.1,-.9,-l,0,[-.6,.8],y);if(this.add(t,w.make(),this.roadMat),yield,!h){let E=[0,3,6,9,12,16,20,25,31,38,47,58,72,90,115,150,200,270,370,520],M=[...E.slice(1).map(k=>-k).reverse(),...E],S=new _n,A=n.lanes>1?4:2,v=o/A,b=l+5,T=M.length,C=[],P=[],D=Math.cos(1.2);for(let k=0;k<=v;k++){let V=u+k*A,z=e.X[V],K=e.Z[V];for(let ct=0;ct<T;ct++){let dt=z+M[ct]*rt(1,1.6,vt(Math.abs(e.T[V]),0,1)),gt=e.height(dt,K,V);C.push([dt,gt,K])}k%6===5&&(yield)}let N=(k,V)=>C[vt(k,0,v)*T+vt(V,0,T-1)];for(let k=0;k<=v;k++)for(let V=0;V<T;V++){let z=N(k,V),K=N(k,V-1),ct=N(k,V+1),dt=N(k-1,V),gt=N(k+1,V),Vt=new Rn(ct[0]-K[0],ct[1]-K[1],ct[2]-K[2]),qt=new Rn(gt[0]-dt[0],gt[1]-dt[1],gt[2]-dt[2]),Wt=Vt.cross(qt).normalize();Wt.y<0&&Wt.negate();let nt=M[V]*Math.max(Math.cos(e.T[u+k*A]),.35);S.v(z[0]-d.x,z[1]-d.y,z[2]-d.z,Wt.x,Wt.y,Wt.z,(z[0]-d.x)*.42,(z[2]-d.z)*.42,[nt,k*A*ee,0,0],this.landColor(z,Wt.y,Math.abs(M[V])-l))}for(let k=0;k<v;k++)for(let V=0;V<T-1;V++){let z=k*T+V,K=r+k*A*ee,ct=K+A*ee;Math.abs(M[V])<b+7&&Math.abs(M[V+1])<b+7&&(f(K)!==f(ct)||e.zones.some(gt=>gt.type==="tunnel"&&(gt.s0>=K-4&&gt.s0<=ct+2||gt.s1>=K-2&&gt.s1<=ct+4)))||S.i.push(z,z+1,z+T,z+1,z+T+1,z+T)}this.add(t,S.make(),this.landMat),yield}if(this.rails(t,x,g,p,r,o,l,c),yield,h?yield*this.town(t,a,x,g,r,l,m):yield*this.plants(t,a,r,l),this.furniture(t,a,x,g,r,l,c,m),t.pts.length){let E=new te;E.setAttribute("position",new Nt(t.pts.flatMap(S=>S.slice(0,3)),3)),E.setAttribute("aC",new Nt(t.pts.flatMap(S=>S.slice(3,7)),4));let M=new xi(E,this.pointMat);M.userData.own=!0,M.position.copy(d),M.renderOrder=5,t.g.add(M),t.points=M}this.root.add(t.g),t.ready=!0}landColor(t,e,n){let s=_i(t[0]*.03,t[2]*.03,3),r=this.id,o=t[1],a,c=[.3,.275,.24];r==="pass"?(a=s>0?[.3,.2,.07]:[.22,.19,.07],c=[.27,.25,.23]):r==="coast"?a=[.17+s*.08,.2+s*.04,.065]:r==="forest"?a=s>.05?[.13,.125,.045]:[.17,.125,.07]:r==="track"?a=[.16,.2,.07]:a=[.17+s*.07,.19+s*.03,.07],n<1.6&&(a=a.map((h,u)=>rt([.27,.23,.17][u],h,Bt(0,1.6,n))));let l=1-Bt(.62,.8,e+s*.12);return a=a.map((h,u)=>rt(h,c[u]*(.9+s*.5),l)),r==="coast"&&o<3.5&&(a=a.map((h,u)=>rt([.36,.32,.25][u],h,Bt(1,3.5,o)))),a.map(h=>Math.max(h,.01))}rails(t,e,n,s,r,o,a,c){let l=this.road,h=this.id,u=new _n,d=new _n,f=[],m=(g,p)=>{let w=r+g*ee,y=e[g];if(l.zone(w,"tunnel"))return!1;if(l.zone(w,"bridge"))return"b";if(h==="coast")return p>0;if(h==="highway")return!0;if(h==="pass"){let _=a+14,E=y.x+y.ct*_*p,M=y.z+y.st*_*p;return l.height(E,M,l.index(M))<y.y-2.5}return!1};if(h==="city"||h==="forest"||h==="track")return;for(let g of[-1,1]){let p=-1,w=null,y=_=>{if(p<0||_<=p)return;let E=g*(a-.18);if(w==="b"){for(let[M,S,A,v,b]of[[0,0,.06,.75,[-1,.2]],[.06,.75,.36,.75,[0,1]],[.36,.75,.36,-1.3,[1,0]]])s(d,E+g*M,S,E+g*A,v,[b[0]*g,b[1]],0,p,_);for(let M of[.95,1.2])s(u,E+g*.2,M,E+g*.2,M+.07,[-g,0],0,p,_)}else{let M=[[.1,.82],[0,.76],[0,.68],[.08,.62],[0,.56],[0,.48],[.1,.42]];for(let S=0;S<6;S++)s(u,E+g*M[S][0],M[S][1],E+g*M[S+1][0],M[S+1][1],[-g*.9,S%3===0?.5:S%3===2?-.4:0],0,p,_);for(let S=p;S<=_;S+=2){let A=n(S,E+g*.17,-.3);f.push({x:A[0]+t.o.x,y:A[1]+t.o.y,z:A[2]+t.o.z,sc:[.13,1.1,.13],c:[.55,.57,.58],d:E,ls:S*ee})}}p=-1};for(let _=0;_<=o;_++){let E=m(_,g);E!==(p<0?!1:w)&&(y(_),E&&(p=_,w=E))}y(o)}if(h==="highway"){for(let p of[-1,1])for(let[w,y,_,E,M]of[[.32,0,.12,.35,[1,.5]],[.12,.35,.08,1.05,[1,.1]],[.08,1.05,0,1.05,[0,1]]])s(d,p*w,y,p*_,E,[M[0]*p,M[1]]);if(vn(t.k*.21,8.8)>.12&&!l.zone(r,"tunnel")&&!l.zone(r+Ye,"tunnel")&&!l.zone(r+48,"tunnel")&&!l.zone(r+48,"bridge")){let p=new _n;for(let[w,y]of[[0,2],[2,4.6]])s(p,a+.35,w,a+.35,y,[-1,0]);this.wallMat||(this.wallMat=fe(new ie({color:16777215,roughness:.4,metalness:.1,side:_e,transparent:!0}),{rd:1,key:"nw",fHead:"float gA2=1.;",frag:"float pz=fract(vRd.y/4.); float h=vRd.z; float fr=step(pz,.03)+step(.97,pz)+step(abs(h-2.),.06)+step(4.5,h); if(h<2.){ diffuseColor.rgb=mix(vec3(.17,.27,.25),vec3(.3,.42,.38),step(.5,fract(h*4.))); } else { diffuseColor.rgb=vec3(.42,.52,.54); diffuseColor.a=.34; } if(fr>0.){ diffuseColor.rgb=vec3(.42,.44,.45); diffuseColor.a=1.; }"})),this.add(t,p.make(),this.wallMat,{cast:!0})}}u.empty||this.add(t,u.make(),this.steel,{cast:!0}),d.empty||this.add(t,d.make(),this.conc,{cast:!0}),this.inst(t,this.g.box,this.prop,f,{cast:!0});for(let g of l.zones){if(g.type!=="tunnel"||g.s1<r||g.s0>r+Ye)continue;let p=Math.max(0,Math.ceil((g.s0-r)/ee)),w=Math.min(o,Math.floor((g.s1-r)/ee)),y=a+.9,_=Math.min(5.6+y*.12,7.6),E=16;if(w>p){let M=new _n;for(let S=0;S<E;S++){let A=k=>{let V=Math.PI*(k/E);return[Math.cos(V)*y,k===0||k===E?-.9:Math.pow(Math.sin(V),.62)*_-.05]},[v,b]=A(S),[T,C]=A(S+1),P=Math.hypot(T-v,C-b),D,N;for(let k=p;k<=w;k+=1){let V=n(k,v,b+v*e[k].bank),z=n(k,T,C+T*e[k].bank),K=(C-b)/P,ct=-(T-v)/P,dt=-1,gt=[e[k].ct*K*dt,-ct*dt*-1,e[k].st*K*dt],Vt=M.v(...V,gt[0],gt[1],gt[2],S/E,k*ee/6,[v,k*ee,b,1]),qt=M.v(...z,gt[0],gt[1],gt[2],(S+1)/E,k*ee/6,[T,k*ee,C,1]);k>p&&M.q(D,N,Vt,qt),D=Vt,N=qt}}this.tunMat||(this.tunMat=fe(new ie({color:12104356,roughness:.75,side:_e}),{rd:1,tun:1,key:"tunnel",uniforms:{},fHead:"vec3 gEm=vec3(0.);",frag:"float h=vRd.z,s=vRd.y; float jt=smoothstep(.02,.0,abs(fract(s/6.)-.5)-.485); diffuseColor.rgb*=.8+.25*ns(vec2(s*.4,h)); diffuseColor.rgb*=1.-.35*(1.-smoothstep(.0,.03,abs(fract(s/6.)))); if(h<2.6) diffuseColor.rgb=mix(vec3(.62,.62,.58),vec3(.5,.52,.5),step(.5,fract(h*1.2)))*(.85+.2*ns(vec2(s*.7,h*3.))); float strip=smoothstep(.16,.10,abs(h-TH))*step(fract(s/6.),.62); gEm=strip*uTunC*9.; { float g=exp(-abs(h-TH)*1.2)*(.5+.5*smoothstep(.62,.0,abs(fract(s/6.)-.31))); diffuseColor.rgb*=.55+g*1.5; }",emis:"totalEmissiveRadiance+=gEm;",define:`#define TH ${(_*.86).toFixed(2)}`})),this.tunMat.userData.th=_,this.add(t,M.make(),this.tunMat,{recv:!1})}for(let[M,S]of[[g.s0,-1],[g.s1,1]])if(M>=r&&M<r+Ye){let A=this.surf(M,0,{}),v=new qs,b=y+9,T=_+6.5;v.moveTo(-b,-4),v.lineTo(b,-4),v.lineTo(b,T-2.5),v.lineTo(b-4,T),v.lineTo(-b+4,T),v.lineTo(-b,T-2.5),v.closePath();let C=new rs;for(let z=0;z<=24;z++){let K=Math.PI*z/24;C.lineTo(Math.cos(K)*y,Math.pow(Math.sin(K),.62)*_)}C.lineTo(-y,-3),C.lineTo(y,-3),v.holes.push(C);let P=new Qr(v,{depth:1.1,bevelEnabled:!1,curveSegments:8}),D=P.attributes.position.count,N=new Float32Array(D*4);for(let z=0;z<D;z++)N.set([P.attributes.position.getX(z),M-r,P.attributes.position.getY(z),0],z*4);P.setAttribute("aRd",new me(N,4));let k=P.attributes.uv;for(let z=0;z<k.count;z++)k.setXY(z,k.getX(z)*.2,k.getY(z)*.2);let V=new Ft(P,this.conc);V.userData.own=!0,V.castShadow=V.receiveShadow=!0,V.position.set(A.x+(S<0,0),A.y,A.z),V.rotation.y=-A.th,V.position.x-=Math.sin(A.th)*(S<0?0:-1.1)*-1*0,t.g.add(V)}}let x=[];for(let g=0;g<o;g+=16){let p=r+g*ee;if(l.zoneW(p,"bridge",20)>.4)for(let y of h==="highway"?[-1,1]:[0]){let _=n(g,y*c*.55,-46);x.push({x:_[0]+t.o.x,y:_[1]+t.o.y,z:_[2]+t.o.z,sc:[h==="highway"?3.4:3,45,2],ry:-e[g].th,c:[.5,.49,.47]})}}this.inst(t,this.g.box,this.prop,x,{cast:!0})}*plants(t,e,n,s){let r=this.road,o=this.id,a={broad:[],broad2:[],pine:[],con:[],farB:[],farC:[],grass:[],reed:[],bush:[],bare:[]},c=[],l={},h=(m,x,g,p,w)=>{r.pos(x,g,l);let y=r.index(l.z),_=r.height(l.x,l.z,y),E=1e9;for(let S=Math.max(0,y-40);S<y+40;S+=2){let A=l.x-r.X[S],v=l.z-r.Z[S];E=Math.min(E,A*A+v*v)}if(Math.sqrt(E)<s+(m==="grass"?.15:m==="bush"||m==="reed"?.9:2)||o==="coast"&&_<2.5||r.zone(x,"tunnel")&&Math.abs(g)<s+14||r.zoneW(x,"bridge",10)>.3&&Math.abs(g)<s+4)return null;let M={x:l.x,y:_-.08,z:l.z,s:p,ry:e()*Ce,c:w,d:g,ls:x-n};return a[m].push(M),M},u={coast:{n:150,near:12,k:["pine","broad","pine"],far:["farB","farC"]},pass:{n:400,near:26,k:["broad","broad2","con"],far:["farB","farB","farC"]},highway:{n:150,near:5,k:["broad","pine"],far:["farB","farC","farB"]},forest:{n:190,near:62,k:["con","broad2","con","broad"],far:["farC","farB"]},track:{n:14,near:0,k:["broad"],far:["farB","farC"]}}[o],d=()=>{let m=e();if(o==="pass")return m<.3?[1.5,.62,.22]:m<.52?[1.55,1,.25]:m<.7?[1.3,.42,.2]:m<.85?[1.05,.85,.35]:[.8,.85,.5];let x=.72+e()*.4;return o==="forest"?[x*.75,x*.92,x*.6]:[x*.88,x,x*.68]},f=m=>{let x=.7+e()*.35;return m==="pine"?[x*.85,x,x*.7]:[x*.72,x*.92,x*.72]};for(let m=0;m<u.near;m++){let x=e.pick(u.k),g=e.sign(),p=n+e()*Ye,w=g*(s+(o==="forest"?2:3.2)+Math.pow(e(),1.4)*(o==="highway"?30:22)),y=h(x,p,w,.8+e()*.6,x==="pine"||x==="con"?f(x):d());y&&c.push({...y,sc:[y.s*1,y.s*(x==="pine"?1.25:x==="con"?1.5:1),y.s],s:void 0,c:x==="pine"?[1.35,.85,.6]:[.9,.9,.9]}),m%16===15&&(yield)}for(let m=0;m<u.n;m++){let x=e.pick(u.far),g=e.sign(),p=e(),w=22+p*p*(o==="track"?340:190);o==="track"&&w<150||(h(x,n+e()*Ye,g*(s+w),.85+e()*.7,(x==="farC"?f(x):d()).map(y=>y*.7)),m%20===19&&(yield))}if(o!=="track"){let m=o==="pass"?[1.35,1,.5]:o==="coast"?[.95,1,.5]:[.75,.95,.42],x=o==="highway"?90:210;for(let g=0;g<x;g++){let p=.7+e()*.5;h("grass",n+e()*Ye,e.sign()*(s+.3+Math.pow(e(),1.7)*9),.7+e()*1,m.map(w=>w*p)),g%30===29&&(yield)}for(let g=0;g<26;g++)h((o==="pass"||o==="coast")&&e()<.55?"reed":"bush",n+e()*Ye,e.sign()*(s+1+e()*8),.6+e()*.7,o==="pass"&&e()<.5?[1.3,.8,.35]:[.8,.95,.55])}for(let m in a)this.inst(t,this.g[m],this.fol,a[m],{cast:m!=="grass"&&!m.startsWith("far"),recv:!0});if(this.inst(t,this.g.trunk,this.trunk,c,{cast:!0}),yield,o==="highway"&&ir(t.k,5)>.55&&!r.zone(n+48,"tunnel")&&!r.zone(n,"tunnel")&&!r.zone(n+95,"tunnel")){let m=[],x=e.sign(),g=e.int(3,6),p=e.range(40,74);for(let w=0;w<g;w++){let y=n+e()*Ye,_=x*(s+60+e()*120);r.pos(y,_,l);let E=r.height(l.x,l.z,r.index(l.z)),M=p*(.9+e()*.2);m.push({x:l.x,y:E-3,z:l.z,ry:e.pick([.3,.35,1.8]),sc:[34,M,12],b:[34,M,12,2+e()]})}this.inst(t,this.g.box,this.bMat,m,{b:1})}}*town(t,e,n,s,r,o,a){let c=[],l=[],h=new _n,u=t.o,d=o+Eh,f=this.road,m=(y,_,E,M,S,A,v,b)=>{let T=this.surf(vt(y,0,1e9),0,{}),C=Math.cos(T.th),P=Math.sin(T.th),D=T.x+C*_-u.x,N=T.y+E-u.y,k=T.z+P*_-u.z,V=-T.th+A,z=Math.cos(V),K=-Math.sin(V),ct=Math.sin(V),dt=Math.cos(V),gt=h.p.length/3;for(let[Vt,qt]of[[-1,-1],[1,-1],[-1,1],[1,1]])h.v(D+z*Vt*M/2,N+qt*S/2,k+K*Vt*M/2,ct,0,dt,Vt<0?v[0]:v[2],qt<0?v[1]:v[3],[_,y-r,E,b]);h.q(gt,gt+1,gt+2,gt+3)},x=y=>{let _=y%4/4,E=1-(Math.floor(y/4)+1)/16;return[_+.002,E+.001,_+.248,E+.0615]},g=y=>[y/16+.001,.251,(y+1)/16-.001,.499];for(let y of[-1,1]){let _=e()*3;for(;_<Ye-5;){let E=e.range(9,21),M=_+E/2;if(a&&M+E/2>34&&M-E/2<62&&_<62){_=62;continue}if(_+E>Ye)break;let S=e()<.2,A=3.6+3.5*(S?e.int(9,17):e.int(2,7)),v=e.range(12,18),b=y*(d+v/2+e()*.8),T=this.surf(r+M,0,{}),C=.02+e()*.96,P=T.x+Math.cos(T.th)*b,D=T.z+Math.sin(T.th)*b;c.push({x:P,y:T.y,z:D,ry:-T.th,sc:[v,A,E],b:[v,A,E,C]}),e()<.7&&l.push({x:P,y:T.y+A,z:D,ry:-T.th,sc:[v*.35,2.6,E*.4],c:[.5,.5,.48]}),e()<.5&&l.push({x:P+2,y:T.y+A,z:D+1,cyl:1,sc:[2,2.2,2],c:e()<.5?[.12,.3,.6]:[.8,.62,.1]});let N=y*(Math.abs(b)-v/2-.12),k=y>0?-Math.PI/2:Math.PI/2,V=Math.max(1,Math.round(E/6.5));for(let z=0;z<V;z++)m(r+_+(z+.5)*E/V,N,3.35,E/V-.35,Math.min((E/V-.35)/4,1.25),k,x(e.int(0,31)),e()<.85?1:.1);if(e()<.75){let z=e.int(1,3);for(let K=0;K<z;K++)m(r+_+.6+K*.05,y*(Math.abs(N)-.75),6.2+K*3.6+e(),1.05,3.3,0,g(e.int(0,15)),e()<.85?1:.15)}A>14&&e()<.5&&m(r+M,N,A-1.6,Math.min(E*.8,9),2,k,x(e.int(0,31)),1),_+=E+(e()<.25?e.range(1.5,4):.4),c.length%3===0&&(yield)}for(let E=0;E<3;E++){let M=e()*Ye,S=y*(d+40+e()*90),A=e.range(26,78),v=this.surf(r+M,0,{});if(a&&Math.abs(M-48)<24)continue;let b=e()<.55,T=b?34:e.range(18,30),C=b?13:T;c.push({x:v.x+Math.cos(v.th)*S,y:v.y,z:v.z+Math.sin(v.th)*S,ry:-v.th,sc:[C,A,T],b:[C,A,T,b?2+e()*.9:.02+e()*.9]})}if(a)for(let E of[-1,1])for(let M=0;M<4;M++){let S=e.range(12,18),A=y*(d+24+M*19),v=this.surf(r+48,0,{}),b=E*(6.5+3+8),T=3.6+3.5*e.int(2,9);c.push({x:v.x+Math.cos(v.th)*A+Math.sin(v.th)*b,y:v.y,z:v.z+Math.sin(v.th)*A-Math.cos(v.th)*b,ry:-v.th,sc:[S,T,13],b:[S,T,13,.02+e()*.9]})}}this.inst(t,this.g.box,this.bMat,c,{b:1,cast:!0}),this.inst(t,this.g.box,this.prop,l.filter(y=>!y.cyl)),this.inst(t,this.g.cyl,this.prop,l.filter(y=>y.cyl)),this.add(t,h.make(),this.shop),yield;let p=[],w=[];for(let y of[-1,1])for(let _=0;_<6;_++){let E=_*16+8;if(a&&E>26&&E<70)continue;let M=s(E/ee,y*(o+1),.1),S=.8+e()*.3,A=.62+e()*.14,v={x:M[0]+u.x,y:M[1]+u.y,z:M[2]+u.z,s:A,ry:e()*Ce,c:[1.5*S,1.12*S,.28*S],d:y*(o+1),ls:E,h:4};p.push(v),w.push({...v,s:void 0,sc:[A,A,A],h:1.5})}this.inst(t,this.g.broad2,this.fol,p,{cast:!0}),this.inst(t,this.g.trunk,this.trunk,w,{cast:!0})}furniture(t,e,n,s,r,o,a,c){let l=this.id,h=t.o,u=[],d=[],f=this.road,m=new _n,x=y=>({x:y[0]+h.x,y:y[1]+h.y,z:y[2]+h.z}),g=(y,_,E,M,S,A,v=0)=>{let b=s(y,_,E),T=-n[y].th+v,C=Math.cos(T),P=-Math.sin(T),D=Math.sin(T),N=Math.cos(T),k=m.p.length/3;for(let[V,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.v(b[0]+C*V*M/2,b[1]+z*S/2,b[2]+P*V*M/2,D,0,N,V<0?A[0]:A[2],z<0?A[1]:A[3],[_,y*ee,E,0]);m.q(k,k+1,k+2,k+3)},p=(y,_,E=1,M=1)=>[(y*128+1)/1024,1-((_+M)*128-1)/512,((y+E)*128-1)/1024,1-(_*128+1)/512],w=(y,_,E,M=.08,S=[.55,.57,.58])=>d.push({...x(s(y,_,-.4)),sc:[M,E+.4,M],c:S,d:_,ls:y*ee,h:2});if(l==="city"){for(let y of[-1,1])for(let _=0;_<3;_++){let E=_*32+(y<0?16:0),M=E/ee,S=y*(o+.55);w(M,S,8.7,.16,[.22,.24,.26]);let A=s(M,y*(o-.55),8.65);u.push({...x(A),sc:[2.3,.09,.1],ry:-n[M].th,c:[.22,.24,.26]},{...x(s(M,y*(o-1.1),8.56)),sc:[.95,.1,.3],ry:-n[M].th,c:[.5,.5,.5]});let v=s(M,y*(o-1.1),8.5);t.pts.push([...v,2.6,1.9,1.15,2.2])}if(c){t.sig=[];for(let y of[1,-1]){let _=y>0?31:17,E=y*(o+.6);w(_,E,6.2,.2,[.75,.72,.2].map(S=>S*.5));let M=6.6;u.push({...x(s(_,E-y*M/2,5.95)),sc:[M,.13,.13],ry:-n[_].th,c:[.4,.4,.38]});for(let S of[2.6,5.8]){u.push({...x(s(_,E-y*S,5.55)),sc:[1.5,.44,.24],ry:-n[_].th,c:[.05,.05,.055]});let A=t.pts.length;for(let v=0;v<3;v++){let b=s(_,E-y*S+y*(v-1)*-.46*-1,5.77);t.pts.push([b[0]-Math.sin(n[_].th)*y*.16,b[1],b[2]+Math.cos(n[_].th)*y*.16,0,0,0,.9])}t.sig.push(A)}}}}else if(l!=="track"&&l!=="forest"){let y={coast:2,pass:1,highway:3}[l];t.k%9===2&&!f.zone(r+20,"tunnel")&&(w(10,o+.5,2.6),g(10,o+.5,2.6,.75,.75,p(y,0)));for(let _ of f.zones)if(_.type==="hair"||l==="coast"){if(_.type!=="hair")continue;for(let M=Math.max(r,_.s0+6);M<Math.min(r+Ye,_.s1+8);M+=7){let S=Math.round((M-r)/ee);if(S>47)break;let A=-_.dir,v=A*(o+.35);w(S,v,1.3,.06),g(S,v,1.35,.55,.65,p(_.dir>0?6:7,0),A*-.35)}let E=_.s0-34;if(E>=r&&E<r+Ye){let M=Math.round((E-r)/ee);w(Math.min(M,47),o+.5,2.3),g(Math.min(M,47),o+.5,2.35,.85,.8,p(_.dir>0?4:5,0))}}if(l==="highway"&&t.k%9===4&&!f.zone(r+40,"tunnel")){let E=Math.floor(t.k/9)%4;for(let M of[o+.7,0])w(20,M,7.4,.32);u.push({...x(s(20,o/2+.3,7.2)),sc:[o+1.2,.35,.3],ry:-n[20].th,c:[.5,.52,.53]}),g(20,o*.62,7.3,6.4,2.4,[p(E%2*4,1,4,1.5),p(E%2*4,2.5,4,1.5)][E>>1])}if(l==="coast"||l==="pass"){let _=[],E=-(o+2.6),M=null;for(let S of[0,48,96]){let A=r+S;if(f.zoneW(A,"tunnel",1)>0||f.zoneW(A,"bridge",1)>0){M=null;continue}let v=S/ee,b=s(v,E,0),T=f.height(b[0]+h.x,b[2]+h.z,f.index(b[2]+h.z))-h.y;S<96&&(d.push({x:b[0]+h.x,y:T+h.y-.4,z:b[2]+h.z,sc:[.3,9.4,.3],c:[.62,.61,.58],d:E,ls:S,h:3}),u.push({x:b[0]+h.x,y:T+h.y+8.3,z:b[2]+h.z,sc:[1.8,.1,.1],ry:-n[v].th,c:[.4,.4,.4]}));let C=[b[0],T+8.45,b[2],n[v].ct,n[v].st];if(M)for(let P of[-.8,0,.8])for(let D=0;D<10;D++)for(let N of[D/10,(D+1)/10])_.push(rt(M[0]+M[3]*P,C[0]+C[3]*P,N),rt(M[1],C[1],N)-Math.sin(N*3.14)*.9-(P===0?-.1:0),rt(M[2]+M[4]*P,C[2]+C[4]*P,N));M=C}if(_.length){let S=new te;S.setAttribute("position",new Nt(_,3));let A=new ss(S,this.wire);A.userData.own=!0,A.position.copy(h),t.g.add(A)}}if(l!=="highway")for(let _=0;_<48;_+=12)for(let E of[-1,1]){if(f.zone(r+_*ee,"tunnel"))continue;let M=E*(o+.02);u.push({...x(s(_,M,0)),sc:[.1,.95,.05],ry:-n[_].th,c:[.8,.8,.78],d:M,ls:_*ee});let S=s(_,M-E*.02,.84);t.pts.push([S[0],S[1],S[2],(E>0,.5),E>0?.42:.1,.05,.12])}}l==="track"&&this.trackProps&&this.trackProps(t,s,n,r,u,d,x,g),this.inst(t,this.g.box,this.prop,u,{cast:!0}),this.inst(t,this.g.cyl,this.prop,d,{cast:!0}),m.empty||this.add(t,m.make(),this.sign,{cast:!0})}signal(t,e){let n=(e+t*7.3)%30;return n<16?"g":n<19?"y":"r"}signals(t){if(this.id==="city")for(let[e,n]of this.chunks){if(!n.sig||!n.points)continue;let s=this.signal(e,t);if(n.sigNow===s)continue;n.sigNow=s;let r=n.points.geometry.attributes.aC,o=[s==="r"?[2.6,.12,.06]:[.05,0,0],s==="y"?[2.4,1.3,.1]:[.04,.02,0],s==="g"?[.1,2.2,1.1]:[0,.03,.01]];for(let a of n.sig)for(let c=0;c<3;c++)r.setXYZ(a+c,...o[c]),r.setW(a+c,s==="ryg"[c]?.95:.4);r.needsUpdate=!0}}lamps(t,e){let n=se.uLampP.value,s=this.c.lamp,r={},o=se.uLamp.value.w;for(let c=0;c<4;c++)n[c].w=0;let a=this.road.zone(t,"tunnel")||this.road.zone(t+14,"tunnel");if(a){let c=Math.round(t/12);for(let l=0;l<4;l++){let h=(c+(l>>1))*12;if(h<a.s0||h>a.s1)continue;this.surf(h,(l%2?1:-1)*this.road.half*.75,r);let u=l%2?1:-1,d=u*this.road.half*.7;n[l].set(r.x+Math.cos(r.th)*d,r.y+5.6,r.z+Math.sin(r.th)*d,9)}se.uLampC.value.setRGB(1,.76,.46);return}if(se.uLampC.value.setRGB(1,.76,.48),s&&o>0){let c=Math.floor((t+6)/(s/2));for(let l=0;l<4;l++){let h=c+l-1,u=h*s/2,d=h%2?-1:1,f=d*(this.road.half+this.c.shoulder-1.1);u<0||(this.surf(u,0,r),n[l].set(r.x+Math.cos(r.th)*f,r.y+8.5,r.z+Math.sin(r.th)*f,o*.9))}}}},qx=new Ct;var ff={yuseong:{ev:1,m:2180,f:.49,a:.6,P:560,F:20500,vmax:262,grip:1.12,cd:.52,cl:.25,roll:1.5,pitch:1.3,soft:.35,buzz:.5,quick:1.12,regen:2.4,range:480},solgae:{m:1610,f:.505,a:1,P:300,T:510,red:7e3,idle:720,gears:[4.7,3.13,2.1,1.67,1.29,1,.84,.67],fd:3.15,vmax:252,grip:1.03,cd:.6,cl:.05,roll:2.4,pitch:2,soft:.45,buzz:.55,quick:1.1,shift:.14},gureum:{m:2240,f:.52,a:1,P:370,T:710,red:6200,idle:560,gears:[4.7,3,2.1,1.6,1.25,1,.82,.64],fd:2.9,vmax:250,grip:.96,cd:.62,cl:0,roll:3.4,pitch:3,soft:1,buzz:.12,quick:.84,shift:.32},dambi:{m:1470,f:.385,a:1,P:330,T:480,red:8500,idle:850,gears:[3.9,2.3,1.65,1.3,1.08,.88,.7],fd:3.75,vmax:302,grip:1.12,cd:.62,cl:.45,roll:1.4,pitch:1.7,soft:.2,buzz:.9,quick:1.2,shift:.07},salk:{m:1690,f:.55,a:.45,P:300,T:520,red:7e3,idle:800,gears:[3.56,2.52,1.68,1.02,.79,.76,.63],fd:4.1,vmax:250,grip:1.06,wet:1.12,snow:1.35,cd:.7,cl:.12,roll:2.1,pitch:1.9,soft:.42,buzz:.6,quick:1.05,shift:.09,turbo:1},goyo:{ev:1,m:1790,f:.48,a:1,P:210,F:9300,vmax:201,grip:.95,cd:.45,cl:0,roll:2.6,pitch:2.1,soft:.6,buzz:.28,quick:1,regen:2.7,range:540},dungji:{m:2020,f:.55,a:.4,P:185,T:420,red:6e3,idle:680,gears:[5,3.2,2.1,1.7,1.27,1,.85,.65],fd:3.4,vmax:200,grip:.92,wet:1.04,snow:1.15,cd:.86,cl:0,roll:4,pitch:3,soft:.85,buzz:.22,quick:.86,shift:.26},bawi:{m:2160,f:.52,a:.5,P:150,T:500,red:4400,idle:700,gears:[4.7,3,2.1,1.6,1.28,1,.8,.65],fd:4.1,vmax:172,grip:.84,wet:1.05,snow:1.35,dirt:1.32,cd:1.35,cl:0,roll:5.4,pitch:4.2,soft:1.15,buzz:1,quick:.74,shift:.32,tall:1},beom:{m:1480,f:.42,a:.68,P:470,T:600,red:8800,idle:950,gears:[3.13,2.18,1.63,1.28,1.03,.84,.69],fd:4.5,vmax:325,grip:1.22,cd:.72,cl:.95,roll:.9,pitch:1,soft:.1,buzz:1.25,quick:1.32,shift:.05},dokkaebi:{ev:1,m:1980,f:.5,a:.62,P:440,F:16800,vmax:260,grip:1.08,cd:.7,cl:.2,roll:2,pitch:1.9,soft:.35,buzz:.7,quick:1.18,regen:3.2,range:390,fake:{red:8e3,idle:1e3,steps:[48,82,118,156,200,250]}},mulgyeol:{ev:1,m:2080,f:.5,a:.55,P:310,F:12600,vmax:210,grip:1,cd:.52,cl:.05,roll:2.3,pitch:1.7,soft:.55,buzz:.35,quick:1,regen:3.4,range:510},baram:{m:990,f:.5,a:1,P:118,T:188,red:7500,idle:850,gears:[3.6,2.1,1.45,1.08,.84,.68],fd:3.9,vmax:214,grip:.98,cd:.6,cl:0,roll:3.2,pitch:2.4,soft:.45,buzz:1.05,quick:1.16,shift:.24,manual:1}},zi=9.81,Yx=(i,t)=>{let e=t/i.red,n=i.turbo||i.tall?Bt(.06,.3,e)*(1-.32*Bt(.72,1.02,e)):rt(.62,1,Bt(.05,.6,e))*(1-.2*Bt(.82,1.02,e));return Math.min(i.T*n,i.P*1e3/(t*.10472+1))*(t>i.red?0:1)},Fl=class{constructor(t,e){this.spec=t,this.d=e,this.R=t.body.R,this.wb=t.body.wb,this.a=this.wb*(1-e.f),this.b=this.wb*e.f,this.h=t.body.H*.36,this.Iz=e.m*this.a*this.b*1.08,this.width=t.body.W,this.reset(0,0,0)}reset(t,e,n,s=0){Object.assign(this,{x:t,z:e,yaw:n,vx:s,vy:0,r:0,st:0,ax:0,ay:0,gear:1,rpm:this.d.idle||0,shiftT:0,thr:0,brk:0,pitch:0,pitchV:0,rollA:0,rollV:0,heave:0,heaveV:0,slip:0,spin:0,kwF:0,boost:0,split:this.d.a,soc:82,limitCut:0,ev:[],dist:this.dist||0,bump:0,wheelRot:0,lat:0})}mu(t){let e=this.d,n=e.grip;return t.rain&&(n*=.74*(e.wet||1)),t.snow&&(n*=.4*(e.snow||1)),t.dirt&&(n*=.66*(e.dirt||1)),t.off&&(n*=.62*(e.dirt||1)),n}step(t,e,n){let s=this.d,r=4,o=t/r,a=e.assist??1,c=this.mu(n);this.ev.length=0,this.thr=we(this.thr,e.thr,e.thr>this.thr?14:22,t),this.brk=we(this.brk,e.brk,16,t);let l=Math.max(this.vx,0),h=.56,u=Math.atan(this.wb*c*zi*(a>.5?.98:1.25)/(l*l+5))+.022,d=Math.min(h,u*(a?1:1.5)+(l<8?.2:0));this.dmax=d;let f=vt(e.steer,-1,1)*d+(e.ff||0),m=(e.analog?9:4.4)*s.quick;this.st+=vt(f-this.st,-m*t*Math.max(d,.05)*1.4-.002,m*t*Math.max(d,.05)*1.4+.002),this.st=vt(this.st,-h,h);let x=0;for(let T=0;T<r;T++){let C=this.vx,P=Math.abs(C),D=0,N=this.thr;this.limitCut>0&&(N*=.1,this.limitCut-=o);let k=e.reverse&&C<2.5;if(n.go===!1&&(N=0),s.ev){let J=P*3.6/s.vmax;D=N*Math.min(s.F,s.P*1e3/Math.max(P,3))*(J>1?0:1),k&&(D=-this.thr*3600*(C>-6?1:0)),N<.04&&C>.4&&!k&&(D-=s.m*s.regen*.62*Bt(.3,5,C)*(1-Bt(20,60,C)*.55)),x=D*C/1e3}else{let J=s.gears[this.gear-1]*s.fd,G=P/this.R,X=G*J*9.549;this.shiftT>0&&(this.shiftT-=o,N*=.12);let st=this.gear===1?Math.max(X,s.idle+N*(s.turbo?2300:1700)*(1-Bt(2,9,P))):Math.max(X,s.idle);this.rpm+=(st-this.rpm)*Math.min(1,o*(this.shiftT>0?18:40)),s.turbo&&(this.boost+=(N*Bt(.15,.4,this.rpm/s.red)-this.boost)*o*3.2);let j=s.turbo?.55+.45*this.boost:1;D=N*Yx(s,this.rpm)*j*J*.9/this.R,k?D=-this.thr*4200*(C>-6?1:0):this.gear>0&&C>1&&(D-=(1-N)*(.045*s.T*(.35+this.rpm/s.red))*J/this.R),this.rpm>s.red*.995&&this.limitCut<=0&&(this.limitCut=.045,this.ev.push("limit")),x=D*C/1e3,P*3.6>s.vmax&&(D=Math.min(D,0))}let V=this.brk*s.m*zi*1.18*Math.min(1,c+.12),z=s.m*zi,K=s.m*this.ax*this.h/this.wb,ct=s.cl*.6*C*C,dt=Math.max(z*s.f-K+ct*.45,300),gt=Math.max(z*(1-s.f)+K+ct*.55,300),Vt=c*Math.pow(dt/(z*s.f),-.12),qt=c*Math.pow(gt/(z*(1-s.f)),-.12)*1.04,Wt=s.a;s.a<.9&&s.a>.1&&(Wt=vt(s.a+(Math.abs(this.slipF||0)>.09?.15:0)-(this.spinR||0)*.3,.2,.85)),this.split=Wt;let nt=D*(1-Wt),q=D*Wt,Rt=Math.sign(C)||0,kt=P<.35;kt||(nt-=Rt*V*.62,q-=Rt*V*.38);let Dt=Vt*dt,Qt=qt*gt,pe=a>.3?.9:1;this.spinR=Math.max(0,Math.abs(q)/Qt-1),this.spinF=Math.max(0,Math.abs(nt)/Dt-1);let B=Math.max(this.spinR,this.spinF);nt=vt(nt,-Dt*(a?.93:.8),Dt*pe),q=vt(q,-Qt*(a?.93:.8),Qt*pe),this.spin=rt(this.spin,B>0?1:0,.1);let pt=Math.max(P,2.2),at=Math.atan2(this.vy+this.a*this.r,pt)*(Rt||1)-this.st*(Rt||1)*(Rt||1),ut=Math.atan2(this.vy-this.b*this.r,pt)*(Rt||1);this.slipF=at,this.slipR=ut;let ht=(J,G,X,st,j,xt)=>{let Tt=Math.sqrt(Math.max(.06,1-Math.pow(st/j,2)*.92));return-X*G*Tt*Math.sin(1.42*Math.atan(xt*J))},Et=ht(at,dt,Vt,nt,Dt,13.5),bt=ht(ut,gt,qt,q,Qt,15.5),At=.5*1.2*s.cd*C*P+s.m*zi*(n.off?.16:n.dirt?.026:n.snow?.022:.011)*(kt?C*3:Rt),Zt=Math.cos(this.st),Xt=Math.sin(this.st),F=nt*Zt+q-Et*Xt-At-s.m*zi*(n.grade||0),R=Et*Zt+bt+nt*Xt+s.m*zi*(n.bank||0),Z=F/s.m,tt=R/s.m,yt=this.a*(Et*Zt+nt*Xt)-this.b*bt;if(a>.3){let J=this.st*C/(this.wb+.0024*C*C*this.wb*.4),G=vt(this.r-J,-1.2,1.2);(Math.abs(ut)>.055||Math.abs(G)>.18)&&(yt-=G*s.m*3.6*a)}let it=C+(Z+this.vy*this.r)*o;kt&&this.brk>.1?(this.vx*=.6,Math.abs(this.vx)<.03&&(this.vx=0)):this.brk>.05&&it*C<0?this.vx=0:this.vx=it,this.vy+=(tt-C*this.r)*o,this.r+=yt/this.Iz*o;let L=Bt(4.5,1.2,P);L>0&&(this.vy=rt(this.vy,this.vx*Math.tan(this.st)*this.b/this.wb,L*.5),this.r=rt(this.r,this.vx*Math.tan(this.st)/this.wb,L*.5)),this.ax=rt(this.ax,Z,.08),this.ay=rt(this.ay,tt,.08),this.yaw+=this.r*o;let H=Math.sin(this.yaw),W=Math.cos(this.yaw);this.x+=(this.vx*H+this.vy*W)*o,this.z+=(-this.vx*W+this.vy*H)*o,this.dist+=P*o,this.wheelRot+=this.vx/this.R*o}this.lat=Math.max(Math.abs(this.slipF),Math.abs(this.slipR));let g=this.vx*3.6;if(s.ev)if(this.kwF=we(this.kwF,vt(x/s.P,-.35,1),9,t),this.soc=Math.max(3,this.soc-Math.max(x,x*.7)*t/3600/(s.range*.17)*100),s.fake){let T=s.fake,C=0;for(;C<T.steps.length-1&&g>T.steps[C]*(.62+.38*this.thr);)C++;C+1!==this.gear&&(C+1>this.gear?this.ev.push("up"):this.ev.push("down"),this.gear=C+1,this.limitCut=.05);let P=C?T.steps[C-1]:0,D=vt((g-P*.55)/(T.steps[C]*1-P*.55),0,1.04);this.rpm=we(this.rpm,rt(C?T.red*.42:T.idle,T.red,D)*(.9+.1*this.thr),12,t)}else this.rpm=Math.abs(this.vx)*90;else if(this.kwF=we(this.kwF,vt(x/s.P,0,1),9,t),this.soc=Math.max(4,this.soc-Math.max(x,4)*t/3600*.16),this.sinceUp=(this.sinceUp||0)+t,this.sinceDn=(this.sinceDn||0)+t,this.shiftT<=0&&!e.reverse){let T=s.gears.length,C=N=>Math.abs(this.vx)/this.R*s.gears[N-1]*s.fd*9.549,P=rt(.36,.975,Math.pow(this.thr,1.2))*s.red,D=rt(.2,.62,this.thr)*s.red;this.gear<T&&C(this.gear)>P&&(this.thr>.05||C(this.gear)>s.red*.8)&&(this.sinceDn>.9||C(this.gear)>s.red*.94)?(this.sinceUp=0,this.gear++,this.shiftT=s.shift,this.ev.push("up")):this.gear>1&&C(this.gear)<D&&C(this.gear-1)<s.red*.9&&(this.sinceUp>1.5||this.thr>.9||C(this.gear)<s.red*.12)&&(this.sinceDn=0,this.gear--,this.shiftT=s.shift*.8,this.ev.push("down"))}let p=Math.abs(this.vx),w=n.s||0,y=(n.dirt?2.6:n.off?2.8:n.city?.9:.75)*(n.snow?1.3:1),_=y*(.35+s.buzz*.65)*Bt(.5,12,p),E=vn(w*.09,1.3)*.5+vn(w*.31,7.7)*.3,M=vn(w*1.7,3.1)*.12,S=E*.03*y*(.5+s.soft)+M*.03*_,A=rt(15,7.2,Math.min(s.soft,1)),v=rt(.55,.26,Math.min(s.soft,1)),b=(T,C,P)=>{let D=(P-this[T])*A*A-this[C]*2*v*A;this[C]+=D*t,this[T]+=this[C]*t};for(let T=0;T<1;T++)b("pitch","pitchV",vt(-this.ax/zi,-1.3,1.3)*s.pitch*.01745+vn(w*.13,21)*.006*y*(.4+s.soft)),b("rollA","rollV",vt(this.ay/zi,-1.5,1.5)*s.roll*.01745+vn(w*.11,41)*.006*y*(.4+s.soft)),b("heave","heaveV",S);return this.bump=M*_,Math.abs(this.ax)<.02&&(this.ax*=.9),this}};function Ul(i,t,e,n,s=2.4,r=140){let o=99,a={};for(let c=0;c<r;c+=6){i.at(t+c,a);let l=Math.abs(a.k),h=Math.sqrt(n/Math.max(l,4e-4));o=Math.min(o,Math.sqrt(h*h+2*s*Math.max(0,c-e*.35)))}return o}var Th=["#e8e8e6","#dcdedf","#1a1c1f","#2b2e33","#8b9096","#5c6268","#22324a","#6e1f22","#d8d2c4","#3c4a42"],kl=class{constructor(t,e){this.scene=t,this.w=e,this.list=[],this.kinds=[],this.r=ke(99),this.o={},this.root=new he,t.add(this.root);let n=new te;this.N=84,n.setAttribute("position",new me(new Float32Array(this.N*3),3)),n.setAttribute("aC",new me(new Float32Array(this.N*4),4)),this.pts=new xi(n,e.pointMat),this.pts.frustumCulled=!1,this.pts.renderOrder=6,t.add(this.pts)}prepare(){if(!this.kinds.length){for(let t of["solgae","dungji","goyo","salk","gureum","mulgyeol"]){let e=an.find(s=>s.id===t),n=ar(e,1);this.kinds.push(this.bake(n,e))}this.kinds.push(this.truck())}}bake(t,e){t.updateMatrixWorld(!0);let n=t.userData.mesh,s=[];t.traverse(a=>{if(!a.isMesh||a===n)return;let c=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let d in c.attributes)["position","normal"].includes(d)||c.deleteAttribute(d);c.applyMatrix4(a.matrixWorld);let l=a.material.color||new Ct(.1,.1,.1),h=c.attributes.position.count,u=new Float32Array(h*3);for(let d=0;d<h;d++)u.set([l.r,l.g,l.b],d*3);c.setAttribute("color",new me(u,3)),s.push(c)});let r=Xn(s),o=Th.slice(0,6).map((a,c)=>Sh(t.userData.tx,Th[(c*3+e.id.length)%Th.length],{flake:.3}));return{body:n.geometry,rest:r,mats:o,L:e.body.L,W:e.body.W,y:.66,hw:e.body.W*.38}}truck(){let t=jt.rbox,e=[],n=(s,r)=>{s=s.toNonIndexed&&s.index?s.toNonIndexed():s;for(let l in s.attributes)["position","normal"].includes(l)||s.deleteAttribute(l);let o=s.attributes.position.count,a=new Float32Array(o*3),c=new Ct(r);for(let l=0;l<o;l++)a.set([c.r,c.g,c.b],l*3);s.setAttribute("color",new me(a,3)),e.push(s)};n(t(2.3,2.5,5.2,.05,0,2.05,1.2),"#dfe3e4"),n(t(2.32,.3,5.22,.02,0,1.5,1.2),"#2a6f8f"),n(t(2.15,1.75,1.7,.22,0,1.45,-2.55),"#e9ebea"),n(t(1.95,.72,.1,.05,0,1.78,-3.38),"#101418"),n(t(2.17,.5,.7,.05,0,1.78,-2.7),"#101418"),n(t(2.2,.35,.2,.05,0,.62,-3.4),"#333"),n(t(1.6,.3,6.4,.05,0,.6,.2),"#1a1a1a");for(let s of[-2.5,1.9,2.95])for(let r of[-1,1]){let o=new Te(.44,.44,.34,18).rotateZ(Math.PI/2).translate(r*.92,.44,s);n(o,"#151515")}return{body:null,rest:Xn(e),L:7.2,W:2.35,y:.75,hw:.95,slow:.86,truck:1}}reset(t,e,n){for(let r of this.list)this.root.remove(r.g);if(this.list=[],this.n=t,!t){this.pts.visible=!1;return}this.prepare(),this.pts.visible=!0,this.rest||(this.rest=fe(new ie({vertexColors:!0,roughness:.55,metalness:.15}),{near:1,key:"trest"}));let s=this.w.c;for(let r=0;r<t;r++){let o=this.r,a=this.kinds[o()<(n==="highway"?.2:.08)?6:o.int(0,5)],c=new he,l=null;if(a.body){l=o.pick(a.mats);let m=new Ft(a.body,l);m.castShadow=!0,c.add(m)}let h=new Ft(a.rest,this.rest);h.castShadow=!0,c.add(h),this.root.add(c);let u=r%5<(s.lanes>1?3:2)?1:-1,d=s.lanes>1?o.int(a.truck?s.lanes-1:0,s.lanes-1):0,f={g:c,k:a,mat:l,dir:u,lane:d,v:s.tSpeed,s:0,d:0,f:.86+o()*.24,brake:0};this.place(f,e+(u>0?60+r*(s.lanes>1?34:80):130+r*70),1),this.list.push(f)}}laneD(t){let e=this.w.c;return t.dir*(e.median/2+(t.lane+.5)*e.laneW)}place(t,e){for(let n=0;n<8&&this.list.some(s=>s!==t&&s.dir===t.dir&&s.lane===t.lane&&Math.abs(s.s-e)<22);n++)e+=26;t.s=Math.max(8,e),t.d=this.laneD(t),t.v=this.w.c.tSpeed*t.f*(t.k.slow||1)}update(t,e,n){if(!this.n)return;let s=this.w,r=s.c,o=s.road,a=this.o,c=this.pts.geometry.attributes.position,l=this.pts.geometry.attributes.aC,h=null,u=0,d=s.pointMat.uniforms.gain.value>.4;for(let f of this.list){(f.dir>0?f.s<e.s-130||f.s>e.s+s.ahead-60:f.s<e.s-110)&&this.place(f,f.dir>0?f.s<e.s?e.s+s.ahead-160-this.r()*120:e.s+90+this.r()*100:e.s+s.ahead-130-this.r()*150);let m=Math.min(r.tSpeed*f.f*(f.k.slow||1),f.dir>0?Ul(o,f.s,f.v,2.6,1.8,70):99,f.dir<0?Math.sqrt(2.6/Math.max(4e-4,Math.abs(o.at(f.s,a).k))):99),x=vt((m-f.v)*.9,-3.2,1.7),g=(b,T,C)=>{let P=(b-f.s)*f.dir-C;if(P<-1||P>70)return;let D=3.5+f.v*1.25;x=Math.min(x,vt((P-D)*.35+(T-f.v)*.9,-8,1.7))};for(let b of this.list)b!==f&&b.dir===f.dir&&b.lane===f.lane&&g(b.s,b.v,(b.k.L+f.k.L)/2);if(Math.abs(e.d-f.d)<1.9&&g(e.s,e.v*(f.dir>0?1:-1),2.4+f.k.L/2),s.id==="city"){let b=this.stop(f.s,f.dir,n);if(b<60){let T=b-f.k.L/2;T>-3&&(x=Math.min(x,vt((T-1-f.v*1)*.4-f.v*.2,-6,1.7))),T<1.2&&T>-3&&(f.v=0,x=0)}}f.v=Math.max(0,f.v+x*t),f.brake=we(f.brake,x<-.6||f.v<.3?1:0,10,t),f.s+=f.v*f.dir*t,f.s<6&&(f.s=6),s.surf(f.s,f.d,a);let p=Math.cos(a.th),w=Math.sin(a.th);if(f.x=a.x+p*f.d,f.z=a.z+w*f.d,f.g.position.set(f.x,a.sy,f.z),f.g.rotation.set(a.g*(f.dir>0?1:-1),-a.th+(f.dir<0?Math.PI:0),-a.bank*f.dir*-1,"YXZ"),f.mat){let b=f.mat.userData.u;b.uHead.value=d?1.6:.5,b.uTail.value=Math.max(b.uTail.value*.8,(d?.5:.12)+f.brake*1.6)}let y=f.s-e.s,_=f.d-e.d,E=Math.hypot(y,_),M=Math.abs(e.v-f.v*f.dir);f.g.visible=E<700,(!h||E<h.dist)&&(h={dist:E,rel:M,side:f.dir,x:vt(_/4,-1,1),c:f,ds:y,dd:_});let S=w*f.dir,A=-p*f.dir,v=(e.x-f.x)*S+(e.z-f.z)*A;for(let b of[-1,1]){let T=v>0,C=f.k,P=T?C.L/2+.05:-C.L/2-.05,D=b*C.hw;if(u>=this.N)break;if(c.setXYZ(u,f.x+S*P+p*D,a.sy+(T?C.y:C.y+.16),f.z+A*P+w*D),!d)l.setXYZW(u,0,0,0,.1);else if(T){let N=Math.pow(vt(v/(E+.01),0,1),6);l.setXYZW(u,2.2*N+.3,2.1*N+.28,1.9*N+.25,.9+N*1.6)}else l.setXYZW(u,.9+f.brake*1.7,.05,.03,.8+f.brake*.5);u++,d&&u<this.N&&df.value>.5&&(c.setXYZ(u,c.getX(u-1),a.sy-0-.25,c.getZ(u-1)),l.setXYZW(u,l.getX(u-1)*.32,l.getY(u-1)*.32,l.getZ(u-1)*.32,1.5),u++)}}for(;u<this.N;u++)l.setXYZW(u,0,0,0,.01);return c.needsUpdate=l.needsUpdate=!0,this.near=h,h}stop(t,e,n){let r=Math.floor(t/96);for(let o=0;o<4;o++){let a=r+o*e;if((a%3+3)%3!==1)continue;let c=a*96+(e>0?28.4:67.6),l=(c-t)*e;if(!(l<-3))return this.w.signal(a,n)==="g"?999:l}return 999}leader(t,e=1.7){let n=null;for(let s of this.list){let r=s.s-t.s-s.k.L/2-t.halfL;r>-2&&r<120&&Math.abs(s.d-t.d)<e&&s.dir>0&&(!n||r<n.g)&&(n={g:r,v:s.v,c:s})}return n}hit(t){for(let e of this.list)if(Math.abs(e.s-t.s)<(e.k.L/2+t.halfL)*.96&&Math.abs(e.d-t.d)<(e.k.W/2+t.halfW)*.94)return e;return null}},df={value:0},pf=i=>df=i;var Nl=class{constructor(t){let n=ke(8),s=new Float32Array(1500*6),r=new Float32Array(1500*2);for(let l=0;l<1500;l++){let h=n(),u=n(),d=n();s.set([h,u,d,h,u,d],l*6),r.set([0,1],l*2)}let o=new te;o.setAttribute("position",new me(s,3)),o.setAttribute("aE",new me(r,1)),this.u={off:{value:new O},vel:{value:new O},cam:{value:new O},box:{value:new O(34,16,34)},col:{value:new Ct},a:{value:.35},inn:{value:1.6}},this.rain=new ss(o,new Oe({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:"attribute float aE; uniform vec3 off,vel,cam,box; uniform float inn; varying float vA; void main(){ vec3 p=mod(position*box-off,box)-box*.5; p+=vel*aE*.028; float r=length(p.xz); vA=(1.-aE*.8)*smoothstep(17.,9.,r)*smoothstep(inn*.8,inn*1.6,r); gl_Position=projectionMatrix*viewMatrix*vec4(p+cam,1.); }",fragmentShader:`uniform vec3 col; uniform float a; varying float vA; void main(){ gl_FragColor=vec4(col,a*vA);
#include <colorspace_fragment>
}`})),this.rain.frustumCulled=!1,this.rain.renderOrder=7;let a=new te,c=new Float32Array(1400*3);for(let l=0;l<c.length;l++)c[l]=n();a.setAttribute("position",new me(c,3)),this.snow=new xi(a,new Oe({uniforms:{...this.u,k:{value:600},t:se.uTime},transparent:!0,depthWrite:!1,vertexShader:"uniform vec3 off,cam,box; uniform float k,t,inn; varying float vA; void main(){ vec3 p=mod(position*box-off+vec3(sin(t+position.y*30.)*.4,0.,cos(t*.8+position.x*30.)*.4),box)-box*.5; float r=length(p.xz); vA=smoothstep(17.,8.,r)*smoothstep(inn*.8,inn*1.6,r); vec4 m=viewMatrix*vec4(p+cam,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(k*.035/max(-m.z,.3),1.2,14.); }",fragmentShader:`uniform vec3 col; varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(col,smoothstep(.5,.15,d)*vA*.9);
#include <colorspace_fragment>
}`})),this.snow.frustumCulled=!1,this.snow.renderOrder=7,t.add(this.rain,this.snow),this.rain.visible=this.snow.visible=!1}update(t,e,n,s,r,o){if(this.rain.visible=s==="rain"&&!o,this.snow.visible=s==="snow"&&!o,s==="clear")return;let a=s==="rain"?13:1.6,c=this.u,l=c.box.value;c.cam.value.copy(e),this.fall=((this.fall||0)-a*t)%l.y,c.off.value.set(e.x%l.x,e.y%l.y-this.fall,e.z%l.z),c.vel.value.set(-n.x,-a,-n.z),c.col.value.setScalar(rt(.32,.8,r)),c.a.value=rt(.2,.34,r)}};function mf(i){let t=go(i.body),e=i.body,n=i.skin,s=P=>({n:t.zN,t:t.zT,f:t.zf,r:t.zr})[P[0]]+parseFloat(P.slice(1)),r=t.gz0+.03,o=s(n.ws)+.03,a=[],c=[],l=[],h=26,u=16,d=t.w(t.gz0)*(e.shoulder||.93)*(e.gb||.95)-.05,f=e.roofW/2-.03,m=(P,D)=>{let N=9,k=0;for(let V=0;V<=40;V++){let z=bi(t,P,V/40),K=Math.abs(z[0]-D);K<N&&(N=K,k=z[1])}return k};for(let P=0;P<=u;P++){let D=P/u,N=rt(r,o,D),k=0;for(let V=0;V<=h;V++){let z=(V/h-.5)*2,K=z*rt(d,f,D);a.push(K,m(N,Math.abs(K))-.012,N+0),c.push(K,D)}}for(let P=0;P<u;P++)for(let D=0;D<h;D++){let N=P*(h+1)+D,k=N+h+1;l.push(N,N+1,k,N+1,k+1,k)}let x=new O(0,m(r,0),r),g=new O(0,m(o,0),o),p=x.distanceTo(g);for(let P=1;P<c.length;P+=2)c[P]*=p;let w=new te;w.setAttribute("position",new Nt(a,3)),w.setAttribute("uv",new Nt(c,2)),w.setIndex(l),w.computeVertexNormals();let y=-(i.cab.ex??.36),_=Math.min(.62,p*.86),E={uTime:se.uTime,wet:{value:0},spd:{value:0},wp:{value:0},wpDir:{value:1},L:{value:_},P1:{value:new _t(y+.3,-.035)},P2:{value:new _t(y+.3+.62,-.035)},sky:{value:new Ct(.7,.8,.9)},gnd:{value:new Ct(.1,.1,.1)},lamp:{value:new Ct(0,0,0)},since:{value:new _t(9,9)},snow:{value:0},tun:se.uTunIn,glare:{value:0}},M=new Ft(w,new Oe({uniforms:E,transparent:!0,depthWrite:!1,side:_e,vertexShader:"varying vec2 vU; varying vec3 vN,vV; void main(){ vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-p.xyz; gl_Position=projectionMatrix*p; }",fragmentShader:`varying vec2 vU; varying vec3 vN,vV; uniform float uTime,wet,spd,wp,wpDir,L,snow,tun,glare; uniform vec2 P1,P2,since; uniform vec3 sky,gnd,lamp;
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
    }`}));M.renderOrder=8,M.frustumCulled=!1;let S=new he;S.add(M);let A=fe(new ie({color:789517,roughness:.6}),{near:1,key:"wiper"}),v=new he,b=g.clone().sub(x).normalize(),T=new O(1,0,0).cross(b).normalize();T.y<0&&T.negate(),v.matrixAutoUpdate=!1,v.matrix.makeBasis(new O(1,0,0),b,new O(1,0,0).cross(b)).setPosition(x.clone().addScaledVector(T,.03)),S.add(v);let C=[E.P1.value,E.P2.value].map(P=>{let D=new he,N=new Je(_*.94,.012,.012).translate(-_*.53,0,0),k=new Je(_*.5,.018,.014).translate(-_*.25,.006,.006);return D.add(new Ft(N,A),new Ft(k,A)),D.position.set(P.x,P.y,0),v.add(D),D});if(i.skin.open){let P=new Ft(w,new ie({color:10070704,transparent:!0,opacity:.035,roughness:.05,side:_e,depthWrite:!1}));P.renderOrder=4,S.add(P)}return S.userData={u:E,W:C,t:0,len:_},S}function gf(i,t,e,n,s,r,o){let a=i.userData,c=a.u,l=e==="rain"?1:e==="snow"?.8:0;c.wet.value=l,c.snow.value=e==="snow"?1:0,c.spd.value=n;let h=l>0;if(a.W.forEach(u=>u.visible=!0),h){let u=e==="snow"?1.8:rt(.9,.15,vt(n/30,0,1)),d=.62,f=d*2+u;a.t+=t,a.t>f&&(a.t-=f,o&&o());let m=a.t,x=c.wp.value;m<d?(c.wp.value=.5-.5*Math.cos(Math.PI*m/d),c.wpDir.value=1,c.since.value.x=u*0+0,c.since.value.x=f-d):m<d*2?(c.wp.value=.5+.5*Math.cos(Math.PI*(m-d)/d),c.wpDir.value=-1,c.since.value.x=0):(c.wp.value=0,c.wpDir.value=1,c.since.value.x=m-d*2)}else c.wp.value=0;for(let u of a.W)u.rotation.z=-c.wp.value*2.45-.03;c.sky.value.copy(r.u.hor.value).multiplyScalar(s>.8?1.4:.95),c.gnd.value.copy(r.u.gnd.value).multiplyScalar(.55),c.lamp.value.setRGB(1,.75,.45).multiplyScalar(s>.5?.9:0)}function xf(){let i=new he,t=[[0,0],[.027,0],[.0275,.003],[.037,.088],[.0385,.09],[.0385,.093],[.0365,.093]].map(o=>new _t(...o)),e=new Ft(new as(t,36),fe(new ie({color:"#d9d2c3",roughness:.8,side:_e,envMapIntensity:.6}),{cabin:1,key:"cup"})),n=new Ft(new Te(.0352,.0312,.04,36,1,!0).translate(0,.05,0),fe(new ie({color:"#a5673a",roughness:.9,envMapIntensity:.5}),{cabin:1,key:"cup"}));e.castShadow=!0;let s=new Ft(new Wr(.0345,32).rotateX(-Math.PI/2),fe(new ie({color:"#3a1c0c",roughness:.12,envMapIntensity:1}),{cabin:1,key:"cup"}));s.position.y=.08;let r=new Ft(new Te(.046,.048,.006,32),fe(new ie({color:"#151515",roughness:1}),{cabin:1,key:"cup"}));return i.add(e,n,s,r),i.userData={liq:s,fill:1,tx:0,tz:0,vx:0,vz:0},i}function vf(i,t,e,n){let s=i.userData,r=3,o=t/r,a=0;for(let d=0;d<r;d++)s.vx+=((-n/9.81-s.tx)*17*17-2*.13*17*s.vx)*o,s.vz+=((e/9.81-s.tz)*17*17-2*.13*17*s.vz)*o,s.tx+=s.vx*o,s.tz+=s.vz*o;let c=Math.hypot(s.tx,s.tz),l=.5+(1-s.fill)*2.3;c>l&&(a=(c-l)*t*.95,s.fill=Math.max(0,s.fill-a));let h=Math.min(1,.9/Math.max(c,.01));s.liq.rotation.set(Math.atan(s.tz*h),0,-Math.atan(s.tx*h),"XZY"),s.liq.position.y=.012+.071*s.fill;let u=.0268+.0082*s.fill;return s.liq.scale.setScalar(u/.0345*.98),a}var Ah=(i,t,e,n,s)=>{let r=e[0]-t[0],o=e[1]-t[1],a=e[2]-t[2],c=i[0]-t[0],l=i[1]-t[1],h=i[2]-t[2],u=vt((c*r+l*o+h*a)/(r*r+o*o+a*a),0,1);return Math.hypot(c-r*u,l-o*u,h-a*u)-rt(n,s,u)},lr=(i,t,e)=>{let n=vt(.5+.5*(t-i)/e,0,1);return rt(t,i,n)-e*n*(1-n)};function Zx(i){let t=[[.031,.01,.98],[.0105,.0104,1.03],[-.0105,.01,1],[-.0305,.0088,.9]],e=t.map(([r,o,a])=>{let c=i+o;return[[[c+.013,r*.92,.016],[c+.006,r,-i*.9-.004],o*1.18,o*1.12],[[c+.006,r,-i*.9-.004],[.004,r*1.02-.001,-(i+o*.9)*a],o*1.1,o],[[.004,r*1.02-.001,-(i+o*.9)*a],[-(i+o*.45),r*1.02-.002,-i*.55],o,o*.84]]}),n=[[[i+.0225,.026,.022],[i+.026,-.027,.026],.0165,.0168],[[i+.022,.012,.031],[i+.032,-.036,.044],.015,.019],[[i+.026,-.03,.036],[i+.043,-.056,.088],.0195,.0212],[[i+.037,-.02,.034],[i+.049,-.056,.092],.0165,.0215],[[i+.046,-.056,.088],[i+.062,-.078,.15],.0235,.027]],s=[[[i+.022,-.014,.041],[i+.004,.014,.036],.0145,.0125],[[i+.004,.014,.036],[-.003,.043,i+.0095],.0125,.0098]];return r=>{let o=9;for(let l of n)o=lr(o,Ah(r,...l),.012);let a=9;for(let l of e){let h=9;for(let u of l)h=lr(h,Ah(r,...u),.004);a=lr(a,h,.0022)}o=lr(o,a,.0065);let c=9;for(let l of s)c=lr(c,Ah(r,...l),.006);return lr(o,c,.006)}}function $x(i,t,e,n){let s=[0,1,2].map(m=>Math.ceil((e[m]-t[m])/n)+1),[r,o,a]=s,c=new Float32Array(r*o*a),l=new Int32Array(r*o*a).fill(-1),h=(m,x,g)=>(g*o+x)*r+m,u=[],d=[];for(let m=0;m<a;m++)for(let x=0;x<o;x++)for(let g=0;g<r;g++)c[h(g,x,m)]=i([t[0]+g*n,t[1]+x*n,t[2]+m*n]);for(let m=0;m<a-1;m++)for(let x=0;x<o-1;x++)for(let g=0;g<r-1;g++){let p=0,w=0,y=0,_=0,E=[];for(let S=0;S<8;S++)E.push(c[h(g+(S&1),x+(S>>1&1),m+(S>>2))]);let M=0;for(let S of E)S<0&&M++;if(!(!M||M===8)){for(let[S,A]of Jx){let v=E[S],b=E[A];if(v<0==b<0)continue;let T=v/(v-b);w+=rt(S&1,A&1,T),y+=rt(S>>1&1,A>>1&1,T),_+=rt(S>>2,A>>2,T),p++}l[h(g,x,m)]=u.length/3,u.push(t[0]+(g+w/p)*n,t[1]+(x+y/p)*n,t[2]+(m+_/p)*n)}}for(let m=1;m<a-1;m++)for(let x=1;x<o-1;x++)for(let g=1;g<r-1;g++){let p=c[h(g,x,m)];for(let[w,y,_]of[[[1,0,0],[0,1,0],[0,0,1]],[[0,1,0],[0,0,1],[1,0,0]],[[0,0,1],[1,0,0],[0,1,0]]]){let E=c[h(g+w[0],x+w[1],m+w[2])];if(p<0==E<0)continue;let M=(T,C)=>l[h(g-y[0]*T-_[0]*C,x-y[1]*T-_[1]*C,m-y[2]*T-_[2]*C)],S=M(0,0),A=M(1,0),v=M(1,1),b=M(0,1);S<0||A<0||v<0||b<0||(p<0?d.push(S,A,v,S,v,b):d.push(S,v,A,S,b,v))}}let f=new te;return f.setAttribute("position",new Nt(u,3)),f.setIndex(d),f.computeVertexNormals(),f}var Jx=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],Rh={};function Kx(i){let t=i.toFixed(4);if(Rh[t])return Rh[t];let e=Zx(i),n=$x(e,[-.045,-.12,-.05],[.12,.07,.165],.0036);n.deleteAttribute("uv");let s=n.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o++){let a=s.getX(o),c=s.getY(o),l=s.getZ(o),h=Math.exp(-Math.pow((a-i-.024)/.012,2)-Math.pow((l-.004)/.016,2))*.6+Math.exp(-Math.pow((l+i+.012)/.01,2))*.35,u=Math.abs(Math.sin((c+.0205)/.0205*Math.PI));r.set([.47+h*.05,.265-h*.05,.175-h*.04].map(d=>d*rt(1,.92,(1-u)*(l<.01?1:0))),o*3)}return n.setAttribute("color",new me(r,3)),Rh[t]=n}function yf(i){let t=fe(new Di({vertexColors:!0,roughness:.6,sheen:.12,sheenColor:new Ct(.9,.35,.22),sheenRoughness:.5,envMapIntensity:.4}),{cabin:1,key:"skin",normal:"vec3 q=vWp*0.+vHp*900.; normal=normalize(normal+(vec3(ns(q.xy),ns(q.yz),ns(q.zx))-.5)*.10);",vHead:"varying vec3 vHp;",vert:"vHp=position;",fHead:"varying vec3 vHp;"}),e=fe(new ie({color:i.sleeve,roughness:.95,envMapIntensity:.35,normalMap:i.cloth,normalScale:new _t(.6,.6),side:_e}),{cabin:1,key:"sleeve"}),n=Kx(i.grip),s=[];for(let r of[-1,1]){let o=new he,a=new Ft(n,t);a.castShadow=a.receiveShadow=!0,o.add(a),r<0&&(a.scale.x=-1);let c=22,l=20,h=[],u=[],d=[];for(let x=0;x<=c;x++){let g=x/c,p=rt(.034,.062,Math.pow(g,.8))+(x===0?-.004:0)+(x>0&&x<3?.002:0);for(let w=0;w<=l;w++){let y=w/l*Math.PI*2,_=1+.045*Math.sin(g*34+Math.sin(y*2)*1.7)*Math.exp(-g*2.2)+.03*Math.sin(g*13+y*3);h.push(Math.cos(y)*p*_*1.08,Math.sin(y)*p*_,g*.36-.012),d.push(w/l*3,g*5)}}for(let x=0;x<c;x++)for(let g=0;g<l;g++){let p=x*(l+1)+g;u.push(p,p+1,p+l+1,p+1,p+l+2,p+l+1)}let f=new te;f.setAttribute("position",new Nt(h,3)),f.setAttribute("uv",new Nt(d,2)),f.setIndex(u),f.computeVertexNormals();let m=new Ft(f,e);m.castShadow=m.receiveShadow=!0,s.push({s:r,h:o,sl:m,wrist:new O(r*(i.grip+.0555),-.0705,.127)})}return s}var Bl=Math.PI*.75,vo=Math.PI*2.25,_f=(i,t)=>rt(Bl,vo,vt(i/t,0,1.02));function bf(i,t,e,n,s){let r=s.ink||"#e9ebe8",o=s.red||"#e2412c";i.save(),i.translate(t,e);let a=i.createRadialGradient(0,0,n*.2,0,0,n);a.addColorStop(0,s.bg1||"#191b1d"),a.addColorStop(1,s.bg||"#0b0c0d"),i.fillStyle=a,i.beginPath(),i.arc(0,0,n,0,Ce),i.fill(),s.ring&&(i.strokeStyle=s.ring,i.lineWidth=n*.02,i.beginPath(),i.arc(0,0,n*.6,0,Ce),i.stroke());let c=s.major,l=s.minor||5;for(let h=0;h<=c*l;h++){let u=h/(c*l),d=rt(Bl,vo,u),f=h%l===0,m=s.redFrom&&u*s.max>=s.redFrom-1e-6;i.strokeStyle=m?o:r,i.globalAlpha=f?1:.6,i.lineWidth=n*(f?.022:.01);let x=Math.cos(d),g=Math.sin(d),p=f?s.tick||.8:.86;i.beginPath(),i.moveTo(x*n*.93,g*n*.93),i.lineTo(x*n*p,g*n*p),i.stroke()}i.globalAlpha=1,s.redFrom&&(i.strokeStyle=o,i.lineWidth=n*.03,i.beginPath(),i.arc(0,0,n*.935,rt(Bl,vo,s.redFrom/s.max),vo),i.stroke()),i.fillStyle=r,i.textAlign="center",i.textBaseline="middle",i.font=`${s.weight||600} ${n*(s.fs||.17)}px ${yn}`;for(let h=0;h<=c;h++){if(s.skip&&h%s.skip)continue;let u=rt(Bl,vo,h/c),d=(s.tick||.8)-.155;i.fillText(Math.round(s.max/c*h/(s.div||1)),Math.cos(u)*n*d,Math.sin(u)*n*d)}s.label&&(i.font=`500 ${n*.1}px ${yn}`,i.globalAlpha=.75,i.fillText(s.label,0,n*(s.ly??.42)),i.globalAlpha=1),i.restore()}var oe=(i,t,e,n,s,r=600,o="center")=>{i.font=`${r} ${s}px ${yn}`,i.textAlign=o,i.textBaseline="middle",i.fillText(t,e,n)};var jx=(i,t,e,n,s,r)=>{i.beginPath(),i.roundRect?i.roundRect(t,e,n,s,r):i.rect(t,e,n,s)};function Mf(i,t,e,n,s,r,o=.5,a=.86,c=.55){let l=n.path;!l||l.length<2||(i.save(),i.beginPath(),l.forEach((h,u)=>{let d=t*o+h[0]*c*e/260,f=e*a-h[1]*c*e/260;u?i.lineTo(d,f):i.moveTo(d,f)}),i.lineJoin=i.lineCap="round",i.lineWidth=r*1.8,i.strokeStyle="rgba(255,255,255,.14)",i.stroke(),i.lineWidth=r,i.strokeStyle=s,i.stroke(),i.restore())}var xo=(i,t,e,n,s)=>{s&&(i.fillStyle="#d02a22",i.beginPath(),i.arc(t,e,n,0,Ce),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(t,e,n*.76,0,Ce),i.fill(),i.fillStyle="#111",oe(i,s,t,e+n*.05,n*(s>99?.72:.9),800))},Oi=(i,t,e,n,s)=>{if(!(!s.blink||!s.blinkOn)){i.fillStyle="#41e07a";for(let r of[-1,1])if(s.blink===r||s.blink===2){let o=r<0?t*.06:t*.94;i.beginPath(),i.moveTo(o+r*n,e),i.lineTo(o,e-n),i.lineTo(o,e-n*.45),i.lineTo(o-r*n,e-n*.45),i.lineTo(o-r*n,e+n*.45),i.lineTo(o,e+n*.45),i.lineTo(o,e+n),i.fill()}}},zl={comet(i,t,e,n){i.fillStyle="#05090a",i.fillRect(0,0,t,e);let s=vt(n.kwF,-.35,1),r=t*.5,o=u=>e*(.86-.12*Math.sin(u*Math.PI)),a=u=>t*(.12+.76*u);i.lineCap="round",i.strokeStyle="rgba(255,255,255,.12)",i.lineWidth=5,i.beginPath();for(let u=0;u<=40;u++)i.lineTo(a(u/40),o(u/40));i.stroke();let c=.26,l=c+s*(1-c),h=26;for(let u=0;u<h;u++){let d=rt(c,l,u/h),f=rt(c,l,(u+1)/h);i.strokeStyle=s>=0?`rgba(255,${130-u*2},${80-u},${.15+.85*u/h})`:`rgba(110,235,190,${.2+.8*u/h})`,i.lineWidth=3+7*u/h,i.beginPath(),i.moveTo(a(d),o(d)),i.lineTo(a(f),o(f)),i.stroke()}i.fillStyle="#fff",i.beginPath(),i.arc(a(l),o(l),8,0,Ce),i.fill(),i.fillStyle="#f4f6f4",oe(i,n.spd,r,e*.42,e*.46,600),i.fillStyle="rgba(255,255,255,.55)",oe(i,"km/h",r,e*.68,e*.075,500),i.fillStyle="#ff8a5c",oe(i,n.gear,t*.24,e*.42,e*.17,700),i.fillStyle="rgba(255,255,255,.7)",oe(i,`${n.soc}%`,t*.76,e*.36,e*.105,600),oe(i,`${n.range} km`,t*.76,e*.5,e*.075,500),xo(i,t*.88,e*.42,e*.085,n.limit),Oi(i,t,e*.13,15,n)},wideDial(i,t,e,n){i.fillStyle="#0a0b0a",i.fillRect(0,0,t,e);let s=t/2,r=e*.6,o=e*.5,a=28,c=vt(n.rpm/n.red,0,1.08);for(let l=0;l<a;l++){let h=l/(a-1),u=Math.PI*(1+h),d=h<=c,f=h>.86;i.save(),i.translate(s,r+26),i.rotate(u),i.fillStyle=d?f?"#ff4b2e":"#e9efb0":"rgba(255,255,255,.10)",i.fillRect(o*1.02,-5,40,10),i.restore()}i.fillStyle="#f2f4e6",oe(i,n.spd,s,r-4,e*.38,700),oe(i,n.gear,s,r+e*.27,e*.14,700),i.fillStyle="rgba(255,255,255,.6)",oe(i,"\uD130\uBCF4",t*.15,e*.3,e*.085,500),oe(i,"\uC55E\uB4A4 \uD798",t*.85,e*.3,e*.085,500),i.fillStyle="rgba(255,255,255,.12)",i.fillRect(t*.07,e*.42,t*.16,14),i.fillRect(t*.77,e*.42,t*.16,14),i.fillStyle="#cfe36a",i.fillRect(t*.07,e*.42,t*.16*vt(n.boost,0,1),14),i.fillRect(t*.77,e*.42,t*.16*vt(n.split,0,1),14),i.fillStyle="#f2f4e6",oe(i,`${(n.boost*1.4).toFixed(1)}`,t*.15,e*.6,e*.13,600),oe(i,`${Math.round((1-n.split)*100)}:${Math.round(n.split*100)}`,t*.85,e*.6,e*.13,600),xo(i,t*.27,e*.82,e*.075,n.limit),Oi(i,t,e*.13,15,n)},calm(i,t,e,n){i.fillStyle="#10181a",i.fillRect(0,0,t,e),i.fillStyle="#f0f2ec",oe(i,n.spd,t*.24,e*.5,e*.5,600),i.fillStyle="rgba(240,242,236,.6)",oe(i,"km/h",t*.24,e*.82,e*.09,500),Mf(i,t,e,n,"#9fc79a",9,.56,.82,.5),i.fillStyle="#f0f2ec",i.beginPath(),i.moveTo(t*.56,e*.72),i.lineTo(t*.56+11,e*.86),i.lineTo(t*.56-11,e*.86),i.fill(),i.fillStyle="rgba(240,242,236,.85)",oe(i,n.gear,t*.84,e*.36,e*.2,600),oe(i,`${n.range} km`,t*.84,e*.62,e*.1,500),xo(i,t*.42,e*.24,e*.1,n.limit),Oi(i,t,e*.12,15,n)},tiger(i,t,e,n){i.fillStyle="#080706",i.fillRect(0,0,t,e);let s=34,r=vt(n.rpm/n.red,0,1.06);for(let o=0;o<s;o++){let a=o/(s-1),c=t*(.05+.9*a),l=e*(.18+.26*a*a),h=a<=r;i.fillStyle=h?a>.88?"#ff2f1c":a>.7?"#ffb01f":"#f08a12":"rgba(240,138,18,.13)",i.beginPath(),i.moveTo(c,e*.06),i.lineTo(c+16,e*.06),i.lineTo(c+4,e*.06+l),i.lineTo(c-6,e*.06+l),i.fill()}r>.96&&n.blinkFast&&(i.fillStyle="rgba(255,60,30,.35)",i.fillRect(0,0,t,e)),i.fillStyle="#fff3df",oe(i,n.gear,t*.5,e*.72,e*.46,800),oe(i,n.spd,t*.2,e*.74,e*.3,700),i.fillStyle="rgba(255,243,223,.55)",oe(i,"km/h",t*.335,e*.8,e*.09,500),i.fillStyle="#fff3df",oe(i,(n.rpm/1e3).toFixed(1),t*.77,e*.74,e*.24,700),i.fillStyle="rgba(255,243,223,.55)",oe(i,"\xD71000",t*.885,e*.78,e*.09,500),Oi(i,t,e*.55,14,n)},flame(i,t,e,n){i.fillStyle="#070812",i.fillRect(0,0,t,e);let s=vt(n.kwF,0,1),r=t/2,o=e*.6,a=n.t;for(let c=3;c>=0;c--){let l=e*(.26+.1*c)*(.7+s*.55);i.fillStyle=["#e8ffd0","#8dffb8","#2f8dff","#2433d6"][c],i.globalAlpha=[.95,.7,.55,.45][c]*(.35+.65*s),i.beginPath();for(let h=0;h<=40;h++){let u=h/40*Ce,d=Math.max(0,-Math.sin(u)),f=Math.sin(u*5+a*9+c)*.12+Math.sin(u*9-a*13+c*2)*.07,m=l*(.78+d*(.5+f*2));i.lineTo(r+Math.cos(u)*m*.8,o+Math.sin(u)*m*.78)}i.fill()}i.globalAlpha=1,i.fillStyle="#05060c",i.beginPath(),i.arc(r,o,e*.27,0,Ce),i.fill(),i.fillStyle="#fff",oe(i,n.spd,r,o,e*.3,800),i.fillStyle="#c8ff3e",oe(i,n.gear,t*.2,e*.5,e*.34,800),i.fillStyle="rgba(255,255,255,.6)",oe(i,"\uD749\uB0B4 \uBCC0\uC18D",t*.2,e*.78,e*.085,500),i.fillStyle="#fff",oe(i,`${Math.round(n.rpm/100)*100}`,t*.8,e*.46,e*.17,700),i.fillStyle="rgba(255,255,255,.6)",oe(i,"rpm(\uAC00\uC9DC)",t*.8,e*.65,e*.085,500),Oi(i,t,e*.13,15,n)},wave(i,t,e,n){i.fillStyle="#0a1a1c",i.fillRect(0,0,t,e);let s=vt(Math.abs(n.kwF),0,1);for(let r=0;r<4;r++){i.strokeStyle=n.kwF>=0?`rgba(180,235,220,${.75-r*.17})`:`rgba(140,255,170,${.75-r*.17})`,i.lineWidth=4-r*.7,i.beginPath();for(let o=0;o<=60;o++){let a=o/60;i.lineTo(a*t,e*.76+Math.sin(a*9+n.t*(1.2+r*.2)+r)*e*(.02+s*.13)*Math.sin(a*Math.PI)+r*5)}i.stroke()}i.fillStyle="#effaf4",oe(i,n.spd,t*.5,e*.38,e*.48,500),i.fillStyle="rgba(239,250,244,.6)",oe(i,"km/h",t*.655,e*.5,e*.08,500,"left"),i.fillStyle="#effaf4",oe(i,n.gear,t*.2,e*.36,e*.15,600),oe(i,`${n.soc}%`,t*.84,e*.3,e*.11,500),xo(i,t*.32,e*.36,e*.085,n.limit),Oi(i,t,e*.12,14,n)},lcd(i,t,e,n){i.fillStyle=n.lcdBg||"#0a0b0c",i.fillRect(0,0,t,e),i.fillStyle=n.lcdInk||"#f0ece2",oe(i,n.gear,t*.5,e*.27,e*.36,700),oe(i,n.spd,t*.5,e*.62,e*.24,600),i.globalAlpha=.6,oe(i,`${n.odo} km`,t*.5,e*.86,e*.115,500),i.globalAlpha=1,Oi(i,t,e*.14,15,n)},strip(i,t,e,n){i.clearRect(0,0,t,e),i.fillStyle="#0b0e0f",i.fillRect(0,0,t,e),i.fillStyle="#f3f6f4",oe(i,n.spd,t*.255,e*.52,e*.74,500),i.fillStyle="rgba(243,246,244,.5)",oe(i,n.gear,t*.17,e*.52,e*.42,500),oe(i,`${n.soc}%`,t*.345,e*.54,e*.36,500),i.fillStyle="rgba(255,255,255,.16)",i.fillRect(t*.42,e*.48,t*.34,4);let s=n.kwF;i.fillStyle=s>=0?"#f3f6f4":"#7ddf9a",i.fillRect(t*.505,e*.44,t*.25*vt(s,-.34,1),8),n.limit&&xo(i,t*.81,e*.5,e*.32,n.limit),Oi(i,t,e*.5,15,n)}},wf={map(i,t,e,n,s){i.fillStyle=s.bg,i.fillRect(0,0,t,e),i.strokeStyle=s.grid,i.lineWidth=2;let r=n.odoM%80/80*46;for(let o=-1;o<9;o++)i.beginPath(),i.moveTo(0,o*46+r),i.lineTo(t,o*46+r-20),i.stroke();for(let o=0;o<6;o++)i.beginPath(),i.moveTo(o*t/5,0),i.lineTo(o*t/5-26,e),i.stroke();Mf(i,t,e,n,s.line,13,.56,.8,.85),i.fillStyle=s.ink,i.beginPath(),i.moveTo(t*.56,e*.7),i.lineTo(t*.56+15,e*.85),i.lineTo(t*.56,e*.81),i.lineTo(t*.56-15,e*.85),i.fill(),i.fillStyle=s.card,jx(i,14,14,t*.36,e*.3,14),i.fill(),i.fillStyle=s.ink,oe(i,n.place,28,14+e*.095,e*.095,700,"left"),i.globalAlpha=.65,oe(i,n.next,28,14+e*.21,e*.07,500,"left"),i.globalAlpha=1,oe(i,n.clock,t-20,14+e*.06,e*.085,600,"right"),i.globalAlpha=.65,oe(i,n.temp,t-20,14+e*.16,e*.065,500,"right"),i.globalAlpha=1}};var cr=O,yo=null,Qx=()=>yo||(yo={leather:Qu(),fabric:tf(),carbon:nf()},yo.leather.repeat.set(3,3),yo.fabric.repeat.set(7,7),yo),hr=i=>{i=i.index?i.toNonIndexed():i;for(let t in i.attributes)["position","normal","uv"].includes(t)||i.deleteAttribute(t);return i.attributes.uv||i.setAttribute("uv",new me(new Float32Array(i.attributes.position.count*2),2)),i};function fn(i,t=5,e=!1){let n=i[0].length,s=[],r=[],o=[];i.forEach((c,l)=>{let h=0;c.forEach((u,d)=>{d&&(h+=Math.hypot(u[0]-c[d-1][0],u[1]-c[d-1][1],u[2]-c[d-1][2])),s.push(...u),r.push((Math.abs(i[i.length-1][0][0]-i[0][0][0])>.3?u[0]:u[2])*t,h*t)})});for(let c=0;c<i.length-1;c++)for(let l=0;l<n-1;l++){let h=c*n+l,u=h+1,d=h+n,f=d+1;e?o.push(h,d,u,u,d,f):o.push(h,u,d,u,f,d)}let a=new te;return a.setAttribute("position",new Nt(s,3)),a.setAttribute("uv",new Nt(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function Ch(i,t,e=120,n=14){let s=[],r=[],o=[],a=[];for(let u=0;u<e;u++)a.push(i(u/e*Ce));let c=0;for(let u=0;u<=e;u++){let d=a[(u-1+e)%e],f=a[(u+1)%e],m=a[u%e],x=f[0]-d[0],g=f[1]-d[1],p=Math.hypot(x,g),w=g/p,y=-x/p,_=t(u/e*Ce);u&&(c+=Math.hypot(m[0]-a[u-1][0],m[1]-a[u-1][1]));for(let E=0;E<=n;E++){let M=E/n*Ce,S=Math.cos(M)*_[0],A=Math.sin(M)*_[1];s.push(m[0]+w*S,m[1]+y*S,A),r.push(c*9,E/n*1.1)}}for(let u=0;u<e;u++)for(let d=0;d<n;d++){let f=u*(n+1)+d;o.push(f,f+n+1,f+1,f+1,f+n+1,f+n+2)}let l=new te;l.setAttribute("position",new Nt(s,3)),l.setAttribute("uv",new Nt(r,2)),l.setIndex(o),l.computeVertexNormals();let h=l.attributes.normal;for(let u=0;u<=n;u++){let d=u,f=e*(n+1)+u;for(let m of["X","Y","Z"]){let x=(h["get"+m](d)+h["get"+m](f))/2;h["set"+m](d,x),h["set"+m](f,x)}}return l}function Sf(i,t){let e=i.body,n=go(e),s=i.cab;i.extra&&i.extra(n,jt);let r=i.skin,o=Qx(),a=L=>typeof L=="string"?{n:n.zN,t:n.zT,f:n.zf,r:n.zr}[L[0]]+parseFloat(L.slice(1)||0):L,c=!!r.open,l=a(r.ws),h=a(r.rw),u=e.W/2,d=-(s.ex??.36),f=s.ey,m=s.ez??l+.42,x=n.gz0,g=new cr(d,f,m),p=new he,w={},y=(L,...H)=>{(w[L]=w[L]||[]).push(...H.map(hr))},_=(L,H={})=>fe(new ie({envMapIntensity:.8,roughness:.8,side:_e,...L}),{cabin:1,key:"cab"+(H.key||""),...H}),E=(L,H,W={})=>{let J=L==="cloth"?o.fabric:o.leather;return _(L==="wood"?{map:ef(H,W.dark||"#2a160b",3,W.open??1),roughness:W.r??.42,envMapIntensity:.7}:L==="alu"?{color:H,roughness:.34,metalness:.9,envMapIntensity:.8}:L==="carbon"?{map:o.carbon,roughness:.25,envMapIntensity:.9}:L==="gloss"?{color:H,roughness:.12,envMapIntensity:.9}:L==="paint"?{color:H,roughness:.3,metalness:.15,envMapIntensity:.8}:{color:H,normalMap:J,normalScale:new _t(L==="cloth"?.9:.35,L==="cloth"?.9:.35),roughness:L==="cloth"?1:W.r??.62})},M={top:E(s.topT||"leather",s.top,{r:.78}),low:E(s.lowT||"leather",s.low),trim:E(s.trim.t,s.trim.c,s.trim),seat:E(s.seatT||"leather",s.seat||s.low),roof:_({color:s.roof||"#c9c5bb",normalMap:o.fabric,normalScale:new _t(.3,.3),roughness:1,envMapIntensity:.3}),black:_({color:"#111214",roughness:.5}),gloss:_({color:"#060708",roughness:.1,envMapIntensity:.8}),metal:_({color:s.metal||"#b9bdbf",roughness:.26,metalness:1,envMapIntensity:.9}),acc:_({color:s.acc,roughness:.6}),carpet:_({color:"#141414",roughness:1,envMapIntensity:.1})},S={value:0};M.amb=fe(new rn({color:"#000"}),{key:"amb"}),M.amb.onBeforeCompile=null,M.amb=new rn({color:s.amb||"#ffffff",toneMapped:!0});let A=new Ct(s.amb||"#fff"),v={crest:-.255,crestZ:-.98,edgeZ:-.7,edgeY:-.3,trimH:.075,faceZ:-.685,lowY:-.56,lowZ:-.62,kneeY:-.8,kneeZ:-.8,hood:.03,hoodW:.21,hoodX:0,wave:0,tilt:.05,drop:.02,...s.dash},b=L=>{let H=n.w(x)*(e.shoulder||.93)*(e.gb||.95),W=.13*Math.pow(Math.abs(L)/H,2);return[x+.09+W,n.top(x)+.004-W*.02]},T=u-.115,C=L=>{let H=L-d-v.hoodX,W=v.hood*Math.exp(-Math.pow(Math.abs(H)/v.hoodW,v.hoodP||3.4)),J=v.wave?Math.sin(L/u*3.4+v.wavePh)*v.wave:0,G=vt((L-d)/(u-d),0,1),X=-v.tilt*Bt(.12,.42,L-d)*(1-Bt(.62,.9,L-d))*-1,st=Bt(T-.12,T,Math.abs(L)),[j,xt]=b(L),Tt=-v.drop*G+J,U=v.edgeZ-W*.35+X-G*.03,ot=f+v.crest+W+Tt,lt=Math.max(m+v.crestZ-W*.6,j+.12);return{A:[[j,Math.min(xt,ot-.004)],[rt(j,lt,.45),rt(xt,ot,.72)],[lt,ot-.006],[rt(lt,m+U,.55),ot],[m+U-.03,f+v.edgeY+W+Tt+.024+Math.max(0,v.crest-v.edgeY)*.35],[m+U-.006,f+v.edgeY+W+Tt+.012],[m+U,f+v.edgeY+W+Tt-.006],[m+U-.012,f+v.edgeY+Tt+W-.022],[m+v.faceZ+X-.02-G*.03-W*.9,f+v.edgeY+Tt-.03]],B:[[m+v.faceZ+X-.02-G*.03-W*.9,f+v.edgeY+Tt-.03],[m+v.faceZ+X-.015-G*.03-W*.5,f+v.edgeY+Tt-.03-v.trimH*.5],[m+v.faceZ+X-.02-G*.03,f+v.edgeY+Tt-.03-v.trimH]],C:[[m+v.faceZ+X+.004-G*.03,f+v.edgeY+Tt-.032-v.trimH],[m+v.faceZ+X+.022-G*.03,f+v.edgeY+Tt-.05-v.trimH],[m+rt(v.faceZ,v.lowZ,.6)+X-G*.03,f+rt(v.edgeY-.05-v.trimH,v.lowY,.55)],[m+v.lowZ-G*.03,f+v.lowY],[m+v.lowZ-.03-G*.03,f+v.lowY-.05],[m+v.kneeZ,f+v.kneeY]]}},P=64,D=Array.from({length:P+1},(L,H)=>rt(-T,T,H/P)),N=(L,H)=>{let W=[0];for(let X=1;X<L.length;X++)W.push(W[X-1]+Math.hypot(L[X][0]-L[X-1][0],L[X][1]-L[X-1][1])+1e-4);let J=sr(L.map((X,st)=>[W[st],X[0]])),G=sr(L.map((X,st)=>[W[st],X[1]]));return Array.from({length:H+1},(X,st)=>{let j=W[W.length-1]*st/H;return[J(j),G(j)]})},k=D.map(L=>C(L)),V=(L,H)=>k.map((W,J)=>N(W[L],H).map(([G,X])=>[D[J],X,G]));y(s.dashTop||"top",fn(V("A",26),5)),y("trim",fn(V("B",6),s.trim.k||2)),y("low",fn(V("C",14),5));let z=(L,H,W,J=-T+.01,G=T-.01,X=60)=>y(W,jt.tube(Array.from({length:30},(st,j)=>{let xt=rt(J,G,j/29),Tt=L(C(xt));return[xt,Tt[1],Tt[0]]}),H,X,6));s.stitch!==0&&z(L=>[L.A[5][0]+.004,L.A[5][1]+.008],.0012,"acc"),z(L=>[L.B[2][0]+.004,L.B[2][1]+.002],.0022,s.line||"metal"),s.amb&&z(L=>[L.B[0][0]+.006,L.B[0][1]-.003],.0022,"amb");let K=(L,H,W=0)=>{let J=C(L),G=f+v.edgeY+H,X=rt(J.B[0][0],J.B[2][0],vt((J.B[0][1]-G)/(J.B[0][1]-J.B[2][1]+1e-4),0,1));return[L,G,X+W]};for(let L of s.vents||[]){let H=L.car?L.x:d+L.x,W=L.y!==void 0?K(H,L.y,.004):K(H,-.03-v.trimH/2,.004);if(L.t==="round"){let J=new Dn(L.r,L.r*.13,10,32);J.translate(...W),y(L.m||"metal",J);let G=new Te(L.r*.94,L.r*.94,.02,28);G.rotateX(Math.PI/2),G.translate(W[0],W[1],W[2]-.012),y("black",G);for(let st=0;st<(L.n||3);st++){let j=jt.rbox(L.r*1.8*Math.sqrt(1-Math.pow(((st+.5)/(L.n||3)-.5)*1.8,2)),L.r*.09,.02,.002,W[0],W[1]+((st+.5)/(L.n||3)-.5)*L.r*1.8,W[2]+.002,.35);y("gloss",j)}let X=new Te(L.r*.16,L.r*.2,.016,14);X.rotateX(Math.PI/2),X.translate(W[0],W[1],W[2]+.006),y(L.m||"metal",X)}else{y("black",jt.rbox(L.w,L.h,.03,.006,W[0],W[1],W[2]-.01));let J=L.n||3;for(let G=0;G<J;G++)y(L.m||"gloss",L.dir==="v"?jt.rbox(.004,L.h*.9,.016,.001,W[0]+((G+.5)/J-.5)*L.w,W[1],W[2]+.004,0,.3,L.slant||0):jt.rbox(L.w*.96,.0045,.018,.001,W[0],W[1]+((G+.5)/J-.5)*L.h,W[2]+.004,.3));L.frame&&y(L.frame,jt.rbox(L.w+.012,.004,.02,.001,W[0],W[1]+L.h/2+.003,W[2]+.002),jt.rbox(L.w+.012,.004,.02,.001,W[0],W[1]-L.h/2-.003,W[2]+.002))}}let ct=[],dt=[],gt=s.cluster||{},Vt=(L,H=1,W={})=>{let J=new rn({map:L,transparent:!!W.alpha,toneMapped:!1});return J.color.setScalar(H),J},qt=Math.max(s.cluster?.z??-.69,-.69,v.edgeZ-v.hood*.35+.014,v.faceZ+.012),Wt=s.cluster?.cy??-.286,nt=[];if(gt.t==="panel"){let L=gt.w||.34,H=gt.h||.125,W=1024,J=Math.round(1024*H/L),[G,X]=Ze(W,J),st=He(G,{aniso:4}),j=new Ue(L,H,20,1),xt=j.attributes.position;st.generateMipmaps=!1,st.minFilter=sn;for(let U=0;U<xt.count;U++)xt.setZ(U,Math.pow(xt.getX(U)/(L/2),2)*(gt.curve??.02));let Tt=new Ft(j,Vt(st));if(nt.push(Tt.material),Tt.position.set(d+(gt.x||0),f+Wt,m+qt),Tt.rotation.x=-.3,p.add(Tt),ct.push({x:X,w:W,h:J,t:st,f:zl[gt.style],hz:gt.hz||15}),gt.frame!==0){let U=[];for(let lt=0;lt<=24;lt++){let Mt=(lt/24-.5)*(L+.02),mt=Math.pow(Mt/(L/2),2)*(gt.curve??.02),ft=Math.min(1,(L/2+.01-Math.abs(Mt))/.012),It=H/2+.01-(1-Math.sqrt(1-Math.pow(1-ft,2)))*.012;U.push([[Mt,It,mt-.03],[Mt,It,mt-.002],[Mt,It-.003,mt-.0012],[Mt,.003-It,mt-.0012],[Mt,-It,mt-.002],[Mt,-It,mt-.03]])}let ot=hr(fn(U,5));ot.rotateX(-.3),ot.translate(d+(gt.x||0),f+Wt,m+qt),y("gloss",ot)}}if(gt.t==="dials"){let L=gt.w||.36,H=gt.h||.15,W=1024,J=Math.round(1024*H/L),[G,X]=Ze(W,J);X.fillStyle=gt.bg||"#0c0c0d",X.fillRect(0,0,W,J);let st=W/L,j=new he;j.position.set(d,f+Wt,m+qt),j.rotation.x=-.3,p.add(j);{let U=L/2+.012,ot=H/2+.01,lt=[],Mt=3.2;for(let It=0;It<=30;It++){let Jt=Math.PI*(-.12+1.24*It/30),ve=Math.cos(Jt),le=Math.sin(Jt),Ve=Math.pow(Math.pow(Math.abs(ve),Mt)+Math.pow(Math.abs(le),Mt),-1/Mt),We=ve*Ve*U,oi=le*Ve*ot;lt.push([[We*.99,oi*.99,-.03],[We,oi,0],[We*1.02,oi*1.03,.055],[We*1.035,oi*1.07,.06],[We*1.05,oi*1.1,.05],[We*1.05,oi*1.1,-.09]])}let mt=hr(fn(lt,6));mt.applyMatrix4(new ue().makeRotationX(-.3).setPosition(d,f+Wt,m+qt)),y(gt.hoodM||"top",mt);let ft=jt.rbox(L+.02,H+.016,.02,.03,0,0,-.014);ft.applyMatrix4(new ue().makeRotationX(-.3).setPosition(d,f+Wt,m+qt)),y("black",ft)}for(let U of gt.dials){bf(X,W/2+U.x*st,J/2-U.y*st,U.r*st,{bg:gt.face,bg1:gt.face1,ink:gt.ink,red:gt.red,...U});let ot=new Dn(U.r*1.02,U.r*(gt.rim??.045),10,48),lt=new Ft(ot,M[gt.ringM||"metal"]);lt.position.set(U.x,U.y,.004),j.add(lt);let Mt=U.r*(U.len||.86),mt=new te;mt.setAttribute("position",new Nt([-Mt*.2,-U.r*.032,0,-Mt*.2,U.r*.032,0,Mt,U.r*.009,0,Mt,-U.r*.009,0],3)),mt.setIndex([0,2,1,0,3,2]);let ft=new Ft(mt,new rn({color:gt.needle||"#ff5a2a",side:_e,toneMapped:!1}));ft.position.set(U.x,U.y,.006),j.add(ft);let It=new Ft(new Te(U.r*.09,U.r*.11,.006,18).rotateX(Math.PI/2),M.black);It.position.set(U.x,U.y,.007),j.add(It),dt.push({m:ft,src:U.src,max:U.max})}gt.text&&(X.fillStyle=gt.ink||"#ddd",X.font=`500 ${J*.06}px ${yn}`,X.textAlign="center",X.fillText(gt.text,W/2,J*.95));let xt=Vt(He(G,{aniso:8}),.5),Tt=new Ft(new Ue(L,H),xt);if(j.add(Tt),p.userData.face=xt,gt.lcd){let U=gt.lcd,[ot,lt]=Ze(256,Math.round(256*U.h/U.w)),Mt=He(ot),mt=new Ft(new Ue(U.w,U.h),Vt(Mt));nt.push(mt.material),mt.position.set(U.x||0,U.y||0,.003),j.add(mt),ct.push({x:lt,w:256,h:ot.height,t:Mt,f:zl.lcd,hz:10,ex:{lcdInk:U.ink,lcdBg:U.bg}})}}if(gt.t==="strip"){let[W,J]=Ze(2048,60),G=He(W),X=m+v.crestZ-.06,st=new Ft(new Ue(1.16,.034),Vt(G));nt.push(st.material),st.position.set(0,f+v.crest+.022,X),st.rotation.x=-.2,p.add(st),y("gloss",jt.rbox(1.16+.03,.034+.014,.012,.006,0,f+v.crest+.021,X-.008,-.2)),ct.push({x:J,w:2048,h:60,t:G,f:zl.strip,hz:12})}if(s.screen){let L=s.screen,H=640,W=Math.round(640*L.h/L.w),[J,G]=Ze(H,W),X=He(J),st=new he;X.generateMipmaps=!1,X.minFilter=sn;let j=Vt(X);nt.push(j);let xt=new Ft(new Ue(L.w,L.h),j);xt.position.z=.0085;let Tt=new Ft(jt.rbox(L.w+.016,L.h+.016,.014,L.r||.012,0,0,0),M.gloss);if(Tt.castShadow=!0,st.add(xt,Tt),L.back){let U=new Ft(jt.rbox(L.w+.02,L.h+.02,.01,L.r||.012,0,0,-.006),M[L.back]);st.add(U)}st.position.set(d+L.x,f+L.y,m+L.z),st.rotation.set(L.rx??-.14,L.ry??-.2,0,"YXZ"),p.add(st),ct.push({x:G,w:H,h:W,t:X,f:(U,ot,lt,Mt)=>wf.map(U,ot,lt,Mt,{bg:"#10171a",grid:"rgba(255,255,255,.07)",line:"#4fb2ff",ink:"#fff",card:"rgba(0,0,0,.45)",...L.col}),hz:4})}let q={R:.183,g:.0165,y:-.335,z:-.515,tilt:.4,t:3,...s.wheel},Rt=new he,kt=new he;Rt.position.set(d,f+q.y,m+q.z),Rt.rotation.x=-q.tilt,Rt.add(kt),p.add(Rt);let Dt=L=>{let H=q.R,W=Math.cos(L),J=Math.sin(L);if(q.sq){let st=q.sq;H=q.R*Math.pow(Math.pow(Math.abs(W),st)+Math.pow(Math.abs(J),st),-1/st)*(q.sqk||.95)}let G=W*H,X=J*H;if(q.flat&&X<-q.R*q.flat){let st=-q.R*q.flat-X;X=-q.R*q.flat-st*.12}return q.flatT&&X>q.R*q.flatT&&(X=q.R*q.flatT+(X-q.R*q.flatT)*.15),[G,X]},Qt=L=>{let H=q.bump===0?0:Math.exp(-Math.pow((Math.abs(Math.atan2(Math.sin(L),Math.abs(Math.cos(L))))-.42)/.17,2));return[q.g*(1+.13*H),q.g*(1.1+.1*H)]},pe={rim:M[q.rimM||"black"],hub:M[q.hubM||"black"]};q.rimM||(pe.rim=_({color:q.col||"#17181a",normalMap:o.leather,normalScale:new _t(.3,.3),roughness:.6,envMapIntensity:.5})),q.rimM==="wood"&&(pe.rim=E("wood",q.col||"#6b3517",{r:.25,dark:"#2c1207"})),q.hubM||(pe.hub=_({color:q.hub||q.col||"#17181a",normalMap:o.leather,normalScale:new _t(.2,.2),roughness:.66}));let B={rim:[],hub:[],metal:[],gloss:[],acc:[],trim:[]},pt=(L,...H)=>B[L].push(...H.map(hr));if(pt("rim",Ch(Dt,Qt)),q.stitch!==0&&pt("acc",Ch(L=>{let H=Dt(L),W=Math.hypot(...H);return[H[0]*(W-q.g*1.02)/W,H[1]*(W-q.g*1.02)/W]},()=>[.0011,.0016],120,5)),q.mark){let L=[];for(let X=0;X<3;X++)L.push(Ch(Dt,()=>[q.g*1.03,q.g*1.13],120,12));let H=L[0],W=H.attributes.position,J=[],G=H.index.array;for(let X=0;X<G.length;X+=3){let st=Math.atan2(W.getY(G[X]),W.getX(G[X]));Math.abs(st-Math.PI/2)<.05&&J.push(G[X],G[X+1],G[X+2])}H.setIndex(J),pt("acc",H)}let at=(L,H,W,J="hub",G=.045,X=0)=>{let j=[],xt=[],Tt=Dt(L),U=Math.hypot(...Tt)-q.g*.6,ot=Math.cos(L),lt=Math.sin(L);for(let Mt=0;Mt<=10;Mt++){let mt=Mt/10,ft=rt(G,U,mt),It=rt(H,W,mt)+H*.25*Math.pow(Math.abs(mt*2-1),3),Jt=rt(-.026+(q.dish||0),-.004,Bt(0,1,mt)),ve=[];for(let le=0;le<=6;le++){let Ve=(le/6-.5)*2,We=Jt+.007*(1-Ve*Ve*Ve*Ve);ve.push([ot*ft-lt*Ve*It/2+X*-lt,lt*ft+ot*Ve*It/2+X*ot,We])}j.push(ve)}pt(J,fn(j,6))},ut=(L,H,W,J="hub",G=-.018)=>pt(J,jt.rbox(L,H,.045,W,0,0,G+(q.dish||0)));if(q.t===3&&(ut(.128,.112,.045),at(.06,.05,.034),at(Math.PI-.06,.05,.034),at(-Math.PI/2,q.split?.02:.05,.03,q.low||"hub"),pt("gloss",jt.rbox(.042,.036,.012,.008,.086,.002,-.006),jt.rbox(.042,.036,.012,.008,-.086,.002,-.006)),pt("metal",jt.rbox(.004,.03,.016,.002,.066,.002,-.004),jt.rbox(.004,.03,.016,.002,-.066,.002,-.004))),q.t===2&&(ut(.17,.084,.036),at(-.03,.046,.04),at(Math.PI+.03,.046,.04),pt("metal",jt.rbox(.28,.004,.014,.002,0,.037,-.006+(q.dish||0)*.5)),pt("gloss",jt.rbox(.03,.026,.01,.006,.108,-.002,-.004),jt.rbox(.03,.026,.01,.006,-.108,-.002,-.004))),q.t==="thin"){let L=new Te(.036,.042,.03,32);L.rotateX(Math.PI/2),L.translate(0,0,-.03+(q.dish||0)),pt("hub",L);for(let H of[0,Math.PI,-Math.PI/2]){let W=[],J=q.R-q.g*.4;for(let G of[-1,1])for(let X of[0]);at(H,.034,.022,"metal",.034);for(let G=0;G<3;G++){let X=rt(.07,J-.03,G/2),st=new Te(.0065-G*.001,.0065-G*.001,.003,14);st.rotateX(Math.PI/2),st.translate(Math.cos(H)*X,Math.sin(H)*X,rt(-.018,.002,G/2)+.004+(q.dish||0)*(1-G/2)),pt("gloss",st)}}}if(q.t==="V"){ut(.12,.1,.03),at(.22,.032,.026,"trim"),at(Math.PI-.22,.032,.026,"trim"),at(-.5,.03,.024),at(Math.PI+.5,.03,.024);for(let L of[-1,1])pt("acc",jt.rbox(.024,.024,.014,.012,L*.074,-.03,-.002))}q.t==="one"&&(ut(.19,.07,.035),at(-.1,.05,.05),at(Math.PI+.1,.05,.05));{let L=s.mark(jt).map(H=>(H.translate(0,0,.0065+(q.dish||0)),H));pt(q.markM||"metal",...L)}for(let L in B)if(B[L].length){let H=new Ft(Xn(B[L]),pe[L]||M[L]);H.castShadow=H.receiveShadow=!0,kt.add(H)}{let L=new Te(.036,.05,.22,20);L.rotateX(Math.PI/2-q.tilt),L.translate(d,f+q.y-.052,m+q.z-.13),y("black",L);for(let H of[-1,1])y("black",jt.tube([[d+H*.03,f+q.y-.02,m+q.z-.07],[d+H*.1,f+q.y+.015,m+q.z-.075],[d+H*.165,f+q.y+.03,m+q.z-.07]],.0062,12,8))}if(s.paddle)for(let L of[-1,1]){let H=jt.rbox(.03,.075,.005,.004,L*.135,.034,-.04,0,0,L*-.2),W=new Ft(hr(H),M[s.paddle]);kt.add(W)}let ht=(L,H)=>{let W=9,J=0;for(let G=0;G<=40;G++){let X=bi(n,L,G/40),st=Math.abs(X[0]-H);st<W&&(W=st,J=X[1])}return J},Et=e.roofW/2,bt=c?0:1,At=(L,H,W,J,G)=>{for(let X of[-1,1]){let j=[];for(let xt=0;xt<=14;xt++){let Tt=xt/14,U=rt(L,H,Tt),ot=W(Tt),lt=ht(U,ot),Mt=J(Tt);j.push([[X*(ot+.012),lt-.012,U-.02],[X*(ot-Mt*.55),lt-.012,U+0],[X*(ot-Mt*.72),lt-.032,U+.02],[X*(ot-Mt*.35),lt-.05,U+.055],[X*(ot+.02),lt-.04,U+.075]])}y(G,fn(j,4))}},Zt=n.w(x)*(e.shoulder||.93)*(e.gb||.95)-.035;if(bt&&At(x+.06,l+.02,L=>rt(Zt,Et+.02,L),L=>rt(.066,.06,L)*(s.pil||1),"roof"),!c){let L=[],H=Math.max(h,m+.5);for(let J=0;J<=14;J++){let G=rt(l-.01,H,J/14),X=[];for(let st=0;st<=20;st++){let j=(st/20-.5)*2,xt=j*(Et+.03),Tt=ht(G,Math.abs(xt))-.035-.02*Math.pow(Math.abs(j),6)-0;X.push([xt,Tt,G])}L.push(X)}if(!s.glassRoof)y("roof",fn(L,4));else{let J=L.slice(0,4);y("roof",fn(J,4))}let W=[];for(let J=0;J<=20;J++){let G=(J/20-.5)*2,X=G*(Et+.03),st=ht(l,Math.abs(X));W.push([[X,st-.008,l-.045],[X,st-.045,l-.03],[X,st-.052,l+.02],[X,st-.036,l+.06]])}y("roof",fn(W,4));for(let J of[-1,1]){let G=J*.31,X=ht(l+.05,.3)-.05;y("roof",jt.rbox(.36,.014,.13,.006,G,X,l+.065,.1))}}let Xt=m+.52,F=16;for(let L of[-1,1]){let H=[[],[],[]];for(let X=0;X<=F;X++){let st=X/F,j=rt(x+.16,Xt,st),xt=c?[n.w(j)*.87,n.top(j)+.01]:bi(n,j,0),Tt=xt[0]-.012,U=xt[1]+.006+(s.sill||0),ot=Bt(0,.3,st),lt=Mt=>L*(Tt-Mt);H[0].push([[lt(-.018),U-.002,j],[lt(.02),U+.004,j],[lt(.05),U-.006,j],[lt(.062),U-.03,j],[lt(.066),U-.1,j]]),H[1].push([[lt(.066),U-.1,j],[lt(.074),U-.14,j],[lt(.07),U-.18,j]]),H[2].push([[lt(.07),U-.182,j],[lt(.085),U-.21,j],[lt(.085+.055*ot),U-.245,j],[lt(.085+.06*ot),U-.285,j],[lt(.07),U-.33,j],[lt(.06),U-.6,j],[lt(.03),U-.78,j]])}y("top",fn(H[0],5)),y("trim",fn(H[1],s.trim.k||2)),y("low",fn(H[2],5));let W=m-.28,J=c?n.w(W)*.87:bi(n,W,0)[0],G=n.top(W);y("metal",jt.rbox(.014,.022,.12,.006,L*(J-.084),G-.13,W)),s.amb&&y("amb",jt.tube(Array.from({length:10},(X,st)=>{let j=rt(x+.3,Xt,st/9);return[L*((c?n.w(j)*.87:bi(n,j,0)[0])-.012-.0755),n.top(j)-.095,j]}),.002,24,5))}if(!c)for(let L of[-1,1]){let H=m+.24;y("roof",jt.rbox(.05,.75,.14,.02,L*(n.w(H)*.9-.06),n.top(H)+.24,H+.06,0,0,L*.16))}{let L={w:.2,y:-.62,z0:-.72,z1:.42,...s.console},H=d+.36+(L.x||0),W=[];for(let j=0;j<=14;j++){let xt=j/14,Tt=m+rt(L.z0,L.z1,xt),U=f+L.y+(L.rise||.14)*Math.pow(1-xt,2.4)-0,ot=L.w/2;W.push([[H-ot-.02,f-1.05,Tt],[H-ot-.008,U-.05,Tt],[H-ot,U-.012,Tt],[H-ot+.014,U,Tt],[H+ot-.014,U,Tt],[H+ot,U-.012,Tt],[H+ot+.008,U-.05,Tt],[H+ot+.02,f-1.05,Tt]])}y(L.low?"carpet":"low",fn(W,4));let J=W.map(j=>[[j[3][0]+.006,j[3][1]+.0022,j[3][2]],[j[4][0]-.006,j[4][1]+.0022,j[4][2]]]);y("trim",fn(J,s.trim.k||2)),p.userData.cup=new cr(H+.045,f+L.y+.035,m-.3);let G=H-.045,X=m-.44,st=f+L.y+(L.rise||.14)*Math.pow(1-vt((X-m-L.z0)/(L.z1-L.z0),0,1),2.4);if(s.gear==="stick"){y("black",jt.tube([[G,st,X],[G+.004,st+.08,X+.012]],.0055,6,8));let j=new Vn(.023,20,16);j.translate(G+.004,st+.098,X+.014),y("trim",j);let xt=new Gr(.045,.05,20,1,!0);xt.translate(G,st+.02,X),y("seat",xt)}else if(s.gear==="lever")y("metal",jt.rbox(.02,.06,.02,.008,G,st+.03,X)),y("low",jt.rbox(.05,.034,.075,.016,G,st+.07,X+.008,.18)),y("metal",jt.rbox(.052,.005,.05,.002,G,st+.075,X+.004,.18));else if(s.gear==="knob"){let j=new Te(.031,.034,.024,40);j.translate(G,st+.012,X),y("metal",j);let xt=new Te(.026,.026,.004,32);xt.translate(G,st+.026,X),y("gloss",xt)}else s.gear==="stub"&&y("gloss",jt.rbox(.024,.032,.05,.009,G,st+.014,X,.25))}for(let L of[0,1]){let H=L?d+.74:d,W=f-.68,J=m+0;L&&y("seat",jt.rbox(.5,.16,.52,.06,H,W,J-.08,.12),jt.rbox(.46,.64,.15,.06,H,W+.36,J+.24,.24),jt.rbox(.1,.12,.5,.04,H-.22,W+.05,J-.08,.12),jt.rbox(.1,.12,.5,.04,H+.22,W+.05,J-.08,.12),jt.rbox(.25,.16,.09,.04,H,W+.76,J+.36,.2))}y("carpet",hr(new Je(e.W*.9,.04,2.2)).translate(0,Math.max(e.sill+.1,f-1.12),m-.1));{let L=new Ue(e.W*.92,.9);L.translate(0,f-.75,m+v.kneeZ-.22),y("carpet",L)}s.extra&&s.extra({add:y,KIT:jt,E:g,S:n,prof:C,face:K,V:cr,d:v,b:e});let R=(L,H,W,J)=>{let G=new Ue(L,H,8,1),X=G.attributes.position,st=G.attributes.uv;for(let j=0;j<st.count;j++)st.setXY(j,rt(W[0],W[1],st.getX(j)),rt(W[2],W[3],st.getY(j)));return new Ft(G,new rn({map:t,toneMapped:!1,color:new Ct(J,J,J)}))};{let L={w:.225,h:.058,...s.rear},H=new he,W=c?n.roof(l+.05)-.06:ht(l,0)-.095,J=l-(c?0:.055);H.add(new Ft(jt.rbox(L.w+.016,L.h+.016,.022,.012,0,0,-.008),M.black));let G=R(L.w,L.h,[.98,.02,.3,.72],.86);G.position.z=.0045,H.add(G),H.position.set(0,W,J),H.lookAt(new cr(d*.75,f,m)),p.add(H),y("black",jt.rbox(.02,.05,.03,.006,0,W+.045,J-.018))}if(n.mir)for(let L of[-1,1]){let H=n.mir,W=R(H.w*.84,H.h*.78,L<0?[1,.62,.22,.8]:[.38,0,.22,.8],.8);W.position.set(L*H.x,H.y,H.z+.037),W.rotation.y=L*-.18,p.add(W)}for(let L in w){let H=new Ft(Xn(w[L]),M[L]);H.castShadow=L!=="amb"&&L!=="carpet",H.receiveShadow=L!=="amb",p.add(H)}let Z=yf({grip:q.g*1.06,sleeve:s.sleeve||"#3a4a5c",cloth:o.fabric}),tt=new he;Rt.add(tt);let yt=q.hand??.1;for(let L of Z){let H=L.s>0?yt:Math.PI-yt,W=Dt(H);L.h.position.set(W[0],W[1],0),L.h.rotation.z=L.s>0?yt:-yt,tt.add(L.h),p.add(L.sl)}p.traverse(L=>{L.isMesh&&(L.frustumCulled=!1)});let it={spin:kt,handG:tt,H:Z,dyn:ct,needles:dt,tiltG:Rt,E:g,dayMats:nt,amb:M.amb,ambCol:A,S:n,hoodY:f,roofY:c?99:e.H-.06,half:Et,wsZ:l,open:c,v1:new cr,v2:new cr,last:ct.map(()=>-9),acc:M.acc};return p.userData.st=it,it.cup=p.userData.cup,it.face=p.userData.face,p}function Ef(i,t,e){let n=i.userData.st;n.spin.rotation.z=-t.wheel;let s=vt(t.wheel,-.72,.72);n.handG.rotation.z=-s,n.tiltG.updateMatrix(),n.handG.updateMatrix();for(let c of n.H){c.h.updateMatrix();let l=n.v1.copy(c.wrist).applyMatrix4(c.h.matrix).applyMatrix4(n.handG.matrix).applyMatrix4(n.tiltG.matrix),h=n.v2.set(n.E.x+c.s*.34,n.E.y-.7,n.E.z-.06);c.sl.position.copy(l),c.sl.lookAt(h)}for(let c of n.needles){let l=c.src==="rpm"?t.rpm:c.src==="spd"?t.kmh:c.src==="fuel"?t.soc:c.src==="temp"?55:c.src==="g"?50+t.roll*900:c.src==="kw"?30+vt(t.kwF,-.35,1)*100:c.src==="boost"?t.boost*100:0;c.m.rotation.z=-_f(l,c.max)}let r=rt(1,.78,e);for(let c of n.dayMats)c.color.setScalar(r);n.face&&n.face.color.setScalar(rt(t.lit,.95,e)),n.amb.color.copy(n.ambCol).multiplyScalar(rt(.12,.95,e));let o=-1,a=1;if(n.dyn.forEach((c,l)=>{let h=(t.t-n.last[l])*c.hz;h>=a&&(a=h,o=l)}),o>=0){let c=n.dyn[o];n.last[o]=t.t,c.f(c.x,c.w,c.h,c.ex?{...t,...c.ex}:t),c.t.needsUpdate=!0}}var fr=O;pf(se.uWet);var Hl=["seat","hood","back"],ur=()=>new Promise(i=>typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>setTimeout(i,0)):setTimeout(i,0)),Ol=class{constructor(t,e){this.r=t,this.snd=e,this.scene=new jn,this.sky=new Il(t);let n=this.sky;this.scene.add(n.mesh,n.sun,n.sun.target,n.hemi),this.world=new Dl(this.scene,t),this.traffic=new kl(this.scene,this.world),this.wx=new Nl(this.scene),this.cam=new Ge(66,1,.045,3600),this.cam.rotation.order="YXZ",this.car3=new he,this.car3.rotation.order="YXZ",this.scene.add(this.car3),this.mt=new Ln(640,220,{samples:0}),this.mt.texture.generateMipmaps=!1,this.mc=new Ge(30,640/220,.4,700),this.mc.rotation.order="YXZ",this.view="seat",this.look={x:0,y:0,tx:0,ty:0},this.t=0,this.frame=0,this.o={},this.o2={},this.inp={thr:0,brk:0,steer:0,assist:1},this.auto=!1,this.setQ(2),this.trackKit()}setQ(t){this.q=t,this.sky.shadow(t>1?2048:1024,t>1?24:18),this.sky.sun.shadow.map&&(this.sky.sun.shadow.map.dispose(),this.sky.sun.shadow.map=null),this.mirEvery=t>1?2:3}trackKit(){let t=this.world.g,e=new Li(t.cone,new ie({color:"#f05a1a",roughness:.7}),24);e.count=0,e.castShadow=!0,e.frustumCulled=!1;let n=new Li(t.box,new ie({color:"#1c1c1c",roughness:.9}),24);n.count=0,n.frustumCulled=!1,this.scene.add(e,n),this.cones={m:e,b:n,list:[]}}async load(t,e,n,s=()=>{}){this.ready=!1,t.drive=ff[t.id],this.spec=t,this.opt=n,this.mode=n.road==="track"?"test":n.mode;let r=n.mode==="free"&&n.road!=="track"?n.seed||1+Math.floor(Math.random()*900):7;if(this.body&&(this.car3.remove(this.body,this.cab,this.glass),this.dispose(this.cab),this.dispose(this.glass),this.dispose(this.body)),this.cup&&(this.cup=null),s(.1),await ur(),this.body=ar(t),this.paint(e),s(.25),await ur(),this.cab=Sf(t,this.mt.texture),s(.45),await ur(),this.glass=mf(t),this.car3.add(this.body,this.cab,this.glass),this.cst=this.cab.userData.st,this.mode==="coffee"){this.cup=xf();let l=this.cst.E,h=t.cab.dash||{};this.cup.position.set(l.x+.27,l.y+(h.crest??-.255)+.004,l.z+(h.crestZ??-.98)+.1),this.cab.add(this.cup)}this.world.start(n.road,r),s(.55),await ur(),this.sky.set(n.time,n.wea,n.road),this.world.light(this.sky,n.time),this.scene.environment=this.sky.env.texture,this.scene.environmentIntensity=this.sky.envI,this.scene.background=null,this.c=new Fl(t,t.drive),this.c.dist=0;let o=this.world.c;this.lane=o.lanes>1?o.lanes-1:0,n.road==="track"&&(this.lane=0),this.s=n.road==="track"?60:70,this.put(this.s);let a=0;for(;!this.world.update(this.s,24);)s(.55+.35*Math.min(1,++a/24)),await ur();let c={coast:6,pass:4,highway:12,city:13,forest:0,track:0}[n.road];this.traffic.reset(this.mode==="time"?0:this.q>1?c:Math.ceil(c*.7),this.s,n.road),s(.94),await ur(),this.exp=this.sky.exposure,this.tun=0,this.run={t:0,state:"go",off:0,hits:0,from:this.s,top:0,smoothA:0},(this.mode==="time"||this.mode==="coffee")&&(this.run.len=this.mode==="time"?3e3:2400,this.run.state="ready",this.run.wait=0),this.mode==="test"&&this.testStart(),this.look.x=this.look.y=this.look.tx=this.look.ty=0,this.cs=0,this.auto=!1,this.wheel=0,this.blink=0,this.head={x:0,y:0,z:0,yaw:0},this.stuck=0,this.rec=0,this.update(1e-4,!0),this.r.compile(this.scene,this.cam),s(1),this.ready=!0}dispose(t){t&&t.traverse(e=>{e.geometry&&e.geometry.dispose();let n=e.material;if(n){n.map&&n.map!==this.mt.texture&&n.map.image&&n.map.image.width!==64&&n.map.dispose();let s=n.userData.u;s&&s.uOrm&&(s.uOrm.value.dispose(),s.uEm.value.dispose()),n.dispose()}})}paint(t){let e=this.body.userData.mat;e.userData.u.uPaint.value.set(t),e.userData.ext&&e.userData.ext.color.set(t)}size(t,e){this.w=t,this.h=e,this.world.pointMat.uniforms.k.value=e*this.r.getPixelRatio()*.9,this.wx.snow.material.uniforms.k.value=e*this.r.getPixelRatio()}laneD(t=this.lane){let e=this.world.c;return e.oneway?(t+.5)*e.laneW:e.dirt?.25:e.median/2+(t+.5)*e.laneW}put(t){let e=this.world.surf(t,0,{}),n=this.laneD();this.c.reset(e.x+Math.cos(e.th)*n,e.z+Math.sin(e.th)*n,e.th),this.s=t,this.d=n}rescue(){this.put(Math.max(this.s,30)),this.stuck=0,this.rec=1}pilot(t,e){let n=this.c,s=this.world,r=s.c,o=Math.max(n.vx,0),a=7+o*.55,c=this.mode==="time"?n.mu(this.env)*6.6:this.mode==="coffee"?1.5:2.6,l=this.mode==="time"?99:(r.limit||100)/3.6*(this.mode==="coffee"?.92:.98),h=Math.min(l,Ul(s.road,this.s,o,c,this.mode==="time"?4.5:1.7,60+o*5)),u=this.pst(),d=this.traffic.n?this.traffic.leader(u):null,f=vt((h-o)*.7,-4,2.2);if(d){let v=4+o*1.3;if(f=Math.min(f,vt((d.g-v)*.3+(d.v-o)*.85,-7,2)),r.lanes>1&&d.v<l*.86&&d.g<60&&!this.swap){let b=this.lane>0?this.lane-1:this.lane+1,T=this.laneD(b);this.traffic.list.some(C=>C.dir>0&&Math.abs(C.d-T)<1.4&&C.s-this.s>-26&&C.s-this.s<46)||(this.blink=b<this.lane?-1:1,this.swap=1.4,this.next=b)}}if(this.swap>0&&(this.swap-=e,this.swap<=0&&(this.lane=this.next,this.swap=0,this.unblink=2.4)),this.unblink>0&&(this.unblink-=e,this.unblink<=0&&(this.blink=0)),s.id==="city"){let v=this.traffic.stop(this.s,1,this.t);if(v<70){let b=v-u.halfL-.6;f=Math.min(f,b<.6?-4:vt(-(o*o)/(2*b)+(b>o*o/5?2.4:0),-6,2))}}let m=s.road.pos(this.s+a,this.laneD(),this.o2),x=m.x-n.x,g=m.z-n.z,p=Math.sin(n.yaw),w=Math.cos(n.yaw),y=x*p-g*w,_=x*w+g*p,E=Math.atan2(2*n.wb*_,y*y+_*_)*(1+o*o*.0011);t.steer=vt(E/Math.max(n.dmax||.1,.02),-1,1),t.ff=0,t.analog=1;let M=s.road.at(this.s+4,this.o2).g*9.81,S=Math.min(n.d.ev?n.d.F/n.d.m:n.d.T*.72*n.d.gears[n.gear-1]*n.d.fd*.9/n.R/n.d.m,n.d.P*1e3/Math.max(o,6)/n.d.m),A=f+M+.12+o*o*4e-4;if(n.d.ev&&A<0){t.thr=0;let v=n.d.regen*.62*Bt(.3,5,o);t.brk=vt((-A-v)/10,0,1),-A<v&&(t.thr=vt(1- -A/Math.max(v,.1),0,1)*.06)}else A>0?this.pi=vt((this.pi||0)+(f-n.ax)*e*(f>n.ax?.35:.8)/Math.max(S/4,.6),0,.8):this.pi=0,t.thr=A>0?vt(A/S+this.pi,0,this.mode==="time"?1:.8):0,t.brk=A<-.25?vt(-A/10.5,0,1):0;o<.3&&f<.1&&(t.thr=0,t.brk=.4),t.reverse=!1}pst(){return{s:this.s,d:this.d,v:this.c.vx,x:this.c.x,z:this.c.z,halfL:this.spec.body.L/2,halfW:this.spec.body.W/2}}update(t,e){let n=this.c,s=this.world,r=s.c,o=s.road,a={...this.inp};t=Math.min(t,.05),this.t+=t,this.frame++;let c=this.run,l=this.opt.wea,h=this.env=this.env||{},u=o.half+r.shoulder,d=Math.abs(this.d)>u+.2,f=o.zone(this.s,"tunnel");Object.assign(h,{rain:l==="rain"&&!f,snow:l==="snow"&&!f,dirt:!!r.dirt,off:d&&s.id!=="city",city:s.id==="city",s:this.s,go:c.state!=="ready"&&c.state!=="count"}),s.surf(this.s,this.d,this.o);let m=n.yaw-this.o.th;if(h.grade=this.o.g*Math.cos(m),h.bank=this.o.bank,this.auto&&c.state!=="done")this.pilot(a,t);else{c.state==="done"&&(a.thr=0,a.brk=.35),a.brk>.3&&n.vx<.4&&a.thr<.05&&c.state!=="done"?(this.cs+=t,(this.cs>.45||n.vx<-.2)&&(a.reverse=!0,a.thr=a.brk,a.brk=0)):n.vx<-.3&&a.thr>.05?(a.brk=1,a.thr=0):this.cs=0;let E=a.help??1;if(E>0&&n.vx>3){let M=o.at(this.s+4+n.vx*.32,this.o2).k,S=Math.cos(m)>0?1:-1,A=Math.sin(this.o2.th-n.yaw),v=Math.min(1,Math.abs(a.steer)*1.4),b=rt(1,.55,v),T=o.half+r.shoulder*.4-this.spec.body.W/2,C=r.lanes>1&&r.oneway?.6:(r.dirt,-T),P=this.d>T?T-this.d:this.d<C?C-this.d:0;this.hold=Math.abs(a.steer)>.9?Math.min(1,(this.hold||0)+t*1.6):Math.max(0,(this.hold||0)-t*4),a.steer*=rt(1,.5+.38*this.hold,vt((n.vx-5)/12,0,1)),a.ff=(Math.atan(n.wb*M*(1+n.vx*n.vx*.0011))*.9+vt(A,-.35,.35)*rt(.3,.1,v)+vt(P,-1,1)*.03)*E*b*S*(d?.4:1)}}a.assist=a.assist??1,e||n.step(t,a,h),this.lastInp=a;let x=o.project(n.x,n.z,this.s);this.s=Math.max(x.s,2),this.d=x.d,o.ensure(this.s+1600),e||s.update(this.s,2.2),s.surf(this.s,this.d,this.o);let g=this.o;h.scrape=!1;{let E=this.spec.body.W/2,M=o.zone(this.s,"bridge"),A=f||M||s.id==="highway"||s.id==="coast"&&this.d>0||s.id==="city"||s.id==="pass"&&this.railAt()?u-.18-E+(s.id==="city"?.5:0):u+(s.id==="track"?60:5.5),v=-A;s.id==="highway"&&(v=.4+E),s.id==="coast"&&!f&&!M&&(v=-(u+3.2));let b=this.d>A?this.d-A:this.d<v?this.d-v:0;if(b){let T=Math.cos(g.th),C=Math.sin(g.th),P=(n.vx*Math.sin(n.yaw)+n.vy*Math.cos(n.yaw))*T+(-n.vx*Math.cos(n.yaw)+n.vy*Math.sin(n.yaw))*C;if(n.x-=T*b,n.z-=C*b,P*b>0){let D=Math.abs(P),N=n.vx*Math.sin(n.yaw)+n.vy*Math.cos(n.yaw)-T*P*1.25,k=-n.vx*Math.cos(n.yaw)+n.vy*Math.sin(n.yaw)-C*P*1.25;n.vx=N*Math.sin(n.yaw)-k*Math.cos(n.yaw),n.vy=N*Math.cos(n.yaw)+k*Math.sin(n.yaw),n.vx*=1-Math.min(.5,D*.03),n.r+=vt(-m*2.4,-1.2,1.2)*.5,D>1.4&&!this.hitCd&&(this.snd.hit("crash",vt(D/9,.15,1)),this.shake=vt(D*.012,.01,.09),c.hits++,this.hitCd=.4)}h.scrape=Math.abs(n.vx)>3}}this.hitCd=Math.max(0,(this.hitCd||0)-t)||0;let p=this.pst(),w=this.traffic.n?this.traffic.update(t,p,this.t):null;if(w&&w.dist<12){let E=this.traffic.hit(p);if(E&&!this.hitCd){let M=n.vx-E.v*E.dir;Math.abs(M)>.8&&(this.snd.hit("crash",vt(Math.abs(M)/14,.2,1)),this.shake=vt(Math.abs(M)*.008,.01,.1),c.hits++);let S=E.s>this.s?1:-1;if(Math.abs(E.s-this.s)>2.4)n.vx=E.dir>0?E.v-S*1.2:-1.5,E.v=Math.max(0,E.v+(E.dir>0?M*.4:0));else{let A=this.d>E.d?1:-1;n.vy+=A*2.2,n.vx*=.92}this.hitCd=.5}}let y=d&&s.id!=="city"?Math.max(g.sy-.6,o.height(n.x,n.z))+.02:g.sy;this.y=e?y:we(this.y,y,d?12:40,t);let _=this.car3;_.position.set(n.x,this.y+n.heave*.5,n.z),_.rotation.set(Math.atan(g.g)*Math.cos(m)-n.pitch,-n.yaw,n.rollA-Math.atan(g.bank)*Math.cos(m)),_.updateMatrixWorld(!0),this.modes(t,n,w),this.camera(t,n,m),this.lights(t,n,f),this.cabin(t,n,a,h,w),s.lamps(this.s,t),this.frame%8===0&&s.signals(this.t),se.uTime.value=this.t,c.top=Math.max(c.top,n.vx*3.6),d&&Math.abs(n.vx)<2||Math.cos(m)<-.2||h.scrape&&Math.abs(n.vx)<1?this.stuck+=t:this.stuck=0}railAt(){let t=Math.floor(this.s/8);if(this._rk===t+(this.d>0?.5:0))return this._rv;this._rk=t+(this.d>0?.5:0);let e=this.world.road,n=e.at(this.s,{}),s=(e.half+this.world.c.shoulder+14)*Math.sign(this.d),r=n.x+Math.cos(n.th)*s,o=n.z+Math.sin(n.th)*s;return this._rv=e.height(r,o)<n.y-2.5}lights(t,e,n){let s=this.sky.night,r=s>.2||n||this.sky.over>0?1:0,o=this.body.userData.S,a=ev.set(0,0,-1).transformDirection(this.car3.matrixWorld),c=nv.set(1,0,0).transformDirection(this.car3.matrixWorld);this.hl=we(this.hl??r,r,6,t),se.uHL.value=this.hl*(s>.8?1.15:n?.5:.45),se.uHLp.value.set(0,.68,o.zN+.05).applyMatrix4(this.car3.matrixWorld),se.uHLf.value.copy(a),se.uHLr.value.copy(c);let l=this.body.userData.mat.userData.u;l.uHead.value=.5+this.hl*2,l.uTail.value=this.hl*.55+e.brk*2.2,se.uBrake.value=e.brk;let h=n?Bt(n.s0-4,n.s0+10,this.s)*(1-Bt(n.s1-10,n.s1+2,this.s)):0;this.tun=we(this.tun,h,7,t),se.uTunIn.value=this.tun;let u=this.opt.time==="day"?1.5:this.opt.time==="night"?1:1.3,d=this.sky.exposure*rt(1,u,h);this.exp=we(this.exp,d,d>this.exp?1:1.5,t),this.r.toneMappingExposure=this.exp;let f=se.uCar.value.copy(this.car3.matrixWorld).invert(),m=this.cst;se.uCabin.value.set(m.half,m.open?0:1,m.roofY,m.wsZ);let x=(e.brk>.1&&s>.8,0);se.uAmb.value.setRGB(.01+x,.012,.016).multiplyScalar(s>.5?1.1:0)}cabin(t,e,n,s,r){let o=this.view==="seat",a=vt(e.st/.56,-1,1)*2.3+vt(e.st*22,-1,1)*.42;if(this.wheel=we(this.wheel||0,a,16,t),this.blink){let l=this.t%.72<.36;l!==this.bk&&(this.bk=l,this.snd.hit(l?"tick":"tock"))}this.cab.visible=o,this.glass.visible=o;let c=e.vx*3.6;if(o){if(this.frame%5===0||!this.path){this.path=[];let u=this.world.road,d=Math.sin(e.yaw),f=Math.cos(e.yaw);for(let p=0;p<26;p++){u.at(this.s+p*14,this.o2);let w=this.o2.x-e.x,y=this.o2.z-e.z;this.path.push([w*f+y*d,w*d-y*f])}let m=null;for(let p=20;p<700;p+=20){let w=u.at(this.s+p,this.o2).k;if(Math.abs(w)>(this.world.c.lanes>1?9e-4:.008)){m=[p,w>0?"\uC624\uB978\uCABD":"\uC67C\uCABD"];break}}this.nextT=this.world.id==="track"?"\uACE7\uC740 \uAE38":m?`${m[0]} m \uC55E ${m[1]}`:"\uD55C\uB3D9\uC548 \uACE7\uC740 \uAE38";let x=new Date,g=x.getHours();this.clock=`${g<12?"\uC624\uC804":"\uC624\uD6C4"} ${g%12||12}:${String(x.getMinutes()).padStart(2,"0")}`}let l=e.d,h=this.sky.night>.5?.9:.72;Ef(this.cab,{wheel:this.wheel,spd:Math.round(Math.abs(c)),kmh:Math.abs(c),rpm:e.rpm,red:l.red||l.fake&&l.fake.red||8e3,gear:e.vx<-.2||n.reverse?"R":l.ev?l.fake?String(e.gear):"D":Math.abs(c)<.5&&e.thr<.05?l.manual?"N":"D":String(e.gear),kwF:e.kwF,soc:Math.round(e.soc),range:Math.round((l.range||620)*e.soc/100),limit:this.world.c.limit,odo:((this.km||0)+e.dist/1e3).toFixed(1),odoM:e.dist,t:this.t,path:this.path,place:this.world.c.name,next:this.nextT,clock:this.clock,temp:this.opt.wea==="snow"?"-3\xB0":this.opt.wea==="rain"?"13\xB0":this.opt.time==="night"?"9\xB0":"18\xB0",boost:e.boost,split:e.split,lit:h,roll:e.rollA,blink:this.blink,blinkOn:this.t%.72<.36,blinkFast:this.t%.12<.06},this.sky.night>.8?1:this.sky.night*.7+this.tun*.5),gf(this.glass,t,this.env.rain||this.env.snow?this.opt.wea:"clear",e.vx,this.sky.night,this.sky,()=>this.snd.hit("wipe"))}if(this.cup){let l=e.ax+9.81*-this.o.g*.25,h=vf(this.cup,t,e.ax+e.bump*30,e.ay+e.bump*18);this.spill=h>0?.5:Math.max(0,(this.spill||0)-t)}this.snd.update(t,e,{open:this.cst.open,outside:!o,tunnel:this.tun>.4,city:s.city,dirt:s.dirt,off:0,rain:this.opt.wea==="rain"&&!this.world.road.zone(this.s,"tunnel"),snow:s.snow,scrape:s.scrape,pass:r&&r.dist<26&&(r.side<0||r.rel>5)?r:null,...s.off?{dirt:!0}:{}})}camera(t,e,n){let s=this.look,r=this.cam,o=this.w/this.h,a=o<1;s.x=we(s.x,s.tx,12,t),s.y=we(s.y,s.ty,12,t),this.shake=Math.max(0,(this.shake||0)-t*.12);let c=this.shake,l=e.bump,h=this.fov||1,u=a?vt(2*Math.atan(Math.tan(.36)/o)*57.3,62,84):o>1.9?58:rt(74,62,vt((o-1)/.8,0,1)),d=vt(e.vx/60,0,1);r.parent!==null&&this.view==="back"&&this.scene.attach(r);let f=u*h+d*5;if(this.view==="seat"){r.parent!==this.car3&&this.car3.add(r);let g=this.cst.E,p=this.head;p.x=we(p.x,vt(-e.ay*.0045,-.035,.035),5,t),p.z=we(p.z,vt(e.ax*.0055,-.05,.05),5,t),p.y=we(p.y,-e.heave*.35+l*.1,18,t),p.yaw=we(p.yaw,vt(e.st*.55+e.r*.1,-.24,.24),3.4,t),r.position.set(g.x+p.x+Math.sin(s.x)*.1+(Math.random()-.5)*c*.5,g.y+p.y+(Math.random()-.5)*c*.5,g.z+p.z-Math.abs(Math.sin(s.x))*.06);let w=a?-.2:o>1.9?-.13:-.16;r.rotation.set(w+s.y+e.pitch*.55+l*.012,-p.yaw-s.x,-e.rollA*.55)}else if(this.view==="hood"){r.parent!==this.car3&&this.car3.add(r);let g=this.body.userData.S;r.position.set(0,Math.max(g.top(g.gz0-.25)+.16,.98)-e.heave*.3,g.gz0-.28),r.rotation.set(-.045+s.y,-s.x,-e.rollA*.4),f=(a?u:60)+d*7}else{r.parent!==this.scene&&this.scene.attach(r),this.cy=tv(this.cy,e.yaw);let g=e.yaw+Math.atan2(e.vy,Math.max(e.vx,6))*.5-this.cy;g=Math.atan2(Math.sin(g),Math.cos(g)),this.cy+=g*(1-Math.exp(-5.5*t));let p=this.cy+s.x,w=(a?7.4:5.9)+this.spec.body.L*.1+d*.8,y=1.75+this.spec.body.H*.24+s.y*-3;r.position.set(e.x-Math.sin(p)*w,this.y+y,e.z+Math.cos(p)*w);let _=this.world.id==="city"||this.world.id==="track"?this.y:this.world.road.height(r.position.x,r.position.z);r.position.y=Math.max(r.position.y,_+.7),r.lookAt(e.x+Math.sin(e.yaw)*2.5,this.y+1,e.z-Math.cos(e.yaw)*2.5),f=(a?64:52)+d*8;for(let[E,M]of this.body.userData.wheels.entries())M.userData.spin.rotation.x=-e.wheelRot,E<2&&(M.rotation.y=-e.st)}this.view!=="back"&&(this.cy=e.yaw),(Math.abs(r.fov-f)>.05||r.aspect!==o)&&(r.fov=f,r.aspect=o,r.updateProjectionMatrix()),r.updateMatrixWorld(!0),Ih.setFromMatrixPosition(r.matrixWorld),Tf.set(Math.sin(e.yaw),0,-Math.cos(e.yaw));let m=this.sky.sun.shadow.camera.right;this.sky.follow(Ih,Af.copy(this.car3.position).addScaledVector(Tf,m*.55));let x=iv.set(e.vx*Math.sin(e.yaw),0,-e.vx*Math.cos(e.yaw));this.wx.update(t,Ih,x,this.opt.wea,1-this.sky.night,this.tun>.3),this.wx.u.inn.value=this.view==="seat"?this.cst.open?1.3:1.9:.4,this.world.sea.visible&&this.world.sea.position.set(e.x,0,e.z)}modes(t,e,n){let s=this.run,r=this.mode;if(s.t+=t,r!=="free"){if(r==="test")return this.test(t,e);s.state==="ready"?(s.wait+=t,s.wait>.8&&(s.state="count",s.n=3,s.wait=0,this.snd.hit("beep"))):s.state==="count"?(s.wait+=t,s.wait>.85&&(s.wait=0,s.n--,s.n>0?this.snd.hit("beep"):(s.state="go",s.time=0,s.from=this.s,this.snd.hit("go")))):s.state==="go"&&(s.time+=t,s.prog=vt((this.s-s.from)/s.len,0,1),s.jerk=we(s.jerk||0,Math.hypot(e.ax,e.ay),3,t),s.prog>=1?this.finish({time:s.time,cup:this.cup?this.cup.userData.fill:null}):r==="coffee"&&this.cup.userData.fill<.02&&this.finish({time:s.time,cup:0}))}}finish(t){let e=this.run;e.state!=="done"&&(e.state="done",t.hits=e.hits,e.res=t,this.snd.hit("done"),this.onDone&&this.onDone(t))}testStart(){let t=this.run;t.state="count",t.n=3,t.wait=-.6,t.stage=0,t.res={},this.setCones([])}setCones(t){let e=this.cones,n=this.world.dummy;e.list=t.map(s=>({...s,hit:0,v:0})),e.m.count=e.b.count=t.length,this.coneSync()}coneSync(){let t=this.cones,e=this.world.dummy;t.list.forEach((n,s)=>{e.position.set(n.x,n.y+n.h0||n.y,n.z),e.position.y=n.y+(n.h||0),e.rotation.set(n.rx||0,0,n.rz||0),e.scale.setScalar(1),e.updateMatrix(),t.m.setMatrixAt(s,e.matrix),e.scale.set(.38,.035,.38),e.updateMatrix(),t.b.setMatrixAt(s,e.matrix)}),t.m.instanceMatrix.needsUpdate=t.b.instanceMatrix.needsUpdate=!0}test(t,e){let n=this.run,s=e.vx*3.6;if(n.state==="count"){n.wait+=t,n.wait>.85?(n.wait=0,n.n--,n.n>0?this.snd.hit("beep"):(n.state="go",n.stage=1,n.time=0,n.move=0,this.snd.hit("go"))):n.n===3&&n.wait<0&&n.wait+t>=0&&this.snd.hit("beep");return}if(n.state==="go"){if(n.stage===1)e.vx>.15&&(n.time+=t),s>=100&&(n.res.acc=n.time,n.stage=2,n.b0=null,this.snd.hit("done"));else if(n.stage===2)if(e.brk>.25&&n.b0===null&&(n.b0=e.dist,n.bv=e.vx),n.b0!==null&&e.vx<.25){n.res.brk=(e.dist-n.b0)*Math.pow(27.78/Math.max(n.bv,5),2),n.stage=3,n.wait=0;let r=[],o=this.s+60;for(let a=0;a<10;a++){let c=this.world.road.pos(o+a*20,4.5,{});r.push({x:c.x,y:this.world.surf(o+a*20,4.5,{}).sy,z:c.z,s:o+a*20})}this.setCones(r),n.s0=o-12,n.s1=o+180+8,n.on=!1,n.time=0,n.miss=0,n.side=0,this.snd.hit("chime")}else n.b0!==null&&e.brk<.05&&e.vx>3&&(n.b0=null);else if(n.stage===3){!n.on&&this.s>n.s0&&(n.on=!0,n.time=0,n.gi=0),n.on&&(n.time+=t);let r=this.cones,o=this.spec.body.W/2,a=this.spec.body.L/2,c=Math.sin(e.yaw),l=-Math.cos(e.yaw),h=!1;for(let u of r.list)if(u.hit)u.hit<2&&(u.vy-=9.8*t,u.h=Math.max(0,(u.h||0)+u.vy*t),u.x+=u.vx*t,u.z+=u.vz*t,u.rx=(u.rx||0)+t*7,u.h<=0&&u.vy<0&&(u.vy*=-.3,u.vx*=.6,u.vz*=.6,Math.abs(u.vx)+Math.abs(u.vz)<.6&&(u.hit=2,u.rx=1.45)),h=!0);else{let d=u.x-e.x,f=u.z-e.z,m=d*c+f*l,x=d*-l+f*c;Math.abs(m)<a+.1&&Math.abs(x)<o+.12&&(u.hit=1,u.vx=c*e.vx*.8+-l*Math.sign(x)*2,u.vz=l*e.vx*.8+c*Math.sign(x)*2,u.vy=2.6,n.miss++,this.snd.hit("bump",.7))}for(h&&this.coneSync();n.on&&n.gi<r.list.length&&this.s>r.list[n.gi].s;){let u=this.d>4.5?1:-1;n.side&&u===n.side&&n.miss++,n.side=u,n.gi++}this.s>n.s1&&(n.res.sla=n.time+n.miss*1,n.res.miss=n.miss,this.finish(n.res))}}}render(){let t=this.r;if(this.view==="seat"&&this.frame%this.mirEvery===0){let s=Af.set(0,this.cst.E.y+.06,this.body.userData.S.zT*.55).applyMatrix4(this.car3.matrixWorld);this.mc.position.copy(s),this.mc.rotation.set(-.02,Math.PI-this.c.yaw,0),this.mc.updateMatrixWorld(!0),this.car3.visible=!1;let r=t.shadowMap.autoUpdate,o=this.wx.rain.visible,a=this.wx.snow.visible;t.shadowMap.autoUpdate=!1,this.wx.rain.visible=this.wx.snow.visible=!1;let c=this.sky.mesh.position.clone();this.sky.mesh.position.copy(s),this.sky.mesh.updateMatrixWorld(),t.setRenderTarget(this.mt),t.render(this.scene,this.mc),t.setRenderTarget(null),this.sky.mesh.position.copy(c),t.shadowMap.autoUpdate=r,this.car3.visible=!0,this.wx.rain.visible=o,this.wx.snow.visible=a}let n=this.post;if(!n)return t.render(this.scene,this.cam);n.begin(),t.render(this.scene,this.cam),n.end(this.look2)}},tv=(i,t)=>i===void 0?t:i,ev=new fr,nv=new fr,Ih=new fr,Tf=new fr,Af=new fr,iv=new fr;var dr=i=>Array.from({length:i},(t,e)=>e*720/i),sv={solgae:{fire:dr(6),jit:.05,tau:1.5,pipe:.0052,fb:.32,body:[[118,3,.9],[310,4,.75],[920,3,.35],[2100,2,.12]],drive:1.6,air:.1,vol:.62,ins:2300,bank:.06},gureum:{fire:[0,90,180,270,360,450,540,630],jit:.04,tau:2.6,pipe:.0082,fb:.28,body:[[72,3,1.1],[160,3,.5],[420,2,.15]],drive:1.1,air:.05,vol:.34,ins:620,bank:.22,br:700},dambi:{fire:dr(6),jit:.09,tau:1.15,pipe:.0034,fb:.42,body:[[210,5,.8],[520,6,1],[1350,5,.75],[2900,3,.35]],drive:2.3,air:.17,vol:.72,ins:5200,bank:.12,rattle:.14,br:2600},salk:{fire:[0,144,288,432,576],jit:.1,tau:1.5,pipe:.0058,fb:.4,body:[[95,3,.9],[265,5,1],[700,4,.55],[1700,3,.2]],drive:2,air:.12,vol:.64,ins:2800,bank:.16,turbo:1},dungji:{fire:dr(4),jit:.05,tau:1.9,pipe:.0066,fb:.22,body:[[92,2.4,.8],[240,3,.45],[610,2,.16]],drive:1.2,air:.07,vol:.4,ins:900,bank:.05,br:1e3},bawi:{fire:dr(4),jit:.16,tau:1,pipe:.0074,fb:.3,body:[[84,3,1.1],[205,3,.8],[1150,6,.6],[2300,6,.45]],drive:2.6,air:.16,vol:.6,ins:1700,bank:.12,rattle:.5,br:2100},beom:{fire:[0,54,144,198,288,342,432,486,576,630],jit:.07,tau:.85,pipe:.0027,fb:.5,body:[[260,4,.7],[640,6,1],[1500,6,1.1],[3300,4,.6]],drive:3,air:.15,vol:.86,ins:9e3,bank:.16,pop:1,br:3400},baram:{fire:dr(4),jit:.07,tau:1.35,pipe:.0044,fb:.38,body:[[150,3,.8],[390,5,.9],[980,4,.5],[2400,3,.25]],drive:2.2,air:.16,vol:.62,ins:12e3,bank:.06,rattle:.12,br:2300},dokkaebi:{fire:dr(4),jit:.13,tau:1.5,pipe:.0061,fb:.46,body:[[88,4,1],[230,5,.9],[760,6,.8],[1900,5,.4]],drive:3.2,air:.12,vol:.55,ins:4200,bank:.2,pop:1,ev:1,whine:.35},yuseong:{ev:1,whine:1,tones:[[8,.5],[16.2,.22],[24.3,.15],[3,.4]],hum:[55,82.5,110.3],ins:1500,vol:.5},goyo:{ev:1,whine:.4,tones:[[9,.5],[18.1,.14]],hum:null,ins:1150,vol:.3},mulgyeol:{ev:1,whine:.6,tones:[[6,.5],[12.1,.3],[30.2,.06]],hum:[98,147],ins:1300,vol:.36}};function rv(i,t,e,n,s,r=1,o=1.1){let a=120/n,c=Math.max(8,Math.round(o/a)),l=Math.round(c*a*i),h=new Float32Array(l),u=ke(r*97+Math.round(n)),d=t.tau*(.55+.45*(1200/(n+700)))/1e3,f=t.fire.map(()=>1+(u()-.5)*t.bank*2.2),m=Math.min(l,Math.round(i*d*9));for(let S=0;S<c;S++)t.fire.forEach((A,v)=>{let b=(S+A/720)*a+(u()-.5)*t.jit*.0011,T=Math.round(b*i),C=f[v]*(1+(u()-.5)*t.jit*2)*rt(.42,1,s),P=t.rattle||0;for(let D=0;D<m;D++){let N=D/i/d,k=N*Math.exp(1-N),V=k*Math.cos(N*1.7)+(u()-.5)*k*(t.air+(1-s)*.05)*2.4,z=P&&N<1.4?(u()-.5)*P*Math.exp(-N*3.2)*1.8:0;h[(T+D+l)%l]+=(V+z)*C}});let x=0;for(let S=0;S<l;S++)x+=h[S];x/=l;for(let S=0;S<l;S++)h[S]-=x;let g=Math.round(t.pipe*i),p=new Float32Array(l),w=0;for(let S=0;S<2;S++)for(let A=0;A<l;A++){let v=p[(A-g+l)%l];w+=(v-w)*.42,p[A]=h[A]-w*t.fb}let y=new Float32Array(l);for(let S=0;S<l;S++)y[S]=p[S]*.3;for(let[S,A,v]of t.body){let b=2*Math.PI*Math.min(S,i*.45)/i,T=Math.sin(b)/(2*A),C=1+T,P=T/C,D=-2*Math.cos(b)/C,N=(1-T)/C,k=0,V=0,z=0,K=0;for(let ct=0;ct<2;ct++)for(let dt=0;dt<l;dt++){let gt=P*(p[dt]-V)-D*z-N*K;V=k,k=p[dt],K=z,z=gt,ct&&(y[dt]+=gt*v*2.6*rt(S>600?.35:.8,1,s))}}{let S=(t.br||1500)*rt(.55,1,s)*(.75+.5*n/e),A=1-Math.exp(-6.283*S/i),v=0,b=0;for(let T=0;T<2;T++)for(let C=0;C<l;C++)v+=(y[C]-v)*A,b+=(v-b)*A,T?y[C]=b*.85+v*.15:C<0&&(y[C]=0)}let _=0;for(let S=0;S<l;S++)_+=y[S]*y[S];_=Math.sqrt(_/l)||1;let E=t.drive*rt(.55,1,s)/(_*2.4),M=0;for(let S=0;S<l;S++)y[S]=Math.tanh(y[S]*E),M=Math.max(M,Math.abs(y[S]));for(let S=0;S<l;S++)y[S]*=.8/M;return y}function Rf(i,t,e){let n=Math.round(i*t),s=new Float32Array(n),r=ke(77),o=0,a=0,c=0;for(let h=0;h<n;h++){let u=r()*2-1;e==="pink"?(o=.997*o+u*.029,a=.985*a+u*.032,c=.95*c+u*.048,s[h]=(o+a+c+u*.02)*2.2):s[h]=u}let l=Math.round(i*.1);for(let h=0;h<l;h++){let u=h/l;s[h]=s[h]*Math.sqrt(u)+s[n-l+h]*Math.sqrt(1-u)}return s.subarray(0,n-l)}function Cf(i,t,e,n,s,r,o){let a=Math.round(i*t),c=new Float32Array(a),l=ke(n);for(let h=0;h<e*t;h++){let u=Math.floor(l()*a),d=s*Math.pow(r/s,l()),f=Math.pow(l(),2.6)*.9+.05,m=o*(.5+l()),x=Math.round(i*m*5);for(let g=0;g<x;g++){let p=g/i;c[(u+g)%a]+=f*Math.exp(-p/m)*(Math.sin(6.283*d*p)*.6+(l()-.5)*.9*Math.exp(-p/m*2))}}return c}var Vl=class{constructor(){this.on=!0,this.vol=.9,this.mixV={engine:1,road:1,rain:1}}async start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t({latencyHint:"interactive"}),n=e.sampleRate;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}this.out=e.createGain(),this.out.gain.value=this.on?this.vol:0;let s=e.createDynamicsCompressor();s.threshold.value=-14,s.ratio.value=3.5,s.attack.value=.004,s.release.value=.18,this.out.connect(s),s.connect(e.destination),this.ext=e.createBiquadFilter(),this.ext.type="lowpass",this.ext.frequency.value=2500,this.ext.Q.value=.4,this.ext.connect(this.out),this.rev=e.createConvolver();let r=Math.round(n*1.9),o=e.createBuffer(2,r,n);for(let h=0;h<2;h++){let u=o.getChannelData(h),d=ke(5+h),f=0;for(let m=0;m<r;m++){let x=m/n;f+=(d()*2-1-f)*rt(.75,.12,Math.min(1,x*1.1)),u[m]=f*Math.exp(-x*3.1)*(m<n*.012?0:1)}}this.rev.buffer=o,this.revG=e.createGain(),this.revG.gain.value=0,this.rev.connect(this.revG),this.revG.connect(this.out),this.eng=e.createGain(),this.eng.connect(this.ext),this.eng.connect(this.rev);let a=(h,u,d,f,m)=>{let x=e.createBuffer(1,h.length,n);x.copyToChannel(h,0);let g=e.createBufferSource();g.buffer=x,g.loop=!0;let p=e.createGain();p.gain.value=0;let w=g;if(d){let y=e.createBiquadFilter();y.type=d,y.frequency.value=f,y.Q.value=m||.7,g.connect(y),w=y,p.fil=y}return w.connect(p),p.connect(u),g.start(0,Math.random()*1.5),p.src=g,p},c=Rf(n,3.1,"pink"),l=Rf(n,2.3,"w");this.white=l,this.sr=n,this.roadLo=a(c,this.out,"lowpass",260,.8),this.roadHi=a(c,this.ext,"bandpass",820,.7),this.wind=a(l,this.out,"bandpass",620,.5),this.windHi=a(l,this.ext,"highpass",2600,.4),this.sq=a(l,this.ext,"bandpass",1050,14),this.sq2=a(l,this.ext,"bandpass",1480,16),this.scr=a(l,this.ext,"bandpass",2300,1.2),this.grav=a(Cf(n,2.6,420,3,500,3600,.004),this.ext),this.rain=a(Cf(n,3.3,520,9,900,5200,.0045),this.out),this.rainB=a(c,this.out,"bandpass",1900,.5),this.spray=a(l,this.ext,"highpass",3e3,.5),this.boost=a(l,this.out,"bandpass",2800,9),this.pass=a(c,this.out,"bandpass",500,.6),this.pan=e.createStereoPanner?e.createStereoPanner():null,this.pan&&(this.pass.disconnect(),this.pass.connect(this.pan),this.pan.connect(this.out)),this.amb=a(c,this.out,"lowpass",180,.5),this.ready=!0,this.pend&&this.car(this.pend),e.state!=="running"&&e.resume()}car(t){if(this.pend=t,!this.ready)return;let e=this.ctx,n=sv[t.id],s=t.drive;if(this.cur===t.id)return;this.cur=t.id;let r=this.voices||[];for(let a of r){a.g.gain.setTargetAtTime(0,e.currentTime,.05);try{a.s.stop(e.currentTime+.3)}catch{}}this.voices=[],this.sp=n,this.dr=s.fake||s,this.ext.frequency.setTargetAtTime(n.ins,e.currentTime,.05),this.extF=n.ins;let o=this.tok={};if(n.fire){let a=this.dr.red,c=this.dr.idle,l=[c,rt(c,a,.2),rt(c,a,.45),rt(c,a,.72),a*.98],h=[];for(let d of[1,0])l.forEach((f,m)=>h.push([f,d,m]));let u=()=>{if(this.tok!==o||!h.length)return;let[d,f,m]=h.shift(),x=rv(this.sr,n,a,d,f,m+1),g=e.createBuffer(1,x.length,this.sr);g.copyToChannel(x,0);let p=e.createBufferSource();p.buffer=g,p.loop=!0;let w=e.createGain();w.gain.value=0,p.connect(w),w.connect(this.eng),p.start(),this.voices.push({s:p,g:w,rpm:d,load:f,i:m,refs:l}),setTimeout(u,8)};u()}if(n.ev){for(let[a,c]of n.tones||[[8,.4],[16.1,.15]]){let l=e.createOscillator();l.type=a>20?"triangle":"sine";let h=e.createGain();h.gain.value=0,l.connect(h),h.connect(this.out),l.start(),this.voices.push({s:l,g:h,tone:a,a:c})}for(let[a,c]of(n.hum||[]).entries()){let l=e.createOscillator();l.type="triangle",l.frequency.value=c;let h=e.createGain();h.gain.value=0,l.connect(h),h.connect(this.out),l.start(),this.voices.push({s:l,g:h,hum:c,j:a})}}}hit(t,e=1){if(!this.ready||!this.on)return;let n=this.ctx,s=n.currentTime,r=(a,c,l,h,u="bandpass",d=this.out,f)=>{let m=n.createBuffer(1,Math.round(this.sr*h),this.sr);m.copyToChannel(this.white.subarray(0,m.length),0);let x=n.createBufferSource();x.buffer=m;let g=n.createBiquadFilter();g.type=u,g.frequency.setValueAtTime(a,s),f&&g.frequency.exponentialRampToValueAtTime(f,s+h),g.Q.value=c;let p=n.createGain();p.gain.setValueAtTime(l*e,s),p.gain.exponentialRampToValueAtTime(1e-4,s+h),x.connect(g),g.connect(p),p.connect(d),x.start()},o=(a,c,l,h="sine",u,d=0)=>{let f=n.createOscillator();f.type=h,f.frequency.setValueAtTime(a,s+d),u&&f.frequency.exponentialRampToValueAtTime(u,s+d+l);let m=n.createGain();m.gain.setValueAtTime(1e-4,s+d),m.gain.linearRampToValueAtTime(c*e,s+d+.004),m.gain.exponentialRampToValueAtTime(1e-4,s+d+l),f.connect(m),m.connect(this.out),f.start(s+d),f.stop(s+d+l+.02)};if(t==="tick")r(2600,6,.22,.018),o(1350,.05,.02);else if(t==="tock")r(1700,6,.2,.02),o(900,.05,.022);else if(t==="horn")for(let a of[392,494]){let c=n.createOscillator();c.type="sawtooth",c.frequency.value=a*(this.hornK||1);let l=n.createBiquadFilter();l.type="lowpass",l.frequency.value=2100;let h=n.createGain();h.gain.setValueAtTime(0,s),h.gain.linearRampToValueAtTime(.12,s+.015),h.gain.setValueAtTime(.12,s+.32),h.gain.linearRampToValueAtTime(0,s+.4),c.connect(l),l.connect(h),h.connect(this.out),c.start(),c.stop(s+.42)}else if(t==="bump")o(62,.5,.16,"sine",38),r(300,.8,.35,.09,"lowpass");else if(t==="crash")r(900,.5,.9,.34,"lowpass",this.out,200),o(90,.6,.25,"triangle",40),r(3200,2,.25,.22);else if(t==="shift")o(95,.16,.06,"sine",60),r(1300,2,.05,.03);else if(t==="pop")for(let a=0;a<3;a++)setTimeout(()=>r(420+Math.random()*500,1.2,.5,.05,"bandpass",this.ext),30+a*(45+Math.random()*60));else t==="blow"?r(3800,1.5,.16,.24,"bandpass",this.out,1500):t==="wipe"?r(620,1.2,.07,.34,"bandpass",this.out,1050):t==="door"?(o(74,.75,.16,"sine",48),r(420,.8,.4,.07,"lowpass"),r(2400,3,.08,.03)):t==="chime"?(o(659,.07,.7),o(988,.055,.9,"sine",0,.13)):t==="beep"?o(1480,.07,.07,"square"):t==="go"?o(1760,.09,.35,"square"):t==="done"&&(o(784,.08,.5),o(988,.08,.5,"sine",0,.12),o(1318,.08,.9,"sine",0,.24))}update(t,e,n){if(!this.ready||!this.sp)return;let s=this.ctx,r=s.currentTime,o=this.sp,a=Math.abs(e.vx),c=a*3.6,l=(v,b,T=.05)=>v.gain.setTargetAtTime(Math.max(0,b),r,T),h=this.mixV,u=n.open?1:0,d=n.outside?1:0,f=d?14e3:rt(o.ins,o.ins*1.5,e.thr);Math.abs(f-this.extF)>40&&(this.extF=f,this.ext.frequency.setTargetAtTime(f,r,.12)),l(this.revG,n.tunnel?.85*(u||d?1.4:.8):n.city?.08:0,.18);let m=n.off?0:1,x=vt(e.shiftT>0?.1:e.limitCut>0?0:e.thr,0,1);this.load=we(this.load||0,x,16,t);let g=Math.max(e.rpm,1),p=vt((g-this.dr.idle||0)/(this.dr.red-this.dr.idle||1),0,1.1);for(let v of this.voices||[])if(v.refs){let b=v.refs,T=0,C=v.i;if(g<=b[0])T=C===0?1:0;else if(g>=b[4])T=C===4?1:0;else{let D=0;for(;g>b[D+1];)D++;let N=(g-b[D])/(b[D+1]-b[D]);C===D?T=Math.cos(N*1.5708):C===D+1&&(T=Math.sin(N*1.5708))}T*=v.load?Math.sqrt(this.load):Math.sqrt(1-this.load)*.8;let P=o.ev?Bt(0,6,c):1;l(v.g,T*o.vol*h.engine*m*P*rt(.42,1,Math.max(p,this.load*.55))*(d?1.15:1),.03),v.s.playbackRate.setTargetAtTime(g/v.rpm*(1+Math.sin(r*31+C)*.0016),r,.02)}else if(v.tone){let b=a/2.2*v.tone*2+20;v.s.frequency.setTargetAtTime(Math.min(b,9e3),r,.03);let T=.25+.75*Math.abs(e.kwF);l(v.g,v.a*o.whine*.075*T*Bt(1,14,a)*(1-Bt(2600,7e3,b)*.75)*h.engine*m)}else v.hum&&(v.s.frequency.setTargetAtTime(v.hum*(1+a*.0052)*(1+e.thr*.02),r,.1),l(v.g,.05*o.vol*(.25+Math.max(0,e.kwF)*1.3)*Bt(0,5,a)*h.engine*m,.12));let w=rt(1,.35,vt((e.d.soft-.2)/1,0,1))*(.55+e.d.buzz*.5),y=n.dirt?1.5:n.snow?.6:n.tunnel?1.35:1,_=Math.pow(a/28,1.35);l(this.roadLo,.62*_*w*y*h.road),l(this.roadHi,.34*_*w*y*h.road*(d?1.6:1)),this.roadHi.fil.frequency.setTargetAtTime((n.snow?420:760)+a*7,r,.1);let E=.75+.25*Math.sin(r*.9)+.18*Math.sin(r*2.3+1),M=Math.pow(a/34,2.1);l(this.wind,.085*M*E*(u||d?3.4:e.d.ev?.85:.8)*h.road,.1),this.wind.fil.frequency.setTargetAtTime(420+a*14,r,.1),l(this.windHi,.05*M*E*(u||d?2.4:.7)*h.road,.1);let S=!n.dirt&&!n.snow?Bt(.085,.2,e.lat)*Bt(4,10,a)*(n.rain?.35:1)+e.spin*Bt(1,6,a)*.35*(n.rain?.3:1):0;l(this.sq,1.5*S,.05),l(this.sq2,.9*S,.06),this.sq.fil.frequency.setTargetAtTime(900+a*9+e.lat*500,r,.05),this.sq2.fil.frequency.setTargetAtTime(1300+a*12+e.lat*700,r,.05),l(this.scr,n.scrape?.25:0,.03),l(this.grav,(n.dirt||n.off?.55:0)*Bt(.6,14,a)*h.road);let A=n.rain&&!n.tunnel?1:0;if(l(this.rain,.34*A*(d?.5:1)*(1+a*.008)*h.rain,.25),l(this.rainB,.1*A*(1+a*.02)*h.rain,.25),l(this.spray,(n.rain?.085:0)*Bt(4,26,a)*h.rain),l(this.boost,o.turbo?.12*e.boost*e.boost:0),o.turbo&&this.boost.fil.frequency.setTargetAtTime(1500+e.boost*3200*(.4+p),r,.06),l(this.amb,(n.city?.18:.05)*(u||d?1.6:.7)*h.road,.4),n.pass){let v=n.pass;l(this.pass,vt(6/(v.dist+3),0,1)*Bt(4,26,v.rel)*.75*(u||d?1.5:.8),.04),this.pass.fil.frequency.setTargetAtTime(420+v.rel*9*(v.side>0?1:.8),r,.05),this.pan&&this.pan.pan.setTargetAtTime(vt(v.x,-1,1),r,.03)}else l(this.pass,0,.1);for(let v of e.ev)v==="up"&&(this.hit("shift",o.ev?.7:1),o.pop&&e.thr>.6&&this.hit("pop",.5),o.turbo&&this.wasB>.4&&this.hit("blow",.6)),v==="down"&&o.pop&&this.hit("pop",.35);o.turbo&&this.wasT>.5&&e.thr<.25&&e.boost>.45?(this.hit("blow"),this.wasT=0):this.wasT=Math.max(e.thr,(this.wasT||0)-t),this.wasB=e.boost,o.pop&&this.wasL>.7&&e.thr<.2&&p>.55?(this.hit("pop",.8),this.wasL=0):this.wasL=Math.max(e.thr,(this.wasL||0)-t*2)}set(t){this.on=t,this.ctx&&this.out.gain.setTargetAtTime(t?this.vol:0,this.ctx.currentTime,.05)}quiet(t){this.ctx&&this.out.gain.setTargetAtTime(t||!this.on?0:this.vol,this.ctx.currentTime,.12)}idle(t){this.ready&&this.update(t,ov,{off:1})}},ov={vx:0,thr:0,rpm:0,kwF:0,lat:0,spin:0,boost:0,shiftT:0,limitCut:0,ev:[],d:{soft:.5,buzz:0}};for(let i of an)i.cab=Yu[i.id];var zt=(i,t=document)=>t.querySelector(i),ri=(i,t=document)=>[...t.querySelectorAll(i)],Wi=document.body,Ff="unjeonseok.v1",wi=/[?&]touch\b/.test(location.search)||matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches,qn=window.__boot||{lite:0,ok:!1,busy(){},lower(){},again(){return!1},fail(){},reset(){}},mr=qn.lite;mo.lite=wi||mr>0;var wt=Object.assign({car:"yuseong",color:{},road:"coast",time:"dusk",wea:"clear",mode:"free",view:"seat",steer:"drag",fov:1,pic:"auto",vol:.9,snd:!0,help:!0,best:{},lab:{},seen:0,km:{}},(()=>{try{return JSON.parse(localStorage.getItem(Ff))||{}}catch{return{}}})());an.some(i=>i.id===wt.car)||(wt.car="yuseong");vs[wt.road]||(wt.road="coast");var bn=()=>{try{localStorage.setItem(Ff,JSON.stringify(wt))}catch{}},av={free:"\uADF8\uB0E5 \uB2EC\uB9AC\uAE30",time:"\uAE30\uB85D \uC7AC\uAE30",coffee:"\uCEE4\uD53C \uC548 \uC3DF\uAE30"},Jl=()=>an.find(i=>i.id===wt.car),Ph=(i=Jl())=>wt.color[i.id]||i.colors[0],Gl=i=>{let t=Math.floor(i/60),e=i-t*60;return t?`${t}\uBD84 ${e.toFixed(1).padStart(4,"0")}\uCD08`:`${e.toFixed(1)}\uCD08`},If=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),Lh=i=>{let t=i.map(e=>(e/=255,e<=.04045?e/12.92:((e+.055)/1.055)**2.4));return t[0]*.2126+t[1]*.7152+t[2]*.0722},lv=(i,t)=>{let e=Lh(i),n=Lh(t);return(Math.max(e,n)+.05)/(Math.min(e,n)+.05)};function cv(i,t){let e=If(i),n=If(t),s=Lh(e)>.2?0:255;for(let r=0;r<24&&lv(e,n)<7;r++)n=n.map(o=>Math.round(o+(s-o)*.12));return`rgb(${n})`}function Oh(i){let t=document.documentElement.style;t.setProperty("--wall",i.wall),t.setProperty("--ink",i.ink),t.setProperty("--on",cv(i.ink,i.wall)),zt("meta[name=theme-color]").content=i.wall}var dn,Qe,Ot,Ie=new Vl,Ne="boot",Mi=0,si=0,ii=1,Nn=!1,Mo=0;Ie.vol=wt.vol;Ie.on=wt.snd;function hv(){let i=Math.min(devicePixelRatio||1,2),t=mr?8e5:wt.pic==="high"?5e6:wi?17e5:26e5;return Math.min(i,Math.sqrt(t/Math.max(1,Mi*si)))*(wt.pic==="low"?.68:wt.pic==="high"?1:ii)}function Gi(){if(Mi=innerWidth,si=innerHeight,!dn)return;dn.setPixelRatio(Ne==="garage"||Ne==="boot"?Math.min(devicePixelRatio||1,2,Math.sqrt((mr?9e5:wi?2e6:4e6)/(Mi*si))):hv()),dn.setSize(Mi,si,!1);let i=zt("#panel").offsetHeight||260;(Ne==="garage"||Ne==="boot")&&(document.documentElement.style.setProperty("--ph",i+"px"),Qe&&Qe.size(Mi,si,i)),Ot&&Ot.size(Mi,si)}function Uf(){return mr||wt.pic==="low"||wt.pic==="auto"&&ii<.7?1:2}var ni={n:0,t:0,calm:0};function uv(i){if(wt.pic!=="auto"||!Nn||document.hidden||i>.25||(ni.n++,ni.t+=i,ni.n<50))return;let t=ni.t/ni.n*1e3;ni.n=ni.t=0,t>21.5&&ii>.55?(ii=Math.max(.55,ii*(t>30?.8:.9)),ni.calm=0,ii<.7&&Ot.q>1&&Ot.setQ(1),Gi()):t<17.6&&ii<1&&++ni.calm>14&&(ni.calm=-20,ii=Math.min(1,ii*1.06),Gi())}function Xl(i){Ne=i,Wi.dataset.screen=i;for(let t of["garage","road","load","hud"])zt("#"+t).hidden=t!==i;for(let t of ri("dialog"))t.open&&t.close();zt("#gl").style.visibility=i==="road"||i==="load"?"hidden":"",i!=="hud"&&(Nn=!1,Ie.quiet(!0),$l(!1)),i==="garage"&&(dn.toneMappingExposure=1,dn.shadowMap.autoUpdate=!0),Gi()}var Dh=0;function Hh(){Dh<1&&(Dh=1,history.pushState({d:1},""))}addEventListener("popstate",()=>{Dh=0,Ne==="hud"?(Hh(),Nn?ln.pause():zt("#settings").open?zt("#settings").close():ln.resume()):Ne==="road"&&So()});function So(i=0){let t=Jl();Oh(t),Xl("garage"),zt("#kind").textContent=t.kind,zt("#say").textContent=t.say,ri("#names button").forEach(r=>r.setAttribute("aria-current",r.dataset.id===t.id));let e=zt("#names [aria-current=true]"),n=zt("#names");n.scrollTo({left:e.offsetLeft-n.clientWidth/2+e.offsetWidth/2,behavior:i?"smooth":"auto"}),zt("#colors").replaceChildren(...t.colors.map((r,o)=>{let a=document.createElement("button");return a.style.setProperty("--c",r),a.innerHTML="<i></i>",a.setAttribute("aria-label",`${o+1}\uBC88\uC9F8 \uC0C9`),a.setAttribute("aria-pressed",r===Ph()),a.onclick=()=>{wt.color[t.id]=r,bn(),Qe.paint(r),ri("#colors button").forEach(c=>c.setAttribute("aria-pressed",c===a))},a})),Qe.show(t,Ph(),i),Gi()}function kf(i,t){let e=an.findIndex(s=>s.id===wt.car),n=an.findIndex(s=>s.id===i);wt.car=i,bn(),So(t||Math.sign(n-e)||1)}var ql=i=>{let t=an.findIndex(e=>e.id===wt.car);kf(an[(t+i+an.length)%an.length].id,i)};{let i=zt("#stage"),t=null;i.addEventListener("pointerdown",n=>{n.target.closest("button")||(t={x:n.clientX,y:n.clientY,a:Qe.yawT,l:Qe.lift},i.setPointerCapture(n.pointerId))}),i.addEventListener("pointermove",n=>{t&&(Qe.yawT=t.a+(n.clientX-t.x)*.0085,Qe.lift=vt(t.l+(n.clientY-t.y)*.006,-.7,2.2))});let e=()=>{t=null};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e)}var fv={dawn:"#ffb59a",day:"#ffd34d",dusk:"#ff9d57",night:"#9db8ff"},Wl=0;function dv(){let i=`./road/${wt.road}-${wt.time}.webp`,t=ri("#photo img"),e=t[Wl],n=t[1-Wl];e.getAttribute("src")!==i&&(n.onload=()=>{n.getAttribute("src")===`./road/${wt.road}-${wt.time}.webp`&&(n.classList.add("show"),e.classList.remove("show"),Wl=1-Wl)},n.src=i,n.complete&&n.naturalWidth&&n.onload())}function pr(){let i=wt.road==="track";ri("#roads button").forEach(n=>n.setAttribute("aria-current",n.dataset.id===wt.road));for(let[n,s]of[["times","time"],["weas","wea"],["modes","mode"]])ri(`#${n} button`).forEach(r=>r.setAttribute("aria-pressed",r.dataset.id===wt[s]));zt("#modes").style.visibility=i?"hidden":"",zt("#road").style.setProperty("--pick",fv[wt.time]);let t=wt.lab[wt.car],e=wt.best[`${wt.mode}.${wt.road}`];zt("#best").textContent=i?"\uCD9C\uBC1C \uAC00\uC18D, \uAE09\uC81C\uB3D9, \uACE0\uAE54 \uD53C\uD558\uAE30\uB97C \uCC28\uB840\uB85C \uC7BD\uB2C8\uB2E4.":wt.mode==="time"?`3 km\uB97C \uB2EC\uB9BD\uB2C8\uB2E4.${e?` \uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D ${Gl(e.v)}, ${Yl(e.car)}`:""}`:wt.mode==="coffee"?`2.4 km\uB97C \uCEE4\uD53C\uB97C \uB4E4\uACE0 \uAC11\uB2C8\uB2E4.${e?` \uAC00\uC7A5 \uB9CE\uC774 \uB0A8\uAE34 \uAE30\uB85D ${e.v}%, ${Yl(e.car)}`:""}`:"",dv()}var Yl=i=>(an.find(t=>t.id===i)||{}).name||"";function Fh(){Hh(),Xl("road"),pr()}async function Uh(i){Hh();let t=Jl();Oh(t),zt("#loadName").textContent=t.name;let e=zt("#loadBar");e.style.transform="scaleX(.02)",Xl("load"),qn.busy(1),Qe.trim(),Ie.start(),Ie.set(wt.snd),Ie.quiet(!0),await new Promise(n=>setTimeout(n,60)),Ot||(Ot=new Ol(dn,Ie),Ot.onDone=vv,Ot.onNote=wo),Ot.setQ(Uf()),Ot.size(Mi,si),await Ot.load(t,Ph(),{road:wt.road,time:wt.time,wea:wt.wea,mode:wt.mode},n=>{e.style.transform=`scaleX(${n})`}),Ot.km=1200+an.indexOf(t)*3711+(wt.km[t.id]||0),Ot.view=wt.view,Ot.fov=wt.fov,Ie.car(t),Mo=performance.now(),Xl("hud"),pv(),Nn=!0,setTimeout(()=>qn.busy(0),4e3),Ie.quiet(!1),Ie.set(wt.snd),$l(!0),wt.seen<2&&xv()}function pv(){ge.clear(),zt("#count").textContent="",zt("#tip").hidden=!0,zt("#back").hidden=!0,zt("#stat").hidden=Ot.mode==="free",zt("[data-act=auto]").hidden=Ot.mode==="test",bo=0,kh="",gr(!1),Bf(),Nf()}function Nf(){zt("#arrows").hidden=wt.steer!=="button"}function Bf(){zt("#speed").hidden=Ot.view==="seat"}function gr(i){Ot&&(Ot.auto=i,zt("[data-act=auto]").setAttribute("aria-pressed",i))}var bo=0,kh="";function wo(i,t=2.6){zt("#tip").textContent=i,zt("#tip").hidden=!1,bo=t}var mv={1:"\uB05D\uAE4C\uC9C0 \uBC1F\uC544 100\uAE4C\uC9C0",2:"\uBE0C\uB808\uC774\uD06C\uB97C \uB05D\uAE4C\uC9C0",3:"\uACE0\uAE54 \uC0AC\uC774\uB97C \uBC88\uAC08\uC544 \uC9C0\uB098\uAE30"},Pf=0;function gv(i){let t=Ot,e=t.run;bo>0&&(bo-=i,bo<=0&&(zt("#tip").hidden=!0));let n=e.state==="count"&&e.wait>=0?String(e.n):e.state==="go"&&t.mode!=="free"&&(e.time||0)<.7&&!(t.mode==="test"&&e.stage>1)?"\uCD9C\uBC1C":"";if(n!==kh&&(kh=n,zt("#count").innerHTML=n?`<span>${n}</span>`:""),t.mode==="time"||t.mode==="coffee"){let s=t.cup?Math.round(t.cup.userData.fill*100):0;_o(zt("#stat b"),t.mode==="time"?(e.time||0).toFixed(1):`\uCEE4\uD53C ${s}%`),_o(zt("#stat span"),t.mode==="time"?"":(e.time||0).toFixed(0)+"\uCD08"),zt("#stat s").style.transform=`scaleX(${e.prog||0})`,zt("#stat i").hidden=!1}if(t.mode==="test"){zt("#stat i").hidden=!0;let s=e.stage||0;_o(zt("#stat b"),s===2?e.b0!=null?`${(t.c.dist-e.b0).toFixed(1)} m`:"":s?`${(e.time||0).toFixed(2)}`:""),_o(zt("#stat span"),mv[s]||""),s!==Pf&&(Pf=s,s===2&&wo(`0\uC5D0\uC11C 100\uAE4C\uC9C0 ${e.res.acc.toFixed(2)}\uCD08`,2.2),s===3&&wo(`\uBA48\uCD94\uB294 \uB370 ${e.res.brk.toFixed(1)} m`,2.6))}zt("#back").hidden=!(t.stuck>2.2&&e.state!=="done"),t.view!=="seat"&&_o(zt("#speed b"),String(Math.round(Math.abs(t.c.vx*3.6)))),xr+=i,Wi.classList.toggle("idle",xr>4)}var _o=(i,t)=>{i.textContent!==t&&(i.textContent=t)},xr=0;function xv(){wt.seen++,bn();let i=zt("#hint");i.innerHTML=Xi?'<p class="h3">\uD654\uC0B4\uD45C\uB098 WASD\uB85C \uC6B4\uC804, C \uBCF4\uB294 \uC790\uB9AC, P \uB9E1\uAE30\uAE30, H \uACBD\uC801</p>':`<p class="h1">${{drag:"\uC774\uCABD\uC744 \uC606\uC73C\uB85C \uBC00\uBA74 \uD578\uB4E4",tilt:"\uD734\uB300\uD3F0\uC744 \uAE30\uC6B8\uC774\uBA74 \uD578\uB4E4",button:"\uD654\uC0B4\uD45C\uB85C \uD578\uB4E4"}[wt.steer]}</p><p class="h2">\uAC00\uC18D</p>`,!Xi&&wt.steer==="button"&&(zt(".h1",i).style.bottom="calc(var(--b) + 116px)"),i.hidden=!1,i.style.opacity=1,setTimeout(()=>{i.style.opacity=0,setTimeout(()=>{i.hidden=!0},500)},5200)}function vv(i){let t=Ot,e=t.spec,n=t.mode;wt.km[e.id]=(wt.km[e.id]||0)+t.c.dist/1e3;let s="",r="",o=`${n}.${wt.road}`,a=wt.best[o];if(n==="time"){let c=!a||i.time<a.v;c&&(wt.best[o]={v:Math.round(i.time*10)/10,car:e.id}),s=c?"\uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D":"\uB3C4\uCC29",r=`<div class="big">${Gl(i.time)}</div><p>${vs[wt.road].name} 3 km, ${e.name}</p>${c?"":`<p>\uAC00\uC7A5 \uBE60\uB978 \uAE30\uB85D\uC740 ${Gl(a.v)}, ${Yl(a.car)}</p>`}<p>\uAC00\uC7A5 \uBE68\uB790\uC744 \uB54C ${Math.round(t.run.top)} km/h${i.hits?`, \uBD80\uB52A\uD798 ${i.hits}\uBC88`:""}</p>`}else if(n==="coffee"){let c=Math.round((i.cup||0)*100),l=c>0&&(!a||c>a.v);l&&(wt.best[o]={v:c,car:e.id}),s=c<=2?"\uBE48 \uCEF5":c>97?"\uD55C \uBC29\uC6B8\uB3C4":"\uB3C4\uCC29",r=`<div class="big">${c}%</div><p>${c<=2?"\uCEE4\uD53C\uB97C \uB2E4 \uC3DF\uC558\uC5B4\uC694. \uAD7D\uC774 \uC55E\uC5D0\uC11C \uBBF8\uB9AC \uB2A6\uCDB0 \uBCF4\uC138\uC694.":c>97?"\uAC70\uC758 \uADF8\uB300\uB85C \uB4E4\uACE0 \uC654\uC5B4\uC694.":"\uB0A8\uC558\uC5B4\uC694. \uCD9C\uBC1C\uACFC \uBA48\uCDA4\uC774 \uBD80\uB4DC\uB7EC\uC6B8\uC218\uB85D \uB35C \uC3DF\uC544\uC694."}</p><p>${vs[wt.road].name}, ${e.name}, ${Gl(i.time)}</p>${a&&!l?`<p>\uAC00\uC7A5 \uB9CE\uC774 \uB0A8\uAE34 \uAE30\uB85D\uC740 ${a.v}%, ${Yl(a.car)}</p>`:""}`}else{let c=wt.lab[e.id]=wt.lab[e.id]||{};for(let h of["acc","brk","sla"])(c[h]===void 0||i[h]<c[h])&&(c[h]=Math.round(i[h]*100)/100);s=`${e.name} \uC2DC\uD5D8 \uACB0\uACFC`;let l=an.filter(h=>wt.lab[h.id]).map(h=>{let u=h.id===e.id?i:wt.lab[h.id];return[h,u]}).sort((h,u)=>h[1].acc-u[1].acc);r=`<div class="wrap"><table><tr><th></th><th>0\uC5D0\uC11C 100</th><th>\uAE09\uC81C\uB3D9</th><th>\uACE0\uAE54</th></tr>${l.map(([h,u])=>`<tr class="${h.id===e.id?"me":""}"><td>${h.name}</td><td>${u.acc.toFixed(2)}\uCD08</td><td>${u.brk.toFixed(1)} m</td><td>${u.sla.toFixed(1)}\uCD08</td></tr>`).join("")}</table></div>${i.miss?`<p>\uACE0\uAE54\uC744 ${i.miss}\uBC88 \uB193\uCE58\uAC70\uB098 \uAC74\uB4DC\uB824 1\uCD08\uC529 \uB354\uD588\uC5B4\uC694.</p>`:""}${l.length<2?"<p>\uB2E4\uB978 \uCC28\uB85C\uB3C4 \uC7AC\uBA74 \uC5EC\uAE30\uC5D0\uC11C \uACAC\uC904 \uC218 \uC788\uC5B4\uC694.</p>":""}`}bn(),zt("#result h2").textContent=s,zt("#result .body").innerHTML=r,setTimeout(()=>{Ne==="hud"&&Ot.run.state==="done"&&(zt("#result").showModal(),ge.clear())},n==="coffee"&&!i.cup?900:1500)}var yv=[["steer","\uD734\uB300\uD3F0 \uD578\uB4E4",[["drag","\uBC00\uAE30"],["tilt","\uAE30\uC6B8\uC774\uAE30"],["button","\uB2E8\uCD94"]]],["help","\uC6B4\uC804 \uB3C4\uC6C0",[["true","\uCF1C\uAE30"],["false","\uB044\uAE30"]]],["fov","\uC2DC\uC57C",[["0.88","\uC881\uAC8C"],["1","\uBCF4\uD1B5"],["1.12","\uB113\uAC8C"]]],["pic","\uADF8\uB9BC",[["low","\uAC00\uBCCD\uAC8C"],["auto","\uC790\uB3D9"],["high","\uC120\uBA85\uD558\uAC8C"]]]];function _v(){let i=zt("#settings .body");i.innerHTML=yv.filter(t=>t[0]!=="steer"||wi).map(([t,e,n])=>`<div class="set"><b>${e}</b><div class="seg" role="group" aria-label="${e}">${n.map(([s,r])=>`<button class="sg" data-k="${t}" data-v="${s}" aria-pressed="${String(wt[t])===s}">${r}</button>`).join("")}</div></div>`).join("")+`<div class="set"><b>\uC18C\uB9AC \uD06C\uAE30</b><input type="range" min="0" max="1" step="0.05" value="${wt.snd?wt.vol:0}" aria-label="\uC18C\uB9AC \uD06C\uAE30"></div><div class="set"><b>\uC870\uC791</b><dl class="how">${(wi?[["\uD578\uB4E4 \uB450\uB4DC\uB9AC\uAE30","\uACBD\uC801"],["\uD654\uBA74 \uC704\uCABD \uBC00\uAE30","\uB458\uB7EC\uBCF4\uAE30"],["\uBA48\uCD98 \uB4A4 \uBE0C\uB808\uC774\uD06C","\uD6C4\uC9C4"],["\uB9E1\uAE30\uAE30","\uC54C\uC544\uC11C \uC6B4\uC804, \uD654\uBA74\uB9CC \uAC10\uC0C1"]]:[["\uD654\uC0B4\uD45C, WASD","\uC6B4\uC804"],["\uC2A4\uD398\uC774\uC2A4","\uBE0C\uB808\uC774\uD06C"],["\uB9C8\uC6B0\uC2A4\uB85C \uB04C\uAE30","\uB458\uB7EC\uBCF4\uAE30"],["C","\uBCF4\uB294 \uC790\uB9AC"],["P","\uB9E1\uAE30\uAE30"],["H","\uACBD\uC801"],["Q, E","\uAE5C\uBE61\uC774"],["R","\uAE38\uB85C \uB3CC\uC544\uAC00\uAE30"],["Esc","\uBA48\uCDA4"]]).map(([t,e])=>`<dt>${t}</dt><dd>${e}</dd>`).join("")}</dl></div>`,i.onclick=async t=>{let e=t.target.closest(".sg");if(!e)return;let n=e.dataset.k,s=e.dataset.v;if(n==="steer"&&s==="tilt"&&!await Bh()){wo("\uAE30\uC6B8\uAE30\uB97C \uC4F8 \uC218 \uC5C6\uC5B4\uC694");return}wt[n]=n==="fov"?+s:n==="help"?s==="true":s,bn(),ri(".sg",e.parentNode).forEach(r=>r.setAttribute("aria-pressed",r===e)),n==="fov"&&Ot&&(Ot.fov=wt.fov),n==="pic"&&(ii=1,Ot&&Ot.setQ(Uf()),Gi(),Ne==="hud"&&Ot.render()),n==="steer"&&(Nf(),ge.zero=null)},zt("input",i).oninput=t=>{wt.vol=+t.target.value,wt.snd=wt.vol>0,Ie.vol=wt.vol,(Nn||Ne==="garage")&&Ie.set(wt.snd),Vh(),bn()},zt("#settings").showModal(),zt("#settings").scrollTop=0}var Vh=()=>Wi.classList.toggle("mute",!wt.snd),Xi=!wi,Vi={},ge={gas:0,brk:0,left:0,right:0,st:0,drag:null,look:null,tilt:0,zero:null,clear(){this.gas=this.brk=this.left=this.right=this.st=0,this.drag=this.look=null;for(let i in Vi)Vi[i]=0;ri(".down").forEach(i=>i.classList.remove("down")),Ot&&(Ot.look.tx=Ot.look.ty=0)}};Wi.classList.toggle("keys",Xi);var Nh=i=>{Xi!==i&&(Xi=i,Wi.classList.toggle("keys",i))};async function Bh(){try{return typeof DeviceOrientationEvent>"u"||DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=="granted"?!1:(ge.tiltOn||(ge.tiltOn=1,addEventListener("deviceorientation",i=>{if(i.beta===null)return;let t=(screen.orientation&&screen.orientation.angle)??window.orientation??0;ge.tilt=t===90?i.beta:t===270||t===-90?-i.beta:t===180?-i.gamma:i.gamma})),!0)}catch{return!1}}{let i=zt("#pad");i.addEventListener("pointerdown",e=>{xr=0;let n=e.pointerType!=="mouse";n&&Nh(!1),i.setPointerCapture(e.pointerId);let s={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),m:0};n&&wt.steer==="drag"&&e.clientY>si*.42&&!ge.drag?ge.drag=s:ge.look||(ge.look=s)}),i.addEventListener("pointermove",e=>{let n=ge.drag,s=ge.look;if(n&&n.id===e.pointerId){let r=vt(Mi*.2,70,150),o=(e.clientX-n.x)/r;Math.abs(o)>1&&(n.x=e.clientX-Math.sign(o)*r,o=Math.sign(o)),n.m=Math.max(n.m,Math.abs(e.clientX-n.x)),n.v=Math.sign(o)*Math.pow(Math.abs(o),1.35),Ot.auto&&Math.abs(o)>.3&&gr(!1)}else s&&s.id===e.pointerId&&(s.m=Math.max(s.m,Math.hypot(e.clientX-s.x,e.clientY-s.y)),s.m>6&&(Ot.look.tx=vt((e.clientX-s.x)/Math.min(Mi,900)*(Xi?3.2:-3.4),-2.5,2.5),Ot.look.ty=vt((s.y-e.clientY)/si*(Xi?1.2:-1.2),-.7,.45)))});let t=e=>{for(let n of["drag","look"]){let s=ge[n];s&&s.id===e.pointerId&&(e.type==="pointerup"&&s.m<9&&performance.now()-s.t<280&&s.y>si*.5&&Ie.hit("horn"),ge[n]=null,n==="look"&&(Ot.look.tx=Ot.look.ty=0))}};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t);for(let e of ri("[data-hold]")){let n=e.dataset.hold,s=o=>{o.preventDefault(),xr=0,Nh(o.pointerType==="mouse"&&!wi);try{e.setPointerCapture(o.pointerId)}catch{}ge[n]=1,e.classList.add("down"),Ot.auto&&gr(!1)},r=()=>{ge[n]=0,e.classList.remove("down")};e.addEventListener("pointerdown",s),e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("lostpointercapture",r),e.addEventListener("contextmenu",o=>o.preventDefault())}document.addEventListener("gesturestart",e=>e.preventDefault()),document.addEventListener("dblclick",e=>e.preventDefault()),document.addEventListener("contextmenu",e=>e.preventDefault())}var Zl={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",Space:"d"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let t=i.code;if(zt("dialog[open]")){(t==="Escape"||t==="KeyP"&&zt("#pause").open)&&(i.preventDefault(),zt("#settings").open?zt("#settings").close():zt("#pause").open&&ln.resume());return}if(Ne==="garage"){t==="ArrowLeft"?ql(-1):t==="ArrowRight"?ql(1):t==="Enter"&&i.target===Wi&&Fh();return}if(Ne==="road"){let e=Object.keys(vs),n=e.indexOf(wt.road);t==="Escape"?So():t==="ArrowDown"||t==="ArrowUp"?(wt.road=e[(n+(t==="ArrowDown"?1:-1)+e.length)%e.length],bn(),pr(),i.preventDefault()):t==="Enter"&&i.target===Wi&&Uh();return}if(Ne==="hud"){if(xr=0,Nh(!0),Zl[t]){i.preventDefault(),t==="Space"&&document.activeElement!==Wi&&document.activeElement.blur(),Vi[Zl[t]]=1,Ot.auto&&!i.repeat&&gr(!1);return}i.repeat||(t==="KeyC"?ln.view():t==="KeyP"?ln.auto():t==="KeyH"?Ie.hit("horn"):t==="KeyR"?ln.rescue():t==="Escape"?(i.preventDefault(),ln.pause()):t==="KeyQ"?Ot.blink=Ot.blink===-1?0:-1:t==="KeyE"?Ot.blink=Ot.blink===1?0:1:t==="KeyM"&&ln.sound())}});addEventListener("keyup",i=>{Zl[i.code]&&(Vi[Zl[i.code]]=0)});addEventListener("blur",()=>{Ne==="hud"&&ge.clear()});var Lf=[];function zf(){let i=navigator.getGamepads&&[...navigator.getGamepads()].find(r=>r&&r.mapping==="standard");if(!i)return null;let t=i.buttons.map(r=>r.pressed),e=r=>t[r]&&!Lf[r];Ne==="hud"&&(e(3)&&ln.view(),e(2)&&ln.auto(),e(1)&&Ie.hit("horn"),e(9)&&(Nn?ln.pause():ln.resume())),Lf=t;let n=i.axes[0],s=Math.abs(i.axes[2])>.15?i.axes[2]:0;return{st:Math.abs(n)>.08?Math.sign(n)*Math.pow((Math.abs(n)-.08)/.92,1.5):0,gas:i.buttons[7].value,brk:i.buttons[6].value,look:s}}function bv(i){let t=Ot.inp,e=zf(),n=0,s=1;if(ge.drag)n=ge.drag.v||0;else if(wt.steer==="tilt"&&ge.tiltOn&&!Xi){let o=Math.abs(ge.tilt)<60?ge.tilt:0;n=Math.abs(o)<1.5?0:vt((o-Math.sign(o)*1.5)/24,-1,1),n=Math.sign(n)*Math.pow(Math.abs(n),1.2)}let r=(Vi.r||ge.right?1:0)-(Vi.l||ge.left?1:0);ge.kx=we(ge.kx||0,r,r?r*(ge.kx||0)<0?9:4:10,i),(r||Math.abs(ge.kx)>.02)&&(n=ge.kx,s=1),e&&Math.abs(e.st)>.01&&(n=e.st),t.steer=n,t.analog=s,t.thr=Math.max(Vi.u||0,ge.gas,e?e.gas:0),t.brk=Math.max(Vi.d||0,ge.brk,e?e.brk:0),t.assist=wt.help?1:0,t.help=wt.help?1:0,e&&e.look?Ot.look.tx=e.look*2:e&&e.look===0&&ge.gpL&&(Ot.look.tx=0),ge.gpL=e&&e.look,Ot.auto&&e&&(e.gas>.2||e.brk>.2||Math.abs(e.st)>.3)&&gr(!1)}var Of=0,ln={prev:()=>ql(-1),next:()=>ql(1),road:Fh,roads:()=>{Ot&&Df(),Fh()},garage:()=>{Ne==="hud"&&Df(),So()},start:()=>Uh(),again:()=>Uh(!0),sound(){wt.snd=!wt.snd,wt.snd&&wt.vol<.05&&(wt.vol=Ie.vol=.9),Ie.start(),Ie.set(wt.snd),Nn||Ie.quiet(!0),Vh(),bn()},settings:_v,close:()=>zt("#settings").close(),pause(){Ne!=="hud"||!Nn||Ot.run.state==="done"||(Nn=!1,Of=performance.now(),Ie.quiet(!0),ge.clear(),$l(!1),zt("#pause").showModal())},resume(){zt("#pause").open&&zt("#pause").close(),Ne==="hud"&&(Ie.start(),Ie.quiet(!1),Mo=performance.now(),Nn=!0,$l(!0))},view(){Ot.view=wt.view=Hl[(Hl.indexOf(Ot.view)+1)%Hl.length],bn(),Bf()},auto(){if(Ot.mode==="test"){wo("\uC2DC\uD5D8\uC7A5\uC5D0\uC11C\uB294 \uC9C1\uC811 \uC6B4\uC804\uD574\uC694");return}gr(!Ot.auto)},rescue(){Ot.rescue(),zt("#back").hidden=!0}};function Df(){Ot&&Ot.c&&Ot.run&&Ot.run.state!=="done"&&(wt.km[Ot.spec.id]=(wt.km[Ot.spec.id]||0)+Ot.c.dist/1e3,bn())}document.addEventListener("click",i=>{let t=i.target.closest("[data-act]");t&&(xr=0,ln[t.dataset.act](),Ne==="hud"&&i.detail&&t.blur())});zt("#pause").addEventListener("cancel",i=>{i.preventDefault(),performance.now()-Of>300&&ln.resume()});zt("#result").addEventListener("cancel",i=>i.preventDefault());for(let i of ri("dialog"))i.addEventListener("pointerdown",t=>{if(t.target!==i||i.id==="result")return;let e=i.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&(i.id==="pause"?ln.resume():i.close())});document.addEventListener("visibilitychange",()=>{document.hidden&&(ln.pause(),Ie.quiet(!0))});var Hi=null;async function $l(i){try{i&&navigator.wakeLock&&!Hi?(Hi=await navigator.wakeLock.request("screen"),Hi.addEventListener("release",()=>{Hi=null})):!i&&Hi&&(Hi.release(),Hi=null)}catch{Hi=null}}var zh=!1;function Mv(i){if(i.preventDefault(),zh)return;zh=!0,Nn=!1,Ie.quiet(!0),document.hidden||qn.lower();let t=()=>{qn.again()||qn.fail("3D \uD654\uBA74\uC774 \uB04A\uACBC\uC5B4\uC694.<br>\uBE0C\uB77C\uC6B0\uC800\uB97C \uC644\uC804\uD788 \uB2EB\uC558\uB2E4\uAC00 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.","\uADF8\uB798\uD53D \uB04A\uAE40")};document.hidden?document.addEventListener("visibilitychange",()=>setTimeout(t,300),{once:!0}):setTimeout(t,600)}function Hf(i){if(zh)return;requestAnimationFrame(Hf);let t=Math.min((i-Mo)/1e3,.3);if(Mo=i,!(document.hidden||!(t>0))){if(Ne==="garage")Qe.tick(Math.min(t,.05),i/1e3),dn.render(Qe.scene,Qe.cam);else if(Ne==="hud")if(Nn){bv(t);let e=Math.min(t,.1);for(;e>1e-4;){let n=Math.min(e,.034);Ot.update(n),e-=n}gv(t),Ot.render(),uv(t)}else zf()}}async function wv(){Vh(),Oh(Jl());let i=(n,s,r)=>zt("#"+n).replaceChildren(...Object.entries(s).map(([o,a])=>{let c=document.createElement("button");return c.textContent=a.name||a,c.dataset.id=o,c.onclick=()=>r(o),c}));i("names",Object.fromEntries(an.map(n=>[n.id,n.name])),n=>kf(n)),i("roads",vs,n=>{wt.road=n,bn(),pr()}),i("times",Mh,n=>{wt.time=n,bn(),pr()}),i("weas",Zu,n=>{wt.wea=n,bn(),pr()}),i("modes",av,n=>{wt.mode=n,bn(),pr()});try{await Promise.race([Promise.all([document.fonts.load("400 40px 'Gasoek One'","\uC720\uC131"),document.fonts.load("600 16px Pretendard","\uC720\uC131")]),new Promise(n=>setTimeout(n,2500))])}catch{}let t=zt("#gl"),e="";t.addEventListener("webglcontextcreationerror",n=>{e=n.statusMessage||""});for(let n of[{antialias:mr<1,powerPreference:"high-performance"},{antialias:!1}])try{dn=new Al({canvas:t,stencil:!1,...n});break}catch(s){e=e||s.message}if(!dn){qn.lower(),qn.fail(typeof WebGL2RenderingContext>"u"?"\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uB294 3D \uD654\uBA74 \uAE30\uB2A5\uC774 \uC5C6\uC5B4\uC694.<br>\uC0AC\uD30C\uB9AC\uB098 \uD06C\uB86C\uC744 \uC0C8 \uBC84\uC804\uC73C\uB85C \uC62C\uB824 \uC8FC\uC138\uC694.":"3D \uD654\uBA74\uC744 \uCF1C\uC9C0 \uBABB\uD588\uC5B4\uC694.<br>\uBE0C\uB77C\uC6B0\uC800\uB97C \uC644\uC804\uD788 \uB2EB\uC558\uB2E4\uAC00 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.",e||"3D \uD654\uBA74 \uC5C6\uC74C");return}dn.shadowMap.enabled=!0,dn.shadowMap.type=Pa,dn.toneMapping=za,dn.info.autoReset=!0,t.addEventListener("webglcontextlost",Mv),Qe=new Ll(dn),Qe.keep=mr?1:wi?2:4,So(),Mo=performance.now(),Qe.tick(.02,0),dn.render(Qe.scene,Qe.cam),qn.ok=!0,qn.busy(0),requestAnimationFrame(Hf),addEventListener("resize",Gi),addEventListener("orientationchange",()=>{setTimeout(Gi,80),setTimeout(Gi,420)}),wt.steer==="tilt"&&wi&&!(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)?Bh():wt.steer==="tilt"&&document.addEventListener("click",()=>Bh(),{once:!0})}wv().catch(i=>qn.fail("\uC5EC\uB294 \uC911\uC5D0 \uBA48\uCDC4\uC5B4\uC694.<br>\uB2E4\uC2DC \uC5F4\uC5B4\uB3C4 \uAC19\uC73C\uBA74 \uC774 \uD654\uBA74\uC744 \uCC0D\uC5B4 \uBCF4\uB0B4 \uC8FC\uC138\uC694.",String(i&&i.message).slice(0,90)));"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{});window.__drive={S:wt,get game(){return Ot}};
